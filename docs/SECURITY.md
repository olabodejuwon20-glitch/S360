# Shepherd360 security and privacy
Threats: cross-tenant access, IDOR, malicious staff, guardian impersonation, token guessing, account takeover, unsafe uploads, webhook forgery, accidental identity linkage, notification leaks.

Controls: RLS plus server authorization; staff MFA before pilot; verified invitations and guardian links; secure session cookies; CSRF/origin checks where applicable; rate limits; high-entropy anonymous tokens stored hashed; TLS; private storage; file type/size validation and malware scanning before release; secrets in environment manager; dependency scanning; verified Paystack signatures and idempotent event handling. Never log support bodies, tokens or sensitive identifiers in analytics. Disable third-party tracking on support screens. Review infrastructure access logs and disclose any residual metadata collection; do not promise absolute anonymity.

Privacy: collect minimum necessary age/identity information; no ad targeting of minors. Define lawful basis, age-appropriate notices, guardian consent where required, access/correction/deletion process and retention schedule with qualified Nigerian privacy/child-protection review. Restrict exports; encrypted backups and tested restoration. Document incident response, containment, notification obligations and responsible contacts.

Release gates: negative authorization tests for all sensitive endpoints, cross-tenant RLS tests, staff MFA, upload safety, backup restore, approved privacy notices/retention, safeguarding staffing and escalation drill. No real minors until all gates pass. No compliance certification claimed.

## Phase 1 decisions and follow-up

Bind the web app and the Docker network to IPv4 loopback. Validate a configured trusted Origin for POST mutations. The server bounds form data before parsing, uses Zod, and checks credentials with local Auth. Sign-in has a per-process budget of 20 attempts per minute and a separate provider rate limit. HttpOnly, SameSite=Lax cookies use the root path. Secure=false applies only to HTTP loopback. An HTTPS deployment would require a separate transport and cookie review. Each protected request verifies the identity online, and authenticated responses prohibit shared caching.

Keep fixture admin keys out of the web process. The ignored .local directory holds credentials for the two synthetic adults. Clearing cookies ends access in that browser even during an outage. Provider revocation cannot be guaranteed during an outage. Test actual session rotation, isolation, provider signup closure and database denial before milestone acceptance.
