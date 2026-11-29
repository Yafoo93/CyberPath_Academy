# Data model specification

Use Prisma migrations. `prisma/schema.prisma` contains the core learning, Auth.js adapter, assessment, lab, and initial certification-preview models. The short diagnostic reuses the exam models; full mock-exam records remain deferred.

- `User`: id, email unique, name, role, createdAt.
- Auth.js adapter tables as required by chosen adapter/provider.
- `AuthThrottle`: HMAC-derived key, attempts, resetAt; supports atomic per-email attempt limits without storing raw email addresses in the throttle table.
- `Path`: id, slug unique, title, level, order.
- `Course`: id, pathId, slug, title, description, order, published.
- `Module`: id, courseId, slug, title, order.
- `Chapter`: id, moduleId, slug, title, order.
- `Lesson`: id, chapterId, slug, title, mdxPath, order, published, requiresExam, requiresLab.
- `Prerequisite`: id, targetLessonId, requiredLessonId; validate acyclic graph.
- `Resource`: id, lessonId, title, url, kind, lastReviewedAt.

Resource metadata currently uses `kind` values `SUPPORTING_READING`, `BONUS_READING`, and `BONUS_VIDEO` for reviewed links, with `lastReviewedAt` as a publication gate. Existing unreviewed candidate records remain hidden. Before publishing required external assignments, add a server-recorded check for understanding; a link click or video view is not authoritative completion evidence. Add dedicated creator/timestamp metadata if video curation expands beyond the current title and URL fields.
- `Question`: id, lessonId, key, version, objective, prompt, explanation, active. New wording requires a new version, preserving prior attempts.
- `AnswerOption`: id, questionId, text, isCorrect, order. The database permits at most one correct option per question; seed validation requires one. Never expose `isCorrect` before grading.
- `ExamAttempt`: id, userId, lessonId, submissionKey, examVersion, passThreshold, score, passed, submittedAt. The user-scoped submission key supports idempotent writes.
- `Exam`: scope `CHAPTER`, `COURSE`, or `DIAGNOSTIC`. The diagnostic uses the same server-scored attempt records; its 80% reference flag is not used for course progression or certification booking readiness.
  The Fundamental IT Skills final is now version 4 after adding a fourth chapter. Earlier final attempts remain visible but do not satisfy the current progression gate. Its ten questions draw from all four chapters' version 4 banks.
  The Operating Systems final is now version 11 after adding Basic Linux Hardening. Earlier OS final attempts remain visible but do not satisfy the current gate. Its eleven questions draw one from each of eleven current chapters.
  The Networking Foundations final is version 8 after adding Guided Packet Observation. Its ten questions draw two each from the first two chapters and one each from the remaining six. Earlier networking final attempts remain visible but do not satisfy the current gate.
  The Security Skills and Knowledge final is version 11 after adding Security Frameworks and Ethics. Its eleven questions draw one from each chapter. Earlier attempts remain in history but do not satisfy a current-version gate.
  Cloud Skills has six chapters and six lessons. Each chapter has ten original questions. Its version 6 course final draws two questions from each of the first four chapters and one from each of the last two. The first cloud lesson has a prerequisite edge from Security Frameworks and Ethics; the progression gate additionally checks the current Security Skills final. Each later cloud lesson requires completion of the previous one.
  Programming for Security has three Python chapters, one Bash chapter, one PowerShell chapter, and one JavaScript chapter, each with one lesson and ten original questions. Its version 6 course final draws two questions each from the first four chapters and one each from the last two. The first Python lesson requires completion of Files, Terminals, and Permissions and the current Operating Systems final, so Python can run alongside Networking. The Bash, PowerShell, and JavaScript chapters require the current Cloud Skills final as well as their preceding lesson. The Programming final remains gated on all six chapters.
- `ExamResponse`: id, attemptId, questionId, selectedOptionId, position, correct. Position preserves the selected question order for review. Keep submitted records immutable in the grading service.
- `Lab`: id, lessonId, slug, title, version, rubric JSON, required, published. The rubric contains stable criterion IDs and learner-facing labels; keep a published version immutable.
- `LabSubmission`: id, userId, labId, labVersion, checklist JSON, optional plain-text notes (500 characters), status, submittedAt. Unique per learner, lab, and version. The learner form can only create `LEARNER_CONFIRMED` submissions. `INDEPENDENTLY_VERIFIED` is reserved for a future trusted review or validator flow.
- `LessonProgress`: unique(userId,lessonId), status, completedAt. A completion row is effective only while the current prerequisite, chapter exam, lab, and prior-course final requirements still hold. The server recomputes this from current-version evidence before showing unlocks or accepting writes.
- `Certification`: id, slug, provider, name, objectiveVersion, mappingSource (`INTERNAL_PREVIEW` or `OFFICIAL_VERIFIED`), optional officialExamVersion and officialUrl, active. The initial Network+ candidate has internal mappings only and no official version or URL.
- `CertificationObjective`: id, certificationId, version, key, title, weight. The five initial objectives are internal CyberPath skill categories, not CompTIA objective codes.
- `ObjectiveLesson`: unique(objectiveId,lessonId); connects a versioned skill category to taught lessons.
- `ObjectiveLab`: unique(objectiveId,labId); connects relevant practical labs to versioned internal skills. The two-LAN lab maps to IPv4 and network devices only; it does not claim to assess DNS or TCP.
- `CertificationReadiness`: unique(userId,certificationId), calculationVersion, objectiveVersion, readyToPrepare, readyToBook, evidence JSON, evaluatedAt. The initial preview stores no fabricated numeric readiness score; readyToBook remains false.
- `CertificationEnrollment`: unique(userId,certificationId), state (`ACCEPTED`, `SNOOZED`, `DECLINED`), snoozedUntil, updatedAt.
- `CertificationMockAttempt`: deferred until original full mock assessments exist. The short internal diagnostic uses `ExamAttempt` instead.

Indexes: all foreign keys, slug uniqueness in parent scope, userId+submittedAt on attempts, userId+status on progress. Keep questions and correct options server-only.

Prerequisite creation must call `assertValidPrerequisite` against the current graph. The initial migration contains a PostgreSQL self-reference check and a serialized cycle-rejection trigger. Both self-links and longer cycles were rejected in the local development database. No prerequisite write endpoint exists yet.

## Web security specialization extensions
Use existing `Path`, `Course`, `Module`, `Lesson`, `Lab`, `Question`, `Prerequisite`, `Resource`, `ObjectiveLesson`, and `Certification` records rather than building a separate progress engine. Add optional `Project` (id, slug, title, rubricJson), `ProjectSubmission` (userId, projectId, repositoryUrl nullable, reportMarkdown nullable, status, reviewedAt), and `SecurityFinding` (projectSubmissionId, category, severity, evidenceSummary, remediationSummary, verificationStatus) when milestone requires them. Never persist secrets, real production credentials, or live investigative evidence. Submission links are untrusted; no automated remote execution.
