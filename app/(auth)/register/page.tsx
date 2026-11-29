import Link from "next/link";
import { register } from "../actions";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-heading">
        <Link href="/" className="brand-link">
          CyberPath Academy
        </Link>
        <h1 id="register-heading">Start learning</h1>
        <p>Create your learner account to save your progress.</p>
        {error === "invalid" && (
          <p role="alert" className="form-error">
            Enter a name, a valid email, and a password of at least 12
            characters.
          </p>
        )}
        {error === "unavailable" && (
          <p role="alert" className="form-error">
            That account could not be created. Try signing in or use another
            email.
          </p>
        )}
        {error === "setup" && (
          <p role="alert" className="form-error">
            Registration is not configured yet. Set AUTH_SECRET in your local
            environment.
          </p>
        )}
        {error === "limited" && (
          <p role="alert" className="form-error">
            Too many attempts. Please try again later.
          </p>
        )}
        <form action={register} className="auth-form">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            required
          />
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
            autoComplete="new-password"
            minLength={12}
            maxLength={72}
            required
            aria-describedby="password-hint"
          />
          <p id="password-hint" className="field-hint">
            Use at least 12 characters. Avoid a password you use elsewhere.
          </p>
          <button type="submit">Create account</button>
        </form>
        <p>
          Already registered? <Link href="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}
