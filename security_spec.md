# Phase 0: Payload-First Security TDD Specification (`security_spec.md`)

## 1. Data Invariants

1. **Global Default-Deny Gate**: Any path not explicitly matched under `/databases/{database}/documents` is unconditionally rejected (`allow read, write: if false;`).
2. **Path Variable Hardening**: Every single-document operation (`get`, `create`, `update`, `delete`) validates its path ID parameter with `isValidId(id)` (`id is string && id.size() >= 1 && id.size() <= 128 && id.matches('^[a-zA-Z0-9_\\-]+$')`).
3. **Verified Identity Enforcement**: Every write operation requires a verified authenticated user (`request.auth != null && request.auth.token.email_verified == true`). Unverified email tokens cannot spoof administrator access (`rohansingh5506@gmail.com`).
4. **PII Isolation on `/enquiries/{enquiryId}`**: Enquiries contain customer PII (`fullName`, `email`, `phone`, `location`). Read (`get` and `list`) access is strictly isolated to the document owner (`resource.data.ownerId == request.auth.uid`) or a verified administrator (`isAdmin()`). Blanket `isSignedIn()` reads or lists are strictly prohibited.
5. **Strict Key & Schema Blueprints**: Every `create` and `update` call invokes `isValid[Entity](incoming())`, enforcing exact `keys().hasAll(...)` and `keys().hasOnly(...)`, string length bounds matching `firebase-blueprint.json`, bounded array checks (`size() <= 10` and element 0 type check), and server timestamp integrity (`createdAt == request.time`, `updatedAt == request.time`).
6. **Terminal State Locking & Immutable Ownership**: Once an enquiry reaches `status == 'completed'` or `status == 'rejected'`, non-admin users cannot mutate it. On update, `ownerId` and `createdAt` are strictly immutable (`incoming().ownerId == existing().ownerId && incoming().createdAt == existing().createdAt`).

---

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Payload 01 — Shadow Field Injection on Enquiry Create**: Includes all required fields plus `"isVerifiedAdmin": true`. Rejected by `data.keys().hasOnly(...)`.
2. **Payload 02 — Identity Spoofing on Enquiry Create**: Authenticated user `uid_attacker` submits an enquiry with `ownerId: "uid_victim"`. Rejected by `incoming().ownerId == request.auth.uid`.
3. **Payload 03 — Unverified Admin Email Spoof on Product Write**: Attacker authenticates with `email: "rohansingh5506@gmail.com"` but `email_verified: false` and attempts to create a product. Rejected by `isVerifiedUser()`.
4. **Payload 04 — Cross-User PII Read on `/enquiries/{enquiryId}`**: Authenticated user `uid_attacker` attempts `get` on an enquiry where `resource.data.ownerId == "uid_victim"`. Rejected by `isOwner(existing().ownerId) || isAdmin()`.
5. **Payload 05 — Unscoped Blanket List Scraping on `/enquiries`**: Authenticated non-admin user runs an unscoped `list` query across `/enquiries`. Rejected because `allow list` requires `(isVerifiedUser() && resource.data.ownerId == request.auth.uid) || isAdmin()`.
6. **Payload 06 — Path Variable ID Poisoning**: Attacker targets `/enquiries/invalid$id!with*spaces` or a 500-character ID. Rejected by `isValidId(enquiryId)`.
7. **Payload 07 — Denial-of-Wallet 1MB String Bomb**: Attacker submits `notes` with a 50,000-character string on `/enquiries/{enquiryId}`. Rejected by `data.notes.size() <= 1500`.
8. **Payload 08 — Client Timestamp Forgery**: Attacker creates an enquiry with a past/future `createdAt` instead of `request.time`. Rejected by `incoming().createdAt == request.time`.
9. **Payload 09 — Ownership Mutation on Update**: Owner attempts to update `ownerId` or `createdAt` on an existing enquiry. Rejected by `incoming().ownerId == existing().ownerId && incoming().createdAt == existing().createdAt` and `affectedKeys().hasOnly(...)`.
10. **Payload 10 — Terminal State Bypass**: Owner attempts to update `notes` on an enquiry whose `existing().status == 'completed'`. Rejected by terminal state lock (`existing().status != 'completed' && existing().status != 'rejected'`).
11. **Payload 11 — Unbounded Array / Type Poisoning on Product Colors**: Admin attempts to write a `Product` with 25 colors or a non-string first element `[12345]`. Rejected by `data.colors is list && data.colors.size() >= 1 && data.colors.size() <= 10 && data.colors[0] is string`.
12. **Payload 12 — Privilege Escalation on `/admins/{adminId}`**: Non-admin user attempts to create `/admins/uid_attacker` to grant themselves admin privileges. Rejected because writes to `/admins/{adminId}` require an existing verified `isAdmin()`.
