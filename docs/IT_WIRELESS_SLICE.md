# Wireless Connections: Stage 12 slice

This document records the Wireless Connections slice as it was released. Fundamental IT Skills has since gained a third Software Basics chapter; see [IT_SOFTWARE_SLICE.md](IT_SOFTWARE_SLICE.md) for the current final-exam and local-check steps. **Hardware and Troubleshooting** remains first. **Wireless Connections** follows it and teaches Wi-Fi, Bluetooth, and NFC through original explanations, a text diagram, predictions, guided and independent exercises, and ten original assessment questions. The practical observation uses a learner's existing device; no purchase, download, or router change is required.

The new chapter exam requires the first chapter lesson to be complete. The course final now uses assessment version 2 and selects five questions from each chapter's version 2 bank. A learner must pass both chapter exams and complete both lessons before taking this final. Earlier version 1 final attempts stay in history but do not count toward current progression or unlock Operating Systems. This is a deliberate content-version change, not deletion of a learner's work.

## Reviewed external resources

These exact pages were checked on 2026-11-27. CyberPath's own lesson remains complete without them.

- [Cisco: What is a Wi-Fi network?](https://www.cisco.com/site/us/en/learn/topics/networking/what-is-a-wi-fi-network.html) — supporting reading for the wireless LAN and access point picture. The page includes advanced and changing standards information; beginners only need the introductory and network setup sections here.
- [Microsoft: Pair a Bluetooth device in Windows](https://support.microsoft.com/en-gb/windows/hardware/bluetooth/pair-a-bluetooth-device-in-windows) — optional Windows-specific steps. No Bluetooth accessory is required for the lesson.
- [NFC Forum: What NFC does](https://nfc-forum.org/learn/what-nfc-does/) — supporting reading for everyday tap interactions and the distinction from longer-range connections.

No exact video was necessary for this introductory slice. Add one only if it teaches a specific lesson goal more clearly than these pages, and verify it before publishing.

## Local learner check

The seed has already been applied to the current development database. Keep PostgreSQL running and start `npm run dev`; do not rerun the seed for this check.

1. Sign in and open `/courses/fundamental-it-skills`. Confirm two chapters and two chapter exams appear.
2. Open the first lesson. The Wireless Connections lesson should be locked until Hardware and Troubleshooting is complete, including its chapter exam.
3. Open `/courses/fundamental-it-skills/lessons/wireless-connections`. Confirm the full explanation, diagram, practice, and three reviewed resource links appear in the intended order.
4. Take the Wireless Connections chapter exam. The result should show server-scored feedback and explanations. At 80% or above, return to the lesson and mark it complete.
5. Confirm the final becomes available after both chapter exams and lessons are complete. It should present ten questions covering both chapters.
6. If you passed the old one-chapter IT final, open its attempt history. That attempt should say **Earlier version 1** and not count as the new final pass. It has not been deleted.

The `db:verify:exam-seed` command checks the published assessment banks. The progression and exam-write integration checks still pass.

## Files in this slice

- `content/lessons/it/wireless-connections.mdx`: original lesson.
- `prisma/wireless-question-bank.mjs`, `prisma/seed.mjs`: versioned questions, chapter, prerequisite, and reviewed resources.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced final question selection and version-aware history.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/attempts/[attemptId]/page.tsx`: earlier-version notice.
- `scripts/verify-exam-seed.mjs`: bank structure verification.
