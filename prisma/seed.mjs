import { access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { networkingQuestionBank } from "./networking-question-bank.mjs";
import { networkDiagnosticBank } from "./network-diagnostic-bank.mjs";
import { wirelessQuestionBank } from "./wireless-question-bank.mjs";
import { softwareQuestionBank } from "./software-question-bank.mjs";
import { virtualizationQuestionBank } from "./virtualization-question-bank.mjs";
import { linuxFirstStepsQuestionBank } from "./linux-first-steps-question-bank.mjs";
import { linuxPermissionsQuestionBank } from "./linux-permissions-question-bank.mjs";
import { linuxProcessesQuestionBank } from "./linux-processes-question-bank.mjs";
import { linuxPackagesQuestionBank } from "./linux-packages-question-bank.mjs";
import { linuxNetworkObservationQuestionBank } from "./linux-network-observation-question-bank.mjs";
import { linuxLogsQuestionBank } from "./linux-logs-question-bank.mjs";
import { linuxSshQuestionBank } from "./linux-ssh-question-bank.mjs";
import { linuxBashQuestionBank } from "./linux-bash-question-bank.mjs";
import { linuxTroubleshootingQuestionBank } from "./linux-troubleshooting-question-bank.mjs";
import { linuxHardeningQuestionBank } from "./linux-hardening-question-bank.mjs";
import { networkScopeQuestionBank } from "./network-scope-question-bank.mjs";
import { networkNatQuestionBank } from "./network-nat-question-bank.mjs";
import { networkProtocolsQuestionBank } from "./network-protocols-question-bank.mjs";
import { networkTlsQuestionBank } from "./network-tls-question-bank.mjs";
import { networkTimeQuestionBank } from "./network-time-question-bank.mjs";
import { networkStorageQuestionBank } from "./network-storage-question-bank.mjs";
import { networkWiresharkQuestionBank } from "./network-wireshark-question-bank.mjs";
import { securityFoundationsQuestionBank } from "./security-foundations-question-bank.mjs";
import { securityDefenseQuestionBank } from "./security-defense-question-bank.mjs";
import { securityIdentityQuestionBank } from "./security-identity-question-bank.mjs";
import { securityCryptographyQuestionBank } from "./security-cryptography-question-bank.mjs";
import { securityAttacksQuestionBank } from "./security-attacks-question-bank.mjs";
import { securityVulnerabilityQuestionBank } from "./security-vulnerability-question-bank.mjs";
import { securityDetectionQuestionBank } from "./security-detection-question-bank.mjs";
import { securityIncidentQuestionBank } from "./security-incident-question-bank.mjs";
import { securityForensicsQuestionBank } from "./security-forensics-question-bank.mjs";
import { securityThreatIntelligenceQuestionBank } from "./security-threat-intelligence-question-bank.mjs";
import { securityFrameworksQuestionBank } from "./security-frameworks-question-bank.mjs";
import { cloudFoundationsQuestionBank } from "./cloud-foundations-question-bank.mjs";
import { cloudStorageQuestionBank } from "./cloud-storage-question-bank.mjs";
import { cloudIdentityQuestionBank } from "./cloud-identity-question-bank.mjs";
import { cloudComputeQuestionBank } from "./cloud-compute-question-bank.mjs";
import { cloudIacQuestionBank } from "./cloud-iac-question-bank.mjs";
import { cloudProvidersQuestionBank } from "./cloud-providers-question-bank.mjs";
import { pythonFoundationsQuestionBank } from "./python-foundations-question-bank.mjs";
import { pythonFilesQuestionBank } from "./python-files-question-bank.mjs";
import { pythonJsonQuestionBank } from "./python-json-question-bank.mjs";
import { programmingBashQuestionBank } from "./programming-bash-question-bank.mjs";
import { programmingPowerShellQuestionBank } from "./programming-powershell-question-bank.mjs";
import { programmingJavaScriptQuestionBank } from "./programming-javascript-question-bank.mjs";
import {
  itQuestionBank,
  osQuestionBank,
} from "./foundation-question-banks.mjs";

const legacyNetworkScopeQuestionBank = networkScopeQuestionBank.filter((question) => !["net-scope-physical-logical-topology", "net-scope-arp-gateway-reply"].includes(question.key));
const topologyNetworkScopeQuestionBank = networkScopeQuestionBank.filter((question) => question.key !== "net-scope-arp-gateway-reply");
const legacyNetworkProtocolsQuestionBank = networkProtocolsQuestionBank.filter((question) => question.key !== "net-ports-tcp-udp-choice");
const legacyWirelessQuestionBank = wirelessQuestionBank.filter((question) => !["wireless-wpa-link-limit", "wireless-guest-public-choice"].includes(question.key));
const legacyLinuxHardeningQuestionBank = linuxHardeningQuestionBank.filter((question) => !["linux-harden-firewall-rule-match", "linux-harden-nat-vs-filter"].includes(question.key));

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const resourceReviewedAt = new Date("2026-11-20T00:00:00.000Z");

const courses = [
  {
    slug: "fundamental-it-skills",
    title: "Fundamental IT Skills",
    description:
      "Understand computer parts and practice methodical troubleshooting.",
    module: { slug: "computing-basics", title: "Computing Basics" },
    chapter: {
      slug: "hardware-and-troubleshooting",
      title: "Hardware and Troubleshooting",
    },
    lessons: [
      {
        slug: "hardware-and-troubleshooting",
        title: "Hardware and Troubleshooting",
        mdxPath: "content/lessons/it/hardware-and-troubleshooting.mdx",
        requiresExam: true,
        resources: [
          {
            key: "microsoft-device-information",
            title: "Microsoft Support: Find information about your Windows device",
            url: "https://support.microsoft.com/en-us/windows/experience/find-information-about-your-windows-device",
            kind: "SUPPORTING_READING",
            lastReviewedAt: new Date("2026-11-28T00:00:00.000Z"),
          },
          {
            key: "apple-system-information",
            title: "Apple Support: System Information User Guide",
            url: "https://support.apple.com/guide/system-information/system-information-syspr35536/mac",
            kind: "SUPPORTING_READING",
            lastReviewedAt: new Date("2026-11-28T00:00:00.000Z"),
          },
          {
            key: "ubuntu-hardware-information",
            title: "Ubuntu Help: Discover information about your system hardware",
            url: "https://help.ubuntu.com/stable/ubuntu-help/about-hardware.html.en",
            kind: "SUPPORTING_READING",
            lastReviewedAt: new Date("2026-11-28T00:00:00.000Z"),
          },
          {
            key: "ibm-storage",
            title: "IBM: What is data storage?",
            url: "https://www.ibm.com/think/topics/data-storage",
            kind: "BONUS_READING",
            lastReviewedAt: resourceReviewedAt,
          },
        ],
      },
    ],
  },
  {
    slug: "operating-systems",
    title: "Operating Systems",
    description:
      "Navigate files, terminals, and permissions before administering networks.",
    module: { slug: "os-basics", title: "Operating System Basics" },
    chapter: { slug: "files-and-permissions", title: "Files and Permissions" },
    lessons: [
      {
        slug: "files-and-permissions",
        title: "Files, Terminals, and Permissions",
        mdxPath: "content/lessons/os/files-and-permissions.mdx",
        requiresExam: true,
        requires: "hardware-and-troubleshooting",
        resources: [
          {
            key: "linux-files",
            title: "Ubuntu: The Linux command line for beginners",
            url: "https://ubuntu.com/desktop/docs/en/latest/tutorial/the-linux-command-line-for-beginners/",
            kind: "SUPPORTING_READING",
            lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
          },
        ],
      },
    ],
  },
  {
    slug: "networking-foundations",
    title: "Networking Foundations",
    description:
      "Build practical understanding of addresses, layers, devices, services, and TCP.",
    module: { slug: "network-basics", title: "Network Basics" },
    chapter: { slug: "how-networks-work", title: "How Networks Work" },
    lessons: [
      {
        slug: "ipv4-and-subnetting",
        title: "IPv4 Addresses and Subnetting",
        mdxPath: "content/lessons/networking/ipv4-and-subnetting.mdx",
        requires: "files-and-permissions",
        resources: [
          {
            key: "cloudflare-subnet",
            title: "Cloudflare: What is a subnet?",
            url: "https://www.cloudflare.com/en-in/learning/network-layer/what-is-a-subnet/",
            kind: "BONUS_READING",
            lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
          },
          {
            key: "powercert-subnet-video",
            title: "PowerCert: Subnet Mask Explained (start at 1:11)",
            url: "https://www.youtube.com/watch?v=s_Ntt6eTn94&t=71s",
            kind: "BONUS_VIDEO",
            lastReviewedAt: null,
          },
        ],
      },
      {
        slug: "osi-and-tcp-ip",
        title: "OSI and TCP/IP Models",
        mdxPath: "content/lessons/networking/osi-and-tcp-ip.mdx",
        requires: "ipv4-and-subnetting",
        resources: [
          {
            key: "cloudflare-osi",
            title: "Cloudflare: What is the OSI model?",
            url: "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/",
            kind: "BONUS_READING",
            lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
          },
        ],
      },
      {
        slug: "switches-and-routers",
        title: "Switches and Routers",
        mdxPath: "content/lessons/networking/switches-and-routers.mdx",
        requires: "osi-and-tcp-ip",
        resources: [
          {
            key: "cloudflare-router",
            title: "Cloudflare: What is a router?",
            url: "https://www.cloudflare.com/learning/network-layer/what-is-a-router/",
            kind: "BONUS_READING",
            lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
          },
        ],
      },
      {
        slug: "dns-and-dhcp",
        title: "DNS and DHCP",
        mdxPath: "content/lessons/networking/dns-and-dhcp.mdx",
        requires: "switches-and-routers",
        resources: [
          {
            key: "cloudflare-dns",
            title: "Cloudflare: What is DNS?",
            url: "https://www.cloudflare.com/learning/dns/what-is-dns/",
            kind: "BONUS_READING",
            lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
          },
          {
            key: "microsoft-dhcp",
            title: "Microsoft Learn: DHCP Server overview",
            url: "https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-top",
            kind: "BONUS_READING",
            lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
          },
        ],
      },
      {
        slug: "tcp-handshake",
        title: "The TCP Handshake",
        mdxPath: "content/lessons/networking/tcp-handshake.mdx",
        requires: "dns-and-dhcp",
        requiresExam: true,
        requiresLab: true,
        resources: [
          {
            key: "wireshark-docs",
            title: "Wireshark User's Guide",
            url: "https://www.wireshark.org/docs/wsug_html/",
            kind: "BONUS_READING",
            lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
          },
        ],
      },
    ],
  },
  {
    slug: "security-skills-and-knowledge",
    title: "Security Skills and Knowledge",
    description: "Start with security goals, assets, threats, vulnerabilities, risk, and practical controls.",
    module: { slug: "security-foundations", title: "Security Foundations" },
    chapter: { slug: "security-goals-and-risk", title: "Security Goals and Risk" },
    lessons: [{
      slug: "security-goals-and-risk",
      title: "Security Goals, Threats, and Risk",
      mdxPath: "content/lessons/security/security-goals-and-risk.mdx",
      requiresExam: true,
      resources: [
        { key: "nist-information-security-glossary", title: "NIST: Information security definition", url: "https://csrc.nist.gov/glossary/term/information_security", kind: "SUPPORTING_READING", lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        { key: "cisa-information-security", title: "CISA: Introduction to Information Security", url: "https://www.cisa.gov/sites/default/files/publications/infosecuritybasics.pdf", kind: "BONUS_READING", lastReviewedAt: new Date("2026-11-27T00:00:00.000Z") },
        { key: "nist-cybersecurity-basics", title: "NIST: Cybersecurity Basics", url: "https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics", kind: "BONUS_READING", lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      ],
    }],
  },
  {
    slug: "cloud-skills",
    title: "Cloud Skills",
    description: "Understand cloud service models, deployment choices, and shared security responsibility.",
    module: { slug: "cloud-foundations", title: "Cloud Foundations" },
    chapter: { slug: "cloud-services-and-shared-responsibility", title: "Cloud Services and Shared Responsibility" },
    lessons: [{
      slug: "cloud-services-and-shared-responsibility",
      title: "Cloud Services and Shared Responsibility",
      mdxPath: "content/lessons/cloud/cloud-services-and-shared-responsibility.mdx",
      requiresExam: true,
      resources: [
        { key: "microsoft-describe-cloud", title: "Microsoft Learn: Describe cloud computing", url: "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/", kind: "SUPPORTING_READING", lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        { key: "aws-cloud-types", title: "AWS: Types of cloud computing", url: "https://aws.amazon.com/types-of-cloud-computing/", kind: "BONUS_READING", lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      ],
    }],
  },
  {
    slug: "programming-for-security",
    title: "Programming for Security",
    description: "Learn to read, write, and check small programs using safe, invented security data.",
    module: { slug: "python-foundations", title: "Python Foundations" },
    chapter: { slug: "python-foundations-for-security", title: "Python Foundations for Security" },
    lessons: [{
      slug: "python-foundations-for-security",
      title: "Python Foundations for Security",
      mdxPath: "content/lessons/programming/python-foundations-for-security.mdx",
      requiresExam: true,
      resources: [
        { key: "python-official-tutorial", title: "Python: The Python Tutorial", url: "https://docs.python.org/3/tutorial/", kind: "SUPPORTING_READING", lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
        { key: "automate-python-basics", title: "Automate the Boring Stuff with Python, 3rd edition: Python Basics", url: "https://automatetheboringstuff.com/3e/chapter1.html", kind: "BONUS_READING", lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
      ],
    }],
  },
];

async function validateSeed() {
  const questionKeys = new Set();
  for (const bank of [itQuestionBank, osQuestionBank, networkingQuestionBank, networkDiagnosticBank, wirelessQuestionBank, softwareQuestionBank, virtualizationQuestionBank, linuxFirstStepsQuestionBank, linuxPermissionsQuestionBank, linuxProcessesQuestionBank, linuxPackagesQuestionBank, linuxNetworkObservationQuestionBank, linuxLogsQuestionBank, linuxSshQuestionBank, linuxBashQuestionBank, linuxTroubleshootingQuestionBank, linuxHardeningQuestionBank, networkScopeQuestionBank, networkNatQuestionBank, networkProtocolsQuestionBank, networkTlsQuestionBank, networkTimeQuestionBank, networkStorageQuestionBank, networkWiresharkQuestionBank, securityFoundationsQuestionBank, securityDefenseQuestionBank, securityIdentityQuestionBank, securityCryptographyQuestionBank, securityAttacksQuestionBank, securityVulnerabilityQuestionBank, securityDetectionQuestionBank, securityIncidentQuestionBank, securityForensicsQuestionBank, securityThreatIntelligenceQuestionBank, securityFrameworksQuestionBank, cloudFoundationsQuestionBank, cloudStorageQuestionBank, cloudIdentityQuestionBank, cloudComputeQuestionBank, cloudIacQuestionBank, cloudProvidersQuestionBank, pythonFoundationsQuestionBank, pythonFilesQuestionBank, pythonJsonQuestionBank, programmingBashQuestionBank, programmingPowerShellQuestionBank, programmingJavaScriptQuestionBank]) {
    if (bank.length < 10)
      throw new Error("Each chapter needs at least 10 exam questions.");
  }
  for (const question of [
    ...itQuestionBank,
    ...osQuestionBank,
    ...networkingQuestionBank,
    ...networkDiagnosticBank,
    ...wirelessQuestionBank,
    ...softwareQuestionBank,
    ...virtualizationQuestionBank,
    ...linuxFirstStepsQuestionBank,
    ...linuxPermissionsQuestionBank,
    ...linuxProcessesQuestionBank,
    ...linuxPackagesQuestionBank,
    ...linuxNetworkObservationQuestionBank,
    ...linuxLogsQuestionBank,
    ...linuxSshQuestionBank,
    ...linuxBashQuestionBank,
    ...linuxTroubleshootingQuestionBank,
    ...linuxHardeningQuestionBank,
    ...networkScopeQuestionBank,
    ...networkNatQuestionBank,
    ...networkProtocolsQuestionBank,
    ...networkTlsQuestionBank,
    ...networkTimeQuestionBank,
    ...networkStorageQuestionBank,
    ...networkWiresharkQuestionBank,
    ...securityFoundationsQuestionBank,
    ...securityDefenseQuestionBank,
    ...securityIdentityQuestionBank,
    ...securityCryptographyQuestionBank,
    ...securityAttacksQuestionBank,
    ...securityVulnerabilityQuestionBank,
    ...securityDetectionQuestionBank,
    ...securityIncidentQuestionBank,
    ...securityForensicsQuestionBank,
    ...securityThreatIntelligenceQuestionBank,
    ...securityFrameworksQuestionBank,
    ...cloudFoundationsQuestionBank,
    ...cloudStorageQuestionBank,
    ...cloudIdentityQuestionBank,
    ...cloudComputeQuestionBank,
    ...cloudIacQuestionBank,
    ...cloudProvidersQuestionBank,
    ...pythonFoundationsQuestionBank,
    ...pythonFilesQuestionBank,
    ...pythonJsonQuestionBank,
    ...programmingBashQuestionBank,
    ...programmingPowerShellQuestionBank,
    ...programmingJavaScriptQuestionBank,
  ]) {
    if (
      questionKeys.has(question.key) ||
      question.options.length !== 4 ||
      question.correctIndex < 0 ||
      question.correctIndex > 3 ||
      !question.explanation.trim()
    ) {
      throw new Error(`Invalid exam question: ${question.key}.`);
    }
    questionKeys.add(question.key);
  }
  const slugs = new Set();
  const paths = new Set();
  for (const course of courses) {
    for (const lesson of course.lessons) {
      if (slugs.has(lesson.slug) || paths.has(lesson.mdxPath)) {
        throw new Error("Seed lesson slugs and MDX paths must be unique.");
      }
      slugs.add(lesson.slug);
      paths.add(lesson.mdxPath);
      if (lesson.requires && !slugs.has(lesson.requires)) {
        throw new Error(
          `Missing or out-of-order prerequisite for ${lesson.slug}.`,
        );
      }
      await access(path.join(projectRoot, lesson.mdxPath));
      for (const resource of lesson.resources) {
        if (new URL(resource.url).protocol !== "https:") {
          throw new Error(`Resource for ${lesson.slug} must use HTTPS.`);
        }
      }
    }
  }
  await access(path.join(projectRoot, "content/lessons/it/wireless-connections.mdx"));
  await access(path.join(projectRoot, "content/lessons/it/software-basics.mdx"));
  await access(path.join(projectRoot, "content/lessons/it/virtualization-basics.mdx"));
  await access(path.join(projectRoot, "content/lessons/os/linux-first-steps.mdx"));
  await access(path.join(projectRoot, "content/lessons/os/linux-users-and-permissions.mdx"));
  await access(path.join(projectRoot, "content/lessons/os/linux-processes-and-services.mdx"));
  await access(path.join(projectRoot, "content/lessons/os/linux-packages-and-updates.mdx"));
  await access(path.join(projectRoot, "content/lessons/os/linux-network-observation.mdx"));
  await access(path.join(projectRoot, "content/lessons/os/linux-logs-and-journal.mdx"));
  await access(path.join(projectRoot, "content/lessons/os/linux-ssh-first-connection.mdx"));
  await access(path.join(projectRoot, "content/lessons/os/linux-bash-basics.mdx"));
  await access(path.join(projectRoot, "content/lessons/os/linux-troubleshooting.mdx"));
  await access(path.join(projectRoot, "content/lessons/os/linux-basic-hardening.mdx"));
  await access(path.join(projectRoot, "content/lessons/networking/network-scope-and-vlans.mdx"));
  await access(path.join(projectRoot, "content/lessons/networking/private-addressing-and-nat.mdx"));
  await access(path.join(projectRoot, "content/lessons/networking/protocols-and-ports.mdx"));
  await access(path.join(projectRoot, "content/lessons/networking/tls-and-https.mdx"));
  await access(path.join(projectRoot, "content/lessons/networking/network-time-synchronization.mdx"));
  await access(path.join(projectRoot, "content/lessons/networking/nas-and-san.mdx"));
  await access(path.join(projectRoot, "content/lessons/networking/wireshark-packet-observation.mdx"));
  await access(path.join(projectRoot, "content/lessons/security/defense-in-depth-and-zero-trust.mdx"));
  await access(path.join(projectRoot, "content/lessons/security/identity-and-access.mdx"));
  await access(path.join(projectRoot, "content/lessons/security/cryptography-basics.mdx"));
  await access(path.join(projectRoot, "content/lessons/security/common-attacks-and-malware.mdx"));
  await access(path.join(projectRoot, "content/lessons/security/vulnerability-management-basics.mdx"));
  await access(path.join(projectRoot, "content/lessons/security/security-detection-and-monitoring.mdx"));
  await access(path.join(projectRoot, "content/lessons/security/incident-response-basics.mdx"));
  await access(path.join(projectRoot, "content/lessons/security/digital-forensics-basics.mdx"));
  await access(path.join(projectRoot, "content/lessons/security/threat-intelligence-and-attack-basics.mdx"));
  await access(path.join(projectRoot, "content/lessons/security/security-frameworks-and-ethics.mdx"));
  await access(path.join(projectRoot, "content/lessons/cloud/cloud-storage-and-data-protection.mdx"));
  await access(path.join(projectRoot, "content/lessons/cloud/cloud-identity-and-access.mdx"));
  await access(path.join(projectRoot, "content/lessons/cloud/cloud-compute-and-serverless.mdx"));
  await access(path.join(projectRoot, "content/lessons/cloud/infrastructure-as-code-and-deployment.mdx"));
  await access(path.join(projectRoot, "content/lessons/cloud/cloud-providers-regions-and-service-choices.mdx"));
  await access(path.join(projectRoot, "content/lessons/programming/python-files-functions-and-safe-parsing.mdx"));
  await access(path.join(projectRoot, "content/lessons/programming/python-dictionaries-and-json.mdx"));
  await access(path.join(projectRoot, "content/lessons/programming/bash-scripting-for-security.mdx"));
  await access(path.join(projectRoot, "content/lessons/programming/powershell-scripting-for-security.mdx"));
  await access(path.join(projectRoot, "content/lessons/programming/javascript-data-and-safe-output.mdx"));
  return [...paths].length + 40;
}

const lessonCount = await validateSeed();
if (process.argv.includes("--dry-run")) {
  console.log(
    `Seed validated: ${courses.length} courses and ${lessonCount} lesson files. No database writes.`,
  );
  process.exit(0);
}

if (
  !process.env.DATABASE_URL ||
  process.env.DATABASE_URL.includes("USER:PASSWORD@HOST")
) {
  console.error(
    "Configure a development DATABASE_URL in .env.local before seeding.",
  );
  process.exit(1);
}

const prisma = new PrismaClient();
try {
  await prisma.$transaction(
    async (tx) => {
      const foundationPath = await tx.path.upsert({
        where: { slug: "cybersecurity-foundations" },
        update: {
          title: "Cybersecurity Foundations",
          level: "BEGINNER",
          order: 1,
        },
        create: {
          slug: "cybersecurity-foundations",
          title: "Cybersecurity Foundations",
          level: "BEGINNER",
          order: 1,
        },
      });

      const lessonIds = new Map();
      const courseIds = new Map();
      const chapterIds = new Map();
      const moduleIds = new Map();
      for (const [courseIndex, courseData] of courses.entries()) {
        const course = await tx.course.upsert({
          where: {
            pathId_slug: { pathId: foundationPath.id, slug: courseData.slug },
          },
          update: {
            title: courseData.title,
            description: courseData.description,
            order: courseIndex + 1,
            published: true,
          },
          create: {
            pathId: foundationPath.id,
            slug: courseData.slug,
            title: courseData.title,
            description: courseData.description,
            order: courseIndex + 1,
            published: true,
          },
        });
        courseIds.set(courseData.slug, course.id);
        const learningModule = await tx.module.upsert({
          where: {
            courseId_slug: {
              courseId: course.id,
              slug: courseData.module.slug,
            },
          },
          update: { title: courseData.module.title, order: 1 },
          create: {
            courseId: course.id,
            slug: courseData.module.slug,
            title: courseData.module.title,
            order: 1,
          },
        });
        moduleIds.set(courseData.slug, learningModule.id);
        const chapter = await tx.chapter.upsert({
          where: {
            moduleId_slug: {
              moduleId: learningModule.id,
              slug: courseData.chapter.slug,
            },
          },
          update: { title: courseData.chapter.title, order: 1 },
          create: {
            moduleId: learningModule.id,
            slug: courseData.chapter.slug,
            title: courseData.chapter.title,
            order: 1,
          },
        });
        chapterIds.set(courseData.slug, chapter.id);

        for (const [lessonIndex, lessonData] of courseData.lessons.entries()) {
          const lesson = await tx.lesson.upsert({
            where: {
              chapterId_slug: { chapterId: chapter.id, slug: lessonData.slug },
            },
            update: {
              title: lessonData.title,
              mdxPath: lessonData.mdxPath,
              order: lessonIndex + 1,
              published: true,
              requiresExam: lessonData.requiresExam ?? false,
              requiresLab: lessonData.requiresLab ?? false,
            },
            create: {
              chapterId: chapter.id,
              slug: lessonData.slug,
              title: lessonData.title,
              mdxPath: lessonData.mdxPath,
              order: lessonIndex + 1,
              published: true,
              requiresExam: lessonData.requiresExam ?? false,
              requiresLab: lessonData.requiresLab ?? false,
            },
          });
          lessonIds.set(lessonData.slug, lesson.id);
          if (lessonData.requires) {
            await tx.prerequisite.upsert({
              where: {
                targetLessonId_requiredLessonId: {
                  targetLessonId: lesson.id,
                  requiredLessonId: lessonIds.get(lessonData.requires),
                },
              },
              update: {},
              create: {
                targetLessonId: lesson.id,
                requiredLessonId: lessonIds.get(lessonData.requires),
              },
            });
          }
          for (const resource of lessonData.resources) {
            await tx.resource.upsert({
              where: {
                lessonId_key: { lessonId: lesson.id, key: resource.key },
              },
              update: {
                title: resource.title,
                url: resource.url,
                kind: resource.kind,
                lastReviewedAt: resource.lastReviewedAt,
              },
              create: { lessonId: lesson.id, ...resource },
            });
          }
        }
      }
      const wirelessChapter = await tx.chapter.upsert({
        where: {
          moduleId_slug: {
            moduleId: moduleIds.get("fundamental-it-skills"),
            slug: "wireless-connections",
          },
        },
        update: { title: "Wireless Connections", order: 2 },
        create: {
          moduleId: moduleIds.get("fundamental-it-skills"),
          slug: "wireless-connections",
          title: "Wireless Connections",
          order: 2,
        },
      });
      const wirelessLesson = await tx.lesson.upsert({
        where: {
          chapterId_slug: {
            chapterId: wirelessChapter.id,
            slug: "wireless-connections",
          },
        },
        update: {
          title: "Wi-Fi, Bluetooth, and NFC",
          mdxPath: "content/lessons/it/wireless-connections.mdx",
          order: 1,
          published: true,
          requiresExam: true,
        },
        create: {
          chapterId: wirelessChapter.id,
          slug: "wireless-connections",
          title: "Wi-Fi, Bluetooth, and NFC",
          mdxPath: "content/lessons/it/wireless-connections.mdx",
          order: 1,
          published: true,
          requiresExam: true,
        },
      });
      lessonIds.set("wireless-connections", wirelessLesson.id);
      await tx.prerequisite.upsert({
        where: {
          targetLessonId_requiredLessonId: {
            targetLessonId: wirelessLesson.id,
            requiredLessonId: lessonIds.get("hardware-and-troubleshooting"),
          },
        },
        update: {},
        create: {
          targetLessonId: wirelessLesson.id,
          requiredLessonId: lessonIds.get("hardware-and-troubleshooting"),
        },
      });
      const wirelessResources = [
        { key: "cisco-wifi-overview", title: "Cisco: What is Wi-Fi?", url: "https://www.cisco.com/site/us/en/learn/topics/networking/what-is-a-wi-fi-network.html", kind: "SUPPORTING_READING" },
        { key: "microsoft-bluetooth-pairing", title: "Microsoft: Pair a Bluetooth device in Windows", url: "https://support.microsoft.com/en-gb/windows/hardware/bluetooth/pair-a-bluetooth-device-in-windows", kind: "BONUS_READING" },
        { key: "nfc-forum-what-nfc-does", title: "NFC Forum: What NFC does", url: "https://nfc-forum.org/learn/what-nfc-does/", kind: "SUPPORTING_READING" },
      ];
      for (const resource of wirelessResources) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: wirelessLesson.id, key: resource.key } },
          update: { ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: wirelessLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const softwareChapter = await tx.chapter.upsert({
        where: {
          moduleId_slug: {
            moduleId: moduleIds.get("fundamental-it-skills"),
            slug: "software-basics",
          },
        },
        update: { title: "Software Basics", order: 3 },
        create: {
          moduleId: moduleIds.get("fundamental-it-skills"),
          slug: "software-basics",
          title: "Software Basics",
          order: 3,
        },
      });
      const softwareLesson = await tx.lesson.upsert({
        where: {
          chapterId_slug: { chapterId: softwareChapter.id, slug: "software-basics" },
        },
        update: {
          title: "Applications, Installation, and Updates",
          mdxPath: "content/lessons/it/software-basics.mdx",
          order: 1,
          published: true,
          requiresExam: true,
        },
        create: {
          chapterId: softwareChapter.id,
          slug: "software-basics",
          title: "Applications, Installation, and Updates",
          mdxPath: "content/lessons/it/software-basics.mdx",
          order: 1,
          published: true,
          requiresExam: true,
        },
      });
      lessonIds.set("software-basics", softwareLesson.id);
      await tx.prerequisite.upsert({
        where: {
          targetLessonId_requiredLessonId: {
            targetLessonId: softwareLesson.id,
            requiredLessonId: wirelessLesson.id,
          },
        },
        update: {},
        create: {
          targetLessonId: softwareLesson.id,
          requiredLessonId: wirelessLesson.id,
        },
      });
      const softwareResources = [
        { key: "microsoft-install-apps", title: "Microsoft: Install programs from online sources", url: "https://support.microsoft.com/en-us/windows/apps/how-to-install-programs-from-online-sources-on-windows", kind: "SUPPORTING_READING" },
        { key: "apple-download-apps", title: "Apple: Download apps on your Mac", url: "https://support.apple.com/guide/mac-help/download-apps-mchlgtd_apps01/mac", kind: "BONUS_READING" },
        { key: "acsc-software-updates", title: "Australian Cyber Security Centre: Keep software up to date", url: "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/keep-your-devices-and-software-up-to-date", kind: "SUPPORTING_READING" },
      ];
      for (const resource of softwareResources) {
        const reviewedAt = resource.key === "apple-download-apps"
          ? new Date("2026-11-27T00:00:00.000Z")
          : new Date("2026-11-29T00:00:00.000Z");
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: softwareLesson.id, key: resource.key } },
          update: { ...resource, lastReviewedAt: reviewedAt },
          create: { lessonId: softwareLesson.id, ...resource, lastReviewedAt: reviewedAt },
        });
      }
      const virtualizationChapter = await tx.chapter.upsert({
        where: {
          moduleId_slug: {
            moduleId: moduleIds.get("fundamental-it-skills"),
            slug: "virtualization-basics",
          },
        },
        update: { title: "Virtualization Basics", order: 4 },
        create: {
          moduleId: moduleIds.get("fundamental-it-skills"),
          slug: "virtualization-basics",
          title: "Virtualization Basics",
          order: 4,
        },
      });
      const virtualizationLesson = await tx.lesson.upsert({
        where: {
          chapterId_slug: { chapterId: virtualizationChapter.id, slug: "virtualization-basics" },
        },
        update: {
          title: "Virtual Machines and Hypervisors",
          mdxPath: "content/lessons/it/virtualization-basics.mdx",
          order: 1,
          published: true,
          requiresExam: true,
        },
        create: {
          chapterId: virtualizationChapter.id,
          slug: "virtualization-basics",
          title: "Virtual Machines and Hypervisors",
          mdxPath: "content/lessons/it/virtualization-basics.mdx",
          order: 1,
          published: true,
          requiresExam: true,
        },
      });
      lessonIds.set("virtualization-basics", virtualizationLesson.id);
      await tx.prerequisite.upsert({
        where: {
          targetLessonId_requiredLessonId: {
            targetLessonId: virtualizationLesson.id,
            requiredLessonId: softwareLesson.id,
          },
        },
        update: {},
        create: {
          targetLessonId: virtualizationLesson.id,
          requiredLessonId: softwareLesson.id,
        },
      });
      const virtualizationResources = [
        { key: "ibm-virtualization", title: "IBM: What is virtualization?", url: "https://www.ibm.com/think/topics/virtualization", kind: "SUPPORTING_READING" },
        { key: "oracle-virtualbox-vm", title: "Oracle VirtualBox 7.2: Creating a new virtual machine", url: "https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/create-vm.html", kind: "BONUS_READING" },
      ];
      for (const resource of virtualizationResources) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: virtualizationLesson.id, key: resource.key } },
          update: { ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: virtualizationLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const linuxChapter = await tx.chapter.upsert({
        where: {
          moduleId_slug: { moduleId: moduleIds.get("operating-systems"), slug: "linux-first-steps" },
        },
        update: { title: "Linux First Steps", order: 2 },
        create: {
          moduleId: moduleIds.get("operating-systems"),
          slug: "linux-first-steps",
          title: "Linux First Steps",
          order: 2,
        },
      });
      const linuxLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: linuxChapter.id, slug: "linux-first-steps" } },
        update: {
          title: "Inspect Files and Text in Linux",
          mdxPath: "content/lessons/os/linux-first-steps.mdx",
          order: 1,
          published: true,
          requiresExam: true,
        },
        create: {
          chapterId: linuxChapter.id,
          slug: "linux-first-steps",
          title: "Inspect Files and Text in Linux",
          mdxPath: "content/lessons/os/linux-first-steps.mdx",
          order: 1,
          published: true,
          requiresExam: true,
        },
      });
      lessonIds.set("linux-first-steps", linuxLesson.id);
      await tx.prerequisite.upsert({
        where: {
          targetLessonId_requiredLessonId: {
            targetLessonId: linuxLesson.id,
            requiredLessonId: lessonIds.get("files-and-permissions"),
          },
        },
        update: {},
        create: {
          targetLessonId: linuxLesson.id,
          requiredLessonId: lessonIds.get("files-and-permissions"),
        },
      });
      await tx.resource.upsert({
        where: { lessonId_key: { lessonId: linuxLesson.id, key: "ubuntu-cli-beginners" } },
        update: {
          title: "Ubuntu: The Linux command line for beginners",
          url: "https://ubuntu.com/desktop/docs/en/latest/tutorial/the-linux-command-line-for-beginners/",
          kind: "SUPPORTING_READING",
          lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
        },
        create: {
          lessonId: linuxLesson.id,
          key: "ubuntu-cli-beginners",
          title: "Ubuntu: The Linux command line for beginners",
          url: "https://ubuntu.com/desktop/docs/en/latest/tutorial/the-linux-command-line-for-beginners/",
          kind: "SUPPORTING_READING",
          lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
        },
      });
      const permissionsChapter = await tx.chapter.upsert({
        where: {
          moduleId_slug: { moduleId: moduleIds.get("operating-systems"), slug: "linux-users-and-permissions" },
        },
        update: { title: "Linux Users and Permissions", order: 3 },
        create: {
          moduleId: moduleIds.get("operating-systems"),
          slug: "linux-users-and-permissions",
          title: "Linux Users and Permissions",
          order: 3,
        },
      });
      const permissionsLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: permissionsChapter.id, slug: "linux-users-and-permissions" } },
        update: {
          title: "Users, Groups, and File Permissions",
          mdxPath: "content/lessons/os/linux-users-and-permissions.mdx",
          order: 1,
          published: true,
          requiresExam: true,
        },
        create: {
          chapterId: permissionsChapter.id,
          slug: "linux-users-and-permissions",
          title: "Users, Groups, and File Permissions",
          mdxPath: "content/lessons/os/linux-users-and-permissions.mdx",
          order: 1,
          published: true,
          requiresExam: true,
        },
      });
      lessonIds.set("linux-users-and-permissions", permissionsLesson.id);
      await tx.prerequisite.upsert({
        where: {
          targetLessonId_requiredLessonId: {
            targetLessonId: permissionsLesson.id,
            requiredLessonId: linuxLesson.id,
          },
        },
        update: {},
        create: {
          targetLessonId: permissionsLesson.id,
          requiredLessonId: linuxLesson.id,
        },
      });
      await tx.resource.upsert({
        where: { lessonId_key: { lessonId: permissionsLesson.id, key: "ubuntu-terminal-permissions" } },
        update: {
          title: "Ubuntu: Welcome to the terminal — users, groups, and permissions",
          url: "https://ubuntu.com/server/docs/tutorial/welcome-to-the-terminal/",
          kind: "SUPPORTING_READING",
          lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
        },
        create: {
          lessonId: permissionsLesson.id,
          key: "ubuntu-terminal-permissions",
          title: "Ubuntu: Welcome to the terminal — users, groups, and permissions",
          url: "https://ubuntu.com/server/docs/tutorial/welcome-to-the-terminal/",
          kind: "SUPPORTING_READING",
          lastReviewedAt: new Date("2026-11-29T00:00:00.000Z"),
        },
      });
      const processesChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("operating-systems"), slug: "linux-processes-and-services" } },
        update: { title: "Linux Processes and Services", order: 4 },
        create: { moduleId: moduleIds.get("operating-systems"), slug: "linux-processes-and-services", title: "Linux Processes and Services", order: 4 },
      });
      const processesLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: processesChapter.id, slug: "linux-processes-and-services" } },
        update: { title: "Processes and Services", mdxPath: "content/lessons/os/linux-processes-and-services.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: processesChapter.id, slug: "linux-processes-and-services", title: "Processes and Services", mdxPath: "content/lessons/os/linux-processes-and-services.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("linux-processes-and-services", processesLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: processesLesson.id, requiredLessonId: permissionsLesson.id } },
        update: {},
        create: { targetLessonId: processesLesson.id, requiredLessonId: permissionsLesson.id },
      });
      for (const resource of [
        { key: "ubuntu-ps-manual", title: "Ubuntu: ps manual", url: "https://manpages.ubuntu.com/manpages/noble/man1/ps.1.html", kind: "SUPPORTING_READING" },
        { key: "ubuntu-systemctl-manual", title: "Ubuntu: systemctl manual", url: "https://manpages.ubuntu.com/manpages/noble/man1/systemctl.1.html", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: processesLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: processesLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const packagesChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("operating-systems"), slug: "linux-packages-and-updates" } },
        update: { title: "Linux Packages and Updates", order: 5 },
        create: { moduleId: moduleIds.get("operating-systems"), slug: "linux-packages-and-updates", title: "Linux Packages and Updates", order: 5 },
      });
      const packagesLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: packagesChapter.id, slug: "linux-packages-and-updates" } },
        update: { title: "Packages and Updates", mdxPath: "content/lessons/os/linux-packages-and-updates.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: packagesChapter.id, slug: "linux-packages-and-updates", title: "Packages and Updates", mdxPath: "content/lessons/os/linux-packages-and-updates.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("linux-packages-and-updates", packagesLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: packagesLesson.id, requiredLessonId: processesLesson.id } },
        update: {},
        create: { targetLessonId: packagesLesson.id, requiredLessonId: processesLesson.id },
      });
      for (const resource of [
        { key: "ubuntu-managing-software", title: "Ubuntu: Managing your software", url: "https://ubuntu.com/server/docs/tutorial/managing-software/", kind: "SUPPORTING_READING" },
        { key: "ubuntu-package-management", title: "Ubuntu: Install and manage packages", url: "https://ubuntu.com/server/docs/how-to/software/package-management/", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: packagesLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: packagesLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const networkObservationChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("operating-systems"), slug: "linux-network-observation" } },
        update: { title: "Linux Network Observation", order: 6 },
        create: { moduleId: moduleIds.get("operating-systems"), slug: "linux-network-observation", title: "Linux Network Observation", order: 6 },
      });
      const networkObservationLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: networkObservationChapter.id, slug: "linux-network-observation" } },
        update: { title: "Observe a Linux Network", mdxPath: "content/lessons/os/linux-network-observation.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: networkObservationChapter.id, slug: "linux-network-observation", title: "Observe a Linux Network", mdxPath: "content/lessons/os/linux-network-observation.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("linux-network-observation", networkObservationLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: networkObservationLesson.id, requiredLessonId: packagesLesson.id } },
        update: {},
        create: { targetLessonId: networkObservationLesson.id, requiredLessonId: packagesLesson.id },
      });
      for (const resource of [
        { key: "ubuntu-configuring-networks", title: "Ubuntu: Configuring networks (inspection sections)", url: "https://ubuntu.com/server/docs/explanation/networking/configuring-networks/", kind: "SUPPORTING_READING" },
        { key: "ubuntu-network-key-concepts", title: "Ubuntu: Networking key concepts", url: "https://ubuntu.com/server/docs/explanation/networking/networking-key-concepts/", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: networkObservationLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: networkObservationLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const logsChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("operating-systems"), slug: "linux-logs-and-journal" } },
        update: { title: "Linux Logs and the Journal", order: 7 },
        create: { moduleId: moduleIds.get("operating-systems"), slug: "linux-logs-and-journal", title: "Linux Logs and the Journal", order: 7 },
      });
      const logsLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: logsChapter.id, slug: "linux-logs-and-journal" } },
        update: { title: "Read Linux Logs and the Journal", mdxPath: "content/lessons/os/linux-logs-and-journal.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: logsChapter.id, slug: "linux-logs-and-journal", title: "Read Linux Logs and the Journal", mdxPath: "content/lessons/os/linux-logs-and-journal.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("linux-logs-and-journal", logsLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: logsLesson.id, requiredLessonId: networkObservationLesson.id } },
        update: {},
        create: { targetLessonId: logsLesson.id, requiredLessonId: networkObservationLesson.id },
      });
      for (const resource of [
        { key: "ubuntu-log-tutorial", title: "Ubuntu: Viewing and monitoring log files", url: "https://ubuntu.com/tutorials/viewing-and-monitoring-log-files", kind: "SUPPORTING_READING" },
        { key: "ubuntu-journalctl-manual", title: "Ubuntu: journalctl manual", url: "https://manpages.ubuntu.com/manpages/noble/man1/journalctl.1.html", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: logsLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: logsLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const sshChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("operating-systems"), slug: "linux-ssh-first-connection" } },
        update: { title: "SSH: A Safe First Connection", order: 8 },
        create: { moduleId: moduleIds.get("operating-systems"), slug: "linux-ssh-first-connection", title: "SSH: A Safe First Connection", order: 8 },
      });
      const sshLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: sshChapter.id, slug: "linux-ssh-first-connection" } },
        update: { title: "SSH: A Safe First Connection", mdxPath: "content/lessons/os/linux-ssh-first-connection.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: sshChapter.id, slug: "linux-ssh-first-connection", title: "SSH: A Safe First Connection", mdxPath: "content/lessons/os/linux-ssh-first-connection.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("linux-ssh-first-connection", sshLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: sshLesson.id, requiredLessonId: logsLesson.id } },
        update: {},
        create: { targetLessonId: sshLesson.id, requiredLessonId: logsLesson.id },
      });
      for (const resource of [
        { key: "ubuntu-openssh-server", title: "Ubuntu: OpenSSH server", url: "https://ubuntu.com/server/docs/how-to/security/openssh-server/", kind: "SUPPORTING_READING" },
        { key: "ubuntu-ssh-client-manual", title: "Ubuntu: ssh client manual", url: "https://manpages.ubuntu.com/manpages/noble/man1/ssh.1.html", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: sshLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: sshLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const bashChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("operating-systems"), slug: "linux-bash-basics" } },
        update: { title: "Bash Basics", order: 9 },
        create: { moduleId: moduleIds.get("operating-systems"), slug: "linux-bash-basics", title: "Bash Basics", order: 9 },
      });
      const bashLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: bashChapter.id, slug: "linux-bash-basics" } },
        update: { title: "Bash Basics: Combine Commands Safely", mdxPath: "content/lessons/os/linux-bash-basics.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: bashChapter.id, slug: "linux-bash-basics", title: "Bash Basics: Combine Commands Safely", mdxPath: "content/lessons/os/linux-bash-basics.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("linux-bash-basics", bashLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: bashLesson.id, requiredLessonId: sshLesson.id } },
        update: {},
        create: { targetLessonId: bashLesson.id, requiredLessonId: sshLesson.id },
      });
      for (const resource of [
        { key: "ubuntu-cli-in-depth", title: "Ubuntu: The command line in depth", url: "https://ubuntu.com/server/docs/tutorial/cli-in-depth/", kind: "SUPPORTING_READING" },
        { key: "ubuntu-cli-cheatsheet", title: "Ubuntu: Command-line cheat sheet", url: "https://ubuntu.com/server/docs/reference/cli-cheatsheet/", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: bashLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: bashLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const troubleshootingChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("operating-systems"), slug: "linux-troubleshooting" } },
        update: { title: "Linux Troubleshooting", order: 10 },
        create: { moduleId: moduleIds.get("operating-systems"), slug: "linux-troubleshooting", title: "Linux Troubleshooting", order: 10 },
      });
      const troubleshootingLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: troubleshootingChapter.id, slug: "linux-troubleshooting" } },
        update: { title: "Linux Troubleshooting: Observe, Explain, Verify", mdxPath: "content/lessons/os/linux-troubleshooting.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: troubleshootingChapter.id, slug: "linux-troubleshooting", title: "Linux Troubleshooting: Observe, Explain, Verify", mdxPath: "content/lessons/os/linux-troubleshooting.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("linux-troubleshooting", troubleshootingLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: troubleshootingLesson.id, requiredLessonId: bashLesson.id } },
        update: {},
        create: { targetLessonId: troubleshootingLesson.id, requiredLessonId: bashLesson.id },
      });
      for (const resource of [
        { key: "serverspace-troubleshooting", title: "Serverspace: Linux Troubleshooting Guide (method sections only)", url: "https://serverspace.io/support/help/troubleshoot-and-resolve-problems-in-linux/", kind: "SUPPORTING_READING" },
        { key: "ubuntu-log-tutorial-troubleshooting", title: "Ubuntu: Viewing and monitoring log files", url: "https://ubuntu.com/tutorials/viewing-and-monitoring-log-files", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: troubleshootingLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: troubleshootingLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const hardeningChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("operating-systems"), slug: "linux-basic-hardening" } },
        update: { title: "Basic Linux Hardening", order: 11 },
        create: { moduleId: moduleIds.get("operating-systems"), slug: "linux-basic-hardening", title: "Basic Linux Hardening", order: 11 },
      });
      const hardeningLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: hardeningChapter.id, slug: "linux-basic-hardening" } },
        update: { title: "Basic Linux Hardening: A Safe Plan", mdxPath: "content/lessons/os/linux-basic-hardening.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: hardeningChapter.id, slug: "linux-basic-hardening", title: "Basic Linux Hardening: A Safe Plan", mdxPath: "content/lessons/os/linux-basic-hardening.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("linux-basic-hardening", hardeningLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: hardeningLesson.id, requiredLessonId: troubleshootingLesson.id } },
        update: {},
        create: { targetLessonId: hardeningLesson.id, requiredLessonId: troubleshootingLesson.id },
      });
      for (const resource of [
        { key: "ubuntu-security-suggestions", title: "Ubuntu: Security suggestions", url: "https://ubuntu.com/server/docs/explanation/security/security_suggestions/", kind: "SUPPORTING_READING" },
        { key: "ubuntu-security-introduction", title: "Ubuntu: Introduction to security", url: "https://ubuntu.com/server/docs/explanation/intro-to/security/", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: hardeningLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: hardeningLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const scopeChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("networking-foundations"), slug: "network-scope-and-vlans" } },
        update: { title: "LANs, WANs, WLANs, and VLANs", order: 2 },
        create: { moduleId: moduleIds.get("networking-foundations"), slug: "network-scope-and-vlans", title: "LANs, WANs, WLANs, and VLANs", order: 2 },
      });
      const scopeLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: scopeChapter.id, slug: "network-scope-and-vlans" } },
        update: { title: "LANs, WANs, WLANs, and VLANs: Draw the Boundaries", mdxPath: "content/lessons/networking/network-scope-and-vlans.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: scopeChapter.id, slug: "network-scope-and-vlans", title: "LANs, WANs, WLANs, and VLANs: Draw the Boundaries", mdxPath: "content/lessons/networking/network-scope-and-vlans.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("network-scope-and-vlans", scopeLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: scopeLesson.id, requiredLessonId: lessonIds.get("tcp-handshake") } },
        update: {},
        create: { targetLessonId: scopeLesson.id, requiredLessonId: lessonIds.get("tcp-handshake") },
      });
      for (const resource of [
        { key: "cloudflare-lan-scope", title: "Cloudflare: What is a LAN?", url: "https://www.cloudflare.com/learning/network-layer/what-is-a-lan/", kind: "SUPPORTING_READING" },
        { key: "cloudflare-wan-scope", title: "Cloudflare: What is a WAN?", url: "https://www.cloudflare.com/learning/network-layer/what-is-a-wan/", kind: "BONUS_READING" },
        { key: "cisco-vlan-scope", title: "Cisco: VLAN configuration guide (definition only)", url: "https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/vlan/vlan-configuration-guide/configure-vlan.html", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: scopeLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
          create: { lessonId: scopeLesson.id, ...resource, lastReviewedAt: new Date("2026-11-29T00:00:00.000Z") },
        });
      }
      const natChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("networking-foundations"), slug: "private-addressing-and-nat" } },
        update: { title: "Private Addressing and NAT", order: 3 },
        create: { moduleId: moduleIds.get("networking-foundations"), slug: "private-addressing-and-nat", title: "Private Addressing and NAT", order: 3 },
      });
      const natLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: natChapter.id, slug: "private-addressing-and-nat" } },
        update: { title: "Private Addresses and NAT: The Packet Journey", mdxPath: "content/lessons/networking/private-addressing-and-nat.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: natChapter.id, slug: "private-addressing-and-nat", title: "Private Addresses and NAT: The Packet Journey", mdxPath: "content/lessons/networking/private-addressing-and-nat.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("private-addressing-and-nat", natLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: natLesson.id, requiredLessonId: scopeLesson.id } },
        update: {},
        create: { targetLessonId: natLesson.id, requiredLessonId: scopeLesson.id },
      });
      for (const resource of [
        { key: "iana-private-addresses", title: "IANA: Private-use IP addresses", url: "https://www.iana.org/help/private-addresses", kind: "SUPPORTING_READING" },
        { key: "cisco-what-is-nat", title: "Cisco: What is NAT?", url: "https://www.cisco.com/site/us/en/learn/topics/networking/what-is-network-address-translation-nat.html", kind: "SUPPORTING_READING" },
        { key: "iana-ipv4-special", title: "IANA: IPv4 special-purpose address space", url: "https://www.iana.org/assignments/iana-ipv4-special-registry", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: natLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
          create: { lessonId: natLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        });
      }
      const portsChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("networking-foundations"), slug: "protocols-and-ports" } },
        update: { title: "Protocols and Ports", order: 4 },
        create: { moduleId: moduleIds.get("networking-foundations"), slug: "protocols-and-ports", title: "Protocols and Ports", order: 4 },
      });
      const portsLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: portsChapter.id, slug: "protocols-and-ports" } },
        update: { title: "Protocols and Ports: Finding the Right Service", mdxPath: "content/lessons/networking/protocols-and-ports.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: portsChapter.id, slug: "protocols-and-ports", title: "Protocols and Ports: Finding the Right Service", mdxPath: "content/lessons/networking/protocols-and-ports.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("protocols-and-ports", portsLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: portsLesson.id, requiredLessonId: natLesson.id } },
        update: {},
        create: { targetLessonId: portsLesson.id, requiredLessonId: natLesson.id },
      });
      for (const resource of [
        { key: "cloudflare-computer-port", title: "Cloudflare: What is a computer port?", url: "https://www.cloudflare.com/en-ca/learning/network-layer/what-is-a-computer-port/", kind: "SUPPORTING_READING" },
        { key: "mdn-http-overview", title: "MDN: Overview of HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview", kind: "SUPPORTING_READING" },
        { key: "iana-port-registry", title: "IANA: Service-name and port-number registry", url: "https://www.iana.org/assignments/service-names-port-numbers", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: portsLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
          create: { lessonId: portsLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        });
      }
      const tlsChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("networking-foundations"), slug: "tls-and-https" } },
        update: { title: "TLS and HTTPS", order: 5 },
        create: { moduleId: moduleIds.get("networking-foundations"), slug: "tls-and-https", title: "TLS and HTTPS", order: 5 },
      });
      const tlsLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: tlsChapter.id, slug: "tls-and-https" } },
        update: { title: "TLS and HTTPS: Trust the Connection", mdxPath: "content/lessons/networking/tls-and-https.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: tlsChapter.id, slug: "tls-and-https", title: "TLS and HTTPS: Trust the Connection", mdxPath: "content/lessons/networking/tls-and-https.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("tls-and-https", tlsLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: tlsLesson.id, requiredLessonId: portsLesson.id } },
        update: {},
        create: { targetLessonId: tlsLesson.id, requiredLessonId: portsLesson.id },
      });
      for (const resource of [
        { key: "mdn-tls", title: "MDN: Transport Layer Security", url: "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security", kind: "SUPPORTING_READING" },
        { key: "cloudflare-tls-handshake", title: "Cloudflare: What happens in a TLS handshake?", url: "https://www.cloudflare.com/en-gb/learning/ssl/what-happens-in-a-tls-handshake/", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: tlsLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
          create: { lessonId: tlsLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        });
      }
      const timeChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("networking-foundations"), slug: "network-time-synchronization" } },
        update: { title: "Network Time Synchronization", order: 6 },
        create: { moduleId: moduleIds.get("networking-foundations"), slug: "network-time-synchronization", title: "Network Time Synchronization", order: 6 },
      });
      const timeLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: timeChapter.id, slug: "network-time-synchronization" } },
        update: { title: "Network Time: Keep Clocks Useful", mdxPath: "content/lessons/networking/network-time-synchronization.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: timeChapter.id, slug: "network-time-synchronization", title: "Network Time: Keep Clocks Useful", mdxPath: "content/lessons/networking/network-time-synchronization.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("network-time-synchronization", timeLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: timeLesson.id, requiredLessonId: tlsLesson.id } },
        update: {},
        create: { targetLessonId: timeLesson.id, requiredLessonId: tlsLesson.id },
      });
      for (const resource of [
        { key: "ubuntu-time-intro", title: "Ubuntu: About time synchronization", url: "https://ubuntu.com/server/docs/explanation/networking/about-time-synchronisation/", kind: "SUPPORTING_READING" },
        { key: "ubuntu-chrony-status", title: "Ubuntu: Synchronize time using chrony", url: "https://ubuntu.com/server/docs/how-to/networking/chrony-client/", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: timeLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
          create: { lessonId: timeLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        });
      }
      const storageChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("networking-foundations"), slug: "nas-and-san" } },
        update: { title: "Network Storage: NAS and SAN", order: 7 },
        create: { moduleId: moduleIds.get("networking-foundations"), slug: "nas-and-san", title: "Network Storage: NAS and SAN", order: 7 },
      });
      const storageLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: storageChapter.id, slug: "nas-and-san" } },
        update: { title: "Network Storage: NAS and SAN", mdxPath: "content/lessons/networking/nas-and-san.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: storageChapter.id, slug: "nas-and-san", title: "Network Storage: NAS and SAN", mdxPath: "content/lessons/networking/nas-and-san.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("nas-and-san", storageLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: storageLesson.id, requiredLessonId: timeLesson.id } },
        update: {},
        create: { targetLessonId: storageLesson.id, requiredLessonId: timeLesson.id },
      });
      for (const resource of [
        { key: "redhat-nas", title: "Red Hat: What is network-attached storage?", url: "https://www.redhat.com/en/topics/data-storage/network-attached-storage", kind: "SUPPORTING_READING" },
        { key: "ibm-san-nas", title: "IBM: SAN vs. NAS", url: "https://www.ibm.com/think/topics/san-vs-nas", kind: "BONUS_READING" },
        { key: "ubuntu-nfs", title: "Ubuntu: Network File System", url: "https://ubuntu.com/server/docs/how-to/networking/install-nfs/", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: storageLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
          create: { lessonId: storageLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        });
      }
      const packetChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("networking-foundations"), slug: "wireshark-packet-observation" } },
        update: { title: "Guided Packet Observation", order: 8 },
        create: { moduleId: moduleIds.get("networking-foundations"), slug: "wireshark-packet-observation", title: "Guided Packet Observation", order: 8 },
      });
      const packetLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: packetChapter.id, slug: "wireshark-packet-observation" } },
        update: { title: "Observe Packets with Wireshark", mdxPath: "content/lessons/networking/wireshark-packet-observation.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: packetChapter.id, slug: "wireshark-packet-observation", title: "Observe Packets with Wireshark", mdxPath: "content/lessons/networking/wireshark-packet-observation.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("wireshark-packet-observation", packetLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: lessonIds.get("security-goals-and-risk"), requiredLessonId: packetLesson.id } },
        update: {},
        create: { targetLessonId: lessonIds.get("security-goals-and-risk"), requiredLessonId: packetLesson.id },
      });
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: packetLesson.id, requiredLessonId: storageLesson.id } },
        update: {},
        create: { targetLessonId: packetLesson.id, requiredLessonId: storageLesson.id },
      });
      for (const resource of [
        { key: "wireshark-open-capture", title: "Wireshark: Open Capture Files", url: "https://www.wireshark.org/docs/wsug_html_chunked/ChIOOpenSection", kind: "SUPPORTING_READING" },
        { key: "wireshark-display-filters", title: "Wireshark User's Guide: Filtering Packets While Viewing", url: "https://www.wireshark.org/docs/wsug_html_chunked/ChWorkDisplayFilterSection", kind: "SUPPORTING_READING" },
        { key: "wireshark-http-sample", title: "Wireshark SampleCaptures: HTTP", url: "https://wiki.wireshark.org/samplecaptures", kind: "BONUS_READING" },
      ]) {
        await tx.resource.upsert({
          where: { lessonId_key: { lessonId: packetLesson.id, key: resource.key } },
          update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
          create: { lessonId: packetLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        });
      }
      const defenseChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "defense-in-depth-and-zero-trust" } },
        update: { title: "Defense in Depth and Zero Trust", order: 2 },
        create: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "defense-in-depth-and-zero-trust", title: "Defense in Depth and Zero Trust", order: 2 },
      });
      const defenseLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: defenseChapter.id, slug: "defense-in-depth-and-zero-trust" } },
        update: { title: "Defense in Depth and Zero Trust", mdxPath: "content/lessons/security/defense-in-depth-and-zero-trust.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: defenseChapter.id, slug: "defense-in-depth-and-zero-trust", title: "Defense in Depth and Zero Trust", mdxPath: "content/lessons/security/defense-in-depth-and-zero-trust.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("defense-in-depth-and-zero-trust", defenseLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: defenseLesson.id, requiredLessonId: lessonIds.get("security-goals-and-risk") } },
        update: {},
        create: { targetLessonId: defenseLesson.id, requiredLessonId: lessonIds.get("security-goals-and-risk") },
      });
      for (const resource of [
        { key: "cloudflare-zero-trust", title: "Cloudflare: What is zero trust security?", url: "https://www.cloudflare.com/learning/zero-trust/what-is-zero-trust/", kind: "SUPPORTING_READING" },
        { key: "nist-defense-in-depth", title: "NIST: Defense in depth glossary", url: "https://csrc.nist.gov/glossary/term/defense_in_depth", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: defenseLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        create: { lessonId: defenseLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      });
      const identityChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "identity-and-access" } },
        update: { title: "Identity and Access", order: 3 },
        create: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "identity-and-access", title: "Identity and Access", order: 3 },
      });
      const identityLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: identityChapter.id, slug: "identity-and-access" } },
        update: { title: "Identity and Access", mdxPath: "content/lessons/security/identity-and-access.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: identityChapter.id, slug: "identity-and-access", title: "Identity and Access", mdxPath: "content/lessons/security/identity-and-access.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("identity-and-access", identityLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: identityLesson.id, requiredLessonId: defenseLesson.id } },
        update: {},
        create: { targetLessonId: identityLesson.id, requiredLessonId: defenseLesson.id },
      });
      for (const resource of [
        { key: "cloudflare-access-control", title: "Cloudflare: What is access control?", url: "https://www.cloudflare.com/learning/access-management/what-is-access-control/", kind: "SUPPORTING_READING", lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        { key: "cisa-mfa-tip-sheet", title: "CISA: MFA tip sheet", url: "https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-MFA-Tip-Sheet.pdf", kind: "BONUS_READING", lastReviewedAt: new Date("2026-11-27T00:00:00.000Z") },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: identityLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: resource.lastReviewedAt },
        create: { lessonId: identityLesson.id, ...resource },
      });
      const cryptoChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "cryptography-basics" } },
        update: { title: "Cryptography Basics", order: 4 },
        create: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "cryptography-basics", title: "Cryptography Basics", order: 4 },
      });
      const cryptoLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: cryptoChapter.id, slug: "cryptography-basics" } },
        update: { title: "Cryptography Basics", mdxPath: "content/lessons/security/cryptography-basics.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: cryptoChapter.id, slug: "cryptography-basics", title: "Cryptography Basics", mdxPath: "content/lessons/security/cryptography-basics.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("cryptography-basics", cryptoLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: cryptoLesson.id, requiredLessonId: identityLesson.id } },
        update: {},
        create: { targetLessonId: cryptoLesson.id, requiredLessonId: identityLesson.id },
      });
      for (const resource of [
        { key: "cloudflare-encryption", title: "Cloudflare: What is encryption?", url: "https://www.cloudflare.com/learning/ssl/what-is-encryption/", kind: "SUPPORTING_READING" },
        { key: "nist-cryptographic-hash", title: "NIST: Cryptographic hash function glossary", url: "https://csrc.nist.gov/glossary/term/cryptographic_hash_function", kind: "BONUS_READING" },
        { key: "cloudflare-ipsec", title: "Cloudflare: What is IPsec?", url: "https://www.cloudflare.com/en-gb/learning/network-layer/what-is-ipsec/", kind: "SUPPORTING_READING" },
        { key: "gnu-privacy-handbook", title: "GnuPG: GNU Privacy Handbook", url: "https://gnupg.org/gph/en/manual.html", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: cryptoLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        create: { lessonId: cryptoLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      });
      const attacksChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "common-attacks-and-malware" } },
        update: { title: "Common Attacks and Malware", order: 5 },
        create: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "common-attacks-and-malware", title: "Common Attacks and Malware", order: 5 },
      });
      const attacksLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: attacksChapter.id, slug: "common-attacks-and-malware" } },
        update: { title: "Common Attacks and Malware", mdxPath: "content/lessons/security/common-attacks-and-malware.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: attacksChapter.id, slug: "common-attacks-and-malware", title: "Common Attacks and Malware", mdxPath: "content/lessons/security/common-attacks-and-malware.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("common-attacks-and-malware", attacksLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: attacksLesson.id, requiredLessonId: cryptoLesson.id } },
        update: {},
        create: { targetLessonId: attacksLesson.id, requiredLessonId: cryptoLesson.id },
      });
      for (const resource of [
        { key: "cisa-phishing-tip-sheet", title: "CISA: Avoid phishing scams", url: "https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-Phishing-Tip-Sheet.pdf", kind: "SUPPORTING_READING", lastReviewedAt: "2026-11-27T00:00:00.000Z" },
        { key: "cloudflare-ddos", title: "Cloudflare: What is a DDoS attack?", url: "https://developers.cloudflare.com/learning-paths/prevent-ddos-attacks/concepts/ddos-attacks/", kind: "BONUS_READING", lastReviewedAt: "2026-12-02T00:00:00.000Z" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: attacksLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date(resource.lastReviewedAt) },
        create: { lessonId: attacksLesson.id, ...resource, lastReviewedAt: new Date(resource.lastReviewedAt) },
      });
      const vulnerabilityChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "vulnerability-management-basics" } },
        update: { title: "Vulnerability Management Basics", order: 6 },
        create: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "vulnerability-management-basics", title: "Vulnerability Management Basics", order: 6 },
      });
      const vulnerabilityLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: vulnerabilityChapter.id, slug: "vulnerability-management-basics" } },
        update: { title: "Vulnerability Management Basics", mdxPath: "content/lessons/security/vulnerability-management-basics.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: vulnerabilityChapter.id, slug: "vulnerability-management-basics", title: "Vulnerability Management Basics", mdxPath: "content/lessons/security/vulnerability-management-basics.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("vulnerability-management-basics", vulnerabilityLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: vulnerabilityLesson.id, requiredLessonId: attacksLesson.id } },
        update: {},
        create: { targetLessonId: vulnerabilityLesson.id, requiredLessonId: attacksLesson.id },
      });
      for (const resource of [
        { key: "cisa-vulnerability-guide", title: "CISA: Healthcare vulnerability mitigation guide", url: "https://www.cisa.gov/sites/default/files/2023-11/HPH-Sector-Mitigation-Guide-TLP-CLEAR_508c.pdf", kind: "SUPPORTING_READING", lastReviewedAt: "2026-11-27T00:00:00.000Z" },
        { key: "nist-patch-planning", title: "NIST: Enterprise patch management planning", url: "https://csrc.nist.gov/pubs/sp/800/40/r4/final", kind: "BONUS_READING", lastReviewedAt: "2026-12-02T00:00:00.000Z" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: vulnerabilityLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date(resource.lastReviewedAt) },
        create: { lessonId: vulnerabilityLesson.id, ...resource, lastReviewedAt: new Date(resource.lastReviewedAt) },
      });
      const detectionChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "security-detection-and-monitoring" } },
        update: { title: "Security Detection and Monitoring", order: 7 },
        create: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "security-detection-and-monitoring", title: "Security Detection and Monitoring", order: 7 },
      });
      const detectionLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: detectionChapter.id, slug: "security-detection-and-monitoring" } },
        update: { title: "Security Detection and Monitoring", mdxPath: "content/lessons/security/security-detection-and-monitoring.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: detectionChapter.id, slug: "security-detection-and-monitoring", title: "Security Detection and Monitoring", mdxPath: "content/lessons/security/security-detection-and-monitoring.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("security-detection-and-monitoring", detectionLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: detectionLesson.id, requiredLessonId: vulnerabilityLesson.id } },
        update: {},
        create: { targetLessonId: detectionLesson.id, requiredLessonId: vulnerabilityLesson.id },
      });
      for (const resource of [
        { key: "microsoft-siem-intro", title: "Microsoft: What is SIEM?", url: "https://www.microsoft.com/en-us/security/business/security-101/what-is-siem", kind: "SUPPORTING_READING" },
        { key: "cisco-ids-ips", title: "Cisco: Network intrusion IDS/IPS profile", url: "https://www.cisco.com/c/en/us/td/docs/security/cdo/multicloud-defense/user-guide/cisco-multicloud-defense-userguide/g-security-profiles/c-network-intrusion-ids-ips.html", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: detectionLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        create: { lessonId: detectionLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      });
      const incidentChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "incident-response-basics" } },
        update: { title: "Incident Response Basics", order: 8 },
        create: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "incident-response-basics", title: "Incident Response Basics", order: 8 },
      });
      const incidentLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: incidentChapter.id, slug: "incident-response-basics" } },
        update: { title: "Incident Response Basics", mdxPath: "content/lessons/security/incident-response-basics.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: incidentChapter.id, slug: "incident-response-basics", title: "Incident Response Basics", mdxPath: "content/lessons/security/incident-response-basics.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("incident-response-basics", incidentLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: incidentLesson.id, requiredLessonId: detectionLesson.id } },
        update: {},
        create: { targetLessonId: incidentLesson.id, requiredLessonId: detectionLesson.id },
      });
      for (const resource of [
        { key: "nist-incident-response-rev3", title: "NIST: Incident Response Recommendations, SP 800-61 Rev. 3", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final", kind: "SUPPORTING_READING", lastReviewedAt: "2026-12-02T00:00:00.000Z" },
        { key: "cisa-incident-playbooks", title: "CISA: Federal incident and vulnerability response playbooks", url: "https://www.cisa.gov/sites/default/files/2024-08/Federal_Government_Cybersecurity_Incident_and_Vulnerability_Response_Playbooks_508C.pdf", kind: "BONUS_READING", lastReviewedAt: "2026-11-27T00:00:00.000Z" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: incidentLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date(resource.lastReviewedAt) },
        create: { lessonId: incidentLesson.id, ...resource, lastReviewedAt: new Date(resource.lastReviewedAt) },
      });
      const forensicsChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "digital-forensics-basics" } },
        update: { title: "Digital Forensics Basics", order: 9 },
        create: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "digital-forensics-basics", title: "Digital Forensics Basics", order: 9 },
      });
      const forensicsLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: forensicsChapter.id, slug: "digital-forensics-basics" } },
        update: { title: "Digital Forensics Basics", mdxPath: "content/lessons/security/digital-forensics-basics.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: forensicsChapter.id, slug: "digital-forensics-basics", title: "Digital Forensics Basics", mdxPath: "content/lessons/security/digital-forensics-basics.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("digital-forensics-basics", forensicsLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: forensicsLesson.id, requiredLessonId: incidentLesson.id } },
        update: {},
        create: { targetLessonId: forensicsLesson.id, requiredLessonId: incidentLesson.id },
      });
      for (const resource of [
        { key: "nist-forensics-glossary", title: "NIST: Digital forensics glossary", url: "https://csrc.nist.gov/glossary/term/digital_forensics", kind: "SUPPORTING_READING" },
        { key: "nist-forensics-guide", title: "NIST: Guide to Integrating Forensic Techniques into Incident Response", url: "https://www.nist.gov/publications/guide-integrating-forensic-techniques-incident-response", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: forensicsLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        create: { lessonId: forensicsLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      });
      const intelligenceChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "threat-intelligence-and-attack-basics" } },
        update: { title: "Threat Intelligence and ATT&CK Basics", order: 10 },
        create: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "threat-intelligence-and-attack-basics", title: "Threat Intelligence and ATT&CK Basics", order: 10 },
      });
      const intelligenceLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: intelligenceChapter.id, slug: "threat-intelligence-and-attack-basics" } },
        update: { title: "Threat Intelligence and ATT&CK Basics", mdxPath: "content/lessons/security/threat-intelligence-and-attack-basics.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: intelligenceChapter.id, slug: "threat-intelligence-and-attack-basics", title: "Threat Intelligence and ATT&CK Basics", mdxPath: "content/lessons/security/threat-intelligence-and-attack-basics.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("threat-intelligence-and-attack-basics", intelligenceLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: intelligenceLesson.id, requiredLessonId: forensicsLesson.id } },
        update: {},
        create: { targetLessonId: intelligenceLesson.id, requiredLessonId: forensicsLesson.id },
      });
      for (const resource of [
        { key: "mitre-attack-get-started", title: "MITRE ATT&CK: Get Started", url: "https://attack.mitre.org/resources/", kind: "SUPPORTING_READING" },
        { key: "mitre-attack-create-account", title: "MITRE ATT&CK: Create Account (T1136)", url: "https://attack.mitre.org/techniques/T1136/", kind: "BONUS_READING" },
        { key: "mitre-attack-enterprise-matrix", title: "MITRE ATT&CK: Enterprise Matrix", url: "https://attack.mitre.org/matrices/enterprise/", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: intelligenceLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        create: { lessonId: intelligenceLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      });
      const frameworksChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "security-frameworks-and-ethics" } },
        update: { title: "Security Frameworks and Ethics", order: 11 },
        create: { moduleId: moduleIds.get("security-skills-and-knowledge"), slug: "security-frameworks-and-ethics", title: "Security Frameworks and Ethics", order: 11 },
      });
      const frameworksLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: frameworksChapter.id, slug: "security-frameworks-and-ethics" } },
        update: { title: "Security Frameworks and Ethics", mdxPath: "content/lessons/security/security-frameworks-and-ethics.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: frameworksChapter.id, slug: "security-frameworks-and-ethics", title: "Security Frameworks and Ethics", mdxPath: "content/lessons/security/security-frameworks-and-ethics.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("security-frameworks-and-ethics", frameworksLesson.id);
      const cloudStorageChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("cloud-skills"), slug: "cloud-storage-and-data-protection" } },
        update: { title: "Cloud Storage and Data Protection", order: 2 },
        create: { moduleId: moduleIds.get("cloud-skills"), slug: "cloud-storage-and-data-protection", title: "Cloud Storage and Data Protection", order: 2 },
      });
      const cloudStorageLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: cloudStorageChapter.id, slug: "cloud-storage-and-data-protection" } },
        update: { title: "Cloud Storage and Data Protection", mdxPath: "content/lessons/cloud/cloud-storage-and-data-protection.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: cloudStorageChapter.id, slug: "cloud-storage-and-data-protection", title: "Cloud Storage and Data Protection", mdxPath: "content/lessons/cloud/cloud-storage-and-data-protection.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("cloud-storage-and-data-protection", cloudStorageLesson.id);
      const cloudIdentityChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("cloud-skills"), slug: "cloud-identity-and-access" } },
        update: { title: "Cloud Identity and Access", order: 3 },
        create: { moduleId: moduleIds.get("cloud-skills"), slug: "cloud-identity-and-access", title: "Cloud Identity and Access", order: 3 },
      });
      const cloudIdentityLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: cloudIdentityChapter.id, slug: "cloud-identity-and-access" } },
        update: { title: "Cloud Identity and Access", mdxPath: "content/lessons/cloud/cloud-identity-and-access.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: cloudIdentityChapter.id, slug: "cloud-identity-and-access", title: "Cloud Identity and Access", mdxPath: "content/lessons/cloud/cloud-identity-and-access.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("cloud-identity-and-access", cloudIdentityLesson.id);
      const cloudComputeChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("cloud-skills"), slug: "cloud-compute-and-serverless" } },
        update: { title: "Cloud Compute and Serverless", order: 4 },
        create: { moduleId: moduleIds.get("cloud-skills"), slug: "cloud-compute-and-serverless", title: "Cloud Compute and Serverless", order: 4 },
      });
      const cloudComputeLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: cloudComputeChapter.id, slug: "cloud-compute-and-serverless" } },
        update: { title: "Cloud Compute and Serverless", mdxPath: "content/lessons/cloud/cloud-compute-and-serverless.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: cloudComputeChapter.id, slug: "cloud-compute-and-serverless", title: "Cloud Compute and Serverless", mdxPath: "content/lessons/cloud/cloud-compute-and-serverless.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("cloud-compute-and-serverless", cloudComputeLesson.id);
      const cloudIacChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("cloud-skills"), slug: "infrastructure-as-code-and-deployment" } },
        update: { title: "Infrastructure as Code and Deployment Flow", order: 5 },
        create: { moduleId: moduleIds.get("cloud-skills"), slug: "infrastructure-as-code-and-deployment", title: "Infrastructure as Code and Deployment Flow", order: 5 },
      });
      const cloudIacLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: cloudIacChapter.id, slug: "infrastructure-as-code-and-deployment" } },
        update: { title: "Infrastructure as Code and Deployment Flow", mdxPath: "content/lessons/cloud/infrastructure-as-code-and-deployment.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: cloudIacChapter.id, slug: "infrastructure-as-code-and-deployment", title: "Infrastructure as Code and Deployment Flow", mdxPath: "content/lessons/cloud/infrastructure-as-code-and-deployment.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("infrastructure-as-code-and-deployment", cloudIacLesson.id);
      const cloudProvidersChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("cloud-skills"), slug: "cloud-providers-regions-and-service-choices" } },
        update: { title: "Cloud Providers, Regions, and Service Choices", order: 6 },
        create: { moduleId: moduleIds.get("cloud-skills"), slug: "cloud-providers-regions-and-service-choices", title: "Cloud Providers, Regions, and Service Choices", order: 6 },
      });
      const cloudProvidersLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: cloudProvidersChapter.id, slug: "cloud-providers-regions-and-service-choices" } },
        update: { title: "Cloud Providers, Regions, and Service Choices", mdxPath: "content/lessons/cloud/cloud-providers-regions-and-service-choices.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: cloudProvidersChapter.id, slug: "cloud-providers-regions-and-service-choices", title: "Cloud Providers, Regions, and Service Choices", mdxPath: "content/lessons/cloud/cloud-providers-regions-and-service-choices.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("cloud-providers-regions-and-service-choices", cloudProvidersLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: lessonIds.get("python-foundations-for-security"), requiredLessonId: lessonIds.get("files-and-permissions") } },
        update: {},
        create: { targetLessonId: lessonIds.get("python-foundations-for-security"), requiredLessonId: lessonIds.get("files-and-permissions") },
      });
      await tx.prerequisite.deleteMany({
        where: { targetLessonId: lessonIds.get("python-foundations-for-security"), requiredLessonId: cloudProvidersLesson.id },
      });
      const pythonFilesChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("programming-for-security"), slug: "python-files-functions-and-safe-parsing" } },
        update: { title: "Python Files, Functions, and Safe Parsing", order: 2 },
        create: { moduleId: moduleIds.get("programming-for-security"), slug: "python-files-functions-and-safe-parsing", title: "Python Files, Functions, and Safe Parsing", order: 2 },
      });
      const pythonFilesLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: pythonFilesChapter.id, slug: "python-files-functions-and-safe-parsing" } },
        update: { title: "Python Files, Functions, and Safe Parsing", mdxPath: "content/lessons/programming/python-files-functions-and-safe-parsing.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: pythonFilesChapter.id, slug: "python-files-functions-and-safe-parsing", title: "Python Files, Functions, and Safe Parsing", mdxPath: "content/lessons/programming/python-files-functions-and-safe-parsing.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("python-files-functions-and-safe-parsing", pythonFilesLesson.id);
      const pythonJsonChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: moduleIds.get("programming-for-security"), slug: "python-dictionaries-and-json" } },
        update: { title: "Python Dictionaries and JSON", order: 3 },
        create: { moduleId: moduleIds.get("programming-for-security"), slug: "python-dictionaries-and-json", title: "Python Dictionaries and JSON", order: 3 },
      });
      const pythonJsonLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: pythonJsonChapter.id, slug: "python-dictionaries-and-json" } },
        update: { title: "Python Dictionaries and JSON", mdxPath: "content/lessons/programming/python-dictionaries-and-json.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: pythonJsonChapter.id, slug: "python-dictionaries-and-json", title: "Python Dictionaries and JSON", mdxPath: "content/lessons/programming/python-dictionaries-and-json.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("python-dictionaries-and-json", pythonJsonLesson.id);
      const bashProgrammingModule = await tx.module.upsert({
        where: { courseId_slug: { courseId: courseIds.get("programming-for-security"), slug: "bash-scripting" } },
        update: { title: "Bash Scripting", order: 2 },
        create: { courseId: courseIds.get("programming-for-security"), slug: "bash-scripting", title: "Bash Scripting", order: 2 },
      });
      const bashProgrammingChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: bashProgrammingModule.id, slug: "bash-scripting-for-security" } },
        update: { title: "Bash Scripting for Security", order: 1 },
        create: { moduleId: bashProgrammingModule.id, slug: "bash-scripting-for-security", title: "Bash Scripting for Security", order: 1 },
      });
      const bashProgrammingLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: bashProgrammingChapter.id, slug: "bash-scripting-for-security" } },
        update: { title: "Bash Scripting for Security", mdxPath: "content/lessons/programming/bash-scripting-for-security.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: bashProgrammingChapter.id, slug: "bash-scripting-for-security", title: "Bash Scripting for Security", mdxPath: "content/lessons/programming/bash-scripting-for-security.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("bash-scripting-for-security", bashProgrammingLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: bashProgrammingLesson.id, requiredLessonId: pythonJsonLesson.id } },
        update: {},
        create: { targetLessonId: bashProgrammingLesson.id, requiredLessonId: pythonJsonLesson.id },
      });
      for (const resource of [
        { key: "ubuntu-bash-scripting", title: "Ubuntu Wiki: Bash scripting for beginners", url: "https://wiki.ubuntu.com/Bash_scripting_for_beginners", kind: "SUPPORTING_READING" },
        { key: "gnu-bash-conditions", title: "GNU Bash Reference Manual: Conditional Expressions", url: "https://www.gnu.org/software/bash/manual/html_node/Bash-Conditional-Expressions.html", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: bashProgrammingLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
        create: { lessonId: bashProgrammingLesson.id, ...resource, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
      });
      const powerShellModule = await tx.module.upsert({
        where: { courseId_slug: { courseId: courseIds.get("programming-for-security"), slug: "powershell-scripting" } },
        update: { title: "PowerShell Scripting", order: 3 },
        create: { courseId: courseIds.get("programming-for-security"), slug: "powershell-scripting", title: "PowerShell Scripting", order: 3 },
      });
      const powerShellChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: powerShellModule.id, slug: "powershell-scripting-for-security" } },
        update: { title: "PowerShell Scripting for Security", order: 1 },
        create: { moduleId: powerShellModule.id, slug: "powershell-scripting-for-security", title: "PowerShell Scripting for Security", order: 1 },
      });
      const powerShellLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: powerShellChapter.id, slug: "powershell-scripting-for-security" } },
        update: { title: "PowerShell Scripting for Security", mdxPath: "content/lessons/programming/powershell-scripting-for-security.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: powerShellChapter.id, slug: "powershell-scripting-for-security", title: "PowerShell Scripting for Security", mdxPath: "content/lessons/programming/powershell-scripting-for-security.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("powershell-scripting-for-security", powerShellLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: powerShellLesson.id, requiredLessonId: bashProgrammingLesson.id } },
        update: {}, create: { targetLessonId: powerShellLesson.id, requiredLessonId: bashProgrammingLesson.id },
      });
      for (const resource of [
        { key: "microsoft-powershell-start", title: "Microsoft Learn: Getting started with PowerShell", url: "https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/01-getting-started", kind: "SUPPORTING_READING" },
        { key: "microsoft-powershell-policy", title: "Microsoft Learn: about_Execution_Policies", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: powerShellLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
        create: { lessonId: powerShellLesson.id, ...resource, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
      });
      const javaScriptModule = await tx.module.upsert({
        where: { courseId_slug: { courseId: courseIds.get("programming-for-security"), slug: "javascript-foundations" } },
        update: { title: "JavaScript Foundations", order: 4 },
        create: { courseId: courseIds.get("programming-for-security"), slug: "javascript-foundations", title: "JavaScript Foundations", order: 4 },
      });
      const javaScriptChapter = await tx.chapter.upsert({
        where: { moduleId_slug: { moduleId: javaScriptModule.id, slug: "javascript-data-and-safe-output" } },
        update: { title: "JavaScript Data and Safe Output", order: 1 },
        create: { moduleId: javaScriptModule.id, slug: "javascript-data-and-safe-output", title: "JavaScript Data and Safe Output", order: 1 },
      });
      const javaScriptLesson = await tx.lesson.upsert({
        where: { chapterId_slug: { chapterId: javaScriptChapter.id, slug: "javascript-data-and-safe-output" } },
        update: { title: "JavaScript Data and Safe Output", mdxPath: "content/lessons/programming/javascript-data-and-safe-output.mdx", order: 1, published: true, requiresExam: true },
        create: { chapterId: javaScriptChapter.id, slug: "javascript-data-and-safe-output", title: "JavaScript Data and Safe Output", mdxPath: "content/lessons/programming/javascript-data-and-safe-output.mdx", order: 1, published: true, requiresExam: true },
      });
      lessonIds.set("javascript-data-and-safe-output", javaScriptLesson.id);
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: javaScriptLesson.id, requiredLessonId: powerShellLesson.id } },
        update: {}, create: { targetLessonId: javaScriptLesson.id, requiredLessonId: powerShellLesson.id },
      });
      for (const resource of [
        { key: "mdn-javascript-fundamentals", title: "MDN: JavaScript fundamentals", url: "https://developer.mozilla.org/en-US/curriculum/core/javascript-fundamentals/", kind: "SUPPORTING_READING" },
        { key: "mdn-eval", title: "MDN: eval()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/eval", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: javaScriptLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
        create: { lessonId: javaScriptLesson.id, ...resource, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
      });
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: pythonJsonLesson.id, requiredLessonId: pythonFilesLesson.id } },
        update: {},
        create: { targetLessonId: pythonJsonLesson.id, requiredLessonId: pythonFilesLesson.id },
      });
      for (const resource of [
        { key: "python-dictionaries", title: "Python tutorial: Dictionaries", url: "https://docs.python.org/3/tutorial/datastructures.html#dictionaries", kind: "SUPPORTING_READING" },
        { key: "python-json-reference", title: "Python standard library: json", url: "https://docs.python.org/3/library/json.html", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: pythonJsonLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
        create: { lessonId: pythonJsonLesson.id, ...resource, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
      });
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: pythonFilesLesson.id, requiredLessonId: lessonIds.get("python-foundations-for-security") } },
        update: {},
        create: { targetLessonId: pythonFilesLesson.id, requiredLessonId: lessonIds.get("python-foundations-for-security") },
      });
      for (const resource of [
        { key: "python-reading-files", title: "Python tutorial: Reading and Writing Files", url: "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files", kind: "SUPPORTING_READING" },
        { key: "python-errors-exceptions", title: "Python tutorial: Errors and Exceptions", url: "https://docs.python.org/3/tutorial/errors.html", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: pythonFilesLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
        create: { lessonId: pythonFilesLesson.id, ...resource, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
      });
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: cloudProvidersLesson.id, requiredLessonId: cloudIacLesson.id } },
        update: {},
        create: { targetLessonId: cloudProvidersLesson.id, requiredLessonId: cloudIacLesson.id },
      });
      for (const resource of [
        { key: "microsoft-azure-architecture", title: "Microsoft Learn: Describe the core architectural components of Azure", url: "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/", kind: "SUPPORTING_READING" },
        { key: "aws-regions-zones", title: "AWS: Regions and Availability Zones", url: "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html", kind: "BONUS_READING" },
        { key: "google-geography-regions", title: "Google Cloud: Geography and regions", url: "https://docs.cloud.google.com/docs/geography-and-regions", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: cloudProvidersLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
        create: { lessonId: cloudProvidersLesson.id, ...resource, lastReviewedAt: new Date("2026-12-03T00:00:00.000Z") },
      });
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: cloudIacLesson.id, requiredLessonId: cloudComputeLesson.id } },
        update: {},
        create: { targetLessonId: cloudIacLesson.id, requiredLessonId: cloudComputeLesson.id },
      });
      for (const resource of [
        { key: "hashicorp-iac-intro", title: "HashiCorp: What is Infrastructure as Code with Terraform?", url: "https://developer.hashicorp.com/terraform/tutorials/aws-get-started/infrastructure-as-code", kind: "SUPPORTING_READING" },
        { key: "microsoft-bicep-fundamentals", title: "Microsoft Learn: Fundamentals of Bicep", url: "https://learn.microsoft.com/en-us/training/paths/fundamentals-bicep/", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: cloudIacLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        create: { lessonId: cloudIacLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      });
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: cloudComputeLesson.id, requiredLessonId: cloudIdentityLesson.id } },
        update: {},
        create: { targetLessonId: cloudComputeLesson.id, requiredLessonId: cloudIdentityLesson.id },
      });
      for (const resource of [
        { key: "microsoft-compute-services", title: "Microsoft Learn: Describe Azure compute services", url: "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/", kind: "SUPPORTING_READING" },
        { key: "google-serverless-intro", title: "Google Cloud: What is serverless computing?", url: "https://cloud.google.com/discover/what-is-serverless-computing", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: cloudComputeLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        create: { lessonId: cloudComputeLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      });
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: cloudIdentityLesson.id, requiredLessonId: cloudStorageLesson.id } },
        update: {},
        create: { targetLessonId: cloudIdentityLesson.id, requiredLessonId: cloudStorageLesson.id },
      });
      for (const resource of [
        { key: "microsoft-zero-trust-identities", title: "Microsoft Learn: Describe identities in Zero Trust", url: "https://learn.microsoft.com/en-us/training/modules/zero-trust-identities/", kind: "SUPPORTING_READING" },
        { key: "aws-least-privilege", title: "AWS IAM: Prepare for least-privilege permissions", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/getting-started-reduce-permissions.html", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: cloudIdentityLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        create: { lessonId: cloudIdentityLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      });
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: cloudStorageLesson.id, requiredLessonId: lessonIds.get("cloud-services-and-shared-responsibility") } },
        update: {},
        create: { targetLessonId: cloudStorageLesson.id, requiredLessonId: lessonIds.get("cloud-services-and-shared-responsibility") },
      });
      for (const resource of [
        { key: "google-cloud-storage-intro", title: "Google Cloud: What is cloud storage?", url: "https://cloud.google.com/learn/what-is-cloud-storage", kind: "SUPPORTING_READING" },
        { key: "microsoft-storage-services", title: "Microsoft Learn: Describe Azure storage services", url: "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: cloudStorageLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        create: { lessonId: cloudStorageLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      });
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: lessonIds.get("cloud-services-and-shared-responsibility"), requiredLessonId: frameworksLesson.id } },
        update: {},
        create: { targetLessonId: lessonIds.get("cloud-services-and-shared-responsibility"), requiredLessonId: frameworksLesson.id },
      });
      await tx.prerequisite.upsert({
        where: { targetLessonId_requiredLessonId: { targetLessonId: frameworksLesson.id, requiredLessonId: intelligenceLesson.id } },
        update: {},
        create: { targetLessonId: frameworksLesson.id, requiredLessonId: intelligenceLesson.id },
      });
      for (const resource of [
        { key: "nist-csf-faq", title: "NIST: Cybersecurity Framework frequently asked questions", url: "https://www.nist.gov/cyberframework/faqs", kind: "SUPPORTING_READING" },
        { key: "cis-controls-list", title: "CIS: Critical Security Controls list", url: "https://www.cisecurity.org/controls/cis-controls-list", kind: "BONUS_READING" },
      ]) await tx.resource.upsert({
        where: { lessonId_key: { lessonId: frameworksLesson.id, key: resource.key } },
        update: { title: resource.title, url: resource.url, kind: resource.kind, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
        create: { lessonId: frameworksLesson.id, ...resource, lastReviewedAt: new Date("2026-12-02T00:00:00.000Z") },
      });
      const routingLab = await tx.lab.upsert({
        where: { slug: "two-lan-routing" },
        update: {},
        create: {
          lessonId: lessonIds.get("tcp-handshake"),
          slug: "two-lan-routing",
          title: "Two-LAN routing in Packet Tracer",
          version: 1,
          required: true,
          published: true,
          rubric: {
            criteria: [
              {
                id: "topology",
                label:
                  "Two separate LANs have a PC and switch each, connected through one router.",
              },
              {
                id: "addresses",
                label:
                  "PCs and router interfaces use the specified addresses and /24 masks.",
              },
              {
                id: "gateways",
                label:
                  "Each PC uses the router interface in its own LAN as its default gateway.",
              },
              {
                id: "interfaces",
                label: "Both router interfaces are enabled and show up/up.",
              },
              {
                id: "local",
                label:
                  "Each PC can ping its own gateway; you saw successful replies.",
              },
              {
                id: "cross_lan",
                label:
                  "Each PC can ping the other LAN's PC; you saw successful replies.",
              },
            ],
          },
        },
      });
      const banks = [
        {
          courseSlug: "fundamental-it-skills",
          lessonSlug: "hardware-and-troubleshooting",
          bank: itQuestionBank,
        },
        {
          courseSlug: "operating-systems",
          lessonSlug: "files-and-permissions",
          bank: osQuestionBank,
        },
        {
          courseSlug: "networking-foundations",
          lessonSlug: "tcp-handshake",
          bank: networkingQuestionBank,
        },
        {
          courseSlug: "security-skills-and-knowledge",
          lessonSlug: "security-goals-and-risk",
          bank: securityFoundationsQuestionBank,
        },
        {
          courseSlug: "cloud-skills",
          lessonSlug: "cloud-services-and-shared-responsibility",
          bank: cloudFoundationsQuestionBank,
        },
        {
          courseSlug: "programming-for-security",
          lessonSlug: "python-foundations-for-security",
          bank: pythonFoundationsQuestionBank,
        },
      ];
      for (const { courseSlug, lessonSlug, bank } of banks) {
        const courseId = courseIds.get(courseSlug);
        const chapterId = chapterIds.get(courseSlug);
        const chapterExam = await tx.exam.upsert({
          where: { slug: `${courseSlug}-chapter` },
          update: {},
          create: {
            slug: `${courseSlug}-chapter`,
            title: `${courses.find((item) => item.slug === courseSlug).chapter.title} chapter exam`,
            scope: "CHAPTER",
            courseId,
            chapterId,
            version: 1,
            questionCount: 10,
            passThreshold: 80,
            published: true,
          },
        });
        const finalExam = await tx.exam.upsert({
          where: { slug: `${courseSlug}-final` },
          update: courseSlug === "fundamental-it-skills" ? { version: 5 } : courseSlug === "operating-systems" ? { version: 12, questionCount: 11 } : courseSlug === "networking-foundations" ? { version: 10 } : courseSlug === "security-skills-and-knowledge" ? { version: 11, questionCount: 11 } : courseSlug === "cloud-skills" ? { version: 6 } : courseSlug === "programming-for-security" ? { version: 6 } : {},
          create: {
            slug: `${courseSlug}-final`,
            title: `${courses.find((item) => item.slug === courseSlug).title} final exam`,
            scope: "COURSE",
            courseId,
            version: courseSlug === "fundamental-it-skills" ? 5 : courseSlug === "operating-systems" ? 12 : courseSlug === "networking-foundations" ? 10 : courseSlug === "security-skills-and-knowledge" ? 11 : courseSlug === "cloud-skills" ? 6 : courseSlug === "programming-for-security" ? 6 : 1,
            questionCount: courseSlug === "operating-systems" || courseSlug === "security-skills-and-knowledge" ? 11 : 10,
            passThreshold: 80,
            published: true,
          },
        });
        for (const questionData of bank) {
          const question = await tx.question.upsert({
            where: { key_version: { key: questionData.key, version: 1 } },
            update: {},
            create: {
              lessonId: lessonIds.get(lessonSlug),
              key: questionData.key,
              version: 1,
              objective: questionData.objective,
              prompt: questionData.prompt,
              explanation: questionData.explanation,
              active: true,
            },
          });
          for (const [index, optionText] of questionData.options.entries()) {
            await tx.answerOption.upsert({
              where: {
                questionId_order: { questionId: question.id, order: index + 1 },
              },
              update: {},
              create: {
                questionId: question.id,
                text: optionText,
                isCorrect: index === questionData.correctIndex,
                order: index + 1,
              },
            });
          }
          for (const examId of courseSlug === "fundamental-it-skills" ? [chapterExam.id] : [chapterExam.id, finalExam.id]) {
            await tx.examQuestion.upsert({
              where: { examId_questionId: { examId, questionId: question.id } },
              update: {},
              create: { examId, questionId: question.id },
            });
          }
          if (courseSlug === "fundamental-it-skills") {
            const finalQuestion = await tx.question.upsert({
              where: { key_version: { key: questionData.key, version: 2 } },
              update: {},
              create: {
                lessonId: lessonIds.get(lessonSlug),
                key: questionData.key,
                version: 2,
                objective: questionData.objective,
                prompt: questionData.prompt,
                explanation: questionData.explanation,
                active: true,
              },
            });
            for (const [index, optionText] of questionData.options.entries()) {
              await tx.answerOption.upsert({
                where: { questionId_order: { questionId: finalQuestion.id, order: index + 1 } },
                update: {},
                create: { questionId: finalQuestion.id, text: optionText, isCorrect: index === questionData.correctIndex, order: index + 1 },
              });
            }
            await tx.examQuestion.upsert({
              where: { examId_questionId: { examId: finalExam.id, questionId: finalQuestion.id } },
              update: {},
              create: { examId: finalExam.id, questionId: finalQuestion.id },
            });
          }
        }
        if (courseSlug === "networking-foundations") {
          await tx.examAttempt.updateMany({
            where: { lessonId: lessonIds.get("tcp-handshake"), examId: null },
            data: { examId: chapterExam.id },
          });
        }
      }
      const wirelessExam = await tx.exam.upsert({
        where: { slug: "fundamental-it-skills-wireless-chapter" },
        update: { version: 2, questionCount: 12 },
        create: {
          slug: "fundamental-it-skills-wireless-chapter",
          title: "Wireless Connections chapter exam",
          scope: "CHAPTER",
          courseId: courseIds.get("fundamental-it-skills"),
          chapterId: wirelessChapter.id,
          version: 2,
          questionCount: 12,
          passThreshold: 80,
          published: true,
        },
      });
      const itFinal = await tx.exam.findUniqueOrThrow({ where: { slug: "fundamental-it-skills-final" } });
      for (const questionData of legacyWirelessQuestionBank) {
        for (const version of [1, 2]) {
          const question = await tx.question.upsert({
            where: { key_version: { key: questionData.key, version } },
            update: {},
            create: {
              lessonId: wirelessLesson.id,
              key: questionData.key,
              version,
              objective: questionData.objective,
              prompt: questionData.prompt,
              explanation: questionData.explanation,
              active: true,
            },
          });
          for (const [index, optionText] of questionData.options.entries()) {
            await tx.answerOption.upsert({
              where: { questionId_order: { questionId: question.id, order: index + 1 } },
              update: {},
              create: { questionId: question.id, text: optionText, isCorrect: index === questionData.correctIndex, order: index + 1 },
            });
          }
          const examId = version === 1 ? wirelessExam.id : itFinal.id;
          await tx.examQuestion.upsert({
            where: { examId_questionId: { examId, questionId: question.id } },
            update: {},
            create: { examId, questionId: question.id },
          });
        }
      }
      const softwareExam = await tx.exam.upsert({
        where: { slug: "fundamental-it-skills-software-chapter" },
        update: {},
        create: {
          slug: "fundamental-it-skills-software-chapter",
          title: "Software Basics chapter exam",
          scope: "CHAPTER",
          courseId: courseIds.get("fundamental-it-skills"),
          chapterId: softwareChapter.id,
          version: 1,
          questionCount: 10,
          passThreshold: 80,
          published: true,
        },
      });
      async function linkQuestionBank(bank, lessonId, version, examId) {
        for (const questionData of bank) {
          const question = await tx.question.upsert({
            where: { key_version: { key: questionData.key, version } },
            update: {},
            create: {
              lessonId,
              key: questionData.key,
              version,
              objective: questionData.objective,
              prompt: questionData.prompt,
              explanation: questionData.explanation,
              active: true,
            },
          });
          for (const [index, optionText] of questionData.options.entries()) {
            await tx.answerOption.upsert({
              where: { questionId_order: { questionId: question.id, order: index + 1 } },
              update: {},
              create: {
                questionId: question.id,
                text: optionText,
                isCorrect: index === questionData.correctIndex,
                order: index + 1,
              },
            });
          }
          await tx.examQuestion.upsert({
            where: { examId_questionId: { examId, questionId: question.id } },
            update: {},
            create: { examId, questionId: question.id },
          });
        }
      }
      await linkQuestionBank(softwareQuestionBank, softwareLesson.id, 1, softwareExam.id);
      await linkQuestionBank(itQuestionBank, lessonIds.get("hardware-and-troubleshooting"), 3, itFinal.id);
      await linkQuestionBank(wirelessQuestionBank, wirelessLesson.id, 2, wirelessExam.id);
      await linkQuestionBank(legacyWirelessQuestionBank, wirelessLesson.id, 3, itFinal.id);
      await linkQuestionBank(softwareQuestionBank, softwareLesson.id, 3, itFinal.id);
      const virtualizationExam = await tx.exam.upsert({
        where: { slug: "fundamental-it-skills-virtualization-chapter" },
        update: {},
        create: {
          slug: "fundamental-it-skills-virtualization-chapter",
          title: "Virtualization Basics chapter exam",
          scope: "CHAPTER",
          courseId: courseIds.get("fundamental-it-skills"),
          chapterId: virtualizationChapter.id,
          version: 1,
          questionCount: 10,
          passThreshold: 80,
          published: true,
        },
      });
      await linkQuestionBank(virtualizationQuestionBank, virtualizationLesson.id, 1, virtualizationExam.id);
      await linkQuestionBank(itQuestionBank, lessonIds.get("hardware-and-troubleshooting"), 4, itFinal.id);
      await linkQuestionBank(legacyWirelessQuestionBank, wirelessLesson.id, 4, itFinal.id);
      await linkQuestionBank(softwareQuestionBank, softwareLesson.id, 4, itFinal.id);
      await linkQuestionBank(virtualizationQuestionBank, virtualizationLesson.id, 4, itFinal.id);
      await linkQuestionBank(itQuestionBank, lessonIds.get("hardware-and-troubleshooting"), 5, itFinal.id);
      await linkQuestionBank(wirelessQuestionBank, wirelessLesson.id, 5, itFinal.id);
      await linkQuestionBank(softwareQuestionBank, softwareLesson.id, 5, itFinal.id);
      await linkQuestionBank(virtualizationQuestionBank, virtualizationLesson.id, 5, itFinal.id);
      const linuxExam = await tx.exam.upsert({
        where: { slug: "operating-systems-linux-chapter" },
        update: {},
        create: {
          slug: "operating-systems-linux-chapter",
          title: "Linux First Steps chapter exam",
          scope: "CHAPTER",
          courseId: courseIds.get("operating-systems"),
          chapterId: linuxChapter.id,
          version: 1,
          questionCount: 10,
          passThreshold: 80,
          published: true,
        },
      });
      const osFinal = await tx.exam.findUniqueOrThrow({ where: { slug: "operating-systems-final" } });
      await linkQuestionBank(linuxFirstStepsQuestionBank, linuxLesson.id, 1, linuxExam.id);
      await linkQuestionBank(osQuestionBank, lessonIds.get("files-and-permissions"), 2, osFinal.id);
      await linkQuestionBank(linuxFirstStepsQuestionBank, linuxLesson.id, 2, osFinal.id);
      const permissionsExam = await tx.exam.upsert({
        where: { slug: "operating-systems-permissions-chapter" },
        update: {},
        create: {
          slug: "operating-systems-permissions-chapter",
          title: "Linux Users and Permissions chapter exam",
          scope: "CHAPTER",
          courseId: courseIds.get("operating-systems"),
          chapterId: permissionsChapter.id,
          version: 1,
          questionCount: 10,
          passThreshold: 80,
          published: true,
        },
      });
      await linkQuestionBank(linuxPermissionsQuestionBank, permissionsLesson.id, 1, permissionsExam.id);
      await linkQuestionBank(osQuestionBank, lessonIds.get("files-and-permissions"), 3, osFinal.id);
      await linkQuestionBank(linuxFirstStepsQuestionBank, linuxLesson.id, 3, osFinal.id);
      await linkQuestionBank(linuxPermissionsQuestionBank, permissionsLesson.id, 3, osFinal.id);
      const processesExam = await tx.exam.upsert({
        where: { slug: "operating-systems-processes-chapter" },
        update: {},
        create: { slug: "operating-systems-processes-chapter", title: "Linux Processes and Services chapter exam", scope: "CHAPTER", courseId: courseIds.get("operating-systems"), chapterId: processesChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(linuxProcessesQuestionBank, processesLesson.id, 1, processesExam.id);
      await linkQuestionBank(osQuestionBank, lessonIds.get("files-and-permissions"), 4, osFinal.id);
      await linkQuestionBank(linuxFirstStepsQuestionBank, linuxLesson.id, 4, osFinal.id);
      await linkQuestionBank(linuxPermissionsQuestionBank, permissionsLesson.id, 4, osFinal.id);
      await linkQuestionBank(linuxProcessesQuestionBank, processesLesson.id, 4, osFinal.id);
      const packagesExam = await tx.exam.upsert({
        where: { slug: "operating-systems-packages-chapter" },
        update: {},
        create: { slug: "operating-systems-packages-chapter", title: "Linux Packages and Updates chapter exam", scope: "CHAPTER", courseId: courseIds.get("operating-systems"), chapterId: packagesChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(linuxPackagesQuestionBank, packagesLesson.id, 1, packagesExam.id);
      await linkQuestionBank(osQuestionBank, lessonIds.get("files-and-permissions"), 5, osFinal.id);
      await linkQuestionBank(linuxFirstStepsQuestionBank, linuxLesson.id, 5, osFinal.id);
      await linkQuestionBank(linuxPermissionsQuestionBank, permissionsLesson.id, 5, osFinal.id);
      await linkQuestionBank(linuxProcessesQuestionBank, processesLesson.id, 5, osFinal.id);
      await linkQuestionBank(linuxPackagesQuestionBank, packagesLesson.id, 5, osFinal.id);
      const networkObservationExam = await tx.exam.upsert({
        where: { slug: "operating-systems-network-observation-chapter" },
        update: {},
        create: { slug: "operating-systems-network-observation-chapter", title: "Linux Network Observation chapter exam", scope: "CHAPTER", courseId: courseIds.get("operating-systems"), chapterId: networkObservationChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(linuxNetworkObservationQuestionBank, networkObservationLesson.id, 1, networkObservationExam.id);
      await linkQuestionBank(osQuestionBank, lessonIds.get("files-and-permissions"), 6, osFinal.id);
      await linkQuestionBank(linuxFirstStepsQuestionBank, linuxLesson.id, 6, osFinal.id);
      await linkQuestionBank(linuxPermissionsQuestionBank, permissionsLesson.id, 6, osFinal.id);
      await linkQuestionBank(linuxProcessesQuestionBank, processesLesson.id, 6, osFinal.id);
      await linkQuestionBank(linuxPackagesQuestionBank, packagesLesson.id, 6, osFinal.id);
      await linkQuestionBank(linuxNetworkObservationQuestionBank, networkObservationLesson.id, 6, osFinal.id);
      const logsExam = await tx.exam.upsert({
        where: { slug: "operating-systems-logs-chapter" },
        update: {},
        create: { slug: "operating-systems-logs-chapter", title: "Linux Logs and the Journal chapter exam", scope: "CHAPTER", courseId: courseIds.get("operating-systems"), chapterId: logsChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(linuxLogsQuestionBank, logsLesson.id, 1, logsExam.id);
      await linkQuestionBank(osQuestionBank, lessonIds.get("files-and-permissions"), 7, osFinal.id);
      await linkQuestionBank(linuxFirstStepsQuestionBank, linuxLesson.id, 7, osFinal.id);
      await linkQuestionBank(linuxPermissionsQuestionBank, permissionsLesson.id, 7, osFinal.id);
      await linkQuestionBank(linuxProcessesQuestionBank, processesLesson.id, 7, osFinal.id);
      await linkQuestionBank(linuxPackagesQuestionBank, packagesLesson.id, 7, osFinal.id);
      await linkQuestionBank(linuxNetworkObservationQuestionBank, networkObservationLesson.id, 7, osFinal.id);
      await linkQuestionBank(linuxLogsQuestionBank, logsLesson.id, 7, osFinal.id);
      const sshExam = await tx.exam.upsert({
        where: { slug: "operating-systems-ssh-chapter" },
        update: {},
        create: { slug: "operating-systems-ssh-chapter", title: "SSH: A Safe First Connection chapter exam", scope: "CHAPTER", courseId: courseIds.get("operating-systems"), chapterId: sshChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(linuxSshQuestionBank, sshLesson.id, 1, sshExam.id);
      await linkQuestionBank(osQuestionBank, lessonIds.get("files-and-permissions"), 8, osFinal.id);
      await linkQuestionBank(linuxFirstStepsQuestionBank, linuxLesson.id, 8, osFinal.id);
      await linkQuestionBank(linuxPermissionsQuestionBank, permissionsLesson.id, 8, osFinal.id);
      await linkQuestionBank(linuxProcessesQuestionBank, processesLesson.id, 8, osFinal.id);
      await linkQuestionBank(linuxPackagesQuestionBank, packagesLesson.id, 8, osFinal.id);
      await linkQuestionBank(linuxNetworkObservationQuestionBank, networkObservationLesson.id, 8, osFinal.id);
      await linkQuestionBank(linuxLogsQuestionBank, logsLesson.id, 8, osFinal.id);
      await linkQuestionBank(linuxSshQuestionBank, sshLesson.id, 8, osFinal.id);
      const bashExam = await tx.exam.upsert({
        where: { slug: "operating-systems-bash-chapter" },
        update: {},
        create: { slug: "operating-systems-bash-chapter", title: "Bash Basics chapter exam", scope: "CHAPTER", courseId: courseIds.get("operating-systems"), chapterId: bashChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(linuxBashQuestionBank, bashLesson.id, 1, bashExam.id);
      await linkQuestionBank(osQuestionBank, lessonIds.get("files-and-permissions"), 9, osFinal.id);
      await linkQuestionBank(linuxFirstStepsQuestionBank, linuxLesson.id, 9, osFinal.id);
      await linkQuestionBank(linuxPermissionsQuestionBank, permissionsLesson.id, 9, osFinal.id);
      await linkQuestionBank(linuxProcessesQuestionBank, processesLesson.id, 9, osFinal.id);
      await linkQuestionBank(linuxPackagesQuestionBank, packagesLesson.id, 9, osFinal.id);
      await linkQuestionBank(linuxNetworkObservationQuestionBank, networkObservationLesson.id, 9, osFinal.id);
      await linkQuestionBank(linuxLogsQuestionBank, logsLesson.id, 9, osFinal.id);
      await linkQuestionBank(linuxSshQuestionBank, sshLesson.id, 9, osFinal.id);
      await linkQuestionBank(linuxBashQuestionBank, bashLesson.id, 9, osFinal.id);
      const troubleshootingExam = await tx.exam.upsert({
        where: { slug: "operating-systems-troubleshooting-chapter" },
        update: {},
        create: { slug: "operating-systems-troubleshooting-chapter", title: "Linux Troubleshooting chapter exam", scope: "CHAPTER", courseId: courseIds.get("operating-systems"), chapterId: troubleshootingChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(linuxTroubleshootingQuestionBank, troubleshootingLesson.id, 1, troubleshootingExam.id);
      await linkQuestionBank(osQuestionBank, lessonIds.get("files-and-permissions"), 10, osFinal.id);
      await linkQuestionBank(linuxFirstStepsQuestionBank, linuxLesson.id, 10, osFinal.id);
      await linkQuestionBank(linuxPermissionsQuestionBank, permissionsLesson.id, 10, osFinal.id);
      await linkQuestionBank(linuxProcessesQuestionBank, processesLesson.id, 10, osFinal.id);
      await linkQuestionBank(linuxPackagesQuestionBank, packagesLesson.id, 10, osFinal.id);
      await linkQuestionBank(linuxNetworkObservationQuestionBank, networkObservationLesson.id, 10, osFinal.id);
      await linkQuestionBank(linuxLogsQuestionBank, logsLesson.id, 10, osFinal.id);
      await linkQuestionBank(linuxSshQuestionBank, sshLesson.id, 10, osFinal.id);
      await linkQuestionBank(linuxBashQuestionBank, bashLesson.id, 10, osFinal.id);
      await linkQuestionBank(linuxTroubleshootingQuestionBank, troubleshootingLesson.id, 10, osFinal.id);
      const hardeningExam = await tx.exam.upsert({
        where: { slug: "operating-systems-hardening-chapter" },
        update: { version: 2, questionCount: 12 },
        create: { slug: "operating-systems-hardening-chapter", title: "Basic Linux Hardening chapter exam", scope: "CHAPTER", courseId: courseIds.get("operating-systems"), chapterId: hardeningChapter.id, version: 2, questionCount: 12, passThreshold: 80, published: true },
      });
      await linkQuestionBank(legacyLinuxHardeningQuestionBank, hardeningLesson.id, 1, hardeningExam.id);
      await linkQuestionBank(linuxHardeningQuestionBank, hardeningLesson.id, 2, hardeningExam.id);
      for (const [bank, lessonId] of [
        [osQuestionBank, lessonIds.get("files-and-permissions")],
        [linuxFirstStepsQuestionBank, linuxLesson.id],
        [linuxPermissionsQuestionBank, permissionsLesson.id],
        [linuxProcessesQuestionBank, processesLesson.id],
        [linuxPackagesQuestionBank, packagesLesson.id],
        [linuxNetworkObservationQuestionBank, networkObservationLesson.id],
        [linuxLogsQuestionBank, logsLesson.id],
        [linuxSshQuestionBank, sshLesson.id],
        [linuxBashQuestionBank, bashLesson.id],
        [linuxTroubleshootingQuestionBank, troubleshootingLesson.id],
        [legacyLinuxHardeningQuestionBank, hardeningLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 11, osFinal.id);
      for (const [bank, lessonId] of [
        [osQuestionBank, lessonIds.get("files-and-permissions")],
        [linuxFirstStepsQuestionBank, linuxLesson.id],
        [linuxPermissionsQuestionBank, permissionsLesson.id],
        [linuxProcessesQuestionBank, processesLesson.id],
        [linuxPackagesQuestionBank, packagesLesson.id],
        [linuxNetworkObservationQuestionBank, networkObservationLesson.id],
        [linuxLogsQuestionBank, logsLesson.id],
        [linuxSshQuestionBank, sshLesson.id],
        [linuxBashQuestionBank, bashLesson.id],
        [linuxTroubleshootingQuestionBank, troubleshootingLesson.id],
        [linuxHardeningQuestionBank, hardeningLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 12, osFinal.id);
      const scopeExam = await tx.exam.upsert({
        where: { slug: "networking-scope-chapter" },
        update: { version: 3, questionCount: 12 },
        create: { slug: "networking-scope-chapter", title: "LANs, WANs, WLANs, and VLANs chapter exam", scope: "CHAPTER", courseId: courseIds.get("networking-foundations"), chapterId: scopeChapter.id, version: 3, questionCount: 12, passThreshold: 80, published: true },
      });
      const networkFinal = await tx.exam.findUniqueOrThrow({ where: { slug: "networking-foundations-final" } });
      await linkQuestionBank(legacyNetworkScopeQuestionBank, scopeLesson.id, 1, scopeExam.id);
      await linkQuestionBank(topologyNetworkScopeQuestionBank, scopeLesson.id, 2, scopeExam.id);
      await linkQuestionBank(networkScopeQuestionBank, scopeLesson.id, 3, scopeExam.id);
      await linkQuestionBank(networkingQuestionBank, lessonIds.get("tcp-handshake"), 2, networkFinal.id);
      await linkQuestionBank(legacyNetworkScopeQuestionBank, scopeLesson.id, 2, networkFinal.id);
      const natExam = await tx.exam.upsert({
        where: { slug: "networking-nat-chapter" },
        update: {},
        create: { slug: "networking-nat-chapter", title: "Private Addressing and NAT chapter exam", scope: "CHAPTER", courseId: courseIds.get("networking-foundations"), chapterId: natChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(networkNatQuestionBank, natLesson.id, 1, natExam.id);
      await linkQuestionBank(networkingQuestionBank, lessonIds.get("tcp-handshake"), 3, networkFinal.id);
      await linkQuestionBank(legacyNetworkScopeQuestionBank, scopeLesson.id, 3, networkFinal.id);
      await linkQuestionBank(networkNatQuestionBank, natLesson.id, 3, networkFinal.id);
      const portsExam = await tx.exam.upsert({
        where: { slug: "networking-protocols-chapter" },
        update: { version: 2, questionCount: 11 },
        create: { slug: "networking-protocols-chapter", title: "Protocols and Ports chapter exam", scope: "CHAPTER", courseId: courseIds.get("networking-foundations"), chapterId: portsChapter.id, version: 2, questionCount: 11, passThreshold: 80, published: true },
      });
      await linkQuestionBank(legacyNetworkProtocolsQuestionBank, portsLesson.id, 1, portsExam.id);
      await linkQuestionBank(networkProtocolsQuestionBank, portsLesson.id, 2, portsExam.id);
      for (const [bank, lessonId] of [
        [networkingQuestionBank, lessonIds.get("tcp-handshake")],
        [legacyNetworkScopeQuestionBank, scopeLesson.id],
        [networkNatQuestionBank, natLesson.id],
        [legacyNetworkProtocolsQuestionBank, portsLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 4, networkFinal.id);
      const tlsExam = await tx.exam.upsert({
        where: { slug: "networking-tls-chapter" },
        update: {},
        create: { slug: "networking-tls-chapter", title: "TLS and HTTPS chapter exam", scope: "CHAPTER", courseId: courseIds.get("networking-foundations"), chapterId: tlsChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(networkTlsQuestionBank, tlsLesson.id, 1, tlsExam.id);
      for (const [bank, lessonId] of [
        [networkingQuestionBank, lessonIds.get("tcp-handshake")],
        [legacyNetworkScopeQuestionBank, scopeLesson.id],
        [networkNatQuestionBank, natLesson.id],
        [legacyNetworkProtocolsQuestionBank, portsLesson.id],
        [networkTlsQuestionBank, tlsLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 5, networkFinal.id);
      const timeExam = await tx.exam.upsert({
        where: { slug: "networking-time-chapter" },
        update: {},
        create: { slug: "networking-time-chapter", title: "Network Time Synchronization chapter exam", scope: "CHAPTER", courseId: courseIds.get("networking-foundations"), chapterId: timeChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(networkTimeQuestionBank, timeLesson.id, 1, timeExam.id);
      for (const [bank, lessonId] of [
        [networkingQuestionBank, lessonIds.get("tcp-handshake")],
        [legacyNetworkScopeQuestionBank, scopeLesson.id],
        [networkNatQuestionBank, natLesson.id],
        [legacyNetworkProtocolsQuestionBank, portsLesson.id],
        [networkTlsQuestionBank, tlsLesson.id],
        [networkTimeQuestionBank, timeLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 6, networkFinal.id);
      const storageExam = await tx.exam.upsert({
        where: { slug: "networking-storage-chapter" },
        update: {},
        create: { slug: "networking-storage-chapter", title: "Network Storage: NAS and SAN chapter exam", scope: "CHAPTER", courseId: courseIds.get("networking-foundations"), chapterId: storageChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(networkStorageQuestionBank, storageLesson.id, 1, storageExam.id);
      for (const [bank, lessonId] of [
        [networkingQuestionBank, lessonIds.get("tcp-handshake")],
        [legacyNetworkScopeQuestionBank, scopeLesson.id],
        [networkNatQuestionBank, natLesson.id],
        [legacyNetworkProtocolsQuestionBank, portsLesson.id],
        [networkTlsQuestionBank, tlsLesson.id],
        [networkTimeQuestionBank, timeLesson.id],
        [networkStorageQuestionBank, storageLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 7, networkFinal.id);
      const packetExam = await tx.exam.upsert({
        where: { slug: "networking-packet-observation-chapter" },
        update: {},
        create: { slug: "networking-packet-observation-chapter", title: "Guided Packet Observation chapter exam", scope: "CHAPTER", courseId: courseIds.get("networking-foundations"), chapterId: packetChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(networkWiresharkQuestionBank, packetLesson.id, 1, packetExam.id);
      for (const [bank, lessonId] of [
        [networkingQuestionBank, lessonIds.get("tcp-handshake")],
        [legacyNetworkScopeQuestionBank, scopeLesson.id],
        [networkNatQuestionBank, natLesson.id],
        [legacyNetworkProtocolsQuestionBank, portsLesson.id],
        [networkTlsQuestionBank, tlsLesson.id],
        [networkTimeQuestionBank, timeLesson.id],
        [networkStorageQuestionBank, storageLesson.id],
        [networkWiresharkQuestionBank, packetLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 8, networkFinal.id);
      for (const [bank, lessonId] of [
        [networkingQuestionBank, lessonIds.get("tcp-handshake")],
        [topologyNetworkScopeQuestionBank, scopeLesson.id],
        [networkNatQuestionBank, natLesson.id],
        [legacyNetworkProtocolsQuestionBank, portsLesson.id],
        [networkTlsQuestionBank, tlsLesson.id],
        [networkTimeQuestionBank, timeLesson.id],
        [networkStorageQuestionBank, storageLesson.id],
        [networkWiresharkQuestionBank, packetLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 9, networkFinal.id);
      for (const [bank, lessonId] of [
        [networkingQuestionBank, lessonIds.get("tcp-handshake")],
        [networkScopeQuestionBank, scopeLesson.id],
        [networkNatQuestionBank, natLesson.id],
        [networkProtocolsQuestionBank, portsLesson.id],
        [networkTlsQuestionBank, tlsLesson.id],
        [networkTimeQuestionBank, timeLesson.id],
        [networkStorageQuestionBank, storageLesson.id],
        [networkWiresharkQuestionBank, packetLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 10, networkFinal.id);
      const defenseExam = await tx.exam.upsert({
        where: { slug: "security-defense-chapter" },
        update: {},
        create: { slug: "security-defense-chapter", title: "Defense in Depth and Zero Trust chapter exam", scope: "CHAPTER", courseId: courseIds.get("security-skills-and-knowledge"), chapterId: defenseChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(securityDefenseQuestionBank, defenseLesson.id, 1, defenseExam.id);
      const securityFinal = await tx.exam.findUniqueOrThrow({ where: { slug: "security-skills-and-knowledge-final" } });
      await linkQuestionBank(securityFoundationsQuestionBank, lessonIds.get("security-goals-and-risk"), 2, securityFinal.id);
      await linkQuestionBank(securityDefenseQuestionBank, defenseLesson.id, 2, securityFinal.id);
      const identityExam = await tx.exam.upsert({
        where: { slug: "security-identity-chapter" },
        update: {},
        create: { slug: "security-identity-chapter", title: "Identity and Access chapter exam", scope: "CHAPTER", courseId: courseIds.get("security-skills-and-knowledge"), chapterId: identityChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(securityIdentityQuestionBank, identityLesson.id, 1, identityExam.id);
      for (const [bank, lessonId] of [
        [securityFoundationsQuestionBank, lessonIds.get("security-goals-and-risk")],
        [securityDefenseQuestionBank, defenseLesson.id],
        [securityIdentityQuestionBank, identityLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 3, securityFinal.id);
      const cryptoExam = await tx.exam.upsert({
        where: { slug: "security-cryptography-chapter" },
        update: {},
        create: { slug: "security-cryptography-chapter", title: "Cryptography Basics chapter exam", scope: "CHAPTER", courseId: courseIds.get("security-skills-and-knowledge"), chapterId: cryptoChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(securityCryptographyQuestionBank, cryptoLesson.id, 1, cryptoExam.id);
      for (const [bank, lessonId] of [
        [securityFoundationsQuestionBank, lessonIds.get("security-goals-and-risk")],
        [securityDefenseQuestionBank, defenseLesson.id],
        [securityIdentityQuestionBank, identityLesson.id],
        [securityCryptographyQuestionBank, cryptoLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 4, securityFinal.id);
      const attacksExam = await tx.exam.upsert({
        where: { slug: "security-attacks-chapter" },
        update: {},
        create: { slug: "security-attacks-chapter", title: "Common Attacks and Malware chapter exam", scope: "CHAPTER", courseId: courseIds.get("security-skills-and-knowledge"), chapterId: attacksChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(securityAttacksQuestionBank, attacksLesson.id, 1, attacksExam.id);
      for (const [bank, lessonId] of [
        [securityFoundationsQuestionBank, lessonIds.get("security-goals-and-risk")],
        [securityDefenseQuestionBank, defenseLesson.id],
        [securityIdentityQuestionBank, identityLesson.id],
        [securityCryptographyQuestionBank, cryptoLesson.id],
        [securityAttacksQuestionBank, attacksLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 5, securityFinal.id);
      const vulnerabilityExam = await tx.exam.upsert({
        where: { slug: "security-vulnerability-chapter" },
        update: {},
        create: { slug: "security-vulnerability-chapter", title: "Vulnerability Management Basics chapter exam", scope: "CHAPTER", courseId: courseIds.get("security-skills-and-knowledge"), chapterId: vulnerabilityChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(securityVulnerabilityQuestionBank, vulnerabilityLesson.id, 1, vulnerabilityExam.id);
      for (const [bank, lessonId] of [
        [securityFoundationsQuestionBank, lessonIds.get("security-goals-and-risk")],
        [securityDefenseQuestionBank, defenseLesson.id],
        [securityIdentityQuestionBank, identityLesson.id],
        [securityCryptographyQuestionBank, cryptoLesson.id],
        [securityAttacksQuestionBank, attacksLesson.id],
        [securityVulnerabilityQuestionBank, vulnerabilityLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 6, securityFinal.id);
      const detectionExam = await tx.exam.upsert({
        where: { slug: "security-detection-chapter" },
        update: {},
        create: { slug: "security-detection-chapter", title: "Security Detection and Monitoring chapter exam", scope: "CHAPTER", courseId: courseIds.get("security-skills-and-knowledge"), chapterId: detectionChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(securityDetectionQuestionBank, detectionLesson.id, 1, detectionExam.id);
      for (const [bank, lessonId] of [
        [securityFoundationsQuestionBank, lessonIds.get("security-goals-and-risk")],
        [securityDefenseQuestionBank, defenseLesson.id],
        [securityIdentityQuestionBank, identityLesson.id],
        [securityCryptographyQuestionBank, cryptoLesson.id],
        [securityAttacksQuestionBank, attacksLesson.id],
        [securityVulnerabilityQuestionBank, vulnerabilityLesson.id],
        [securityDetectionQuestionBank, detectionLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 7, securityFinal.id);
      const incidentExam = await tx.exam.upsert({
        where: { slug: "security-incident-chapter" },
        update: {},
        create: { slug: "security-incident-chapter", title: "Incident Response Basics chapter exam", scope: "CHAPTER", courseId: courseIds.get("security-skills-and-knowledge"), chapterId: incidentChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(securityIncidentQuestionBank, incidentLesson.id, 1, incidentExam.id);
      for (const [bank, lessonId] of [
        [securityFoundationsQuestionBank, lessonIds.get("security-goals-and-risk")],
        [securityDefenseQuestionBank, defenseLesson.id],
        [securityIdentityQuestionBank, identityLesson.id],
        [securityCryptographyQuestionBank, cryptoLesson.id],
        [securityAttacksQuestionBank, attacksLesson.id],
        [securityVulnerabilityQuestionBank, vulnerabilityLesson.id],
        [securityDetectionQuestionBank, detectionLesson.id],
        [securityIncidentQuestionBank, incidentLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 8, securityFinal.id);
      const forensicsExam = await tx.exam.upsert({
        where: { slug: "security-forensics-chapter" },
        update: {},
        create: { slug: "security-forensics-chapter", title: "Digital Forensics Basics chapter exam", scope: "CHAPTER", courseId: courseIds.get("security-skills-and-knowledge"), chapterId: forensicsChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(securityForensicsQuestionBank, forensicsLesson.id, 1, forensicsExam.id);
      for (const [bank, lessonId] of [
        [securityFoundationsQuestionBank, lessonIds.get("security-goals-and-risk")],
        [securityDefenseQuestionBank, defenseLesson.id],
        [securityIdentityQuestionBank, identityLesson.id],
        [securityCryptographyQuestionBank, cryptoLesson.id],
        [securityAttacksQuestionBank, attacksLesson.id],
        [securityVulnerabilityQuestionBank, vulnerabilityLesson.id],
        [securityDetectionQuestionBank, detectionLesson.id],
        [securityIncidentQuestionBank, incidentLesson.id],
        [securityForensicsQuestionBank, forensicsLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 9, securityFinal.id);
      const intelligenceExam = await tx.exam.upsert({
        where: { slug: "security-intelligence-chapter" },
        update: {},
        create: { slug: "security-intelligence-chapter", title: "Threat Intelligence and ATT&CK Basics chapter exam", scope: "CHAPTER", courseId: courseIds.get("security-skills-and-knowledge"), chapterId: intelligenceChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(securityThreatIntelligenceQuestionBank, intelligenceLesson.id, 1, intelligenceExam.id);
      for (const [bank, lessonId] of [
        [securityFoundationsQuestionBank, lessonIds.get("security-goals-and-risk")],
        [securityDefenseQuestionBank, defenseLesson.id],
        [securityIdentityQuestionBank, identityLesson.id],
        [securityCryptographyQuestionBank, cryptoLesson.id],
        [securityAttacksQuestionBank, attacksLesson.id],
        [securityVulnerabilityQuestionBank, vulnerabilityLesson.id],
        [securityDetectionQuestionBank, detectionLesson.id],
        [securityIncidentQuestionBank, incidentLesson.id],
        [securityForensicsQuestionBank, forensicsLesson.id],
        [securityThreatIntelligenceQuestionBank, intelligenceLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 10, securityFinal.id);
      const frameworksExam = await tx.exam.upsert({
        where: { slug: "security-frameworks-chapter" },
        update: {},
        create: { slug: "security-frameworks-chapter", title: "Security Frameworks and Ethics chapter exam", scope: "CHAPTER", courseId: courseIds.get("security-skills-and-knowledge"), chapterId: frameworksChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(securityFrameworksQuestionBank, frameworksLesson.id, 1, frameworksExam.id);
      for (const [bank, lessonId] of [
        [securityFoundationsQuestionBank, lessonIds.get("security-goals-and-risk")],
        [securityDefenseQuestionBank, defenseLesson.id],
        [securityIdentityQuestionBank, identityLesson.id],
        [securityCryptographyQuestionBank, cryptoLesson.id],
        [securityAttacksQuestionBank, attacksLesson.id],
        [securityVulnerabilityQuestionBank, vulnerabilityLesson.id],
        [securityDetectionQuestionBank, detectionLesson.id],
        [securityIncidentQuestionBank, incidentLesson.id],
        [securityForensicsQuestionBank, forensicsLesson.id],
        [securityThreatIntelligenceQuestionBank, intelligenceLesson.id],
        [securityFrameworksQuestionBank, frameworksLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 11, securityFinal.id);
      const cloudStorageExam = await tx.exam.upsert({
        where: { slug: "cloud-storage-chapter" },
        update: {},
        create: { slug: "cloud-storage-chapter", title: "Cloud Storage and Data Protection chapter exam", scope: "CHAPTER", courseId: courseIds.get("cloud-skills"), chapterId: cloudStorageChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(cloudStorageQuestionBank, cloudStorageLesson.id, 1, cloudStorageExam.id);
      const cloudFinal = await tx.exam.findUniqueOrThrow({ where: { slug: "cloud-skills-final" } });
      await linkQuestionBank(cloudFoundationsQuestionBank, lessonIds.get("cloud-services-and-shared-responsibility"), 2, cloudFinal.id);
      await linkQuestionBank(cloudStorageQuestionBank, cloudStorageLesson.id, 2, cloudFinal.id);
      const cloudIdentityExam = await tx.exam.upsert({
        where: { slug: "cloud-identity-chapter" },
        update: {},
        create: { slug: "cloud-identity-chapter", title: "Cloud Identity and Access chapter exam", scope: "CHAPTER", courseId: courseIds.get("cloud-skills"), chapterId: cloudIdentityChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(cloudIdentityQuestionBank, cloudIdentityLesson.id, 1, cloudIdentityExam.id);
      await linkQuestionBank(cloudFoundationsQuestionBank, lessonIds.get("cloud-services-and-shared-responsibility"), 3, cloudFinal.id);
      await linkQuestionBank(cloudStorageQuestionBank, cloudStorageLesson.id, 3, cloudFinal.id);
      await linkQuestionBank(cloudIdentityQuestionBank, cloudIdentityLesson.id, 3, cloudFinal.id);
      const cloudComputeExam = await tx.exam.upsert({
        where: { slug: "cloud-compute-chapter" },
        update: {},
        create: { slug: "cloud-compute-chapter", title: "Cloud Compute and Serverless chapter exam", scope: "CHAPTER", courseId: courseIds.get("cloud-skills"), chapterId: cloudComputeChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(cloudComputeQuestionBank, cloudComputeLesson.id, 1, cloudComputeExam.id);
      for (const [bank, lessonId] of [
        [cloudFoundationsQuestionBank, lessonIds.get("cloud-services-and-shared-responsibility")],
        [cloudStorageQuestionBank, cloudStorageLesson.id],
        [cloudIdentityQuestionBank, cloudIdentityLesson.id],
        [cloudComputeQuestionBank, cloudComputeLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 4, cloudFinal.id);
      const cloudIacExam = await tx.exam.upsert({
        where: { slug: "cloud-iac-chapter" },
        update: {},
        create: { slug: "cloud-iac-chapter", title: "Infrastructure as Code and Deployment Flow chapter exam", scope: "CHAPTER", courseId: courseIds.get("cloud-skills"), chapterId: cloudIacChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(cloudIacQuestionBank, cloudIacLesson.id, 1, cloudIacExam.id);
      for (const [bank, lessonId] of [
        [cloudFoundationsQuestionBank, lessonIds.get("cloud-services-and-shared-responsibility")],
        [cloudStorageQuestionBank, cloudStorageLesson.id],
        [cloudIdentityQuestionBank, cloudIdentityLesson.id],
        [cloudComputeQuestionBank, cloudComputeLesson.id],
        [cloudIacQuestionBank, cloudIacLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 5, cloudFinal.id);
      const cloudProvidersExam = await tx.exam.upsert({
        where: { slug: "cloud-providers-chapter" },
        update: {},
        create: { slug: "cloud-providers-chapter", title: "Cloud Providers, Regions, and Service Choices chapter exam", scope: "CHAPTER", courseId: courseIds.get("cloud-skills"), chapterId: cloudProvidersChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(cloudProvidersQuestionBank, cloudProvidersLesson.id, 1, cloudProvidersExam.id);
      for (const [bank, lessonId] of [
        [cloudFoundationsQuestionBank, lessonIds.get("cloud-services-and-shared-responsibility")],
        [cloudStorageQuestionBank, cloudStorageLesson.id],
        [cloudIdentityQuestionBank, cloudIdentityLesson.id],
        [cloudComputeQuestionBank, cloudComputeLesson.id],
        [cloudIacQuestionBank, cloudIacLesson.id],
        [cloudProvidersQuestionBank, cloudProvidersLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 6, cloudFinal.id);
      const pythonFilesExam = await tx.exam.upsert({
        where: { slug: "programming-files-chapter" },
        update: {},
        create: { slug: "programming-files-chapter", title: "Python Files, Functions, and Safe Parsing chapter exam", scope: "CHAPTER", courseId: courseIds.get("programming-for-security"), chapterId: pythonFilesChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(pythonFilesQuestionBank, pythonFilesLesson.id, 1, pythonFilesExam.id);
      const programmingFinal = await tx.exam.findUniqueOrThrow({ where: { slug: "programming-for-security-final" } });
      await linkQuestionBank(pythonFoundationsQuestionBank, lessonIds.get("python-foundations-for-security"), 2, programmingFinal.id);
      await linkQuestionBank(pythonFilesQuestionBank, pythonFilesLesson.id, 2, programmingFinal.id);
      const pythonJsonExam = await tx.exam.upsert({
        where: { slug: "programming-json-chapter" },
        update: {},
        create: { slug: "programming-json-chapter", title: "Python Dictionaries and JSON chapter exam", scope: "CHAPTER", courseId: courseIds.get("programming-for-security"), chapterId: pythonJsonChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(pythonJsonQuestionBank, pythonJsonLesson.id, 1, pythonJsonExam.id);
      await linkQuestionBank(pythonFoundationsQuestionBank, lessonIds.get("python-foundations-for-security"), 3, programmingFinal.id);
      await linkQuestionBank(pythonFilesQuestionBank, pythonFilesLesson.id, 3, programmingFinal.id);
      await linkQuestionBank(pythonJsonQuestionBank, pythonJsonLesson.id, 3, programmingFinal.id);
      const bashProgrammingExam = await tx.exam.upsert({
        where: { slug: "programming-bash-chapter" },
        update: {},
        create: { slug: "programming-bash-chapter", title: "Bash Scripting for Security chapter exam", scope: "CHAPTER", courseId: courseIds.get("programming-for-security"), chapterId: bashProgrammingChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(programmingBashQuestionBank, bashProgrammingLesson.id, 1, bashProgrammingExam.id);
      for (const [bank, lessonId] of [
        [pythonFoundationsQuestionBank, lessonIds.get("python-foundations-for-security")],
        [pythonFilesQuestionBank, pythonFilesLesson.id],
        [pythonJsonQuestionBank, pythonJsonLesson.id],
        [programmingBashQuestionBank, bashProgrammingLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 4, programmingFinal.id);
      const powerShellExam = await tx.exam.upsert({
        where: { slug: "programming-powershell-chapter" }, update: {},
        create: { slug: "programming-powershell-chapter", title: "PowerShell Scripting for Security chapter exam", scope: "CHAPTER", courseId: courseIds.get("programming-for-security"), chapterId: powerShellChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(programmingPowerShellQuestionBank, powerShellLesson.id, 1, powerShellExam.id);
      for (const [bank, lessonId] of [
        [pythonFoundationsQuestionBank, lessonIds.get("python-foundations-for-security")],
        [pythonFilesQuestionBank, pythonFilesLesson.id],
        [pythonJsonQuestionBank, pythonJsonLesson.id],
        [programmingBashQuestionBank, bashProgrammingLesson.id],
        [programmingPowerShellQuestionBank, powerShellLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 5, programmingFinal.id);
      const javaScriptExam = await tx.exam.upsert({
        where: { slug: "programming-javascript-chapter" }, update: {},
        create: { slug: "programming-javascript-chapter", title: "JavaScript Data and Safe Output chapter exam", scope: "CHAPTER", courseId: courseIds.get("programming-for-security"), chapterId: javaScriptChapter.id, version: 1, questionCount: 10, passThreshold: 80, published: true },
      });
      await linkQuestionBank(programmingJavaScriptQuestionBank, javaScriptLesson.id, 1, javaScriptExam.id);
      for (const [bank, lessonId] of [
        [pythonFoundationsQuestionBank, lessonIds.get("python-foundations-for-security")],
        [pythonFilesQuestionBank, pythonFilesLesson.id],
        [pythonJsonQuestionBank, pythonJsonLesson.id],
        [programmingBashQuestionBank, bashProgrammingLesson.id],
        [programmingPowerShellQuestionBank, powerShellLesson.id],
        [programmingJavaScriptQuestionBank, javaScriptLesson.id],
      ]) await linkQuestionBank(bank, lessonId, 6, programmingFinal.id);
      const diagnostic = await tx.exam.upsert({
        where: { slug: "networking-preparation-diagnostic" },
        update: {},
        create: {
          slug: "networking-preparation-diagnostic",
          title: "Networking preparation diagnostic",
          scope: "DIAGNOSTIC",
          courseId: courseIds.get("networking-foundations"),
          version: 1,
          questionCount: 10,
          passThreshold: 80,
          published: true,
        },
      });
      for (const questionData of networkDiagnosticBank) {
        const question = await tx.question.upsert({
          where: { key_version: { key: questionData.key, version: 1 } },
          update: {},
          create: {
            lessonId: lessonIds.get(questionData.lessonSlug),
            key: questionData.key,
            version: 1,
            objective: questionData.objective,
            prompt: questionData.prompt,
            explanation: questionData.explanation,
            active: true,
          },
        });
        for (const [index, optionText] of questionData.options.entries()) {
          await tx.answerOption.upsert({
            where: { questionId_order: { questionId: question.id, order: index + 1 } },
            update: {},
            create: {
              questionId: question.id,
              text: optionText,
              isCorrect: index === questionData.correctIndex,
              order: index + 1,
            },
          });
        }
        await tx.examQuestion.upsert({
          where: { examId_questionId: { examId: diagnostic.id, questionId: question.id } },
          update: {},
          create: { examId: diagnostic.id, questionId: question.id },
        });
      }
      const certification = await tx.certification.upsert({
        where: { slug: "network-plus-preview" },
        update: {},
        create: {
          slug: "network-plus-preview",
          provider: "CompTIA",
          name: "Network+ preparation preview",
          objectiveVersion: 1,
          mappingSource: "INTERNAL_PREVIEW",
          active: true,
        },
      });
      const previewSkills = [
        {
          key: "ipv4",
          title: "IPv4 addresses and subnetting",
          lessonSlug: "ipv4-and-subnetting",
        },
        {
          key: "layers",
          title: "Network layers and protocol flow",
          lessonSlug: "osi-and-tcp-ip",
        },
        {
          key: "devices",
          title: "Switches and routers",
          lessonSlug: "switches-and-routers",
        },
        { key: "services", title: "DNS and DHCP", lessonSlug: "dns-and-dhcp" },
        {
          key: "tcp",
          title: "TCP connections and ports",
          lessonSlug: "tcp-handshake",
        },
      ];
      for (const skill of previewSkills) {
        const objective = await tx.certificationObjective.upsert({
          where: {
            certificationId_version_key: {
              certificationId: certification.id,
              version: 1,
              key: skill.key,
            },
          },
          update: {},
          create: {
            certificationId: certification.id,
            version: 1,
            key: skill.key,
            title: skill.title,
            weight: 1,
          },
        });
        await tx.objectiveLesson.upsert({
          where: {
            objectiveId_lessonId: {
              objectiveId: objective.id,
              lessonId: lessonIds.get(skill.lessonSlug),
            },
          },
          update: {},
          create: {
            objectiveId: objective.id,
            lessonId: lessonIds.get(skill.lessonSlug),
          },
        });
        if (skill.key === "ipv4" || skill.key === "devices") {
          await tx.objectiveLab.upsert({
            where: {
              objectiveId_labId: {
                objectiveId: objective.id,
                labId: routingLab.id,
              },
            },
            update: {},
            create: { objectiveId: objective.id, labId: routingLab.id },
          });
        }
      }
    },
    { timeout: 600000 },
  );
  console.log(
    `Seed complete: ${courses.length} courses, ${lessonCount} lessons, fifty-three assessments, one lab, five internal preparation skills, and ${itQuestionBank.length + osQuestionBank.length + networkingQuestionBank.length + networkDiagnosticBank.length + wirelessQuestionBank.length + softwareQuestionBank.length + virtualizationQuestionBank.length + linuxFirstStepsQuestionBank.length + linuxPermissionsQuestionBank.length + linuxPackagesQuestionBank.length + linuxNetworkObservationQuestionBank.length + linuxLogsQuestionBank.length + linuxSshQuestionBank.length + linuxBashQuestionBank.length + linuxTroubleshootingQuestionBank.length + linuxHardeningQuestionBank.length + networkScopeQuestionBank.length + networkNatQuestionBank.length + networkProtocolsQuestionBank.length + networkTlsQuestionBank.length + networkTimeQuestionBank.length + networkStorageQuestionBank.length + networkWiresharkQuestionBank.length + securityFoundationsQuestionBank.length + securityDefenseQuestionBank.length + securityIdentityQuestionBank.length + securityCryptographyQuestionBank.length + securityAttacksQuestionBank.length + securityVulnerabilityQuestionBank.length + securityDetectionQuestionBank.length + securityIncidentQuestionBank.length + securityForensicsQuestionBank.length + securityThreatIntelligenceQuestionBank.length + securityFrameworksQuestionBank.length + cloudFoundationsQuestionBank.length + cloudStorageQuestionBank.length + cloudIdentityQuestionBank.length + cloudComputeQuestionBank.length + cloudIacQuestionBank.length + cloudProvidersQuestionBank.length + pythonFoundationsQuestionBank.length + pythonFilesQuestionBank.length + pythonJsonQuestionBank.length + programmingBashQuestionBank.length + programmingPowerShellQuestionBank.length + programmingJavaScriptQuestionBank.length} original question keys.`,
  );
} catch (error) {
  console.error(
    "Seed failed:", error instanceof Error ? error.message : "unknown error",
  );
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}









