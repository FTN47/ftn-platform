# FTN data model — initial draft

This document describes the first relational data model for the FTN platform. The matching Prisma schema is in `prisma/schema.prisma`.

## Core entities

- **Supabase Auth user** — account identity, password handling, email verification, and sessions are owned by Supabase Auth in `auth.users`.
- **Profile** — FTN trader-facing profile in `public.profiles`, linked one-to-one to the Supabase Auth UUID. Role and status are database-controlled; the browser cannot grant itself admin/support privileges.
- **Program** — versioned program rules. Each version is immutable in production once an evaluation references it; publish a new version for rule changes.
- **EvaluationAccount** — trader's evaluation record and financial metrics. No broker or live account is implied.
- **AccountEvent** — append-oriented event history for traceability. Application code must restrict writes and never expose admin notes or raw metadata to traders.
- **PaymentIntent** — future payment bookkeeping only. It does not process payments, hold card data, or activate accounts.

## Security rules for the implementation

1. All database access must happen on the server; never expose database credentials to the browser.
2. Use a managed authentication provider for passwords, email verification, and recovery. Do not implement password storage from scratch.
3. Enforce authorization on every server action / route. A trader may only read their own profile and accounts; admin and support permissions must be explicit.
4. Never trust balances, account status, payment status, or rule outcomes sent by a browser. Calculate and validate them server-side.
5. Use decimal database types for money and percentages; do not use JavaScript floating-point arithmetic for ledger calculations.
6. Treat account events as audit records. Avoid editing or deleting historical events in normal application flows.
7. Keep payment provider secrets server-side. Verify provider webhooks and make webhook handling idempotent before recording a successful payment.
8. Do not enable payments, payouts, evaluation activation, or broker connections until compliance, provider approval, and security review are complete.

## Implementation status

Schema draft only. No database is connected, no migration has been applied, and no authentication or payment flow is active. Review the model before creating the first production database migration.
