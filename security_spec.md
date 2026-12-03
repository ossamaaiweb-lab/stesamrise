# Security Specification — STE SAM GOLD Firestore Rules

## 1. Data Invariants
1. **Admin Isolation**: Only verified administrators (`request.auth.token.email_verified == true` matching the bootstrapped admin email `ossamaaiweb@gmail.com` or an active record in `/profiles/{uid}` with `role` in `['super_admin', 'admin', 'editor']`) can read/write administrative collections (`profiles`, `admin_invites`, `media_library`) or read/update customer PII (`quote_requests`, `quote_request_items`, `inquiries`).
2. **Public Catalog Visibility**: Public visitors can only read (`get` / `list`) documents in `categories`, `brands`, and `products` where `resource.data.published == true`. Unpublished items remain inaccessible to anonymous/non-admin callers.
3. **Public Quote & Inquiry Submissions**: Public visitors may create `quote_requests`, `quote_request_items`, and `inquiries` only with `status == 'new'`, strict schema keys, bounded string sizes, and server timestamp `createdAt == request.time`. They cannot read, list, update, or delete any submitted requests.
4. **Atomic Quote Items**: Every `quote_request_items` document must reference a valid existing or synchronously created parent `quote_requests` document (`existsAfter(...)`), preventing orphaned line items.
5. **No Self-Role Escalation**: Non-admin users can never assign or update `role` or `active` fields on `profiles` or `admin_invites`.

## 2. The "Dirty Dozen" Adversarial Test Payloads
1. **Unverified Email Admin Spoof**: Token with `email: "ossamaaiweb@gmail.com"` and `email_verified: false` attempting `write` on `products/prod-1` -> MUST return `PERMISSION_DENIED`.
2. **Public Read of Unpublished Product**: Unauthenticated `get` on `products/draft-1` where `published: false` -> MUST return `PERMISSION_DENIED`.
3. **Public List Without Published Filter**: Unauthenticated `list` on `products` without `where('published', '==', true)` -> MUST return `PERMISSION_DENIED`.
4. **Shadow Field Injection on Product Create**: Admin payload with extra ghost field `isVerified: true` not in allowed keys -> MUST return `PERMISSION_DENIED`.
5. **Public Read of Customer PII**: Unauthenticated or non-admin `get` / `list` on `quote_requests` or `inquiries` -> MUST return `PERMISSION_DENIED`.
6. **Quote Request Status Forgery on Create**: Public visitor submitting `quote_requests` with `status: "completed"` instead of `"new"` -> MUST return `PERMISSION_DENIED`.
7. **Orphaned Quote Request Item**: Public visitor creating `quote_request_items` pointing to nonexistent `quoteRequestId: "missing-id"` -> MUST return `PERMISSION_DENIED`.
8. **Self-Privilege Escalation on Profile**: Non-admin authenticated user creating `profiles/{uid}` with `role: "super_admin"` -> MUST return `PERMISSION_DENIED`.
9. **ID Poisoning Attack**: Writing document with 500-char ID or invalid characters `../etc/passwd` -> MUST return `PERMISSION_DENIED`.
10. **Client Timestamp Forgery**: Creating `quote_requests` with `createdAt: "2020-01-01T00:00:00Z"` instead of server `request.time` -> MUST return `PERMISSION_DENIED`.
11. **Oversized Description Payload (Denial of Wallet)**: Writing product with 50KB `detailedDescFr` string -> MUST return `PERMISSION_DENIED`.
12. **Public Mutation of Company Settings**: Unauthenticated `update` on `company_settings/main` changing WhatsApp number -> MUST return `PERMISSION_DENIED`.
