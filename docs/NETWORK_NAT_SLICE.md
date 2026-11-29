# Private Addressing and NAT slice

The third Networking Foundations chapter follows Network Scope and VLANs. Its original lesson teaches RFC 1918 ranges, the default gateway, source NAT, PAT mappings, return traffic, and why translation is separate from firewall policy and encryption. The paper assignment needs no router access. The chapter has ten original questions. The networking final is version 3 with ten questions sampled across all three chapters; earlier final attempts remain in history but do not satisfy the current gate.

Resources reviewed 2026-11-27: [IANA's private-use IP addresses](https://www.iana.org/help/private-addresses) and [Cisco's NAT explanation](https://www.cisco.com/site/us/en/learn/topics/networking/what-is-network-address-translation-nat.html) are supporting readings. The [IANA IPv4 special-purpose registry](https://www.iana.org/assignments/iana-ipv4-special-registry) is optional advanced reading. The lesson uses documentation-only public IP examples and contains all assessed material.

## Local check

Keep PostgreSQL running and run `npm run dev`; the seed has already been applied. Open `/courses/networking-foundations` and confirm three chapters in order. After completing Network Scope and VLANs, open `/courses/networking-foundations/lessons/private-addressing-and-nat`. Check the private-range table, packet journey, PAT example, assignment, and resource links. Pass its ten-question exam at 80% or higher and mark the lesson complete. The networking final should then unlock with ten questions spanning all three chapters. Do not log into or reconfigure your real home router for this check.

No migration or Prisma client regeneration is needed. This slice adds an MDX lesson and question bank; updates the seed, exam selection, seed verifiers, progression check, curriculum map, checklist, and local guidance.
