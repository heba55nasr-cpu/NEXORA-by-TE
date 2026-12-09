# NEXORA BY TE — Project Notes

## Current platform snapshot (9 December 2026)

- The current front-end catalog in `index.html` contains **14 courses**.
- Course catalog (as currently defined in the front end):
  1. Programming
  2. Digital Art
  3. Video Editing
  4. Voice Over
  5. English
  6. Mandarin Chinese
  7. Korean
  8. Cyber Security
  9. ICDL
  10. Information Technology (IT)
  11. Japanese
  12. Artificial Intelligence (AI)
  13. Software Testing & Quality Assurance
  14. Digital Product Management
- All courses are intended to remain free.
- Student sign-in currently asks for a three-part name and stores it in the browser's `localStorage`; it is **not yet a durable cross-device student account**.
- Lesson completion, quiz best scores, and certificate history are also stored locally in the browser.
- The admin dashboard already connects to the NEXORA Supabase project and reads/writes platform data through existing tables and Edge Functions.
- The database currently has a catalog that does not yet match the 14-course front-end catalog. Reconcile course IDs and records before enabling student sync or changing live course data.

## Foundation audit documents

- [Foundation audit](docs/NEXORA-2-FOUNDATION-AUDIT.md): current architecture and safety boundary.
- [14-course catalog mapping](docs/NEXORA-COURSE-CATALOG-MAPPING.md): existing database UUIDs, missing course rows, legacy records, and stale price fields.
- [Auth, RLS, and certificate review](docs/NEXORA-AUTH-RLS-CERTIFICATE-REVIEW.md): student identity, course access, quiz rules, certificate issuance, public verification, and policy findings.

These documents are read-only audit artifacts. They do not mean that production or the Supabase database has been modified.

## Development branch progress

- The admin dashboard course resolver now prefers an exact database `slug` match to the front-end course ID, then falls back to title matching. This fixes naming differences such as `art` / “Digital Art” without merging the legacy `design` row.
- The admin lesson inventory now refreshes after ICDL expands to its 54 runtime lessons, so the admin totals do not remain stuck on the seven placeholders.
- The eight existing canonical course rows now have `price_egp = 0`; six missing canonical rows were created with `price_egp = 0` and `active = false` until their lessons and quiz questions are synchronized. All 14 current course IDs now have a database row.
- The two inactive legacy rows (`design` and `python`) were preserved. No lesson, quiz question, student, quiz-attempt, policy, or Edge Function data was changed.
- Source verification confirms the slug-first logic is present. GitHub changes remain on `nexora-2-foundation`; the public site is not deployed with these changes.
- Full browser/mobile regression testing, lesson/question synchronization, student Auth, and progress synchronization are still pending.

## Running locally

The site is a static front end. Serve the project directory over HTTP (do not open `index.html` directly):

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Data and current behavior

- Course/lesson/question content is defined in `index.html`.
- Student name: `nx_student_name` in `localStorage`.
- Lesson completion: `nx_done`.
- Custom lesson video overrides: `nx_custom`.
- Quiz scores: `nx_quiz`.
- Certificate data/history: `nx_certs`, `nx_pass`, and `nx_cert_history`.
- These browser-local values do not automatically follow a student to another device/browser.
- Admin data uses Supabase tables including `profiles`, `courses`, `lessons`, `lesson_progress`, `quiz_attempts`, `certificates`, and `enrollments`.

## Foundation work — safety rules

1. Keep the current production site unchanged while foundation work is in progress.
2. Work on the `nexora-2-foundation` branch first.
3. A point-in-time copy of the current `index.html` is stored at `backups/2026-12-09/index.html`.
4. Do not bulk-import browser-local student data into Supabase without a user identity and an explicit, tested migration flow.
5. Do not enable a new student-authentication flow until the account recovery/sign-in experience and RLS policies have been reviewed.
6. Preserve all 14 front-end courses and map them to canonical database course IDs; do not create duplicate course rows.
7. Certificates must be verifiable server-side before being represented as centrally issued certificates.

## Next engineering milestones

- Reconcile the 14 front-end courses with the existing Supabase course catalog.
- Audit and document RLS policies, admin authorization, and Edge Functions.
- Design durable student identity and account recovery.
- Implement migration/sync for lesson progress, quiz attempts, and certificates with conflict handling.
- Verify the experience on mobile web, then build the Android app against the same backend.
