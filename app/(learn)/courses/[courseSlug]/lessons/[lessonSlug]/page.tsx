import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { readTrustedLesson } from "@/lib/lessons/mdx";
import { SubnetDiagram } from "@/components/learning/subnet-diagram";
import { requireLearner } from "@/lib/auth/session";
import { getProgressionSnapshot } from "@/lib/progression/lesson-state";
import { completeLesson, startLesson } from "./actions";

type LessonPageProps = {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
  searchParams: Promise<{ error?: string }>;
};

async function getLesson(courseSlug: string, lessonSlug: string) {
  return prisma.lesson.findFirst({
    where: {
      slug: lessonSlug,
      published: true,
      chapter: {
        module: {
          course: {
            slug: courseSlug,
            published: true,
            path: { slug: "cybersecurity-foundations" },
          },
        },
      },
    },
    include: {
      chapter: { include: { module: { include: { course: true } } } },
      prerequisites: { include: { requiredLesson: true } },
      resources: { where: { lastReviewedAt: { not: null } } },
    },
  });
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const lesson = await getLesson(courseSlug, lessonSlug);
  return {
    title: lesson
      ? `${lesson.title} | CyberPath Academy`
      : "Lesson not found | CyberPath Academy",
  };
}

export default async function LessonPage({
  params,
  searchParams,
}: LessonPageProps) {
  const { courseSlug, lessonSlug } = await params;
  const lesson = await getLesson(courseSlug, lessonSlug);
  if (!lesson) notFound();
  const user = await requireLearner(
    `/courses/${courseSlug}/lessons/${lessonSlug}`,
  );
  const snapshot = await getProgressionSnapshot(user.id);
  const state = snapshot.states.get(lesson.id);
  if (!state) notFound();
  const course = lesson.chapter.module.course;
  const { error } = await searchParams;
  if (!state.eligible)
    return (
      <main id="main-content" className="lesson-page">
        <nav aria-label="Breadcrumb" className="breadcrumbs">
          <ol>
            <li>
              <Link href="/roadmap">Roadmap</Link>
            </li>
            <li>
              <Link href={`/courses/${course.slug}`}>{course.title}</Link>
            </li>
            <li aria-current="page">{lesson.title}</li>
          </ol>
        </nav>
        <p className="eyebrow">Lesson locked</p>
        <h1>{lesson.title}</h1>
        <p>Complete the earlier work to open this lesson:</p>
        <ul>
          {state.accessMissing.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Link href={`/courses/${course.slug}`}>Back to {course.title}</Link>
      </main>
    );

  let Content;
  try {
    Content = await readTrustedLesson(lesson.mdxPath);
  } catch {
    notFound();
  }

  const lessonsInCourse = await prisma.lesson.findMany({
    where: { published: true, chapter: { module: { courseId: course.id } } },
    orderBy: [
      { chapter: { module: { order: "asc" } } },
      { chapter: { order: "asc" } },
      { order: "asc" },
    ],
    select: { id: true },
  });
  const lessonPosition =
    lessonsInCourse.findIndex((item) => item.id === lesson.id) + 1;
  const chapterExam = await prisma.exam.findFirst({
    where: { chapterId: lesson.chapter.id, scope: "CHAPTER", published: true },
    select: { slug: true },
  });
  const labs = await prisma.lab.findMany({
    where: { lessonId: lesson.id, published: true },
    select: { id: true, slug: true, title: true },
  });
  const isLastChapterLesson = !(await prisma.lesson.findFirst({
    where: {
      chapterId: lesson.chapter.id,
      published: true,
      order: { gt: lesson.order },
    },
    select: { id: true },
  }));
  const supportingResources = lesson.resources.filter(
    (item) => item.kind === "SUPPORTING_READING",
  );
  const bonusResources = lesson.resources.filter(
    (item) => item.kind === "BONUS_READING" || item.kind === "BONUS_VIDEO",
  );
  return (
    <main id="main-content" className="lesson-page">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          <li>
            <Link href="/roadmap">Roadmap</Link>
          </li>
          <li>
            <Link href={`/courses/${course.slug}`}>{course.title}</Link>
          </li>
          <li aria-current="page">{lesson.title}</li>
        </ol>
      </nav>
      <p className="eyebrow">{lesson.chapter.title}</p>
      <p className="lesson-position">
        Lesson {lessonPosition} of {lessonsInCourse.length} in {course.title}
      </p>
      <section className="lesson-progress" aria-label="Your lesson progress">
        <p role="status">
          Status:{" "}
          {state.status === "COMPLETED"
            ? "Completed"
            : state.status === "IN_PROGRESS"
              ? "In progress"
              : "Available"}
        </p>
        {state.status === "AVAILABLE" && (
          <form action={startLesson}>
            <input type="hidden" name="lessonId" value={lesson.id} />
            <button type="submit" className="outline-button">
              Start tracking this lesson
            </button>
          </form>
        )}
      </section>
      {error && (
        <p role="alert" className="form-error">
          The lesson requirements changed. Review the remaining steps below and
          try again.
        </p>
      )}
      <p>
        <Link
          href={
            course.slug === "fundamental-it-skills"
              ? "/tool-setup#basics"
              : course.slug === "operating-systems"
                ? lesson.slug === "linux-first-steps" ? "/tool-setup#linux" : "/tool-setup#terminal"
                : lesson.slug === "tcp-handshake"
                  ? "/tool-setup#wireshark"
                  : "/tool-setup"
          }
        >
          Set up the tools for this lesson
        </Link>
      </p>
      {lesson.prerequisites.length > 0 && (
        <p className="lesson-prerequisites">
          Builds on{" "}
          {lesson.prerequisites
            .map((item) => item.requiredLesson.title)
            .join(", ")}
        </p>
      )}
      <article className="lesson-content">
        <Content components={{ SubnetDiagram }} />
      </article>
      {lesson.resources.length > 0 && (
        <aside className="lesson-resources" aria-labelledby="resources-heading">
          <h2 id="resources-heading">Keep learning</h2>
          {supportingResources.length > 0 && (
            <section aria-labelledby="supporting-heading">
              <h3 id="supporting-heading">Supporting resource</h3>
              <p>A second explanation to use alongside this lesson.</p>
              <ResourceList resources={supportingResources} />
            </section>
          )}
          {bonusResources.length > 0 && (
            <section aria-labelledby="bonus-heading">
              <h3 id="bonus-heading">Optional bonus resources</h3>
              <p>
                Explore these for more depth. They do not block your progress.
              </p>
              <ResourceList resources={bonusResources} />
            </section>
          )}
        </aside>
      )}
      {chapterExam && isLastChapterLesson && (
        <p>
          <Link
            className="primary-link"
            href={`/courses/${course.slug}/exams/${chapterExam.slug}`}
          >
            Take the chapter exam
          </Link>
        </p>
      )}
      {labs.map((lab) => (
        <p key={lab.id}>
          <Link
            className="primary-link"
            href={`/courses/${course.slug}/labs/${lab.slug}`}
          >
            Open practical lab: {lab.title}
          </Link>
        </p>
      ))}
      <section className="lesson-progress" aria-labelledby="completion-heading">
        <h2 id="completion-heading">Complete this lesson</h2>
        {state.completed ? (
          <p role="status">Completed. Your progress is saved.</p>
        ) : (
          <>
            {state.completionMissing.length > 0 && (
              <>
                <p>Before completing this lesson:</p>
                <ul>
                  {state.completionMissing.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            {state.canComplete && (
              <form action={completeLesson}>
                <input type="hidden" name="lessonId" value={lesson.id} />
                <button type="submit">Mark lesson complete</button>
              </form>
            )}
          </>
        )}
      </section>
      <p>
        <Link href={`/courses/${course.slug}`}>Back to {course.title}</Link>
      </p>
    </main>
  );
}

function ResourceList({
  resources,
}: {
  resources: Array<{
    id: string;
    url: string;
    title: string;
    kind: string;
    lastReviewedAt: Date | null;
  }>;
}) {
  return (
    <ul>
      {resources.map((resource) => (
        <li key={resource.id}>
          <a href={resource.url} target="_blank" rel="noopener noreferrer">
            {resource.title}{" "}
            <span className="external-note">(opens in a new tab)</span>
          </a>
          {resource.lastReviewedAt && (
            <span className="resource-reviewed">
              Link reviewed{" "}
              {resource.lastReviewedAt.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              })}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
