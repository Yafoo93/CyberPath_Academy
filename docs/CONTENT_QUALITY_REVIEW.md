# Lesson quality review

The teaching template in `curriculum/CURRICULUM_MAP.md` is the review standard. A structural check of the 50 published MDX lessons on 2026-11-28 found that each file has a learning-goal section, guided practice, an independent assignment or exercise, and a knowledge check. The lesson page places database-backed supporting and bonus resources after the original lesson; some older MDX files therefore have no separate resource heading.

This structural check is only a starting point. It does not prove that a beginner can follow every explanation, that calculations show every step, that a visual has a useful text equivalent, or that a linked resource is still the clearest available choice. Keep the broader content-quality checklist open until those reviews are done lesson by lesson.

## Review one lesson as a newcomer

1. Read the lesson in curriculum order. List any term used before it is defined and any step that assumes an unstated tool or prior skill.
2. Perform the worked example using only the stated inputs. Confirm the expected result and the written alternative when a tool is unavailable.
3. Check that guided practice leads into an independent assignment, then verify every assessed question is answerable from the original explanation.
4. Check diagrams, screenshots, and demonstrations for a text equivalent. Confirm that external supporting and bonus resources appear after the explanation and remain optional unless a required assignment says otherwise.
5. Open each exact external link, record its review date, and verify its topic, access conditions, and usefulness. If no suitable resource is found, ask the project owner to help locate one rather than publishing a guessed link.
6. Record the reviewed lesson and any fixes in the development checklist. A heading alone does not complete this review.

The 2026-11-28 pass clarified the guided practice and assignment headings in JavaScript Data and Safe Output, PowerShell Scripting for Security, and Incident Response Basics. Their existing exercises and assessments did not change.

## Reviewed lesson: Hardware and Troubleshooting

Reviewed on 2026-11-28 against the ten original chapter questions. The lesson now defines the application and operating system before using them together; shows the storage-to-RAM-to-CPU journey in a text diagram; introduces DNS and gateway before the website example; and walks through an observation, hypothesis, and safe check using invented data. The independent assignment gives Windows, macOS, and Ubuntu routes plus a paper alternative and avoids requiring a storage type when the device does not show it. The chapter questions remain answerable from the original lesson.

Platform-specific supporting guides were checked at their exact pages on 2026-11-28: Microsoft Support's Windows device information, Apple's System Information User Guide, and Ubuntu Help's hardware information page. They appear as reviewed supporting resources after the lesson. The existing IBM storage page remains optional bonus reading.

## Reviewed lesson: Wireless Connections

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now distinguishes a Wi-Fi network name from its password, a Bluetooth pairing from a current connection, and a local wireless link from later network and internet steps. It adds a phone-to-website and phone-to-printer worked journey, a text troubleshooting flow for headphones, and a three-question format for the independent assignment. The exercise remains possible without wireless equipment or changing settings.

The exact Cisco Wi-Fi, Microsoft Bluetooth pairing, and NFC Forum pages were opened and checked on 2026-11-29. They remain supplemental to the original explanation. No exam questions changed.

## Reviewed lesson: Software Basics

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now defines file-type registration and background services before using them in an installation decision. It expands the fictional PDF case into a six-step decision path with a text diagram and gives a clear observation-only guided exercise. The independent assignment asks learners to apply those steps and distinguish an installation from a backup. No installation is required.

The exact Microsoft installation and Australian Cyber Security Centre update pages were opened on 2026-11-29. Apple's app-download page appeared in official search results but returned a rate-limit response when opened, so its earlier 2026-11-27 review date was retained. Recheck it directly when access is available; do not present it as newly verified.

## Reviewed lesson: Virtualization Basics

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now works through a fictional 8 GB host and 4 GB guest memory budget, separates the installer ISO from the guest's virtual disk, clarifies snapshot and backup limits, and shows typical NAT, bridged, and host-only paths in text. Its guided and independent exercises ask the learner to label those parts without installing a VM. The next Linux lesson is linked for later step-by-step setup.

The exact IBM virtualization overview and Oracle VirtualBox 7.2 VM-creation pages were opened on 2026-11-29. They remain supplemental; Oracle's setup page is optional and does not require the learner to install a VM in this chapter.

