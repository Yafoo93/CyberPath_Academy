# CyberPath Academy Development Checklist

This is the practical build order for CyberPath Academy, from initial repository setup to a secure, tested, working learning system. The higher-level milestone plan remains in [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md).

Tick an item only after the work exists and has been verified. A stage is complete only when its result can be demonstrated; creating placeholder pages does not count.

## Working-system target

The first working release is complete when a learner can:

- [ ] Sign in securely.
- [ ] View the curriculum roadmap and prerequisites.
- [ ] Open and study an original networking lesson.
- [ ] Use curated external learning resources.
- [ ] Complete a Packet Tracer lab rubric and checklist.
- [ ] Take a server-graded networking exam.
- [ ] Receive explanations after submitting the exam.
- [ ] Pass at 80% or higher and unlock the next lesson.
- [ ] Sign out, return later, and find progress preserved.

---

## Stage 0 — Confirm decisions and development rules

### Product decisions

- [x] Confirm the MVP supports learner sign-up and separate accounts, courses, assessments, labs, and progress.
- [x] Confirm violet and white as the primary CyberPath Academy brand colors.
- [x] Confirm the learner path begins with Fundamental IT Skills, then Operating Systems, then Networking Foundations.
- [x] Confirm the default exam pass threshold is 80%.
- [x] Confirm required labs use rubric/checklist submission for the MVP.
- [x] Confirm Packet Tracer labs automatically satisfy the MVP lab gate when the learner checks and submits every required observed output; record this as learner-confirmed, not independently validated `.pkt` content.
- [x] Confirm certification preparation is optional and never blocks the main curriculum.
- [x] Confirm Web Application Security is a dedicated later pathway, while introductory HTTP concepts may appear earlier.
- [x] Record unresolved assumptions and decisions in [DECISIONS_AND_ASSUMPTIONS.md](DECISIONS_AND_ASSUMPTIONS.md).

### Technical decisions

- [x] Use Next.js App Router and TypeScript strict mode.
- [x] Use Tailwind CSS for styling.
- [x] Use Prisma with Neon PostgreSQL.
- [x] Use Auth.js with a supported secure provider.
- [x] Use trusted, versioned MDX files for original lesson content.
- [x] Use Server Components for reads where practical.
- [x] Use Server Actions or Route Handlers for validated writes.
- [x] Do not introduce Django, Render, or a persistent Node server.
- [x] Do not commit secrets, credentials, private evidence, or real student-sensitive data.

### Result

- [ ] The MVP scope, stack, security boundaries, and first vertical slice are unambiguous.

---

## Stage 1 — Scaffold the application

### Project setup

- [x] Create the Next.js App Router project in this repository.
- [x] Enable TypeScript strict mode.
- [x] Configure Tailwind CSS.
- [x] Configure ESLint.
- [x] Configure code formatting.
- [x] Add unit and integration test tooling.
- [x] Add `dev`, `build`, `start`, `lint`, `typecheck`, and `test` scripts.
- [x] Add a supported Node.js version declaration.
- [x] Add a useful `.gitignore`.
- [x] Create `.env.example` using placeholder values only.
- [x] Update the README with local setup and command instructions.

### Initial structure

- [x] Create the `app/(auth)` route group.
- [x] Create the `app/(learn)` route group.
- [x] Create `components` for shared UI and learning components.
- [x] Create `lib/auth`, `lib/db`, `lib/assessment`, `lib/progression`, `lib/readiness`, and `lib/validation` boundaries as they become necessary.
- [x] Create `content/lessons` for trusted MDX lessons.
- [x] Create `prisma` for schema, migrations, and seed data.
- [x] Create `tests` for unit and integration coverage.

### Baseline verification

- [x] Run lint successfully.
- [x] Run TypeScript checks successfully.
- [x] Run the initial tests successfully.
- [x] Create a production build successfully.
- [x] Confirm the development server starts and the initial page loads.

### Result

- [x] A developer can install dependencies, run the app, run all checks, and build it from the documented instructions.

---

## Stage 2 — Configure PostgreSQL, Prisma, and seed data

### Database connection

- [x] Create a Neon PostgreSQL development database or document a compatible local PostgreSQL option.
- [x] Add placeholder `DATABASE_URL` configuration to `.env.example`.
- [x] Configure Prisma for serverless-safe database access.
- [x] Ensure Prisma is initialized once and safely reused during development.
- [x] Document how development, test, preview, and production databases are separated.

### Core learning schema

- [x] Create the `User` model and required Auth.js adapter models.
- [x] Create `Path`, `Course`, `Module`, `Chapter`, and `Lesson` models.
- [x] Create parent-scoped slug and ordering constraints.
- [x] Create the `Prerequisite` model.
- [x] Prevent self-referencing prerequisites.
- [x] Add a strategy for detecting prerequisite cycles.
- [x] Create the `Resource` model.
- [x] Create the initial `LessonProgress` model.
- [x] Add indexes for foreign keys, slugs, ordering, user progress, and common reads.

### Seed data

- [x] Prepare a Cybersecurity Foundations path seed record.
- [x] Prepare original introductory Fundamental IT Skills and Operating Systems lessons before networking.
- [x] Prepare the Networking Foundations course hierarchy seed records.
- [ ] Seed one complete networking chapter.
- [x] Prepare ordered lesson and prerequisite seed records.
- [x] Seed curated resource metadata with review dates.
- [x] Make the seed process idempotent.
- [x] Ensure seed data contains no fake claims or real credentials.

### Migration and database tests

