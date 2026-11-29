import "server-only";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { authSecret } from "@/lib/auth/secret";

export type ExamTicket = {
  userId: string;
  examId: string;
  questionIds: string[];
  submissionKey: string;
  expiresAt: number;
  examVersion: number;
};

function signature(payload: string) {
  return createHmac("sha256", authSecret).update(payload).digest("base64url");
}

export function issueExamTicket(
  userId: string,
  examId: string,
  examVersion: number,
  questionIds: string[],
) {
  const ticket: ExamTicket = {
    userId,
    examId,
    questionIds,
    submissionKey: randomUUID(),
    expiresAt: Date.now() + 60 * 60_000,
    examVersion,
  };
  const payload = Buffer.from(JSON.stringify(ticket)).toString("base64url");
  return `${payload}.${signature(payload)}`;
}

export function verifyExamTicket(token: string): ExamTicket | null {
  const [payload, supplied, extra] = token.split(".");
  if (!payload || !supplied || extra || token.length > 4096) return null;
  const expected = Buffer.from(signature(payload));
  const actual = Buffer.from(supplied);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected))
    return null;
  try {
    const ticket = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as ExamTicket;
    if (
      typeof ticket.userId !== "string" ||
      typeof ticket.examId !== "string" ||
      typeof ticket.submissionKey !== "string" ||
      typeof ticket.expiresAt !== "number" ||
      ticket.expiresAt < Date.now() ||
      !Number.isInteger(ticket.examVersion) || ticket.examVersion < 1 ||
      !Array.isArray(ticket.questionIds) ||
      ticket.questionIds.length !== 10 ||
      new Set(ticket.questionIds).size !== 10 ||
      ticket.questionIds.some((id) => typeof id !== "string")
    )
      return null;
    return ticket;
  } catch {
    return null;
  }
}
