CREATE TYPE "LabSubmissionStatus" AS ENUM ('LEARNER_CONFIRMED', 'INDEPENDENTLY_VERIFIED');

CREATE TABLE "Lab" (
  "id" TEXT NOT NULL,
  "lessonId" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "version" INTEGER NOT NULL DEFAULT 1,
  "rubric" JSONB NOT NULL,
  "required" BOOLEAN NOT NULL DEFAULT false,
  "published" BOOLEAN NOT NULL DEFAULT false,
  CONSTRAINT "Lab_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Lab_version_check" CHECK ("version" > 0)
);

CREATE TABLE "LabSubmission" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "labId" TEXT NOT NULL,
  "labVersion" INTEGER NOT NULL,
  "checklist" JSONB NOT NULL,
  "notes" VARCHAR(500),
  "status" "LabSubmissionStatus" NOT NULL DEFAULT 'LEARNER_CONFIRMED',
  "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "LabSubmission_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "LabSubmission_labVersion_check" CHECK ("labVersion" > 0)
);

CREATE UNIQUE INDEX "Lab_slug_key" ON "Lab"("slug");
CREATE INDEX "Lab_lessonId_published_idx" ON "Lab"("lessonId", "published");
CREATE UNIQUE INDEX "LabSubmission_userId_labId_labVersion_key" ON "LabSubmission"("userId", "labId", "labVersion");
CREATE INDEX "LabSubmission_userId_submittedAt_idx" ON "LabSubmission"("userId", "submittedAt");
CREATE INDEX "LabSubmission_labId_status_idx" ON "LabSubmission"("labId", "status");

ALTER TABLE "Lab" ADD CONSTRAINT "Lab_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "LabSubmission" ADD CONSTRAINT "LabSubmission_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LabSubmission" ADD CONSTRAINT "LabSubmission_labId_fkey" FOREIGN KEY ("labId") REFERENCES "Lab"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