- [x] Create the initial Prisma migration with prerequisite database guards.
- [x] Apply the initial Prisma migration to a fresh development database.
- [x] Run the seed successfully against a clean database.
- [x] Run the seed twice without duplicate records.
- [x] Test hierarchy ordering.
- [x] Test slug uniqueness within the correct parent scope.
- [x] Test prerequisite validation.

### Result

- [ ] A clean database can be migrated and seeded into a usable networking curriculum without manual database editing.

---

## Stage 3 — Build authentication and authorization

### Authentication

- [x] Select and document a supported Auth.js provider.
- [x] Configure Auth.js without inventing provider credentials.
- [x] Add placeholder auth variables to `.env.example`.
- [x] Create the sign-in page.
- [x] Create a learner registration page and validated account-creation action.
- [x] Prevent duplicate accounts and restrict user-controlled role fields.
- [x] Create the sign-out action.
- [x] Persist sessions securely using Auth.js JWT cookies; local sign-in and sign-out flow confirmed.
- [x] Configure secure cookie behavior for production.
- [ ] Handle authentication errors without leaking account details.

### Authorization

- [x] Add reusable server-side session checks.
- [x] Protect the initial learner dashboard route with authentication.
- [x] Validate and execute the current registration and authentication writes on the server.
- [ ] Enforce server-side authorization on future learner progress and assessment writes.
- [x] Keep the current dashboard progress read scoped to the signed-in learner.
- [ ] Prevent one learner from changing another learner's progress once progress writes exist.
- [x] Define learner and administrator roles without trusting client-supplied roles.
- [x] Use fixed server-side redirect destinations so user input cannot create open redirects.
- [x] Add database-backed per-email limits to sign-in and registration attempts.

### Tests

- [x] Test authenticated access to the protected dashboard.
- [x] Test anonymous users are redirected appropriately.
- [x] Test the dashboard progress read with two isolated synthetic learner records.
- [ ] Test future progress and assessment write routes for cross-user access.
- [ ] Test server actions and route handlers reject missing sessions.
- [ ] Test role restrictions for administrative operations.

### Result

- [ ] A learner can sign in and out, and all private data access is enforced on the server.

---

## Stage 4 — Build the shared interface and navigation

### Shared UI

- [x] Create an accessible violet-and-white brand palette with documented primary, hover, active, subtle, surface, and foreground tokens.
- [x] Add neutral shades and semantic success, warning, error, and information colors without weakening the violet-and-white identity.
- [ ] Verify text, controls, links, focus indicators, and status states meet WCAG contrast requirements.
- [ ] Create accessible design tokens for typography, spacing, borders, shadows, and focus states.
- [ ] Create reusable buttons, links, form controls, cards, alerts, badges, and progress indicators.
- [x] Create loading, empty, error, and not-found states for the current learning routes.
- [x] Create a responsive application shell.
- [x] Create desktop navigation.
- [x] Create keyboard-accessible mobile navigation.
- [x] Add skip navigation and visible focus styles.
- [ ] Respect reduced-motion preferences.

### Main routes

- [x] Create `/` with a clear description and sign-in/continue action.
- [x] Create `/dashboard`.
- [x] Create `/roadmap`.
- [x] Create `/courses/[courseSlug]`.
- [x] Create `/learn/[lessonSlug]` or the chosen nested lesson route.
- [x] Create accessible breadcrumbs for the learning hierarchy.

### Responsive and accessibility checks

- [ ] Test keyboard navigation.
- [ ] Test semantic heading order and landmark structure.
- [ ] Test accessible names and validation feedback.
- [ ] Test mobile, tablet, laptop, and large-screen layouts.
- [ ] Test zoom and text resizing without lost content.

### Result

- [ ] Learners can navigate the application and curriculum comfortably using a keyboard or touch device.

---

## Stage 5 — Build the curriculum roadmap and dashboard

### Roadmap

- [x] Read roadmap data from PostgreSQL in a Server Component.
- [x] Display stages, courses, modules, chapters, and lessons in pedagogical order.
- [ ] Show locked, available, in-progress, and completed states.
- [ ] Show prerequisite information for locked content.
- [x] Ensure the roadmap is a curriculum navigator, not a copy of roadmap.sh's interface.
- [x] Make the roadmap usable on small screens without horizontal confusion.

### Dashboard

- [ ] Show the learner's next eligible lesson.
- [ ] Show current course and chapter progress.
- [ ] Show recent assessment activity when it exists.
- [ ] Show pending required lab work when it exists.
- [ ] Provide a clear Continue Learning action.
- [ ] Calculate progress from authoritative database records.

### Tests

- [ ] Test curriculum order is stable.
- [ ] Test unpublished content is hidden from learners.
- [ ] Test locked lessons cannot be opened by changing the URL.
- [ ] Test dashboard data is isolated per learner.
- [ ] Test progress percentages are derived correctly.

### Result

- [ ] A signed-in learner can see where they are, what comes next, and why later material is locked.

---

## Stage 6 — Build the trusted MDX lesson system

### Content pipeline

- [x] Configure MDX for repository-authored lesson content.
- [x] Allow MDX compilation only from trusted repository paths.
- [ ] Reject arbitrary learner-supplied MDX or executable content.
- [x] Map database lesson records to versioned MDX files.
- [x] Handle missing or invalid lesson files safely.
- [ ] Add reusable MDX components for callouts, examples, commands, diagrams, exercises, and warnings.

### First networking chapter

- [x] Write introductory IT and operating-system lessons and connect their progression to networking.

