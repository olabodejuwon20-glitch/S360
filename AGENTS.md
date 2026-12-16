# Shepherd360 coding agent instructions
Latest owner direction (16 December 2026): implement screens first in an isolated, unauthenticated local `/preview/student` UI with fictional data. This permits preview presentation components before Phase 1 acceptance; it does not authorize backend phases, real records, live support, or deployment. See docs/DECISIONS.md. Existing session protections still apply to authenticated routes.

Read all docs before changing code. Treat PRD scope and safeguarding/security constraints as binding implementation requirements; unresolved decisions require human approval. In conflicts, stop and report rather than weaken protection.

- Inspect existing repository before scaffolding; preserve existing work. Use TypeScript strict mode, pnpm, Next.js App Router, Supabase migrations and generated database types. Pin compatible dependencies and commit lockfile.
- Implement one roadmap milestone at a time. Plan files, migrations, risks and tests before editing. Never deploy, push, provision paid services or run destructive migrations without explicit approval.
- Validate inputs server-side with Zod; enforce permissions on server and database. Never expose service-role credentials to browsers. Do not trust client tenant IDs, roles or guardian claims.
- Use synthetic fixtures only; no real minors, secrets or confidential messages in logs, tests or screenshots. No covert monitoring or simulated device controls presented as real.
- Run lint, typecheck, unit, integration, RLS and relevant Playwright tests. Report actual results and skipped checks. Do not mark incomplete work done.
- Update ROADMAP and DECISIONS after each milestone; document migration rollback or forward repair. Keep changes small and reviewable.

Work in the existing desktop folder. The repository and package name are `shepherd360`. The owner authorized local Phase 1 implementation on 13 December 2026. Keep signup closed and use exactly two synthetic adults. Preserve the session-only boundary. Use the centralized brand configuration and an ordinary text wordmark until the final artwork is supplied.

Verify real Supabase Auth and pgTAP before accepting the milestone. Record blocked checks. Never substitute an auth mock or a handwritten database type snapshot. The workstation owner must approve system installs, administrator access or security setting changes separately. Phase 2 requires a new approval.
