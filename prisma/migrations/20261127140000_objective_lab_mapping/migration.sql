CREATE TABLE "ObjectiveLab" (
  "objectiveId" TEXT NOT NULL,
  "labId" TEXT NOT NULL,
  CONSTRAINT "ObjectiveLab_pkey" PRIMARY KEY ("objectiveId", "labId")
);

CREATE INDEX "ObjectiveLab_labId_idx" ON "ObjectiveLab"("labId");

ALTER TABLE "ObjectiveLab" ADD CONSTRAINT "ObjectiveLab_objectiveId_fkey"
  FOREIGN KEY ("objectiveId") REFERENCES "CertificationObjective"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ObjectiveLab" ADD CONSTRAINT "ObjectiveLab_labId_fkey"
  FOREIGN KEY ("labId") REFERENCES "Lab"("id")
  ON DELETE RESTRICT ON UPDATE CASCADE;
