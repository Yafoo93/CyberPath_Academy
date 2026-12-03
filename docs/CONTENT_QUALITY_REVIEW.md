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

## Reviewed lesson: Private Addresses and NAT

Reviewed on 2026-12-02 against the original Networking Foundations chapter questions. The lesson now defines source and destination ports, follows all four packet stages from PC A to a fictional HTTPS server and back, and identifies which packet field the router rewrites in each direction. The independent assignment applies the same model to PC B, whose distinct outward port prevents replies from being mixed up. All addresses and ports in the exercise are invented; no router access is needed.

The exact IANA private-use address page, Cisco NAT overview, and IANA special-purpose address registry were opened on 2026-12-02. Cisco reading is scoped to its definition and basic NAT/PAT explanation; the registry remains optional advanced reading. No exam questions changed.

## Reviewed lesson: Protocols and Ports

Reviewed on 2026-12-02 against its original ten chapter questions and the UDP detail highlighted by the CDAC comparison. The lesson now explains TCP's ordered stream and UDP's datagrams through a conventional DNS-versus-HTTPS choice, spells out the five endpoint fields, and follows separate DNS and web request/reply pairs in a four-row table. The independent paper assignment asks learners to choose their own source ports and identify which reply contains the page. The example explicitly allows DNS over TCP and HTTP/3 over QUIC/UDP.

The exact Cloudflare computer-port page, MDN HTTP overview, and IANA service-name and port registry were opened on 2026-12-02. MDN reading is scoped to its opening client/server explanation; the IANA registry remains optional reference material. No exam questions changed.

## Reviewed lesson: TLS and HTTPS

Reviewed on 2026-12-02 against its ten original chapter questions. The handshake diagram now shows both endpoints deriving matching session keys, without implying a completed key or the server's private key is sent across the network. A fictional certificate check changes the hostname and expiry one at a time, and a mixed-content example explains why a browser may block or upgrade an HTTP subresource. The independent assignment asks learners to label the name, date, and trust-chain checks.

The exact MDN Transport Layer Security and Cloudflare TLS handshake pages were opened on 2026-12-02. MDN's introductory, handshake, server-authentication, and mixed-content sections support the lesson. Cloudflare's TLS 1.3 section is optional; its historical RSA walkthrough is explicitly outside the exam. No exam questions changed.

## Reviewed lesson: Network Time Synchronization

Reviewed on 2026-12-02 against its ten original chapter questions. The fictional log comparison now gives the laptop a possible two-minute fast-or-slow offset, converts its local timestamp to UTC, and derives a `09:59`–`10:03` possible event window. That window crosses the server's `10:02` event, so learners can see why event order is unknown. Guided practice repeats the calculation, and the reading guidance now points to the short Ubuntu introduction and the optional read-only chrony status example.

The exact Ubuntu time-synchronization and chrony pages were opened on 2026-12-02. The former had redirected; its direct documentation URL is now seeded. No exam questions changed.

## Reviewed lesson: Network Storage: NAS and SAN

Reviewed on 2026-12-02 against its ten original chapter questions. The lesson now traces a student's named-file request to a NAS and a student's app request through a server to a SAN block volume. It explains that a database does not inherently require a SAN, and uses an accidental deletion at 14:00 to separate mirrored disks, a protected 12:00 backup, and access permissions. The independent assignment labels the filesystem owner in each path.

The exact Red Hat NAS and IBM SAN-versus-NAS pages were opened on 2026-12-02. Red Hat reading is scoped to its overview and storage-type comparison because other sections contain distracting analogies. Ubuntu's NFS page redirected; its direct URL was opened and seeded, and reading is restricted to its opening description. No exam questions changed.

## Reviewed lesson: Guided Packet Observation

Reviewed on 2026-12-02 against its ten original chapter questions. The lesson now tells first-time Wireshark users how to distinguish the downloaded `.cap` file from the sample webpage, where to enter and clear the `http` display filter, and what to check if no rows appear. It keeps the original five-row paper capture as a complete alternative when installation or download is unavailable. No claim is made about exact packet numbers or the sample's full contents.

