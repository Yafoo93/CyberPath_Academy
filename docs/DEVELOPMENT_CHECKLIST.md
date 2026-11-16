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

- [ ] Create a Neon PostgreSQL development database or document a compatible local PostgreSQL option.
- [ ] Add placeholder `DATABASE_URL` configuration to `.env.example`.
- [ ] Configure Prisma for serverless-safe database access.
- [ ] Ensure Prisma is initialized once and safely reused during development.
- [ ] Document how development, test, preview, and production databases are separated.

### Core learning schema

- [ ] Create the `User` model and required Auth.js adapter models.
- [ ] Create `Path`, `Course`, `Module`, `Chapter`, and `Lesson` models.
- [ ] Create parent-scoped slug and ordering constraints.
- [ ] Create the `Prerequisite` model.
- [ ] Prevent self-referencing prerequisites.
- [ ] Add a strategy for detecting prerequisite cycles.
- [ ] Create the `Resource` model.
- [ ] Create the initial `LessonProgress` model.
- [ ] Add indexes for foreign keys, slugs, ordering, user progress, and common reads.

### Seed data

- [ ] Seed a Cybersecurity Foundations path.
- [ ] Seed original introductory Fundamental IT Skills and Operating Systems lessons before networking.
- [ ] Seed the Networking Foundations course hierarchy.
- [ ] Seed one complete networking chapter.
- [ ] Seed ordered lessons and prerequisite relationships.
- [ ] Seed curated resource metadata with review dates.
- [ ] Make the seed process idempotent.
- [ ] Ensure seed data contains no fake claims or real credentials.

### Migration and database tests

- [ ] Create and apply the initial Prisma migration.
- [ ] Run the seed successfully against a clean database.
- [ ] Run the seed twice without duplicate records.
- [ ] Test hierarchy ordering.
- [ ] Test slug uniqueness within the correct parent scope.
- [ ] Test prerequisite validation.

### Result

- [ ] A clean database can be migrated and seeded into a usable networking curriculum without manual database editing.

---

## Stage 3 — Build authentication and authorization

### Authentication

- [ ] Select and document a supported Auth.js provider.
- [ ] Configure Auth.js without inventing provider credentials.
- [ ] Add placeholder auth variables to `.env.example`.
- [ ] Create the sign-in page.
- [ ] Create a learner registration page and validated account-creation action.
- [ ] Prevent duplicate accounts and restrict user-controlled role fields.
- [ ] Create the sign-out action.
- [ ] Persist sessions securely.
- [ ] Configure secure cookie behavior for production.
- [ ] Handle authentication errors without leaking account details.

### Authorization

- [ ] Add reusable server-side session checks.
- [ ] Protect learner routes that require authentication.
- [ ] Protect every write on the server.
- [ ] Prevent one learner from reading or changing another learner's progress.
- [ ] Define learner and administrator roles without trusting client-supplied roles.
- [ ] Validate redirect destinations to prevent open redirects.
- [ ] Add rate limiting to authentication writes as feasible for the deployment architecture.

### Tests

- [ ] Test authenticated access to protected pages.
- [ ] Test anonymous users are redirected appropriately.
- [ ] Test unauthorized users cannot access another user's records.
- [ ] Test server actions and route handlers reject missing sessions.
- [ ] Test role restrictions for administrative operations.

### Result

- [ ] A learner can sign in and out, and all private data access is enforced on the server.

---

## Stage 4 — Build the shared interface and navigation

### Shared UI

- [ ] Create an accessible violet-and-white brand palette with documented primary, hover, active, subtle, surface, and foreground tokens.
- [ ] Add neutral shades and semantic success, warning, error, and information colors without weakening the violet-and-white identity.
- [ ] Verify text, controls, links, focus indicators, and status states meet WCAG contrast requirements.
- [ ] Create accessible design tokens for typography, spacing, borders, shadows, and focus states.
- [ ] Create reusable buttons, links, form controls, cards, alerts, badges, and progress indicators.
- [ ] Create loading, empty, error, and not-found states.
- [ ] Create a responsive application shell.
- [ ] Create desktop navigation.
- [ ] Create keyboard-accessible mobile navigation.
- [ ] Add skip navigation and visible focus styles.
- [ ] Respect reduced-motion preferences.

### Main routes