## Reviewed lesson: Files, Terminals, and Permissions

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now traces absolute and relative paths in a text diagram, gives a first-terminal opening route and paper alternative, checks the practice folder before creation, separates the PowerShell parent/subfolder commands, breaks down a sample Linux permission string, and traces a missing-path error one check at a time. The independent exercise gives platform-specific inspection steps without changing permissions or removing files.

The exact Ubuntu command-line tutorial was opened on 2026-11-29. Its first terminal and navigation sections fit this chapter; later sections are optional and not needed for the exam.

## Reviewed lesson: Linux First Steps

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now checks the practice folder before any write, distinguishes the setup and location-changing commands from read-only inspection, explains each `printf` newline, shows expected and variable outputs for `cat`, `file`, and `ls`, and traces both a matching and nonmatching `grep` search. The independent exercise now walks the learner from invented input to predicted outputs while requiring them to choose their own lines and search word. A paper route remains available.

The exact Ubuntu command-line tutorial was opened again on 2026-11-29. Its opening and file-navigation sections support this chapter; later commands are optional.

## Reviewed lesson: Linux Users and Permissions

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now shows how Linux selects owner, group, or others bits, works through numeric `600` and `755`, and gives before/after permission strings and a `cat` check for the one-file `chmod` exercise. It tells learners to stop if the file is not theirs and keeps a paper route for learners without Linux. The Ubuntu supporting tutorial was opened on 2026-11-29; its users, groups, and permissions section supports this lesson, while its VM, administrator, and removal commands are outside this exercise.

## Reviewed lesson: Linux Processes and Services

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now traces a `ps` process from launch to exit, shows how to find its parent using PID and PPID columns, gives a two-refresh `top` observation, and breaks a fictional service status into loaded, active, enabled, and Main PID meanings. It gives a paper route if systemd is absent and keeps all live commands read-only. The exact Ubuntu `ps` and `systemctl` manpages were opened on 2026-11-29. The main reading is scoped to `ps` Description and Examples; the optional reading is scoped to `systemctl` list-units and status.

## Reviewed lesson: Linux Packages and Updates

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now follows a package lookup from local records to a proposed change, separates the installed version in `apt list --installed` from a possible candidate version in `apt show`, gives a question-by-question command guide, and asks the learner to review a fictional upgrade that also adds and removes packages. The live practice remains read-only and has a paper route. The exact Ubuntu Managing your software tutorial and optional Install and manage packages guide were opened on 2026-11-29; the supporting reading is scoped to update versus upgrade and `apt show`.

## Reviewed lesson: Linux Network Observation

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now explains each field in brief interface output, demonstrates replacing the example interface name with one from the learner's own output, traces local and remote destinations through fictional routes, and separates DNS lookup from route selection. The live commands remain read-only; learners without Linux can use the complete paper example. The exact Ubuntu Configuring networks and Networking key concepts pages were opened on 2026-11-29. The supporting reading is scoped to interface identification and verification output, with an explicit warning that the same page contains configuration commands outside this exercise.

## Reviewed lesson: Linux Logs and the Journal

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now reads a fictional entry field by field, connects timestamp and PID to their limits, shows expected `cat` and `tail` output for the practice file, and explains how unit, time, and count filters narrow a journal query. It retains the paper route and requires that real logs stay private. The exact Ubuntu Viewing and monitoring log files tutorial and Ubuntu `journalctl` manual were opened on 2026-11-29; the readings are scoped to file locations, viewing commands, and journal filtering.

## Reviewed lesson: SSH: A Safe First Connection

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now unpacks a fictional `ssh user@host` command without asking learners to run it, gives a three-question decision for verifying a first-connection fingerprint, and explains expected `ssh -V` behavior and the command-not-found paper route. It keeps user keys separate from host keys and requires independent confirmation of a changed host key. The exact Ubuntu OpenSSH server guide and Ubuntu `ssh` client manual were opened on 2026-11-29; reading is scoped to roles, keys, syntax, and host verification.

## Reviewed lesson: Bash Basics

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now traces a `printf` to `grep` pipeline line by line, states expected output before and after file append, shows how Bash passes single- versus double-quoted arguments, and demonstrates that `grep` status 1 can mean no match. The live exercises use invented data inside the learner's practice folder, with a paper route if that folder is absent. The exact Ubuntu command line in depth tutorial and command-line cheat sheet were opened on 2026-11-29.