The exact Wireshark Open Capture Files and Filtering Packets While Viewing guide sections were opened on 2026-12-02. The sample index was opened at its working lowercase URL and lists `http.cap` as a simple HTTP request and response; the binary itself could not be inspected with the web reader. The seed, setup guide, and slice note now point to the direct guide and sample-index pages. No exam questions changed.

## Reviewed lesson: Security Goals, Threats, and Risk

Reviewed on 2026-12-02 against its ten original chapter questions and the CDAC comparison. The lesson now distinguishes information security, cybersecurity, and privacy through paper records, a school web app, and data-retention decisions. A browser-to-app-to-storage journey connects these labels to the asset and CIA goals. The clinic practice and library assignment ask learners to notice a privacy question as well as a digital-system risk.

NIST's information-security glossary and Cybersecurity Basics page were opened on 2026-12-02. The older CISA PDF appeared in official search results but could not be opened directly; it remains optional with its earlier review date, and the lesson does not depend on it. No exam questions changed.

## Reviewed lesson: Defense in Depth and Zero Trust

Reviewed on 2026-12-02 against its ten original chapter questions. The lesson now shows sign-in and record-specific authorization on the request path, with logging and recovery as separate supporting actions. A worked exposed-password case follows what each control can still do and what cannot be undone after information is disclosed. The independent assignment asks learners to label those roles and the remaining harm.

The exact Cloudflare zero-trust explanation and NIST defense-in-depth glossary were opened on 2026-12-02. Cloudflare's introduction and core principles are scoped as supporting reading; the formal NIST definition remains optional. No exam questions changed.

## Reviewed lesson: Identity and Access

Reviewed on 2026-12-02 against its ten original chapter questions. The lesson now explains the role and risk of a browser session cookie, compares two requests by the same signed-in learner against different record owners, and follows a departing mentor through role removal and session invalidation. The independent assignment asks for both permitted and denied requests by one account, plus an access-removal decision. No real account or password is needed.

The exact Cloudflare access-control page was opened on 2026-12-02 and supports the authentication-versus-authorization distinction. The CISA MFA PDF appeared in official search results but could not be opened directly; it remains optional with its earlier review date. No exam questions changed.

## Reviewed lesson: Cryptography Basics

Reviewed on 2026-12-02 against its ten original chapter questions and the CDAC comparison. The lesson now distinguishes a digital signature from encryption, traces a gateway-to-gateway IPsec protected path, and works an OpenPGP note encrypted for Ben and signed by Ada. It identifies which public and private keys belong to each job, where tunnel protection ends, and why key identity matters. The guided practice, paper assignment, and knowledge checks apply these concepts without requiring installation or real secrets.

The exact Cloudflare encryption and IPsec explanations, NIST hash glossary, and GNU Privacy Handbook were opened on 2026-12-02. The handbook is optional and scoped to its conceptual encryption and signature sections because its command samples and key sizes are historical. No exam questions changed; the new examples are checked in the lesson's guided and independent work.

## Reviewed lesson: Common Attacks and Malware

Reviewed on 2026-12-02 against its ten original chapter questions and the CDAC comparison. The lesson now walks a beginner through an unexpected sign-in message, independent verification, and reporting. A second branch distinguishes a clicked link from an entered password or approved MFA prompt. A three-step personal protection routine covers preparation, suspicious requests, and honest incident reporting. The independent assignment asks for an observed-versus-inferred decision after a click. No exam questions changed.

The exact Cloudflare DDoS introduction was opened on 2026-12-02. CISA's phishing tip sheet appeared in official search results with its contents, but the PDF could not be opened directly in the reader; it retains its earlier review date. The original lesson stands without either resource.

## Reviewed lesson: Vulnerability Management Basics

