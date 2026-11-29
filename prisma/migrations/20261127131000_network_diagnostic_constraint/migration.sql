ALTER TABLE "Exam" DROP CONSTRAINT "Exam_scope_check";
ALTER TABLE "Exam" ADD CONSTRAINT "Exam_scope_check" CHECK (
  ("scope" = 'CHAPTER' AND "chapterId" IS NOT NULL)
  OR ("scope" IN ('COURSE', 'DIAGNOSTIC') AND "chapterId" IS NULL)
);
