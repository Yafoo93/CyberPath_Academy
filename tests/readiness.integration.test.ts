// @vitest-environment node
import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it, vi } from "vitest";

const mockLearner = vi.hoisted(() => ({ id: "" }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/auth/session", () => ({
  requireLearner: async () => ({ id: mockLearner.id }),
}));
vi.mock("next/cache", () => ({ revalidatePath: () => {} }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`REDIRECT:${url}`);
  },
}));

import { prisma } from "@/lib/db/client";
import { getNetworkPreparationPreview } from "@/lib/readiness/network-preview";
import { updatePreparationPreference } from "@/app/(learn)/dashboard/readiness-actions";

const users: string[] = [];
let testCertificationId: string | null = null;
afterAll(async () => {
  if (users.length)
    await prisma.user.deleteMany({ where: { id: { in: users } } });
  if (testCertificationId) {
    await prisma.certificationObjective.deleteMany({
      where: { certificationId: testCertificationId },
    });
    await prisma.certification.delete({ where: { id: testCertificationId } });
  }
  await prisma.$disconnect();
});

describe.skipIf(!process.env.DATABASE_URL)(
  "optional preparation preview",
  () => {
    it("uses current learner evidence, requires the lab, recalculates versions, and keeps snoozing separate", async () => {
      const [a, b] = await Promise.all(
        [0, 1].map(() =>
          prisma.user.create({
            data: { email: `readiness-${randomUUID()}@example.invalid` },
            select: { id: true },
          }),
        ),
      );
      users.push(a.id, b.id);
      const lessonSlugs = [
        "hardware-and-troubleshooting",
        "files-and-permissions",
        "ipv4-and-subnetting",
        "osi-and-tcp-ip",
        "switches-and-routers",
        "dns-and-dhcp",
        "tcp-handshake",
      ];
      const lessons = await prisma.lesson.findMany({
        where: { slug: { in: lessonSlugs } },
        select: { id: true, slug: true },
      });
      const lessonId = new Map(
        lessons.map((lesson) => [lesson.slug, lesson.id]),
      );
      const pass = async (slug: string) => {
        const exam = await prisma.exam.findUniqueOrThrow({
          where: { slug },
          select: {
            id: true,
            version: true,
            questionLinks: {
              take: 1,
              select: { question: { select: { lessonId: true } } },
            },
          },
        });
        await prisma.examAttempt.create({
          data: {
            userId: a.id,
            examId: exam.id,
            lessonId: exam.questionLinks[0].question.lessonId,
            submissionKey: randomUUID(),
            examVersion: exam.version,
            score: 80,
            passed: true,
            passThreshold: 80,
          },
        });
      };
      const complete = async (slug: string) =>
        prisma.lessonProgress.create({
          data: {
            userId: a.id,
            lessonId: lessonId.get(slug)!,
            status: "COMPLETED",
            completedAt: new Date(),
          },
        });
      await pass("fundamental-it-skills-chapter");
      await complete("hardware-and-troubleshooting");
      await pass("fundamental-it-skills-final");
      await pass("operating-systems-chapter");
      await complete("files-and-permissions");
      await pass("operating-systems-final");
      for (const slug of lessonSlugs.slice(2, 6)) await complete(slug);
      await pass("networking-foundations-chapter");
      expect((await getNetworkPreparationPreview(a.id))?.readyToPrepare).toBe(
        false,
      );
      expect((await getNetworkPreparationPreview(a.id))?.labConfirmed).toBe(
        false,
      );
      const beforeLab = await getNetworkPreparationPreview(a.id);
      expect(beforeLab?.objectives.filter((item) => item.labs.length > 0)).toHaveLength(2);
      expect(beforeLab?.objectives.filter((item) => item.labs.some((lab) => lab.confirmed))).toHaveLength(0);
      const lab = await prisma.lab.findUniqueOrThrow({
        where: { slug: "two-lan-routing" },
        select: { id: true, version: true, rubric: true },
      });
      const criteria = (lab.rubric as { criteria: { id: string }[] }).criteria;
      await prisma.labSubmission.create({
        data: {
          userId: a.id,
          labId: lab.id,
          labVersion: lab.version,
          checklist: Object.fromEntries(
            criteria.map((item) => [item.id, true]),
          ),
          status: "LEARNER_CONFIRMED",
        },
      });
      expect((await getNetworkPreparationPreview(a.id))?.readyToPrepare).toBe(
        true,
      );
      expect((await getNetworkPreparationPreview(a.id))?.objectives.filter((item) => item.labs.some((lab) => lab.confirmed))).toHaveLength(2);
      expect((await getNetworkPreparationPreview(b.id))?.readyToPrepare).toBe(
        false,
      );

      mockLearner.id = a.id;
      const form = new FormData();
      form.set("choice", "ACCEPTED");
      await expect(updatePreparationPreference(form)).rejects.toThrow(
        "REDIRECT:/dashboard",
      );
      const track = await prisma.certification.findUniqueOrThrow({
        where: { slug: "network-plus-preview" },
        select: { id: true },
      });
      const saved = await prisma.certificationReadiness.findUniqueOrThrow({
        where: {
          userId_certificationId: { userId: a.id, certificationId: track.id },
        },
      });
      expect(saved.readyToPrepare).toBe(true);
      expect(saved.readyToBook).toBe(false);
      expect(
        await prisma.certificationReadiness.count({ where: { userId: b.id } }),
      ).toBe(0);
      form.set("choice", "SNOOZED");
      await expect(updatePreparationPreference(form)).rejects.toThrow(
        "REDIRECT:/dashboard",
      );
      const enrollment = await prisma.certificationEnrollment.findUniqueOrThrow(
        {
          where: {
            userId_certificationId: { userId: a.id, certificationId: track.id },
          },
        },
      );
      expect(enrollment.state).toBe("SNOOZED");
      expect(enrollment.snoozedUntil!.getTime()).toBeGreaterThan(Date.now());
      expect((await getNetworkPreparationPreview(a.id))?.readyToPrepare).toBe(
        true,
      );

      const synthetic = await prisma.certification.create({
        data: {
          slug: `readiness-preview-${randomUUID()}`,
          provider: "Internal",
          name: "Version check",
          objectiveVersion: 1,
          active: true,
        },
        select: { id: true, slug: true },
      });
      testCertificationId = synthetic.id;
      const mappedSlugs = lessonSlugs.slice(2);
      for (const [index, slug] of mappedSlugs.entries()) {
        await prisma.certificationObjective.create({
          data: {
            certificationId: synthetic.id,
            version: 1,
            key: `skill-${index}`,
            title: slug,
            lessonLinks: { create: { lessonId: lessonId.get(slug)! } },
          },
        });
      }
      expect(
        (await getNetworkPreparationPreview(a.id, synthetic.slug))
          ?.readyToPrepare,
      ).toBe(true);
      await prisma.certification.update({
        where: { id: synthetic.id },
        data: { objectiveVersion: 2 },
      });
      expect(
        (await getNetworkPreparationPreview(a.id, synthetic.slug))
          ?.readyToPrepare,
      ).toBe(false);
    });
  },
);