- [x] Write original lesson content for IPv4 addressing and subnetting.
- [x] Write original lesson content for OSI and TCP/IP models.
- [x] Write original lesson content for switch and router roles.
- [x] Write original lesson content for DNS and DHCP.
- [x] Write original lesson content for the TCP handshake.
- [x] Give each lesson clear objectives.
- [x] Explain each subject first in plain language.
- [x] Expand each introductory outline into a complete, sequential beginner lesson before calling its content finished.
- [ ] Review each lesson as a newcomer: define new terms before using them and show every step in worked calculations or commands.
- [x] Add precise technical detail after the plain-language explanation.
- [x] Add worked examples and practical exercises.
- [ ] Add relevant pictures, annotated diagrams, or demonstrations where they clarify difficult ideas; use original or properly licensed assets.
- [ ] Give meaningful visuals text alternatives and demonstrations captions or equivalent written steps.
- [x] Include short learner predictions, observations, or hands-on challenges to keep lessons engaging.
- [x] Add knowledge checks where appropriate.
- [x] Add curated authoritative reading or video links.
- [ ] Select and review particular YouTube videos where a visual explanation helps; include a reading alternative when practical.
- [ ] Present supporting resources, optional bonus reading, and any required reading/watch assignment after the original explanation.
- [ ] Give required external assignments a stated outcome and an original check for understanding; opening a link alone does not complete them.
- [x] Record when each published external resource was last reviewed.

### Lesson experience

- [x] Display lesson hierarchy and estimated position.
- [ ] Display objectives and prerequisites.
- [ ] Render code and command examples accessibly.
- [ ] Provide previous and next navigation without bypassing locks.
- [ ] Provide a clear route to the required lab or exam.

### Tests

- [ ] Test lessons resolve only approved MDX paths.
- [ ] Test unpublished lessons are inaccessible.
- [ ] Test malformed lesson references fail safely.
- [ ] Test external resources do not inject unsafe markup.

### Result

- [ ] A learner can complete a polished, original networking chapter with explanations, examples, exercises, and reviewed resources.

---

## Stage 7 — Build assessments and server-side grading

### Assessment schema

- [x] Create `Question` and `AnswerOption` models.
- [x] Create `ExamAttempt` and `ExamResponse` models.
- [x] Add question and exam versioning.
- [x] Add objective mapping support where needed.
- [x] Ensure correct-answer fields are never serialized before submission.

### Networking exam

- [x] Write an original networking question bank.
- [x] Provide enough questions to support a 10-question attempt.
- [x] Include plausible distractors.
- [x] Add an explanation for every answer.
- [x] Randomize selection and/or order without breaking reproducibility needed for review.
- [x] Submit answers through a validated server write.
- [x] Grade exclusively on the server.
- [x] Store immutable attempt and response records.
- [x] Use the default 80% pass threshold.
- [x] Show score, pass/fail state, and explanations only after submission.
- [x] Support retakes without overwriting attempt history.
- [x] Add feasible rate limits for exam submission.

### Chapter and final exam coverage

- [x] Seed a chapter exam for every currently seeded chapter in Fundamental IT Skills, Operating Systems, and Networking Foundations.
- [x] Seed a separate final exam for each of these courses.
- [x] Show each chapter exam after its lessons and the final exam after the course modules.
- [x] Require the signed-in learner to pass every chapter exam before the final exam can be submitted.
- [x] Verify all six exams and their question banks in the local development database.
- [ ] Manually verify locked and unlocked final exams with two learner accounts.
- [ ] Expand the final question banks as new chapters are written; current one-chapter courses reuse their chapter banks.

### Integrity and authorization tests

- [ ] Test client-supplied scores are ignored.
- [ ] Test correct answers are not exposed before submission.
- [ ] Test invalid question and option IDs are rejected.
- [ ] Test answers from another exam cannot be submitted.
- [ ] Test duplicate submission does not create inconsistent results.
- [ ] Test one learner cannot view another learner's attempts.
- [ ] Test pass thresholds and rounding behavior.

### Result

- [ ] A learner can take, submit, review, and retake a secure 10-question networking exam with persistent attempt history.

---

## Stage 8 — Build practical labs and submissions

### Lab schema and UI

- [x] Create `Lab` and `LabSubmission` models.
- [x] Distinguish learner-confirmed checklist completion from independently verified lab results.
- [x] Store rubric and checklist definitions safely.
- [x] Create a lab instruction page.
- [x] Create a validated checklist submission form.
- [x] Allow small optional text metadata or notes.
- [x] Do not execute uploaded files or learner-provided commands.
- [x] Avoid file uploads in the MVP unless a clear storage, validation, privacy, and cost design is approved.

### Packet Tracer lab

- [x] Give learners a step-by-step setup guide for the current practice tools, including an installation check and a link from the lab.
- [x] Teach first-time Packet Tracer users the canvas, devices, cables, IP settings, and ping in a smaller warm-up before the graded topology.
- [ ] Add equally specific setup and verification steps when later sections introduce new tools.
- [x] Write an original two-LAN routing exercise.
- [x] Provide a topology description or original diagram.
- [x] Provide device and addressing requirements.
- [x] Provide configuration steps appropriate to the learning level.
- [x] Provide verification commands.
- [x] Provide troubleshooting prompts.
- [x] Create a clear scoring rubric.
- [x] Create a learner self-verification checklist.
- [x] Automatically mark the MVP lab gate satisfied after authenticated submission of all required output confirmations; clearly label the result learner-confirmed.

### Tests

- [ ] Test required checklist fields.
- [ ] Test submission ownership isolation.
- [ ] Test lab status cannot be set to verified by an unauthorized learner.
- [ ] Test unsafe or oversized metadata is rejected.
- [ ] Test lab completion requirements integrate with progression.

### Result

- [ ] A learner can complete and submit the required Packet Tracer lab rubric without the platform making false automatic-verification claims.

---

## Stage 9 — Implement authoritative progression and unlocking

