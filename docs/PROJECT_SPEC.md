# Product requirements — CyberPath Academy

## Vision
A self-paced, beginner-to-advanced cybersecurity academy combining the approachable pedagogy of The Odin Project, a roadmap.sh-inspired learning map, guided practical labs, graded exams, and intelligent certification preparation prompts. The MVP allows multiple learners to sign up and maintain separate courses, assessments, labs, and progress.

## Brand and visual direction
CyberPath Academy uses violet and white as its primary brand colors. Violet should provide the recognizable brand accent, while white should keep learning surfaces clear and readable. The interface must use accessible contrast ratios and may introduce neutral shades and semantic success, warning, error, and information colors where needed; these supporting colors must not replace the violet-and-white identity.

## Core experience
Teaching should prioritize clarity and a gentle learning curve. When accurate resources cover the same objective, prefer the one that explains it most simply for the learner's current stage.

Lessons should feel inviting and active. Use relevant pictures, diagrams, demonstrations, and brief hands-on challenges when they improve understanding. Provide accessible text alternatives, and never rely on a visual alone to convey required information.

1. A learner signs up, signs in, and sees their dashboard, roadmap, progress and next lesson.
2. Course > module > chapter > lesson, with explicit prerequisites and ordered progression.
3. Lesson contains objectives, original plain-language explanation, analogy, correct technical detail, examples, diagrams, selected reading or video resources, knowledge checks, and labs where appropriate. Place resources after the main explanation. Clearly distinguish core supporting resources, optional bonus reading, and short required reading or watching assignments for important adjacent topics that do not need a full lesson.
4. Exam has question bank, randomized selection, server-side grading, explanations and retakes. Default pass 80%.
5. Completion requires a passed exam and any mandatory lab gate. For MVP Packet Tracer labs, the learner confirms the required observed outputs, and the server records a learner-confirmed checklist before unlocking; this does not independently validate the `.pkt` file.
6. Progress and attempts persist across devices.
7. Readiness engine recommends optional certification preparation when evidence supports it. Dismiss/snooze never blocks main path.
8. Prep tracks offer objective mapping, diagnostic tests, revision plans, mocks, labs, exam guidance, and readiness-to-book evaluation.
9. Admin authors curriculum and manages external resources. For MVP, content editing may be via repository + seed scripts rather than a full CMS.

## MVP scope
Authentication and learner registration; dashboard; roadmap; course and lesson navigation; original introductory Fundamental IT Skills and Operating Systems lessons before one fully written networking chapter; links to vetted resources; a 10-question exam; a Packet Tracer lab rubric; persistent attempts and unlock logic; one demonstrative Network+ preparation recommendation using rule-based readiness; responsive UI.

Linux is a substantial part of the Operating Systems course, not a passing mention. The introductory MVP lesson is only a starting point; curriculum expansion will teach Linux use, administration, troubleshooting, and security through guided practice before expecting Linux fluency in later cyber pathways.

## Deferred
Public paid academy, instructor marketplace, live cloud labs, in-browser VMs, automatic grading of Packet Tracer binary files, AI-generated grading, uploaded video storage, certificate accreditation, and automated external exam bookings.

## Success criteria
A user can complete a real chapter end-to-end, receive accurate feedback, submit a lab checklist, unlock the next lesson, and return later with progress preserved. All critical authorization and grading flows have tests.

## Dedicated Web Application Security & AI-Assisted Development Security track
Web Application Security is a first-class specialization, not merely a topic inside offensive security. Learners progress from HTTP and browser fundamentals to secure development, authorized testing, API/database security, framework-specific hardening, deployment/DevSecOps, AI-generated-code review, and advanced application security. It is available as an intermediate pathway after relevant prerequisites, with introductory web concepts accessible earlier.

Required capabilities: inspect and protect authentication and authorization, session/cookie security, XSS/CSRF/injection prevention, API object-level authorization, secrets, dependency vulnerabilities, supply-chain risks, tenant isolation, and secure deployment on Vercel/Neon. Include secure Django examples as optional comparisons, while the platform itself remains Next.js/Prisma/Neon.

Provide an original 'Vibe Coding Security Audit' lab: create a synthetic AI-assisted demo app, identify and remediate security defects, add regression tests, and produce a before/after report. Never scan third-party apps without authorization or deploy deliberately vulnerable examples publicly.

The dedicated track has its own progress, labs, assessments, and certification objective mappings. Its release should not delay the first working networking MVP.
