# NEXORA phone OTP setup

## Current implementation
The student login UI on branch `nexora-2-foundation` now asks for:
- Student's three-part full name
- Mobile phone number
- Six-digit SMS verification code

Egyptian local mobile numbers such as `01012345678` are normalized to E.164 (`+201012345678`). International E.164 numbers are also accepted. After successful verification, the student's name and verified phone number are saved to `public.profiles`. After an OTP is successfully requested, the pending phone number and name are kept in tab-scoped `sessionStorage` so a page refresh does not lose the verification step; the OTP code itself is never stored. Pending data is cleared after successful verification or logout.

The `profiles.phone_number` column was added as nullable so existing student profiles remain valid.

## Required Supabase dashboard setup (not yet completed)
Supabase Auth phone sign-in requires enabling the Phone provider and configuring an SMS provider. The current Supabase MCP connection does not expose Auth provider settings, so these steps must be completed in the dashboard by a project owner.

1. Open Authentication -> Providers:
   https://supabase.com/dashboard/project/rnsqlxytnduplhyknopm/auth/providers
2. Enable **Phone**.
3. Select an SMS provider supported by Supabase (for example Twilio, Vonage, or MessageBird) and enter its credentials in the provider fields.
4. Save the provider settings.
5. Configure the SMS message template to include `{{ .Code }}`; suggested text:
   `رمز الدخول إلى NEXORA هو {{ .Code }}. لا تشارك الرمز مع أي شخص.`
6. Set a sensible OTP expiry and rate limit. Supabase defaults include a resend cooldown; keep abuse protection enabled and configure CAPTCHA before a public launch.
7. Use a test phone number with a fixed OTP in Supabase Auth for initial UI testing if available, then test one real SMS delivery before public release.

## Cost and delivery notes
SMS delivery is not automatically free. Provider charges, country-specific delivery support, sender ID rules, and trial-account restrictions vary. Confirm the provider can deliver to Egyptian mobile networks and review its Egypt pricing before adding payment details. Never put provider secrets in the frontend or GitHub; enter them only in Supabase Auth provider settings.

## Release safety
- Changes are on `nexora-2-foundation` only.
- The public GitHub Pages `main` branch has not been changed.
- The public website has not been redeployed.
- Existing email-authenticated sessions are still restored by the current app session check; the new login screen is phone-first. A deliberate legacy-email fallback should be added before public release if existing signed-out email-only students must continue to access their accounts.
- Old localStorage progress is not automatically migrated to a new phone-auth account.
- Keep all 14 active courses and existing student records intact.

## Relevant documentation
- Supabase Phone Login: https://supabase.com/docs/guides/auth/phone-login
- Supabase Production Checklist: https://supabase.com/docs/guides/deployment/going-into-prod


## Pre-release test checklist

Run these checks on the development branch after Phone Auth and an SMS provider are configured:

1. Enter a valid three-part name and Egyptian mobile number; confirm it is normalized to E.164 and an OTP is sent.
2. Refresh the page while the OTP step is open; confirm the name, phone, and OTP step are restored in the same browser tab.
3. Enter an incorrect or expired code; confirm the user stays on the verification screen and can request a new code.
4. Verify a valid code; confirm a Supabase Auth session is created and the matching profile row stores the full name and verified phone.
5. Sign out and confirm the pending OTP state is cleared.
6. Reload after successful sign-in; confirm the existing Supabase session restores the student account.
7. Confirm the 14-course catalog, local progress keys, certificates, and admin login are unchanged.
8. Test a legacy browser profile that already has local progress before deciding how to migrate it. Never attach local progress to a phone-auth UUID based only on a matching display name.

Do not enable a production SMS provider or publish the branch until these checks pass. Supabase supports fixed test phone numbers for development; remove or expire them before launch.
