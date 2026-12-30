# FTN — Funding & Trading Network

FTN is a web platform in development for a future prop-trading / trader-evaluation business.

## Current status

This repository contains a frontend preview and foundational Next.js infrastructure. It is **not a live financial service**.

- Public landing page and program previews: implemented.
- Login and registration screens: Supabase Auth integration implemented; production activation depends on environment variables and URL configuration.
- Trader dashboard: authenticated shell only; no real account, balance, or performance data.
- Initial PostgreSQL data-model draft: added under `prisma/schema.prisma`; not yet validated against a live database or migrated.
- Supabase Auth SSR integration: code is wired for email/password sign-up, sign-in, PKCE callback, sign-out, cookie refresh, and a server-protected dashboard. It remains inactive until project keys are configured.
- Supabase profile migration with Row Level Security: prepared under `supabase/migrations/`; not yet applied to a live project.
- Identity verification, payment processing, payouts, broker connectivity, and trading evaluation: not connected.

## Technology

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 4

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Quality checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## Supabase setup

Follow [`docs/SUPABASE_SETUP.md`](docs/SUPABASE_SETUP.md) to configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_SITE_URL`, allow the exact production email callback, and apply the profile migration. Never commit service-role keys or database passwords.

## Supabase GitHub deployment

The Supabase GitHub integration is configured to watch `main`. New commits to `main` trigger Supabase deployment of pending files under `supabase/migrations/`. Check the Supabase project deployment logs to confirm each migration succeeds; a GitHub commit alone does not prove the database was updated.

## Environment variables

Copy `.env.example` to `.env.local` when configuring services. Never commit real secrets, API tokens, database passwords, or private keys.

## Planned engineering sequence

1. Choose and configure the production database and authentication provider.
2. Implement secure server-side sessions, email verification, password reset, and access control.
3. Define user profiles, program versions, evaluation accounts, and immutable audit events.
4. Add admin workflows and operational monitoring.
5. Integrate payment and trading providers only after legal/compliance review, provider approval, security testing, and production configuration.
6. Complete end-to-end, abuse, and security testing before any public launch.

## Important safeguards

FTN must not represent simulated metrics as real trading results or imply that a user has a funded account before an approved provider and operational process exist. No deposits, payouts, funded-account activation, or live trading connections are enabled in this repository.
