import Link from "next/link";

export default function LearnNotFound() {
  return (
    <main id="main-content" className="lesson-page state-page">
      <p className="eyebrow">Page unavailable</p>
      <h1>We could not find that learning page</h1>
      <p>
        The course, lesson, exam, or lab may have moved or may no longer be
        published.
      </p>
      <p>
        <Link className="primary-link" href="/roadmap">
          Return to the roadmap
        </Link>
      </p>
    </main>
  );
}
