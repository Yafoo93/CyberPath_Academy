import type { PrismaClient } from "@prisma/client";

type LearningReader = Pick<PrismaClient, "path" | "lesson" | "lessonProgress">;

export async function getLearnerOverview(db: LearningReader, userId: string) {
  const pathSlug = "cybersecurity-foundations";
  const lessonScope = {
    published: true,
    chapter: {
      module: {
        course: { published: true, path: { slug: pathSlug } },
      },
    },
  } as const;

  const [path, totalLessons, completedLessons] = await Promise.all([
    db.path.findUnique({
      where: { slug: pathSlug },
      include: {
        courses: { where: { published: true }, orderBy: { order: "asc" } },
      },
    }),
    db.lesson.count({ where: lessonScope }),
    db.lessonProgress.count({
      where: {
        userId,
        status: "COMPLETED",
        lesson: lessonScope,
      },
    }),
  ]);

  return { courses: path?.courses ?? [], totalLessons, completedLessons };
}
