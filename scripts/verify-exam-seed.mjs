import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
try {
  const exams = await prisma.exam.findMany({
    where: {
      published: true,
      course: { path: { slug: "cybersecurity-foundations" } },
    },
    include: {
      questionLinks: { include: { question: { include: { options: true } } } },
    },
  });
  const expected = new Map([
    ["fundamental-it-skills-chapter", 10],
    ["fundamental-it-skills-final", 10],
    ["fundamental-it-skills-wireless-chapter", 10],
    ["fundamental-it-skills-software-chapter", 10],
    ["fundamental-it-skills-virtualization-chapter", 10],
    ["operating-systems-chapter", 10],
    ["operating-systems-linux-chapter", 10],
    ["operating-systems-permissions-chapter", 10],
    ["operating-systems-processes-chapter", 10],
    ["operating-systems-packages-chapter", 10],
    ["operating-systems-network-observation-chapter", 10],
    ["operating-systems-logs-chapter", 10],
    ["operating-systems-ssh-chapter", 10],
    ["operating-systems-bash-chapter", 10],
    ["operating-systems-troubleshooting-chapter", 10],
    ["operating-systems-hardening-chapter", 10],
    ["operating-systems-final", 11],
    ["networking-foundations-chapter", 15],
    ["networking-scope-chapter", 10],
    ["networking-nat-chapter", 10],
    ["networking-protocols-chapter", 10],
    ["networking-tls-chapter", 10],
    ["networking-time-chapter", 10],
    ["networking-storage-chapter", 10],
    ["networking-packet-observation-chapter", 10],
    ["networking-foundations-final", 85],
    ["networking-preparation-diagnostic", 10],
    ["security-skills-and-knowledge-chapter", 10],
    ["security-skills-and-knowledge-final", 10],
    ["security-defense-chapter", 10],
    ["security-identity-chapter", 10],
    ["security-cryptography-chapter", 10],
    ["security-attacks-chapter", 10],
    ["security-vulnerability-chapter", 10],
    ["security-detection-chapter", 10],
    ["security-incident-chapter", 10],
    ["security-forensics-chapter", 10],
    ["security-intelligence-chapter", 10],
    ["security-frameworks-chapter", 10],
    ["cloud-skills-chapter", 10],
    ["cloud-skills-final", 10],
    ["cloud-storage-chapter", 10],
    ["cloud-identity-chapter", 10],
    ["cloud-compute-chapter", 10],
    ["cloud-iac-chapter", 10],
    ["cloud-providers-chapter", 10],
    ["programming-for-security-chapter", 10],
    ["programming-for-security-final", 10],
    ["programming-files-chapter", 10],
    ["programming-json-chapter", 10],
    ["programming-bash-chapter", 10],
    ["programming-powershell-chapter", 10],
    ["programming-javascript-chapter", 10],
  ]);
  const valid =
    exams.length === expected.size &&
    exams.every(
      (exam) =>
        (exam.scope !== "COURSE" || exam.version === ({ "fundamental-it-skills-final": 4, "operating-systems-final": 11, "networking-foundations-final": 8, "security-skills-and-knowledge-final": 11, "cloud-skills-final": 6, "programming-for-security-final": 6 }[exam.slug])) &&
        exam.questionCount === (exam.slug === "operating-systems-final" || exam.slug === "security-skills-and-knowledge-final" ? 11 : 10) &&
        exam.passThreshold === 80 &&
        exam.questionLinks.filter(({ question }) => question.version === exam.version).length === (exam.slug === "fundamental-it-skills-final" ? 40 : exam.slug === "operating-systems-final" ? 110 : exam.slug === "security-skills-and-knowledge-final" ? 110 : exam.slug === "cloud-skills-final" ? 60 : exam.slug === "programming-for-security-final" ? 60 : expected.get(exam.slug)) &&
        exam.questionLinks.filter(({ question }) => question.version === exam.version).every(
          ({ question }) =>
            question.active &&
            question.version === exam.version &&
            question.options.length === 4 &&
            question.options.filter((option) => option.isCorrect).length ===
              1 &&
            question.prompt.trim() &&
            question.explanation.trim(),
        ),
    );
  if (!valid) throw new Error("Question bank structure is incomplete.");
  console.log(
    "Fifty-three assessments verified, including four IT, eleven OS, eight networking, eleven security, six cloud, and six programming chapters with current final banks.",
  );
} catch (error) {
  console.error(
    "Exam seed verification failed:",
    error instanceof Error ? error.message : "unknown error",
  );
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