Reviewed on 2026-12-02 against its ten original chapter questions. The lesson now follows an advisory through the product, version, and feature checks for a public site and an isolated practice VM. A worked ticket explains the priority decision and what remains unknown. A completion note distinguishes a fix check from a service check and makes clear that an update is not proof that no incident occurred. The independent assignment asks learners to draft both checks. No exam questions changed.

The exact NIST patch-management publication page was opened on 2026-12-02. The CISA healthcare PDF's vulnerability-management sequence appeared in official search results, but the PDF could not be opened directly in the reader; its earlier review date remains. The lesson limits its reading request to that section and does not depend on the external resources.

## Reviewed lesson: Security Detection and Monitoring

Reviewed on 2026-12-02 against its ten original chapter questions. The lesson now applies a specific failed-sign-in rule to fictional events, explains how the same match can be a false positive and what the rule could miss, and contrasts alert-only IDS behavior with IPS blocking. A worked triage note names observed events, source, time zone, uncertainty, and an authorized next check. The independent assignment asks learners to name the rule and triggering lines before making a note. No exam questions changed.

The exact Microsoft SIEM introduction and Cisco IDS/IPS profile guide were opened on 2026-12-02. Reading is scoped to their introductory definitions and main functions, avoiding vendor setup steps. Both seeded review dates were updated.

## Reviewed lesson: Incident Response Basics

Reviewed on 2026-12-02 against its ten original chapter questions. A worked decision trail now starts with the support desk's alert record, then shows what the authorized team asks during analysis, containment, eradication, recovery, and review. The lesson distinguishes a denied access request from evidence that a rule needs changing and limits the case conclusion to the logs available. The independent note now requires a decision owner and supporting evidence for each proposed action. No exam questions changed.

The exact NIST SP 800-61 Rev. 3 publication page was opened on 2026-12-02 and its seeded review date updated. The CISA federal playbooks appeared in official search results but the PDF could not be opened directly; its earlier review date remains. The lesson labels the CISA playbooks as an optional historical example because they use the earlier NIST revision's phases.

## Reviewed lesson: Digital Forensics Basics

Reviewed on 2026-12-02 against its ten original chapter questions. The lesson now gives a three-step fictional custody record with a preserved master, working copy, and hash comparison. It states what matching or differing hashes support without treating hashes as proof of log truth. The portal clock offset now has an explicit 30-second uncertainty and the adjusted event window is calculated as 10:03:30–10:04:30 UTC. Guided and independent work use those limits; no real collection is requested. No exam questions changed.

The exact NIST digital-forensics glossary and SP 800-86 publication pages were opened on 2026-12-02. Reading is scoped to the glossary definitions and the optional older guide's publication overview. Both seeded review dates were updated.

## Reviewed lesson: Threat Intelligence and ATT&CK Basics

Reviewed on 2026-12-02 against its ten original chapter questions. The lesson now gives a real, conditional mapping to MITRE Create Account (T1136) under Persistence. A worked table compares the reported domain with the fictional local records, separates observed account creation from an unproven adversarial goal, and identifies the authorized approval check that would help. Guided and independent work reinforce that mapping is a hypothesis, not attribution. No exam questions changed.

The exact MITRE Get Started, Enterprise Matrix, and Create Account pages were opened on 2026-12-02. The new T1136 page is optional, and all three seeded resources have that review date.

## Reviewed lesson: Security Frameworks and Ethics

Reviewed on 2026-12-02 against its ten original chapter questions and the CDAC comparison. The lesson now works through a tutor's written authorization for an invented local app, contrasts vulnerability assessment with a more active penetration test, and specifies the additional objectives, methods, stopping conditions, and contact needed for the latter. A possible result-access finding models observation, uncertainty, requested validation, server-side remediation, and a regression check without real user data. The independent assignment now requires these boundaries. No exam questions changed.

The exact NIST CSF FAQ and CIS Controls list were opened on 2026-12-02. Reading is scoped to the Framework Components answers and the optional CIS introduction. Both seeded review dates were updated.

