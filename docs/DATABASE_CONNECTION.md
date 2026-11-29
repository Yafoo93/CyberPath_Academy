# Database connection and local setup

CyberPath Academy stores course structure, Auth.js records, exams, labs, and learner progress in PostgreSQL through Prisma. The current local development database has already been migrated and seeded. These instructions are for a fresh local database or a new developer machine.

## Configure a development database

1. Start a local PostgreSQL instance or create a separate Neon development database. Keep it separate from preview and production.
2. Copy `.env.example` to `.env.local`. Set `DATABASE_URL` and `DIRECT_URL` to the development database. For local PostgreSQL, both may be the same URL. For Neon, use its pooled URL for `DATABASE_URL` and direct URL for `DIRECT_URL`; both must refer to the same development database.
3. Keep `.env.local` out of Git. Do not paste connection strings into chat, issues, screenshots, or logs.
4. Run `npm.cmd run db:check` in Windows PowerShell. It should print `Database connection successful.` If it fails, check the URL, password encoding, database state, and local port without sharing the secret.

Use `npm` instead of `npm.cmd` in shells that do not need the Windows command shim. To inspect the schema without database writes, run `npm.cmd run db:validate` and `npm.cmd run db:seed:check`.

## Fresh database migration and seed

Only for a **new, empty development or disposable test database**:

1. Run `node --env-file=.env.example --env-file-if-exists=.env.local node_modules/prisma/build/index.js migrate deploy`. This applies all checked-in migrations from `prisma/migrations/`.
2. Run `npm.cmd run db:generate` to generate Prisma Client.
3. Run `npm.cmd run db:seed` to add the original course, lesson, exam, resource, lab, and internal preparation-preview records.
4. Run `npm.cmd run db:verify`, `npm.cmd run db:verify:exam-seed`, `npm.cmd run db:verify:lab-seed`, and `npm.cmd run db:verify:certification-seed` to check the seed.

Stop `npm run dev` before Prisma generation on Windows; its engine file can be locked by the running server. Do not use `prisma db push` instead of migrations, because the checked-in SQL includes prerequisite guards. Do not run the fresh-database sequence against production or a database with unrelated data you need to preserve.

## Environment separation and focused checks

Use separate credentials and databases for development, preview, and production. A disposable test database is preferred for write tests. The focused local integration commands create and remove synthetic learners and may run against the local development database; never point them at preview or production:

- `npm.cmd run db:verify:progression` checks prerequisite, exam, lab, and learner-isolation rules.
- `npm.cmd run db:verify:exam-write` checks exam submission boundaries and idempotency.
- `npm.cmd run db:verify:constraints` checks selected database constraints inside rollback transactions.

The ordinary `npm.cmd test` command runs tests that do not need a database when no connection URL is loaded. Candidate resource links without a review date remain hidden from lesson pages.
