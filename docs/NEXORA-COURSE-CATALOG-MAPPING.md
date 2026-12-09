# NEXORA 2.0 — Canonical Course Mapping and Content Sync

Date: 2026-12-09
Branch: `nexora-2-foundation`
Production branch unchanged. Supabase canonical course catalog and course content have been synchronized as described below.

## Decision rules

- The front-end `DATA.courses` list is the source of truth for the current 14-course learner experience.
- Keep all 14 front-end course IDs exactly as they are. Do not rename, delete, merge, or duplicate them during this reconciliation.
- Reuse an existing database course UUID only where the database `slug` exactly matches the front-end ID and the content clearly belongs to that course.
- Keep legacy database rows and their lessons/questions intact until their ownership and references have been reviewed.
- All 14 current courses must remain free. The canonical current-course rows now all have `price_egp = 0`.
- The initial mapping was read-only. Follow-up implementation normalized canonical prices, created the six missing canonical rows, synchronized their lessons/resources/questions, and activated them after integrity checks. Legacy course rows, historical student records, and existing quiz attempts were preserved.

## Canonical mapping

| Front-end ID | Front-end course | Database mapping | Current database state | Action |
|---|---|---|---|---|
| `programming` | Programming | `c19de9d6-07b4-47a5-8804-6c5a6daabd97` (`programming`) | Active; 31 lessons; 20 questions; price 0 | Reuse UUID |
| `art` | Digital Art | `f297d840-20bc-4ef0-883d-25cccc01c32c` (`art`) | Active; 20 lessons; 20 questions; price 0 | Reuse UUID; keep separate legacy `design` row untouched |
| `editing` | Video Editing | `499a6725-c905-41cc-8d96-3cb4819b951e` (`editing`) | Active; 20 lessons; 20 questions; price 0 | Reuse UUID |
| `voice` | Voice Over | `f774ff31-3167-40f6-89de-d7d9a9b879cd` (`voice`) | Active; 20 lessons; 20 questions; price 0 | Reuse UUID |
| `english` | English | `74a805d5-4de3-4a7b-84af-7c09c6cfaf68` (`english`) | Active; 20 lessons; 20 questions; price 0 | Reuse UUID |
| `chinese` | Mandarin Chinese | `59870d44-479a-46f2-9f4d-6fd0d4efba75` (`chinese`) | Active; 20 lessons; 20 questions; price 0 | Reuse UUID |
| `korean` | Korean | `c8c3286e-7d83-4101-8baa-7a07b5662b48` (`korean`) | Active; 20 lessons; 20 questions; price 0 | Reuse UUID |
| `cyber` | Cyber Security | `110faa17-a030-4aee-baeb-74aa0c08d692` (`cyber`) | Active; 20 lessons; 20 questions; price 0 | Reuse UUID |
| `icdl` | ICDL | `0b2bb0da-05c7-4d63-8efb-66a2b60551ea` (`icdl`) | Active; 54 lessons; 15 questions; price 0 | Synced runtime ICDL lessons and quiz bank |
| `it` | Information Technology (IT) | `1766555d-8ad4-4763-b2e0-531060150cec` (`it`) | Active; 52 lessons; 15 questions; price 0 | Synced lessons, video resources and quiz bank |
| `japanese` | Japanese | `2fcacc57-78a5-4a0c-b4e4-ef195103bf3b` (`japanese`) | Active; 17 lessons; 15 questions; price 0 | Synced playlist references and quiz bank |
| `ai` | Artificial Intelligence (AI) | `293f1838-518f-43de-8be5-bb5dd4aef0eb` (`ai`) | Active; 20 lessons; 15 questions; price 0 | Synced lessons and added five bilingual quiz questions |
| `software-testing` | Software Testing & Quality Assurance | `72a807d5-4d3d-4766-a65b-872c890c4e21` (`software-testing`) | Active; 19 lessons; 15 questions; price 0 | Synced lesson resources and quiz bank |
| `product-management` | Digital Product Management | `1b1060d3-f48e-4759-8f08-0ebcb692fde9` (`product-management`) | Active; 20 lessons; 15 questions; price 0 | Synced lesson resources and quiz bank |

## Database content synchronization completed (2026-12-09)

- All 14 canonical course rows now have `price_egp = 0` and `active = true`. The two inactive legacy rows (`design` and `python`) were not changed.
- The six newly created canonical rows were populated from the current front-end course content: 182 lessons and 90 bilingual quiz questions with answer keys.
- Per-course lesson counts: ICDL 54, IT 52, Japanese 17, AI 20, Software Testing 19, Digital Product Management 20.
- AI now has 15 questions in both the learner-facing source and the database; five bilingual questions were added.
- Added `lesson_videos.is_playlist boolean not null default false` and `lesson_videos.source_url text` so playlist IDs are not mistaken for single video IDs and external learning sources can be represented. RLS remains enabled on `lesson_videos`.
- Synchronized 174 resource records across the six new courses: 112 single-video references and 62 playlist references. There are 39 external source URLs represented.
- Integrity check passed: all six courses have the expected lesson counts, exactly 15 questions, one answer key per question, four options per question, bilingual prompts, and all imported lessons marked ready.
- The six courses were activated only after these checks. A final catalog query confirmed 14/14 canonical courses active and 14/14 free.
- No legacy course rows, existing question banks, student profiles, progress rows, historical quiz attempts, certificates, payment rows, RLS policies, or Edge Functions were modified.

