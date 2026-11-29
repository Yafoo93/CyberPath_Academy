import { createHmac, randomUUID } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { consumeAuthAttempt } from "../lib/auth/throttle.ts";

if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("USER:PASSWORD@HOST")) {
  console.error("Configure a development DATABASE_URL before checking auth throttling.");
  process.exit(1);
}

const prisma = new PrismaClient();
const rollback = new Error("ROLLBACK_THROTTLE_CHECK");
try {
  try {
    await prisma.$transaction(async (tx) => {
      const subject = `${randomUUID()}@example.invalid`;
      const calls = [];
      for (let attempt = 0; attempt < 3; attempt += 1) {
        calls.push(await consumeAuthAttempt(tx, "synthetic-test-key", "login", subject, 2, 60_000));
      }
      if (calls.join(",") !== "true,true,false") {
        throw new Error("Throttle did not reject the third attempt.");
      }
      const key = createHmac("sha256", "synthetic-test-key")
        .update(`login:${subject}`)
        .digest("hex");
      await tx.authThrottle.update({
        where: { key },
        data: { resetAt: new Date(Date.now() - 1_000) },
      });
      if (!(await consumeAuthAttempt(tx, "synthetic-test-key", "login", subject, 2, 60_000))) {
        throw new Error("Throttle did not reset after its window expired.");
      }
      if (!(await consumeAuthAttempt(tx, "synthetic-test-key", "register", subject, 2, 60_000))) {
        throw new Error("Registration and login limits were not isolated.");
      }
      throw rollback;
    });
  } catch (error) {
    if (error !== rollback) throw error;
  }
  console.log("Auth throttling verified: limit, window reset, and scope isolation; records rolled back.");
} catch {
  console.error("Auth throttling check failed.");
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
