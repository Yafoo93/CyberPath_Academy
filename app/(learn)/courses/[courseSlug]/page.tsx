import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { auth } from "@/auth";
import { canTakeExam } from "@/lib/assessment/exam-access";
import { getProgressionSnapshot } from "@/lib/progression/lesson-state";

type CoursePageProps = { params: Promise<{ courseSlug: string }> };

async function getCourse(courseSlug: string) {
  return prisma.course.findFirst({
    where: {
      slug: courseSlug,
      published: true,
      path: { slug: "cybersecurity-foundations" },
    },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: {
          chapters: {
            orderBy: { order: "asc" },
            include: {
              lessons: {
                where: { published: true },
                orderBy: { order: "asc" },
                include: {
                  prerequisites: { include: { requiredLesson: true } },
                },
              },
            },
          },
        },
      },
    },
  });
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const course = await getCourse((await params).courseSlug);
  return {
    title: course
      ? `${course.title} | CyberPath Academy`
      : "Course not found | CyberPath Academy",
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const course = await getCourse((await params).courseSlug);
  if (!course) notFound();
  const [exams, labs, session] = await Promise.all([
    prisma.exam.findMany({
      where: { courseId: course.id, published: true },
      select: {
        id: true,
        slug: true,
        title: true,
        scope: true,
        courseId: true,
        chapterId: true,
      },
    }),
    prisma.lab.findMany({
      where: {
        published: true,
        lesson: { chapter: { module: { courseId: course.id } } },
      },
      select: { id: true, slug: true, title: true, lessonId: true },
    }),
    auth(),
  ]);
  const finalExam = exams.find((exam) => exam.scope === "COURSE");
  const progression = session?.user?.id
    ? await getProgressionSnapshot(session.user.id)
    : null;
  const finalAvailable =
    finalExam && session?.user?.id
      ? await canTakeExam(finalExam, session.user.id)
      : false;

  return (
    <main id="main-content" className="roadmap-page">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          <li>
            <Link href="/roadmap">Roadmap</Link>
          </li>
          <li aria-current="page">{course.title}</li>
        </ol>
      </nav>
      <p className="eyebrow">Course {course.order}</p>
      <h1>{course.title}</h1>
      <p className="roadmap-intro">{course.description}</p>
      <p>
        <Link href="/tool-setup">Set up your practice tools</Link> before
        starting practical work.
      </p>
      {course.modules.map((module) => (
        <section key={module.id} aria-labelledby={`module-${module.id}`}>
          <h2 id={`module-${module.id}`}>{module.title}</h2>
          {module.chapters.map((chapter) => (
            <section
              key={chapter.id}
              className="course-chapter"
              aria-labelledby={`chapter-${chapter.id}`}
            >
              <h3 id={`chapter-${chapter.id}`}>{chapter.title}</h3>
              <ol>
                {chapter.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <Link
                      href={`/courses/${course.slug}/lessons/${lesson.slug}`}
                    >
                      <strong>{lesson.title}</strong>
                    </Link>
                    {progression && (
                      <span className="prerequisite">
                        {progression.states.get(lesson.id)?.status ===
                        "COMPLETED"
                          ? "Completed"
                          : progression.states.get(lesson.id)?.status ===
                              "IN_PROGRESS"
                            ? "In progress"
                            : progression.states.get(lesson.id)?.status ===
                                "LOCKED"
                              ? "Locked"
                              : "Available"}
                      </span>
                    )}
                    {lesson.prerequisites.length > 0 && (
                      <span className="prerequisite">
                        Builds on{" "}
                        {lesson.prerequisites
                          .map((item) => item.requiredLesson.title)
                          .join(", ")}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
              {labs
                .filter((lab) =>
                  chapter.lessons.some((lesson) => lesson.id === lab.lessonId),
                )
                .map((lab) => (
                  <div key={lab.id} className="course-exam">
                    <h4>Practical lab: {lab.title}</h4>
                    <p>
                      Build the topology locally and submit the outputs you
                      observed.
                    </p>
                    <Link
                      className="primary-link"
                      href={`/courses/${course.slug}/labs/${lab.slug}`}
                    >
                      Open lab
                    </Link>
                  </div>
                ))}
              {exams
                .filter(
                  (exam) =>
                    exam.scope === "CHAPTER" && exam.chapterId === chapter.id,
                )
                .map((exam) => (
                  <div key={exam.id} className="course-exam">
                    <h4>{exam.title}</h4>
                    <p>
                      Check your understanding of this chapter. You need a
                      passing attempt before the final course exam.
                    </p>
                    <Link
                      className="primary-link"
                      href={`/courses/${course.slug}/exams/${exam.slug}`}
                    >
                      Take chapter exam
                    </Link>
                  </div>
                ))}
            </section>
          ))}
        </section>
      ))}
      {finalExam && (
        <section className="course-exam" aria-labelledby="final-exam-heading">
          <h2 id="final-exam-heading">Final course exam</h2>
          <p>
            Complete every lesson, required lab, and chapter exam to unlock this
            course assessment.
          </p>
          {finalAvailable ? (
            <Link
              className="primary-link"
              href={`/courses/${course.slug}/exams/${finalExam.slug}`}
            >
              Take final exam
            </Link>
          ) : session?.user?.id ? (
            <p role="status">
              Locked until you complete the course requirements.
            </p>
          ) : (
            <Link href={`/courses/${course.slug}/exams/${finalExam.slug}`}>
              Sign in to check your exam access
            </Link>
          )}
        </section>
      )}
    </main>
  );
}
