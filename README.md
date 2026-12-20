# Shepherd360

## Sprint 2 · Teacher publishes, student learns

Open the [development preview](https://s360-git-codex-real-learni-3bf90f-olabodejuwon20-8756s-projects.vercel.app/sign-in) with assigned test accounts.
The [Sprint 2 review guide](docs/SPRINT_2.md) covers class setup, lesson and activity publishing, submission, progress, practice, database changes and the acceptance checks.

The student preview now redirects to sign-in. The teacher creates real classes and publishes content. Students see only their assigned learning records. Public registration is closed. Use synthetic test identities only.

For local development, use Node 24 and `corepack pnpm install --no-frozen-lockfile` while the branch has no lockfile. Set the trusted `APP_ORIGIN` to `http://127.0.0.1:3000` and supply the test project's public Supabase configuration in an ignored environment file. Run `corepack pnpm dev` and open [Sign in](http://127.0.0.1:3000/sign-in).
The two original unassigned adult fixtures below only exercise authentication. The Sprint 2 workflow builds its own disposable class and identities.

## Original Phase 1 foundation and local setup

These historical notes describe the initial local milestone. Follow the Sprint 2 guide for the current database and verification status.

**Shepherding the digital generation.** Protect. Guide. Empower.

Shepherd360 connects young people, guardians and trusted ministry staff through learning, accountability and safe support. This local Phase 1 foundation includes a public landing page at /, a synthetic adult sign-in flow and an empty protected session page. The repository slug is `shepherd360`. The existing desktop working directory is preserved.

**Milestone status on 13 December 2026: implementation checkpoint, acceptance open.** Live Auth, database and browser verification, the generated schema types and the dependency lockfile remain outstanding. The owner has authorized local work only.

## Run locally

Use Node 24.19.0, Corepack 0.35.0, pnpm 10.32.1, Supabase CLI 2.119.0 and a Docker-compatible engine exposing the docker CLI. The owner must approve any workstation-level setup separately. Run commands from the project root. Corepack can invoke the pinned pnpm without installing a system-wide shim.

1. **Resolve packages.** This checkout was produced without registry access. On the first permitted connected workstation, generate and review the genuine lockfile. Use a frozen install for subsequent checkouts.

   ```powershell
   corepack pnpm install --lockfile-only
   corepack pnpm install --frozen-lockfile
   ```

2. **Start local services.** The start script creates or checks a project-specific Docker bridge with IPv4 loopback port bindings, then starts the local CLI stack. A fresh project database receives the reviewed migration. Preserve existing data volumes. Use a fresh disposable instance for CI. The commands do not link a hosted project.

   ```powershell
   node scripts/start-local.mjs
   corepack pnpm local:setup
   corepack pnpm fixtures
   corepack pnpm fixtures
   corepack pnpm db:types
   corepack pnpm db:types:check
   ```

   The fixture runner checks for unrelated identities before creating anything. The two synthetic adults use the reserved example.invalid domain. Open the ignored `.local/fixtures.json` privately for their generated credentials. Keep that file with the matching local database. The app environment contains a loopback URL and a public key. The fixture process reads its local administration key in memory.

3. **Open the app.**

   ```powershell
   corepack pnpm dev
   ```

   Open [Sign in](http://127.0.0.1:3000/sign-in). Use the numeric loopback address to match the trusted form origin. After sign-in, the session page shows the signed-in fixture's email and a sign-out button. Stop the dev server before the browser suite, which starts production-mode test servers on ports 3000 and 3001.

4. **Verify and record.**

   ```powershell
   corepack pnpm exec playwright install chromium
   corepack pnpm run ci
   ```

   The CI command runs the individual checks, reports failures and returns a failing status if any check fails. The advisory audit requires the approved registry. Keep port 54499 unused for the local Auth-outage case. The browser suite includes a real access-token expiry wait. Its only screenshots are of the blank sign-in page at 320px and 1280px. Review and commit the lockfile and generated types after live validation. Keep credentials, browser storage state, screenshots containing secrets and test traces out of Git. To stop the local stack while preserving data, run `supabase stop`.

## What is in this checkout

| Location | Contents |
|---|---|
| Root configuration | Exact dependency pins, strict TypeScript, Next.js, PostCSS/Tailwind, ESLint, shadcn component aliases, Vitest, Playwright, ignore rules and environment example |
| `src/app/`, `src/components/` | Sign-in, POST sign-in/sign-out handlers, protected session page, layout, local font imports, styles and native accessible form components |
| `src/brand/config.ts`, `src/lib/`, `src/proxy.ts` | Approved brand and semantic tokens, environment and input validation, form origin checks, request-scoped Auth client, throttle, cookie rotation and cache controls |
| `scripts/` | Loopback stack startup, private local configuration, idempotent adult fixtures, real database type generation, secret-pattern checks and local CI orchestration |
| `supabase/` | CLI config, one additive empty-schema migration, and a 14-assertion pgTAP suite including a rollback-only RLS probe |
| `tests/`, `.github/workflows/ci.yml` | Dependency-free foundation checks, Vitest unit and real-provider integration suites, Playwright and a manual-dispatch check workflow |
| Project documentation | Updated AGENTS.md, README.md, CODEX_BOOTSTRAP.md and all nine existing specifications. Added docs/BRAND.md. |

The package manifest lists every exact direct pin. Main selections are Next 16.5.1, React/React DOM 19.3.1, TypeScript 5.9.3, Tailwind/PostCSS plugin 4.1.18, Supabase JS 2.89.0, Supabase SSR 0.8.0, Zod 4.3.6, ESLint 9.39.2, Vitest 4.0.18 and Playwright 1.58.2. shadcn/ui is represented by source-owned components and configuration. The dependency graph still needs installation and compatibility verification.

## Identity, database and security

Supabase Auth operates at 127.0.0.1:54321 with PostgreSQL 17 on port 54322. Public email, phone and anonymous signups are disabled in configuration. The local JWT lifetime is 180 seconds, refresh-token rotation is enabled and signup/sign-in has a provider rate limit. A separate app budget limits attempts per local process. The isolated outage test server uses a budget of one request per minute.

A native same-origin form sends credentials to the Next server. The server validates input and authenticates with the local provider. HttpOnly, SameSite=Lax cookies carry the browser session. The proxy propagates refreshed cookies and the protected page independently verifies the identity. Failed verification denies access. Normal web requests use only the public Supabase key. Sign-out clears local cookies even if provider revocation is unavailable.

Only the empty `s360_api` schema is exposed to the Data API. Its migration revokes application-schema privileges from PUBLIC, anon and authenticated. There are zero product tables or application RPCs. See DATABASE.md for repair and testing. Tenant isolation, guardian verification, counselling permissions and anonymous support are later milestones.

## Verification record

| Check | Actual result on this workstation |
|---|---|
| Runtime inventory | Git 2.56.0.windows.4, Node 24.19.0, npm 11.17.0, Corepack 0.35.0 and Supabase CLI 2.119.0 found. pnpm absent from PATH. No Docker-compatible CLI or installed WSL. |
| Foundation tests | **Passed 5/5** using Node's test runner. Covered origin validation, privileged-key classification, throttling, foreground/background contrast and closed provider configuration. |
| Source checks | Local JavaScript scripts parsed, 17 non-JSX TypeScript files passed syntax stripping, TOML parsed, and the recognized-secret/path scan passed. These are source-level checks. |
| Package setup, frozen install and audit | **Blocked.** Registry connection denied, pnpm unavailable through Corepack offline, workstation npm cache inaccessible. No resolved lockfile. |
| Build, ESLint, strict typecheck and Vitest unit suite | **Blocked.** The commands were invoked. Their package executables were unavailable. |
| Auth integration, fixtures and browser tests | **Blocked.** The suite executables or local Auth provider were unavailable. Actual identities, session rotation, isolation, logout, keyboard behavior and screenshots remain unverified. |
| pgTAP and generated database types | **Blocked.** Local database connection to 127.0.0.1:54322 was refused. No RLS assertion ran and no type snapshot was fabricated. |
| Hosted CI, deployment and external services | **Skipped.** Outside local execution authorization. |

## Phase 2 proposal

After Phase 1 passes and the owner separately approves Phase 2, agree on global identity versus tenant-owned attributes, church/unit inheritance, owner bootstrap and transfer, delegation and revocation. Implement tenant-qualified foreign keys, scoped membership/grant uniqueness and server/database authorization. Test two churches, sibling units, revoked grants, and a user with several roles. Administrative grants must not confer counselling or safeguarding access. Keep invitations, guardian linking and support case workflows in their assigned later phases.
