import { randomUUID } from "node:crypto";
import { PrismaClient } from "@prisma/client";

if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("USER:PASSWORD@HOST")) {
  console.error("Configure a development DATABASE_URL before checking auth constraints.");
  process.exit(1);
}

const prisma = new PrismaClient();
const email = `auth-check-${randomUUID()}@example.invalid`;
const rollback = new Error("ROLLBACK_AUTH_CHECK");

try {
  try {
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({ data: { email, name: "Synthetic learner" } });
      if (user.role !== "LEARNER") throw new Error("New account did not receive the learner role.");
      throw rollback;
    });
    throw new Error("Test transaction unexpectedly committed.");
  } catch (error) {
    if (error !== rollback) throw error;
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.user.create({ data: { email, name: "Synthetic learner" } });
      await tx.user.create({ data: { email, name: "Duplicate learner" } });
    });
    throw new Error("Database accepted a duplicate email.");
  } catch (error) {
    if (error?.code !== "P2002") throw error;
  }

  console.log("Auth database checks passed: learner role default and duplicate email rejection.");
} catch {
  console.error("Auth database check failed. Confirm the credentials migration is applied.");
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
