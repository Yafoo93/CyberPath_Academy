CREATE TYPE "CertificationMappingSource" AS ENUM ('INTERNAL_PREVIEW', 'OFFICIAL_VERIFIED');
CREATE TYPE "CertificationEnrollmentState" AS ENUM ('ACCEPTED', 'SNOOZED', 'DECLINED');

CREATE TABLE "Certification" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "provider" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "objectiveVersion" INTEGER NOT NULL DEFAULT 1,
  "mappingSource" "CertificationMappingSource" NOT NULL DEFAULT 'INTERNAL_PREVIEW',
  "officialExamVersion" TEXT,
  "officialUrl" TEXT,
  "active" BOOLEAN NOT NULL DEFAULT false,
  CONSTRAINT "Certification_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Certification_objectiveVersion_check" CHECK ("objectiveVersion" > 0)
);

CREATE TABLE "CertificationObjective" (
  "id" TEXT NOT NULL,
  "certificationId" TEXT NOT NULL,
  "version" INTEGER NOT NULL,
  "key" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "weight" INTEGER NOT NULL DEFAULT 1,
  CONSTRAINT "CertificationObjective_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "CertificationObjective_version_check" CHECK ("version" > 0),
  CONSTRAINT "CertificationObjective_weight_check" CHECK ("weight" > 0)
);

CREATE TABLE "ObjectiveLesson" (
  "objectiveId" TEXT NOT NULL,
  "lessonId" TEXT NOT NULL,
  CONSTRAINT "ObjectiveLesson_pkey" PRIMARY KEY ("objectiveId", "lessonId")
);

CREATE TABLE "CertificationReadiness" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "certificationId" TEXT NOT NULL,
  "calculationVersion" INTEGER NOT NULL,
  "objectiveVersion" INTEGER NOT NULL,
  "readyToPrepare" BOOLEAN NOT NULL,
  "readyToBook" BOOLEAN NOT NULL DEFAULT false,
  "evidence" JSONB NOT NULL,
  "evaluatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "CertificationReadiness_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "CertificationReadiness_calculationVersion_check" CHECK ("calculationVersion" > 0),
  CONSTRAINT "CertificationReadiness_objectiveVersion_check" CHECK ("objectiveVersion" > 0)
);

CREATE TABLE "CertificationEnrollment" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "certificationId" TEXT NOT NULL,
  "state" "CertificationEnrollmentState" NOT NULL,
  "snoozedUntil" TIMESTAMP(3),
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "CertificationEnrollment_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Certification_slug_key" ON "Certification"("slug");
CREATE UNIQUE INDEX "CertificationObjective_certificationId_version_key_key" ON "CertificationObjective"("certificationId", "version", "key");
CREATE INDEX "CertificationObjective_certificationId_version_idx" ON "CertificationObjective"("certificationId", "version");
CREATE INDEX "ObjectiveLesson_lessonId_idx" ON "ObjectiveLesson"("lessonId");
CREATE UNIQUE INDEX "CertificationReadiness_userId_certificationId_key" ON "CertificationReadiness"("userId", "certificationId");
CREATE INDEX "CertificationReadiness_certificationId_readyToPrepare_idx" ON "CertificationReadiness"("certificationId", "readyToPrepare");
CREATE UNIQUE INDEX "CertificationEnrollment_userId_certificationId_key" ON "CertificationEnrollment"("userId", "certificationId");
CREATE INDEX "CertificationEnrollment_certificationId_state_idx" ON "CertificationEnrollment"("certificationId", "state");

ALTER TABLE "CertificationObjective" ADD CONSTRAINT "CertificationObjective_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ObjectiveLesson" ADD CONSTRAINT "ObjectiveLesson_objectiveId_fkey" FOREIGN KEY ("objectiveId") REFERENCES "CertificationObjective"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ObjectiveLesson" ADD CONSTRAINT "ObjectiveLesson_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CertificationReadiness" ADD CONSTRAINT "CertificationReadiness_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CertificationReadiness" ADD CONSTRAINT "CertificationReadiness_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "CertificationEnrollment" ADD CONSTRAINT "CertificationEnrollment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CertificationEnrollment" ADD CONSTRAINT "CertificationEnrollment_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
