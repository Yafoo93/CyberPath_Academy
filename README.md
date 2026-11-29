# CyberPath Academy

CyberPath Academy is a beginner-friendly cybersecurity learning app. Learners can register, study original lessons, take chapter and course exams, submit a learner-confirmed Packet Tracer lab checklist, keep separate progress records, and manage an optional networking certification-preparation preview. The current path starts with Fundamental IT Skills, then Operating Systems, then Networking Foundations. Lessons are written to explain concepts before asking learners to practice.

## Local setup

Use Node.js 20.9 or later and a local PostgreSQL development database. The project uses Next.js App Router, TypeScript, Tailwind CSS, Auth.js, Prisma, and PostgreSQL. Windows PowerShell commands use `npm.cmd`; in other shells, use `npm`.

1. Run `npm.cmd install`.
2. Copy `.env.example` to `.env.local`. Set development-only `DATABASE_URL`, `DIRECT_URL`, and a strong `AUTH_SECRET`. Keep `.env.local` private and out of Git. See [database connection setup](docs/DATABASE_CONNECTION.md) and [authentication setup](docs/AUTH_SETUP.md).
3. Confirm PostgreSQL is running. Run `npm.cmd run db:check`.
4. For a **new, empty development database**, run `node --env-file=.env.example --env-file-if-exists=.env.local node_modules/prisma/build/index.js migrate deploy`, then `npm.cmd run db:seed`. Existing local databases that were migrated and seeded do not need these steps again.
5. Run `npm.cmd run dev` and open `http://localhost:3000`. Register a learner account and start at `/roadmap`.

On Windows, stop the dev server with Ctrl+C before `npm.cmd run db:generate` or `npm.cmd run build`; the running server can hold Prisma's engine file open.

## Checks

- `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test`, and `npm.cmd run build` check the code. The ordinary test command skips database integration files unless a database URL is supplied.
- `npm.cmd run db:verify:exam-seed` and `npm.cmd run db:verify:lab-seed` check the seeded assessments and lab.
- `npm.cmd run db:verify:certification-seed` checks the five internal preparation skill mappings. `npm.cmd run db:verify:readiness` checks the optional recommendation with synthetic learners.
- `npm.cmd run db:verify:progression` and `npm.cmd run db:verify:exam-write` run focused database integration checks with temporary synthetic learner records. Use a disposable test database where possible, or the local development database; never point these commands at preview or production.
- Follow the [local MVP acceptance checklist](docs/MVP_ACCEPTANCE.md) for the browser-only learner, keyboard, mobile, and navigation checks.

## Content and project notes

Lessons are trusted, versioned MDX in `content/lessons`; course structure, exams, labs, and learner progress are in PostgreSQL. See the [lesson authoring guide](docs/LESSON_AUTHORING.md), [development checklist](docs/DEVELOPMENT_CHECKLIST.md), and [security review](docs/MVP_SECURITY_REVIEW.md). The optional Web Application Security pathway is planned in [its curriculum map](curriculum/WEB_APP_SECURITY_TRACK.md).

The Packet Tracer submission records what a learner confirms they observed. The app does not inspect `.pkt` files. The Network+ preparation preview uses internal CyberPath skill labels; it does not claim official exam objective coverage or booking readiness. Do not upload real credentials, private network data, or investigative evidence. Deployment terms, costs, official certification objectives, and production security settings must be reviewed before publishing the academy.