### Progression rules

- [x] Define lesson eligibility in one server-side progression service.
- [x] Require prerequisite lessons to be complete.
- [x] Require a passing exam when the lesson or chapter specifies one.
- [x] Require mandatory lab submission status according to the configured rule.
- [x] Compute completion from database evidence.
- [x] Never accept a client-side completion flag as authority.
- [x] Make completion writes idempotent.
- [x] Record completion timestamps.
- [x] Re-evaluate eligibility when prerequisites, assessment versions, or required labs change.

### Learner experience

- [x] Explain unmet completion requirements clearly.
- [x] Enable the completion action only when server requirements are satisfied.
- [x] Unlock the next eligible lesson after successful completion.
- [x] Update the roadmap and dashboard after completion.
- [x] Preserve completed work across sessions and devices.

### Tests

- [x] Test a failed exam does not unlock progression.
- [x] Test a passed exam without a required lab does not unlock progression.
- [x] Test all satisfied requirements unlock the correct next lesson.
- [x] Test learners cannot skip prerequisites by calling the completion action directly.
- [x] Test repeated completion requests do not duplicate or corrupt progress.
- [x] Test one user's evidence cannot unlock another user's lesson.

Manual acceptance steps: [PROGRESSION.md](PROGRESSION.md). The full learner flow still needs local browser verification before this stage is marked complete.

### Result

- [ ] The complete lesson → lab → exam → unlock loop works securely from beginning to end.

---

## Stage 10 — Harden and validate the first working release

### Security

- [x] Validate current form and action input with Zod or equivalent server checks.
- [x] Review every current write for authentication and authorization.
- [ ] Apply CSRF protections where the chosen write mechanism requires them.
- [x] Review session and cookie settings for the local MVP.
- [x] Review redirect and URL handling.
- [x] Add security headers appropriate to the application.
- [x] Add rate limiting to auth and exam writes; idempotency bounds lesson and lab writes.
- [ ] Confirm no correct answers, secrets, or private records enter client bundles.
- [x] Run a local repository secret-pattern scan; only `.env.example` placeholders matched.
- [ ] Run a current dependency audit before deployment.
- [x] Add authorization regression tests for exam and lesson writes.

### Quality

- [x] Run lint successfully.
- [x] Run type checking successfully.
- [x] Run unit tests and the focused progression and exam-write database checks successfully.
- [x] Run the production build successfully.
- [ ] Test the complete vertical slice manually.
- [ ] Test keyboard-only usage.
- [ ] Test accessible feedback for exam and lab results.
- [ ] Test responsive layouts at representative sizes.
- [ ] Test loading, empty, error, and retry behavior.
- [ ] Test refresh and back/forward navigation during learning and assessment flows.

### Documentation

- [x] Provide a consolidated local MVP acceptance guide in [MVP_ACCEPTANCE.md](MVP_ACCEPTANCE.md).
- [x] Document local installation and environment setup.
- [x] Document database migration and seeding.
- [x] Document test and build commands.
- [x] Document how to create or update trusted MDX content.
- [x] Document known limitations.
- [x] Add user-verifiable acceptance steps.
- [x] Add a milestone summary of changed files.
- [ ] Capture screenshots if possible.

### Result

- [ ] The networking MVP satisfies the working-system target at the top of this checklist and can be demonstrated from a clean setup.

---

## Stage 11 — Add certification readiness foundations

### Data and rules

- [x] Create `Certification`, `CertificationObjective`, and `ObjectiveLesson` models.
- [x] Create readiness and enrollment models; defer mock-attempt records until original mock exams exist.
- [x] Version internal preparation skill mappings and readiness calculations.
- [x] Implement deterministic, explainable preview readiness rules.
- [x] Keep “ready to prepare” separate from “ready to book.”
- [x] Prevent preparation prompts from blocking the main learning path.
- [x] Support accept, snooze, and decline behavior.

### Initial Network+ demonstration

- [ ] Verify the current official certification version and objectives before publication.
- [x] Map the five current networking lessons to clearly labelled internal preview skills, without presenting them as official objectives.
- [x] Map relevant networking lessons and the two-LAN lab to clearly labelled internal preview skills. Official objective mapping still awaits provider verification.
- [x] Create a simple optional diagnostic for the five internal networking skills, with server scoring, explanations, attempt history, and lesson review links.
- [x] Show the evidence used to calculate preview readiness.
- [x] Avoid guarantees of exam success or provider affiliation.
- [ ] Link only to verified official booking and policy information.

### Tests

- [x] Test preview readiness thresholds.
- [x] Test missing mandatory labs prevent preview readiness.
- [x] Test objective-version changes trigger recalculation.
- [x] Test snoozing does not block course progression.
- [x] Test readiness records remain isolated per learner.

### Result

- [ ] An eligible learner can receive and manage an optional, explainable Network+ preparation recommendation.

---

## Stage 12 — Expand the core curriculum

### Curriculum stages

- [x] Expand Fundamental IT Skills beyond the introductory MVP lessons with four ordered chapters and current chapter/final exams.
  - [x] Add a Wireless Connections chapter covering Wi-Fi, Bluetooth, and NFC with an original beginner lesson, reviewed supporting links, ten-question chapter exam, and versioned two-chapter final bank.
  - [x] Add a Software Basics chapter covering applications, safe installation, permissions, updates, and support status, with original questions and reviewed sources.
  - [x] Add Virtualization Basics with host/guest, hypervisor, resources, virtual networking, safe practice, original questions, and reviewed resources.
