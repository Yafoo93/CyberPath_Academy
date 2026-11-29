# Local MVP acceptance checklist

Use a local development database with synthetic learner accounts. Keep PostgreSQL running, then start `npm run dev` from the project root. The migration and seed were already applied to the current local database; do not rerun them just to check the interface. If you are starting from a fresh database, follow [DATABASE_CONNECTION.md](DATABASE_CONNECTION.md) first.

## 1. Full learner journey

- [ ] Create learner A and sign in. Open `/roadmap`. Confirm only the first IT lesson is available.
- [ ] Open a later lesson URL directly. Confirm the lesson content stays locked and the page names the missing requirement.
- [ ] Complete all four IT chapter exams with at least 80%, mark the four lessons complete, then pass the current IT final. Confirm OS becomes available.
- [ ] Complete all eleven OS chapter exams with at least 80%, mark all eleven lessons complete, then pass the current OS final. Confirm Networking Foundations becomes available.
- [ ] Repeat for OS. Complete the first four networking lessons in order.
- [ ] Open the TCP lesson. Before passing its chapter exam and submitting the required lab, confirm **Mark lesson complete** is absent.
- [ ] Pass the networking chapter exam. Confirm the TCP lesson still lists the lab requirement.
- [ ] Follow the Packet Tracer video and two-PC warm-up, build the two-LAN topology, observe the listed pings, then submit the lab checklist. Confirm the saved state says **learner-confirmed**.
- [ ] Return to TCP and mark it complete. Complete Network Scope and VLANs, Private Addressing and NAT, Protocols and Ports, TLS and HTTPS, Network Time Synchronization, Network Storage, and Guided Packet Observation, passing each chapter exam and marking each lesson complete. Confirm the networking final then unlocks. Sign out and back in; check that progress and attempt history persist.
- [ ] Create learner B. Confirm A's completed lessons, exam attempts, and lab submission do not unlock B's content. Opening A's exam-review URL as B must show 404.

## 2. Accessibility and layout

- [ ] Use only Tab, Shift+Tab, Enter, and Space through sign-in, roadmap, lesson, exam, lab, and result pages. Confirm visible focus, sensible order, usable radio groups, and checkboxes.
- [ ] At browser zoom 200%, confirm text and controls remain usable without horizontal clipping. Repeat on a narrow phone-sized viewport and a tablet-sized viewport.
- [ ] Leave one exam answer and one lab checkbox empty in separate attempts. Confirm the forms explain what is missing. Do not tick an observed-output box until you actually see that output.
- [ ] Confirm the score and answer explanations appear only after exam submission. Confirm errors are announced by visible text, not color alone.

## 3. Navigation and response headers

- [ ] Open a nonexistent course such as `/courses/course-that-does-not-exist`. Confirm the not-found page explains the problem without showing database details, and its roadmap link works.
- [ ] With an empty development curriculum, confirm roadmap and dashboard explain that no courses are published. Do not clear or alter your working database just for this check; use a separate disposable database only if you already have one.
- [ ] During a fresh exam attempt, use Back and Forward. If a ticket expires, start a new attempt. After submission, refresh the result page and confirm no duplicate attempt appears.
- [ ] Refresh a completed lesson and submitted lab. Confirm the database-backed state remains.
- [ ] In another PowerShell window while the dev server is running, run `curl.exe -I http://localhost:3000/`. Confirm the response includes `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and a `Permissions-Policy` header.

Do not use real student information, upload `.pkt` files, or paste private network details into lab notes. Stop `npm run dev` before running Prisma generation on Windows.

## Automated commands already run

`npm run lint`, `npm run typecheck`, `npm test`, `npm run db:verify:progression`, `npm run db:verify:exam-write`, and `npm run build` passed locally. The ordinary `npm test` command skips database integration files unless a database URL is supplied; the two dedicated `db:verify:*` commands ran them against the local development database.
