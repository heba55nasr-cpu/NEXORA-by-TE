# NEXORA 2.0 — Canonical Course Mapping (Draft, Read-only Audit)

Date: 2026-12-09
Branch: `nexora-2-foundation`
Production branch unchanged. Supabase canonical course rows/prices have been staged as described below.

## Decision rules

- The front-end `DATA.courses` list is the source of truth for the current 14-course learner experience.
- Keep all 14 front-end course IDs exactly as they are. Do not rename, delete, merge, or duplicate them during this reconciliation.
- Reuse an existing database course UUID only where the database `slug` exactly matches the front-end ID and the content clearly belongs to that course.
- Keep legacy database rows and their lessons/questions intact until their ownership and references have been reviewed.
- All 14 current courses must remain free. The canonical current-course rows now all have `price_egp = 0`.
- The initial mapping was read-only. A follow-up staging step has created the six missing canonical rows as inactive drafts and normalized the prices on the eight existing canonical rows. No legacy row, lesson, quiz question, student record, policy, or function was changed.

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
| `icdl` | ICDL | `0b2bb0da-05c7-4d63-8efb-66a2b60551ea` (`icdl`) | Inactive draft; 0 lessons; 0 questions; price 0 | Populate lesson/question content, verify, then activate |
| `it` | Information Technology (IT) | `1766555d-8ad4-4763-b2e0-531060150cec` (`it`) | Inactive draft; 0 lessons; 0 questions; price 0 | Populate lesson/question content, verify, then activate |
| `japanese` | Japanese | `2fcacc57-78a5-4a0c-b4e4-ef195103bf3b` (`japanese`) | Inactive draft; 0 lessons; 0 questions; price 0 | Populate lesson/question content, verify, then activate |
| `ai` | Artificial Intelligence (AI) | `293f1838-518f-43de-8be5-bb5dd4aef0eb` (`ai`) | Inactive draft; 0 lessons; 0 questions; price 0 | Populate lesson/question content, verify, then activate |
| `software-testing` | Software Testing & Quality Assurance | `72a807d5-4d3d-4766-a65b-872c890c4e21` (`software-testing`) | Inactive draft; 0 lessons; 0 questions; price 0 | Populate lesson/question content, verify, then activate |
| `product-management` | Digital Product Management | `1b1060d3-f48e-4759-8f08-0ebcb692fde9` (`product-management`) | Inactive draft; 0 lessons; 0 questions; price 0 | Populate lesson/question content, verify, then activate |

## Database staging completed (2026-12-09)

- Updated the eight existing canonical current-course rows so `price_egp = 0`. All eight were already active.
- Created six missing canonical course rows with unique slugs and `price_egp = 0`: `icdl`, `it`, `japanese`, `ai`, `software-testing`, and `product-management`.
- The six new rows are intentionally `active = false` until their lesson and quiz content is copied, checked, and verified. Each currently has 0 database lessons and 0 database quiz questions.
- The current 14-course catalog now has a one-to-one database row for every front-end course ID. All 14 current canonical rows are priced at zero.
- The two inactive legacy rows (`design` and `python`) were not changed. No course rows were deleted or merged.
- At the time of the change, `payments` and `enrollments` each contained 0 rows. Existing quiz attempts and profiles were not modified.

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

The eight existing exact slug matches account for 171 lessons in both the front end and database. The two inactive legacy database rows (`design` and `python`) account for the remaining 40 database lessons. The six new canonical rows have been created but remain empty/inactive until their 182 runtime lessons and associated quiz content are synchronized.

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

The database currently has 20 questions for each of the eight previously mapped courses. Its existing quiz RPCs require different rules, and one requires exactly 20 questions. Do not overwrite the existing question banks or import the new sets until the canonical exam contract is selected. The historical `graphic-design` question group should be inspected before deciding whether it is a useful source for the current `art` course.

## Legacy rows — preserve, do not auto-merge

- `design` — UUID `72f54aca-6cfd-4640-80c5-31d0bc289f1a`; inactive; 20 lessons and 20 questions; title Graphic Design; legacy price field 150 EGP. It is not the current `art` slug. Keep it untouched pending lesson/video/question comparison.
- `python` — UUID `326bef2a-d049-43e7-b883-c45e4bdbb320`; inactive; 20 lessons and 20 questions; legacy price field 150 EGP. It is not one of the current 14 front-end course IDs. Do not silently add it as a fifteenth course or attach its content to Programming without review.

## Snapshot and implications

- Front-end catalog: 14 courses.
- Database catalog after staging: 16 rows total — 14 canonical current-course slugs plus 2 inactive legacy rows. Eight current courses are active; six new current-course rows are staged inactive; the two legacy rows remain inactive.
- Exact slug matches: all 14 current front-end courses now have a database row.
- Current front-end IDs without a database match: 0.
- Database lesson totals across the original 10 populated course rows: 211.
- Database quiz-question totals across the original 10 populated course rows: 200.
- All 14 canonical current-course rows now have `price_egp = 0`. The two inactive legacy rows (`design` and `python`) retain their old non-zero values but are not part of the current 14-course catalog.
- Existing quiz attempts and any other historical references must remain attached to their current UUIDs. No UUID regeneration or destructive merge is permitted.

## Safe next implementation sequence

1. Synchronize the lesson/video and quiz-question content for the six staged courses to their new canonical UUIDs without creating duplicates.
2. Verify expected lesson/question counts and quiz-answer integrity for each staged course, then activate them.
3. Review and retire or disable obsolete payment UI/Edge Functions in a controlled change; all 14 canonical current-course rows are already priced at zero.
4. Only after catalog content is stable, design student sign-in/recovery and RLS policies.
5. Implement local-progress import as an explicit, per-student opt-in with conflict handling. Never infer student identity from a display name.

## Verification performed

Read-only inspection of `public.courses`, `public.lessons`, and `public.quiz_questions`, including per-course lesson/question counts. The course table uses `active` (not `is_active`) and `slug` fields. No database mutation was performed.
