# Optional networking preparation preview

The dashboard can show an independent **Network+ preparation preview** based on the current CyberPath networking course. It is not an official CompTIA objective map, exam score, exam version, booking recommendation, or guarantee. No official exam code, objective version, price, policy, or booking link is published. The five seeded skill areas are CyberPath's own teaching categories and map to the five current networking lessons.

## Readiness rule (calculation version 1)

The invitation to start optional preparation appears when all of these current-version records belong to the signed-in learner:

1. At least 80% of the five mapped CyberPath networking skills have effectively completed lessons (currently four of five).
2. Every published Networking Foundations chapter exam has a passing attempt for its current version.
3. Every published required networking lab has a learner-confirmed or independently verified submission for its current version. The current Packet Tracer checklist is learner-confirmed; no `.pkt` file is inspected.

The dashboard shows the evidence and unmet steps. **Ready to prepare** means only that the learner has enough introductory work to benefit from optional study. **Ready to book** remains false because official objective coverage and mock-exam performance have not been built or verified. Accepting, snoozing for 14 days, or declining the invitation never blocks course progression. The preference and an evidence snapshot are stored per learner; the displayed recommendation is recalculated from current database evidence on each dashboard read. A new objective version without mappings makes the recommendation unavailable until that version is mapped.

The five internal skills each link to one lesson. The two-LAN Packet Tracer lab links only to IPv4 addressing and switch/router skills, which it actually practices. The dashboard shows its learner-confirmed status beside those skills. It does not claim the lab covers DNS, DHCP, TCP, or any official provider objective.

## Optional diagnostic

The dashboard links to `/courses/networking-foundations/exams/networking-preparation-diagnostic`. Any signed-in learner may take this ten-question study check before or after the course. Two original questions cover each of the five internal CyberPath skills. Answers are scored on the server; each attempt is stored for that learner, with explanations and links to lessons by skill. An 80% score is a study reference only. The diagnostic does not count as a chapter or final exam, does not affect course progression, and is not an official Network+ practice exam or a booking recommendation.

## Local check

The migration and seed were applied to the current local development database. Keep PostgreSQL running and start `npm run dev`. You do not need to rerun them for this check.

1. Sign in as a new learner and open `/dashboard`. The preparation section should say **Not yet** and list missing work. It must not claim booking readiness.
2. Follow the foundation path. Complete four networking lessons, pass the networking chapter exam with at least 80%, and submit the two-LAN lab checklist after observing its outputs. Return to `/dashboard`; **Ready to prepare** should become **Yes**. Completing TCP or the networking final is still part of the main curriculum, independent of this optional invitation.
3. Choose **Remind me later**. Confirm the dashboard shows the snooze date and your course progress and Continue link remain intact. You can choose **Explore preparation** later, or **No thanks**.
4. Sign in as another learner. Their preparation evidence and preference must be separate.
5. Open the optional diagnostic from the dashboard. Submit all ten answers. Confirm the result shows your score, five skill results with lesson links, and an explanation for every question. Retake it and confirm both attempts appear in your history. Your chapter and final exam status should remain unchanged.
6. Expand **See the mapped CyberPath skills**. IPv4 and Switches and routers should show a link to the two-LAN lab; the other three skills should not. After completing the lab checklist, its label should read **learner-confirmed**.

`npm run db:verify:certification-seed` checks the five internal mappings. `npm run db:verify:readiness` runs a focused two-learner database check with synthetic records and cleans them up. Do not use real learner records for this verification.

Before publishing an actual Network+ objective map or booking guidance, review the current official provider objectives, version, policies, and links. The user has requested no browser tool during this development journey, so that external verification remains an explicit later task.

## Files in this slice

- `prisma/schema.prisma`, `prisma/migrations/20261127120000_certification_readiness/migration.sql`, and `prisma/seed.mjs`: versioned preview mapping, preferences, and evidence snapshots.
- `lib/readiness/network-preview.ts`, `app/(learn)/dashboard/readiness-actions.ts`, and `app/(learn)/dashboard/page.tsx`: current-evidence evaluation and optional learner choices.
- `scripts/verify-certification-seed.mjs`, `tests/readiness.integration.test.ts`, and `package.json`: focused verification commands.
- `prisma/network-diagnostic-bank.mjs`, diagnostic scope migration, and assessment pages: original study check with server-scored feedback.
