import { randomUUID } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { getLearnerOverview } from "../lib/progression/overview.ts";

if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("USER:PASSWORD@HOST")) {
  console.error("Configure a development DATABASE_URL before checking progress isolation.");
  process.exit(1);
}

const prisma = new PrismaClient();
const rollback = new Error("ROLLBACK_PROGRESS_CHECK");
try {
  try {
    await prisma.$transaction(async (tx) => {
      const lesson = await tx.lesson.findFirst({ where: { published: true }, select: { id: true } });
      if (!lesson) throw new Error("Seed a published lesson before this check.");

      const accountA = await tx.user.create({
        data: { email: `progress-a-${randomUUID()}@example.invalid` },
      });
      const accountB = await tx.user.create({
        data: { email: `progress-b-${randomUUID()}@example.invalid` },
      });
      await tx.lessonProgress.create({
        data: {
          userId: accountA.id,
          lessonId: lesson.id,
          status: "COMPLETED",
          completedAt: new Date(),
        },
      });

      const [overviewA, overviewB] = await Promise.all([
        getLearnerOverview(tx, accountA.id),
        getLearnerOverview(tx, accountB.id),
      ]);
      if (overviewA.completedLessons !== 1 || overviewB.completedLessons !== 0) {
        throw new Error("A learner's completion appeared in another learner's overview.");
      }
      throw rollback;
    });
  } catch (error) {
    if (error !== rollback) throw error;
  }
  console.log("Progress isolation verified for two synthetic learners; transaction rolled back.");
} catch {
  console.error("Progress isolation check failed.");
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
