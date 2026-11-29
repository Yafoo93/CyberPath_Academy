import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
try {
  const lab = await prisma.lab.findUnique({
    where: { slug: "two-lan-routing" },
    select: {
      lesson: { select: { slug: true } },
      version: true,
      required: true,
      published: true,
      rubric: true,
    },
  });
  const criteria = lab?.rubric?.criteria;
  const ids = Array.isArray(criteria) ? criteria.map((item) => item?.id) : [];
  if (
    !lab ||
    lab.lesson.slug !== "tcp-handshake" ||
    lab.version !== 1 ||
    !lab.required ||
    !lab.published ||
    ids.length !== 6 ||
    new Set(ids).size !== 6 ||
    criteria.some(
      (item) => typeof item.label !== "string" || !item.label.trim(),
    )
  ) {
    throw new Error("Lab or rubric is incomplete.");
  }
  console.log(
    "Two-LAN lab seed verified: published, required, and six distinct criteria.",
  );
} catch (error) {
  console.error(
    "Lab seed verification failed:",
    error instanceof Error ? error.message : "unknown error",
  );
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
