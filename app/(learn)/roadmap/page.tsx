import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db/client";
import { auth } from "@/auth";
import { getProgressionSnapshot } from "@/lib/progression/lesson-state";

export const metadata: Metadata = { title: "Roadmap | CyberPath Academy" };

export default async function RoadmapPage() {
  const session = await auth();
  const progression = session?.user?.id
    ? await getProgressionSnapshot(session.user.id)
    : null;
  const paths = await prisma.path.findMany({
    orderBy: { order: "asc" },
    include: {
      courses: {
        where: { published: true },
        orderBy: { order: "asc" },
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
      },
    },
  });
  const availablePaths = paths.filter((path) => path.courses.length > 0);

  return (
    <main id="main-content" className="roadmap-page">
      <p className="eyebrow">Your learning path</p>
      <h1>Start with the foundations</h1>
      <p className="roadmap-intro">
        Begin with Fundamental IT Skills and Operating Systems. You can study
        the Python chapters alongside Networking; later Programming chapters
        open after Cloud Skills.
      </p>
      {availablePaths.length === 0 && (
        <p role="status">
          No courses are published yet. Check back when the first learning path
          is ready.
        </p>
      )}
      {availablePaths.map((path) => (
        <section key={path.id} aria-labelledby={`path-${path.id}`}>
          <h2 id={`path-${path.id}`}>{path.title}</h2>
          <ol className="roadmap-courses">
            {path.courses.map((course) => (
              <li className="roadmap-course" key={course.id}>
                <div className="course-heading">
                  <span className="course-number">
                    {String(course.order).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>
                      <Link href={`/courses/${course.slug}`}>
                        {course.title}
                      </Link>
                    </h3>
                    <p>{course.description}</p>
                  </div>
                </div>
                {course.modules.map((module) => (
                  <section
                    key={module.id}
                    className="roadmap-module"
                    aria-labelledby={`module-${module.id}`}
                  >
                    <h4 id={`module-${module.id}`}>{module.title}</h4>
                    {module.chapters.map((chapter) => (
                      <div key={chapter.id} className="roadmap-chapter">
                        <h5>{chapter.title}</h5>
                        <ol>
                          {chapter.lessons.map((lesson) => (
                            <li key={lesson.id}>
                              <Link
                                href={`/courses/${course.slug}/lessons/${lesson.slug}`}
                              >
                                {lesson.title}
                              </Link>
                              {progression && (
                                <span className="prerequisite">
                                  {progression.states.get(lesson.id)?.status ===
                                  "COMPLETED"
                                    ? "Completed"
                                    : progression.states.get(lesson.id)
                                          ?.status === "IN_PROGRESS"
                                      ? "In progress"
                                      : progression.states.get(lesson.id)
                                            ?.status === "LOCKED"
                                        ? "Locked"
                                        : "Available"}
                                </span>
                              )}
                              {progression?.states.get(lesson.id)?.status === "LOCKED" &&
                                progression.states.get(lesson.id)?.accessMissing.map((reason) => (
                                  <span className="prerequisite" key={reason}>{reason}</span>
                                ))}
                              {lesson.prerequisites.length > 0 && (
                                <span className="prerequisite">
                                  After{" "}
                                  {lesson.prerequisites
                                    .map((item) => item.requiredLesson.title)
                                    .join(", ")}
                                </span>
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </section>
                ))}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </main>
  );
}
