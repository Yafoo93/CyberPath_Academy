"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireLearner } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { getProgressionSnapshot } from "@/lib/progression/lesson-state";

const lessonIdSchema = z.string().regex(/^c[a-z0-9]{20,40}$/);

async function context(formData: FormData) {
  const user = await requireLearner();
  const parsed = lessonIdSchema.safeParse(formData.get("lessonId"));
  if (!parsed.success) redirect("/roadmap");
  const snapshot = await getProgressionSnapshot(user.id);
  const lesson = snapshot.orderedLessons.find(
    (item) => item.id === parsed.data,
  );
  const state = snapshot.states.get(parsed.data);
  if (!lesson || !state) redirect("/roadmap");
  const url = `/courses/${lesson.courseSlug}/lessons/${lesson.slug}`;
  return { user, lesson, state, url };
}

export async function startLesson(formData: FormData) {
  const { user, lesson, state, url } = await context(formData);
  if (!state.eligible) redirect(`${url}?error=locked`);
  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
    update: {},
    create: { userId: user.id, lessonId: lesson.id, status: "IN_PROGRESS" },
  });
  revalidatePath(url);
  revalidatePath("/dashboard");
  redirect(url);
}

export async function completeLesson(formData: FormData) {
  const { user, lesson, state, url } = await context(formData);
  if (!state.canComplete) redirect(`${url}?error=requirements`);
  try {
    await prisma.lessonProgress.create({
      data: {
        userId: user.id,
        lessonId: lesson.id,
        status: "COMPLETED",
        completedAt: new Date(),
      },
    });
  } catch (error) {
    if (!(
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ))
      throw error;
    await prisma.lessonProgress.updateMany({
      where: {
        userId: user.id,
        lessonId: lesson.id,
        status: { not: "COMPLETED" },
      },
      data: { status: "COMPLETED", completedAt: new Date() },
    });
  }
  revalidatePath(url);
  revalidatePath(`/courses/${lesson.courseSlug}`);
  revalidatePath("/roadmap");
  revalidatePath("/dashboard");
  redirect(url);
}
