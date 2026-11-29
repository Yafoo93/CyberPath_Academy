# Linux Troubleshooting: Stage 12 slice

Operating Systems now has ten ordered chapters. The new original lesson combines earlier Linux skills into a symptom-first method: define the problem, bound its scope, gather read-only evidence, build a timeline, test one explanation at a time, and document uncertainty. It uses fictional service, permission, and network cases. No real broken system or administrator action is required.

The chapter has ten original server-scored questions with explanations and an 80% pass requirement. The OS final is version 10 and selects one question from each of ten chapters. Earlier final attempts remain in history but do not satisfy the current gate. No schema migration was needed.

## Reviewed resources

- Supporting: [Serverspace Linux Troubleshooting Guide](https://serverspace.io/support/help/troubleshoot-and-resolve-problems-in-linux/), supplied by the project owner and checked November 27, 2026. Read **Basics of Troubleshooting** and **Step-by-Step Troubleshooting Process** for the method. Do not run the guide's package upgrades, service restarts, or other state-changing commands for this lesson.
- Optional bonus: [Ubuntu Viewing and monitoring log files](https://ubuntu.com/tutorials/viewing-and-monitoring-log-files), checked November 27, 2026, for one common evidence source.

The owner also supplied LinuxVox, DevOpsCube, DEV Community, and a YouTube video. LinuxVox is broader but includes force-kill examples; DevOpsCube focuses on network commands; the DEV post is a 100-command list. The video title could be identified, but its content could not be inspected sufficiently to assign a specific segment. These were not published as this lesson's resources.

## Local manual check

1. Keep local PostgreSQL running and start the app with `npm run dev`. Seeding has already been applied; do not rerun it or Prisma generation merely to view this page.
2. Sign in and open `/courses/operating-systems`. Confirm ten ordered chapters and ten chapter exams.
3. Confirm Linux Troubleshooting stays locked until Bash Basics is complete, including its chapter exam. Then open `/courses/operating-systems/lessons/linux-troubleshooting`.
4. Read the decision path, three fictional cases, incident-note template, guided practice, and scoped resource links. The paper assignment is complete without running any command.
5. Pass the new chapter exam at 80% or higher and mark the lesson complete. The current OS final should open after all ten chapters are complete and include one question from each chapter.
6. An old OS final pass stays in history with an earlier-version notice and does not unlock Networking Foundations. The current version 10 pass does.

Do not run upgrades, restart services, change permissions/routes, or scan third-party hosts for this lesson. Do not publish real logs or system details.

## Files in this slice

- `content/lessons/os/linux-troubleshooting.mdx`: original beginner lesson.
- `prisma/linux-troubleshooting-question-bank.mjs` and `prisma/seed.mjs`: chapter, prerequisite, reviewed resources, questions, and version 10 final bank.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: one-question-per-chapter OS final selection.
- `scripts/verify-exam-seed.mjs` and `tests/progression.integration.test.ts`: bank and version-gate checks.
