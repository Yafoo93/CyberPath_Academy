import Link from "next/link";

export function Welcome() {
  return (
    <main id="main-content" className="page">
      <section className="intro" aria-labelledby="welcome-heading">
        <p className="eyebrow">CyberPath Academy</p>
        <h1 id="welcome-heading">A clear path into cybersecurity.</h1>
        <p>
          Start with IT foundations, learn operating systems, then build your
          networking skills through lessons and practical exercises.
        </p>
        <p className="status">
          Explore the course roadmap, then create an account to save your
          progress.
        </p>
        <div className="welcome-actions">
          <Link className="primary-link" href="/register">
            Create account
          </Link>
          <Link href="/login">Sign in</Link>
          <Link href="/roadmap">Explore the roadmap</Link>
        </div>
      </section>
    </main>
  );
}
