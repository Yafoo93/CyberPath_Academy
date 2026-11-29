"use client";

import Link from "next/link";

export default function LearnError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="lesson-page state-page">
      <p className="eyebrow">Something went wrong</p>
      <h1>We could not load this page</h1>
      <p role="alert">
        Try loading the page again. If you were submitting an exam or lab, check
        its history or saved status before submitting again.
      </p>
      <div className="state-actions">
        <button type="button" onClick={() => reset()}>
          Try again
        </button>
        <Link href="/roadmap">Return to the roadmap</Link>
      </div>
    </main>
  );
}
