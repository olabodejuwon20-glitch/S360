# Shepherd360 student design handoff

Reviewed 15 December 2026 (Africa/Lagos).

Status: Connected learning design ready for owner review; not a fully approved student product or implemented application. This supplements DESIGN_MASTER_PLAN.md Stage D. No implementation phase is advanced.

## Open the prototype

- Review menu: https://www.figma.com/proto/J5oGRHOjuEdRDOSZVnJdxO/Shepherd360-Access-Prototype?node-id=71-47&starting-point-node-id=71%3A47
- Teen dashboard: https://www.figma.com/proto/J5oGRHOjuEdRDOSZVnJdxO/Shepherd360-Access-Prototype?node-id=39-2&starting-point-node-id=39%3A2
- Younger student: https://www.figma.com/proto/J5oGRHOjuEdRDOSZVnJdxO/Shepherd360-Access-Prototype?node-id=50-2&starting-point-node-id=50%3A2

Saved Figma version: 2433215247631815845.

## Inventory and scope

41 student screens/states and one separate design-review menu. The review menu is not a household account selector. Tolu and Ada are fictional examples of different age layouts; students use their own identity on personal or borrowed phones.

| Area | Screens and states |
| --- | --- |
| Learning | Dashboard, Sunday lesson, Learn overview, daily activity, selected answer, hint, completion, activities and catch-up, catch-up activity, hint, selected answer, completion, progress |
| Weekly practice | Introduction, questions 1–3, answer review, results, leave confirmation |
| Account | Profile, settings, notification preferences, privacy/shared phones, details, sign-out confirmation, signed out, session expired |
| Recovery | No lessons, connection problem, activity not open yet |
| Support | Explicit policy-dependent SafeSpace preview; no intake or live messages |
| Younger learner | Home, video-unavailable fallback, short story, activity, try again, completion, profile, help, sign-out confirmation |

Shared button components and color/typography foundations preserve Shepherd360 branding. Text wordmark retained. Five-tab teen navigation: Home, Learn, Activities, SafeSpace, Profile.

## Prototype behavior

- Available activities and catch-up open from the weekly list; future activities open an availability notice.
- Daily and catch-up completion update demo status and completed count.
- Three-question practice supports selection, answer review and a calculated score. Starting a new practice clears prior answers.
- Notification preference toggles are demonstration state, not real notifications.
- Sign-out clears synthetic learning, quiz, reminder and younger-story/activity state before showing signed-out screen. This is a prototype reset, not a specification to delete saved learning records.
- Younger learners can read a short original story and complete a simple kindness activity. Missing video is shown honestly with a reading fallback.

## Verification evidence

| Check | Result |
| --- | --- |
| Expected frame inventory | Passed: 42 frames including review menu |
| Interaction destinations | Passed: 188 interaction records examined; no missing destinations |
| Direct frame-child overflow | Passed: no children extending below frame bounds in the inventory audit |
| Representative visual review | Passed after fixes: weekly activity list, practice question/results, younger home, progress and support preview |
| Background and heading clipping | Corrected cached background colors on 20 new frames and removed rounded clipping on main content containers |
| Sign-out reset action readback | Passed: both sign-out controls contain 33 actions including final navigation |
| Live browser playback | Blocked: browser route unavailable; full interactive playback not verified |
| Full accessibility certification | Not performed; Figma checks do not establish implemented keyboard/screen-reader behavior |
| Application/auth/database tests | Not run in this design task; no application implementation or Phase 1 acceptance claim |

## Review checklist

1. Start at teen dashboard, open lesson, weekly activities and Tuesday exercise. Complete it and check progress.
2. Complete Monday catch-up and confirm the demo total becomes two.
3. Start weekly practice, test continuing without an answer, select three answers, review/change one and finish. Confirm the result matches selections.
4. Toggle reminders, revisit preferences, then sign out. Confirm demo state resets when starting again.
5. Open younger flow from the review menu. Read the story, try both activity choices, complete it and sign out.
6. Inspect empty, error, expired-session and unavailable-activity states through the review menu.

These are remaining manual playback checks, not claimed test passes.

## Decisions still required

- Student access and recovery, especially younger learners and shared phones.
- Weekly competition scoring, attempts, timing, eligibility, recognition and ranking privacy. Current quiz is labelled practice only.
- Support staffing, privacy/confidentiality limits, genuine anonymity and reply-token design, safeguarding disclosure and escalation. Do not add intake or promise a live response before approval.
- Approved age-appropriate video/content, licensing and publishing workflow.
- Activity deadlines, catch-up limits and timezone rules before implementation.

Next design stage after owner review: teacher workspace and lesson/manual preparation, following DESIGN_MASTER_PLAN.md Stage E. Do not start Phase 2 implementation from this design handoff.
