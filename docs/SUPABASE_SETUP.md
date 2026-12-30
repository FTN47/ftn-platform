# Supabase setup for FTN

The application is wired for Supabase Auth using the official `@supabase/ssr` cookie-based integration for Next.js 15. Sign-up, sign-in, PKCE email callback, sign-out, cookie refresh, and server-side dashboard protection are implemented. The application does not become live until a real Supabase project is configured and the migration is applied.

## 1. Create the project

1. Open https://database.new and create a Supabase project.
2. Choose a strong, unique database password and store it in a password manager.
3. Wait for the database and Auth service to finish provisioning.

## 2. Add application keys

In the Supabase project, open **Connect** or **Project Settings → API Keys** and copy:

- Project URL
- Publishable key (the key intended for browser use)

Add them to a local `.env.local` file:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_REPLACE_ME
NEXT_PUBLIC_SITE_URL=https://ftn-platform.vercel.app
```

Never put a Supabase secret key, legacy `service_role` key, database password, or private key in a `NEXT_PUBLIC_*` variable or in GitHub. The FTN frontend does not need a service-role key.

For Vercel, add all three values in **Project → Settings → Environment Variables** for Production and Preview, then redeploy. `NEXT_PUBLIC_SITE_URL` must be the canonical public FTN URL (not `localhost`). Keep `.env.local` out of version control.

## 3. Configure email confirmation URLs

In **Authentication → URL Configuration**:

- Set the Site URL to `https://ftn-platform.vercel.app` (or the verified custom domain once configured). Never leave it as `http://localhost:3000` in production.
- Add `https://ftn-platform.vercel.app/auth/callback` to Redirect URLs.
- Add `http://localhost:3000/auth/callback` only if local development is needed.
- Save changes. Supabase only redirects to URLs allowed by this list.

Keep email confirmation enabled. Configure a verified SMTP sender before inviting real users; the default email service is intended for limited testing.

## 4. Apply the database migration

Apply `supabase/migrations/20261230000100_create_profiles.sql` using the Supabase SQL Editor or Supabase CLI.

The migration creates a profile row after a Supabase Auth user is created. Row Level Security is enabled. Authenticated users can read their own profile and update only their first and last name. They cannot assign themselves admin/support roles or change their account status.

## 5. Run locally

```bash
npm install
npm run dev
```

Open `https://ftn-platform.vercel.app/register` for the production smoke test (or `http://localhost:3000/register` locally), create a test user, and confirm the email. Verify the email link returns to the same environment where signup began. Then sign in at `/login`. The dashboard verifies signed claims on the server and redirects unauthenticated visitors to login.

## Security notes

- Supabase Auth owns password hashing, sessions, email verification, and recovery.
- Browser code receives only the publishable key.
- Server-side pages use cookie-backed SSR clients and verify JWT claims with `getClaims()`; do not authorize based on `getSession()` cookie contents.
- Next.js 15 uses `middleware.ts` to refresh sessions. Do not rename it to `proxy.ts` until upgrading to Next.js 16.
- The profile trigger is a database-owned function with a fixed empty search path.
- No admin UI, payment flow, payout, trading connection, or funded-account activation is enabled.
- This first migration creates only the profile/auth boundary. The remaining evaluation and payment data model must be reconciled with Supabase migrations before it is deployed.

## What remains before activation

A real Supabase project, keys, migration execution, callback allowlist, SMTP configuration, local and production tests, and a security review are still required. Do not send passwords or secret keys in chat.