- [ ] Create `/` with a clear description and sign-in/continue action.
- [ ] Create `/dashboard`.
- [ ] Create `/roadmap`.
- [ ] Create `/courses/[courseSlug]`.
- [ ] Create `/learn/[lessonSlug]` or the chosen nested lesson route.
- [ ] Create accessible breadcrumbs for the learning hierarchy.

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

- [ ] Read roadmap data from PostgreSQL in a Server Component.
- [ ] Display stages, courses, modules, chapters, and lessons in pedagogical order.
- [ ] Show locked, available, in-progress, and completed states.
- [ ] Show prerequisite information for locked content.
- [ ] Ensure the roadmap is a curriculum navigator, not a copy of roadmap.sh's interface.
- [ ] Make the roadmap usable on small screens without horizontal confusion.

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

- [ ] Configure MDX for repository-authored lesson content.
- [ ] Allow MDX compilation only from trusted repository paths.
- [ ] Reject arbitrary learner-supplied MDX or executable content.
- [ ] Map database lesson records to versioned MDX files.
- [ ] Handle missing or invalid lesson files safely.
- [ ] Add reusable MDX components for callouts, examples, commands, diagrams, exercises, and warnings.

### First networking chapter

- [ ] Write introductory IT and operating-system lessons and connect their progression to networking.

- [ ] Write original lesson content for IPv4 addressing and subnetting.
- [ ] Write original lesson content for OSI and TCP/IP models.
- [ ] Write original lesson content for switch and router roles.
- [ ] Write original lesson content for DNS and DHCP.
- [ ] Write original lesson content for the TCP handshake.
- [ ] Give each lesson clear objectives.
- [ ] Explain each subject first in plain language.
- [ ] Add precise technical detail after the plain-language explanation.
- [ ] Add worked examples and practical exercises.
- [ ] Add knowledge checks where appropriate.
- [ ] Add curated authoritative reading or video links.
- [ ] Record when each external resource was last reviewed.

### Lesson experience

- [ ] Display lesson hierarchy and estimated position.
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

- [ ] Create `Question` and `AnswerOption` models.
- [ ] Create `ExamAttempt` and `ExamResponse` models.
- [ ] Add question and exam versioning.
- [ ] Add objective mapping support where needed.
- [ ] Ensure correct-answer fields are never serialized before submission.

### Networking exam

- [ ] Write an original networking question bank.
- [ ] Provide enough questions to support a 10-question attempt.
- [ ] Include plausible distractors.
- [ ] Add an explanation for every answer.
- [ ] Randomize selection and/or order without breaking reproducibility needed for review.
- [ ] Submit answers through a validated server write.
- [ ] Grade exclusively on the server.
- [ ] Store immutable attempt and response records.
- [ ] Use the default 80% pass threshold.
- [ ] Show score, pass/fail state, and explanations only after submission.
- [ ] Support retakes without overwriting attempt history.
- [ ] Add feasible rate limits for exam submission.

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

- [ ] Create `Lab` and `LabSubmission` models.
- [ ] Distinguish learner-confirmed checklist completion from independently verified lab results.
- [ ] Store rubric and checklist definitions safely.
- [ ] Create a lab instruction page.
- [ ] Create a validated checklist submission form.
- [ ] Allow small optional text metadata or notes.
- [ ] Do not execute uploaded files or learner-provided commands.
- [ ] Avoid file uploads in the MVP unless a clear storage, validation, privacy, and cost design is approved.

### Packet Tracer lab

- [ ] Write an original two-LAN routing exercise.
- [ ] Provide a topology description or original diagram.
- [ ] Provide device and addressing requirements.
- [ ] Provide configuration steps appropriate to the learning level.
- [ ] Provide verification commands.
- [ ] Provide troubleshooting prompts.
- [ ] Create a clear scoring rubric.
- [ ] Create a learner self-verification checklist.
- [ ] Automatically mark the MVP lab gate satisfied after authenticated submission of all required output confirmations; clearly label the result learner-confirmed.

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

- [ ] Define lesson eligibility in one server-side progression service.
- [ ] Require prerequisite lessons to be complete.
- [ ] Require a passing exam when the lesson or chapter specifies one.
- [ ] Require mandatory lab submission status according to the configured rule.
- [ ] Compute completion from database evidence.
- [ ] Never accept a client-side completion flag as authority.
- [ ] Make completion writes idempotent.
- [ ] Record completion timestamps.
- [ ] Re-evaluate eligibility when prerequisites, assessment versions, or required labs change.

### Learner experience

