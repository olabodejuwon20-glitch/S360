# Shepherd360 — Project Design Master Plan

Version: 1.1  
Prepared: 14 December 2026; updated 16 December 2026 (Africa/Lagos)  
Owner: Fayo Olabode  
Status: Active project-wide design sequence. The subscriber-led organization model and full National/HQ custom-application model were approved by the owner on 16 December 2026.

## 1. Purpose and scope

This is the working plan for designing the entire Shepherd360 product in Figma, not just the student interface. It establishes the product boundaries, audiences, screen inventory, visual standards, design order, approval gates, and handoff requirements.

Current deliverable: editable interface designs and connected Figma prototypes. A finished prototype does not mean a feature is implemented, secured, tested in production, or approved for release.

The implementation roadmap remains separate. Local Phase 1 is still awaiting acceptance according to the repository documents reviewed on 14 December. Its two synthetic adult accounts and closed registration are implementation constraints; fictional student names in future-feature design previews are not live child accounts. No implementation phase advances through design approval alone.

Primary working file:
https://www.figma.com/design/J5oGRHOjuEdRDOSZVnJdxO

## 2. Product understanding to preserve

Shepherd360 brings together three related ideas:

1. Church learning throughout the week: connect Sunday teaching to short daily activities, using each church's curriculum and age/class groups.
2. Safe support for young people: provide clearly distinguished anonymous questions and confidential support, with approved human safeguarding processes.
3. Family digital wellbeing: help guardians guide their children; native device management is a separate future product area requiring feasibility and privacy review.

Start with church use while supporting four subscriber structures: an independent church, a parent-only family, a larger church with branches or ministry units, and a custom National/HQ organization. The subscriber determines the ownership hierarchy, available workspaces and governance model. Do not quietly expand the first release into every future idea.

### Approved subscriber and organization model

| Subscriber | Organization model | Management boundary |
|---|---|---|
| Individual church | One independent church organization | The church manages its teachers, classes, learners, lessons and activities. It is not automatically subject to any headquarters organization. |
| Parent or family | One family workspace | The verified guardian manages linked children and approved family/digital-wellbeing features without requiring church membership. |
| Larger church | One church organization containing approved branches or ministry units | Central leadership defines its internal hierarchy and delegates local responsibilities to its included units. |
| National headquarters | A custom, organization-specific application ecosystem powered by Shepherd360 | Registered churches operate within the headquarters hierarchy and are subject to its approved governance. Independent Shepherd360 customers remain outside it. |

A National/HQ customer receives an entire configured application under S360, rather than only an administrative dashboard. Its application may include organization-specific identity, terminology, domain and workflows while sharing the Shepherd360 platform, security foundation and product maintenance.

The default hierarchy must be configurable because denominations use different names and levels. A representative model is:

National/HQ -> regions -> zones or coordinating councils -> districts -> local churches or assemblies -> classes and ministries.

The hierarchy must not be hard-coded to any real denomination's terminology. Research and demonstrations must use neutral or fictional examples, while every enterprise hierarchy is defined during custom onboarding.

Governance flows downward only within the subscribed National/HQ organization: curriculum, policies, delegated roles and permitted configuration. Approved aggregate information may flow upward. Local churches continue to manage the activities delegated to them. Counselling and safeguarding permissions remain separately assigned at every level.

Agreed learning direction:
- Churches commonly use manuals with scheduled topics for each class group, including dates and weeks.
- A shared topic may be simplified by age, but the design must also support manuals that specify different lessons for different classes.
- Teachers may supply lessons locally; authorized national/HQ staff may distribute curricula.
- Photograph-to-text/PDF is a requested future workflow. OCR output requires teacher review; provider, rights, accuracy, cost, and implementation scope remain unresolved.
- Daily activities follow the weekly lesson. Current prototype direction allows missed activities to be completed later in the week; confirm deadlines and timezone rules before final specification.
- Weekly quizzes are requested; scoring, attempts, timing, eligibility, recognition, and ranking privacy need decisions.
- Younger students need shorter, simpler experiences, including suitable video or interactive activities. Older students can complete more involved reading and exercises.
- Students use their own identity whether on their own or a borrowed phone. No household student chooser in the normal student sign-in journey.
- The precise sign-in and recovery method for younger students remains unresolved.

