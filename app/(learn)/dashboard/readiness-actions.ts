"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireLearner } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { getNetworkPreparationPreview } from "@/lib/readiness/network-preview";

const preferenceSchema = z.enum(["ACCEPTED", "SNOOZED", "DECLINED"]);

export async function updatePreparationPreference(formData: FormData) {
  const user = await requireLearner();
  const choice = preferenceSchema.safeParse(formData.get("choice"));
  if (!choice.success) redirect("/dashboard?preparation=invalid");
  const preview = await getNetworkPreparationPreview(user.id);
  if (!preview?.readyToPrepare) redirect("/dashboard?preparation=not-ready");
  const snoozedUntil =
    choice.data === "SNOOZED"
      ? new Date(Date.now() + 14 * 24 * 60 * 60_000)
      : null;

  await prisma.$transaction(async (tx) => {
    await tx.certificationReadiness.upsert({
      where: {
        userId_certificationId: {
          userId: user.id,
          certificationId: preview.certificationId,
        },
      },
      update: {
        calculationVersion: preview.calculationVersion,
        objectiveVersion: preview.objectiveVersion,
        readyToPrepare: preview.readyToPrepare,
        readyToBook: false,
        evidence: {
          completedSkills: preview.completedSkills,
          totalSkills: preview.objectives.length,
          chapterPassed: preview.chapterPassed,
          labConfirmed: preview.labConfirmed,
        },
        evaluatedAt: new Date(),
      },
      create: {
        userId: user.id,
        certificationId: preview.certificationId,
        calculationVersion: preview.calculationVersion,
        objectiveVersion: preview.objectiveVersion,
        readyToPrepare: preview.readyToPrepare,
        readyToBook: false,
        evidence: {
          completedSkills: preview.completedSkills,
          totalSkills: preview.objectives.length,
          chapterPassed: preview.chapterPassed,
          labConfirmed: preview.labConfirmed,
        },
      },
    });
    await tx.certificationEnrollment.upsert({
      where: {
        userId_certificationId: {
          userId: user.id,
          certificationId: preview.certificationId,
        },
      },
      update: { state: choice.data, snoozedUntil },
      create: {
        userId: user.id,
        certificationId: preview.certificationId,
        state: choice.data,
        snoozedUntil,
      },
    });
  });
  revalidatePath("/dashboard");
  redirect("/dashboard");
}
