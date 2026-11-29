import { PrismaClient } from "@prisma/client";

if (
  !process.env.DATABASE_URL ||
  process.env.DATABASE_URL.includes("USER:PASSWORD@HOST")
) {
  console.error(
    "Set a development DATABASE_URL in .env.local before verifying seed data.",
  );
  process.exit(1);
}

const prisma = new PrismaClient();
try {
  const learningPath = await prisma.path.findUnique({
    where: { slug: "cybersecurity-foundations" },
    include: {
      courses: {
        orderBy: { order: "asc" },
        include: {
          modules: {
            orderBy: { order: "asc" },
            include: {
              chapters: {
                orderBy: { order: "asc" },
                include: {
                  lessons: {
                    orderBy: { order: "asc" },
                    include: { prerequisites: true, resources: true },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  const expectedCourses = [
    "fundamental-it-skills",
    "operating-systems",
    "networking-foundations",
    "security-skills-and-knowledge",
    "cloud-skills",
    "programming-for-security",
  ];
  const actualCourses =
    learningPath?.courses.map((course) => course.slug) ?? [];
  if (actualCourses.join(",") !== expectedCourses.join(",")) {
    throw new Error("Course order or count differs from the seed.");
  }

  const lessons = learningPath.courses.flatMap((course) =>
    course.modules.flatMap((learningModule) =>
      learningModule.chapters.flatMap((chapter) => chapter.lessons),
    ),
  );
  if (lessons.length !== 50 || lessons.some((lesson) => !lesson.published)) {
    throw new Error("Expected fifty published lessons.");
  }
  const expectedLessons = [
    "hardware-and-troubleshooting", "wireless-connections", "software-basics", "virtualization-basics",
    "files-and-permissions", "linux-first-steps", "linux-users-and-permissions", "linux-processes-and-services", "linux-packages-and-updates", "linux-network-observation", "linux-logs-and-journal", "linux-ssh-first-connection", "linux-bash-basics", "linux-troubleshooting", "linux-basic-hardening",
    "ipv4-and-subnetting", "osi-and-tcp-ip", "switches-and-routers", "dns-and-dhcp", "tcp-handshake", "network-scope-and-vlans", "private-addressing-and-nat", "protocols-and-ports", "tls-and-https", "network-time-synchronization", "nas-and-san", "wireshark-packet-observation",
    "security-goals-and-risk",
    "defense-in-depth-and-zero-trust",
    "identity-and-access",
    "cryptography-basics",
    "common-attacks-and-malware",
    "vulnerability-management-basics",
    "security-detection-and-monitoring",
    "incident-response-basics",
    "digital-forensics-basics",
    "threat-intelligence-and-attack-basics",
    "security-frameworks-and-ethics",
    "cloud-services-and-shared-responsibility",
    "cloud-storage-and-data-protection",
    "cloud-identity-and-access",
    "cloud-compute-and-serverless",
    "infrastructure-as-code-and-deployment",
    "cloud-providers-regions-and-service-choices",
    "python-foundations-for-security",
    "python-files-functions-and-safe-parsing",
    "python-dictionaries-and-json",
    "bash-scripting-for-security",
    "powershell-scripting-for-security",
    "javascript-data-and-safe-output",
  ];
  if (
    lessons.map((lesson) => lesson.slug).join(",") !== expectedLessons.join(",")
  ) {
    throw new Error("Lesson order differs from the seed.");
  }
  if (
    lessons.reduce(
      (count, lesson) => count + lesson.prerequisites.length,
      0,
    ) !== 49
  ) {
    throw new Error("Expected forty-nine prerequisite edges.");
  }
  const python = lessons.find((lesson) => lesson.slug === "python-foundations-for-security");
  const osIntro = lessons.find((lesson) => lesson.slug === "files-and-permissions");
  const cloudLast = lessons.find((lesson) => lesson.slug === "cloud-providers-regions-and-service-choices");
  if (!python || !osIntro || !cloudLast ||
      !python.prerequisites.some((edge) => edge.requiredLessonId === osIntro.id) ||
      python.prerequisites.some((edge) => edge.requiredLessonId === cloudLast.id)) {
    throw new Error("Python must follow OS, not Cloud, for parallel study.");
  }
  const expectedResourceKeys = new Map([
    ["hardware-and-troubleshooting", ["microsoft-device-information", "apple-system-information", "ubuntu-hardware-information", "ibm-storage"]],
    ["files-and-permissions", ["linux-files"]],
    ["ipv4-and-subnetting", ["cloudflare-subnet", "powercert-subnet-video"]],
    ["osi-and-tcp-ip", ["cloudflare-osi"]],
    ["switches-and-routers", ["cloudflare-router"]],
    ["dns-and-dhcp", ["cloudflare-dns", "microsoft-dhcp"]],
    ["tcp-handshake", ["wireshark-docs"]],
    ["security-goals-and-risk", ["cisa-information-security", "nist-cybersecurity-basics"]],
    ["defense-in-depth-and-zero-trust", ["cloudflare-zero-trust", "nist-defense-in-depth"]],
    ["identity-and-access", ["cloudflare-access-control", "cisa-mfa-tip-sheet"]],
    ["cryptography-basics", ["cloudflare-encryption", "nist-cryptographic-hash"]],
    ["common-attacks-and-malware", ["cisa-phishing-tip-sheet", "cloudflare-ddos"]],
    ["vulnerability-management-basics", ["cisa-vulnerability-guide", "nist-patch-planning"]],
    ["security-detection-and-monitoring", ["microsoft-siem-intro", "cisco-ids-ips"]],
    ["incident-response-basics", ["nist-incident-response-rev3", "cisa-incident-playbooks"]],
    ["digital-forensics-basics", ["nist-forensics-glossary", "nist-forensics-guide"]],
    ["threat-intelligence-and-attack-basics", ["mitre-attack-get-started", "mitre-attack-enterprise-matrix"]],
    ["security-frameworks-and-ethics", ["nist-csf-faq", "cis-controls-list"]],
    ["cloud-services-and-shared-responsibility", ["microsoft-describe-cloud", "aws-cloud-types"]],
    ["cloud-storage-and-data-protection", ["google-cloud-storage-intro", "microsoft-storage-services"]],
    ["cloud-identity-and-access", ["microsoft-zero-trust-identities", "aws-least-privilege"]],
    ["cloud-compute-and-serverless", ["microsoft-compute-services", "google-serverless-intro"]],
    ["infrastructure-as-code-and-deployment", ["hashicorp-iac-intro", "microsoft-bicep-fundamentals"]],
    ["cloud-providers-regions-and-service-choices", ["microsoft-azure-architecture", "aws-regions-zones", "google-geography-regions"]],
    ["python-foundations-for-security", ["python-official-tutorial", "automate-python-basics"]],
    ["python-files-functions-and-safe-parsing", ["python-reading-files", "python-errors-exceptions"]],
    ["python-dictionaries-and-json", ["python-dictionaries", "python-json-reference"]],
    ["bash-scripting-for-security", ["ubuntu-bash-scripting", "gnu-bash-conditions"]],
    ["powershell-scripting-for-security", ["microsoft-powershell-start", "microsoft-powershell-policy"]],
    ["javascript-data-and-safe-output", ["mdn-javascript-fundamentals", "mdn-eval"]],
  ]);
  if (
    lessons.some((lesson) =>
      expectedResourceKeys
        .get(lesson.slug)
        ?.some(
          (key) => !lesson.resources.some((resource) => resource.key === key),
        ),
    )
  ) {
    throw new Error("A required seeded resource record is missing.");
  }

  console.log(
    "Seed verified: 6 ordered courses, 50 published lessons, 49 prerequisites, and core resource keys.",
  );

  if (process.argv.includes("--constraints")) {
    async function expectDatabaseRejection(label, operation, expectedError) {
      try {
        await prisma.$transaction(async (tx) => {
          await operation(tx);
          throw new Error(`UNEXPECTED_ACCEPTANCE:${label}`);
        });
      } catch (error) {
        if (error instanceof Error && expectedError.test(error.message)) return;
        if (
          error instanceof Error &&
          error.message === `UNEXPECTED_ACCEPTANCE:${label}`
        ) {
          throw new Error(
            `${label} was accepted by the database (transaction rolled back).`,
          );
        }
        const code =
          typeof error === "object" && error !== null && "code" in error
            ? String(error.code)
            : "unknown";
        throw new Error(`${label} failed with unexpected error code ${code}.`);
      }
    }

    await expectDatabaseRejection(
      "duplicate course slug",
      (tx) =>
        tx.course.create({
          data: {
            pathId: learningPath.id,
            slug: "fundamental-it-skills",
            title: "Duplicate",
            description: "Constraint check",
            order: 999,
          },
        }),
      /unique constraint|Course_pathId_slug_key/i,
    );
    await expectDatabaseRejection(
      "self prerequisite",
      (tx) =>
        tx.prerequisite.create({
          data: {
            targetLessonId: lessons[0].id,
            requiredLessonId: lessons[0].id,
          },
        }),
      /Prerequisite_no_self_reference|check constraint|Prerequisite cycle is not allowed/i,
    );
    await expectDatabaseRejection(
      "prerequisite cycle",
      (tx) =>
        tx.prerequisite.create({
          data: {
            targetLessonId: lessons[0].id,
            requiredLessonId: lessons.at(-1).id,
          },
        }),
      /Prerequisite cycle is not allowed/i,
    );
    console.log(
      "Database constraints verified: duplicate slug, self prerequisite, and cycle rejected.",
    );
  }
} catch (error) {
  console.error(
    error instanceof Error ? error.message : "Seed verification failed.",
  );
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
