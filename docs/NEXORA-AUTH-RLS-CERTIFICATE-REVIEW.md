# NEXORA 2.0 — Student Auth, RLS & Certificate Logic Review

Date: 2026-12-09
Branch: `nexora-2-foundation`
Scope: read-only inspection of current Supabase schema, RLS policies, function grants/definitions and triggers.

## Safety boundary

This review documents the current Auth/RLS/RPC state. The separate content-sync work added two metadata columns to `lesson_videos` and populated canonical course content; no RLS policy, function, trigger, Edge Function, auth setting, or student record was changed. Production website code remains untouched.

## Findings that affect the next implementation

### 1. Student identity is not ready to turn on in the current front end

- The public front end currently identifies a learner by a three-part display name in browser `localStorage`, not a durable Auth identity.
- `profiles.id` references `auth.users.id`; `enrollments`, `lesson_progress`, `quiz_attempts`, and `certificates` also key ownership to Auth UUIDs.
- The `on_auth_user_created` trigger invokes `handle_new_user()`, which creates a profile using `raw_user_meta_data.full_name` and optionally `age`, then creates admin and student notifications.
- Do not convert existing localStorage users to Supabase users by matching names. A display name is not a reliable identity key. The import needs an authenticated user, an explicit confirmation, and conflict handling.

### 2. All current courses are active and free; legacy payment code remains

- `has_course_access(p_course)` allows admins, or active profiles when the course is active and either `price_egp = 0` or the user has an enrollment.
- All 14 canonical current-course rows now have `price_egp = 0` and `active = true`. All 14 can use the free-access path for active authenticated profiles.
- The six newly synchronized courses have 182 lessons and 90 answered bilingual questions; playlist and external resource metadata is represented separately. The two legacy rows remain inactive and unchanged.
- The payments table and payment triggers still exist. `payments_before_insert()` rejects free courses and derives amount from `price_egp`; payment-review logic creates enrollments. These paths need an explicit retirement/disable plan, not an assumption that the current front end has made them harmless.
- At staging time, the payments and enrollments tables each contained zero rows. No existing student enrollment or payment was changed.

### 3. Two quiz RPCs currently enforce different exam rules

- `submit_quiz(p_course, p_answers)`: checks that all lessons marked `ready` are completed; calculates the score against stored answers; passing threshold is **75%**.
- `submit_course_quiz(p_course, p_answers)`: requires exactly 20 questions; calculates the score against stored answers; passing threshold is **70%**; it also requires every lesson in the course to be completed.
- Both are `SECURITY DEFINER` and require an authenticated user plus `has_course_access`, but their completion and scoring rules differ.
- The learner-facing front end now has 15 questions for each of the 14 current courses; five bilingual questions were added to AI. A separate legacy `graphic-design` group remains untouched.
- The database has 20 questions for each of the eight original canonical courses and 15 for each of the six newly synchronized courses. All imported answer keys and four-option structures were checked.
- The exam contract is still inconsistent: `submit_course_quiz` requires exactly 20 questions and uses a 70% pass threshold; `submit_quiz` scores all questions currently stored for the course, uses 75%, and requires completion of ready lessons. The front-end currently uses 15 questions and a 60% pass threshold. No RPC has yet been changed. Preserve historical question banks and consolidate to one 15-question RPC only after confirming the intended passing threshold and updating the client call path.
- This is not safe to expose as two interchangeable client endpoints. Select one canonical exam contract and route every client through it after testing.

### 4. Certificate issuance currently requires course completion

Three paths currently participate in issuance:
- `submit_quiz` attempts issuance after a passing result, but only after checking lesson completion.
- `issue_course_certificate()` is attached to inserts in `quiz_attempts` and only issues when the quiz passed and every lesson in the course is completed.
- `issue_course_certificate_after_progress()` is attached to completed lesson progress and only issues when all lessons are completed and a passing quiz attempt exists.

The learner-facing front end currently issues a local certificate immediately after the student passes the exam (60% threshold), regardless of lesson completion. The database trigger and RPC paths still require all lessons to be completed, and the RPC thresholds differ. The desired immediate-on-pass behavior is therefore not yet implemented server-side. Retake handling must also revoke or supersede the prior valid certificate and issue a new verifiable record with the updated score/date; this remains pending.

