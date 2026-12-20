# Shepherd360 learning MVP — four sprint delivery plan
Date: 16 December 2026 (Africa/Lagos)
Status: Sprint 2 implementation and verification on codex/real-learning-foundation. Owner acceptance pending. See [Sprint 2 checks](SPRINT_2.md).

## Authority and sources
Latest owner direction: build the MVP sequentially, with real Supabase authentication and fictional student, teacher and parent test accounts from the beginning. No super-user frontend is required now. Complete and verify each sprint before starting the next.
Sources reviewed: docs/PRD.md, docs/ROADMAP.md, DESIGN_MASTER_PLAN.md v1.1 and STUDENT_DESIGN_HANDOFF.md.
Figma: https://www.figma.com/design/J5oGRHOjuEdRDOSZVnJdxO
This plan is a narrowed learning MVP delivery track. It does not assert that the broader PRD or safeguarding release requirements have been satisfied. National/custom application work remains deferred. Preserve broader product plans.

## Product outcome
One pilot church can deliver a weekly lesson and daily learning activities to assigned students. Teachers see permitted completion; verified linked parents see their child's learning progress. Students sign in as themselves, including on borrowed phones.

## Included
- Real Supabase password authentication, server-validated sessions, role routing, sign-out and session-expiry states.
- Fictional demo student, teacher and parent accounts. A loopback-only test sign-in shortcut goes through real authentication.
- One pilot church, class membership, assigned teachers, verified guardian links and consent status; tenant-qualified data model and database policies.
- Figma-aligned mobile-first student and parent views; responsive teacher workspace.
- Teacher lesson/activity draft, edit and publish; assigned class audience; text-first content.
- Student dashboard, assigned lesson, daily activity, catch-up, submission, own progress and profile.
- Basic private practice questions and results, no competition or rankings.
- Teacher class roster, completion/submission overview and basic review.
- Parent linked-child overview and permitted completion/progress.
- Loading, empty, validation, denied, expired-session, retry and success states.
- Production build verification and release checklist.

## Excluded
National/HQ/custom applications, branch management UI, parent-only subscriptions, super-user dashboard, billing/payments, AI/OCR, manual scanning/PDF generation, attendance, announcements/events, public leaderboards/prizes, timed examinations, device monitoring/blocking/location, native mobile apps, push notifications, private journals, direct adult-minor messaging and operational anonymous/confidential support.
SafeSpace may retain an honest unavailable/informational entry; no intake form or live-response promise.
Broader safeguarding policy requirements remain a gate to any real-child pilot, not waived by excluding support intake.

## Test church rules approved on 20 December 2026
- The Africa/Lagos week begins Monday. Lessons may be published in advance. Daily activities unlock on their assigned date. Catch-up is permitted through Sunday 23:59.
- Each activity has one final submission. Students cannot edit a submitted answer. Practice is repeatable and private, with server-calculated scores.
- Published questions and submitted answers are locked. The current implementation locks published lesson text as well.

## Open proposals for future sprints
- Parent sees lesson titles and completion/progress, not private free-text answers or support content.
- Younger-child production access/recovery and exact age bands remain unresolved; test accounts do not settle these decisions.
Record owner decisions before implementing dependent behavior. Independent foundation work continues.

## Sprint 1 — verified access and design foundation
Goal: sign in with each test role and reach a consistent Figma-aligned workspace.
Tasks:
1. Inventory actual Figma frames, current routes and screen states. Record links and implemented/missing/reviewed status; do not equate prototype counts with completed code.
2. Establish reproducible dependency installation, lockfile, build, lint and strict typecheck.
3. Preserve central brand tokens; consolidate buttons, fields, cards, dialogs, feedback and role layouts. Check 320px, typical phone, tablet and desktop widths.
4. Audit existing Supabase code and migration history; implement hosted-compatible secure cookie/session handling, verified server identity and sign-out.
5. Seed synthetic identities and minimum church/role membership. Do not trust a client role selector or editable profile metadata for authorization.
6. Test-only login shortcuts for student@example.com, teacher@example.com and parent@example.com. No admin/service-role key in client code. Disable shortcuts outside the explicitly enabled demo environment.
7. Add role landing shells and safe denied/expired-session states. No claim of functional learning yet.
Exit gate:
- Build, lint, typecheck and targeted tests pass from clean installation.
- Real login/logout/refresh/expiry and wrong-password behavior pass for all three roles.
- Wrong-role and unauthenticated access denied server-side; shared-device sign-out does not reveal prior session.
- Representative Figma comparisons and keyboard/mobile checks completed.
- Deployment preview checked; defects/blockers recorded. Owner can review the three role entry journeys.
Status: access foundation in use. Visual sign-off outstanding.

