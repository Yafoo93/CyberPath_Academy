// @vitest-environment node
import { createHmac, randomUUID } from "node:crypto";
import { afterAll, describe, expect, it, vi } from "vitest";

const mockLearner = vi.hoisted(() => ({ id: "" }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/auth/session", () => ({
  requireLearner: async () => ({ id: mockLearner.id }),
}));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`REDIRECT:${url}`);
  },
}));

import { prisma } from "@/lib/db/client";
import { authSecret } from "@/lib/auth/secret";
import { issueExamTicket } from "@/lib/assessment/exam-token";
import { submitExam } from "@/app/(learn)/courses/[courseSlug]/exams/[examSlug]/actions";

const userIds: string[] = [];
afterAll(async () => {
  if (userIds.length) {
    await prisma.user.deleteMany({ where: { id: { in: userIds } } });
    const keys = userIds.map((id) =>
      createHmac("sha256", authSecret).update(`exam:${id}`).digest("hex"),
    );
    await prisma.authThrottle.deleteMany({ where: { key: { in: keys } } });
  }
  await prisma.$disconnect();
});

describe.skipIf(!process.env.DATABASE_URL || !authSecret)(
  "exam submission boundary",
  () => {
    it("rejects cross-user and wrong-question answers, ignores client scores, and deduplicates", async () => {
      const [a, b] = await Promise.all(
        [0, 1].map(() =>
          prisma.user.create({
            data: { email: `exam-write-${randomUUID()}@example.invalid` },
            select: { id: true },
          }),
        ),
      );
      userIds.push(a.id, b.id);
      const exam = await prisma.exam.findUniqueOrThrow({
        where: { slug: "fundamental-it-skills-chapter" },
        select: {
          id: true,
          version: true,
          questionLinks: {
            select: {
              question: {
                select: {
                  id: true,
                  options: { select: { id: true, isCorrect: true } },
                },
              },
            },
          },
        },
      });
      const questions = exam.questionLinks.map((link) => link.question);
      expect(questions).toHaveLength(10);
      const ticket = issueExamTicket(
        a.id,
        exam.id,
        exam.version,
        questions.map((question) => question.id),
      );
      const makeForm = () => {
        const form = new FormData();
        form.set("examTicket", ticket);
        form.set("score", "100");
        form.set("passed", "true");
        for (const question of questions)
          form.set(
            `answer:${question.id}`,
            question.options.find((option) => option.isCorrect)!.id,
          );
        return form;
      };
      mockLearner.id = b.id;
      await expect(submitExam(makeForm())).rejects.toThrow("REDIRECT:/roadmap");
      mockLearner.id = a.id;
      const invalid = makeForm();
      invalid.set(`answer:${questions[0].id}`, questions[1].options[0].id);
      await expect(submitExam(invalid)).rejects.toThrow("error=invalid");
      expect(
        await prisma.examAttempt.count({
          where: { userId: a.id, examId: exam.id },
        }),
      ).toBe(0);

      const valid = makeForm();
      valid.set(
        `answer:${questions[0].id}`,
        questions[0].options.find((option) => !option.isCorrect)!.id,
      );
      await expect(submitExam(valid)).rejects.toThrow(
        "REDIRECT:/courses/fundamental-it-skills/exams/fundamental-it-skills-chapter/attempts/",
      );
      const attempt = await prisma.examAttempt.findFirstOrThrow({
        where: { userId: a.id, examId: exam.id },
      });
      expect(attempt.score).toBe(90);
      expect(attempt.passed).toBe(true);
      await expect(submitExam(valid)).rejects.toThrow(attempt.id);
      expect(
        await prisma.examAttempt.count({
          where: { userId: a.id, examId: exam.id },
        }),
      ).toBe(1);
      expect(await prisma.examAttempt.count({ where: { userId: b.id } })).toBe(
        0,
      );
    });
  },
);
