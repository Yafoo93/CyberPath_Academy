# Data model specification

Use Prisma migrations. The following are conceptual models, not a claim that schema code exists.

- `User`: id, email unique, name, role, createdAt.
- Auth.js adapter tables as required by chosen adapter/provider.
- `Path`: id, slug unique, title, level, order.
- `Course`: id, pathId, slug, title, description, order, published.
- `Module`: id, courseId, slug, title, order.
- `Chapter`: id, moduleId, slug, title, order.
- `Lesson`: id, chapterId, slug, title, mdxPath, order, published, requiresExam, requiresLab.
- `Prerequisite`: id, targetLessonId, requiredLessonId; validate acyclic graph.
- `Resource`: id, lessonId, title, url, kind, lastReviewedAt.
- `Question`: id, lessonId, prompt, type, explanation, objectiveId nullable, active.
- `AnswerOption`: id, questionId, text, isCorrect, order. Never expose isCorrect before grading.
- `ExamAttempt`: id, userId, lessonId, score, passed, submittedAt, examVersion.
- `ExamResponse`: id, attemptId, questionId, selectedOptionId, correct.
- `Lab`: id, lessonId, title, rubricJson, required.
- `LabSubmission`: id, userId, labId, checklistJson, notes, status, reviewedAt; record a completed required checklist as learner-confirmed and distinguish it from independent verification.
- `LessonProgress`: unique(userId,lessonId), status, completedAt; server-computed eligibility.
- `Certification`: id, slug, provider, name, currentVersion, officialUrl.
- `CertificationObjective`: id, certificationId, code, title, weight, version.
- `ObjectiveLesson`: unique(objectiveId,lessonId), coverageWeight.
- `CertificationReadiness`: id, userId, certificationId, score, eligibility, evaluatedAt, calculationVersion.
- `CertificationEnrollment`: unique(userId,certificationId), state (offered/enrolled/snoozed/declined/completed), dates.
- `CertificationMockAttempt`: id, userId, certificationId, score, domainBreakdownJson, submittedAt.

Indexes: all foreign keys, slug uniqueness in parent scope, userId+submittedAt on attempts, userId+status on progress. Keep questions and correct options server-only.

## Web security specialization extensions
Use existing `Path`, `Course`, `Module`, `Lesson`, `Lab`, `Question`, `Prerequisite`, `Resource`, `ObjectiveLesson`, and `Certification` records rather than building a separate progress engine. Add optional `Project` (id, slug, title, rubricJson), `ProjectSubmission` (userId, projectId, repositoryUrl nullable, reportMarkdown nullable, status, reviewedAt), and `SecurityFinding` (projectSubmissionId, category, severity, evidenceSummary, remediationSummary, verificationStatus) when milestone requires them. Never persist secrets, real production credentials, or live investigative evidence. Submission links are untrusted; no automated remote execution.
