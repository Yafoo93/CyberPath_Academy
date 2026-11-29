# Linux First Steps: Stage 12 slice

This document records the Linux First Steps slice as it was released. Operating Systems has since expanded to eleven chapters; see [OS_LINUX_HARDENING_SLICE.md](OS_LINUX_HARDENING_SLICE.md) for the current final-exam and local-check steps. The original Linux First Steps lesson explains the prompt, commands/options/arguments, home and relative paths, safe file creation, inspection with `pwd`, `ls`, and `file`, text reading with `cat` and `head`, and simple searching with `grep`. It explains why redirection with `>` can replace data and why a missing file should not trigger `sudo`.

The chapter includes guided practice, predicted outputs, a paper alternative, a ten-question server-scored exam, and post-submission explanations. A learner can use an existing Linux terminal, the documented Windows WSL route, or the Ubuntu Desktop VM route now in `/tool-setup#linux`. macOS Terminal is identified as a place to rehearse some syntax, not as Linux.

The Operating Systems final is now version 2 and selects five questions from each of its two chapters. Earlier version 1 final attempts remain in history but do not unlock the current course. The first chapter exam remains unchanged.

## Exact resources checked 2026-11-27

- [Ubuntu: The Linux command line for beginners](https://ubuntu.com/desktop/docs/en/latest/tutorial/the-linux-command-line-for-beginners/) — optional continuation with screenshots after the original CyberPath explanation.
- [Microsoft: Install WSL](https://learn.microsoft.com/en-us/windows/wsl/install) — Windows requirements, administrator installation command, restart, and first Linux account setup. This is linked from `/tool-setup#linux`.

The setup guide distinguishes the elevated installation step from normal, unprivileged learner commands. Learners who cannot install WSL can complete this introductory chapter through the written exercise; no screenshot or unverified completion claim is required.

## Local check

The seed has already been applied to the current local database. Keep PostgreSQL running and use `npm run dev`. You do not need to rerun the seed or generate Prisma for this check.

1. Open `/courses/operating-systems`. Confirm Files and Permissions and Linux First Steps are separate chapters, each with an exam.
2. Confirm Linux First Steps stays locked until the first OS lesson and chapter exam are complete.
3. Open `/tool-setup#linux`. Check the Linux, Windows WSL, and written-practice routes. **Do not run `wsl --install` unless you want to install WSL and are ready for an administrator prompt and restart.** The chapter does not require installation.
4. Open `/courses/operating-systems/lessons/linux-first-steps`. Check the chronological explanation, sample commands, guided practice, paper alternative, and Ubuntu resource.
5. Pass the Linux chapter exam with at least 80%, then mark the lesson complete. The OS final should open after both chapters are complete and present ten questions covering both subjects.
6. If you passed the old one-chapter OS final, its attempt should remain visible with an earlier-version notice and should not count toward unlocking Networking Foundations. Pass the current final to unlock it.

The seed-bank check, progression/readiness integration checks, MDX compilation, lint, typecheck, and app build verify this slice without browser automation.

## Files changed

- `content/lessons/os/linux-first-steps.mdx`: original lesson.
- `app/(learn)/tool-setup/page.tsx`: platform-specific practice routes and WSL steps.
- `prisma/linux-first-steps-question-bank.mjs`, `prisma/seed.mjs`: chapter, prerequisite, resource, question bank, and version 2 final.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced final selection.
- `scripts/verify-exam-seed.mjs`, `tests/progression.integration.test.ts`: bank and prior-version checks.
