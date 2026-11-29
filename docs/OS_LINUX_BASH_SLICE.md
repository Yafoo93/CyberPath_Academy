# Bash Basics: Stage 12 slice

Operating Systems now has nine ordered chapters. The new original lesson teaches the shell's role, standard output, pipes, `>` versus `>>`, variables, single and double quotes, exit status, and a short script that learners inspect before running. Its optional practice writes only new named files in the learner's own Linux practice folder; a paper alternative covers the same concepts.

The chapter has ten original server-scored questions with explanations and an 80% pass requirement. The OS final is version 9 and selects ten questions across all nine chapters. Earlier final attempts remain in history but do not satisfy the current gate. No schema migration was needed.

## Reviewed resources

- Supporting: [Ubuntu The command line in depth](https://ubuntu.com/server/docs/tutorial/cli-in-depth/), checked November 27, 2026. Its stream, redirection, pipe, and variable sections extend the lesson.
- Optional bonus: [Ubuntu Command-line cheat sheet](https://ubuntu.com/server/docs/reference/cli-cheatsheet/), checked November 27, 2026. Use it to recall operator meanings.

## Local manual check

1. Keep local PostgreSQL running and start the app with `npm run dev`. Seeding has already been applied; do not rerun it or Prisma generation merely to view this page.
2. Sign in and open `/courses/operating-systems`. Confirm nine ordered chapters and nine chapter exams.
3. Confirm Bash Basics stays locked until SSH is complete, including its chapter exam. Then open `/courses/operating-systems/lessons/linux-bash-basics`.
4. Read the pipeline and redirection examples, guided practice, script inspection, and resource links. If using Linux, perform the optional practice only in `~/cyberpath-linux-practice` with filenames confirmed unused. The paper alternative is valid.
5. Pass the new chapter exam at 80% or higher and mark the lesson complete. The current OS final should open after all nine chapters are complete and include every chapter.
6. An old OS final pass stays in history with an earlier-version notice and does not unlock Networking Foundations. The current version 9 pass does.

Do not copy unknown scripts into a terminal, use `sudo`, or redirect output to an existing or system file for this lesson.

## Files in this slice

- `content/lessons/os/linux-bash-basics.mdx`: original beginner lesson.
- `prisma/linux-bash-question-bank.mjs` and `prisma/seed.mjs`: chapter, prerequisite, reviewed resources, questions, and version 9 final bank.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced OS final selection.
- `scripts/verify-exam-seed.mjs` and `tests/progression.integration.test.ts`: bank and version-gate checks.
