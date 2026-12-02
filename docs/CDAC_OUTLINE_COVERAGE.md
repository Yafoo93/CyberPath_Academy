# CDAC Noida outline coverage audit

Compared on 2026-12-02 with the topic list supplied by the user. This is a comparison with that pasted outline, not a verification of the provider's current syllabus, links, labs, or licensing. Repeated “Script”, “Learning Objectives”, “Module Outline”, and “Lab Manual” entries are formats, not separate subject objectives. **Covered** means an existing original lesson teaches the concept; **partial** means it is mentioned but needs a beginner worked example; **planned** means the subject belongs in a future pathway and has no published lesson yet.

| CDAC topic group | Current CyberPath home | Coverage and action |
| --- | --- | --- |
| Computer networks, reference models, TCP/IP suite, addressing, and network types | Networking Foundations: IPv4/Subnetting; OSI/TCP-IP; LAN/WAN/WLAN/VLAN | Covered. |
| Network topology | Switches and Routers; Packet Tracer two-LAN lab | Partial. Add simple star/bus/ring/mesh and physical versus logical topology examples to the existing network scope lesson. |
| IP, TCP, UDP, ARP, protocols, networking commands | OSI/TCP-IP; TCP Handshake; Protocols and Ports; Switches and Routers; Linux Network Observation | Partial. UDP is contrasted with TCP and ARP is briefly named. Add a complete local ARP request/reply and a TCP-versus-UDP worked choice; keep command practice in the Linux observation lesson. |
| Network security protocols, IPsec, SSL/TLS, PGP | TLS and HTTPS; Cryptography Basics | Covered at beginner concept level after the 2026-12-02 crypto review: a gateway-to-gateway IPsec path and an OpenPGP encrypted/signed note now sit alongside TLS. Current TLS replaces obsolete SSL; implementation and configuration remain later study. |
| Wireless networks | Wireless Connections; LAN/WAN/WLAN/VLAN | Partial. Add WPA2/WPA3, guest access, and safe public Wi-Fi choices within Wireless Connections. |
| Cryptography, symmetric/asymmetric ciphers, integrity, authentication, certificates | Cryptography Basics; TLS and HTTPS | Covered at introductory level. The crypto review adds a signed-message exercise, and the TLS review works through hostname, validity, and trust-chain checks. |
| Firewalls | Basic Linux Hardening; Defense in Depth and Zero Trust; Protocols and Ports | Partial. Add a paper packet-rule example covering direction, source/destination, allow/deny, and the distinction between firewall policy and NAT. Do not require changing a live firewall. |
| Android apps, OS security, file systems, app development, ADB, Android Studio, emulator | No current lesson or pathway | **Gap.** Add a later Mobile Security and Android Fundamentals pathway. Begin with Android app structure, permissions, storage, updates, and safe emulator setup. Use a local synthetic app for development and ADB practice; no personal-device debugging or real app data required. Advanced mobile testing follows the foundations. |
| Cloud introduction, deployment and service models | Cloud Services and Shared Responsibility; provider/region lessons | Covered. |
| Internet basics; cybersecurity versus information security | IT/Networking introductions; Security Goals and Risk | Covered in the 2026-12-02 newcomer review with a short information-security, cybersecurity, and privacy comparison and a school-app Internet journey. |
| Malware; threats, vulnerabilities, attacks; personal prevention | Common Attacks and Malware; Security Goals and Risk; Vulnerability Management | Covered at beginner level. The attacks review now includes a personal protection routine and a clicked-link example that separates observation from unproven compromise. |
| Ethical hacking, hacker roles, skills, vulnerability assessment, penetration testing | Security Frameworks and Ethics; future Offensive Security | Beginner ethics now covers written authorization and scope, assessment versus penetration testing, and a cautious finding with remediation and verification. Practical methods and tools remain for the future Offensive Security pathway. Roles are explained by responsibility rather than “hacker type” stereotypes. |
| Information security laws, standards, policies | Security Frameworks and Ethics | Partial. Add the distinction between law, standard, policy, and procedure, and jurisdiction-specific caveats. Verify any named legal rule before publication. |
| Linux overview, distributions, filesystem, files, commands, packages, updates | Operating Systems Linux sequence | Covered. |
| Linux text editors, users/groups, passwords, permissions, sticky bit, PATH | Files/Permissions; Linux First Steps; Users and Permissions; Packages and Updates | Partial. Add an editor save/exit walkthrough, password-management principles, and safe paper examples for sticky bit and PATH. Do not require system-account changes. |
| Linux connectivity checks and network configuration files | Linux Network Observation; Troubleshooting | Partial. Add a read-only example of common configuration-file roles; distribution differences and managed systems must be explicit. |
| Shells and shell scripting | Bash Basics; Bash Scripting for Security | Covered. |
| Wireshark monitoring | Guided Packet Observation | Covered for a safe starter capture; deeper authorized monitoring belongs in Defensive Security. |
| Nmap, Nessus, Nuclei, DNS enumeration, Amass, advanced search | Future Offensive Security; Web Application Security authorized testing | Planned. Teach purpose, scope, rate limits, permission, interpretation, reporting, and remediations using local or purpose-built training targets. Tool names alone do not require separate courses. |
| BlueKeep/RDP and SMB cases; keyloggers; password guessing; phishing | Future Offensive Security, Defensive Security, Malware Analysis; Common Attacks and Malware | Planned for isolated case studies. Teach the protocol, vulnerability pattern, detection, defense, and historical context. Avoid relying on a specific obsolete exploit or performing credential attacks on real systems. |
| XSS and SQL injection with countermeasures | Dedicated Web Application Security track | Planned in secure development and authorized testing modules, with local vulnerable examples and fixes. |

## Implementation order

1. During the ongoing newcomer review, fold the partial beginner items into the named existing lessons and update their chapter questions only if the new learning objective needs assessment. Version question/exam changes so prior attempts remain honest.
2. Build the already planned Offensive Security, Defensive Security, and Web Application Security pathways with original guided labs. Treat the pasted tool list as coverage targets, not mandatory products or instructions to test public hosts.
3. Plan Mobile Security and Android Fundamentals as a distinct later pathway because the present curriculum has no Android foundations. Start with safe emulator and app-permission concepts before security testing.
4. Check exact external articles, videos, tool versions, and provider terms when authoring each lesson. This audit does not mark any external resource as reviewed.

No new published lesson, exam, prerequisite, or learner progress gate is created by this audit.
