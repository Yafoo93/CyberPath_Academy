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
| Initial Network+ preview | Show only an independent CyberPath networking-skill preview until the current official exam version, objectives, policies, and links are verified. “Ready to prepare” is separate from “ready to book”; booking readiness remains unavailable. |
| Web Application Security | A dedicated later pathway. Introductory HTTP concepts may be taught earlier. |
| Roadmap reference | The roadmap.sh screenshots guide curriculum coverage and sequence, not the application's visual design. |
| Teaching simplicity | Explain concepts plainly first. When accurate resources overlap, choose the one that explains the topic most simply for the learner's current stage; offer dense references as optional deeper reading. |
| Video resources | Link particular reviewed YouTube videos when visual teaching helps. Keep the original CyberPath explanation and prefer an accessible reading alternative. |
| Linux depth | Treat Linux as a substantial Operating Systems sequence with practical command-line, administration, troubleshooting, and security skills before later Linux-dependent pathways. |
| Resource levels | After the main explanation, distinguish supporting resources, optional bonus reading, and required reading/watch assignments. Required assignments have a clear outcome and an original check for understanding; bonus resources never block progress. |
| Engaging lessons | Use helpful pictures, diagrams, demonstrations, and short activities where they improve understanding. Keep visuals accessible and content original or properly licensed. |

## Open implementation decisions

The confirmed technical direction is Next.js App Router with strict TypeScript, Tailwind CSS, Prisma and Neon PostgreSQL, Auth.js with a supported provider, and trusted versioned MDX. Reads use Server Components where practical; validated writes use Server Actions or Route Handlers. The platform has no Django, Render, or persistent Node backend. Secrets, credentials, private evidence, and real sensitive student data must not be committed.

- [ ] Define how learners recover access after password loss. Auth.js Credentials is the chosen MVP provider; do not create secrets in the repository.
- [ ] Decide the exact breadth and assessment requirements of the introductory IT and Operating Systems lessons before seeding the first learner path.
- [ ] Specify each Packet Tracer checklist observation and the server rule for accepting all required confirmations.
- [ ] Decide whether administrator review of learner-confirmed labs is needed after the MVP.
- [ ] Define initial account abuse controls and operational limits for public registration.
- [ ] Verify current hosting plan terms and capacity before inviting learners to a production deployment.
- [ ] Verify current certification versions, official objectives, resource links, and provider policies before publishing an official objective map, diagnostic, booking guidance, or readiness-to-book claim. The current dashboard preview uses only internal CyberPath skills.
- [ ] Choose and review specific lesson-level YouTube videos and readable alternatives before publishing them.
- [ ] Verify the selected subnet-mask video's full content and caption quality before treating it as a reviewed production resource; its URL and chapter outline are currently checked.
- [x] Move reviewed lesson links from introductory MDX into categorized `Resource` records with review dates. The unreviewed video remains hidden.
- [ ] Decide which adjacent topics merit a required resource assignment and its check for understanding as each course is authored.

## Working assumptions to validate during implementation

- [ ] Repository-authored MDX is the initial content authoring workflow; a CMS is deferred.
- [ ] The first deployed course content can be maintained by repository edits and idempotent seeds.
- [ ] Lab submissions contain checklists and small text notes, without `.pkt` uploads in the MVP.
