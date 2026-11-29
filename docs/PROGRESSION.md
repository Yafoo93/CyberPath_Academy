# Lesson progression and local acceptance

## Rules

Progress comes from the signed-in learner's PostgreSQL records. The first Fundamental IT Skills lesson is available at the start. A lesson with prerequisites stays locked until those lessons are effectively complete. The next course also requires a passed current-version final exam from the previous course.

The last lesson of each seeded chapter requires its current-version chapter exam. The TCP lesson additionally requires the current-version, learner-confirmed two-LAN lab submission. A learner then explicitly marks that lesson complete. This action checks the database requirements again on the server; a form field never declares completion or supplies a score. Repeated submissions preserve the original completion timestamp. If an exam or lab version changes, the learner must satisfy the current version before that stored completion counts toward later work.

The course final exam opens after every published lesson in that course is effectively complete and every chapter exam is passed. A failed exam, another learner's attempt or lab submission, or a stale version cannot satisfy these rules. The roadmap and course pages show locked, available, in-progress, and completed states. The dashboard points to the first available incomplete lesson.

## Local check

The existing schema already had `LessonProgress`; no migration was needed. The local seed has been rerun to mark the introductory IT and OS lessons as requiring their chapter exams. Keep PostgreSQL running and start `npm run dev`.

1. Sign in with a new learner account. Open `/roadmap`. Fundamental IT Skills should be available; Operating Systems and Networking Foundations lessons should be locked. Open a locked lesson URL directly and confirm its content does not appear.
2. Open the IT lesson and use **Start tracking this lesson**. Confirm the status changes to **In progress**. The completion button should remain absent until you pass its chapter exam with at least 80%.
3. Pass the IT chapter exam. Return to the lesson and mark it complete. Confirm the course final remains available only after the chapter is complete; pass that final. The OS lesson should then become available.
4. Repeat the chapter and final exam steps for OS. In Networking Foundations, complete the first four lessons in order. The TCP lesson should become available only after the earlier networking lessons are complete.
5. Pass the first networking chapter exam. The TCP lesson should still list the required lab. Complete the two-LAN lab in Packet Tracer, submit all observed confirmations, then return to the TCP lesson and mark it complete. Complete Network Scope and VLANs, Private Addressing and NAT, Protocols and Ports, TLS and HTTPS, Network Time Synchronization, Network Storage, then Guided Packet Observation, passing each chapter exam. The networking final exam should then unlock.
6. Sign out and back in. Confirm the dashboard and roadmap still show your progress. With a second learner account, confirm the first learner's exams, lab, and completed lessons do not unlock anything for that account.

The focused database check is `npm run db:verify:progression`. It creates and deletes temporary synthetic learners, verifies exam, lab, course, and account-isolation gates, and calls the completion action to check direct-write rejection and repeat submissions. Do not manually edit real learner progress or reuse real learner records when testing.

Current course content includes four IT chapters, eleven OS chapters, eight networking chapters (twelve lessons), and eleven security chapters. The current finals draw questions from every chapter in their courses. Security Skills unlocks after the current Networking Foundations final and its first lesson also requires completion of Guided Packet Observation. The security chapters require completion of the preceding chapter. The security final is version 11 with eleven questions, one from each chapter. Final question selection follows chapter order.

Cloud Skills now has six chapters: Cloud Services and Shared Responsibility, Cloud Storage and Data Protection, Cloud Identity and Access, Cloud Compute and Serverless, Infrastructure as Code and Deployment Flow, and Cloud Providers, Regions, and Service Choices. The first cloud lesson requires completion of Security Frameworks and Ethics, and the course gate also requires a passed current-version Security Skills final. Each ten-question chapter exam must be passed before its lesson can be completed. The version 6 Cloud Skills final unlocks after all six chapters and draws two questions from each of the first four and one from each of the last two. Earlier final attempts remain in history but do not satisfy a current-version gate.

Programming for Security has six chapters: Python Foundations for Security; Python Files, Functions, and Safe Parsing; Python Dictionaries and JSON; Bash Scripting for Security; PowerShell Scripting for Security; and JavaScript Data and Safe Output. The three Python chapters open after the current Operating Systems final and can be studied alongside Networking. The later three chapters also require the current Cloud Skills final. Each chapter exam requires 80%; each lesson must be completed before the next unlocks. The version 6 course final draws two questions each from the first four chapters and one each from the last two; it opens after all six lessons.