- [ ] Explain unmet completion requirements clearly.
- [ ] Enable the completion action only when server requirements are satisfied.
- [ ] Unlock the next eligible lesson after successful completion.
- [ ] Update the roadmap and dashboard after completion.
- [ ] Preserve completed work across sessions and devices.

### Tests

- [ ] Test a failed exam does not unlock progression.
- [ ] Test a passed exam without a required lab does not unlock progression.
- [ ] Test all satisfied requirements unlock the correct next lesson.
- [ ] Test learners cannot skip prerequisites by calling an endpoint directly.
- [ ] Test repeated completion requests do not duplicate or corrupt progress.
- [ ] Test one user's evidence cannot unlock another user's lesson.

### Result

- [ ] The complete lesson → lab → exam → unlock loop works securely from beginning to end.

---

## Stage 10 — Harden and validate the first working release

### Security

- [ ] Validate all form, action, and route-handler input with Zod or an equivalent schema.
- [ ] Review every write for authentication and authorization.
- [ ] Apply CSRF protections where the chosen write mechanism requires them.
- [ ] Review session and cookie settings.
- [ ] Review redirect and URL handling.
- [ ] Add security headers appropriate to the application.
- [ ] Add rate limiting to sensitive writes as feasible.
- [ ] Confirm no correct answers, secrets, or private records enter client bundles.
- [ ] Run dependency and secret scans.
- [ ] Add authorization regression tests.

### Quality

- [ ] Run lint successfully.
- [ ] Run type checking successfully.
- [ ] Run all unit and integration tests successfully.
- [ ] Run the production build successfully.
- [ ] Test the complete vertical slice manually.
- [ ] Test keyboard-only usage.
- [ ] Test accessible feedback for exam and lab results.
- [ ] Test responsive layouts at representative sizes.
- [ ] Test loading, empty, error, and retry behavior.
- [ ] Test refresh and back/forward navigation during learning and assessment flows.

### Documentation

- [ ] Document local installation and environment setup.
- [ ] Document database migration and seeding.
- [ ] Document test and build commands.
- [ ] Document how to create or update trusted MDX content.
- [ ] Document known limitations.
- [ ] Add user-verifiable acceptance steps.
- [ ] Add a milestone summary of changed files.
- [ ] Capture screenshots if possible.

### Result

- [ ] The networking MVP satisfies the working-system target at the top of this checklist and can be demonstrated from a clean setup.

---

## Stage 11 — Add certification readiness foundations

### Data and rules

- [ ] Create `Certification`, `CertificationObjective`, and `ObjectiveLesson` models.
- [ ] Create readiness, enrollment, and mock-attempt models when required.
- [ ] Version certification objectives and calculations.
- [ ] Implement deterministic, explainable readiness rules.
- [ ] Keep “ready to prepare” separate from “ready to book.”
- [ ] Prevent certification prompts from blocking the main learning path.
- [ ] Support accept, snooze, and decline behavior.

### Initial Network+ demonstration

- [ ] Verify the current official certification version and objectives before publication.
- [ ] Map relevant networking lessons and labs to objectives.
- [ ] Create a simple diagnostic assessment.
- [ ] Show the evidence used to calculate readiness.
- [ ] Avoid guarantees of exam success or provider affiliation.
- [ ] Link only to verified official booking and policy information.

### Tests

- [ ] Test readiness thresholds.
- [ ] Test missing mandatory labs prevent readiness when configured.
- [ ] Test objective-version changes trigger recalculation.
- [ ] Test snoozing does not block course progression.
- [ ] Test readiness records remain isolated per learner.

### Result

- [ ] An eligible learner can receive and manage an optional, explainable Network+ preparation recommendation.

---

## Stage 12 — Expand the core curriculum

### Curriculum stages

- [ ] Expand Fundamental IT Skills beyond the introductory MVP lessons.
- [ ] Expand Operating Systems beyond the introductory MVP lessons.
- [ ] Expand Networking Knowledge.
- [ ] Add Security Skills and Knowledge.
- [ ] Add Cloud Skills.
- [ ] Add Programming for Security.
- [ ] Define explicit prerequisites between courses and pathways.
- [ ] Allow suitable programming topics to run in parallel with networking.
- [ ] Mark Go and C++ as optional unless a later pathway requires them.

### Content quality

- [ ] Apply the teaching template to every lesson.
- [ ] Add practical work only where educationally justified.
- [ ] Add original assessments and explanations.
- [ ] Add Packet Tracer, Wireshark, Linux, Windows, and scripting labs where appropriate.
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
