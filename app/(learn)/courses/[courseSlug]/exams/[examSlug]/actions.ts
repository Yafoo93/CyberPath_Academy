"use server";

import { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";
import { authSecret } from "@/lib/auth/secret";
import { requireLearner } from "@/lib/auth/session";
import { consumeAuthAttempt } from "@/lib/auth/throttle";
import { canTakeExam } from "@/lib/assessment/exam-access";
import { verifyExamTicket } from "@/lib/assessment/exam-token";
import { prisma } from "@/lib/db/client";

export async function submitExam(formData: FormData) {
  const user = await requireLearner();
  const rawToken = formData.get("examTicket");
  const ticket =
    typeof rawToken === "string" ? verifyExamTicket(rawToken) : null;
  if (!ticket || ticket.userId !== user.id) redirect("/roadmap");
  const exam = await prisma.exam.findFirst({
    where: {
      id: ticket.examId,
      published: true,
      version: ticket.examVersion,
      course: { published: true },
    },
    include: { course: { select: { slug: true } } },
  });
  if (!exam) redirect("/roadmap");
  const examUrl = `/courses/${exam.course.slug}/exams/${exam.slug}`;

  const prior = await prisma.examAttempt.findUnique({
    where: {
      userId_submissionKey: {
        userId: user.id,
        submissionKey: ticket.submissionKey,
      },
    },
    select: { id: true, examId: true },
  });
  if (prior && prior.examId === exam.id)
    redirect(`${examUrl}/attempts/${prior.id}`);
  if (!(await canTakeExam(exam, user.id))) redirect(`${examUrl}?error=locked`);
  if (ticket.questionIds.length !== exam.questionCount)
    redirect(`${examUrl}?error=invalid`);

  const questions = await prisma.question.findMany({
    where: {
      id: { in: ticket.questionIds },
      version: exam.version,
      active: true,
      examLinks: { some: { examId: exam.id } },
    },
    include: { options: { select: { id: true, isCorrect: true } } },
  });
  if (questions.length !== exam.questionCount)
    redirect(`${examUrl}?error=invalid`);
  const byId = new Map(questions.map((question) => [question.id, question]));
  const responses = [];
  for (const [index, questionId] of ticket.questionIds.entries()) {
    const choices = formData.getAll(`answer:${questionId}`);
    if (choices.length !== 1 || typeof choices[0] !== "string")
      redirect(`${examUrl}?error=invalid`);
    const question = byId.get(questionId);
    const option = question?.options.find((item) => item.id === choices[0]);
    if (!option) redirect(`${examUrl}?error=invalid`);
    responses.push({
      questionId,
      selectedOptionId: option.id,
      position: index + 1,
      correct: option.isCorrect,
    });
  }
  if (
    !(await consumeAuthAttempt(
      prisma,
      authSecret,
      "exam",
      user.id,
      12,
      60 * 60_000,
    ))
  )
    redirect(`${examUrl}?error=limited`);

  const score = Math.round(
    (responses.filter((item) => item.correct).length * 100) /
      exam.questionCount,
  );
  let attemptId: string;
  try {
    const attempt = await prisma.examAttempt.create({
      data: {
        userId: user.id,
        examId: exam.id,
        lessonId: questions[0].lessonId,
        submissionKey: ticket.submissionKey,
        examVersion: exam.version,
        passThreshold: exam.passThreshold,
        score,
        passed: score >= exam.passThreshold,
        responses: { create: responses },
      },
      select: { id: true },
    });
    attemptId = attempt.id;
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const existing = await prisma.examAttempt.findUnique({
        where: {
          userId_submissionKey: {
            userId: user.id,
            submissionKey: ticket.submissionKey,
          },
        },
        select: { id: true, examId: true },
      });
      if (existing?.examId === exam.id)
        redirect(`${examUrl}/attempts/${existing.id}`);
    }
    throw error;
  }
  redirect(`${examUrl}/attempts/${attemptId}`);
}