## Sprint 2 — teacher publishes, student learns
Goal: a complete database-backed teaching-to-submission journey.
Tasks:
1. Create versioned migrations for classes/enrollment, teacher assignments, lessons, activities, questions/choices, submissions and completion.
2. Enforce tenant/class scope, constraints, database policies and server validation. Generate database types from actual schema.
3. Implement teacher draft/edit/publish and assigned-class list.
4. Implement student dashboard, lesson, activity, catch-up, completion and private practice using Figma references.
5. Persist submissions/progress; prevent duplicate submissions; calculate correctness server-side; keep answer keys unavailable before allowed review.
6. Implement honest retry behavior and preserve unsent answers where appropriate.
Exit gate:
- Teacher draft is hidden from student; published assigned lesson appears.
- Student submits and sees correct completion/results after refresh and a new session.
- Wrong student, unassigned teacher and second synthetic tenant cannot read/write restricted data.
- Duplicate request and stale/unavailable activity behavior verified.
- UI and end-to-end teaching/learning journey pass.
Status: Sprint 2 automated checks passed on af5fdc45. Visual and hosted review remain open. See [verification and open reviews](SPRINT_2.md) before accepting this sprint.

## Sprint 3 — teacher review and parent visibility
Goal: close the teacher -> student -> parent loop.
Tasks:
1. Implement teacher completion/submission views scoped to assigned classes.
2. Add guardian-link and consent records with constrained administrative provisioning; no super-user UI required.
3. Implement Figma parent dashboard, linked-child view and permitted learning progress.
4. Verify immediate loss of access after guardian-link or teacher-assignment revocation.
5. Complete profile/preferences included in MVP; do not imply delivery of notifications.
Exit gate:
- Student completion appears accurately to assigned teacher and verified linked parent.
- Unlinked parent/sibling/other class/other tenant cannot access records.
- Revoked link/assignment denies access on next protected request.
- Parent views exclude private answers and support information.
- Complete three-role end-to-end journey and visual checks pass.
Status: not started; depends on Sprint 2 acceptance.

## Sprint 4 — release hardening and pilot handoff
Goal: a reviewable, reliable release candidate.
Tasks:
1. Run regression, database policy, real-auth, end-to-end and accessibility checks; fix defects.
2. Test narrow screens, keyboard focus, slow/failed requests, direct URLs, expired sessions and shared-device transitions.
3. Verify Vercel build, actual deployed URLs, environment separation, HTTPS cookies and authentication redirects.
4. Disable public demo shortcuts/accounts for live release; preserve an isolated fictional-data test environment.
5. Document schema repair/rollback, backup/restore verification, onboarding, account recovery and known limitations.
6. Review consent, guardian verification, age/access rules and safeguarding readiness before any real-child pilot.
Exit gate:
- All included workflows pass; no unresolved critical/high defects or access-control failures.
- Deployment smoke test, environment checks and operational handoff complete.
- Owner reviews release evidence; separate explicit approval required for real-user launch.
Status: not started; depends on Sprint 3 acceptance.

## Completion protocol
Every sprint ends with: changed files/migrations; checked Figma journeys; exact test commands/results; preview link; outstanding defects; decision log; acceptance status.
A blocked, skipped or unexecuted check is not a pass. No next-sprint implementation until current exit checks pass. Owner visual feedback is incorporated before closing the sprint.
Use task states: not started / in progress / blocked / verified / accepted.
No calendar estimates until Sprint 1 establishes the working build environment.

## Initial audit evidence
- Repository roadmap describes partial student preview and pending runtime acceptance; it does not establish completed teacher/parent apps.
- Design handoff lists 41 student screens/states plus a review menu, but full application behavior and live playback were not verified there.
- Font import fix was committed separately as 68759cd; successful production build has not yet been independently verified.
- Current workspace git clone fails TLS certificate validation. GitHub connector reads/writes work. Do not disable TLS verification; restore a supported checkout/package installation route before claiming executable checks.
- No new test users were created by this planning change.
