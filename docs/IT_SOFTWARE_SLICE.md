# Software Basics: Stage 12 slice

This document records the Software Basics slice as it was released. Fundamental IT Skills has since gained a fourth Virtualization Basics chapter; see [IT_VIRTUALIZATION_SLICE.md](IT_VIRTUALIZATION_SLICE.md) for the current final-exam and local-check steps. At this slice, the course had Hardware and Troubleshooting, Wireless Connections, and Software Basics. The original Software Basics lesson explains applications, operating systems, and data files before teaching installation decisions, permissions, updates, and support status. Its exercise uses settings the learner already has or a paper scenario. No download, installation, purchase, or account is required.

The Software Basics chapter has ten original, server-scored questions with explanations and the usual 80% pass requirement. The IT final is now version 3, with a ten-question selection spanning all three chapters (four from one chapter and three from each other chapter). Earlier final attempts remain visible but do not count as a pass for the current three-chapter course. The previous chapters' own exams remain intact.

## Exact resources checked 2026-11-27

- [Microsoft: How to install programs from online sources on Windows](https://support.microsoft.com/en-us/windows/apps/how-to-install-programs-from-online-sources-on-windows) — focused Windows source for the Store and direct downloads.
- [Apple: Download apps on your Mac](https://support.apple.com/guide/mac-help/download-apps-mchlgtd_apps01/mac) — optional macOS installation reference. Learners on other systems do not need it.
- [Australian Cyber Security Centre: Keep your devices and software up to date](https://www.cyber.gov.au/publication/personal-cyber-security-handbook/keep-your-devices-and-software-up-to-date) — beginner explanation of updates and end-of-support risk.

The external pages supplement the CyberPath explanation; none is presented as a compulsory video or proof of lesson completion. No exact video explained a required point more clearly for this slice, so one was not added.

## Local check

The current local seed has already been applied. Keep PostgreSQL running and use `npm run dev`. You do not need to rerun the seed or regenerate Prisma for this check.

1. Open `/courses/fundamental-it-skills`. Confirm three ordered chapters, each with a chapter exam.
2. Confirm Software Basics is locked until Wireless Connections is completed, including its chapter exam.
3. Open `/courses/fundamental-it-skills/lessons/software-basics`. Check the full lesson, text diagram, guided practice, independent assignment, knowledge check, and reviewed links.
4. Complete the Software Basics chapter exam with at least 80%, then mark the lesson complete.
5. Once all three lessons and chapter exams are complete, open the IT final. It should present ten questions covering all three topics. An older version 1 or 2 final attempt remains in history but should say it does not unlock the current course.
6. Pass the current final; Operating Systems should then be available. Sign in as a second learner if you want to confirm that attempts and progression remain separate.

The seed-bank check, progression integration checks, MDX compilation, lint, typecheck, and app build verify the implementation without requiring a browser automation run.

## Files changed in this slice

- `content/lessons/it/software-basics.mdx`: original beginner lesson.
- `prisma/software-question-bank.mjs` and `prisma/seed.mjs`: third chapter, prerequisite, reviewed resources, question bank, and version 3 final.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced ten-question selection across three chapters.
- `scripts/verify-exam-seed.mjs` and `tests/progression.integration.test.ts`: current bank and prior-version checks.
- Curriculum, schema, progression, and acceptance documentation: current three-chapter state.
