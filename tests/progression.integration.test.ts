// @vitest-environment node
import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { prisma } from "@/lib/db/client";
import { getProgressionSnapshot } from "@/lib/progression/lesson-state";
import { canTakeExam } from "@/lib/assessment/exam-access";

const users: string[] = [];
afterAll(async () => {
  if (users.length)
    await prisma.user.deleteMany({ where: { id: { in: users } } });
  await prisma.$disconnect();
});

describe.skipIf(!process.env.DATABASE_URL)(
  "progression with separate learners",
  () => {
    it("requires current exam, lab, and prior-course evidence before unlocking", async () => {
      const [learnerA, learnerB] = await Promise.all(
        [0, 1].map(() =>
          prisma.user.create({
            data: { email: `progress-${randomUUID()}@example.invalid` },
            select: { id: true },
          }),
        ),
      );
      users.push(learnerA.id, learnerB.id);
      const lessons = await prisma.lesson.findMany({
        where: {
          published: true,
          chapter: {
            module: { course: { path: { slug: "cybersecurity-foundations" } } },
          },
        },
        select: { id: true, slug: true },
      });
      const bySlug = new Map(lessons.map((lesson) => [lesson.slug, lesson.id]));
      const exams = await prisma.exam.findMany({
        where: {
          slug: {
            in: [
              "fundamental-it-skills-chapter",
              "fundamental-it-skills-final",
              "operating-systems-chapter",
              "operating-systems-final",
              "networking-foundations-chapter",
              "networking-scope-chapter",
              "networking-nat-chapter",
              "networking-protocols-chapter",
              "networking-tls-chapter",
              "networking-time-chapter",
              "networking-storage-chapter",
              "networking-packet-observation-chapter",
              "networking-foundations-final",
              "security-skills-and-knowledge-chapter",
              "security-defense-chapter",
              "security-identity-chapter",
              "security-cryptography-chapter",
              "security-attacks-chapter",
              "security-vulnerability-chapter",
              "security-detection-chapter",
              "security-incident-chapter",
              "security-forensics-chapter",
              "security-intelligence-chapter",
              "security-frameworks-chapter",
              "security-skills-and-knowledge-final",
              "cloud-skills-chapter",
              "cloud-skills-final",
              "cloud-storage-chapter",
              "cloud-identity-chapter",
              "cloud-compute-chapter",
              "cloud-iac-chapter",
              "cloud-providers-chapter",
              "programming-for-security-chapter",
              "programming-for-security-final",
              "programming-files-chapter",
              "programming-json-chapter",
              "programming-bash-chapter",
              "programming-powershell-chapter",
              "programming-javascript-chapter",
            ],
          },
        },
        select: {
          id: true,
          slug: true,
          version: true,
          questionLinks: {
            take: 1,
            select: { question: { select: { lessonId: true } } },
          },
        },
      });
      const examBySlug = new Map(exams.map((exam) => [exam.slug, exam]));
      async function attempt(slug: string, passed: boolean, version?: number) {
        const exam = examBySlug.get(slug)!;
        await prisma.examAttempt.create({
          data: {
            userId: learnerA.id,
            examId: exam.id,
            lessonId: exam.questionLinks[0].question.lessonId,
            submissionKey: randomUUID(),
            examVersion: version ?? exam.version,
            passThreshold: 80,
            score: passed ? 80 : 70,
            passed,
          },
        });
      }
      const state = async (userId: string, slug: string) =>
        (await getProgressionSnapshot(userId)).states.get(bySlug.get(slug)!)!;

      expect(
        (await state(learnerA.id, "hardware-and-troubleshooting")).eligible,
      ).toBe(true);
      expect((await state(learnerA.id, "files-and-permissions")).eligible).toBe(
        false,
      );
      await attempt("fundamental-it-skills-chapter", false);
      expect(
        (await state(learnerA.id, "hardware-and-troubleshooting")).canComplete,
      ).toBe(false);
      await attempt("fundamental-it-skills-chapter", true);
      expect(
        (await state(learnerA.id, "hardware-and-troubleshooting")).canComplete,
      ).toBe(true);
      await prisma.lessonProgress.create({
        data: {
          userId: learnerA.id,
          lessonId: bySlug.get("hardware-and-troubleshooting")!,
          status: "COMPLETED",
          completedAt: new Date(),
        },
      });
      expect((await state(learnerA.id, "files-and-permissions")).eligible).toBe(
        false,
      );
      await attempt("fundamental-it-skills-final", true, 1);
      expect((await state(learnerA.id, "files-and-permissions")).eligible).toBe(
        false,
      );
      await attempt("fundamental-it-skills-final", true, 2);
      expect((await state(learnerA.id, "files-and-permissions")).eligible).toBe(
        false,
      );
      await attempt("fundamental-it-skills-final", true, 3);
      expect((await state(learnerA.id, "files-and-permissions")).eligible).toBe(
        false,
      );
      await attempt("fundamental-it-skills-final", true);
      expect((await state(learnerA.id, "files-and-permissions")).eligible).toBe(
        true,
      );
      expect((await state(learnerB.id, "files-and-permissions")).eligible).toBe(
        false,
      );

      await attempt("operating-systems-chapter", true);
      await prisma.lessonProgress.create({
        data: {
          userId: learnerA.id,
          lessonId: bySlug.get("files-and-permissions")!,
          status: "COMPLETED",
          completedAt: new Date(),
        },
      });
      await attempt("operating-systems-final", true, 1);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(false);
      await attempt("operating-systems-final", true, 2);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(false);
      await attempt("operating-systems-final", true, 3);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(false);
      await attempt("operating-systems-final", true, 4);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(false);
      await attempt("operating-systems-final", true, 5);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(false);
      await attempt("operating-systems-final", true, 6);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(false);
      await attempt("operating-systems-final", true, 7);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(false);
      await attempt("operating-systems-final", true, 8);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(false);
      await attempt("operating-systems-final", true, 9);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(false);
      await attempt("operating-systems-final", true, 10);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(false);
      expect((await state(learnerA.id, "python-foundations-for-security")).eligible).toBe(false);
      await attempt("operating-systems-final", true);
      expect((await state(learnerA.id, "python-foundations-for-security")).eligible).toBe(true);
      const programmingFinal = await prisma.exam.findUniqueOrThrow({ where: { slug: "programming-for-security-final" } });
      expect(await canTakeExam(programmingFinal, learnerA.id)).toBe(false);
      await attempt("programming-for-security-chapter", true);
      expect((await state(learnerA.id, "python-foundations-for-security")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("python-foundations-for-security")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "python-files-functions-and-safe-parsing")).eligible).toBe(true);
      await attempt("programming-files-chapter", true);
      expect((await state(learnerA.id, "python-files-functions-and-safe-parsing")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("python-files-functions-and-safe-parsing")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "python-dictionaries-and-json")).eligible).toBe(true);
      await attempt("programming-json-chapter", true);
      expect((await state(learnerA.id, "python-dictionaries-and-json")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("python-dictionaries-and-json")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "bash-scripting-for-security")).eligible).toBe(false);
      expect((await state(learnerA.id, "ipv4-and-subnetting")).eligible).toBe(true);
      for (const slug of [
        "ipv4-and-subnetting",
        "osi-and-tcp-ip",
        "switches-and-routers",
        "dns-and-dhcp",
      ]) {
        expect((await state(learnerA.id, slug)).canComplete).toBe(true);
        await prisma.lessonProgress.create({
          data: {
            userId: learnerA.id,
            lessonId: bySlug.get(slug)!,
            status: "COMPLETED",
            completedAt: new Date(),
          },
        });
      }
      expect((await state(learnerA.id, "tcp-handshake")).eligible).toBe(true);
      expect((await state(learnerA.id, "tcp-handshake")).canComplete).toBe(
        false,
      );
      await attempt("networking-foundations-chapter", true);
      expect((await state(learnerA.id, "tcp-handshake")).canComplete).toBe(
        false,
      );
      const lab = await prisma.lab.findUniqueOrThrow({
        where: { slug: "two-lan-routing" },
        select: { id: true, version: true, rubric: true },
      });
      const criteria = (lab.rubric as { criteria: { id: string }[] }).criteria;
      await prisma.labSubmission.create({
        data: {
          userId: learnerA.id,
          labId: lab.id,
          labVersion: lab.version,
          checklist: Object.fromEntries(
            criteria.map((item) => [item.id, true]),
          ),
          status: "LEARNER_CONFIRMED",
        },
      });
      expect((await state(learnerA.id, "tcp-handshake")).canComplete).toBe(
        true,
      );
      expect((await state(learnerA.id, "network-scope-and-vlans")).eligible).toBe(false);
      const networkFinal = await prisma.exam.findUniqueOrThrow({ where: { slug: "networking-foundations-final" } });
      expect(await canTakeExam(networkFinal, learnerA.id)).toBe(false);
      await prisma.lessonProgress.create({
        data: { userId: learnerA.id, lessonId: bySlug.get("tcp-handshake")!, status: "COMPLETED", completedAt: new Date() },
      });
      expect((await state(learnerA.id, "network-scope-and-vlans")).eligible).toBe(true);
      expect(await canTakeExam(networkFinal, learnerA.id)).toBe(false);
      await attempt("networking-scope-chapter", true);
      expect((await state(learnerA.id, "network-scope-and-vlans")).canComplete).toBe(true);
      await prisma.lessonProgress.create({
        data: { userId: learnerA.id, lessonId: bySlug.get("network-scope-and-vlans")!, status: "COMPLETED", completedAt: new Date() },
      });
      expect((await state(learnerA.id, "private-addressing-and-nat")).eligible).toBe(true);
      expect(await canTakeExam(networkFinal, learnerA.id)).toBe(false);
      await attempt("networking-nat-chapter", true);
      expect((await state(learnerA.id, "private-addressing-and-nat")).canComplete).toBe(true);
      await prisma.lessonProgress.create({
        data: { userId: learnerA.id, lessonId: bySlug.get("private-addressing-and-nat")!, status: "COMPLETED", completedAt: new Date() },
      });
      expect((await state(learnerA.id, "protocols-and-ports")).eligible).toBe(true);
      expect(await canTakeExam(networkFinal, learnerA.id)).toBe(false);
      await attempt("networking-protocols-chapter", true);
      expect((await state(learnerA.id, "protocols-and-ports")).canComplete).toBe(true);
      await prisma.lessonProgress.create({
        data: { userId: learnerA.id, lessonId: bySlug.get("protocols-and-ports")!, status: "COMPLETED", completedAt: new Date() },
      });
      expect((await state(learnerA.id, "tls-and-https")).eligible).toBe(true);
      expect(await canTakeExam(networkFinal, learnerA.id)).toBe(false);
      await attempt("networking-tls-chapter", true);
      expect((await state(learnerA.id, "tls-and-https")).canComplete).toBe(true);
      await prisma.lessonProgress.create({
        data: { userId: learnerA.id, lessonId: bySlug.get("tls-and-https")!, status: "COMPLETED", completedAt: new Date() },
      });
      expect((await state(learnerA.id, "network-time-synchronization")).eligible).toBe(true);
      expect(await canTakeExam(networkFinal, learnerA.id)).toBe(false);
      await attempt("networking-time-chapter", true);
      expect((await state(learnerA.id, "network-time-synchronization")).canComplete).toBe(true);
      await prisma.lessonProgress.create({
        data: { userId: learnerA.id, lessonId: bySlug.get("network-time-synchronization")!, status: "COMPLETED", completedAt: new Date() },
      });
      expect((await state(learnerA.id, "nas-and-san")).eligible).toBe(true);
      expect(await canTakeExam(networkFinal, learnerA.id)).toBe(false);
      await attempt("networking-storage-chapter", true);
      expect((await state(learnerA.id, "nas-and-san")).canComplete).toBe(true);
      await prisma.lessonProgress.create({
        data: { userId: learnerA.id, lessonId: bySlug.get("nas-and-san")!, status: "COMPLETED", completedAt: new Date() },
      });
      expect((await state(learnerA.id, "wireshark-packet-observation")).eligible).toBe(true);
      expect(await canTakeExam(networkFinal, learnerA.id)).toBe(false);
      await attempt("networking-packet-observation-chapter", true);
      expect((await state(learnerA.id, "wireshark-packet-observation")).canComplete).toBe(true);
      await prisma.lessonProgress.create({
        data: { userId: learnerA.id, lessonId: bySlug.get("wireshark-packet-observation")!, status: "COMPLETED", completedAt: new Date() },
      });
      expect(await canTakeExam(networkFinal, learnerA.id)).toBe(true);
      expect((await state(learnerA.id, "security-goals-and-risk")).eligible).toBe(false);
      await attempt("networking-foundations-final", true, 7);
      expect((await state(learnerA.id, "security-goals-and-risk")).eligible).toBe(false);
      await attempt("networking-foundations-final", true);
      expect((await state(learnerA.id, "security-goals-and-risk")).eligible).toBe(true);
      const securityFinal = await prisma.exam.findUniqueOrThrow({ where: { slug: "security-skills-and-knowledge-final" } });
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-skills-and-knowledge-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("security-goals-and-risk")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "defense-in-depth-and-zero-trust")).eligible).toBe(true);
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-defense-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("defense-in-depth-and-zero-trust")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "identity-and-access")).eligible).toBe(true);
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-identity-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("identity-and-access")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "cryptography-basics")).eligible).toBe(true);
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-cryptography-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("cryptography-basics")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "common-attacks-and-malware")).eligible).toBe(true);
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-attacks-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("common-attacks-and-malware")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "vulnerability-management-basics")).eligible).toBe(true);
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-vulnerability-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("vulnerability-management-basics")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "security-detection-and-monitoring")).eligible).toBe(true);
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-detection-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("security-detection-and-monitoring")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "incident-response-basics")).eligible).toBe(true);
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-incident-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("incident-response-basics")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "digital-forensics-basics")).eligible).toBe(true);
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-forensics-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("digital-forensics-basics")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "threat-intelligence-and-attack-basics")).eligible).toBe(true);
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-intelligence-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("threat-intelligence-and-attack-basics")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "security-frameworks-and-ethics")).eligible).toBe(true);
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(false);
      await attempt("security-frameworks-chapter", true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("security-frameworks-and-ethics")!, status: "COMPLETED", completedAt: new Date() } });
      expect(await canTakeExam(securityFinal, learnerA.id)).toBe(true);
      expect((await state(learnerA.id, "cloud-services-and-shared-responsibility")).eligible).toBe(false);
      await attempt("security-skills-and-knowledge-final", true, 10);
      const securityAttempts = await prisma.examAttempt.findMany({ where: { userId: learnerA.id, examId: securityFinal.id } });
      expect(securityAttempts.some((attempt) => attempt.passed && attempt.examVersion === securityFinal.version)).toBe(false);
      expect((await state(learnerA.id, "cloud-services-and-shared-responsibility")).eligible).toBe(false);
      await attempt("security-skills-and-knowledge-final", true);
      expect((await state(learnerA.id, "cloud-services-and-shared-responsibility")).eligible).toBe(true);
      const cloudFinal = await prisma.exam.findUniqueOrThrow({ where: { slug: "cloud-skills-final" } });
      expect(await canTakeExam(cloudFinal, learnerA.id)).toBe(false);
      await attempt("cloud-skills-chapter", true);
      expect((await state(learnerA.id, "cloud-services-and-shared-responsibility")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("cloud-services-and-shared-responsibility")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "cloud-storage-and-data-protection")).eligible).toBe(true);
      expect(await canTakeExam(cloudFinal, learnerA.id)).toBe(false);
      await attempt("cloud-storage-chapter", true);
      expect((await state(learnerA.id, "cloud-storage-and-data-protection")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("cloud-storage-and-data-protection")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "cloud-identity-and-access")).eligible).toBe(true);
      expect(await canTakeExam(cloudFinal, learnerA.id)).toBe(false);
      await attempt("cloud-identity-chapter", true);
      expect((await state(learnerA.id, "cloud-identity-and-access")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("cloud-identity-and-access")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "cloud-compute-and-serverless")).eligible).toBe(true);
      expect(await canTakeExam(cloudFinal, learnerA.id)).toBe(false);
      await attempt("cloud-compute-chapter", true);
      expect((await state(learnerA.id, "cloud-compute-and-serverless")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("cloud-compute-and-serverless")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "infrastructure-as-code-and-deployment")).eligible).toBe(true);
      expect(await canTakeExam(cloudFinal, learnerA.id)).toBe(false);
      await attempt("cloud-iac-chapter", true);
      expect((await state(learnerA.id, "infrastructure-as-code-and-deployment")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("infrastructure-as-code-and-deployment")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "cloud-providers-regions-and-service-choices")).eligible).toBe(true);
      expect(await canTakeExam(cloudFinal, learnerA.id)).toBe(false);
      await attempt("cloud-providers-chapter", true);
      expect((await state(learnerA.id, "cloud-providers-regions-and-service-choices")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("cloud-providers-regions-and-service-choices")!, status: "COMPLETED", completedAt: new Date() } });
      expect(await canTakeExam(cloudFinal, learnerA.id)).toBe(true);
      expect((await state(learnerA.id, "bash-scripting-for-security")).eligible).toBe(false);
      await attempt("cloud-skills-final", true, 5);
      expect((await state(learnerA.id, "bash-scripting-for-security")).eligible).toBe(false);
      await attempt("cloud-skills-final", true);
      expect(await canTakeExam(programmingFinal, learnerA.id)).toBe(false);
      expect((await state(learnerA.id, "bash-scripting-for-security")).eligible).toBe(true);
      expect(await canTakeExam(programmingFinal, learnerA.id)).toBe(false);
      await attempt("programming-bash-chapter", true);
      expect((await state(learnerA.id, "bash-scripting-for-security")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("bash-scripting-for-security")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "powershell-scripting-for-security")).eligible).toBe(true);
      expect(await canTakeExam(programmingFinal, learnerA.id)).toBe(false);
      await attempt("programming-powershell-chapter", true);
      expect((await state(learnerA.id, "powershell-scripting-for-security")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("powershell-scripting-for-security")!, status: "COMPLETED", completedAt: new Date() } });
      expect((await state(learnerA.id, "javascript-data-and-safe-output")).eligible).toBe(true);
      expect(await canTakeExam(programmingFinal, learnerA.id)).toBe(false);
      await attempt("programming-javascript-chapter", true);
      expect((await state(learnerA.id, "javascript-data-and-safe-output")).canComplete).toBe(true);
      await prisma.lessonProgress.create({ data: { userId: learnerA.id, lessonId: bySlug.get("javascript-data-and-safe-output")!, status: "COMPLETED", completedAt: new Date() } });
      expect(await canTakeExam(programmingFinal, learnerA.id)).toBe(true);
      expect((await state(learnerB.id, "tcp-handshake")).eligible).toBe(false);
      expect((await state(learnerB.id, "security-goals-and-risk")).eligible).toBe(false);
      expect((await state(learnerB.id, "cloud-services-and-shared-responsibility")).eligible).toBe(false);
      expect((await state(learnerB.id, "python-foundations-for-security")).eligible).toBe(false);
    });
  },
);
