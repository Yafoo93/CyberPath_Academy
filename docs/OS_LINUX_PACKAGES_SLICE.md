# Linux Packages and Updates: Stage 12 slice

Operating Systems now has five ordered chapters. The new original lesson explains packages, repositories, dependencies, the local package index, the difference between `apt update` and `apt upgrade`, and how to review a proposed change. The exercise uses read-only APT inspection and has a paper alternative. It does not ask learners to install, remove, upgrade, add repositories, or run `sudo`.

The chapter has ten original server-scored questions with explanations and an 80% pass requirement. The OS final is version 5 and selects two questions from each of five chapters. Earlier final attempts stay in history but do not satisfy the current gate. No schema migration was needed.

## Reviewed resources

- Supporting: [Ubuntu Managing your software](https://ubuntu.com/server/docs/tutorial/managing-software/), checked November 27, 2026. Use its package concepts and index-versus-upgrade explanation.
- Optional bonus: [Ubuntu Install and manage packages](https://ubuntu.com/server/docs/how-to/software/package-management/), checked November 27, 2026. Its state-changing commands are reference examples only for this lesson.

## Local manual check

1. Keep local PostgreSQL running and start the app with `npm run dev`. Seeding has already been applied; do not rerun it or Prisma generation just to view the page.
2. Sign in and open `/courses/operating-systems`. Confirm five ordered chapters and five chapter exams.
3. Confirm Packages and Updates stays locked until Processes and Services is complete, including its chapter exam. When eligible, open `/courses/operating-systems/lessons/linux-packages-and-updates`.
4. Read the package-index diagram, worked example, guided practice, and resource links. On Ubuntu, only the three read-only `apt` inspection commands are practice. On another OS or without APT, use the fictional output.
5. Pass the new chapter exam at 80% or higher and mark the lesson complete. The current OS final should then open after all five chapters are complete, with two questions from each chapter.
6. An old OS final pass remains in history with an earlier-version notice and does not unlock Networking Foundations. The current version 5 pass does.

## Files in this slice

- `content/lessons/os/linux-packages-and-updates.mdx`: original beginner lesson.
- `prisma/linux-packages-question-bank.mjs` and `prisma/seed.mjs`: chapter, prerequisite, reviewed resources, questions, version 5 final bank.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced OS final question selection.
- `scripts/verify-exam-seed.mjs` and `tests/progression.integration.test.ts`: structure and version-gate checks.
