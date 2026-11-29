import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireLearner } from "@/lib/auth/session";
import { getPublishedExam } from "@/lib/assessment/exam-access";
import { prisma } from "@/lib/db/client";

export const metadata: Metadata = { title: "Exam review | CyberPath Academy" };

export default async function ExamAttemptPage({
  params,
}: {
  params: Promise<{ courseSlug: string; examSlug: string; attemptId: string }>;
}) {
  const { courseSlug, examSlug, attemptId } = await params;
  const exam = await getPublishedExam(courseSlug, examSlug);
  if (!exam) notFound();
  const examUrl = `/courses/${courseSlug}/exams/${examSlug}`;
  const user = await requireLearner(`${examUrl}/attempts/${attemptId}`);
  const attempt = await prisma.examAttempt.findFirst({
    where: { id: attemptId, userId: user.id, examId: exam.id },
    include: {
      responses: {
        orderBy: { position: "asc" },
        include: {
          selectedOption: { select: { text: true } },
          question: {
            select: {
              prompt: true,
              objective: true,
              explanation: true,
              lesson: { select: { slug: true, title: true } },
              options: { where: { isCorrect: true }, select: { text: true } },
            },
          },
        },
      },
    },
  });
  if (!attempt) notFound();
  const skillResults = new Map<string, { title: string; slug: string; total: number; correct: number }>();
  if (exam.scope === "DIAGNOSTIC") {
    for (const response of attempt.responses) {
      const key = response.question.objective;
      const skill = skillResults.get(key) ?? {
        title: response.question.lesson.title,
        slug: response.question.lesson.slug,
        total: 0,
        correct: 0,
      };
      skill.total += 1;
      if (response.correct) skill.correct += 1;
      skillResults.set(key, skill);
    }
  }
  return (
    <main id="main-content" className="lesson-page exam-page">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          <li>
            <Link href={`/courses/${courseSlug}`}>{exam.course.title}</Link>
          </li>
          <li>
            <Link href={examUrl}>{exam.title}</Link>
          </li>
          <li aria-current="page">Attempt review</li>
        </ol>
      </nav>
      <p className="eyebrow">{exam.scope === "DIAGNOSTIC" ? "Diagnostic feedback" : "Exam feedback"}</p>
      <h1>
        {exam.scope === "DIAGNOSTIC" ? `${attempt.score}% — your study snapshot` : `${attempt.score}% — ${attempt.passed ? "Passed" : "Keep practicing"}`}
      </h1>
      {attempt.examVersion !== exam.version && (
        <p role="status" className="lesson-prerequisites">
          This attempt used an earlier assessment version. It remains in your
          history but does not unlock the current course.
        </p>
      )}
      <p>{exam.scope === "DIAGNOSTIC"
        ? "This internal check has no pass requirement and does not change your course progress or certification readiness. Review the explanations and revisit any topics below."
        : `The pass threshold was ${attempt.passThreshold}%. Review each explanation, revisit the lesson if needed, then try again when ready.`}</p>
      {exam.scope === "DIAGNOSTIC" && (
        <section aria-labelledby="skill-feedback-heading">
          <h2 id="skill-feedback-heading">Skills to review</h2>
          <ul>
            {[...skillResults.entries()].map(([key, skill]) => (
              <li key={key}>
                <Link href={`/courses/${courseSlug}/lessons/${skill.slug}`}>{skill.title}</Link>: {skill.correct} of {skill.total} correct{skill.correct < skill.total ? " — review this lesson" : " — on track"}
              </li>
            ))}
          </ul>
        </section>
      )}
      {exam.scope === "CHAPTER" && attempt.passed && (
        <p>
          <Link href={`/courses/${courseSlug}`}>
            Return to the course, complete any required lab, and mark the
            chapter lesson complete.
          </Link>
        </p>
      )}
      <ol className="exam-review">
        {attempt.responses.map((response) => (
          <li key={response.id}>
            <h2>{response.question.prompt}</h2>
            <p>
              <strong>Your answer:</strong> {response.selectedOption.text} —{" "}
              {response.correct ? "Correct" : "Incorrect"}
            </p>
            {!response.correct && (
              <p>
                <strong>Correct answer:</strong>{" "}
                {response.question.options[0]?.text}
              </p>
            )}
            <p>{response.question.explanation}</p>
          </li>
        ))}
      </ol>
      <Link className="primary-link" href={examUrl}>
        Take another attempt
      </Link>
    </main>
  );
}
