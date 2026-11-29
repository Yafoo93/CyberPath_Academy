# Basic Linux Hardening slice

Stage 12 now has eleven Operating Systems chapters. The new lesson follows Linux Troubleshooting, has ten original chapter questions, and uses a paper hardening plan so a beginner can complete it without changing a computer. The current OS final is version 11 with eleven questions, one drawn from each chapter. Its pass threshold remains 80%, requiring nine correct answers. Older final attempts remain in history but do not satisfy the current final gate.

Reviewed 2026-11-27: [Ubuntu Security suggestions](https://ubuntu.com/server/docs/explanation/security/security_suggestions/) supports the least-privilege, update, service, firewall, and SSH concepts. [Ubuntu Introduction to security](https://ubuntu.com/server/docs/explanation/intro-to/security/) is optional layered-security reading. Both are official Ubuntu pages. Commands on those pages may change a system; reading them is enough for this lesson. No video was added because the official reading explains the objectives directly.

## Local manual check

1. Keep the local PostgreSQL database running. No migration or Prisma client generation is needed for this content-only slice. Seed and verification are run as part of this change.
2. Run `npm run dev`, sign in, and visit `/courses/operating-systems`. Expect eleven chapters in order, with Basic Linux Hardening last.
3. After completing Linux Troubleshooting and its chapter exam, open `/courses/operating-systems/lessons/linux-basic-hardening`. Check the lesson, the two Ubuntu links, and its ten-question chapter exam. A new learner should see the chapter locked until its prerequisites are met.
4. After passing all chapter exams and completing all OS lessons, open the OS final. Expect eleven questions, a result with explanations, and a passing score at nine or more correct answers. Confirm an older OS final attempt is still shown in history but does not unlock Networking Foundations by itself.

The lesson's independent assignment is a fictional planning exercise. Do not change your actual firewall, SSH settings, accounts, or packages for this check.

## Files

- `content/lessons/os/linux-basic-hardening.mdx`: original lesson and paper exercise.
- `prisma/linux-hardening-question-bank.mjs` and `prisma/seed.mjs`: chapter, prerequisite, reviewed resources, exams, and versioned question bank.
- Exam page, seed verifier, progression integration test, curriculum map, and checklist: eleven-chapter final and local guidance.