- [x] Expand Operating Systems beyond the introductory MVP lessons.
  - [x] Add Linux First Steps with a safe terminal setup route, detailed file and text inspection practice, original chapter questions, and a versioned two-chapter OS final.
  - [x] Add an optional Ubuntu Desktop virtual-machine setup route before Linux practice, with official downloads, guest installation, and first-run checks.
  - [x] Add Linux Users and Permissions with account/group inspection, mode bits, one-file `chmod` practice, original questions, and a versioned three-chapter OS final.
  - [x] Add Linux Processes and Services with read-only process/service observation, original questions, and a versioned four-chapter OS final.
  - [x] Add Linux Packages and Updates with read-only APT inspection, original questions, and a versioned five-chapter OS final.
  - [x] Add Linux Network Observation with read-only interface, address, route, and DNS inspection, original questions, and a versioned six-chapter OS final.
  - [x] Add Linux Logs and the Journal with timeline reading, safe journal filters, privacy guidance, original questions, and a versioned seven-chapter OS final.
  - [x] Add SSH: A Safe First Connection with client/server roles, host-key verification, user keys, original questions, and a versioned eight-chapter OS final.
  - [x] Add Bash Basics with streams, pipes, redirection, variables, quoting, a small inspected script, original questions, and a versioned nine-chapter OS final.
  - [x] Add Linux Troubleshooting with symptom-first diagnosis, read-only evidence, controlled verification, original questions, and a versioned ten-chapter OS final.
  - [x] Add Basic Linux Hardening with layered controls, least privilege, exposure, safe access changes, backups, original questions, and a versioned eleven-chapter OS final.
- [x] Build a substantial Linux sequence with guided command-line, users/permissions, services, packages, networking, logs, SSH, Bash, troubleshooting, and basic hardening exercises.
- [x] Expand Networking Knowledge.
  - [x] Add a LAN, WAN, WLAN, and VLAN chapter with an original diagram-led lesson, reviewed readings, a ten-question chapter exam, and a versioned two-chapter networking final.
  - [x] Add Private Addressing and NAT with IANA ranges, PAT packet journeys, original questions, reviewed readings, and a versioned three-chapter networking final.
  - [x] Add Protocols and Ports with client/server journeys, common defaults, source/destination ports, original questions, and a versioned four-chapter networking final.
  - [x] Add TLS and HTTPS with handshake, certificate validation, protected traffic, original questions, and a versioned five-chapter networking final.
  - [x] Add Network Time Synchronization with NTP, time zones, clock offsets, log timelines, original questions, and a versioned six-chapter networking final.
  - [x] Add Network Storage with NAS/SAN file and block access, access and backup decisions, original questions, and a versioned seven-chapter networking final.
  - [x] Add guided packet observation with Wireshark's official HTTP sample and a complete paper capture, original questions, and a versioned eight-chapter networking final.
- [x] Add Security Skills and Knowledge.
  - [x] Add Security Goals and Risk with an original CIA/asset/threat/control lesson, reviewed CISA and NIST readings, a ten-question chapter exam, a course final, and a Networking final prerequisite.
  - [x] Add Defense in Depth and Zero Trust with an original layered-control and access-decision lesson, reviewed supporting resources, a ten-question chapter exam, and a two-chapter versioned security final.
  - [x] Add Identity and Access with original password, MFA, session, authorization, and least-privilege instruction, a ten-question chapter exam, and a three-chapter versioned security final.
  - [x] Add Cryptography Basics with hashing, encryption, key pairs, and HTTPS/TLS limits, a ten-question chapter exam, and a four-chapter versioned security final.
  - [x] Add Common Attacks and Malware with safe recognition and response examples for phishing, social engineering, ransomware, and DDoS, a ten-question chapter exam, and a five-chapter versioned security final.
  - [x] Add Vulnerability Management Basics with asset inventory, applicability, prioritization, remediation, mitigation, and verification using a fictional advisory, a ten-question chapter exam, and a six-chapter versioned security final.
  - [x] Add Security Detection and Monitoring with logs, IDS/IPS, SIEM, false positives/negatives, a fictional triage timeline, a ten-question chapter exam, and a seven-chapter versioned security final.
  - [x] Add Incident Response Basics with preparation, analysis, containment, eradication, recovery, and lessons learned through a fictional tabletop, a ten-question chapter exam, and an eight-chapter versioned security final.
  - [x] Add Digital Forensics Basics with authority, preservation, hashes, chain of custody, timeline uncertainty, and a fictional evidence note, a ten-question chapter exam, and a nine-chapter versioned security final.
  - [x] Add Threat Intelligence and ATT&CK Basics with indicator, behavior, tactic, technique, attribution limits, and a fictional defensive note, a ten-question chapter exam, and a ten-chapter versioned security final.
  - [x] Add Security Frameworks and Ethics with NIST CSF 2.0, authorization, scope, privacy, and honest reporting, a ten-question chapter exam, and an eleven-question final that covers all eleven chapters.
- [x] Add Cloud Skills.
  - [x] Add Cloud Services and Shared Responsibility with original beginner instruction, a paper responsibility map, reviewed readings, a ten-question chapter exam, and a course final gated by the current Security Skills final.
  - [x] Add Cloud Storage and Data Protection with original object/file/block instruction, fictional access and recovery exercises, reviewed readings, a ten-question chapter exam, and a versioned two-chapter Cloud Skills final.
  - [x] Add Cloud Identity and Access with a fictional permission map, human and workload identities, MFA, least privilege, access lifecycle, reviewed readings, a ten-question chapter exam, and a three-chapter versioned final.
  - [x] Add Cloud Compute and Serverless with VM, managed platform, and function comparisons, a fictional deployment decision, reviewed readings, a ten-question chapter exam, and a four-chapter versioned final.
  - [x] Add Infrastructure as Code and Deployment Flow with a fictional plan review, version control and drift concepts, reviewed readings, a ten-question chapter exam, and a five-chapter versioned final.
  - [x] Add Cloud Providers, Regions, and Service Choices with a vendor-neutral category map, a paper region and zone exercise, reviewed AWS/Azure/Google resources, a ten-question chapter exam, and a six-chapter versioned final.