## Reviewed lesson: Cloud Services and Shared Responsibility

Reviewed on 2026-12-02 against its ten original chapter questions. A worked PaaS club-form map now assigns platform, code, access, deployment-account, and recovery decisions to the provider or school. A public-cloud example separates deployment from service models. The paper checks cover ongoing cost, minimum data, access, and recovery without creating a cloud account. Guided and independent work use the same boundary. No exam questions changed.

The exact Microsoft Learn beginner module and AWS cloud-model comparison were opened on 2026-12-02. Reading is scoped to the relevant units and model descriptions; sign-up and vendor module assessments are not required. Both seeded review dates were updated.

## Reviewed lesson: Cloud Storage and Data Protection

Reviewed on 2026-12-02 against its ten original chapter questions. The lesson now separates storage shape from privacy by showing that a private report can use object or file storage. A staff request and departure trace the access decision. A 14:00 deletion with three current replicas and a protected 12:00 version shows why redundancy does not guarantee recovery, what edits might be lost, and why permissions must be rechecked after restoration. Guided and independent work use the same case. No exam questions changed.

The exact Google Cloud storage overview and Microsoft Learn Azure storage module were opened on 2026-12-02. Reading is scoped to storage types and the optional redundancy/storage-service units. Both seeded review dates were updated.

## Reviewed lesson: Cloud Identity and Access

Reviewed on 2026-12-02 against its ten original chapter questions. A request table now compares Ada's allowed read with her denied delete, Bo's denied report read, and the photo app's allowed upload. It explains that a teacher role still needs a report-specific check. A contractor departure example removes the grant, addresses remaining sessions or credentials according to the service, and verifies that the old task fails. Guided and independent work apply the same rules. No exam questions changed.

The exact Microsoft Learn identity module and AWS least-privilege page were opened on 2026-12-02. Reading is scoped to introductory identity units and AWS's opening explanation; no account setup is required. Both seeded review dates were updated.

## Reviewed lesson: Cloud Compute and Serverless

Reviewed on 2026-12-02 against its ten original chapter questions. The photo-preview example now follows an upload through storage, a limited workload identity, function execution, output, and failure or duplicate-event handling. A compact choice guide compares a short event job, a continuously available portal, and a legacy program that needs a custom guest OS. Guided and independent work use the same decision questions without requiring deployment. No exam questions changed.

The exact Microsoft Learn compute module and Google Cloud serverless introduction were opened on 2026-12-02. Reading is scoped to the relevant units and opening concepts; account creation and vendor assessments are not required. Both seeded review dates were updated.

## Reviewed lesson: Infrastructure as Code and Deployment Flow

Reviewed on 2026-12-02 against its ten original chapter questions. A worked plan review now compares a request for approved public previews with a proposed public-read change to an entire storage area. It names the resource, permission, narrower design, and post-change access checks. The lesson distinguishes configuration, tool state, and actual resources, and shows why a drift correction needs an explanation before apply. Guided and independent work use those decisions without requiring a cloud account. No exam questions changed.

The exact HashiCorp IaC introduction and Microsoft Bicep learning-path overview were opened on 2026-12-02. Reading is scoped to conceptual sections; interactive terminals, vendor setup, and deployment tutorials are not required. Both seeded review dates were updated.

## Reviewed lesson: Cloud Providers, Regions, and Service Choices

Reviewed on 2026-12-03 against its ten original chapter questions. A worked Zone 1 failure shows that a second website instance needs routing and available registration data to keep serving learners. The region decision now proceeds from data-location and interruption requirements to service availability, zone design, cost, and recovery. The exact Microsoft Learn, AWS, and Google Cloud region pages were opened on 2026-12-03; their seeded review dates were updated. No exam questions changed.

## Reviewed lesson: Python Foundations for Security

