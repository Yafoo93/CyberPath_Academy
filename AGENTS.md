# Instructions for Codex

Read `docs/PROJECT_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE_SCHEMA.md`, `docs/DEVELOPMENT_ROADMAP.md`, `docs/CERTIFICATION_ENGINE.md`, and `curriculum/CURRICULUM_MAP.md` before making architectural changes.

- Build incrementally, one milestone at a time. Begin with working vertical slices, not placeholder screens.
- Use Next.js App Router, TypeScript strict mode, Tailwind CSS, Prisma and PostgreSQL (Neon). Do not introduce Render, Django, or a persistent Node server.
- Prefer Server Components for reading; use Route Handlers/Server Actions for writes. Validate all input (e.g. Zod), enforce authorization on the server, and protect against CSRF where applicable.
- Auth.js with a secure supported provider; do not invent secrets. Environment variable templates only; never commit real keys.
- Database is the authority for exam attempts, lab status, course progression and certification readiness. Never trust client-side completion flags.
- Store original lessons as versioned MDX in repo; store course hierarchy, metadata, and progress in DB. MDX is trusted authored content only; never compile arbitrary student MDX.
- Exams: score server-side; use question banks, attempt history, explanations after submission, and >=80% threshold unless a course explicitly overrides it.
- Labs: do not claim automatic verification of Packet Tracer `.pkt` files without a real validator. For MVP use rubric + checklist and optional small submission metadata; no untrusted file execution.
- Certification tracks: optional, versioned, objective-mapped; separate ready-to-prepare from ready-to-book; never promise exam success or present unauthorized exam dumps.
- Security: rate limit auth/exam writes as feasible; least privilege, secure sessions, data minimization, no real investigative evidence in demos. Add authorization tests.
- Accessibility: semantic controls, keyboard navigation, responsive layout, accessible feedback.
- Explain lessons in plain language, then precise technical detail, examples, practical exercise, reading links, and assessments.
- Never copy proprietary lessons or premium-course material; write original content and link externally.
- Each milestone: include migrations, seed data, tests, instructions, screenshots if possible, and summary of files changed.
- Verify deployment assumptions against current Vercel and Neon plan terms before production; Vercel Hobby has personal/non-commercial restrictions.

- Web Application Security is a first-class pathway: read `curriculum/WEB_APP_SECURITY_TRACK.md` before implementing curriculum expansion, and follow `docs/PROJECT_SPEC.md` additions.
- Teach security by demonstrating both vulnerable behavior in isolated training examples and safe remediation; never introduce intentional vulnerabilities into the production academy.
- Include an AI-assisted/vibe-coded application security audit lab with authorization, reproducible findings, fixes, and regression tests. Require authorization for all scanning and testing.
- Integrate web security certification preparation into the existing objective-mapped readiness engine; avoid fabricated credentials, prices, and exam details.