- [x] Add Programming for Security with six gated beginner chapters, chapter exams, and a current-version course final.
  - [x] Add Python Foundations for Security with local Python setup guidance, an invented log-counting exercise, reviewed beginner readings, a ten-question chapter exam, and a gated course final.
  - [x] Add Python Files, Functions, and Safe Parsing with a read-only invented file exercise, explicit UTF-8, missing-file feedback, original questions, and a versioned two-chapter final.
  - [x] Add Python Dictionaries and JSON with invented structured events, shape and value checks, original questions, reviewed Python references, and a versioned three-chapter final.
  - [x] Add Bash Scripting for Security with a Linux VM practice script, exact-label counting, read-only invented input, reviewed Bash references, original questions, and a versioned four-chapter final.
  - [x] Add PowerShell Scripting for Security with a safe Windows practice folder, read-only invented input, a paper-trace alternative, original questions, and a versioned five-chapter final.
  - [x] Add JavaScript Data and Safe Output with an invented console counting exercise, paper trace, original questions, reviewed MDN resources, and a versioned six-chapter final.
- [x] Define explicit final-exam prerequisites for all six current foundation courses, including the Python parallel entry point; reject a newly published course without a gate rule.
- [ ] Define and implement final-exam prerequisites for each future intermediate and advanced pathway when those pathways are built.
- [x] Allow the three Python chapters after the current Operating Systems final while Networking is in progress; keep later scripting chapters behind the current Cloud Skills final.
- [x] Mark Go and C++ as optional unless a later pathway requires them.

### Content quality