## 3. Audiences and workspace boundaries

These are permission contexts to design, not necessarily separate apps or separate accounts.

| Audience / workspace | Main responsibilities | Boundary |
|---|---|---|
| Public visitor and access | Understand the product, sign in, receive access guidance | No invented open registration or live service promises |
| Student | Assigned lessons, daily activities, quizzes, progress, profile and approved support access | Own records; age-appropriate presentation |
| Teacher | Assigned classes, lesson preparation, activities, permitted submissions, attendance | No automatic confidential support access |
| Parent / guardian | Verified linked children's permitted learning progress and wellbeing tools | No automatic counselling transcripts or anonymous identity |
| Local church administrator / ministry leader | Authorized people, classes, staff assignments and local operations | Administrative permission is not counselling permission |
| Larger-church owner / central ministry administrator | Included branches or units, delegated local access and organization-wide learning configuration | Authority applies only to the branches or units included in that subscriber organization |
| National or HQ administrator | Custom national application, registered churches, hierarchy, curriculum, delegated access and permitted aggregate reports | Authority applies only within the subscribed national organization; confidential support access remains separate |
| Counsellor / support worker | Approved intake and explicitly assigned support conversations | No unrestricted student directory or case access |
| Safeguarding officer | Assigned concerns, escalation and restricted case actions | Separate access, minimal disclosure and human decisions |
| Platform administrator | Tenant lifecycle, operational health and service administration | No automatic access to child records or case contents |

A person may hold several roles and organization memberships through one identity. Design a clear active workspace and organization context where needed. Workspace switching must not imply that permissions or confidential records transfer between contexts.

Independent church, family, larger-church and National/HQ records are separate tenant contexts. Joining a headquarters organization is an explicit governed relationship, not a match based on church name, denomination label or location.

An anonymous visitor is an access mode, not a discoverable student profile.

## 4. Design sequence

The stages below are design stages, not the numbered implementation phases in ROADMAP.md. Finish one reviewable journey at a time. Existing drafts should be inspected and reused before adding new frames.

| Stage | Deliverable | Completion / approval gate |
|---|---|---|
| A. Product map and decisions | Confirm audiences, modules, ownership, cross-role journeys, release boundaries and unresolved decisions | Owner approves the map; sensitive workflow assumptions remain explicitly pending |
| B. Figma inventory and visual foundation | Inventory existing frames and links; choose approved reference screens; establish components, tokens, typography and naming | Existing work is classified; shared styles and component samples are reviewed |
| C. Public and shared access | Landing/purpose, sign-in, access/error/session states; future invitation, recovery and workspace context where authorized | Account model and recovery decisions approved before dependent screens are finalized |
| D. Student learning | Dashboard, lessons, activities/catch-up, quiz, progress, profile/settings; younger-student adaptations | Complete connected learning journeys; quiz and identity decisions resolved where necessary |
| E. Teacher workspace | Assigned-class overview, lesson/manual intake, draft review, activity preparation, publication, submission review, permitted attendance | Class scope, publication authority and age-group mapping are clear |
| F. Parent / guardian workspace | Linked-child overview, permitted progress, consent/link status and proposed family wellbeing tools | Verified-link, revocation and information-access rules approved |
| G1. Subscriber and organization setup | Select independent church, family, larger church or custom National/HQ structure; establish ownership and active organization context | Subscriber owns the proposed structure; organization relationships are explicit |
| G2. Independent and larger-church administration | Local setup, branches/units, staff and class administration, guardian-link review, lessons and permitted reports | Included units, delegation and reporting access approved; no case-access shortcut |
| G3. National/HQ custom application | Full enterprise application: branded access, configurable hierarchy, registered churches, curriculum, delegated local workspaces and permitted reporting | Custom governance, terminology, hierarchy, publishing authority and data boundaries approved |
| H. Support and safeguarding specification | Student entry points, anonymous versus confidential choices, staffing, disclosure, follow-up, triage and escalation map | Owner plus designated safeguarding/privacy reviewers approve policies before detailed operational screens |
| I. Counsellor and safeguarding workspaces | Separate queues, assignments, permitted conversation views, escalation, action history and resolution | Walk through approved sensitive scenarios and verify role boundaries |
| J. Service operations and commercial areas | Platform administration; approved billing states; announcements/events in their roadmap scope | No automatic sensitive access; essential safeguarding is not blocked by billing |
| K. Whole-product validation and handoff | Cross-role prototype, accessibility review, unresolved-item register and implementation specifications | Owner accepts the reviewed design package; implementation requires its own authorization |

