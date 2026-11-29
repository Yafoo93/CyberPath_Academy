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
import { completeLesson } from "@/app/(learn)/courses/[courseSlug]/lessons/[lessonSlug]/actions";

const userIds: string[] = [];
afterAll(async () => {
  if (userIds.length)
    await prisma.user.deleteMany({ where: { id: { in: userIds } } });
  await prisma.$disconnect();
});

describe.skipIf(!process.env.DATABASE_URL)("lesson completion action", () => {
  it("rejects another learner's evidence and preserves the first completion time", async () => {
    const [a, b] = await Promise.all(
      [0, 1].map(() =>
        prisma.user.create({
          data: { email: `completion-${randomUUID()}@example.invalid` },
          select: { id: true },
        }),
      ),
    );
    userIds.push(a.id, b.id);
    const lesson = await prisma.lesson.findFirstOrThrow({
      where: {
        slug: "hardware-and-troubleshooting",
        chapter: { module: { course: { slug: "fundamental-it-skills" } } },
      },
      select: { id: true },
    });
    const exam = await prisma.exam.findUniqueOrThrow({
      where: { slug: "fundamental-it-skills-chapter" },
      select: { id: true, version: true },
    });
    await prisma.examAttempt.create({
      data: {
        userId: a.id,
        lessonId: lesson.id,
        examId: exam.id,
        examVersion: exam.version,
        submissionKey: randomUUID(),
        score: 80,
        passed: true,
        passThreshold: 80,
      },
    });
    const form = new FormData();
    form.set("lessonId", lesson.id);
    mockLearner.id = b.id;
    await expect(completeLesson(form)).rejects.toThrow(
      "REDIRECT:/courses/fundamental-it-skills/lessons/hardware-and-troubleshooting?error=requirements",
    );
    expect(
      await prisma.lessonProgress.count({
        where: { userId: b.id, lessonId: lesson.id },
      }),
    ).toBe(0);
    mockLearner.id = a.id;
    await expect(completeLesson(form)).rejects.toThrow(
      "REDIRECT:/courses/fundamental-it-skills/lessons/hardware-and-troubleshooting",
    );
    const first = await prisma.lessonProgress.findUniqueOrThrow({
      where: { userId_lessonId: { userId: a.id, lessonId: lesson.id } },
    });
    expect(first.status).toBe("COMPLETED");
    await expect(completeLesson(form)).rejects.toThrow(
      "REDIRECT:/courses/fundamental-it-skills/lessons/hardware-and-troubleshooting",
    );
    const second = await prisma.lessonProgress.findUniqueOrThrow({
      where: { userId_lessonId: { userId: a.id, lessonId: lesson.id } },
    });
    expect(second.completedAt).toEqual(first.completedAt);
    expect(
      await prisma.lessonProgress.count({
        where: { userId: a.id, lessonId: lesson.id },
      }),
    ).toBe(1);
  });
});
