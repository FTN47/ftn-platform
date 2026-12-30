# FTN competitive research and product direction

Research snapshot: 30 December 2026. This is product research, not legal advice or a claim that FTN is equivalent to the firms below.

## Competitor patterns worth learning from

| Firm | Public product pattern | Product lesson for FTN |
|---|---|---|
| FTMO | Multi-step evaluation, explicit profit targets and drawdown limits, simulated accounts, reward claims, identity checks, scaling | Publish a rulebook before checkout; separate evaluation status from reward eligibility; show a transparent payout workflow. |
| Topstep | Futures-focused Trading Combine, Express Funded and Live Funded stages, dashboard metrics, payout tracker, identity verification and certificates | Build one trader command center with progress, accounts, support, verification and payout request status. |
| Both | Clear product stages, account-specific rule conditions, payout request/review, public risk and simulation disclosures | Avoid vague “funded” language; make every program's rules versioned and visible before purchase. |

## Recommended FTN differentiators

1. Spanish-first onboarding and support, with English localization as a second language.
2. One dashboard for evaluations, rules, trading statistics, support tickets, verification status and payout history.
3. Rule transparency: show daily loss, max loss, profit objective, consistency, minimum days, prohibited strategies and payout eligibility before purchase.
4. Explain every failed rule with timestamped evidence and an appeal path.
5. Publish a versioned rulebook and change log; don't retroactively alter an active evaluation.
6. No fake balances, fake testimonials, fabricated payout proofs or guaranteed earnings.
7. Mobile-first experience with clear next action and status at every step.

## Suggested delivery sequence

- Phase 1: production-safe website, auth, email verification, profiles, admin access controls, audit logs, support, privacy/terms drafts for counsel.
- Phase 2: finalized programs and risk rules, test environment, immutable rule versions, evaluation engine, dispute workflow.
- Phase 3: identity/tax onboarding and approved payment provider integration, provider webhooks, reconciliation, manual payout approval with dual-control and audit trail.
- Phase 4: launch only after jurisdictional review, provider underwriting, security testing, liquidity planning and operational runbooks.

## Wallet and payout architecture: important boundary

Do not implement a user-held cash wallet or accept funds into an FTN-controlled balance yet. A “wallet” that receives, stores, or transmits customer value may raise money-transmission, custody, safeguarding, tax, sanctions and state licensing questions depending on the exact flow. A manual withdrawal button does not remove those questions.

The safer eventual pattern, subject to counsel and provider approval, is:
- The payment provider receives the customer's program fee directly for FTN's own service.
- FTN stores only a reconciled payment record and provider reference, never card/bank credentials.
- Rewards are a contractual payable/reward ledger, not a deposit account or transferable stored-value balance.
- Trader submits a payout claim; system checks program rules and identity/tax status; staff review; provider pays only to an account in the trader's own name.
- Every approval, denial, adjustment and provider event is immutable and auditable; denials cite the specific rule and evidence.
- Never collect or forward one customer's funds to another customer.

This model still requires legal review of FTN's exact business, entity, products, geographies, payment flow and trading instruments. Provider acceptance is not a legal opinion.

## Primary sources

- FTMO process: https://ftmo.com/en/how-it-works/
- FTMO reward withdrawal: https://ftmo.com/faq/how-do-i-withdraw-my-profits/
- FTMO simulated infrastructure: https://ftmo.com/en/faq/how-does-the-ftmo-technical-infrastructure-work/
- Topstep payout policy: https://help.topstep.com/en/articles/8284233-topstep-payout-policy
- Topstep dashboard: https://help.topstep.com/en/articles/10513413-getting-started-with-the-topstep-dashboard
- U.S. money transmitter definition, 31 CFR 1010.100(ff)(5): https://www.law.cornell.edu/cfr/text/31/1010.100
- CFTC registration and background check guidance: https://www.cftc.gov/check
- NFA promotional material guidance on hypothetical performance: https://www.nfa.futures.org/rulebooksql/rules.aspx/Section=9