## Reviewed lesson: Linux Troubleshooting

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now rewrites a vague network report into a time-bounded symptom, traces a missing-file hypothesis through two possible read-only outcomes, and guides learners to choose one relevant check instead of running every diagnostic command. The independent note asks for an alternative explanation and the result that would distinguish it. The exact Serverspace Linux troubleshooting guide and Ubuntu log tutorial were opened on 2026-11-29; the guide is restricted to its method sections because later commands can change state or generate traffic.

## Reviewed lesson: Basic Linux Hardening

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now turns the fictional access diagram into functions that must survive an authorized change, uses a report-reader example to show what separate defensive layers do, distinguishes a running service from a reachable service, and models one complete hardening-plan row. The assessment remains paper based and does not ask learners to change firewall, SSH, accounts, services, or packages. The exact Ubuntu Security suggestions and Introduction to security pages were opened on 2026-11-29; the first page's update, access-control, and network-security sections fit the lesson.

## Reviewed lesson: IPv4 Addresses and Subnetting

Reviewed on 2026-11-29 against the IPv4 questions in the original Networking Foundations bank. The lesson already had a chronological `/24` to `/26` explanation; this pass adds a block-start self-check for `.70` and `.130`, traces why `.65` can be a configured gateway for `.70` while `.1` is outside that subnet, and adds a scoped optional-reading section. The exact Cloudflare subnet article was opened on 2026-11-29. Its historical address-class discussion is explicitly marked as background because this lesson uses CIDR. The optional PowerCert YouTube page could not be fetched for direct verification; its resource review date remains unset and the lesson does not depend on it.

## Reviewed lesson: OSI and TCP/IP Models

Reviewed on 2026-11-29 against the network-model questions in the original Networking Foundations bank. The lesson now separates DNS lookup from the HTTP request, maps one TCP web example across the four TCP/IP layers, and traces an IP packet through a router while the local frame changes. It keeps the OSI mapping conceptual and notes that not every web connection uses TCP. The exact Cloudflare OSI guide was opened on 2026-11-29 as optional visual reading; its simplifications are not used as exam authority.

## Reviewed lesson: Switches and Routers

Reviewed on 2026-11-29 against the switching and routing questions in the original Networking Foundations bank. The lesson now contrasts a same-LAN frame with a packet sent through a gateway, labels the router's local MAC and Host B's destination IP separately, introduces ARP only as the local-address lookup, and adds a same-switch/different-VLAN prediction. The exact Cloudflare router page was opened on 2026-11-29; its router definition and routing-table explanation are scoped as optional reading.

## Reviewed lesson: DNS and DHCP

Reviewed on 2026-11-29 against the DNS and DHCP questions in the original Networking Foundations bank. The lesson now follows a fictional laptop through DHCP offer and acknowledgement, decodes A and AAAA records and a TTL using documentation addresses, and gives a complete paper route for the independent assignment. The exact Cloudflare DNS page and Microsoft DHCP Server overview were opened on 2026-11-29. Both are scoped as optional reading; the Microsoft page's server-management details are later-study material.

## Reviewed lesson: The TCP Handshake

Reviewed on 2026-11-29 against the TCP questions in the original Networking Foundations bank. The lesson now labels a fictional source and destination IP:port pair, explains what each handshake message establishes, and compares no reply, RST, and a completed setup without treating any as a full website verdict. It adds a scoped optional Wireshark reference and keeps the paper route for learners without capture software. The exact Wireshark User's Guide was opened on 2026-11-29. The Packet Tracer practice remains a separate guided lab with learner-confirmed observations, not automatic `.pkt` validation.

## Reviewed lesson: LANs, WANs, WLANs, and VLANs

Reviewed on 2026-11-29 against its ten original chapter questions. The lesson now asks three separate questions about one wireless laptop—local scope, attachment method, and logical group—and follows a student broadcast and a cross-VLAN IP packet as different decisions. It keeps the independent exercise on paper. The exact Cloudflare LAN and WAN pages and Cisco VLAN configuration guide were opened on 2026-11-29; Cisco's definition is used only for optional background, not its switch commands.

The remaining 29 lessons still need this deeper newcomer review. The overall teaching-template item remains open.
