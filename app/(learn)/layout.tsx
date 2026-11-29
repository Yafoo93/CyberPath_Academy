import Link from "next/link";
import { auth } from "@/auth";

export default async function LearnLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <Link className="site-brand" href="/">
            CyberPath Academy
          </Link>
          <div className="site-links">
            <Link href="/">Home</Link>
            <Link href="/roadmap">Roadmap</Link>
            <Link href="/tool-setup">Tool setup</Link>
            {session?.user ? (
              <Link href="/dashboard">Dashboard</Link>
            ) : (
              <>
                <Link href="/login">Sign in</Link>
                <Link className="nav-join" href="/register">
                  Create account
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        Learn step by step. Practice with purpose.
      </footer>
    </>
  );
}
