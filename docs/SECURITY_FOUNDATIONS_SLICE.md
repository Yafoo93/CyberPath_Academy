# Security Skills: first chapter

Security Skills and Knowledge follows Networking Foundations. Its eleven chapters teach security goals and risk; defense in depth and zero trust; identity and access; cryptography basics; common attacks and malware; vulnerability management; detection and monitoring; incident response; digital forensics basics; threat intelligence with MITRE ATT&CK; and security frameworks and ethics. Each has an original diagram, guided exercise, paper assignment, and ten original questions. Every chapter exam and the course final require 80% and are scored on the server. The version 11 final has eleven questions, one from each chapter; older final attempts remain in history but do not satisfy the current gate.

The supporting [CISA Introduction to Information Security](https://www.cisa.gov/sites/default/files/publications/infosecuritybasics.pdf) was reviewed on 2026-11-27 for its “Basic Security Concepts” explanation. [NIST Cybersecurity Basics](https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics) was reviewed as optional broader reading. External reading is not required to pass; the lesson contains everything assessed.

For chapter two, [Cloudflare's zero trust introduction](https://www.cloudflare.com/learning/zero-trust/what-is-zero-trust/) was reviewed as a beginner supporting reading, and the [NIST defense-in-depth glossary](https://csrc.nist.gov/glossary/term/defense_in_depth) as optional formal reading on 2026-11-27. The chapter's paper exercise does not require software installation or a live target.

For chapter three, [Cloudflare's access control explanation](https://www.cloudflare.com/learning/access-management/what-is-access-control/) was reviewed as supporting reading, and the [CISA MFA tip sheet](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-MFA-Tip-Sheet.pdf) as optional reading on 2026-11-27. No real account settings or credentials are needed for the assignment.

For chapter four, [Cloudflare's encryption introduction](https://www.cloudflare.com/learning/ssl/what-is-encryption/) was reviewed as supporting reading, and the [NIST cryptographic hash glossary](https://csrc.nist.gov/glossary/term/cryptographic_hash_function) as optional formal reading on 2026-11-27. The paper exercise uses invented data and no real keys.

For chapter five, the [CISA phishing tip sheet](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-Phishing-Tip-Sheet.pdf) was reviewed as supporting reading, and [Cloudflare's DDoS introduction](https://developers.cloudflare.com/learning-paths/prevent-ddos-attacks/concepts/ddos-attacks/) as optional reading on 2026-11-27. The assignment uses fictional events; no suspicious link, real malware, or live traffic is needed.

For chapter six, the [CISA healthcare vulnerability mitigation guide](https://www.cisa.gov/sites/default/files/2023-11/HPH-Sector-Mitigation-Guide-TLP-CLEAR_508c.pdf) was reviewed for its vulnerability management sequence, and the [NIST enterprise patch planning guide](https://csrc.nist.gov/pubs/sp/800/40/r4/final) as optional reading on 2026-11-27. The required exercise uses a fictional advisory and inventory; no scan or patch is needed.

For chapter seven, [Microsoft's SIEM introduction](https://www.microsoft.com/en-us/security/business/security-101/what-is-siem) was reviewed as supporting reading, and the [Cisco IDS/IPS profile guide](https://www.cisco.com/c/en/us/td/docs/security/cdo/multicloud-defense/user-guide/cisco-multicloud-defense-userguide/g-security-profiles/c-network-intrusion-ids-ips.html) as optional reading on 2026-11-27. The required exercise uses fictional logs only.

For chapter eight, [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) was reviewed as current supporting incident-response guidance, and the [CISA federal response playbooks](https://www.cisa.gov/sites/default/files/2024-08/Federal_Government_Cybersecurity_Incident_and_Vulnerability_Response_Playbooks_508C.pdf) as optional organizational examples on 2026-11-27. The required tabletop uses fictional evidence only.

For chapter nine, the [NIST digital forensics glossary](https://csrc.nist.gov/glossary/term/digital_forensics) was reviewed as supporting reading, and [NIST SP 800-86](https://www.nist.gov/publications/guide-integrating-forensic-techniques-incident-response) as optional older advanced reading on 2026-11-27. The required evidence note uses invented records only.

For chapter ten, [MITRE ATT&CK Get Started](https://attack.mitre.org/resources/) was reviewed as supporting reading, and the [Enterprise Matrix](https://attack.mitre.org/matrices/enterprise/) as optional exploration on 2026-11-27. The required threat note uses invented indicators and accounts only.

For chapter eleven, the [NIST CSF frequently asked questions](https://www.nist.gov/cyberframework/faqs) were reviewed as supporting reading for the six current functions, and the [CIS Critical Security Controls list](https://www.cisecurity.org/controls/cis-controls-list) as optional reading on 2026-11-27. The required security map and rules of engagement use an invented school and local practice app.

## Local check

Keep your local PostgreSQL database running. The content seed is already applied in the development database; there is no schema migration or Prisma generation for this slice. Start `npm run dev` only after the seed command finishes.

1. Open `/roadmap` and confirm Security Skills and Knowledge appears fourth, after Networking Foundations. A new learner should see it locked.
2. After passing the **current** Networking Foundations final and completing Guided Packet Observation, open `/courses/security-skills-and-knowledge`. The Security Goals and Risk lesson should open. An old networking final attempt should not unlock it.
3. Read the first lesson and try its paper exercise. Pass its ten-question chapter exam with at least 80%, then mark it complete. The Defense in Depth and Zero Trust lesson should unlock.
4. Read the second lesson, do its fictional access-decision exercise, pass its ten-question chapter exam, then mark it complete. Identity and Access should unlock.
5. Read Identity and Access, complete its fictional access table, pass its ten-question chapter exam, then mark it complete. Cryptography Basics should unlock.
6. Read Cryptography Basics, complete its fictional cryptography table, pass its chapter exam, then mark it complete. Common Attacks and Malware should unlock.
7. Read Common Attacks and Malware, complete its fictional classification table, pass its chapter exam, then mark it complete. Vulnerability Management Basics should unlock.
8. Read Vulnerability Management Basics, complete its fictional ticket, pass its chapter exam, then mark it complete. Security Detection and Monitoring should unlock.
9. Read Security Detection and Monitoring, complete its fictional log timeline, pass its chapter exam, then mark it complete. Incident Response Basics should unlock.
10. Read Incident Response Basics, complete its fictional tabletop note, pass its chapter exam, then mark it complete. Digital Forensics Basics should unlock.
11. Read Digital Forensics Basics, complete its fictional evidence note, pass its chapter exam, then mark it complete. Threat Intelligence and ATT&CK Basics should unlock.
12. Read Threat Intelligence and ATT&CK Basics, complete its fictional threat note, pass its chapter exam, then mark it complete. Security Frameworks and Ethics should unlock.
13. Read Security Frameworks and Ethics, complete its fictional security map, pass its chapter exam, then mark it complete. The eleven-question course final should now unlock and draw from all eleven chapters. Passing it should persist after sign-out and sign-in.

The automated seed and progression checks use `npm run db:verify`, `npm run db:verify:exam-seed`, and `npm run db:verify:progression`. The progression check creates and deletes synthetic learners; it does not alter your learner account. Do not manually change database progress or use real student records for the paper exercise.
