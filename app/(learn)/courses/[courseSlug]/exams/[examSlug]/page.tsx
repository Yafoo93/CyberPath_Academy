import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireLearner } from "@/lib/auth/session";
import { canTakeExam, getPublishedExam } from "@/lib/assessment/exam-access";
import { issueExamTicket } from "@/lib/assessment/exam-token";
import { selectQuestions } from "@/lib/assessment/select-questions";
import { prisma } from "@/lib/db/client";
import { submitExam } from "./actions";

type Props = {
  params: Promise<{ courseSlug: string; examSlug: string }>;
  searchParams: Promise<{ error?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseSlug, examSlug } = await params;
  const exam = await getPublishedExam(courseSlug, examSlug);
  return { title: `${exam?.title ?? "Exam not found"} | CyberPath Academy` };
}

export default async function ExamPage({ params, searchParams }: Props) {
  const { courseSlug, examSlug } = await params;
  const exam = await getPublishedExam(courseSlug, examSlug);
  if (!exam) notFound();
  const examUrl = `/courses/${courseSlug}/exams/${examSlug}`;
  const user = await requireLearner(examUrl);
  const allowed = await canTakeExam(exam, user.id);
  const { error } = await searchParams;
  const history = await prisma.examAttempt.findMany({
    where: { userId: user.id, examId: exam.id },
    orderBy: { submittedAt: "desc" },
    take: 5,
    select: { id: true, score: true, passed: true, examVersion: true, submittedAt: true },
  });

  const bank = allowed
    ? await prisma.question.findMany({
        where: {
          active: true,
          version: exam.version,
          examLinks: { some: { examId: exam.id } },
        },
        select: {
          id: true,
          lessonId: true,
          lesson: { select: { order: true, chapter: { select: { order: true, module: { select: { order: true } } } } } },
          prompt: true,
          options: { select: { id: true, text: true } },
        },
      })
    : [];
  const balancedCounts = exam.slug === "fundamental-it-skills-final"
    ? exam.version === 2 ? [5, 5] : exam.version === 3 ? [4, 3, 3] : exam.version === 4 || exam.version === 5 ? [3, 3, 2, 2] : null
    : exam.slug === "operating-systems-final"
      ? exam.version === 2 ? [5, 5] : exam.version === 3 ? [4, 3, 3] : exam.version === 4 ? [3, 3, 2, 2] : exam.version === 5 ? [2, 2, 2, 2, 2] : exam.version === 6 ? [2, 2, 2, 2, 1, 1] : exam.version === 7 ? [2, 2, 2, 1, 1, 1, 1] : exam.version === 8 ? [2, 2, 1, 1, 1, 1, 1, 1] : exam.version === 9 ? [2, 1, 1, 1, 1, 1, 1, 1, 1] : exam.version === 10 ? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1] : exam.version === 11 || exam.version === 12 ? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] : null
      : exam.slug === "networking-foundations-final"
        ? exam.version === 2 ? [5, 5] : exam.version === 3 ? [4, 3, 3] : exam.version === 4 ? [3, 3, 2, 2] : exam.version === 5 ? [2, 2, 2, 2, 2] : exam.version === 6 ? [2, 2, 2, 2, 1, 1] : exam.version === 7 ? [2, 2, 2, 1, 1, 1, 1] : exam.version === 8 || exam.version === 9 || exam.version === 10 ? [2, 2, 1, 1, 1, 1, 1, 1] : null
      : exam.slug === "security-skills-and-knowledge-final"
        ? exam.version === 2 ? [5, 5] : exam.version === 3 ? [4, 3, 3] : exam.version === 4 ? [3, 3, 2, 2] : exam.version === 5 ? [2, 2, 2, 2, 2] : exam.version === 6 ? [2, 2, 2, 2, 1, 1] : exam.version === 7 ? [2, 2, 2, 1, 1, 1, 1] : exam.version === 8 ? [2, 2, 1, 1, 1, 1, 1, 1] : exam.version === 9 ? [2, 1, 1, 1, 1, 1, 1, 1, 1] : exam.version === 10 ? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1] : exam.version === 11 ? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] : null
      : exam.slug === "cloud-skills-final"
        ? exam.version === 2 ? [5, 5] : exam.version === 3 ? [4, 3, 3] : exam.version === 4 ? [3, 3, 2, 2] : exam.version === 5 ? [2, 2, 2, 2, 2] : exam.version === 6 ? [2, 2, 2, 2, 1, 1] : null
      : exam.slug === "programming-for-security-final"
        ? exam.version === 2 ? [5, 5] : exam.version === 3 ? [4, 3, 3] : exam.version === 4 ? [3, 3, 2, 2] : exam.version === 5 ? [2, 2, 2, 2, 2] : exam.version === 6 ? [2, 2, 2, 2, 1, 1] : null
      : null;
  const selectedBank =
    balancedCounts
      ? (() => {
          const byLesson = new Map<string, typeof bank>();
          for (const question of bank) {
            const group = byLesson.get(question.lessonId) ?? [];
            group.push(question);
            byLesson.set(question.lessonId, group);
          }
          const groups = [...byLesson.values()].sort((left, right) => {
            const a = left[0].lesson;
            const b = right[0].lesson;
            return a.chapter.module.order - b.chapter.module.order || a.chapter.order - b.chapter.order || a.order - b.order;
          });
          if (groups.length !== balancedCounts.length || groups.some((group, index) => group.length < balancedCounts[index])) return [];
          return groups.flatMap((group, index) => selectQuestions(group, balancedCounts[index]));
        })()
      : selectQuestions(bank, exam.questionCount);
  const questions =
    allowed && selectedBank.length === exam.questionCount
      ? selectedBank.map((question) => ({
          ...question,
          options: selectQuestions(question.options, question.options.length),
        }))
      : [];
  const ticket =
    questions.length === exam.questionCount
      ? issueExamTicket(
          user.id,
          exam.id,
          exam.version,
          questions.map((question) => question.id),
        )
      : null;

  return (
    <main id="main-content" className="lesson-page exam-page">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          <li>
            <Link href="/roadmap">Roadmap</Link>
          </li>
          <li>
            <Link href={`/courses/${courseSlug}`}>{exam.course.title}</Link>
          </li>
          <li aria-current="page">{exam.title}</li>
        </ol>
      </nav>
      <p className="eyebrow">
        {exam.scope === "CHAPTER" ? "Chapter exam" : exam.scope === "COURSE" ? "Final course exam" : "Optional diagnostic"}
      </p>
      <h1>{exam.title}</h1>
      {exam.scope === "CHAPTER" && (
        <p>
          Review the {exam.chapter?.title} lessons before answering. The
          questions check what the lessons taught, with explanations after you
          submit.
        </p>
      )}
      {exam.scope === "COURSE" && (
        <p>
          This final exam reviews the course. Complete every chapter first. As
          more chapters are added, the final bank will cover them too.
        </p>
      )}
      {exam.scope === "DIAGNOSTIC" && (
        <p>
          Check your understanding of five CyberPath networking skills. This
          internal study check is not an official Network+ practice exam. It
          does not unlock or block any course and can be taken at any time.
        </p>
      )}
      <p>
        Answer {exam.questionCount} questions. {exam.scope === "DIAGNOSTIC"
          ? "Your score and topic feedback will show what to review. The 80% study target is only a reference, with no pass requirement."
          : `Pass at ${exam.passThreshold}% or higher.`} You can retake this assessment without losing earlier attempts.
      </p>
      {error && (
        <p role="alert" className="form-error">
          {error === "limited"
            ? "You have reached the hourly attempt limit. Try again later."
            : "That attempt could not be submitted. Start a fresh attempt and answer every question."}
        </p>
      )}
      {!allowed && (
        <p role="status" className="lesson-prerequisites">
          {exam.scope === "CHAPTER"
            ? "Chapter exam locked: complete earlier lessons and prerequisites first."
            : "Final exam locked: complete every lesson, lab, and chapter exam in this course first."}
        </p>
      )}
      {allowed && !ticket && (
        <p role="alert" className="form-error">
          This exam is not ready yet. Its question bank needs review.
        </p>
      )}
      {ticket && (
        <form action={submitExam} className="exam-form">
          <input type="hidden" name="examTicket" value={ticket} />
          {questions.map((question, index) => (
            <fieldset key={question.id} className="exam-question">
              <legend>
                <strong>
                  {index + 1}. {question.prompt}
                </strong>
              </legend>
              {question.options.map((option) => (
                <label key={option.id} className="exam-option">
                  <input
                    type="radio"
                    name={`answer:${question.id}`}
                    value={option.id}
                    required
                  />
                  <span>{option.text}</span>
                </label>
              ))}
            </fieldset>
          ))}
          <button type="submit">Submit answers</button>
        </form>
      )}
      {history.length > 0 && (
        <section
          aria-labelledby="attempt-history-heading"
          className="attempt-history"
        >
          <h2 id="attempt-history-heading">Your recent attempts</h2>
          <ol>
            {history.map((attempt) => (
              <li key={attempt.id}>
                <Link href={`${examUrl}/attempts/${attempt.id}`}>
                  {attempt.score}% —{" "}
                  {attempt.examVersion !== exam.version
                    ? `Earlier version ${attempt.examVersion}; does not unlock the current course`
                    : exam.scope === "DIAGNOSTIC"
                      ? "Study check"
                      : attempt.passed
                        ? "Passed"
                        : "Review and retry"} —{" "}
                  {attempt.submittedAt.toLocaleDateString("en-GB")}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </main>
  );
}