Begin support policy work during Stage A so decisions can be prepared before Stage H. Reserve visible, appropriate support entry points in student architecture; do not hide the requirement merely because the detailed workflow is pending.

Stage J does not authorize early implementation of billing or announcements/events. The latter remain in implementation Phase 7.

## 5. How each module will be designed

Follow this same process for every module:

1. Re-read this plan, relevant specifications and recent owner decisions.
2. Inspect the existing Figma frames, components and interactions. Do not assume a screen is missing or finished.
3. Write a short module brief: user, purpose, entry point, permitted data, main actions, exit points, dependencies and unresolved decisions.
4. List the required screens and states before drawing. Agree on scope where a new product decision is required.
5. Map the journey at low fidelity. Resolve navigation and permissions before visual polish.
6. Apply the shared design system to editable high-fidelity frames.
7. Connect the prototype, including back navigation, cancellation, retry and completion. Preserve relevant state across navigation.
8. Review screenshots, text wrapping, touch targets, contrast, responsive behavior and interaction destinations.
9. Present the exact completed journey and its limitations for owner review.
10. Record feedback, approval status, remaining issues and the next bounded task in the tracker.

Do not jump to another audience mid-task without recording the change and explaining its effect on the active work. Questions asked during a task do not automatically cancel that task.

## 6. Screen inventory and status rules

Maintain one row per actual screen, with related states identified beneath the same journey.

Required fields:
Screen ID; module; audience; purpose; entry and exit points; Figma frame link; target size; required states; decision dependencies; design status; prototype status; review date; owner approval; next action.

Use these statuses accurately:
- Planned: scope recorded; no claim of an existing design.
- Draft: editable design exists but has not passed the full review.
- Reviewed: visual and structural checks completed, with limitations stated.
- Connected: intended interactions read back and checked; not a runtime application test.
- Owner approved: explicit owner acceptance recorded.
- Blocked: a specific missing decision, capability or dependency prevents completion.
- Superseded: retained only as a clearly labelled reference, outside the active journey.

Never report a total such as “19 screens ready” without listing which frames and what “ready” means. Do not count a draft, answer state and completed user journey as equivalent deliverables.

### Baseline from the latest Figma work

| Area | Evidence / current status | Remaining work |
|---|---|---|
| Public/access screens | Existing desktop and mobile design frames | Audit separately; these include the local adult access demonstration |
| Student dashboard and Sunday lesson | Existing visual references, frames 39:2 and 46:2 | Owner visual approval and broader state/responsive review remain open |
| Student daily activity | Frames 49:19, 49:42, 49:58 and 49:73 refined; main links checked; example dates/class added | Owner review; broader accessibility and error-state coverage |
| Activity completion | Prototype variables update the original dashboard and are reset on sign-out | Click-through playback validation remains distinct from interaction-data checks |
| Student selector | Replaced by signed-out frame 49:2; former “Switch student” controls relabelled | Confirm final access/recovery design; do not restore household selection by assumption |
| Catch-up, weekly quiz, profile/settings | Existing drafts | Audit and refine; do not rebuild blindly or mark approved |
| Younger-student experience | Existing home/video/activity/result drafts | Audit content, access, age suitability and connections |
| Teacher, guardian, administration and support workspaces | Not audited in the latest work | Inventory before claiming absent, finished or connected |

