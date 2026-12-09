# NEXORA 2.0 — Foundation Audit
Date: 2026-12-09
Branch: nexora-2-foundation
Production branch: main (left unchanged)

## Verified front-end facts
- `index.html` is 573,191 characters at the inspected revision.
- The front-end `DATA.courses` catalog contains 14 entries:
  programming, art, editing, voice, english, chinese, korean, cyber, icdl, it, japanese, ai, software-testing, product-management.
- Student login currently validates a three-part name and stores it in `localStorage` as `nx_student_name`.
- Lesson completion uses `nx_done`; custom lesson video overrides use `nx_custom`; quiz scores use `nx_quiz`; certificates use `nx_certs`, `nx_pass`, and `nx_cert_history`.
- The browser-local student state is not synchronized to a durable student account.
- The admin panel uses Supabase JS, anonymous auth for the admin-door flow, and the `nexora-admin-login` Edge Function.

## Verified Supabase facts
- Project ref: `rnsqlxytnduplhyknopm` (project status ACTIVE_HEALTHY).
- Existing public tables include profiles, courses, lessons, lesson_videos, enrollments, lesson_progress, quiz_questions, quiz_answers, quiz_attempts, certificates, notifications, admin tables, and payment-related tables.
- RLS is enabled on the inspected public tables.
- The database has 16 course rows: 14 canonical rows matching all current front-end IDs, plus two inactive legacy rows (`design` and `python`). All 14 canonical courses are active and have `price_egp = 0`; the two legacy rows were left unchanged.
- The six formerly staged courses now contain 182 lessons and 90 bilingual quiz questions with answer keys. They are ICDL 54, IT 52, Japanese 17, AI 20, Software Testing 19, and Digital Product Management 20.
- The `lesson_videos` table now has `is_playlist` and `source_url` columns to distinguish 62 playlist references from single-video references; 174 lesson-resource rows were synchronized (112 single videos, 62 playlists). RLS remains enabled.
- Existing lesson_progress, enrollments, and certificates tables reference Supabase Auth user IDs. Current counts: lesson_progress 0, enrollments 0, quiz_attempts 11, certificates 0, profiles 9, and payments 0. No student or quiz-attempt rows were modified.
- Existing admin Edge Functions: nexora-admin-login, nexora-grade-quiz, nexora-ai-admin.

## Security review findings
- The current student-facing front end does not establish a durable Supabase student identity. The front-end quiz catalog now contains 15 questions for each of the 14 current courses; five bilingual questions were added to AI.
- The admin panel creates/uses an anonymous Supabase session for its admin verification flow. Do not reuse this mechanism as the student account model without a deliberate identity upgrade/recovery design.
- Supabase advisors reported warnings involving SECURITY DEFINER functions callable by authenticated users, duplicate indexes, multiple permissive policies, and auth-function evaluation performance. These need function-by-function and policy-by-policy review; do not blanket-revoke or rewrite them because some RPCs may be intentionally called by the app.
- The admin-login Edge Function uses a server-side secret and service-role key from environment variables; these are not present in the browser source. Keep them server-side.

## Safe next steps
1. Build a canonical mapping table from all 14 front-end course IDs to existing database course IDs (or approved new rows), preserving course progress and legacy content.
2. Decide student identity model and account recovery UX before enabling Supabase student sign-in.
3. Design migration of browser-local progress/certificates with explicit student confirmation and conflict resolution.
4. Review exact SQL definitions of RLS policies and SECURITY DEFINER functions before any security changes.
5. Add tests for account lifecycle, cross-device progress sync, quiz grading, certificate issuance/verification, and mobile rendering.

## Branch changes to date

- Created a point-in-time backup at `backups/2026-12-09/index.html`.
- Corrected the README to describe the 14-course front-end catalog.
- Added the canonical course mapping and the Auth/RLS/certificate review documents.
- Updated `index.html` in this branch so the admin dashboard maps front-end courses to database records by exact `slug` first, retaining the previous title-based fallback. This addresses naming differences such as front-end `art` / “Digital Art” versus database slug `art` / “Graphic Design”.
- Fixed the admin lesson inventory to call the runtime lesson resolver before counting, and to refresh the `window.NEXORA_LESSONS` reference after ICDL expands from seven placeholders to 54 lessons. This prevents the admin dashboard from showing stale ICDL lesson totals.
- Synchronized all six missing course content sets into their canonical Supabase course UUIDs and activated them only after count and answer-key checks passed.
- Added five bilingual AI questions to the learner-facing course data so the AI quiz now matches the 15-question format.
- Re-fetched the updated source and verified slug-first mapping, title fallback, ICDL global refresh, runtime lesson counting, and 15 AI questions are present. A full browser/mobile regression test has not yet been run.
- Updated `price_egp` to zero for the eight existing canonical current-course rows.
- Inserted six missing canonical course rows (`icdl`, `it`, `japanese`, `ai`, `software-testing`, `product-management`) with price zero and `active = false` pending lesson/question synchronization. Unique slug constraint was verified before insertion.

## Change boundary

All GitHub code and documentation changes remain on `nexora-2-foundation`. The live GitHub Pages site and production `main` are unchanged. Supabase course rows, prices, learning content, and the two lesson-resource metadata columns were updated as listed above; student records, progress, quiz attempts, certificates, Auth settings, RLS policies, and Edge Functions were not changed.