## Front-end lesson inventory (source file inspection)

The current `DATA.lessons` array contains 306 entries. The ICDL course has a runtime expansion: its seven placeholder entries are replaced when opened by a generated 54-lesson sequence (`ICDL_TITLES`). Therefore the live course experience contains 353 lesson entries after ICDL expansion, not merely the raw 306 entries.

| Front-end ID | Front-end lessons |
|---|---:|
| `programming` | 31 |
| `art` | 20 |
| `editing` | 20 |
| `voice` | 20 |
| `english` | 20 |
| `chinese` | 20 |
| `korean` | 20 |
| `cyber` | 20 |
| `icdl` | 54 at runtime (7 placeholders replaced) |
| `it` | 52 |
| `japanese` | 17 |
| `ai` | 20 |
| `software-testing` | 19 |
| `product-management` | 20 |

The eight existing canonical courses retain their original 171 lesson rows and 20-question banks. The six newly synchronized courses add 182 lessons and 90 quiz questions. The two inactive legacy database rows (`design` and `python`) retain their 40 historical lessons and 40 questions.

## Front-end quiz inventory

The source file contains 220 quiz questions across 15 IDs. The current 14-course catalog uses 205 of them: 15 questions per course except AI, which currently has 10. A further 15-question group uses the old `graphic-design` ID and is not one of the current 14 course IDs.

| Front-end ID | Current questions |
|---|---:|
| `programming` | 15 |
| `art` | 15 |
| `editing` | 15 |
| `voice` | 15 |
| `english` | 15 |
| `chinese` | 15 |
| `korean` | 15 |
| `cyber` | 15 |
| `icdl` | 15 |
| `it` | 15 |
| `japanese` | 15 |
| `ai` | 10 |
| `software-testing` | 15 |
| `product-management` | 15 |

The database now has 20 questions for each of the eight original canonical courses and 15 questions for each of the six newly synchronized courses. The learner-facing front end now has 15 questions for each of the 14 current courses (five new bilingual AI questions were added); the separate legacy `graphic-design` group remains untouched. The database RPCs still have inconsistent exam contracts and must be consolidated before the front end is connected to them.

## Legacy rows — preserve, do not auto-merge

- `design` — UUID `72f54aca-6cfd-4640-80c5-31d0bc289f1a`; inactive; 20 lessons and 20 questions; title Graphic Design; legacy price field 150 EGP. It is not the current `art` slug. Keep it untouched pending lesson/video/question comparison.
- `python` — UUID `326bef2a-d049-43e7-b883-c45e4bdbb320`; inactive; 20 lessons and 20 questions; legacy price field 150 EGP. It is not one of the current 14 front-end course IDs. Do not silently add it as a fifteenth course or attach its content to Programming without review.

## Snapshot and implications

- Front-end catalog: 14 courses.
- Database catalog: 16 rows total — 14 canonical current-course slugs plus 2 inactive legacy rows. All 14 current courses are active and free; the two legacy rows remain inactive.
- Exact slug matches: all 14 current front-end courses now have a database row.
- Current front-end IDs without a database match: 0.
- Database lesson totals: 393 (353 across the 14 canonical courses, plus 40 in the two inactive legacy rows).
- Database quiz-question totals: 290 (250 across the 14 canonical courses, plus 40 in the two inactive legacy rows).
- All 14 canonical current-course rows now have `price_egp = 0`. The two inactive legacy rows (`design` and `python`) retain their old non-zero values but are not part of the current 14-course catalog.
- Existing quiz attempts and any other historical references must remain attached to their current UUIDs. No UUID regeneration or destructive merge is permitted.

## Safe next implementation sequence

1. Consolidate the conflicting database exam RPCs into one 15-question contract and align its passing threshold and certificate behavior with the learner-facing UI.
2. Implement durable student sign-in/recovery without matching users by display name; then synchronize progress and certificate history with explicit opt-in.
3. Review and retire or disable obsolete payment UI/Edge Functions in a controlled change; all 14 canonical course rows are active and priced at zero.
4. Connect the learner-facing course, lesson, quiz and certificate views to the canonical Supabase data after regression testing.
5. Build and test the Android app against the same backend.

## Verification performed

Verified `public.courses`, `public.lessons`, `public.lesson_videos`, `public.quiz_questions`, and `public.quiz_answers` after content synchronization. Confirmed 14/14 canonical courses active and free, all six imported course counts, answer-key integrity, and RLS still enabled on the inspected learning-content tables.