The completed-dashboard reference frame 56:24 is a state reference, not a second student account or a separate normal dashboard.

## 7. Visual and interaction standards

Use Shepherd360 consistently:
- Name: Shepherd360; short name: S360.
- Tagline: Shepherding the digital generation.
- Promise: Protect. Guide. Empower.
- Navy #0F172A; primary teal #0D9488; gold #D4A853; light background #F8FAF7.
- Headings: Plus Jakarta Sans. Body: Inter.
- Use the existing dark action teal #0F766E where needed for readable white button text.
- Use an ordinary text wordmark until final production artwork is approved.

Create or consolidate reusable buttons, inputs, cards, navigation, status labels, dialogs and feedback patterns. Match the approved reference style; do not introduce a new visual direction per batch.

Students and guardians: mobile-first. Staff: desktop-first with usable mobile layouts. Role-specific layouts may differ while sharing the same typography, colour roles, spacing and component behavior.

Design for WCAG 2.2 AA: readable text contrast, visible focus specifications, persistent field labels, errors identified in text, non-colour status cues, sensible reading order and preferred touch targets of at least 44px. Validate relevant narrow layouts, including 320px, before claiming responsive coverage.

Figma review cannot prove screen-reader semantics or implemented keyboard behavior. Record those as implementation acceptance requirements.

Every journey must consider applicable loading, empty, error, permission-denied, offline/retry, unsaved-change and success states. Do not add every state mechanically where it does not apply.

Use synthetic content. No fabricated live metrics, working AI claims, production integrations, final logo or guaranteed response times.

## 8. Cross-role journeys to validate

1. Authorized curriculum owner publishes to the correct organization and class -> the local church receives the assigned version -> student receives the lesson -> completes an activity -> teacher sees the permitted result -> linked guardian sees only approved progress.
2. An independently signed-in student uses a borrowed phone -> completes work -> signs out -> the next person cannot open the prior student's session.
3. Staff member changes active organization -> content and available actions reflect that organization; no cross-tenant carry-over.
4. Anonymous question -> clear limitations -> reply token -> approved staff response -> follow-up without hidden student identity.
5. Confidential support -> informed privacy choice -> authorized assignment -> restricted response -> approved escalation if required.
6. Guardian link revoked or staff assignment removed -> access no longer appears available.
7. Subscription restriction -> commercial limits explained while essential safeguarding access follows the approved access policy.
8. Independent church -> manages its own activities without appearing under a National/HQ customer.
9. Registered national church -> receives national curriculum and governance within its headquarters hierarchy while retaining delegated local activity management.
10. Parent-only subscriber -> manages linked children and approved family features without a church workspace.

Journeys 4, 5 and 7 cannot be finalized until the affected policy decisions are approved. A prototype may illustrate boundaries but must not invent operational guarantees.

## 9. Decision register and boundaries

