# Development milestones

For the detailed, tickable implementation order, use [DEVELOPMENT_CHECKLIST.md](DEVELOPMENT_CHECKLIST.md). This file remains the higher-level milestone roadmap.

## M0 — Decisions and scaffold
Next.js App Router, TS strict, Tailwind, Prisma, Neon connection, Auth.js, lint/test/build scripts, `.env.example`, README. Record all assumptions and run baseline checks.

## M1 — Learning vertical slice
Models + migrations + seeds; learner registration and authentication; roadmap; dashboard; course/module/chapter/lesson pages; original introductory IT and operating-system lessons leading into one complete networking chapter with MDX and curated resources; responsive navigation. Tests for read authorization, user isolation, prerequisites, and ordering.

## M2 — Exam and progression
10-question networking exam, question bank, grading on server, feedback, retakes, 80% pass, lab checklist and rubric, server-side unlock; tests for tampering and access isolation.

## M3 — Certification recommendation
Objective mapping, deterministic readiness calculation, optional Network+ prep prompt, accept/snooze, simple diagnostic and progress dashboard. Tests for thresholds, missing labs, version changes.

## M4 — Curriculum expansion
IT foundations, OS, networking, security foundations; more labs (Packet Tracer, Wireshark, Linux); admin-friendly content workflow; broken-link review process.

## M5 — Intermediate/advanced
Offense, defense, DFIR, appsec, cloud, programming; Security+ and CCNA prep; later advanced tracks and AI security.

## Definition of done per milestone
Working code; migration/seed; passing typecheck/lint/tests/build; accessible mobile UI; security review; deployment instructions; user-verifiable acceptance steps; no invented completion claims.

## M6 — Dedicated Web Application Security specialization
After M2 is stable, add the track schema seeds and original introductory lessons; expand full content after core intermediate tracks. Deliver eight modules from `curriculum/WEB_APP_SECURITY_TRACK.md`, 3 graded portfolio projects, guided safe labs, exam questions and readiness mapping. Include CI dependency/secret checks and authorization regression tests for the academy itself. Acceptance: a learner can complete a secure-web lesson, pass its assessment, submit a lab rubric, and unlock the next lesson; project security findings and remediation are documented without unsafe public targets.
