# MVP security review

This review covers the current local learning slice. It does not certify a production deployment.

## Write boundaries

| Write | Identity and authorization | Input and replay controls |
| --- | --- | --- |
| Register and sign in | Auth.js Credentials; server-side lookup; no user-supplied role | Zod email/password schemas; per-email database throttle; generic sign-in failure |
| Submit exam | Authenticated learner; signed ticket tied to user, exam, version, question IDs; current progression gate | Server checks every option belongs to its question; server computes score; unique submission key; 12 submissions/hour throttle |
| Submit lab | Authenticated learner; lab must be published and lesson eligible | Current lab version and all rubric criteria required; plain-text notes capped at 500 characters; unique learner/lab/version; status fixed to `LEARNER_CONFIRMED` |
| Start or complete lesson | Authenticated learner; current database evidence checked for that user | Zod lesson ID; server-derived eligibility; unique learner/lesson row; repeat completion preserves timestamp |

Reads of exam attempts and lab submissions are scoped to the signed-in learner. Before submission, the exam page selects only question and option IDs and text; correct-answer flags and explanations are fetched on the server for grading and review after submission. Student MDX is never compiled.

The app uses Auth.js JWT sessions and secure cookies in production. Post-login destinations are restricted to local course exam, lab, and lesson routes. Next.js Server Actions handle the form writes; a separate custom CSRF token is not currently used. Confirm framework origin checking and reverse-proxy host configuration before deployment. Response headers now deny framing, disable MIME sniffing, limit referrer disclosure, and disable unused browser permissions.

## Automated checks completed locally

- `npm run db:verify:progression`: two-learner exam/lab/prerequisite isolation and completion-action replay.
- `npm run db:verify:exam-write`: cross-user ticket, invalid option, forged score, and duplicate submission.
- Local secret-pattern scan: only the documented placeholders in `.env.example` matched; `.env.local` was excluded because it is private and ignored by Git.
- Lint, typecheck, tests, and production build: run as listed in the development checklist.

## Remaining release checks

- Complete the two-account browser flow in [PROGRESSION.md](PROGRESSION.md), including exam review URLs and lab submissions.
- Check keyboard navigation, zoom, mobile layout, error messages, and refresh/back behavior locally.
- Run dependency and secret scanning in the intended CI/deployment environment. Review current Next.js, Auth.js, Vercel, and Neon behavior and plan terms before production.
- Add a production Content Security Policy after testing MDX, Auth.js, and Next.js scripts with nonces or an equivalent supported approach.

No packet captures, `.pkt` files, credentials, or real investigative evidence are uploaded by the current MVP.

## Files in this hardening slice

- `next.config.ts`: response headers.
- `tests/exam-write.integration.test.ts` and `package.json`: focused exam write regression command.
- `docs/MVP_SECURITY_REVIEW.md` and `docs/DEVELOPMENT_CHECKLIST.md`: review evidence and remaining acceptance work.
- `app/(learn)/loading.tsx`, `error.tsx`, and `not-found.tsx`: plain-language loading, retry, and missing-page states without private error details.
- `app/(learn)/roadmap/page.tsx` and `dashboard/page.tsx`: useful empty states when no courses are published.
- `README.md`, `docs/DATABASE_CONNECTION.md`, and `scripts/verify-seed.mjs`: current local setup instructions and seed verification that accepts historical extra resources while checking all nine current resource keys.
