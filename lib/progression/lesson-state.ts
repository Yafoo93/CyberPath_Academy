import "server-only";
import { prisma } from "@/lib/db/client";
import { requiredFinalCourseSlug } from "@/lib/progression/course-gates";

export type LessonState = {
  eligible: boolean;
  canComplete: boolean;
  completed: boolean;
  status: "LOCKED" | "AVAILABLE" | "IN_PROGRESS" | "COMPLETED";
  accessMissing: string[];
  completionMissing: string[];
};

const pathSlug = "cybersecurity-foundations";

export async function getProgressionSnapshot(userId: string) {
  const [courses, lessons, exams] = await Promise.all([
    prisma.course.findMany({
      where: { published: true, path: { slug: pathSlug } },
      orderBy: { order: "asc" },
      select: { id: true, slug: true, title: true },
    }),
    prisma.lesson.findMany({
      where: {
        published: true,
        chapter: {
          module: { course: { published: true, path: { slug: pathSlug } } },
        },
      },
      include: {
        chapter: {
          include: {
            module: {
              select: {
                order: true,
                slug: true,
                course: { select: { slug: true, order: true } },
              },
            },
          },
        },
        prerequisites: {
          include: { requiredLesson: { select: { title: true } } },
        },
        progress: {
          where: { userId },
          select: { status: true, completedAt: true },
        },
        labs: {
          where: { required: true, published: true },
          select: {
            id: true,
            title: true,
            version: true,
            submissions: {
              where: { userId },
              select: { labVersion: true, status: true },
            },
          },
        },
      },
    }),
    prisma.exam.findMany({
      where: {
        published: true,
        scope: { in: ["CHAPTER", "COURSE"] },
        course: { published: true, path: { slug: pathSlug } },
      },
      select: {
        id: true,
        courseId: true,
        chapterId: true,
        scope: true,
        version: true,
        attempts: {
          where: { userId, passed: true },
          select: { examVersion: true },
        },
      },
    }),
  ]);

  const courseBySlug = new Map(courses.map((course) => [course.slug, course]));
  const examPassed = (exam: (typeof exams)[number]) =>
    exam.attempts.some((attempt) => attempt.examVersion === exam.version);
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const states = new Map<string, LessonState>();
  const visiting = new Set<string>();

  function stateFor(lessonId: string): LessonState {
    const cached = states.get(lessonId);
    if (cached) return cached;
    if (visiting.has(lessonId))
      throw new Error("Prerequisite cycle in published curriculum.");
    const lesson = byId.get(lessonId);
    if (!lesson) throw new Error("Published prerequisite is missing.");
    visiting.add(lessonId);
    const accessMissing: string[] = [];
    for (const prerequisite of lesson.prerequisites) {
      if (
        !byId.has(prerequisite.requiredLessonId) ||
        !stateFor(prerequisite.requiredLessonId).completed
      ) {
        accessMissing.push(
          `Complete ${prerequisite.requiredLesson.title} first.`,
        );
      }
    }
    const requiredSlug = requiredFinalCourseSlug(
      lesson.chapter.module.course.slug,
      lesson.chapter.module.slug,
    );
    if (requiredSlug) {
      const requiredCourse = courseBySlug.get(requiredSlug);
      if (!requiredCourse) {
        accessMissing.push(`Required course ${requiredSlug} is unavailable.`);
      } else {
        const final = exams.find(
          (exam) =>
            exam.courseId === requiredCourse.id && exam.scope === "COURSE",
        );
        if (!final || !examPassed(final))
          accessMissing.push(
            `Pass the ${requiredCourse.title} final exam first.`,
          );
      }
    }

    const completionMissing: string[] = [];
    if (lesson.requiresExam) {
      const chapterExam = exams.find(
        (exam) =>
          exam.chapterId === lesson.chapterId && exam.scope === "CHAPTER",
      );
      if (!chapterExam || !examPassed(chapterExam))
        completionMissing.push("Pass this chapter exam.");
    }
    if (lesson.requiresLab) {
      if (lesson.labs.length === 0)
        completionMissing.push(
          "Complete the required lab when it is available.",
        );
      for (const lab of lesson.labs) {
        if (
          !lab.submissions.some(
            (submission) =>
              submission.labVersion === lab.version &&
              (submission.status === "LEARNER_CONFIRMED" ||
                submission.status === "INDEPENDENTLY_VERIFIED"),
          )
        ) {
          completionMissing.push(`Submit the required lab: ${lab.title}.`);
        }
      }
    }
    const eligible = accessMissing.length === 0;
    const canComplete = eligible && completionMissing.length === 0;
    const completed = canComplete && lesson.progress[0]?.status === "COMPLETED";
    const state: LessonState = {
      eligible,
      canComplete,
      completed,
      status: !eligible
        ? "LOCKED"
        : completed
          ? "COMPLETED"
          : lesson.progress[0]
            ? "IN_PROGRESS"
            : "AVAILABLE",
      accessMissing,
      completionMissing,
    };
    states.set(lessonId, state);
    visiting.delete(lessonId);
    return state;
  }

  for (const lesson of lessons) stateFor(lesson.id);
  const orderedLessons = lessons
    .toSorted(
      (a, b) =>
        a.chapter.module.course.order - b.chapter.module.course.order ||
        a.chapter.module.order - b.chapter.module.order ||
        a.chapter.order - b.chapter.order ||
        a.order - b.order,
    )
    .map((lesson) => ({
      id: lesson.id,
      slug: lesson.slug,
      title: lesson.title,
      courseSlug: lesson.chapter.module.course.slug,
    }));
  return { states, orderedLessons };
}
