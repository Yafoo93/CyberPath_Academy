import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireLearner } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { labRubricSchema } from "@/lib/validation/lab";
import { getProgressionSnapshot } from "@/lib/progression/lesson-state";
import { submitLab } from "./actions";

type Props = {
  params: Promise<{ courseSlug: string; labSlug: string }>;
  searchParams: Promise<{ error?: string; submitted?: string }>;
};

async function getLab(courseSlug: string, labSlug: string) {
  return prisma.lab.findFirst({
    where: {
      slug: labSlug,
      published: true,
      lesson: {
        published: true,
        chapter: {
          module: {
            course: {
              slug: courseSlug,
              published: true,
              path: { slug: "cybersecurity-foundations" },
            },
          },
        },
      },
    },
    include: {
      lesson: {
        select: {
          title: true,
          chapter: {
            select: {
              module: {
                select: { course: { select: { title: true, slug: true } } },
              },
            },
          },
        },
      },
    },
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseSlug, labSlug } = await params;
  const lab = await getLab(courseSlug, labSlug);
  return { title: `${lab?.title ?? "Lab not found"} | CyberPath Academy` };
}

export default async function LabPage({ params, searchParams }: Props) {
  const { courseSlug, labSlug } = await params;
  const lab = await getLab(courseSlug, labSlug);
  if (!lab) notFound();
  if (lab.slug !== "two-lan-routing") notFound();
  const user = await requireLearner(`/courses/${courseSlug}/labs/${labSlug}`);
  const progression = await getProgressionSnapshot(user.id);
  const access = progression.states.get(lab.lessonId);
  if (!access?.eligible)
    return (
      <main id="main-content" className="lesson-page">
        <p className="eyebrow">Lab locked</p>
        <h1>{lab.title}</h1>
        <p>Complete the earlier lessons before starting this lab.</p>
        <ul>
          {access?.accessMissing.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Link href={`/courses/${courseSlug}`}>Back to course</Link>
      </main>
    );
  const rubric = labRubricSchema.safeParse(lab.rubric);
  if (!rubric.success) throw new Error("Published lab rubric is invalid.");
  const submission = await prisma.labSubmission.findUnique({
    where: {
      userId_labId_labVersion: {
        userId: user.id,
        labId: lab.id,
        labVersion: lab.version,
      },
    },
    select: { submittedAt: true, status: true, notes: true },
  });
  const { error, submitted } = await searchParams;

  return (
    <main id="main-content" className="lesson-page lab-page">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          <li>
            <Link href="/roadmap">Roadmap</Link>
          </li>
          <li>
            <Link href={`/courses/${courseSlug}`}>
              {lab.lesson.chapter.module.course.title}
            </Link>
          </li>
          <li aria-current="page">{lab.title}</li>
        </ol>
      </nav>
      <p className="eyebrow">Networking practice lab</p>
      <h1>{lab.title}</h1>
      <p>
        Build two small networks on your own computer, then confirm the outputs
        you actually observed. Your submission is{" "}
        <strong>learner-confirmed</strong>. CyberPath Academy does not inspect
        your Packet Tracer file or independently verify the topology.
      </p>
      <p>
        <strong>Before you begin:</strong> Follow the{" "}
        <Link href="/tool-setup#packet-tracer">
          step-by-step Packet Tracer setup guide
        </Link>
        . Work only in your own practice project. No account credentials,
        screenshots, or <code>.pkt</code> files are uploaded here.
      </p>

      <section id="packet-tracer-intro" aria-labelledby="intro-heading">
        <h2 id="intro-heading">First time using Packet Tracer? Start here</h2>
        <p>
          Packet Tracer is a network simulator. You place virtual devices on a
          canvas, connect their ports, give them addresses, and test how packets
          move. A <strong>PC</strong> sends or receives data. A{" "}
          <strong>switch</strong> connects devices in one local network. A{" "}
          <strong>router</strong> connects different networks. An{" "}
          <strong>IP address</strong> identifies a device in a network; a{" "}
          <strong>default gateway</strong> is the router address a PC uses for
          another network.
        </p>
        <p>
          <strong>Watch the Packet Tracer setup guide:</strong>{" "}
          <a
            href="https://youtu.be/qZB_biPOBwA?si=Ug8vC2St2P51TZsD"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open the setup video (opens in a new tab)
          </a>
          . Pause and replay the parts you need, then try the two-PC warm-up
          below. The written steps also work if you cannot watch the video.
        </p>
        <h3>Ten-minute warm-up: connect two PCs</h3>
        <ol>
          <li>
            Open a new <strong>Logical</strong> workspace. The large blank area
            is your canvas. The device categories are along the bottom. Hover
            over an icon if you are unsure of its name.
          </li>
          <li>
            Choose <strong>End Devices</strong> and place two PCs. Choose{" "}
            <strong>Network Devices → Switches</strong> and place one switch
            between them.
          </li>
          <li>
            Choose the <strong>Connections</strong> category (the cable icon).
            Select the automatic connection option if available. Click PC-1 and
            its Ethernet port, then the switch and an available Ethernet port.
            Repeat for PC-2. A line represents each cable.
          </li>
          <li>
            Open PC-1 → <strong>Desktop → IP Configuration</strong>. Set address{" "}
            <code>192.168.10.10</code> and mask <code>255.255.255.0</code>. On
            PC-2, use <code>192.168.10.11</code> with the same mask. Leave the
            gateway blank for this one-network warm-up.
          </li>
          <li>
            Wait for the connection indicators to turn active. On PC-1, open{" "}
            <strong>Desktop → Command Prompt</strong> and run{" "}
            <code>ping 192.168.10.11</code>. Repeat once if the first attempt
            times out while the simulator learns the local link.
          </li>
          <li>
            <strong>Check it works:</strong> You see ping replies from PC-2.
            Save this small project separately. If it fails, check both cables,
            the two addresses, the matching masks, and the switch port
            indicators before moving on.
          </li>
        </ol>
        <p>
          You have now used the canvas, device palette, ports, PC settings, and
          command prompt. The full exercise below adds a router and a second
          network. In that exercise, each PC needs a gateway because its
          destination is on another network.
        </p>
      </section>

      <section aria-labelledby="goal-heading">
        <h2 id="goal-heading">What you will build</h2>
        <p>
          Put PC-A and Switch-A in LAN A. Put PC-B and Switch-B in LAN B.
          Connect each switch to a different interface on Router-1. The router
          moves packets between the two address ranges.
        </p>
        <figure className="lab-topology">
          <div
            className="lab-topology-line"
            aria-label="PC-A connects to Switch-A, then Router-1, then Switch-B, then PC-B"
          >
            <span>PC-A</span>
            <span aria-hidden="true">→</span>
            <span>Switch-A</span>
            <span aria-hidden="true">→</span>
            <span>Router-1</span>
            <span aria-hidden="true">→</span>
            <span>Switch-B</span>
            <span aria-hidden="true">→</span>
            <span>PC-B</span>
          </div>
          <figcaption>
            LAN A: 192.168.10.0/24 on the left. LAN B: 192.168.20.0/24 on the
            right.
          </figcaption>
        </figure>
        <table className="lab-addresses">
          <caption>Addressing plan</caption>
          <thead>
            <tr>
              <th scope="col">Device/interface</th>
              <th scope="col">IPv4 address</th>
              <th scope="col">Mask</th>
              <th scope="col">Gateway</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">PC-A</th>
              <td>192.168.10.10</td>
              <td>255.255.255.0</td>
              <td>192.168.10.1</td>
            </tr>
            <tr>
              <th scope="row">Router-1, LAN A port</th>
              <td>192.168.10.1</td>
              <td>255.255.255.0</td>
              <td>—</td>
            </tr>
            <tr>
              <th scope="row">Router-1, LAN B port</th>
              <td>192.168.20.1</td>
              <td>255.255.255.0</td>
              <td>—</td>
            </tr>
            <tr>
              <th scope="row">PC-B</th>
              <td>192.168.20.10</td>
              <td>255.255.255.0</td>
              <td>192.168.20.1</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section aria-labelledby="build-heading">
        <h2 id="build-heading">Build it step by step</h2>
        <ol>
          <li>
            Add two PCs, two switches, and a router with two Ethernet
            interfaces. Connect each PC to its switch and each switch to one
            router port. Use the cable type suggested by the simulator.
          </li>
          <li>
            On each PC, open its IP configuration and enter the address, mask,
            and gateway from the table. The switches need no IP configuration
            for this exercise.
          </li>
          <li>
            On the router CLI, identify its two Ethernet interface names with{" "}
            <code>show ip interface brief</code>. They may be named differently
            from the example below.
          </li>
          <li>
            Configure one router interface for LAN A and the other for LAN B.
            Replace the example interface names with the names on your router.
            Enable both interfaces with <code>no shutdown</code>.
          </li>
        </ol>
        <pre>
          <code>{`enable
configure terminal
interface gigabitEthernet 0/0
ip address 192.168.10.1 255.255.255.0
no shutdown
exit
interface gigabitEthernet 0/1
ip address 192.168.20.1 255.255.255.0
no shutdown
end
show ip interface brief`}</code>
        </pre>
        <p>
          The interface display should show both configured ports as{" "}
          <code>up/up</code>. If the simulator is still settling after cabling,
          wait for its link indicators before testing.
        </p>
      </section>

      <section aria-labelledby="verify-heading">
        <h2 id="verify-heading">Verify the outputs</h2>
        <p>
          On PC-A, open its command prompt and run{" "}
          <code>ping 192.168.10.1</code>, then <code>ping 192.168.20.10</code>.
          On PC-B, run <code>ping 192.168.20.1</code>, then{" "}
          <code>ping 192.168.10.10</code>. A first ping can time out while
          devices learn local link addresses; repeat it and look for replies.
          Record what you actually see.
        </p>
        <p>
          If a gateway ping fails, recheck the address, mask, gateway, cable,
          and router interface state for that PC. If gateway pings work but
          cross-LAN pings fail, compare both subnets and gateways, and inspect
          the router interfaces. Do not claim a successful result based only on
          the configuration you typed.
        </p>
        <p>
          <strong>Reflection:</strong> Why does PC-A send traffic for
          192.168.20.10 to 192.168.10.1 rather than directly to PC-B? What would
          happen if PC-A used 192.168.20.1 as its gateway? How would you
          distinguish a routing problem from a DNS problem here?
        </p>
      </section>

      <section aria-labelledby="rubric-heading">
        <h2 id="rubric-heading">Rubric and confirmation</h2>
        <p>
          All six criteria are required. Confirm each one only after checking it
          in your local project. This is a self-verification record, not
          automatic validation of a <code>.pkt</code> file.
        </p>
        {submission ? (
          <div className="lab-confirmed" role="status">
            <h3>Lab submitted</h3>
            <p>
              Recorded as learner-confirmed on{" "}
              {submission.submittedAt.toLocaleDateString("en-GB")}. Your
              checklist is saved for this lab version.
            </p>
            {submission.notes && <p>Your note: {submission.notes}</p>}
          </div>
        ) : (
          <>
            {submitted === "1" && <p role="status">Submission saved.</p>}
            {error && (
              <p role="alert" className="form-error">
                {error === "incomplete"
                  ? "Confirm every required criterion after verifying its output."
                  : "The submission was invalid. Use plain text notes of at most 500 characters and try again."}
              </p>
            )}
            <form action={submitLab} className="lab-form">
              <input type="hidden" name="labId" value={lab.id} />
              <input type="hidden" name="labVersion" value={lab.version} />
              <fieldset>
                <legend>What I verified in my local project</legend>
                {rubric.data.criteria.map((criterion) => (
                  <label key={criterion.id} className="lab-check">
                    <input
                      type="checkbox"
                      name={`confirm:${criterion.id}`}
                      required
                    />
                    <span>{criterion.label}</span>
                  </label>
                ))}
              </fieldset>
              <label htmlFor="lab-notes">
                Optional note about your result or troubleshooting (500
                characters max)
              </label>
              <textarea id="lab-notes" name="notes" maxLength={500} rows={4} />
              <button type="submit">Submit learner-confirmed checklist</button>
            </form>
          </>
        )}
      </section>
      <p>
        <Link href={`/courses/${courseSlug}`}>
          Back to {lab.lesson.chapter.module.course.title}
        </Link>
      </p>
    </main>
  );
}
