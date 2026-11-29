import "server-only";
import { prisma } from "@/lib/db/client";
import { getProgressionSnapshot } from "@/lib/progression/lesson-state";

export const READINESS_CALCULATION_VERSION = 1;

export async function getNetworkPreparationPreview(
  userId: string,
  certificationSlug = "network-plus-preview",
) {
  const certification = await prisma.certification.findUnique({
    where: { slug: certificationSlug },
    include: {
      enrollments: {
        where: { userId },
        select: { state: true, snoozedUntil: true },
      },
    },
  });
  if (!certification?.active) return null;
  const [progression, objectiveRows, chapterExams, labs] = await Promise.all([
    getProgressionSnapshot(userId),
    prisma.certificationObjective.findMany({
      where: {
        certificationId: certification.id,
        version: certification.objectiveVersion,
      },
      orderBy: { key: "asc" },
      include: {
        lessonLinks: { select: { lessonId: true } },
        labLinks: { select: { labId: true, lab: { select: { slug: true, title: true } } } },
      },
    }),
    prisma.exam.findMany({
      where: {
        published: true,
        scope: "CHAPTER",
        course: { slug: "networking-foundations" },
      },
      select: {
        id: true,
        version: true,
        attempts: {
          where: { userId, passed: true },
          select: { examVersion: true },
        },
      },
    }),
    prisma.lab.findMany({
      where: {
        published: true,
        required: true,
        lesson: {
          chapter: { module: { course: { slug: "networking-foundations" } } },
        },
      },
      select: {
        id: true,
        version: true,
        submissions: {
          where: { userId },
          select: { labVersion: true, status: true },
        },
      },
    }),
  ]);
  const objectives = objectiveRows.map((objective) => ({
    key: objective.key,
    title: objective.title,
    covered:
      objective.lessonLinks.length > 0 &&
      objective.lessonLinks.every(
        (link) => progression.states.get(link.lessonId)?.completed,
      ),
    lesson: progression.orderedLessons.find(
      (lesson) => lesson.id === objective.lessonLinks[0]?.lessonId,
    ),
    labs: objective.labLinks.map((link) => {
      const lab = labs.find((item) => item.id === link.labId);
      return {
        slug: link.lab.slug,
        title: link.lab.title,
        confirmed: Boolean(lab?.submissions.some(
          (submission) =>
            submission.labVersion === lab.version &&
            (submission.status === "LEARNER_CONFIRMED" ||
              submission.status === "INDEPENDENTLY_VERIFIED"),
        )),
      };
    }),
  }));
  const completedSkills = objectives.filter(
    (objective) => objective.covered,
  ).length;
  const chapterPassed =
    chapterExams.length > 0 &&
    chapterExams.every((exam) =>
      exam.attempts.some((attempt) => attempt.examVersion === exam.version),
    );
  const labConfirmed =
    labs.length > 0 &&
    labs.every((lab) =>
      lab.submissions.some(
        (submission) =>
          submission.labVersion === lab.version &&
          (submission.status === "LEARNER_CONFIRMED" ||
            submission.status === "INDEPENDENTLY_VERIFIED"),
      ),
    );
  const mappingReady = objectives.length >= 5;
  const minimumSkills = Math.ceil(objectives.length * 0.8);
  const readyToPrepare =
    mappingReady &&
    completedSkills >= minimumSkills &&
    chapterPassed &&
    labConfirmed;
  const reasons: string[] = [];
  if (!mappingReady) reasons.push("The internal skill map needs review.");
  if (mappingReady && completedSkills < minimumSkills)
    reasons.push(
      `Complete at least ${minimumSkills} mapped networking lessons (${completedSkills} of ${objectives.length} complete).`,
    );
  if (!chapterPassed)
    reasons.push("Pass the current Networking Foundations chapter exam.");
  if (!labConfirmed)
    reasons.push(
      "Submit the required two-LAN lab checklist with observed outputs.",
    );
  return {
    certificationId: certification.id,
    name: certification.name,
    objectiveVersion: certification.objectiveVersion,
    mappingSource: certification.mappingSource,
    calculationVersion: READINESS_CALCULATION_VERSION,
    objectives,
    completedSkills,
    chapterPassed,
    labConfirmed,
    readyToPrepare,
    readyToBook: false as const,
    reasons,
    enrollment: certification.enrollments[0] ?? null,
  };
}
