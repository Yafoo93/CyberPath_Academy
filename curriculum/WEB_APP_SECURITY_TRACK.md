# Web Application Security & AI-Assisted Development Security

## Purpose and placement
A dedicated beginner-to-advanced specialization for developers and cybersecurity learners who want to build, test, deploy, and audit secure websites and web applications, including AI-generated (“vibe-coded”) applications. Basic HTTP and web concepts may be studied alongside Networking; Modules 2–8 require relevant Networking, Programming for Security, and Security Fundamentals lessons. Advanced work additionally requires secure coding and authorization testing.

## Instructional format
Every lesson: plain-language explanation -> everyday analogy -> precise technical details -> safe worked example -> original guided lab -> independent task -> curated authoritative readings/video links -> short quiz with explanations -> completion gate. Each module ends with a server-graded exam (default 80%) and required lab rubric when relevant. Link to free reputable resources rather than copying paid/proprietary material.

## Eight modules

### 1. Web fundamentals
- Browser-server model, DNS, HTTP methods and status codes, HTTPS/TLS, cookies, sessions, same-origin policy, CORS, frontend/backend, REST APIs.
- Labs: inspect browser DevTools requests; capture a synthetic HTTP exchange; explain headers and cookie flags.
- Output: annotated request/response and threat model of a demo website.

### 2. Secure web development
- Input validation vs output encoding; injection and parameterized queries; XSS; CSRF; session fixation; password hashing; MFA concepts; secure authentication and authorization; server-side checks.
- Labs: compare intentionally vulnerable local demo endpoints to repaired versions; write security regression tests.
- Output: secure implementation and tests.

### 3. Authorized web security testing
- Rules of engagement; OWASP Top 10; OWASP WSTG and ASVS; Burp Suite Community; OWASP ZAP; manual validation; reporting, remediation and retesting.
- Labs: test intentionally vulnerable local or purpose-built training applications only; document impact and fixes.
- Output: scoped security assessment report.

### 4. API and database security
- REST/GraphQL concepts, JWT and OAuth pitfalls, broken object-level authorization (BOLA/IDOR), RBAC, multi-tenant boundaries, rate limiting, PostgreSQL roles, least privilege, logging.
- Labs: two-user API authorization tests; database permission review; safe rate-limit checks.
- Output: negative authorization test suite and remediation report.

### 5. Framework-specific security
- Next.js App Router and Server Actions authorization; Auth.js sessions; Prisma queries; Neon database access; React rendering; Express middleware; Django security comparisons.
- Labs: secure a local Next.js demo; protect every write server-side; test cross-user data isolation.
- Output: secure full-stack demo with automated tests.

### 6. Deployment and DevSecOps
- Vercel environment variables, preview deployments, security headers, TLS, secrets, GitHub Actions, dependency scanning, SBOM, static analysis, CI security gates, monitoring.
- Labs: add Gitleaks, npm audit, CodeQL or equivalent checks to a demo CI pipeline; inspect deployment configuration.
- Output: documented secure deployment checklist and CI checks.

### 7. AI-generated-code security
- Common failure modes in AI-assisted apps: missing server-side auth, leaked API keys, unsafe dependencies, over-permissive DB access, insecure AI integrations, prompt injection and data exposure.
- Labs: use an AI assistant to create a *local synthetic* app, inspect code and dependencies, run authorized tests, patch findings, add regression tests.
- Output: 'Vibe Coding Security Audit' before/after technical report. Do not assume AI-generated code is insecure without evidence.

### 8. Advanced application security
- Threat modeling (STRIDE), business logic flaws, race conditions, SSRF defenses, supply-chain risk, tenancy isolation, advanced code review, professional assessment reporting.
- Labs: model threats for a multi-tenant demo and test permitted business workflows; remediation verification.
- Output: professional AppSec assessment portfolio.

## Required portfolio projects
1. **Vulnerable-to-secure demo:** Local intentionally vulnerable app, scoped findings, fixes, regression tests, written report.
2. **Secure Next.js application:** Next.js + Auth.js + Prisma + Neon with role checks, protected APIs, secure sessions, logging, rate limits, and automated security tests.
3. **Vibe Coding Security Audit:** AI-assisted synthetic demo; audit authentication, authorization, secrets, dependencies, API boundaries, and deployment; fix issues and retest.

## Certification readiness
Map objectives to eWPT, Burp Suite Certified Practitioner, and later OSWE; Security+ can use overlapping fundamentals. Certification recommendations remain optional, require verified performance and up-to-date official objective mapping, and must not imply exam success.

## Curated reference sources to review before publication
- OWASP WSTG: https://owasp.org/www-project-web-security-testing-guide/
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- OWASP API Security: https://owasp.org/www-project-api-security/
- PortSwigger Web Security Academy: https://portswigger.net/web-security
- Next.js docs: https://nextjs.org/docs
- Auth.js docs: https://authjs.dev/
- Prisma docs: https://www.prisma.io/docs
- Vercel docs: https://vercel.com/docs
- GitHub CodeQL docs: https://docs.github.com/en/code-security/code-scanning

These are source candidates, not a claim of live link/version verification. Review current accuracy, access, and licensing during content publication.

## Acceptance criteria
Track appears as a distinct path; prerequisites work; modules have original explanatory content, labs, quizzes and resources; progress and scores are persisted server-side; portfolio tasks have clear rubrics; no live production targets are tested without explicit permission; certification preparation is optional and versioned.
