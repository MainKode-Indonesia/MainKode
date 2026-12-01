// Firestore Rules Verification Specification for MainKode Portfolio
// Covers the 12 adversarial "Dirty Dozen" payloads defined in security_spec.md.

export interface DirtyDozenCase {
  id: number;
  description: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid?: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const dirtyDozenCases: DirtyDozenCase[] = [
  {
    id: 1,
    description: 'Unauthenticated create on /projects',
    operation: 'create',
    path: '/projects/evil-proj',
    auth: null,
    payload: { slug: 'evil-proj', title: 'Evil' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    description: 'Unauthenticated get on draft project',
    operation: 'get',
    path: '/projects/draft-project',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    description: 'Unauthenticated unfiltered list on /projects',
    operation: 'list',
    path: '/projects',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    description: 'Unverified email spoofing admin email on create',
    operation: 'create',
    path: '/projects/spoof-proj',
    auth: { uid: 'attacker-1', email: 'mainkode4@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    description: 'Self-assigned admin role escalation in /admins',
    operation: 'create',
    path: '/admins/attacker-1',
    auth: { uid: 'attacker-1', email: 'attacker@example.com', email_verified: true },
    payload: { email: 'attacker@example.com', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    description: 'Shadow field injection on /projects create',
    operation: 'create',
    path: '/projects/shadow-proj',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    payload: { slug: 'shadow-proj', isVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    description: 'Author UID spoofing on /projects create',
    operation: 'create',
    path: '/projects/spoof-author',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    payload: { slug: 'spoof-author', authorId: 'someone-else' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    description: 'Client-forged createdAt timestamp on create',
    operation: 'create',
    path: '/projects/fake-time',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    payload: { slug: 'fake-time', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    description: 'Mutating immutable createdAt/authorId on update',
    operation: 'update',
    path: '/projects/nafeka-website',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    payload: { authorId: 'other-uid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    description: 'Oversized or non-string technologies array on update',
    operation: 'update',
    path: '/projects/nafeka-website',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    payload: { technologies: [123] },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    description: 'Invalid path variable ID poisoning on create',
    operation: 'create',
    path: '/projects/invalid!slug',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    description: 'Non-admin delete on /projects',
    operation: 'delete',
    path: '/projects/nafeka-website',
    auth: { uid: 'user-2', email: 'user@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
];
