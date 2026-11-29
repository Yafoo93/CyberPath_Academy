"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireLearner } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { labNotesSchema, labRubricSchema } from "@/lib/validation/lab";
import { getProgressionSnapshot } from "@/lib/progression/lesson-state";

export async function submitLab(formData: FormData) {
  const user = await requireLearner();
  const labId = formData.get("labId");
  if (typeof labId !== "string" || !/^c[a-z0-9]{20,40}$/.test(labId))
    redirect("/roadmap");

  const lab = await prisma.lab.findFirst({
    where: {
      id: labId,
      published: true,
      lesson: {
        published: true,
        chapter: { module: { course: { published: true } } },
      },
    },
    include: {
      lesson: {
        select: {
          chapter: {
            select: {
              module: { select: { course: { select: { slug: true } } } },
            },
          },
        },
      },
    },
  });
  if (!lab) redirect("/roadmap");
  const labUrl = `/courses/${lab.lesson.chapter.module.course.slug}/labs/${lab.slug}`;
  const progression = await getProgressionSnapshot(user.id);
  if (!progression.states.get(lab.lessonId)?.eligible)
    redirect(`${labUrl}?error=locked`);
  if (formData.get("labVersion") !== String(lab.version))
    redirect(`${labUrl}?error=invalid`);
  const rubric = labRubricSchema.safeParse(lab.rubric);
  const notes = labNotesSchema.safeParse(formData.get("notes") ?? "");
  if (!rubric.success || !notes.success) redirect(`${labUrl}?error=invalid`);
  const ids = rubric.data.criteria.map((criterion) => criterion.id);
  if (
    new Set(ids).size !== ids.length ||
    ids.some((id) => {
      const values = formData.getAll(`confirm:${id}`);
      return values.length !== 1 || values[0] !== "on";
    })
  )
    redirect(`${labUrl}?error=incomplete`);

  const checklist = Object.fromEntries(ids.map((id) => [id, true]));
  try {
    await prisma.labSubmission.create({
      data: {
        userId: user.id,
        labId: lab.id,
        labVersion: lab.version,
        checklist,
        notes: notes.data || null,
        status: "LEARNER_CONFIRMED",
      },
    });
  } catch (error) {
    if (!(
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ))
      throw error;
    const existing = await prisma.labSubmission.findUnique({
      where: {
        userId_labId_labVersion: {
          userId: user.id,
          labId: lab.id,
          labVersion: lab.version,
        },
      },
      select: { id: true },
    });
    if (!existing) throw error;
  }
  revalidatePath(labUrl);
  revalidatePath(`/courses/${lab.lesson.chapter.module.course.slug}`);
  redirect(`${labUrl}?submitted=1`);
}
