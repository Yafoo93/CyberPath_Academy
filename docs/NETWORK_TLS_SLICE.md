# TLS and HTTPS slice

The fifth Networking Foundations chapter follows Protocols and Ports. Its original lesson explains TLS confidentiality, integrity, and server authentication; a simplified handshake; certificate hostname and trust checks; protected HTTP; mixed content; and the limits of HTTPS. The paper assignment needs no certificate installation, packet capture, or live site. The chapter exam has ten original questions. The networking final is version 5 with two questions drawn from each of five chapters. Older final attempts remain visible but do not satisfy the current gate.

Resources reviewed 2026-11-27: [MDN's Transport Layer Security guide](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security) is supporting reading. [Cloudflare's TLS handshake explanation](https://www.cloudflare.com/en-gb/learning/ssl/what-happens-in-a-tls-handshake/) is optional bonus reading. The original CyberPath lesson contains all assessed material.

## Local check

Keep PostgreSQL running and run `npm run dev`; the seed has already been applied. Open `/courses/networking-foundations` and confirm five chapters in order. After completing Protocols and Ports, open `/courses/networking-foundations/lessons/tls-and-https`. Check the handshake diagram, certificate warning exercise, and two resource links. Pass its ten-question chapter exam with at least 80% and mark the lesson complete. The networking final should then unlock with ten questions spanning all five chapters. Do not bypass a real browser certificate warning for this lesson.

No migration or Prisma client regeneration is needed. This slice adds the MDX lesson and question bank; updates the seed, exam selection, seed verifiers, progression check, curriculum map, checklist, and local guidance.
