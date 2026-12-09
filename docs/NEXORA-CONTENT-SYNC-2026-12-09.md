# NEXORA — Six-Course Content Synchronization

Date: 2026-12-09
Branch: `nexora-2-foundation`
Supabase project: `rnsqlxytnduplhyknopm`

## Result

All six canonical course rows that were created during the first catalog reconciliation have now been populated and activated after verification. All 14 current canonical courses are active and free (`price_egp = 0`). The two inactive legacy rows (`design` and `python`) were preserved.

| Course | Lessons | Questions | Status |
|---|---:|---:|---|
| ICDL | 54 | 15 | Active, free |
| Information Technology (IT) | 52 | 15 | Active, free |
| Japanese | 17 | 15 | Active, free |
| Artificial Intelligence (AI) | 20 | 15 | Active, free |
| Software Testing & Quality Assurance | 19 | 15 | Active, free |
| Digital Product Management | 20 | 15 | Active, free |
| **Total** | **182** | **90** | **All six active** |

## Video and learning resources

The `lesson_videos` table was extended with:
- `is_playlist boolean not null default false`
- `source_url text`

This distinguishes a YouTube playlist ID from a single video ID and gives lessons a structured place for external source links. RLS remained enabled on `lesson_videos`.

Synchronized 174 resource rows for the six courses:
- 112 single-video references.
- 62 playlist references.
- 39 external source URLs.

The Japanese course is playlist-based (17 playlist references). ICDL has three single-video references and 43 playlist references; the remaining ICDL lessons have lesson text and no video reference in the source data. The source data for IT, AI, Software Testing and Product Management was preserved in the lesson/video-resource records.

## Quiz integrity

- All six courses have exactly 15 questions.
- Every imported question has Arabic and English prompt text.
- Every question has four bilingual options and one stored correct-answer index.
- Every question has a corresponding `quiz_answers` row.
- Five new bilingual AI questions were added to the front-end source and the database, bringing AI from 10 to 15.

## Verification

Post-write checks confirmed:
- Expected lesson counts per course.
- 15 questions and 15 answer rows per course.
- No question with an option count other than four.
- No missing bilingual prompts or invalid correct-answer indexes.
- All 14 canonical course rows are active and have price zero.
- RLS remains enabled on `lessons`, `lesson_videos`, `quiz_questions`, and `quiz_answers`.

## Not changed

- The production GitHub Pages website and `main` branch.
- The two inactive legacy course rows and their content.
- Existing question banks for the original eight canonical courses.
- Student profiles, lesson progress, quiz attempts, certificates, enrollments or payments.
- RLS policies, Auth settings, Edge Functions and quiz/certificate RPCs.

## Remaining integration work

The front-end still uses browser-local student state and local quiz/certificate issuance. Database RPCs still disagree with the front-end exam contract: the front end now uses 15 questions and a 60% pass threshold, while existing RPCs use 20/all stored questions and 70% or 75%, and database certificate triggers still require lesson completion. These paths must be consolidated and tested before learner UI is switched to server-backed grading/certificates.

The front-end code change and all documentation changes remain on `nexora-2-foundation`; the public site has not been deployed.
