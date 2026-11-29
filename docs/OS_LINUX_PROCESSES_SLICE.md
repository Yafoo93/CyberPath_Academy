# Linux Processes and Services: Stage 12 slice

Operating Systems now has four ordered chapters. The new original lesson teaches program versus process, PID and PPID, `ps` snapshots, `top` live viewing, foreground work, services, and the distinction between active and enabled in systemd. All practice is read-only. Learners without systemd or Linux use the worked outputs and paper exercise.

The chapter has ten original server-scored questions with explanations and an 80% pass requirement. The OS final is version 4 and selects ten questions across all four chapters. Earlier final attempts remain in history but do not satisfy the current course gate. No schema migration was needed; this is seeded content.

## Reviewed resources

- Supporting: [Ubuntu 24.04 `ps` manual](https://manpages.ubuntu.com/manpages/noble/man1/ps.1.html), checked November 27, 2026. Explains process snapshots, selection, and output fields.
- Optional bonus: [Ubuntu 24.04 `systemctl` manual](https://manpages.ubuntu.com/manpages/noble/man1/systemctl.1.html), checked November 27, 2026. Explains service listing and status; its state-changing commands are outside this exercise.

## Local manual check

1. Keep the local PostgreSQL database running. Start the app with `npm run dev`. The seed and verification have already been applied; do not rerun Prisma generation or seeding just to inspect the page.
2. Sign in and open `/courses/operating-systems`. Confirm four chapters and four chapter exams in order.
3. The new chapter should stay locked until Linux Users and Permissions is complete, including its chapter exam. Open `/courses/operating-systems/lessons/linux-processes-and-services` when eligible.
4. Read the PID/PPID drawing, service status example, read-only commands, paper alternative, and two resource links. The `ps` command should only display information; `top` exits with `q`. Run `systemctl` only when `ps -p 1 -o comm=` prints `systemd`.
5. Pass the new chapter exam with at least 80%, mark its lesson complete, and confirm the current OS final opens only after all four chapters are complete. The ten final questions should cover all four chapters.
6. An old OS final pass should remain visible as an earlier version and should not unlock Networking Foundations. Pass the current version 4 final to unlock it.

The exercise never asks learners to stop, restart, enable, disable, or kill a service/process, and it never asks for `sudo`. Do not post a real process list or service logs publicly.

## Files in this slice

- `content/lessons/os/linux-processes-and-services.mdx`: original beginner lesson.
- `prisma/linux-processes-question-bank.mjs` and `prisma/seed.mjs`: chapter, prerequisite, verified resources, questions, version 4 final bank.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced OS final selection.
- `scripts/verify-exam-seed.mjs` and `tests/progression.integration.test.ts`: seed and version gate checks.
