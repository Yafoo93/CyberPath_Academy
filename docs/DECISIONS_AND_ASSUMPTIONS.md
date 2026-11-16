# Decisions and open assumptions

Update this record when a product decision is confirmed or an assumption is resolved. The [development checklist](DEVELOPMENT_CHECKLIST.md) tracks implementation separately; a confirmed decision does not mean the feature is built.

## Confirmed product decisions

| Decision | Current direction |
| --- | --- |
| Audience | Learners can register separate accounts and take courses with their own progress, labs, and assessments. |
| Brand | White and violet are the primary colors. Supporting colors must remain accessible. |
| Learning order | Fundamental IT Skills, then Operating Systems, then Networking Foundations. Introductory content precedes the first complete networking chapter. |
| Exams | The default passing score is 80%; a course may explicitly override it. |
| MVP labs | Required labs use a rubric and checklist. Packet Tracer outputs are confirmed by the learner; submitting every required confirmation satisfies the lab gate automatically. The record is labeled learner-confirmed because `.pkt` contents are not independently checked. |
| Certification preparation | Optional and never a prerequisite for the main curriculum. |
| Web Application Security | A dedicated later pathway. Introductory HTTP concepts may be taught earlier. |
| Roadmap reference | The roadmap.sh screenshots guide curriculum coverage and sequence, not the application's visual design. |

## Open implementation decisions

The confirmed technical direction is Next.js App Router with strict TypeScript, Tailwind CSS, Prisma and Neon PostgreSQL, Auth.js with a supported provider, and trusted versioned MDX. Reads use Server Components where practical; validated writes use Server Actions or Route Handlers. The platform has no Django, Render, or persistent Node backend. Secrets, credentials, private evidence, and real sensitive student data must not be committed.

- [ ] Choose the supported Auth.js provider and define how learners recover access. Do not create provider secrets in the repository.
- [ ] Decide the exact breadth and assessment requirements of the introductory IT and Operating Systems lessons before seeding the first learner path.
- [ ] Specify each Packet Tracer checklist observation and the server rule for accepting all required confirmations.
- [ ] Decide whether administrator review of learner-confirmed labs is needed after the MVP.
- [ ] Define initial account abuse controls and operational limits for public registration.
- [ ] Verify current hosting plan terms and capacity before inviting learners to a production deployment.
- [ ] Verify certification versions, objectives, resource links, and provider policies before publishing preparation content.

## Working assumptions to validate during implementation

- [ ] Repository-authored MDX is the initial content authoring workflow; a CMS is deferred.
- [ ] The first deployed course content can be maintained by repository edits and idempotent seeds.
- [ ] Lab submissions contain checklists and small text notes, without `.pkt` uploads in the MVP.
