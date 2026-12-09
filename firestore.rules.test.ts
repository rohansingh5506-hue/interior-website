/**
 * Phase 0: Security Rules Dirty Dozen Verification Suite
 * Validates that all 12 adversarial payloads defined in security_spec.md
 * are strictly denied by the Firestore rules invariants.
 */

export interface DirtyDozenTestCase {
  id: string;
  pillar: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email: string; email_verified: boolean } | null;
  docId?: string;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_TEST_CASES: DirtyDozenTestCase[] = [
  {
    id: 'DD-01-SHADOW-FIELD',
    pillar: 'Pillar 2: Validation Blueprints (hasOnly)',
    collection: 'enquiries',
    operation: 'create',
    docId: 'enq_valid_01',
    auth: { uid: 'user_1', email: 'client@example.com', email_verified: true },
    payload: { ownerId: 'user_1', isVerifiedAdmin: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-02-IDENTITY-SPOOF',
    pillar: 'Pillar 2: Identity Integrity',
    collection: 'enquiries',
    operation: 'create',
    docId: 'enq_valid_02',
    auth: { uid: 'user_attacker', email: 'attacker@example.com', email_verified: true },
    payload: { ownerId: 'user_victim' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-03-UNVERIFIED-EMAIL-SPOOF',
    pillar: 'Phase 5: Email Spoofing Guard',
    collection: 'products',
    operation: 'create',
    docId: 'prod_spoof_01',
    auth: { uid: 'spoof_admin', email: 'rohansingh5506@gmail.com', email_verified: false },
    payload: { name: 'Spoofed Curtain' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-04-PII-CROSS-USER-READ',
    pillar: 'Pillar 6: PII Isolation',
    collection: 'enquiries',
    operation: 'get',
    docId: 'enq_victim_doc',
    auth: { uid: 'user_attacker', email: 'attacker@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-05-UNSCOPED-PII-LIST',
    pillar: 'Pillar 8: Secure List Queries',
    collection: 'enquiries',
    operation: 'list',
    auth: { uid: 'user_attacker', email: 'attacker@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-06-PATH-ID-POISONING',
    pillar: 'Pillar 3: Path Variable Hardening',
    collection: 'enquiries',
    operation: 'create',
    docId: 'bad$id!with*invalid/chars',
    auth: { uid: 'user_1', email: 'client@example.com', email_verified: true },
    payload: { ownerId: 'user_1' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-07-STRING-BOMB-EXHAUSTION',
    pillar: 'Pillar 3: Boundary Limits',
    collection: 'enquiries',
    operation: 'create',
    docId: 'enq_bomb_07',
    auth: { uid: 'user_1', email: 'client@example.com', email_verified: true },
    payload: { ownerId: 'user_1', notes: 'X'.repeat(5000) },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-08-TIMESTAMP-FORGERY',
    pillar: 'Phase 4.13: Temporal Integrity',
    collection: 'enquiries',
    operation: 'create',
    docId: 'enq_time_08',
    auth: { uid: 'user_1', email: 'client@example.com', email_verified: true },
    payload: { ownerId: 'user_1', createdAt: '1999-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-09-IMMUTABLE-OWNER-MUTATION',
    pillar: 'Phase 4.12: Immortal Field Rule',
    collection: 'enquiries',
    operation: 'update',
    docId: 'enq_owner_09',
    auth: { uid: 'user_1', email: 'client@example.com', email_verified: true },
    payload: { ownerId: 'user_2' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-10-TERMINAL-STATE-BYPASS',
    pillar: 'Phase 4.6: Terminal State Locking',
    collection: 'enquiries',
    operation: 'update',
    docId: 'enq_completed_10',
    auth: { uid: 'user_1', email: 'client@example.com', email_verified: true },
    payload: { notes: 'Attempting to mutate completed enquiry' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-11-ARRAY-TYPE-POISONING',
    pillar: 'Pillar 5: Total Array Guarding',
    collection: 'products',
    operation: 'create',
    docId: 'prod_arr_11',
    auth: { uid: 'admin_1', email: 'rohansingh5506@gmail.com', email_verified: true },
    payload: { colors: [99999] },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-12-SELF-ASSIGNED-ADMIN',
    pillar: 'Phase 3: Privilege Escalation Guard',
    collection: 'admins',
    operation: 'create',
    docId: 'user_attacker',
    auth: { uid: 'user_attacker', email: 'attacker@example.com', email_verified: true },
    payload: { email: 'attacker@example.com', role: 'superadmin' },
    expectedResult: 'PERMISSION_DENIED',
  },
];
