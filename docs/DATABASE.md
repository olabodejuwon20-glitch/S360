# Shepherd360 database design
Logical schema, not executable SQL. Use UUID PKs, timestamptz, explicit foreign keys, tenant-scoped unique constraints and composite tenant FKs where applicable. Every tenant-owned row carries organization_id; unit-scoped rows carry unit_id. Prevent cross-tenant references and hierarchy cycles in database.

| Tables | Key fields / relationships |
|---|---|
| profiles | user_id references auth.users; display name; minimal age band |
| organizations, organization_units | owner, name, status; unit parent_id, type, organization_id |
| memberships, role_assignments | user_id, organization_id, unit_id, role, status; unique scoped grant |
| invitations, consent_records | token_hash, expiry, scope, consumed_at; subject, consent type/version, actor, timestamp, withdrawal |
| guardian_links | guardian_id, child_id, verification status, scope, revoked_at |
| ministries, classes, class_members, teacher_assignments | unit, ministry, class, student/teacher references |
| attendance_sessions, attendance_records | class, date, session; unique session/student, status |
| curricula, lessons, resources, lesson_progress | publication state, audience, private storage key; unique lesson/student |
| anonymous_questions, anonymous_replies | tenant/unit, random question ID, token_hash, content, status; no user ID or identity FK |
| support_cases, case_messages, case_assignments | student_id, assigned staff, status, category, timestamps; restricted content |
| safeguarding_incidents, escalations | restricted case reference, severity, assigned officer, action, review timestamp |
| announcements, events, event_registrations | audience, publish time, event capacity, unique event/student |
| family_agreements, wellbeing_checkins | linked child/guardian, agreement version, voluntary responses |
| notifications | recipient, generic type, read_at; no confidential text |
| plans, subscriptions, payments, webhook_events | tenant, provider IDs, status, currency, integer minor units; unique provider event ID |
| audit_logs | actor, scope, action, object ID, timestamp, outcome; no message bodies |

RLS: default deny; authenticated policies require active scoped membership and resource relationship. Guardian policies require active verified link. Case policies require student ownership or explicit active assignment; officers require designated scope and assignment. Anonymous tables deny direct browser access; server endpoint validates token hash and rate limits. No anonymous identity audit trail. Restrict audit writes to trusted server/database functions. Index membership scope, guardian links, case assignments/status, tenant/unit and attendance date. Test SELECT/INSERT/UPDATE/DELETE across tenants and roles. Retention and deletion jobs require approved policy; legal holds restrict deletion.

## Phase 1 shipped boundary

PostgreSQL 17. Only `s360_api` appears in the Data API schema list. The single migration creates this empty namespace and revokes schema privileges from PUBLIC, anon and authenticated. It creates zero product tables, views or routines. Auth owns identities. The web process performs no administrative database operations. Generate types from the actual local schema and record the result once a database is available.

**Repair.** If a privilege check fails, stop use of that database, inventory dependencies, and deliver a forward migration restoring the approved privilege set. Re-run catalog checks and the pgTAP suite. The suite creates and rolls back its own test schema. Avoid dropping schemas, resetting existing volumes, or editing an applied migration.

**Phase 2 prerequisites.** Approve global identity versus tenant-owned attributes, composite same-organization foreign keys, active-grant uniqueness for nullable unit scopes, inheritance and cycle prevention, owner bootstrap and transfer, delegation, revocation and unit moves. Prove cross-tenant writes fail at the database and remove access on the next request after revocation.
