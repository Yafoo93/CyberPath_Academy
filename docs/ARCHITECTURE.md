# Architecture — free-tier-first

## Deployment
Single Next.js App Router application on Vercel; Next.js Route Handlers and Server Actions replace a separately hosted backend. Prisma accesses Neon PostgreSQL with connection handling appropriate for serverless runtime. Static lesson content is versioned MDX; metadata and per-learner progress live in PostgreSQL. The MVP supports public learner registration with server-enforced account isolation.

## Logical modules
- `app/(auth)`: sign-in, session handling.
- `app/(learn)`: dashboard, roadmap, courses, lessons, exams, labs, certifications.
- `app/api`: server endpoints where needed.
- `components`: UI primitives and learning components.
- `lib/auth`, `lib/db`, `lib/assessment`, `lib/progression`, `lib/readiness`, `lib/validation`.
- `content/lessons`: trusted MDX lessons.
- `prisma`: schema, migrations, seed.
- `tests`: unit and integration tests.

## Security & performance
No secret in client bundles. All writes authenticated, authorized and validated. Grade and unlock exclusively on server. Keep transactions short; use indexes and paginated queries. Use pre-rendered/static public curriculum where possible. Avoid background queues in MVP. Do not execute user code or deserialize untrusted lab uploads. Use only sanitized/synthetic data.

## Free-tier caveats
Vercel Hobby is intended for personal/non-commercial usage; public commercial operations require plan review or alternate host. Neon and Vercel quotas/terms may change. Avoid reliance on persistent filesystem, long-running processes, and large uploads. If file evidence becomes necessary, add compatible object storage with limits and explicit cost review. Local Packet Tracer and homelab exercises run on learner's machine.

## Deployment checklist
Create Neon DB; configure `DATABASE_URL`, `AUTH_SECRET`, provider credentials; configure Prisma migrations and deployment; set Vercel environment variables; enable HTTPS; configure auth callbacks; test sign-in, exam grading, progress persistence, and no-secret leakage; check current plan limits.

## Web security learning integration
Represent specialization tracks using the existing path/course hierarchy and explicit prerequisite edges; reuse assessment, lab, resource, and progress services. Support objective-to-lesson mapping for web security credentials. Publish safe, original MDX labs and sanitized artifacts; do not host vulnerable public demo instances. Static analysis and dependency scanning should be integrated into the application's own CI pipeline. Separate educational vulnerability examples from production code.

Foundation course gates are explicitly named in `lib/progression/course-gates.ts`, independent of roadmap display order. Operating Systems requires the current Fundamental IT Skills final; Networking requires Operating Systems; Security Skills requires Networking; Cloud Skills requires Security Skills. The Python module in Programming requires the current Operating Systems final so it can run alongside Networking. The remaining Programming modules require the current Cloud Skills final. Each lesson still enforces its own prerequisite edges and chapter requirements from the database. A newly published foundation course must receive an explicit gate rule before learners can access it. Future intermediate and advanced pathway gates will be defined when those pathways are implemented.
