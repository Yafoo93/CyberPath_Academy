# Linux Logs and the Journal: Stage 12 slice

Operating Systems now has seven ordered chapters. The new original lesson teaches how to read timestamps, sources, and messages; distinguish file logs from the systemd journal; filter recent and service entries; and avoid overclaiming from one warning or an empty query. It includes a fictional practice log, paper alternative, and privacy guidance.

The chapter has ten original server-scored questions with explanations and an 80% pass requirement. The OS final is version 7 and selects ten questions across all seven chapters. Earlier final attempts stay in history but do not satisfy the current gate. No schema migration was needed.

## Reviewed resources

- Supporting: [Ubuntu Viewing and monitoring log files](https://ubuntu.com/tutorials/viewing-and-monitoring-log-files), checked November 27, 2026. Its file paths are examples; exact files vary by system.
- Optional bonus: [Ubuntu 24.04 `journalctl` manual](https://manpages.ubuntu.com/manpages/noble/man1/journalctl.1.html), checked November 27, 2026. It explains the `-n`, `-u`, `--since`, and priority filters.

## Local manual check

1. Keep local PostgreSQL running and start the app with `npm run dev`. Seeding has already been applied; do not rerun it or Prisma generation to view this page.
2. Sign in and open `/courses/operating-systems`. Confirm seven ordered chapters and seven chapter exams.
3. Confirm Linux Logs and the Journal stays locked until Linux Network Observation is complete, including its chapter exam. Then open `/courses/operating-systems/lessons/linux-logs-and-journal`.
4. Read the fictional log entry, guided practice, paper alternative, and resources. Optional terminal practice creates only a new fictional file in the learner's practice directory. `journalctl` is read-only; use it only if systemd is present and accept a permission or no-entry result without `sudo`.
5. Pass the new chapter exam at 80% or higher and mark the lesson complete. The current OS final should open after all seven chapters are complete and include every chapter.
6. An old OS final pass remains in history with an earlier-version notice and does not unlock Networking Foundations. The current version 7 pass does.

Do not post real logs or screenshots publicly. Do not edit or delete system logs for this lesson.

## Files in this slice

- `content/lessons/os/linux-logs-and-journal.mdx`: original beginner lesson.
- `prisma/linux-logs-question-bank.mjs` and `prisma/seed.mjs`: chapter, prerequisite, reviewed resources, questions, and version 7 final bank.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced OS final selection.
- `scripts/verify-exam-seed.mjs` and `tests/progression.integration.test.ts`: bank and version-gate checks.