Reviewed on 2026-12-03 against its ten original chapter questions. The loop now traces each value and explains the difference between printing intermediate counts and one final total. Python's official tutorial was checked and explicitly scoped because it assumes prior programming knowledge. The optional Automate the Boring Stuff chapter was updated to its verified third edition. No exam questions changed.

## Reviewed lesson: Python Files, Functions, and Safe Parsing

Reviewed on 2026-12-03 against its ten original chapter questions. Both examples now remove line endings with `rstrip("\r\n")` while preserving spaces, so the prose and code agree that `DENY ` is invalid under exact matching. Missing-file and UTF-8 handling remain explicit. The exact Python file I/O and exceptions pages were opened; their seeded review dates were updated. No exam questions changed.

## Reviewed lesson: Python Dictionaries and JSON

Reviewed on 2026-12-03 against its ten original chapter questions. A three-gate table now separates malformed JSON, a valid but wrong top-level shape, and an invalid event status. The assignment asks learners to name the field that the program has not validated. The exact Python dictionaries and `json` reference pages were opened; their seeded review dates were updated. No exam questions changed.

## Reviewed lesson: Bash Scripting for Security

Reviewed on 2026-12-03 against its ten original chapter questions. A four-line trace now shows each `case` branch and both counters. The lesson also explains why Windows line endings can affect exact matches inside a Linux VM without instructing learners to modify real logs. The exact Ubuntu Wiki and GNU Bash manual pages were opened; Ubuntu reading is scoped to scripting concepts because its wider command examples are unnecessary. Seeded review dates were updated. No exam questions changed.

## Reviewed lesson: PowerShell Scripting for Security

Reviewed on 2026-12-03 against its ten original chapter questions. A branch-by-branch paper trace makes the no-policy-change route complete, and the assignment now checks predicted counts after a lowercase label. The exact Microsoft Learn getting-started and execution-policy pages were opened; seeded review dates were updated. No exam questions changed.

## Reviewed lesson: JavaScript Data and Safe Output

Reviewed on 2026-12-03 against its ten original chapter questions. The lesson now explains why the summary prints once after the loop and what `textContent` visibly does to a markup-looking string on a blank page. The paper assignment includes the same prediction. The exact MDN JavaScript fundamentals and `eval()` pages were opened; seeded review dates were updated. No exam questions changed.

All 50 current lessons have completed the deeper newcomer review. The structural teaching-template item is complete. The [CDAC coverage audit](CDAC_OUTLINE_COVERAGE.md) still lists specific beginner additions and later pathways; those follow-up objectives remain open on the development checklist.

## CDAC beginner follow-up: network topology

On 2026-12-03, the existing network scope lesson gained original star, bus, ring, and mesh sketches, a physical-versus-logical VLAN example, guided reasoning, and a paper assignment. A new topology question is in chapter exam version 2, with the original ten questions retained for version 1. The Networking Foundations final advances to version 9 and keeps its eight-lesson balance; historical final question versions remain linked separately. The other partial beginner objectives in the CDAC audit remain open.

The next CDAC follow-up added a complete local ARP request/reply to Network Scope and a worked DNS-versus-traditional-HTTPS transport choice to Protocols and Ports. New questions advance the respective chapter exams to versions 3 and 2. Networking final version 10 includes the current banks while the earlier versions retain their original question sets. The remaining CDAC beginner gaps stay open.

The Wireless Connections CDAC follow-up adds original WPA2/WPA3, guest-network, and public-hotspot decisions with a paper exercise. Two new questions advance its chapter exam to version 2 and the Fundamental IT Skills final to version 5. The historical final question versions retain the earlier wireless bank. Other partial beginner gaps remain open.

The Basic Linux Hardening CDAC follow-up adds an original inbound packet-rule table, two packet traces, and a firewall-versus-NAT distinction without requiring a live configuration change. Two new questions advance its chapter exam to version 2 and Operating Systems final to version 12. The final's earlier hardening question version remains linked for historical attempts.