### 5. Public certificate verification functions need consolidation

- `verify_nexora_certificate(p_cert_number)` is executable by `anon` and `authenticated`; it returns only records whose status is `valid`.
- `verify_certificate(p_number)` is also executable by `anon` and `authenticated`; it returns matching records regardless of status, including the status field.
- The public verifier should be the single documented verification endpoint. Review whether the older verifier is still used before revoking its public execution. Do not revoke it blindly because an older page may still call it.
- The current certificates table stores student name, course title, score, issue time, and status. Decide which fields should be publicly verifiable and avoid exposing unrelated personal data.

### 6. RLS policy observations

- `profiles`: select is limited to own row or admin; insert requires `id = auth.uid()`; own update requires the row ID to remain the caller's ID. A trigger blocks non-admin changes to profile status.
- `lesson_progress`: ownership is limited to `auth.uid()`; writes also check course access through the lesson's course.
- `enrollments`: read is limited to own rows or admin; all writes are admin-only.
- `quiz_questions`: reads require `has_course_access(course_id)`; writes are admin-only.
- `quiz_answers`: all operations are admin-only, keeping correct answers out of normal student reads.
- `quiz_attempts`: reads are limited to own rows or admin; submissions occur through RPC functions.
- `certificates`: reads are limited to own rows or admin; admin insert/update policies exist.
- Several policies target `public` rather than explicitly `authenticated`. Their predicates currently rely on `auth.uid()` or `is_admin()`; review each policy as part of the final Auth rollout rather than mass-changing roles.

### 7. SECURITY DEFINER review

- `is_admin()` is executable by anon and authenticated users, but it only returns true when `auth.uid()` has an unexpired row in `admin_sessions`. Keep the admin-session authorization check; do not replace it with editable user metadata.
- `has_course_access()` is executable by authenticated users and reads profile/course/enrollment state under its definer context. All 14 current canonical rows now have price zero and are active; the two legacy rows remain inactive.
- `review_payment()` is executable by authenticated users and checks `is_admin()` internally before changing payment status.
- Quiz submission functions check `auth.uid()` and course access internally.
- Trigger functions such as `handle_new_user()` and certificate/payment triggers should remain trigger-only; their execute grants and trigger bindings should be reviewed together before any grant changes.
- Public certificate verification functions are intentionally callable without login, but the two different verification behaviors should be consolidated.

No bulk revoke or blanket change to `SECURITY DEFINER` is recommended. Each function needs to be reviewed against its caller, trigger binding, and intended public behavior.

## Recommended implementation order

1. Finish the 14-course catalog reconciliation and make the all-free access contract consistent across front end, database, and payment flows.
2. Choose one quiz RPC, one pass threshold, and one certificate issuance path. Implement the documented rule that passing the exam is sufficient for certificate eligibility, unless the product owner changes that requirement.
3. Keep a single public certificate verification endpoint that returns only the intended verification fields for valid certificates.
4. Design student Auth and recovery UX, then test signup, verification, login, logout, password reset, session persistence, and account deletion/recovery.
5. Review and test each RLS policy and function grant under anon, authenticated student, and admin sessions.
6. Build explicit local progress import with a preview, student confirmation, idempotency, and conflict resolution.
7. Only then enable cross-device progress, quiz history, and certificate synchronization.

## Verification references

- Supabase project ref: `rnsqlxytnduplhyknopm`.
- Inspected public policies via `pg_policies`.
- Inspected `SECURITY DEFINER` functions, effective anon/authenticated EXECUTE privileges, and non-internal triggers.
- Supabase Auth supports password, magic link, OTP, social login and SSO. Email signup confirmation and password recovery require a configured email delivery service for production use.
- The current Supabase changelog review found no relevant new JavaScript Auth API breaking change requiring an immediate migration for this static JS front end. The recent CLI v3 behavior matters only if/when the project adopts that CLI; hosted changes require explicit targeting/confirmation under that major version.