| Decision | Current position | Gate |
|---|---|---|
| Student identity on borrowed phones | Own sign-in; no normal household selector | Preserve in all designs |
| Younger-child sign-in and recovery | Exact mechanism unresolved | Approve before final access screens |
| Age bands, class mapping and accessibility adaptations | Class-specific simplification agreed; exact ranges unresolved | Confirm before full content variants |
| Manual intake, OCR and PDF export | Requested future workflow | Confirm rights, review step, publication authority and technical scope |
| HQ/local lesson changes | Both sources requested; precedence/version rules unresolved | Confirm before teacher/HQ publishing journey |
| Daily release and catch-up | Current design direction exists | Confirm timezone, deadlines and edit/submission rules |
| Weekly competition | Requested design concept; advanced quizzes deferred in PRD | Approve rules and release scope; no invented prizes or public rankings |
| Student navigation | DESIGN_SYSTEM.md includes SafeSpace; current learning prototype has four tabs | Reserve support requirement and resolve placement through approved support specification |
| Anonymous/confidential support | Separate workflows required | Approve intake, disclosure, follow-up, staffing and escalation |
| Parent visibility | Verified links and limited access | Approve precise fields; no automatic support transcripts |
| Device monitoring | Future, separately reviewed | No covert screenshots/link tracking; no simulated controls presented as functional |
| Subscriber structure | Individual church, parent/family, larger church or custom National/HQ | Approved design direction; commercial packaging and implementation remain future decisions |
| Custom National/HQ product | Entire organization-specific application powered by Shepherd360, including all required role interfaces | Approved design direction; each customer requires discovery and custom configuration |
| National organization membership | Only churches explicitly registered under that headquarters are subject to its governance | Preserve tenant isolation; independent customers remain outside the hierarchy |
| Enterprise identity | Organization-specific branding and terminology with Shepherd360 platform attribution | Exact co-branding, custom domain and white-label limits require commercial approval |
| AI and payments | Future / separate approval | Do not implement or imply availability through mockups |

Use the current owner instructions for authorized design changes. Where repository documents and later design discussions differ, record the conflict and proposed resolution. Do not silently rewrite the implementation roadmap or weaken safeguarding.

## 10. Review and change control

For each approved change, record: date, request, affected module/screens, rationale, privacy/permission impact, owner decision and superseded design.

Before editing, state the exact journey being worked on. After editing, report the changed screens, what was checked, remaining limitations and a direct prototype link. Do not call a prototype “fully tested” based on screenshots alone.

Keep one current approved direction per journey. Retire alternatives from active prototype entry points; label reference frames clearly. Preserve unrelated existing work.

Owner review is required for new account models, role permissions, sensitive policy, competition rules, release scope or major visual direction. Routine corrections within an approved direction do not need repeated permission.

## 11. Handoff package

For each accepted module provide:
- Screen inventory and Figma links.
- Connected journey and interaction/state specifications.
- Shared components and responsive variants.
- Required fields, validation rules, empty/error/success states.
- Permission and privacy notes, including information deliberately excluded.
- Accessibility requirements and implementation tests still needed.
- Approved decisions, unresolved items and acceptance checklist.

A module is design-ready when all required screens are accounted for, the agreed journey is connected, visible defects are resolved, policy-dependent areas are approved or explicitly excluded, and the owner has accepted the design. This is not implementation or release approval.

## 12. Immediate next steps

1. Treat the connected student, teacher, parent, local administration and subscriber-structure screens as reviewable design drafts; record owner feedback and unresolved acceptance items.
2. Replace the small HQ-dashboard concept with a bounded National/HQ custom-application prototype.
3. Validate the hierarchy against representative national church-management patterns without naming or reproducing a real denomination, then keep every level configurable during custom onboarding.
4. Design custom-enterprise onboarding: organization identity, hierarchy terminology, registered churches, role delegation and curriculum ownership.
5. Adapt the existing student, teacher, parent and local-church journeys to show their organization context inside the custom national application.
6. Prepare safeguarding/privacy decisions in parallel, without treating unresolved support screens as approved.
7. Update this plan and the screen tracker after every accepted design batch.

## 13. Decision change log

### 16 December 2026 - subscriber-led organization structure

- Owner confirmed that Shepherd360 structure depends on the subscriber.
- Independent churches manage their own activities and are not automatically attached to a headquarters.
- Parent-only subscribers receive a family workspace without requiring church membership.
- Larger churches may manage their included branches or ministry units.
- A National/HQ subscription is a complete custom application under S360. All churches registered within that enterprise organization are subject to its approved hierarchy and governance.
- This decision supersedes the earlier narrow treatment of National/HQ as only another administrative workspace.
- Permission, publication, reporting, safeguarding and commercial details still require their own specifications.

No new screen or application code is created by this planning task.

