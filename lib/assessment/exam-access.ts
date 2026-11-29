import "server-only";
import { prisma } from "@/lib/db/client";
import { getProgressionSnapshot } from "@/lib/progression/lesson-state";

export async function getPublishedExam(courseSlug: string, examSlug: string) {
  return prisma.exam.findFirst({
    where: {
      slug: examSlug,
      published: true,
      course: { slug: courseSlug, published: true },
    },
    include: {
      course: { select: { slug: true, title: true } },
      chapter: { select: { title: true } },
    },
  });
}

export async function canTakeExam(
  exam: {
    id: string;
    courseId: string;
    chapterId?: string | null;
    scope: "CHAPTER" | "COURSE" | "DIAGNOSTIC";
  },
  userId: string,
) {
  if (exam.scope === "DIAGNOSTIC") return true;
  const snapshot = await getProgressionSnapshot(userId);
  if (exam.scope === "CHAPTER") {
    if (!exam.chapterId) return false;
    const lessons = await prisma.lesson.findMany({
      where: { chapterId: exam.chapterId, published: true },
      orderBy: { order: "asc" },
      select: { id: true },
    });
    return (
      lessons.length > 0 &&
      lessons.every((lesson, index) => {
        const state = snapshot.states.get(lesson.id);
        return (
          state?.eligible && (index === lessons.length - 1 || state.completed)
        );
      })
    );
  }
  const chapters = await prisma.chapter.findMany({
    where: { module: { courseId: exam.courseId } },
    select: { id: true },
  });
  const chapterExams = await prisma.exam.findMany({
    where: { courseId: exam.courseId, scope: "CHAPTER", published: true },
    select: { id: true, chapterId: true, version: true },
  });
  if (
    chapters.length === 0 ||
    chapters.some(
      (chapter) => !chapterExams.some((item) => item.chapterId === chapter.id),
    )
  )
    return false;
  const passed = await prisma.examAttempt.findMany({
    where: {
      userId,
      passed: true,
      examId: { in: chapterExams.map((item) => item.id) },
    },
    select: { examId: true, examVersion: true },
  });
  const courseLessons = await prisma.lesson.findMany({
    where: {
      published: true,
      chapter: { module: { courseId: exam.courseId } },
    },
    select: { id: true },
  });
  return (
    courseLessons.length > 0 &&
    courseLessons.every(
      (lesson) => snapshot.states.get(lesson.id)?.completed,
    ) &&
    chapterExams.every((item) =>
      passed.some(
        (attempt) =>
          attempt.examId === item.id && attempt.examVersion === item.version,
      ),
    )
  );
}
