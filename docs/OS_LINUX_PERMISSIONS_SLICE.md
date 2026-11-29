# Linux Users and Permissions: Stage 12 slice

Operating Systems now has three ordered chapters: Files and Permissions, Linux First Steps, and Linux Users and Permissions. The new original lesson teaches users, groups, file owners, the owner/group/others mode bits, the different meanings of rights on files and directories, and cautious `chmod` on one new learner-owned file. It explains `umask` and `sudo` without asking learners to change system settings or create accounts.

The chapter has ten original server-scored questions with explanations and an 80% pass requirement. The OS final is now version 3 and presents ten questions across all three chapters. Earlier version 1 and 2 final attempts stay visible but do not satisfy the current progression gate. The earlier chapter exams remain intact.

## Exact resource checked 2026-11-27

- [Ubuntu: Welcome to the terminal, Users, groups, and permissions](https://ubuntu.com/server/docs/tutorial/welcome-to-the-terminal/) — an illustrated supplementary explanation. Learners should start at the Users, groups, and permissions section. The page continues into administrator commands; those are not part of this chapter's exercise.

The CyberPath lesson is complete without this link. I did not publish the GNU Coreutils page as a lesson resource because its exact page could not be fetched reliably during review, and it is more technical than this beginner chapter needs.

## Local check

The current local seed is already applied. Keep PostgreSQL running and use `npm run dev`. Do not rerun the seed or regenerate Prisma for this check.

1. Open `/courses/operating-systems`. Confirm three chapters and three chapter exams appear in order.
2. Confirm Linux Users and Permissions is locked until Linux First Steps is complete, including its chapter exam.
3. Open `/courses/operating-systems/lessons/linux-users-and-permissions`. Check the annotated permission string, file/directory distinction, safe one-file practice, paper alternative, and Ubuntu link.
4. If you choose the hands-on practice, use only the new `permissions-note.txt` file in your own `~/cyberpath-linux-practice` folder. Do not run `sudo`, recursive `chmod`, or change permissions on system or shared folders.
5. Pass the new chapter exam with at least 80%, mark the lesson complete, then confirm the version 3 OS final opens after all three chapters. It should ask about each chapter.
6. A passed older OS final remains in history with an earlier-version notice and does not unlock Networking Foundations. Pass the current final to unlock it.

The seed-bank, progression, and readiness checks, MDX compilation, lint, typecheck, and app build verify the slice without browser automation. The learner journey above is for your local confirmation.

## Files changed

- `content/lessons/os/linux-users-and-permissions.mdx`: original beginner lesson.
- `prisma/linux-permissions-question-bank.mjs`, `prisma/seed.mjs`: chapter, prerequisite, reviewed resource, original questions, and version 3 final bank.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced OS final question selection.
- `scripts/verify-exam-seed.mjs`, `tests/progression.integration.test.ts`: current bank and prior-version checks.
- Curriculum, schema, progression, and acceptance documentation: current three-chapter state.
