# NEXORA 2.0 — Canonical Course Mapping (Draft, Read-only Audit)

Date: 2026-12-09
Branch: `nexora-2-foundation`
Production branch and Supabase data: unchanged.

## Decision rules

- The front-end `DATA.courses` list is the source of truth for the current 14-course learner experience.
- Keep all 14 front-end course IDs exactly as they are. Do not rename, delete, merge, or duplicate them during this reconciliation.
- Reuse an existing database course UUID only where the database `slug` exactly matches the front-end ID and the content clearly belongs to that course.
- Keep legacy database rows and their lessons/questions intact until their ownership and references have been reviewed.
- All courses must be free. Existing non-zero database `price_egp` values are stale relative to the current product requirement and must be corrected in a separately reviewed change before any payment or enrollment flow is re-enabled.
- This is a mapping document only. No database rows, prices, policies, or frontend course data were changed.

## Canonical mapping

| Front-end ID | Front-end course | Database mapping | Current database state | Action |
|---|---|---|---|---|
| `programming` | Programming | `c19de9d6-07b4-47a5-8804-6c5a6daabd97` (`programming`) | Active; 31 lessons; 20 questions; price field says 150 EGP | Reuse UUID; later normalize price to 0 after payment-flow review |
| `art` | Digital Art | `f297d840-20bc-4ef0-883d-25cccc01c32c` (`art`) | Active; 20 lessons; 20 questions; price field says 150 EGP | Reuse UUID; keep separate legacy `design` row untouched |
| `editing` | Video Editing | `499a6725-c905-41cc-8d96-3cb4819b951e` (`editing`) | Active; 20 lessons; 20 questions; price field says 150 EGP | Reuse UUID; later normalize price to 0 |
| `voice` | Voice Over | `f774ff31-3167-40f6-89de-d7d9a9b879cd` (`voice`) | Active; 20 lessons; 20 questions; price field says 150 EGP | Reuse UUID; later normalize price to 0 |
| `english` | English | `74a805d5-4de3-4a7b-84af-7c09c6cfaf68` (`english`) | Active; 20 lessons; 20 questions; price 0 | Reuse UUID |
| `chinese` | Mandarin Chinese | `59870d44-479a-46f2-9f4d-6fd0d4efba75` (`chinese`) | Active; 20 lessons; 20 questions; price 0 | Reuse UUID |
| `korean` | Korean | `c8c3286e-7d83-4101-8baa-7a07b5662b48` (`korean`) | Active; 20 lessons; 20 questions; price 0 | Reuse UUID |
| `cyber` | Cyber Security | `110faa17-a030-4aee-baeb-74aa0c08d692` (`cyber`) | Active; 20 lessons; 20 questions; price field says 200 EGP | Reuse UUID; later normalize price to 0 |
| `icdl` | ICDL | No exact matching database slug/row found | No canonical row | Needs content/legacy-row review before creating a row |
| `it` | Information Technology (IT) | No exact matching database slug/row found | No canonical row | Needs content/legacy-row review before creating a row |
| `japanese` | Japanese | No exact matching database slug/row found | No canonical row | Needs content/legacy-row review before creating a row |
| `ai` | Artificial Intelligence (AI) | No exact matching database slug/row found | No canonical row | Needs content/legacy-row review before creating a row |
| `software-testing` | Software Testing & Quality Assurance | No exact matching database slug/row found | No canonical row | Needs content/legacy-row review before creating a row |
| `product-management` | Digital Product Management | No exact matching database slug/row found | No canonical row | Needs content/legacy-row review before creating a row |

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

The eight exact slug matches account for 171 lessons in both the front end and database. The two inactive legacy database rows (`design` and `python`) account for the remaining 40 database lessons. This is strong evidence to preserve the existing eight mapped UUIDs and leave the legacy rows untouched. The six new-course rows still need to be added only after the course/lesson/question data is reviewed and the free-access migration is planned.

## Legacy rows — preserve, do not auto-merge

- `design` — UUID `72f54aca-6cfd-4640-80c5-31d0bc289f1a`; inactive; 20 lessons and 20 questions; title Graphic Design; legacy price field 150 EGP. It is not the current `art` slug. Keep it untouched pending lesson/video/question comparison.
- `python` — UUID `326bef2a-d049-43e7-b883-c45e4bdbb320`; inactive; 20 lessons and 20 questions; legacy price field 150 EGP. It is not one of the current 14 front-end course IDs. Do not silently add it as a fifteenth course or attach its content to Programming without review.

## Snapshot and implications

- Front-end catalog: 14 courses.
- Database catalog: 10 rows; 8 active and 2 inactive.
- Exact slug matches: 8 current front-end courses.
- Current front-end IDs without a database match: 6.
- Database lesson totals across the 10 rows: 211.
- Database quiz-question totals across the 10 rows: 200.
- The `courses.price_egp` field is non-zero on six rows, including five active course rows. This conflicts with the current all-free requirement; the learner-facing catalog must not be wired to a payment gate based on these stale values.
- Existing quiz attempts and any other historical references must remain attached to their current UUIDs. No UUID regeneration or destructive merge is permitted.

## Safe next implementation sequence

1. Compare lesson titles, video IDs, and quiz prompts in the six unmapped frontend courses against existing database records and legacy rows.
2. Approve the six new canonical rows only after confirming no equivalent content already exists.
3. Prepare a reviewed, reversible SQL migration that sets every canonical course price to zero and keeps enrollment free; separately inspect payment-related UI/Edge Functions before deciding whether to disable or retire payment paths.
4. Only after catalog IDs are stable, design student sign-in/recovery and RLS policies.
5. Implement local-progress import as an explicit, per-student opt-in with conflict handling. Never infer student identity from a display name.

## Verification performed

Read-only inspection of `public.courses`, `public.lessons`, and `public.quiz_questions`, including per-course lesson/question counts. The course table uses `active` (not `is_active`) and `slug` fields. No database mutation was performed.
