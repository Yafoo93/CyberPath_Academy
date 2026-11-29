ALTER TABLE "ExamResponse" ADD COLUMN "position" INTEGER NOT NULL;
ALTER TABLE "ExamResponse" ADD CONSTRAINT "ExamResponse_position_check" CHECK ("position" > 0);
CREATE UNIQUE INDEX "ExamResponse_attemptId_position_key" ON "ExamResponse"("attemptId", "position");
