import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Set up your practice tools | CyberPath Academy",
};

export default function ToolSetupPage() {
  return (
    <main id="main-content" className="lesson-page tool-setup-page">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          <li>
            <Link href="/roadmap">Roadmap</Link>
          </li>
          <li aria-current="page">Practice tool setup</li>
        </ol>
      </nav>
      <p className="eyebrow">Before you practice</p>
      <h1>Set up your practice tools</h1>
      <p>
        Start with the tools for your current course. Fundamental IT Skills uses
        tools already on your computer. Operating Systems begins with a
        built-in terminal and offers a guided Linux setup for later practice.
        The networking lab needs Packet Tracer. Wireshark is optional for the
        current TCP exercise.
      </p>
      <nav aria-label="Tool setup sections" className="tool-setup-nav">
        <a href="#basics">Built-in tools</a>
        <a href="#terminal">Terminal</a>
        <a href="#linux">Linux practice</a>
        <a href="#packet-tracer">Packet Tracer</a>
        <a href="#wireshark">Wireshark (optional)</a>
      </nav>

      <section id="basics" aria-labelledby="basics-heading">
        <h2 id="basics-heading">1. Fundamental IT Skills: use what you have</h2>
        <p>
          <strong>Install:</strong> Nothing. You need a current browser, your
          operating system settings, and a place to write short notes.
        </p>
        <ol>
          <li>
            Open your computer&apos;s settings and find the page that shows the
            operating system, processor, and installed memory.
          </li>
          <li>
            Open the built-in performance view: Task Manager on Windows,
            Activity Monitor on macOS, or your Linux desktop&apos;s system
            monitor.
          </li>
          <li>
            Create a folder named <code>CyberPath-Practice</code> in your own
            documents folder. Save only your practice notes there.
          </li>
          <li>
            <strong>Check it works:</strong> Write down your operating system
            and memory amount without recording a serial number or password.
          </li>
        </ol>
        <p>
          <Link href="/courses/fundamental-it-skills">
            Go to Fundamental IT Skills
          </Link>
        </p>
      </section>

      <section id="terminal" aria-labelledby="terminal-heading">
        <h2 id="terminal-heading">2. Operating Systems: open a terminal</h2>
        <p>
          <strong>Install:</strong> Nothing for the introductory lesson. Use the
          shell already provided by your system.
        </p>
        <ol>
          <li>
            <strong>Windows:</strong> Open Start, search for <em>PowerShell</em>
            , and open a normal window. Do not choose “Run as administrator.”
            Type <code>Get-Location</code>, then <code>Get-ChildItem</code>.
          </li>
          <li>
            <strong>macOS:</strong> Open Applications → Utilities → Terminal.
            Type <code>pwd</code>, then <code>ls</code>.
          </li>
          <li>
            <strong>Linux:</strong> Open your desktop&apos;s Terminal app. Type{" "}
            <code>pwd</code>, then <code>ls</code>.
          </li>
          <li>
            <strong>Check it works:</strong> The first command prints your
            current folder; the second lists its contents. You should not need
            elevated privileges.
          </li>
        </ol>
        <p>
          The introductory lesson provides Windows PowerShell and Linux
          examples. A Windows learner can finish that introduction using
          PowerShell. The next Linux lesson has a separate setup route below.
        </p>
        <p>
          <Link href="/courses/operating-systems">Go to Operating Systems</Link>
        </p>
      </section>

      <section id="linux" aria-labelledby="linux-heading">
        <h2 id="linux-heading">3. Linux first steps: choose a practice route</h2>
        <p>
          The Linux first-steps chapter can be completed with its written
          prediction exercise if you cannot use Linux yet. For hands-on work,
          choose the route for your device. Use your own computer and save work
          before installing or restarting anything.
        </p>
        <ol>
          <li>
            <strong>Already on Linux:</strong> Open the Terminal app as your
            normal account. Run <code>pwd</code>, then <code>ls</code>. The first
            prints your current directory; the second lists its contents.
          </li>
          <li>
            <strong>Windows 11 or supported Windows 10:</strong> Check the{" "}
            <a href="https://learn.microsoft.com/en-us/windows/wsl/install" target="_blank" rel="noopener noreferrer">
              current Microsoft WSL requirements and installation steps (opens in a new tab)
            </a>
            . Installation requires administrator approval and a restart. When
            you are ready, open PowerShell <em>as administrator</em>, run{" "}
            <code>wsl --install</code>, and restart as instructed. This setup
            command is the only elevated command in this lesson; do not run
            ordinary practice commands as administrator.
          </li>
          <li>
            After the restart, open the newly installed Ubuntu distribution,
            create its Linux username and password when prompted, then run{" "}
            <code>pwd</code> and <code>ls</code> <em>inside Ubuntu</em>. A normal
            home-directory path and a directory listing confirm the shell is
            ready. Keep the Linux password private.
          </li>
          <li>
            <strong>macOS or unsupported Windows:</strong> The built-in macOS
            Terminal shares some command syntax, but it is not Linux. You may
            use the written prediction exercise or the VM route below if your
            computer supports it.
          </li>
        </ol>
        <h3>Install Ubuntu Desktop in a virtual machine</h3>
        <p>
          A virtual machine (VM) runs Linux in a window while keeping your
          current operating system. This is a useful choice for the later Linux
          practice chapters. The steps below are for a computer that can run
          VirtualBox and a matching Ubuntu Desktop image. Check your host
          processor and VirtualBox compatibility first, especially on an
          Apple silicon Mac; do not choose an Intel/AMD image for an ARM guest.
          You need enough free memory and storage for both systems.
        </p>
        <ol>
          <li>
            Check the current <a href="https://ubuntu.com/download/desktop" target="_blank" rel="noopener noreferrer">Ubuntu Desktop download page (opens in a new tab)</a> and download a supported LTS ISO for your guest architecture. Save the ISO where you can find it. The ISO is the installer image; you do not need a USB stick for a VM.
          </li>
          <li>
            From the <a href="https://www.virtualbox.org/wiki/Downloads" target="_blank" rel="noopener noreferrer">official VirtualBox downloads page (opens in a new tab)</a>, choose the installer for your host operating system and processor. Install and open VirtualBox. Read any administrator or network-permission prompts before accepting them. Restart your host if its installer requests it.
          </li>
          <li>
            In VirtualBox, select <strong>New</strong>. Name the VM (for example, <code>CyberPath Ubuntu</code>), select the downloaded ISO, and keep its VM folder on a drive with enough space. Follow <a href="https://ubuntu.com/tutorials/how-to-run-ubuntu-desktop-on-a-virtual-machine-using-virtualbox" target="_blank" rel="noopener noreferrer">Ubuntu&apos;s illustrated VirtualBox walkthrough (opens in a new tab)</a> for the screens shown by your version. That walkthrough mentions an old Ubuntu release; use the supported LTS image from step 1 instead.
          </li>
          <li>
            Create your own Linux username and a unique password. Do not keep the walkthrough&apos;s sample credentials. Allocate memory and CPU within VirtualBox&apos;s safe range so your host still has resources; Ubuntu&apos;s walkthrough describes about 4 GB RAM as usable and 25 GB virtual disk as a minimum. If your computer cannot spare that, use WSL or the written exercises instead.
          </li>
          <li>
            Review the summary before selecting <strong>Finish</strong>, then <strong>Start</strong>. Let the Ubuntu installer finish inside the VM and allow its guest restart. If you chose a manual install, select the VM&apos;s virtual disk as the target. Stop if the installer shows your real host disk as a target.
          </li>
          <li>
            Sign in to Ubuntu inside the VM, open Terminal, and run <code>pwd</code>, <code>ls</code>, and <code>cat /etc/os-release</code>. A home path, directory listing, and Ubuntu release information confirm that the Linux guest is ready. Shut down from inside Ubuntu when finished.
          </li>
        </ol>
        <p>
          The VM is optional for the first Linux chapter. Do not run the update,
          firewall, or SSH configuration commands shown later in external
          guides merely to check installation. If VirtualBox fails to start,
          check its current host requirements and virtualization support before
          changing firmware settings; continue with the written practice route
          in the meantime.
        </p>
        <p>
          If WSL is already installed, do not rerun its installer. Open your
          existing Linux distribution and verify <code>pwd</code> and{" "}
          <code>ls</code>. If installation fails or you lack administrator
          rights, use the written exercise for now; do not change firmware or
          security settings by guesswork.
        </p>
        <p>
          <Link href="/courses/operating-systems/lessons/linux-first-steps">
            Open Linux first steps
          </Link>
        </p>
      </section>

      <section id="packet-tracer" aria-labelledby="packet-heading">
        <h2 id="packet-heading">4. Networking lab: install Packet Tracer</h2>
        <p>
          <strong>Needed for:</strong> The two-LAN routing lab. Use Cisco&apos;s
          official learning portal for the installer. Account and download
          screens may change, so follow the portal&apos;s current instructions
          for your operating system.
        </p>
        <ol>
          <li>
            Visit{" "}
            <a
              href="https://www.netacad.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cisco Networking Academy (opens in a new tab)
            </a>
            . Create or sign in to your own account if the portal requires one.
          </li>
          <li>
            Find the Packet Tracer download through the portal&apos;s learning
            or resources area. Select the installer for your operating system.
            Check the stated system requirements before downloading.
          </li>
          <li>
            Run the installer you obtained from Cisco and follow its on-screen
            steps. If the installer asks for permission, read what it will
            change before accepting.
          </li>
          <li>
            Open Packet Tracer and complete any sign-in it requests. Create a
            new empty project.
          </li>
          <li>
            Add one PC, one switch, and one router to the canvas, then save the
            project locally in your <code>CyberPath-Practice</code> folder.
          </li>
          <li>
            <strong>Check it works:</strong> Close and reopen that saved
            project. Confirm the three devices are still on the canvas. Then
            follow the lab&apos;s full two-LAN instructions.
          </li>
        </ol>
        <p>
          <strong>New to the simulator?</strong> Watch the{" "}
          <a
            href="https://youtu.be/qZB_biPOBwA?si=Ug8vC2St2P51TZsD"
            target="_blank"
            rel="noopener noreferrer"
          >
            Packet Tracer setup video (opens in a new tab)
          </a>
          , then complete the{" "}
          <Link href="/courses/networking-foundations/labs/two-lan-routing#packet-tracer-intro">
            two-PC Packet Tracer warm-up
          </Link>
          . It shows where to find devices, cables, IP settings, and the PC
          command prompt. Use the written warm-up if video is unavailable.
        </p>
        <p>
          If Cisco does not offer a compatible installer for your device, read
          the lab and use its topology and addressing plan as a paper exercise
          for now. Do not confirm successful pings you could not observe.
          Contact the course team before submitting the required lab.
        </p>
        <p>
          <Link href="/courses/networking-foundations/labs/two-lan-routing">
            Open the two-LAN lab
          </Link>
        </p>
      </section>

      <section id="wireshark" aria-labelledby="wireshark-heading">
        <h2 id="wireshark-heading">5. Packet observation: Wireshark is optional</h2>
        <p>
          The packet-observation chapter uses Wireshark&apos;s public sample file,
          so you can inspect packets without recording live traffic. The lesson
          also has a complete paper capture if you cannot install Wireshark.
        </p>
        <ol>
          <li>
            Visit the{" "}
            <a
              href="https://www.wireshark.org/download.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              official Wireshark downloads page (opens in a new tab)
            </a>{" "}
            and choose the installer for your operating system.
          </li>
          <li>
            Read the installer options. You only need to open a saved file for
            this chapter. A live-capture component or permission may be offered;
            do not enable it solely for this exercise.
          </li>
          <li>
            Visit the official{" "}
            <a href="https://wiki.wireshark.org/SampleCaptures" target="_blank" rel="noopener noreferrer">
              Wireshark SampleCaptures page (opens in a new tab)
            </a>
            , find the <strong>HyperText Transport Protocol (HTTP)</strong>
            section, and download its <code>http.cap</code> sample. You can also
            use the{" "}
            <a href="https://wiki.wireshark.org/uploads/27707187aeb30df68e70c8fb9d614981/http.cap" target="_blank" rel="noopener noreferrer">
              direct official sample file (opens in a new tab)
            </a>
            . Keep it in a practice folder; do not upload personal captures.
          </li>
          <li>
            Open Wireshark and choose <strong>File → Open</strong>. Select
            <code>http.cap</code>. <strong>Check it works:</strong> packet rows
            appear; apply the display filter <code>http</code>, then clear it
            and confirm the other rows return. Do not click Start Capture.
          </li>
        </ol>
        <p>
          Live capture is a separate, permission-sensitive activity. If you
          later choose to inspect traffic, use only your own device or a lab
          where capture is explicitly authorized. The saved sample and paper
          route are enough for this chapter and its exam.
        </p>
        <p>
          <Link href="/courses/networking-foundations/lessons/wireshark-packet-observation">
            Open the packet-observation lesson
          </Link>
        </p>
      </section>

      <p className="lesson-prerequisites">
        For every practice: use your own device or an environment you are
        authorized to use. Keep credentials, private network details, and other
        people&apos;s traffic out of submissions.
      </p>
    </main>
  );
}
