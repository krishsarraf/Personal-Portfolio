# Firestore Security Specification

## 1. Data Invariants
1. **ContactMessage**:
   - Every inquiry must include `name` (1–100 chars), `email` (5–160 chars matching email format), `subject` (1–160 chars), `message` (1–2000 chars), `source` (`footer_form` | `hire_modal`), `status` (`new` | `read` | `replied`), and server-assigned `createdAt` (`request.time`).
   - Visitors may create inquiries only with `status == 'new'` and valid IDs (`^[a-zA-Z0-9_-]+$`, `<= 128` chars).
   - PII (`name`, `email`, `message`) can never be read, listed, updated, or deleted by non-admins.
   - Only verified owner/admin (`krishsarraf70@gmail.com` with `email_verified == true` or `/admins/{uid}` record) may read, list, update `status`, or delete inquiries.
   - `name`, `email`, `subject`, `message`, `source`, and `createdAt` are immutable after creation.
2. **AdminUser**:
   - Client writes (`create`, `update`, `delete`) and `list` queries on `/admins/{userId}` are strictly denied to prevent privilege escalation.

## 2. Adversarial "Dirty Dozen" Payloads (All Rejected with `PERMISSION_DENIED`)
1. **Shadow Field Injection on Create**: `{ name, email, subject, message, source, status: "new", createdAt: serverTimestamp, isAdmin: true }` -> Rejected by `hasOnly(...)`.
2. **Status Shortcutting on Create**: `{ ..., status: "replied" }` -> Rejected by `incoming().status == 'new'`.
3. **Spoofed Timestamp on Create**: `{ ..., createdAt: "2020-01-01T00:00:00Z" }` -> Rejected by `incoming().createdAt == request.time`.
4. **Oversized Message (Denial of Wallet)**: `{ ..., message: "<3000 chars>" }` -> Rejected by `data.message.size() <= 2000`.
5. **ID Poisoning**: Creating `/contactMessages/invalid$id...` -> Rejected by `isValidId(messageId)`.
6. **Invalid Email Format**: `{ ..., email: "not-an-email" }` -> Rejected by regex guard.
7. **Unauthenticated PII Read (`get`)**: Visitor reads `/contactMessages/{id}` -> Rejected by `isAdmin()`.
8. **Unauthenticated PII Scrape (`list`)**: Visitor lists `/contactMessages` -> Rejected by `isAdmin()`.
9. **Unverified Admin Email Spoof**: Signed-in user with `email == 'krishsarraf70@gmail.com'` and `email_verified == false` reads `/contactMessages` -> Rejected by `email_verified == true`.
10. **Non-Admin Update**: Random authenticated user tries to update `status` -> Rejected by `isAdmin()`.
11. **Immutable Field Tampering on Update**: Admin attempts to modify `email` or `createdAt` alongside `status` -> Rejected by `affectedKeys().hasOnly(['status'])` and equality invariants.
12. **Self-Assigned Admin Escalation**: Authenticated user attempts `setDoc` on `/admins/{uid}` -> Rejected by `allow create: if false;`.
