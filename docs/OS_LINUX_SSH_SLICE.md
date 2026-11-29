# SSH: A Safe First Connection: Stage 12 slice

Operating Systems now has eight ordered chapters. The new original lesson introduces SSH client/server roles, encrypted remote access, host-key fingerprints, public/private user keys, first-connection prompts, changed-key warnings, and a safe connection workflow. Its exercise uses fictional output and `ssh -V` only; no remote host, credential, or server setup is required.

The chapter has ten original server-scored questions with explanations and an 80% pass requirement. The OS final is version 8 and selects ten questions across all eight chapters. Earlier final attempts remain in history but do not satisfy the current gate. No schema migration was needed.

## Reviewed resources

- Supporting: [Ubuntu OpenSSH server](https://ubuntu.com/server/docs/how-to/security/openssh-server/), checked November 27, 2026. Read its client/server and key concepts. Its server installation and configuration commands are outside this lesson.
- Optional bonus: [Ubuntu 24.04 `ssh` client manual](https://manpages.ubuntu.com/manpages/noble/man1/ssh.1.html), checked November 27, 2026. It documents connection syntax and host-key verification.

## Local manual check

1. Keep local PostgreSQL running and start the app with `npm run dev`. Seeding has already been applied; do not rerun it or Prisma generation merely to view this page.
2. Sign in and open `/courses/operating-systems`. Confirm eight ordered chapters and eight chapter exams.
3. Confirm SSH stays locked until Linux Logs and the Journal is complete, including its chapter exam. Then open `/courses/operating-systems/lessons/linux-ssh-first-connection`.
4. Read the identity diagrams, fictional host-key prompt, changed-key example, and resource links. If a terminal is available, run only `ssh -V`; it does not connect. Do not install or start an SSH server, create keys, or enter credentials for this chapter.
5. Pass the new chapter exam at 80% or higher and mark its lesson complete. The current OS final should open after all eight chapters are complete and include every chapter.
6. An old OS final pass stays in history with an earlier-version notice and does not unlock Networking Foundations. The current version 8 pass does.

## Files in this slice

- `content/lessons/os/linux-ssh-first-connection.mdx`: original beginner lesson.
- `prisma/linux-ssh-question-bank.mjs` and `prisma/seed.mjs`: chapter, prerequisite, reviewed resources, questions, and version 8 final bank.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced OS final selection.
- `scripts/verify-exam-seed.mjs` and `tests/progression.integration.test.ts`: bank and version-gate checks.
