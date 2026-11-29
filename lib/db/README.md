# Database boundary

`client.ts` exports a single Prisma Client instance, reused across hot reloads during development. Use it only from server code. Keep database calls behind authenticated, authorized server paths as learning models are added. Progress, attempts, and lab records are authoritative in PostgreSQL.
