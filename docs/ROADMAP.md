# Shepherd360 roadmap
Phase 0 reviewed. Phase 1 authorized on 13 December 2026. Acceptance is pending.

## Development checkpoint — 16 December 2026

### Screens-first UI track

Owner authorized an unauthenticated React preview before authentication integration. Implemented source for dashboard, Learn, Sunday lesson, activities list, daily activity with hint/completion, progress, quiz introduction, profile, details, informational SafeSpace and pending-screen notices. Shared layout follows the existing Figma student frames, brand tokens and five-tab navigation. A landing-page link opens `/preview/student`.

The preview uses a fixed example week and in-memory state. No database migration or repair is needed. Catch-up, quiz questions/review/results, settings, younger-student and staff screens remain pending. No browser-rendered fidelity or runtime acceptance is claimed while dependencies are unavailable.


- Added browser sign-out confirmation and shared-device guidance to the existing access flow, with a browser assertion for the confirmation.
- National/HQ custom application work is deferred at the owner's request.
- A project-local Corepack cache resolves the earlier cache-directory permission error. Downloading the pinned pnpm package still fails with network EACCES in this execution session.
- Dependencies, live Auth, pgTAP, generated database types and browser verification remain blocked. This checkpoint does not accept Phase 1 or advance implementation phases.

| Phase | Deliverable | Exit criteria |
|---|---|---|
| 0 | Specifications | Human approval of scope and open decisions |
| 1 | App scaffold, auth, CI | Build/lint/typecheck/tests pass; synthetic login |
| 2 | Tenancy and permissions | Migration and cross-tenant negative tests pass |
| 3 | Invitations, consent, guardian links | Expiry/revocation/verification tests pass |
| 4 | Anonymous and confidential SafeSpace | Token isolation and assignment tests pass |
| 5 | Safeguarding | Escalation drill and restricted access tests pass; no live release before this |
| 6 | Ministry and attendance | Assigned teacher workflows pass |
| 7 | Learning, resources, announcements and events | Scoped publication, private downloads and event registration pass |
| 8 | Parent portal | Verified link and confidentiality tests pass |
| 9 | HQ reporting | Scope and small-cohort suppression tests pass |
| 10 | Billing | Sandbox webhook and idempotency tests pass; support remains available |
| 11 | Release QA | Security/accessibility/restore and safeguarding gates pass |
| 12 | Controlled pilot | Leadership approval, consent, staffed support, feedback plan |

After each phase record changed files, tests, blockers and decisions. No calendar commitment implied. Future: independent families, native device controls, advanced learning, white label and AI subject to separate review.

## Phase 1 decisions and follow-up

The local scaffold and live-provider suites are present. Phase 1 is open. The workstation lacks a container runtime and package-registry access. See README for the actual checks, missing lockfile and generated database types.

After separate approval, Phase 2 should settle identity scope, owner bootstrap, grant inheritance, delegation and revocation. Implement tenant-qualified constraints and database policies, generate types, and demonstrate two-tenant denial, isolation across siblings and immediate revocation. Limit the phase to tenancy and permissions.

## Learning MVP update, 20 December 2026

The [MVP delivery track](MVP_SPRINT_PLAN.md) narrows the current work to a test church.
[Sprint 2](SPRINT_2.md) covers assigned classes, publishing, daily activities, submissions, progress and repeat practice.
Its migration is applied to the approved Supabase test project.
The broader phase gates above still apply to a real pilot. Hold Sprint 3 until Sprint 2 review is complete.
