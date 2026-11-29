# Linux Network Observation: Stage 12 slice

Operating Systems now has six ordered chapters. The new original lesson connects earlier network concepts to Linux interface addresses, prefixes, routes, gateways, and DNS information. It offers read-only commands and a full paper alternative, including for WSL, VMs, or systems without `resolvectl`.

The chapter has ten original server-scored questions with explanations and an 80% pass requirement. The OS final is version 6 and selects ten questions across all six chapters. Earlier final attempts remain in history but do not satisfy the current gate. No schema migration was needed.

## Reviewed resources

- Supporting: [Ubuntu Configuring networks](https://ubuntu.com/server/docs/explanation/networking/configuring-networks/), checked November 27, 2026. Use its interface, address, route, and name-resolution **inspection** sections; its configuration commands are outside this exercise.
- Optional bonus: [Ubuntu Networking key concepts](https://ubuntu.com/server/docs/explanation/networking/networking-key-concepts/), checked November 27, 2026.

## Local manual check

1. Keep local PostgreSQL running and start the app with `npm run dev`. Seeding has already been applied; do not rerun it or Prisma generation merely to view the page.
2. Sign in and open `/courses/operating-systems`. Confirm six ordered chapters and six chapter exams.
3. Confirm Linux Network Observation stays locked until Packages and Updates is complete, including its chapter exam. Then open `/courses/operating-systems/lessons/linux-network-observation`.
4. Read the interface diagram, fictional address and route outputs, guided practice, and resource links. If using Linux, only run `ip -brief address`, `ip route show`, and optionally `resolvectl status`. Keep real addresses private. The paper alternative is valid.
5. Pass the new chapter exam at 80% or higher and mark its lesson complete. The current OS final should open after all six chapters are complete and include every chapter.
6. An old OS final pass remains in history with an earlier-version notice and does not unlock Networking Foundations. The current version 6 pass does.

Do not run `ip address add`, `flush`, `ip link set`, or network configuration commands for this lesson. They can disconnect a machine.

## Files in this slice

- `content/lessons/os/linux-network-observation.mdx`: original beginner lesson.
- `prisma/linux-network-observation-question-bank.mjs` and `prisma/seed.mjs`: chapter, prerequisite, reviewed resources, questions, and version 6 final bank.
- `app/(learn)/courses/[courseSlug]/exams/[examSlug]/page.tsx`: balanced OS final selection.
- `scripts/verify-exam-seed.mjs` and `tests/progression.integration.test.ts`: bank and version-gate checks.
