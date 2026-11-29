import Link from "next/link";
import { login } from "../actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;
  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-heading">
        <Link href="/" className="brand-link">
          CyberPath Academy
        </Link>
        <h1 id="login-heading">Welcome back</h1>
        <p>Sign in to continue your cybersecurity lessons.</p>
        {error === "invalid" && (
          <p role="alert" className="form-error">
            Check your email and password, then try again.
          </p>
        )}
        {error === "setup" && (
          <p role="alert" className="form-error">
            Sign-in is not configured yet. Set AUTH_SECRET in your local
            environment.
          </p>
        )}
        <form action={login} className="auth-form">
          {next?.startsWith("/courses/") && <input type="hidden" name="next" value={next} />}
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
          <button type="submit">Sign in</button>
        </form>
        <p>
          New here? <Link href="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
