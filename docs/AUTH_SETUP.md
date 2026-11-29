# Local learner account setup

CyberPath uses Auth.js Credentials with email and password. Learners register through `/register`; the server validates input, hashes passwords with bcrypt, and assigns the `LEARNER` role. Auth.js creates a signed, HTTP-only session cookie. The server loads the user record for protected reads. No OAuth provider keys are needed for this local path.

## Set the local secret

`AUTH_SECRET` must be a fresh random value. In PowerShell, run:

```powershell
node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Copy the result into `AUTH_SECRET` in the Git-ignored `.env.local`. Do not paste the value into chat, screenshots, Git, or logs. Restart the development server after editing `.env.local`. Use a different secret for hosted environments.

## Check the flow locally

1. Run `npm.cmd run dev` and open `http://localhost:3000/register`.
2. Register with a test email, a name, and a unique password of at least 12 characters. You should land on `/dashboard`, see the six seeded course titles in order, and see `0 of 50 lessons completed` for a new learner.
3. Sign out. Opening `/dashboard` while signed out should send you to `/login`.
4. Sign in with the same account. You should return to `/dashboard`.
5. Try the wrong password; the page should show a generic error and should not sign you in.
6. Try registering with the same email; it should refuse a duplicate account.

Run `npm.cmd run db:verify:auth` to check the database's default learner role and duplicate-email constraint. The check uses synthetic records in rollback transactions and leaves no account behind.

Auth.js uses HTTP-only, SameSite=Lax session cookies. `Secure` cookies are explicitly enabled for the production runtime; hosted traffic must use HTTPS. Redirects in the current sign-in flow are fixed server-side paths, not user-supplied URLs.

## Attempt limits

The local database now stores HMAC-derived keys for authentication throttling rather than email addresses. Sign-in allows 10 attempts per email within 15 minutes; registration allows 3 attempts per email within one hour. The database update is atomic. Run `npm.cmd run db:verify:auth-throttle` to check the limit using a synthetic rollback transaction. The real sign-in error remains generic when a limit is reached.

These per-email limits reduce repeated password attempts but do not stop a person from trying many different email addresses. Password recovery, email verification, and broader abuse protection remain open before public launch.

Run `npm.cmd run db:verify:progress-isolation` to check that one synthetic learner's completion does not appear in another learner's dashboard count. Its database transaction rolls back. No learner-facing progress write exists yet, so cross-user write authorization still needs to be tested when that feature is implemented.

Use only synthetic test information. Do not register real learners or expose this build publicly yet. Email verification, password recovery, and authentication rate limiting are still open checklist tasks.