- [x] Complete the deeper newcomer review of all 50 current lessons (50 reviewed; 0 remaining). Individual reviews are checked below; follow-up coverage and Stage 12 tasks remain listed separately.
- [x] Run a structural review of all 50 current MDX lessons for learning goals, guided practice, independent work, and knowledge checks; document the deeper newcomer review in [CONTENT_QUALITY_REVIEW.md](CONTENT_QUALITY_REVIEW.md).
- [x] Review Hardware and Troubleshooting as a newcomer; expand the component journey, define new network terms, add platform-specific system-info steps and a paper alternative, and verify exact supporting guides.
- [x] Review Wireless Connections as a newcomer; clarify Wi-Fi, Bluetooth, and NFC journeys, add a stepwise troubleshooting flow, and recheck exact supporting links.
- [x] Review Software Basics as a newcomer; expand the paper installation decision, define new terms, and clarify the guided inspection and assignment. Apple's linked guide still needs a fresh direct check.
- [x] Review Virtualization Basics as a newcomer; add worked resource accounting, ISO/disk and network-mode diagrams, and a clear path to later VM setup.
- [x] Review Files, Terminals, and Permissions as a newcomer; add first-terminal and paper routes, worked path and permission examples, and safe platform-specific practice steps.
- [x] Review Linux First Steps as a newcomer; clarify each command's effect and output, add a safe file precheck and no-match example, and scaffold the independent text-file exercise.
- [x] Review Linux Users and Permissions as a newcomer; explain category selection and numeric modes, show expected `chmod` output, and confine practice to a new owned file.
- [x] Review Linux Processes and Services as a newcomer; trace process creation and exit, show how to read PID/PPID and service status, and clarify the read-only observation steps.
- [x] Review Linux Packages and Updates as a newcomer; separate installed and candidate versions, explain each inspection command, and practice reviewing a fictional package proposal.
- [x] Review Linux Network Observation as a newcomer; walk through interface output, route selection, DNS versus routing, and safe substitution of a real interface name.
- [x] Review Linux Logs and the Journal as a newcomer; break down a log entry, show expected file output and filter reasoning, and reinforce privacy and evidence limits.
- [x] Review SSH: A Safe First Connection as a newcomer; unpack the connection pattern, host-fingerprint decision, and read-only client-version check.
- [x] Review Bash Basics as a newcomer; trace pipeline data, show redirection output and quote handling, and explain no-match exit status.
- [x] Review Linux Troubleshooting as a newcomer; turn a vague symptom into a precise report and work through a hypothesis with two possible outcomes.
- [x] Review Basic Linux Hardening as a newcomer; connect required functions to verification, separate running from reachable services, and model one plan row.
- [x] Review IPv4 Addresses and Subnetting as a newcomer; add a `/26` block self-check, clarify the configured gateway decision, and scope optional reading.
- [x] Review OSI and TCP/IP Models as a newcomer; show a named web request from DNS through local delivery and add an end-to-end packet example.
- [x] Review Switches and Routers as a newcomer; compare local MAC delivery with routed IP delivery, add an ARP bridge, and work a VLAN prediction.
- [x] Review DNS and DHCP as a newcomer; trace a lease from offer to acknowledgement, decode fictional DNS records, and add a paper assignment route.
- [x] Review The TCP Handshake as a newcomer; work through a fictional address-and-port pair, the three replies, and the limits of each observation.
- [x] Review LANs, WANs, WLANs, and VLANs as a newcomer; separate scope, attachment, and segmentation with a worked broadcast-versus-route example.
- [x] Review Private Addresses and NAT as a newcomer; trace source and destination fields through outbound PAT and the return trip, then apply the model to a second device.
- [x] Review Protocols and Ports as a newcomer; compare TCP and UDP through a DNS-and-web page journey with complete endpoint labels and a paper assignment.
- [x] Review TLS and HTTPS as a newcomer; clarify session-key derivation, work through hostname/date/trust checks, and scope older handshake reading.
- [x] Review Network Time Synchronization as a newcomer; correct the uncertain timeline, show fast/slow clock bounds, and use the direct Ubuntu reading URL.
- [x] Review Network Storage: NAS and SAN as a newcomer; trace file and block requests, distinguish recovery from redundancy, and update the direct NFS reading URL.
- [x] Review Guided Packet Observation as a newcomer; clarify saved-file and display-filter steps, preserve a complete paper route, and use exact Wireshark guide links.
- [x] Review Security Goals, Threats, and Risk as a newcomer; connect CIA to assets and add the cybersecurity, information-security, and privacy distinction.
- [x] Review Defense in Depth and Zero Trust as a newcomer; separate the request path from detection/recovery and trace a failed sign-in layer through other controls.
- [x] Review Identity and Access as a newcomer; explain session cookies, compare two record-specific decisions, and show access removal after a mentor leaves.
- [x] Review Cryptography Basics as a newcomer; distinguish hashes, signatures, and encryption and add IPsec and OpenPGP worked examples from the CDAC comparison.
- [x] Review Common Attacks and Malware as a newcomer; walk through suspicious-message decisions, distinguish a click from credential disclosure, and add a personal protection routine.
- [x] Review Vulnerability Management Basics as a newcomer; match an advisory to product, version, and feature, prioritize two assets, and model a verifiable completion note.
- [x] Review Security Detection and Monitoring as a newcomer; show an alert rule firing, compare IDS and IPS outcomes, and model a cautious triage note.
- [x] Review Incident Response Basics as a newcomer; trace an alert through authorized decisions, distinguish containment from eradication, and limit conclusions to available evidence.
- [x] Review Digital Forensics Basics as a newcomer; model custody and hash checks and calculate a clock-adjusted time window with explicit uncertainty.
- [x] Review Threat Intelligence and ATT&CK Basics as a newcomer; map fictional account creation to a possible tactic and technique while separating observation from attribution.
- [x] Review Security Frameworks and Ethics as a newcomer; distinguish assessment from penetration testing, model written scope, and write a cautious possible-finding report.
- [x] Review Cloud Services and Shared Responsibility as a newcomer; work a PaaS responsibility map, separate service from deployment models, and add cost, data, and recovery checks.
- [x] Review Cloud Storage and Data Protection as a newcomer; distinguish storage shape from privacy, trace report access, and work a version restore with possible data loss.
- [x] Review Cloud Identity and Access as a newcomer; compare read and delete decisions for the same identity and model access removal with a verification check.
- [x] Review Cloud Compute and Serverless as a newcomer; trace an upload-triggered function, constrain its permissions, and plan for failure and duplicate events.
- [x] Review Infrastructure as Code and Deployment Flow as a newcomer; work a public-read plan review, distinguish state from configuration, and investigate drift before correction.
- [x] Review Cloud Providers, Regions, and Service Choices as a newcomer; trace a zone failure through routing and database availability and sequence the region decision.
- [x] Review Python Foundations for Security as a newcomer; trace loop values and intermediate counts and scope advanced tutorial reading.
- [x] Review Python Files, Functions, and Safe Parsing as a newcomer; preserve spaces during exact-label validation and clarify file error behavior.
- [x] Review Python Dictionaries and JSON as a newcomer; distinguish syntax, top-level shape, and field-value validation.
- [x] Review Bash Scripting for Security as a newcomer; trace each branch and explain line-ending effects on exact matching.
- [x] Review PowerShell Scripting for Security as a newcomer; add a complete paper trace and a meaningful blocked-script assignment route.
- [x] Review JavaScript Data and Safe Output as a newcomer; clarify final versus intermediate output and the visible effect of text-only DOM output.
- [x] Compare the user-provided CDAC Noida outline against published lessons and planned pathways; record covered, partial, and missing areas in [CDAC_OUTLINE_COVERAGE.md](CDAC_OUTLINE_COVERAGE.md).
- [ ] Fold the audit's partial beginner objectives into their existing networking, Linux, security, and cryptography lessons during newcomer review; assess any new required objectives with versioned questions.
  - [x] Teach star, bus, ring, and mesh layouts and physical versus logical topology in the existing network scope lesson; add a versioned chapter question.
  - [x] Work a local IPv4 ARP request and reply and a DNS-versus-traditional-HTTPS TCP/UDP choice; add versioned chapter questions.
  - [x] Explain WPA2/WPA3, guest-network policy, and safer public Wi-Fi choices in Wireless Connections; add versioned chapter questions.
  - [x] Work a safe paper firewall rule with packet direction, addresses, port, allow/deny, and NAT distinction in Basic Linux Hardening; add versioned chapter questions.
  - [ ] Complete the remaining partial beginner objectives recorded in the CDAC coverage audit.
- [x] Apply the teaching template to every current lesson; all 50 now have learning goals, explanation, practice, independent work, and a knowledge check.
- [ ] Add practical work only where educationally justified.
- [ ] Add original assessments and explanations.
- [ ] Add Packet Tracer, Wireshark,Nmap, Linux, Windows, and scripting labs where appropriate.
- [ ] Maintain reviewed dates for external resources.
- [ ] Add a broken-link review process.
- [ ] Confirm all content is original or appropriately linked.

### Result

- [ ] A learner can progress through a coherent beginner foundation rather than a flat checklist of roadmap topics.

---

## Stage 13 — Add intermediate and advanced pathways

### Intermediate pathways

