import { createHmac } from "node:crypto";
import type { PrismaClient } from "@prisma/client";

export async function consumeAuthAttempt(
  db: Pick<PrismaClient, "$queryRaw">,
  secret: string,
  scope: "login" | "register" | "exam",
  email: string,
  limit: number,
  windowMs: number,
): Promise<boolean> {
  const key = createHmac("sha256", secret)
    .update(`${scope}:${email}`)
    .digest("hex");
  const resetAt = new Date(Date.now() + windowMs);

  const [counter] = await db.$queryRaw<{ attempts: number }[]>`
    INSERT INTO "AuthThrottle" ("key", "attempts", "resetAt")
    VALUES (${key}, 1, ${resetAt})
    ON CONFLICT ("key") DO UPDATE SET
      "attempts" = CASE
        WHEN "AuthThrottle"."resetAt" <= CURRENT_TIMESTAMP THEN 1
        ELSE "AuthThrottle"."attempts" + 1
      END,
      "resetAt" = CASE
        WHEN "AuthThrottle"."resetAt" <= CURRENT_TIMESTAMP THEN EXCLUDED."resetAt"
        ELSE "AuthThrottle"."resetAt"
      END
    RETURNING "attempts"
  `;
  return counter.attempts <= limit;
}
