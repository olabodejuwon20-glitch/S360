# Shepherd360 authorization matrix
Default deny. A role is a scoped grant, not a global entitlement. Multiple roles combine only within their valid scopes; explicit sensitive-data restrictions override broad admin access.

| Role | Allowed | Not automatically allowed |
|---|---|---|
| Platform admin | Tenant lifecycle, billing metadata, operational health | Child profiles, case contents |
| Organization owner/HQ admin | Units, staff grants within delegation, curriculum, aggregate reports | Confidential cases, anonymous identity |
| Branch admin/ministry leader | Local roster, classes, announcements, attendance reports | Case contents without separate assignment |
| Teacher | Assigned class roster, attendance, lessons | Other classes, private support |
| Counsellor | Assigned confidential cases and approved anonymous queue | Unassigned cases, guardian disclosure |
| Safeguarding officer | Assigned escalations within approved scope | Unrelated tenants or unrestricted exports |
| Guardian | Verified linked child permitted progress, agreements | Confidential cases, other children |
| Student | Own profile, assigned learning, own confidential case | Other students or staff queues |
| Anonymous visitor | Submit to approved question box, retrieve reply with token | Directory, other submissions |

Check active grant, tenant, unit ancestry, resource assignment and consent as relevant on every operation. Prevent self-escalation and unauthorized role delegation. Revocation takes effect on next request. Sensitive access logged except anonymous identity; emergency access requires separately approved documented workflow, not a universal bypass. Test role combinations and revoked links.

## Phase 1

A verified login grants access to the user's own session page. The application assigns no organization, student, guardian, ministry or support roles. Database client roles have no application-schema privileges.

For Phase 2, combine active grants within their organization and unit scopes. A global identity can have several memberships and roles. Enforce every resource operation on the server and in database policies. Administrator grants do not convey counselling or safeguarding access. Define the minimum scoped intake and assignment operation before an identifiable support case can be opened.
