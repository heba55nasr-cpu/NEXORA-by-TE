# NEXORA Student Email OTP Setup

## Implemented on the development branch

- Student login now asks for the student's three-part display name and email address.
- Supabase Auth sends a passwordless email challenge with `signInWithOtp`.
- The page accepts a six-digit email OTP and verifies it with `verifyOtp({ type: "email" })`.
- On successful verification, the student's name is upserted into `public.profiles.full_name` under the authenticated Auth UUID.
- Student auth uses a dedicated storage key (`nexora-student-auth`) so it does not overwrite the existing anonymous admin-door session.
- Returning authenticated students restore their session and display name.
- Student logout signs out the student Auth session.
- The account page saves name changes to the authenticated profile.

## Required Supabase dashboard setting before live use

Supabase's default Magic Link email template sends a link. To send a six-digit code, open:

Authentication → Email Templates → Magic Link

Set the subject to: `Your NEXORA sign-in code`

Replace the body with an OTP template that includes `{{ .Token }}`, for example:

```html
<h2>رمز الدخول إلى NEXORA</h2>
<p>رمز التحقق الخاص بك هو: <strong>{{ .Token }}</strong></p>
<p>لا تشارك هذا الرمز مع أي شخص.</p>
```

Do not use `{{ .ConfirmationURL }}` in this template if the UI is expecting a typed code. Also verify the project's email sending configuration and rate limits; configure custom SMTP before production-scale launch.

## Data and rollout safeguards

- No student accounts, certificates, enrollments, progress, or existing database rows were migrated or deleted.
- Existing browser-local progress keys (`nx_done`, `nx_custom`, `nx_quiz`, `nx_certs`, `nx_pass`, and `nx_cert_history`) remain untouched. They are not yet synced to Auth UUIDs and must not be auto-merged into a new account without a verified ownership and conflict-resolution flow.
- Existing `profiles` RLS policies already allow an authenticated user to insert/update their own profile row; no policy or schema changes were made for this login work.
- The public `main` branch and GitHub Pages production site were not changed. This implementation is only on `nexora-2-foundation`.
- Do not merge or deploy until the email template is configured and a real test confirms: new email signup, six-digit OTP delivery, verification, session persistence, profile save, logout, and returning login.
