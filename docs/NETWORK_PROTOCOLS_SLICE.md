# Protocols and Ports slice

The fourth Networking Foundations chapter follows Private Addressing and NAT. The original lesson separates application, transport, and network roles; teaches client source and service destination ports; and walks through DNS followed by a traditional HTTPS/TCP page request. It notes that modern HTTP/3 can use UDP 443 and that a port number is a clue, not proof of application identity or safety. The paper assignment needs no network capture or installation. The chapter exam has ten original questions. The networking final is version 4, sampling ten questions across all four chapters.

Resources reviewed 2026-11-27: [Cloudflare's computer-port explanation](https://www.cloudflare.com/en-ca/learning/network-layer/what-is-a-computer-port/) and [MDN's HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) are supporting readings. [IANA's service-name and port registry](https://www.iana.org/assignments/service-names-port-numbers) is optional reference reading. The lesson contains all assessed material.

## Local check

Keep PostgreSQL running and run `npm run dev`; the seed has already been applied. Open `/courses/networking-foundations` and confirm four chapters in order. After completing Private Addressing and NAT, open `/courses/networking-foundations/lessons/protocols-and-ports`. Check the protocol/port table, browser journey, paper assignment, and resource links. Pass its ten-question exam with at least 80% and mark the lesson complete. The networking final should then unlock with ten questions spanning four chapters. Do not scan another person's system for this lesson.

No migration or Prisma client regeneration is needed. The slice adds the MDX lesson and question bank; updates seed, exam selection, seed verifiers, progression check, curriculum map, checklist, and local guidance.
