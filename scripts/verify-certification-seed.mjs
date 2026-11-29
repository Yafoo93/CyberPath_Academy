import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
try {
  const track = await prisma.certification.findUnique({
    where: { slug: "network-plus-preview" },
    include: {
      objectives: {
        include: {
          lessonLinks: { include: { lesson: { select: { slug: true } } } },
          labLinks: { include: { lab: { select: { slug: true } } } },
        },
      },
    },
  });
  const objectives =
    track?.objectives.filter(
      (item) => item.version === track.objectiveVersion,
    ) ?? [];
  const lessonSlugs = new Set(
    objectives.flatMap((item) =>
      item.lessonLinks.map((link) => link.lesson.slug),
    ),
  );
  if (
    !track?.active ||
    track.mappingSource !== "INTERNAL_PREVIEW" ||
    track.officialExamVersion ||
    track.officialUrl ||
    objectives.length !== 5 ||
    lessonSlugs.size !== 5 ||
    objectives.some((item) => item.lessonLinks.length !== 1) ||
    objectives.filter((item) => item.labLinks.length > 0).length !== 2 ||
    objectives.some((item) =>
      ["ipv4", "devices"].includes(item.key)
        ? item.labLinks.length !== 1 || item.labLinks[0].lab.slug !== "two-lan-routing"
        : item.labLinks.length !== 0,
    )
  ) {
    throw new Error(
      "Preparation preview is missing its internal lesson or lab mappings.",
    );
  }
  console.log(
    "Preparation preview verified: five internal lesson mappings, two relevant lab mappings, no official exam version or booking URL.",
  );
} catch (error) {
  console.error(
    "Preparation seed verification failed:",
    error instanceof Error ? error.message : "unknown error",
  );
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
