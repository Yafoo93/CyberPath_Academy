# Two-LAN Packet Tracer lab

## What changed

The networking course and TCP lesson link to `/courses/networking-foundations/labs/two-lan-routing`. Before the lab, learners are directed to the [setup video supplied by the project owner](https://youtu.be/qZB_biPOBwA?si=Ug8vC2St2P51TZsD) and a written two-PC warm-up for first-time users. The video link has not been independently reviewed; the written warm-up remains complete on its own. The lab then presents the original two-LAN topology, addressing table, router configuration example, verification commands, troubleshooting prompts, and six required rubric criteria. An authenticated learner can submit all six confirmations with an optional short note. PostgreSQL stores one submission per learner and lab version. The result is labelled **learner-confirmed** because the academy does not inspect a `.pkt` file. Uploads are not accepted.

## Local acceptance check

The local migration and seed were applied. Keep PostgreSQL running and start `npm run dev`. Sign in and follow the earlier course and networking lessons until the TCP lesson is available. Then open Networking Foundations → **Open lab**. A direct lab URL remains locked while its lesson prerequisites are unmet.

1. Complete the two-PC warm-up first. Confirm you can place devices, connect them, set addresses, and see ping replies. Then read the addressing table and build the two-LAN topology in a separate Packet Tracer project. Interface names vary by router model; use `show ip interface brief` to find yours. Run the four pings shown on the lab page.
2. Try submitting with a checkbox left empty. The browser should block submission; the server also rejects missing confirmations.
3. After observing the required outputs, check all six boxes, optionally add a short plain-text note, and submit. Confirm the page says **Lab submitted** and **learner-confirmed**. Reload; the saved state should remain.
4. Sign in as a second learner. Their lab must still show an unsubmitted checklist. Submitting as the second learner must not change the first learner's record.
5. To check input limits, try a note longer than 500 characters or containing HTML angle brackets. It must be rejected. Do not upload files or enter passwords, private addresses, or real network evidence.

The submission is database evidence for lesson progression. It does not mark the TCP lesson complete by itself: the learner also needs a passed networking chapter exam and must use **Mark lesson complete** on the TCP lesson page. Stop `npm run dev` before regenerating the Prisma client on Windows.
