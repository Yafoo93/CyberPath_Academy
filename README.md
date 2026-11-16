# CyberPath Academy — Codex development handoff

## Local scaffold

Install Node.js 20.9 or later and run `npm.cmd install` on Windows PowerShell. Copy `.env.example` to `.env.local` when database and authentication work begins, replacing placeholders only in the local file. Run `npm.cmd run dev` and open `http://localhost:3000`. Use `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run test`, `npm.cmd run format:check`, and `npm.cmd run build` to check the scaffold. `npm.cmd run format` applies formatting. The current page is the starting shell; learner registration, courses, database, and assessments are future checklist stages.

## Check the initial structure locally

1. Run `npm.cmd run dev` and open `http://localhost:3000`. You should see “A clear path into cybersecurity” on a white page with violet accents.
2. Confirm that `app/(learn)/page.tsx` imports `components/welcome.tsx`. The `(learn)` grouping does not appear in the URL.
3. Run `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd run build`. Each should finish with exit code 0; the build should list `/` as a route.

Stop the development server with Ctrl+C when finished. Do not run Prisma migrations or seed commands yet: `prisma/` currently documents the boundary but has no schema or database connection. There is no sign-in page yet. `npm.cmd run test` runs the initial home-page render smoke test.

A free-tier-first, self-paced cybersecurity learning platform inspired by the pedagogical structure of The Odin Project and the topical breadth of roadmap.sh. Original content only; link to third-party resources rather than copying them.

## Stack

Next.js App Router, TypeScript, Tailwind CSS, Auth.js, Prisma, Neon PostgreSQL, MDX, Vercel. No Render or Django backend in MVP.

## Quick start for Codex

1. Read `AGENTS.md` and all files under `docs/` and `curriculum/`.
2. Scaffold the app in this repository.
3. Implement milestone 1 from `docs/DEVELOPMENT_ROADMAP.md`.
4. Run lint, typecheck, tests, and build; report any blocked checks.
5. Never claim external resource links or exam versions have been verified unless checked.

## Free-tier principles

Personal/non-commercial Vercel Hobby use only where terms permit. Neon free tier subject to current limits. Avoid video hosting, always-on lab infrastructure, untrusted code execution, large evidence uploads, paid services, and scheduled background workers. Use local labs and external links. Costs, terms, and quotas must be checked before deployment.

## Web security specialization (new)

The handoff includes `curriculum/WEB_APP_SECURITY_TRACK.md`, an eight-module Web Application Security & AI-Assisted Development Security pathway. The MVP learner path begins with introductory IT and operating-system lessons before the first complete networking chapter; the dedicated web-security track follows in a later milestone.
