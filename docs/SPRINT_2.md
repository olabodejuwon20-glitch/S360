# Sprint 2 review · 20 December 2026

Use the [development preview](https://s360-git-codex-real-learni-3bf90f-olabodejuwon20-8756s-projects.vercel.app/sign-in) with assigned test identities. The preview may require Vercel access. The [development branch](https://github.com/olabodejuwon20-glitch/S360/tree/codex/real-learning-foundation) is separate from main. No real child records are authorized.

## Review the teaching and learning journey

1. Sign in as a teacher, create a class and copy its private eight-character code.
2. In a separate browser, sign in as a student and join that class. It starts empty.
3. Save a lesson draft. Refresh the student dashboard and confirm the draft is hidden. Edit the lesson, publish and refresh the student dashboard.
4. Add a dated activity with two to four distinct choices. Save the question as a draft, confirm its answer key survives editing and publish. Future questions stay hidden until their Lagos date.
5. Open the lesson as the student and answer. Refresh, then sign out and back in. Verify one locked answer and the same progress.
6. Repeat private practice for that lesson. It uses completed questions. Each attempt creates a score separate from the final activity answer.

## Code and database

- The routes in `src/app/workspace/[role]` load assigned records, validate actions, and render teacher and student screens. The old student preview redirects to sign-in.
- Auth and request handling live in `src/lib/auth`, `src/lib/env.ts`, `src/proxy.ts` and the sign-in, sign-out and session routes. Exact configured origins are checked for writes.
- The branch aligns migration history with the test project. Migration `20261220003144_sprint_two_learning.sql` is applied there. It replaces direct learning writes with checked transactions. Answer keys are private. The generated database types are in `src/types/database.generated.ts`.
- Deploy matching application and database revisions together. An older client using direct writes can fail. If a defect appears, pause writes and issue a corrective migration preserving prior records. Never reset the hosted project.
- Hosted configuration needs the Supabase URL and public key pair, plus the canonical app origin or Vercel deployment URL. Local demo buttons require loopback app and Supabase URLs, `APP_ENV=demo`, `ENABLE_DEMO_LOGIN=true` and disposable server-only `S360_DEMO_<ROLE>_PASSWORD` variables. Never reuse the original development demo passwords.

## Verification

[Run 50637832188](https://github.com/olabodejuwon20-glitch/S360/actions/runs/50637832188) passed on [af5fdc45](https://github.com/olabodejuwon20-glitch/S360/commit/af5fdc454d4281cc090b5147f9aba0da05b975c4). Vercel reported a successful preview deployment.

| Area | Evidence |
| --- | --- |
| Clean install and build | Lint, typecheck, tracked-file scan and production build passed |
| Application | Five foundation tests and four unit tests passed, including Sunday rollover in Lagos |
| Database | Fourteen pgTAP checks and the transactional learning access script passed |
| Authentication | Two integration tests passed with distinct sessions, token rotation, sign-out isolation and disabled registration |
| Browser | Chromium passed the desktop teacher and 320px student journey in separate sessions. It exercised validation and retry, draft privacy, editing, publishing, enrolment, submission, reload, both practice scores, sign-out, role denial and saved progress after returning |

The disposable Supabase stack enables the email password provider for existing accounts while the global signup setting is off. The integration test verifies that registration and anonymous sign-in are refused. Hosted auth settings were unchanged.

The [branch workflow](https://github.com/olabodejuwon20-glitch/S360/actions/workflows/learning.yml?query=branch%3Acodex%2Freal-learning-foundation) reports the result for each revision. Use the latest matching commit. A skipped check provides no verification.

- Run `pnpm lint`, `pnpm typecheck`, `pnpm test:foundation`, `pnpm test:unit`, `pnpm test:secrets` and `pnpm build` with Node 24.
- On an empty disposable local stack, use `pnpm local:start`, `pnpm local:setup`, `pnpm test:db`, `pnpm fixtures` and `pnpm test:integration`. The workflow runs `node scripts/learning-ci.mjs` with temporary identities and Chromium. The script refuses a hosted database.
- `tests/sprint-two-access.sql` passed on the test project in a rolled-back transaction. It checks assignment, class and church isolation, private keys, draft edits, publication locks, release dates, expiry, duplicate answers, repeat practice and revocation. The hosted class, lesson, activity, submission and practice tables remained empty.

## Acceptance still required

Compare the mobile student and desktop teacher journeys with the [Figma source](https://www.figma.com/design/J5oGRHOjuEdRDOSZVnJdxO) and the [design handoff](STUDENT_DESIGN_HANDOFF.md). Direct Figma access requires reconnection. The automated journey runs against isolated Supabase. Confirm the hosted preview with assigned test accounts before sign-off. Keep Sprint 3 on hold.
