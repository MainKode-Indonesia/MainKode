# Firestore Security Specification

## 1. Data Invariants
- **Published Visibility**: Unauthenticated visitors may only read (`get` and `list`) documents in `/projects` whose `status == 'published'`. Draft documents (`status == 'draft'`) are strictly inaccessible to the public.
- **Verified Admin Authority**: Only verified administrators (`request.auth != null && request.auth.token.email_verified == true` and either registered in `/admins/{uid}` or matching the bootstrap admin email `mainkode4@gmail.com`) may create, update, or delete `/projects` documents.
- **Identity & Timestamp Integrity**: Every project document must record `authorId == request.auth.uid` on creation, preserve `authorId` and `createdAt` immutably on updates, and enforce server timestamps (`request.time`) on `createdAt` (create) and `updatedAt` (create & update).
- **Path & Payload Bounds**: Document IDs must match `^[a-zA-Z0-9_\-]+$` (max 128 chars), strings must satisfy bounded lengths, `technologies` is capped at 15 string entries, and unknown shadow keys are rejected via `hasAll` / `hasOnly` / `affectedKeys().hasOnly(...)`.

## 2. "Dirty Dozen" Adversarial Payloads (Must Return `PERMISSION_DENIED`)
1. Unauthenticated `create` on `/projects/evil-proj`.
2. Unauthenticated `get` on a `status: 'draft'` project document.
3. Unauthenticated `list` on `/projects` without filtering `status == 'published'`.
4. Authenticated user with `email_verified: false` spoofing the admin email attempting `create` on `/projects/spoof`.
5. Non-admin authenticated user attempting `create` on `/admins/{uid}` (self-assigned role escalation).
6. Admin `create` on `/projects/shadow` containing an unexpected shadow field (`isAdmin: true`).
7. Admin `create` on `/projects/bad-uid` setting `authorId` to another user's UID.
8. Admin `create` on `/projects/fake-time` passing a client-forged `createdAt` != `request.time`.
9. Admin `update` on `/projects/nafeka-website` mutating immutable `createdAt` or `authorId`.
10. Admin `update` on `/projects/nafeka-website` setting `technologies` to an oversized list (>15 items) or non-string first element.
11. Admin `create` on `/projects/invalid-slug!` with invalid path characters or oversized (>128 chars) ID.
12. Non-admin authenticated user attempting `delete` on `/projects/nafeka-website`.