- [ ] Add Offensive Security.
- [ ] Add Defensive Security and SOC.
- [ ] Add Digital Forensics and Incident Response.
- [ ] Add Application Security.
- [ ] Add Mobile Security and Android Fundamentals, starting with safe emulator setup, permissions, storage, updates, and a synthetic app before ADB practice.
- [ ] Cover the audit's authorized scanning, Windows protocol case studies, phishing defense, and remediation goals within the relevant offensive, defensive, and web security pathways.
- [ ] Require authorization and rules of engagement in all testing labs.
- [ ] Use synthetic or purpose-built training targets only.

### Advanced pathways

- [ ] Add Advanced Penetration Testing.
- [ ] Add Detection Engineering and Threat Hunting.
- [ ] Add Advanced DFIR.
- [ ] Add Cloud Security and DevSecOps.
- [ ] Add Malware Analysis using safe, isolated teaching practices.
- [ ] Add AI/LLM Security and Research.

### Result

- [ ] Learners can move from the shared foundation into clearly separated, prerequisite-driven specializations.

---

## Stage 14 — Build the Web Application Security specialization

### Pathway foundation

- [ ] Seed Web Application Security as a distinct path.
- [ ] Add prerequisites from networking, programming, and security foundations.
- [ ] Reuse the existing lesson, assessment, lab, progress, and readiness engines.
- [ ] Keep vulnerable demonstrations isolated from the production academy.

### Eight modules

- [ ] Module 1: Web fundamentals.
- [ ] Module 2: Secure web development.
- [ ] Module 3: Authorized web security testing.
- [ ] Module 4: API and database security.
- [ ] Module 5: Framework-specific security.
- [ ] Module 6: Deployment and DevSecOps.
- [ ] Module 7: AI-generated-code security.
- [ ] Module 8: Advanced application security.

### Portfolio projects

- [ ] Create the vulnerable-to-secure local demo project and rubric.
- [ ] Create the secure Next.js application project and rubric.
- [ ] Create the Vibe Coding Security Audit project and rubric.
- [ ] Store only sanitized findings, remediation summaries, and permitted evidence.
- [ ] Require regression tests and remediation verification.
- [ ] Do not scan or test third-party systems without explicit authorization.

### Academy security integration

- [ ] Add CI dependency scanning.
- [ ] Add CI secret scanning.
- [ ] Add suitable static analysis.
- [ ] Add authorization and cross-user isolation regression tests.
- [ ] Review Next.js, Auth.js, Prisma, Neon, and Vercel security configuration.

### Certification mapping

- [ ] Verify current eWPT information before publication.
- [ ] Verify current Burp Suite Certified Practitioner information before publication.
- [ ] Treat OSWE as an advanced optional goal and verify current information before publication.
- [ ] Map only objectives supported by actual lessons, labs, and projects.

### Result

- [ ] A learner can complete secure-web lessons, pass assessments, submit authorized labs and portfolio work, and receive evidence-based certification preparation guidance.

---

## Stage 15 — Prepare staging and production deployment

### Deployment review

- [ ] Verify current Vercel plan terms and confirm the intended use is permitted.
- [ ] Verify current Neon plan limits and operational requirements.
- [ ] Create a Vercel project.
- [ ] Create separate preview/staging and production environment configuration.
- [ ] Configure Neon production connectivity appropriately for serverless use.
- [ ] Configure Auth.js callback URLs and provider settings.
- [ ] Add production secrets through the hosting platform only.
- [ ] Configure Prisma migration execution for deployment.
- [ ] Confirm the application does not rely on persistent local filesystem storage.

### Production checks

- [ ] Deploy staging.
- [ ] Apply migrations and seed approved curriculum data.
- [ ] Test sign-in and sign-out on staging.
- [ ] Test lesson rendering and resource links.
- [ ] Test exam grading and answer secrecy.
- [ ] Test lab submission and progression.
- [ ] Test cross-user isolation using at least two accounts.
- [ ] Test mobile and keyboard navigation.
- [ ] Confirm no development secrets or debug data are exposed.
- [ ] Configure monitoring and error reporting with data minimization.
- [ ] Document backup and recovery expectations for Neon.
- [ ] Perform final acceptance testing.

### Result

- [ ] CyberPath Academy is deployed as a secure working system with documented limitations, verified core flows, and no invented completion or certification claims.

---

## Definition of done for every stage

- [ ] The feature works end to end with real data appropriate to the stage.
- [ ] Database changes include a migration and seed updates where applicable.
- [ ] Inputs are validated on the server.
- [ ] Authentication and authorization are enforced on the server.
- [ ] Relevant automated tests pass.
- [ ] Lint and TypeScript checks pass.
- [ ] The production build passes.
- [ ] The interface is responsive and keyboard accessible.
- [ ] Security and privacy implications have been reviewed.
- [ ] Setup or usage instructions are updated.
- [ ] Acceptance steps are documented.
- [ ] The changed files are summarized.
- [ ] No unverified claim is marked complete.

## Immediate build sequence

- [ ] Complete Stage 0 decisions.
- [ ] Complete Stage 1 application scaffold.
- [ ] Complete Stage 2 database schema, migration, and seeds.
- [ ] Complete Stage 3 authentication and authorization.
- [ ] Complete Stage 4 shared UI and navigation.
- [ ] Complete Stage 5 roadmap and dashboard.
- [ ] Complete Stage 6 networking MDX chapter.
- [ ] Complete Stage 7 networking exam.
- [ ] Complete Stage 8 Packet Tracer lab.
- [ ] Complete Stage 9 authoritative progression.
- [ ] Complete Stage 10 hardening and MVP validation.
- [ ] Begin certification and curriculum expansion only after the vertical slice is stable.
