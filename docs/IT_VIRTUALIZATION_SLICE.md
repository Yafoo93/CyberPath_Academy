# Virtualization Basics: Stage 12 slice

Fundamental IT Skills now has four ordered chapters: Hardware and Troubleshooting, Wireless Connections, Software Basics, and Virtualization Basics. The new lesson explains physical host, host OS, hypervisor, VM, guest OS, virtual disk, installation image, snapshots, resource sharing, and basic virtual-network choices. It uses a text diagram, worked examples, guided practice, a paper planning task, and original knowledge checks. No VM software or guest OS download is required at this stage.

Virtualization Basics has its own ten-question server-scored chapter exam with explanations and an 80% pass requirement. The IT final is now version 4 and selects ten questions across all four chapters (three from two chapters and two from each of the other two). Earlier final attempts stay visible but do not count for the current course gate. The first three chapter exams remain intact.

## Exact resources checked 2026-11-27

- [IBM: What is virtualization?](https://www.ibm.com/think/topics/virtualization) — supporting explanation of host, guest, VM, and hypervisor. The CyberPath lesson is the required beginner path; the IBM page goes deeper.
- [Oracle VirtualBox 7.2: Creating a new virtual machine](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/create-vm.html) — optional look ahead at the actual VM workflow. Learners should wait for the later guided setup before installing anything or selecting resources for their machine.

No video was added because the original diagram and the reviewed reading cover this introductory objective. A later practical setup lesson should link an exact, current walkthrough if it helps first-time users.

## Local check

The local seed has already been applied. Keep PostgreSQL running and use `npm run dev`. You do not need to rerun the seed or regenerate Prisma for this check.

1. Open `/courses/fundamental-it-skills`. Confirm four chapters and four chapter exams appear in order.
2. Confirm Virtualization Basics is locked until Software Basics, including its chapter exam, is complete.
3. Open `/courses/fundamental-it-skills/lessons/virtualization-basics`. Check that the diagram, explanation, paper exercise, knowledge check, and both reviewed links appear. No tool download should be presented as a completion requirement.
4. Complete the Virtualization Basics chapter exam with at least 80%, then mark the lesson complete.
5. When all four chapters are complete, take the IT final. It should show ten questions from all four subjects. An earlier version 1, 2, or 3 final attempt stays in history but should say it does not unlock the current course.
6. Pass the version 4 final and confirm Operating Systems becomes available. A second learner's progress should remain separate.

The question-bank check, progression integration tests, MDX compilation, lint, typecheck, and app build passed locally. This manual learner journey is still for you to confirm.

## Files changed in this slice

- `content/lessons/it/virtualization-basics.mdx`: original beginner lesson.
- `prisma/virtualization-question-bank.mjs`, `prisma/seed.mjs`: new chapter, prerequisite, reviewed resource links, questions, and version 4 final bank.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced final selection across four chapters.
- `scripts/verify-exam-seed.mjs`, `tests/progression.integration.test.ts`: current bank and historical-version checks.
- Curriculum, schema, progression, and acceptance documentation: current four-chapter state.
