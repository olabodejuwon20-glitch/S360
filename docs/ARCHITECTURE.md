# Shepherd360 architecture
Approved local modular monolith with proposed later integrations: Next.js App Router + TypeScript, Tailwind/shadcn, Supabase PostgreSQL/Auth/private Storage, Zod, Vitest, Playwright, pnpm, GitHub Actions, Vercel. Paystack and Resend integrations gated by configuration and approval.

Browser → Next.js server actions/route handlers → domain services → Supabase using user session and RLS. Privileged jobs use narrowly scoped server credentials only where necessary. Separate anonymous endpoint from authenticated support; never attach session identity to anonymous submissions. Use transactional RPCs for invitation redemption, case transitions and verified webhook processing.

Modules: auth, organizations, families, ministry, learning, attendance, safespace, safeguarding, notifications, billing. Shared authorization helpers and typed domain errors. Validate all input; return generic errors for inaccessible resources. Use pagination and bounded uploads. Store files privately; authorize each download and issue short-lived signed URLs.

Environments: local Supabase, isolated staging, production. CI runs lint/typecheck/tests and migration validation against disposable database. Deploy only after approval. Backups, restore drill, monitoring and incident contacts required before pilot. Native mobile is separate future architecture; no web-based device control claims.

## Approved Phase 1 boundary

The app uses Next.js App Router, strict TypeScript, Tailwind and local shadcn-style primitives. Native forms post to server handlers. Zod validates form data and process configuration. The browser sends HttpOnly cookies to Next.js. A request-scoped Supabase SSR client communicates with loopback Auth. The proxy refreshes cookies and the protected page independently asks Auth to verify the user. All session responses are private and uncacheable. The application receives only a publishable or legacy anon key. Fixture administration runs in a separate local process.

One identity may hold multiple roles in several organizations. Resolve each future permission from active database memberships, relationships and assignments in the requested scope. Both the server and database enforce authorization. A church administrative role carries no confidential counselling or safeguarding grant. Anonymous support must have an independently reviewed request path without hidden student IDs or identity tracking.

The brand module defines product text, colors, type and the reserved asset slot. Future enterprise overrides require contrast validation and must preserve safeguarding copy. Phase 1 uses the single approved brand.
