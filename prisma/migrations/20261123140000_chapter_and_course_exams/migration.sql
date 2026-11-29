CREATE TYPE "ExamScope" AS ENUM ('CHAPTER', 'COURSE');

CREATE TABLE "Exam" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "scope" "ExamScope" NOT NULL,
    "courseId" TEXT NOT NULL,
    "chapterId" TEXT,
    "version" INTEGER NOT NULL DEFAULT 1,
    "questionCount" INTEGER NOT NULL DEFAULT 10,
    "passThreshold" INTEGER NOT NULL DEFAULT 80,
    "published" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "Exam_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Exam_scope_check" CHECK (("scope" = 'CHAPTER' AND "chapterId" IS NOT NULL) OR ("scope" = 'COURSE' AND "chapterId" IS NULL)),
    CONSTRAINT "Exam_questionCount_check" CHECK ("questionCount" > 0),
    CONSTRAINT "Exam_passThreshold_check" CHECK ("passThreshold" BETWEEN 1 AND 100)
);

CREATE TABLE "ExamQuestion" (
    "examId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    CONSTRAINT "ExamQuestion_pkey" PRIMARY KEY ("examId", "questionId")
);

ALTER TABLE "ExamAttempt" ADD COLUMN "examId" TEXT;

CREATE UNIQUE INDEX "Exam_slug_key" ON "Exam"("slug");
CREATE INDEX "Exam_courseId_scope_published_idx" ON "Exam"("courseId", "scope", "published");
CREATE INDEX "Exam_chapterId_idx" ON "Exam"("chapterId");
CREATE INDEX "ExamQuestion_questionId_idx" ON "ExamQuestion"("questionId");
CREATE INDEX "ExamAttempt_examId_userId_submittedAt_idx" ON "ExamAttempt"("examId", "userId", "submittedAt");

ALTER TABLE "Exam" ADD CONSTRAINT "Exam_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Exam" ADD CONSTRAINT "Exam_chapterId_fkey" FOREIGN KEY ("chapterId") REFERENCES "Chapter"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ExamQuestion" ADD CONSTRAINT "ExamQuestion_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ExamQuestion" ADD CONSTRAINT "ExamQuestion_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ExamAttempt" ADD CONSTRAINT "ExamAttempt_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
