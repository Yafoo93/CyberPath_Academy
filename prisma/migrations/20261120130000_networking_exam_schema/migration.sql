CREATE TABLE "Question" (
    "id" TEXT NOT NULL,
    "lessonId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "objective" TEXT NOT NULL,
    "prompt" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT "Question_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Question_version_check" CHECK ("version" > 0)
);

CREATE TABLE "AnswerOption" (
    "id" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "isCorrect" BOOLEAN NOT NULL,
    "order" INTEGER NOT NULL,
    CONSTRAINT "AnswerOption_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "AnswerOption_order_check" CHECK ("order" > 0)
);

CREATE TABLE "ExamAttempt" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "lessonId" TEXT NOT NULL,
    "submissionKey" TEXT NOT NULL,
    "examVersion" INTEGER NOT NULL,
    "passThreshold" INTEGER NOT NULL DEFAULT 80,
    "score" INTEGER NOT NULL,
    "passed" BOOLEAN NOT NULL,
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ExamAttempt_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ExamAttempt_score_check" CHECK ("score" BETWEEN 0 AND 100),
    CONSTRAINT "ExamAttempt_threshold_check" CHECK ("passThreshold" BETWEEN 1 AND 100),
    CONSTRAINT "ExamAttempt_version_check" CHECK ("examVersion" > 0)
);

CREATE TABLE "ExamResponse" (
    "id" TEXT NOT NULL,
    "attemptId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "selectedOptionId" TEXT NOT NULL,
    "correct" BOOLEAN NOT NULL,
    CONSTRAINT "ExamResponse_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Question_key_version_key" ON "Question"("key", "version");
CREATE INDEX "Question_lessonId_active_version_idx" ON "Question"("lessonId", "active", "version");
CREATE UNIQUE INDEX "AnswerOption_questionId_order_key" ON "AnswerOption"("questionId", "order");
CREATE UNIQUE INDEX "AnswerOption_one_correct_per_question" ON "AnswerOption"("questionId") WHERE "isCorrect" = true;
CREATE UNIQUE INDEX "ExamAttempt_userId_submissionKey_key" ON "ExamAttempt"("userId", "submissionKey");
CREATE INDEX "ExamAttempt_userId_submittedAt_idx" ON "ExamAttempt"("userId", "submittedAt");
CREATE INDEX "ExamAttempt_lessonId_submittedAt_idx" ON "ExamAttempt"("lessonId", "submittedAt");
CREATE UNIQUE INDEX "ExamResponse_attemptId_questionId_key" ON "ExamResponse"("attemptId", "questionId");
CREATE INDEX "ExamResponse_questionId_idx" ON "ExamResponse"("questionId");
CREATE INDEX "ExamResponse_selectedOptionId_idx" ON "ExamResponse"("selectedOptionId");

ALTER TABLE "Question" ADD CONSTRAINT "Question_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "AnswerOption" ADD CONSTRAINT "AnswerOption_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ExamAttempt" ADD CONSTRAINT "ExamAttempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ExamAttempt" ADD CONSTRAINT "ExamAttempt_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ExamResponse" ADD CONSTRAINT "ExamResponse_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "ExamAttempt"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ExamResponse" ADD CONSTRAINT "ExamResponse_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ExamResponse" ADD CONSTRAINT "ExamResponse_selectedOptionId_fkey" FOREIGN KEY ("selectedOptionId") REFERENCES "AnswerOption"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
