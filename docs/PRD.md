# Shepherd360 product requirements — MVP
## Goal
Pilot a mobile-first ministry and youth support platform with one approved church. Support independent churches and denominational hierarchies without forcing regions. Independent family accounts are a later expansion; linked guardians are MVP.

## Functional requirements
| ID | User story / feature | Acceptance criteria |
|---|---|---|
| P01 | Organization owner creates church and units | Independent or HQ/region/branch hierarchy; cross-tenant reads and writes denied |
| P02 | Admin invites staff, students and guardians | Expiring single-use invitations; verified guardian links; role scoped to unit; consent recorded before minor access |
| P03 | Student asks anonymous question | No account identifier stored with question; high-entropy reply token; no identity exposed to staff; privacy limitations shown |
| P04 | Student requests confidential support | Assigned approved counsellor can reply; unrelated staff and guardians denied; student sees own case |
| P05 | Officer manages safeguarding escalation | Restricted queue, human triage, assignment, action history and closure; urgent help guidance shown immediately |
| P06 | Teacher manages classes and attendance | Only assigned classes; duplicate attendance prevented; authorized guardian sees permitted records |
| P07 | Staff publishes learning resources | Draft/publish workflow; scoped audience; private files; HQ can distribute to selected units |
| P08 | Staff publishes announcements and events | Audience-scoped delivery; basic event listing and registration; no sensitive content in notifications |
| P09 | Guardian views linked children | Verified links only; attendance, learning progress, voluntary digital agreements/check-ins; no support transcripts |
| P10 | HQ views organization metrics | Aggregate attendance/enrollment and resource adoption; suppress small sensitive cohorts; no automatic case access |
| P11 | Owner manages subscription | Plan and status visible; verified payment webhooks; basic support remains accessible regardless of billing |

## Scope boundaries
Basic lessons, devotionals and completion tracking are included. Advanced quizzes, grading, event payments, white label, AI counselling, native monitoring, location, blocking and app restrictions are deferred. No direct unmoderated adult-minor messaging. No claim of 24/7 response unless staffed.

## Pilot success
Proposed 30–50 students, 5–10 teachers, 20–30 guardians over 4–6 weeks, subject to approval. Measure voluntary uptake, response time against locally approved SLA, attendance workflow completion, guardian usefulness and privacy incidents. Zero known unauthorized disclosures is a release requirement, not a guarantee. Collect feedback without exposing case content.

## Phase 1 decisions and follow-up

Phase 1 provides two synthetic adult identities, closed registration and an empty authenticated workspace. P01 starts in Phase 2 after tenant decisions. Phase 7 owns P08 announcements, events and registration. Essential safeguarding access is independent of subscription status. Approve an access matrix for urgent guidance, anonymous intake and identified support across consent, withdrawal and billing states before their affected workflows.
