import { logout } from "@/app/(auth)/actions";
import Link from "next/link";
import { requireLearner } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { getLearnerOverview } from "@/lib/progression/overview";
import { getProgressionSnapshot } from "@/lib/progression/lesson-state";
import { getNetworkPreparationPreview } from "@/lib/readiness/network-preview";
import { updatePreparationPreference } from "./readiness-actions";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ preparation?: string }>;
}) {
  const user = await requireLearner();
  const [overview, progression, preparation] = await Promise.all([
    getLearnerOverview(prisma, user.id),
    getProgressionSnapshot(user.id),
    getNetworkPreparationPreview(user.id),
  ]);
  const { preparation: preparationError } = await searchParams;
  const snoozeActive =
    preparation?.enrollment?.state === "SNOOZED" &&
    preparation.enrollment.snoozedUntil !== null &&
    preparation.enrollment.snoozedUntil > new Date();
  const completedCount = [...progression.states.values()].filter(
    (state) => state.completed,
  ).length;
  const nextLesson = progression.orderedLessons.find((lesson) => {
    const state = progression.states.get(lesson.id);
    return state?.eligible && !state.completed;
  });

  return (
    <main id="main-content" className="dashboard-page">
      <div className="dashboard-head">
        <div>
          <p className="eyebrow">CyberPath Academy</p>
          <h1>Welcome, {user.name ?? "learner"}</h1>
          <p>Your foundation courses are ready to explore.</p>
          <p>
            {completedCount} of {progression.orderedLessons.length} lessons
            completed
          </p>
          {nextLesson ? (
            <p>
              <Link
                className="primary-link"
                href={`/courses/${nextLesson.courseSlug}/lessons/${nextLesson.slug}`}
              >
                Continue: {nextLesson.title}
              </Link>
            </p>
          ) : completedCount < progression.orderedLessons.length ? (
            <p>
              Check your current course page for the final exam that opens the
              next course.
            </p>
          ) : (
            <p>All published lessons are complete.</p>
          )}
        </div>
        <form action={logout}>
          <button type="submit" className="outline-button">
            Sign out
          </button>
        </form>
      </div>
      <section aria-labelledby="courses-heading">
        <h2 id="courses-heading">Cybersecurity Foundations</h2>
        <ol className="course-list">
          {overview.courses.length === 0 && (
            <li>
              No courses are published yet. Your dashboard will show them here
              when they are ready.
            </li>
          )}
          {overview.courses.map((course) => (
            <li key={course.id}>
              <h3>
                <Link href={`/courses/${course.slug}`}>{course.title}</Link>
              </h3>
              <p>{course.description}</p>
            </li>
          ))}
        </ol>
      </section>
      {preparation && (
        <section
          className="preparation-card"
          aria-labelledby="preparation-heading"
        >
          <p className="eyebrow">Optional next step</p>
          <h2 id="preparation-heading">Network+ preparation preview</h2>
          <p>
            This independent preview uses five CyberPath networking skills. It
            is not an official CompTIA objective map or a prediction of exam
            success. It never blocks your courses.
          </p>
          <p>
            <Link href="/courses/networking-foundations/exams/networking-preparation-diagnostic">
              Take the optional networking diagnostic
            </Link>{" "}
            to see which lessons to review. It is available before or after
            completing the course.
          </p>
          {preparationError && (
            <p role="alert" className="form-error">
              That preparation choice could not be saved. Review your current
              eligibility and try again.
            </p>
          )}
          <p>
            <strong>Ready to prepare:</strong>{" "}
            {preparation.readyToPrepare
              ? "Yes, based on your current learning evidence."
              : "Not yet."}
          </p>
          <p>
            <strong>Ready to book an exam:</strong> No. Official objectives,
            mock exams and booking guidance still need
            verification and development.
          </p>
          <ul>
            <li>
              {preparation.completedSkills} of {preparation.objectives.length}{" "}
              internal skills completed
            </li>
            <li>
              Current chapter exam:{" "}
              {preparation.chapterPassed ? "Passed" : "Not passed"}
            </li>
            <li>
              Required two-LAN lab:{" "}
              {preparation.labConfirmed ? "Learner-confirmed" : "Not submitted"}
            </li>
          </ul>
          {preparation.reasons.length > 0 && (
            <>
              <h3>What remains</h3>
              <ul>
                {preparation.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </>
          )}
          <details>
            <summary>See the mapped CyberPath skills</summary>
            <ul>
              {preparation.objectives.map((objective) => (
                <li key={objective.key}>
                  {objective.lesson ? (
                    <Link
                      href={`/courses/${objective.lesson.courseSlug}/lessons/${objective.lesson.slug}`}
                    >
                      {objective.title}
                    </Link>
                  ) : (
                    objective.title
                  )}{" "}
                  — {objective.covered ? "Lesson completed" : "Lesson to study"}
                  {objective.labs.map((lab) => (
                    <span key={lab.slug}>
                      {" · Lab: "}
                      <Link href={`/courses/networking-foundations/labs/${lab.slug}`}>{lab.title}</Link>
                      {lab.confirmed ? " (learner-confirmed)" : " (not submitted)"}
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </details>
          {preparation.readyToPrepare && (
            <>
              {snoozeActive ? (
                <p role="status">
                  You snoozed this invitation until{" "}
                  {preparation.enrollment?.snoozedUntil?.toLocaleDateString(
                    "en-GB",
                  )}
                  . Your learning path continues normally.
                </p>
              ) : preparation.enrollment?.state === "DECLINED" ? (
                <p role="status">
                  You declined this optional preparation. Your learning path
                  continues normally.
                </p>
              ) : preparation.enrollment?.state === "ACCEPTED" ? (
                <p role="status">
                  You chose to explore preparation. Review the mapped skills
                  above while the full prep track is developed.
                </p>
              ) : (
                <p role="status">
                  Your networking work is strong enough to start optional
                  preparation if you wish.
                </p>
              )}
              <form
                action={updatePreparationPreference}
                className="preparation-actions"
              >
                {preparation.enrollment?.state !== "ACCEPTED" && (
                  <button type="submit" name="choice" value="ACCEPTED">
                    Explore preparation
                  </button>
                )}
                {!snoozeActive && (
                  <button
                    type="submit"
                    name="choice"
                    value="SNOOZED"
                    className="outline-button"
                  >
                    Remind me later
                  </button>
                )}
                {preparation.enrollment?.state !== "DECLINED" && (
                  <button
                    type="submit"
                    name="choice"
                    value="DECLINED"
                    className="outline-button"
                  >
                    No thanks
                  </button>
                )}
              </form>
            </>
          )}
        </section>
      )}
    </main>
  );
}
