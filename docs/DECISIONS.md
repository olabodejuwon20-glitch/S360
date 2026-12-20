# Shepherd360 decision register

## 16 December 2026 — screens-first owner direction

The owner explicitly requested React screen implementation before authentication integration. Build an unauthenticated local UI preview using fictional examples at `/preview/student`. This supersedes the session-only restriction for this isolated UI demonstration, not for application data access. Existing authentication protections remain in place; no accounts, roles, persistence, migrations or support intake are introduced. National/HQ work stays deferred. Backend milestones remain unaccepted.

Alternative deferred: waiting for live Auth acceptance before implementing presentation components. Rationale: existing Figma designs can be reviewed as interactive React screens while runtime setup is blocked. Preview state stays in memory and clears on reload or Reset demo. This reset is not an implementation of account sign-out.

| ID | Decision | Status / rationale |
|---|---|---|
| D01 | Codex replaces Lovable | Confirmed by user |
| D02 | Church-first MVP with SafeSpace | Planning direction. Only the local Phase 1 milestone is authorized. |
| D03 | Next.js + Supabase modular monolith | Approved for local Phase 1 on 13 December 2026 |
| D04 | Configurable tenant/unit hierarchy | Proposed; supports independent and HQ churches |
| D05 | Separate anonymous and confidential workflows | Separation approved on 13 December 2026. Operational design pending. |
| D06 | Defer native device controls | Proposed; OS permissions and app store constraints |
| D07 | Paystack, Resend, Vercel | Proposed; verify availability, cost and privacy before provisioning |
| D08 | Pricing hypotheses | Unvalidated: family ₦2,500, ministry ₦10,000/₦25,000 monthly; no hardcoded production prices |
| D09 | Pilot location, staffing, consent and retention | Open; leadership and qualified local review required |
| D10 | Independent family onboarding and advanced quizzes | Proposed deferral to narrow MVP |

For new decisions record date, owner, alternatives, rationale, security impact and approval status. Do not silently convert proposals into approved decisions.

## Phase 1 decisions and follow-up

| ID | Owner and status on 13 December 2026 | Decision and next gate |
|---|---|---|
| D11 | Project owner, approved | Name Shepherd360 (S360), repository shepherd360. Use a central brand configuration. Final logo assets are pending. |
| D12 | Project owner, approved | Local-only foundation, exactly two synthetic adults, closed provider signup, server-managed separate sessions and default-deny application data. |
| D13 | Project owner, principle approved | One identity may have multiple roles across organizations. Server and database enforce scope. Resolve D04, owner bootstrap, hierarchy moves and delegation before Phase 2. |
| D14 | Project owner, protection approved | Administration confers no confidential counselling or safeguarding role. The safeguarding lead and privacy adviser must approve intake, anonymity, confidentiality and escalation before each affected workflow. |
| D15 | Project owner, approved | Announcements and events belong to Phase 7. Essential safeguarding access is independent of subscription status. Detailed policy is pending. |
| D16 | Engineering choice within approved scope | A dedicated empty API schema and server-mediated cookie authentication limit Phase 1 exposure. Runtime tests remain mandatory. |
| D17 | Project owner, 20 December 2026 | The test church uses Monday through Sunday in Africa/Lagos. Daily activities open on their assigned date. Catch-up ends at the start of the next Monday. |
| D18 | Project owner, 20 December 2026 | Final submissions and published questions are locked. Students can repeat private practice. |
| D19 | Engineering choice within Sprint 2 | Published lessons are immediately visible to enrolled students and read-only. Each activity has one question with two to four choices. Private practice covers completed questions for a lesson and keeps a separate result per attempt. |
| D20 | Project owner, 20 December 2026 | Apply the Sprint 2 learning migration to the Shepherd360 Supabase test project. No real child pilot. |
