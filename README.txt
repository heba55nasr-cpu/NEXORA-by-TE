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
- The Supabase catalog now has 14 canonical current courses, all active and free, plus two preserved inactive legacy rows. Six missing courses have been populated with 182 lessons and 90 bilingual quiz questions.

## Foundation audit documents

- [Foundation audit](docs/NEXORA-2-FOUNDATION-AUDIT.md): current architecture and safety boundary.
- [14-course catalog mapping](docs/NEXORA-COURSE-CATALOG-MAPPING.md): canonical UUIDs, synchronized content counts, free access, and preserved legacy rows.
- [Six-course content synchronization](docs/NEXORA-CONTENT-SYNC-2026-12-09.md): imported lessons, playlist/video resources, bilingual quizzes, and verification results.
- [Auth, RLS, and certificate review](docs/NEXORA-AUTH-RLS-CERTIFICATE-REVIEW.md): student identity, course access, quiz rules, certificate issuance, public verification, and policy findings.

These documents describe the development work and the current backend state. Supabase course/content data has been updated; production website code remains unchanged.

## Development branch progress

- The admin dashboard course resolver now prefers an exact database `slug` match to the front-end course ID, then falls back to title matching. This fixes naming differences such as `art` / “Digital Art” without merging the legacy `design` row.
- The admin lesson inventory now refreshes after ICDL expands to its 54 runtime lessons, so the admin totals do not remain stuck on the seven placeholders.
- All 14 canonical current-course rows now have `price_egp = 0` and `active = true`; the two inactive legacy rows (`design` and `python`) were preserved.
- Synchronized 182 lessons, 90 bilingual questions and answer keys across the six formerly missing courses. Added playlist/source metadata and verified 174 resource records (112 videos and 62 playlists).
- Added five bilingual AI questions to the learner-facing source so all 14 current courses now have 15 questions.
- Source verification confirms the slug-first logic is present. GitHub changes remain on `nexora-2-foundation`; the public site is not deployed with these changes.
- The live GitHub Pages site and production `main` have not been changed. Full browser/mobile regression testing, student Auth, progress synchronization, and the server-side exam/certificate contract are still pending.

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

- Consolidate the database exam RPCs into one 15-question contract and align server-side certificate issuance/retakes with the learner-facing behavior.
- Implement durable student identity and account recovery without identifying students by display name.
- Synchronize lesson progress, quiz attempts, and certificate history across devices with explicit student consent.
- Connect the learner-facing UI to the canonical Supabase content after browser/mobile regression tests.
- Build the Android app against the same backend.
