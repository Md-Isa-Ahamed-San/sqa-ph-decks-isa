# Pipeline Log — M02 V03: Writing Test Cases: Standard Template, Priority & Traceability

## Auto-Filled Metadata
- **Video Number:** M02 V03 (Week 1)
- **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Topic Title:** Writing Test Cases: Standard Template, Priority & Traceability
- **Curriculum Bullets:**
  1. Anatomy of a professional test case
  2. Essential attributes: ID, Title, Preconditions, Test Data, Steps, Expected Result
  3. Positive vs negative test cases with best practices
  4. Setting priority based on business impact and likelihood
  5. Test case maintenance and Traceability Matrix (RTM)
  6. **Walkthrough:** Write test cases for User Registration and Login in Google Sheets
- **Previous Video:** M02 V02 — Test Scenario Identification
- **Next Video:** M02 V04 — Equivalence Partitioning & Boundary Value Analysis *(boundary reference only — no teaser in script or slides per AGENTS rule 12)*
- **Deck Number (`NN`):** `09` (next free number after `01`–`08` in `src/decks/`)
- **Slug:** `09_writing_test_cases_template_priority_traceability`
  - Briefs folder: `briefs/09_writing_test_cases_template_priority_traceability/`
  - Images folder: `public/slides/09_writing_test_cases_template_priority_traceability/`
  - Deck folder: `src/decks/09_writing_test_cases_template_priority_traceability/`
  - Component folder: `src/components/slides/deck09_test_cases/`
- **Target Length:** 9–11 minutes (~11 slides, ~950–1050 spoken words; inferred from neighbouring Module 02 decks `07` = 10 slides / 883w and `08` = 10 slides / 889w, scaled by +1 slide because M02 V03 covers 5 core bullets plus a two-feature Registration & Login walkthrough)
- **Running Example:** Course demo web app — **User Login & User Registration**:
  - **Login (primary thread across all concepts):** registered user `rahim@test.com` / `Pass@123`, wrong password `Wrong@123`, 5 failed login attempts → account locked for 15 minutes.
  - **Registration (paired cleanly for Walkthrough & RTM):** new user `karim@test.com` / `Strong@123` (valid registration), duplicate email `rahim@test.com` (error: email already exists), weak password `1234` (below 8 chars → validation error).
- **Instructor Level:** Developer, new to this topic.
- **Run Mode:** `auto` (default — template placeholder left unedited; runs Stages 1–4 without stopping, then STOPS before Stage 5 slide code).
- **Images:** `yes` (template placeholder left unedited; generate via `image-generator` subagent and verify pixel dimensions + visual checks).
- **Practical Break(s):** `none` (decided by agent per AGENTS rule 11 Slide-First Demos — writing Test Cases in Google Sheets is far more legible for mobile viewers inside a clean Google-Sheets-style slide mockup than switching live to a tiny spreadsheet window; no `STUDY_4_PRACTICAL_DEMO.md`, no Switch Cue Slide).
- **Anything Special:** `if needs then MUST USE.` — No circular lifecycle loop exists in M02 V03 (0 wheel slides); purposefully uses special visual forms on ~1/3 of content slides (Anatomy Hub/Breakdown, Priority 2×2 Risk Grid / Matrix, RTM Connector Mapping A→B) while staying inside `visual_form_check.md` §4 balance rules.

---

## Conflict Rule Overrides Applied
- **Override 1 (AGENTS rule 12 vs `step_2` rule 6):** Dropped next-video teaser from the final slide and script; video ends with the recap only.
- **Override 2 (`DESIGN_AND_TECH_GUIDE.md` §10.1 vs `step_4` STYLE LINE):** Used the verbatim §10.1 STYLE + NEGATIVE block in every image prompt instead of the older `step_4` STYLE LINE.
- **Override 3 (AGENTS Step 4 rule 4 vs `step_4` aspect ratio options):** Locked every image to `16:9` aspect ratio instead of `1:1` / `4:3`.
- **Override 4 (Pipeline rule 5 vs AGENTS rule 16 baked-in text):** Zero text, letters, or numbers inside any generated image; all labels are HTML overlays.
- **Override 5 (Pipeline rule 6 vs `DESIGN_AND_TECH_GUIDE.md` §10):** Generated images directly via the session's `image-generator` subagent while keeping all §10 anchor, style block, and template rules.
- **Override 6 (Pipeline rule 7 vs chat-based step prompts):** Wrote complete files directly without stopping for "ready" / "next" / "summary" chat loops.
- **Override 7 (AGENTS §3 vs older `step_5` safe area):** Recorded safe area as `x: 100–1820, y: 72–940`, fill ≥ 80%, for the Stage 3 build plan.

---

## Stage Decisions Log

| Stage | Decision | Reason |
|---|---|---|
| Setup | Assigned deck `09`, slug `09_writing_test_cases_template_priority_traceability`, component folder `deck09_test_cases` | Next free number after `01`–`08` in `src/decks/`; slug mirrors topic title per AGENTS rule 14. |
| Setup | Used Course Demo App **Login (`rahim@test.com` / `Pass@123`, 5 failed attempts)** as primary thread + **Registration (`karim@test.com` / `Strong@123`)** for walkthrough & RTM | Matches both the prompt default Login example and the explicit M02 V03 curriculum walkthrough ("Write test cases for User Registration and Login in Google Sheets"). |
| Setup | Set Run Mode = `auto`, Images = `yes`, Practical Break = `none` | User left template placeholders; defaulted to `auto` + `yes` images + slide-first Google Sheets walkthrough per AGENTS rule 11 (no `STUDY_4_PRACTICAL_DEMO.md`, no Switch Cue Slide). |
| Stage 1 | Selected Story Option A (**Farhan's Biryani Recipe Card**) | Immediately relatable to 15–16+ beginners, maps cleanly to Preconditions, Test Data, Steps, and Expected Result, requires zero unverified external stats, and carries one named character (**Farhan**) through the whole deck. |
| Stage 1 | Verified ISTQB Glossary (Test Case, Precondition, Expected Result, Traceability Matrix) and IEEE 829 / ISO/IEC/IEEE 29119-3 test case attributes & risk-based prioritization via web search (`istqb.org`, `istqb-glossary.page`, `ieee.org`, `astqb.org`) | Guarantees zero invented standards or definitions across `STUDY_1`–`STUDY_3`. |
| Stage 1 | Scanned `STUDY_1`–`STUDY_3` against `voice-guide.md` §2 and replaced 4 bookish Bangla hits (`সমাধান`, `হুবহু`, `একাধিক`, `সাধারণত`) | Ensures 100% everyday conversational Bangla across all study files. |
| Stage 2 | Planned 11 slides (969 verified spoken words, ~9–10 min); kept `TC-LOG-03` detailed on `s03` (6 attributes) + compact row on `s10` (full sheet), and placed full visual RTM on `s08` + concise audit strip on `s10` | Eliminates duplicate tables ("Repeats found" check), keeps every slide 80–96 words, hits exact 33.3% (3/9) special-form balance (`s03` Annotated Blueprint, `s06` 2×2 Risk Matrix with Axes, `s08` Bidirectional RTM Connector Mapping; max 1 consecutive). |
| Stage 2 | Ran automated LOCK CHECK on `LOCKED_SCRIPT.md` — passed 100% on first pass (0 bookish Bangla, 0 formal ordinals, 0 forbidden/interaction phrases, 0 next-video teasers, exact click-to-step match on all 11 slides) | Locked clean script in `LOCKED_SCRIPT.md`. |
| Stage 3 | Selected 3 AI images (`s01`, `s02`, `s04`) and 8 coded slides; 0 wheel slides | Strictly follows Step 4 decision rule (story/analogy/before-after → image; coded forms, matrices, tables, rule cards → coded). |
| Stage 4 | Invoked `image-generator` subagent for `d09_s01_1.png`, hit `ResourceExhausted (HTTP 429): image generation quota exceeded (resets in ~2h30m)`; did not fake or draw placeholder images; stopped Stage 4 cleanly for user generation in Banana Pro (or retry after quota reset) | Follows Stage 4 Rule 1 strictly. |

---

## Stage 4 Image Verification Log

| Filename | Slide | Pixel Size & Aspect | Status | Notes |
|---|---|---|---|---|
| `d09_s01_1.png` | s01 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass (Wired)** | Moved & renamed from `Neon Recipe Verification Workflow.png`. Zero text/letters/numbers; `#0E0920` dark field; purple `#A78BFA` + cyan `#22D3EE` glow; cooking pot recipe card → arrow → Login card with shield; overlays sit cleanly in empty top zone. |
| `d09_s02_1.png` | s02 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass (Wired)** | Moved & renamed from `From Note to Neon Checklist.png`. Zero text/letters/numbers; matching palette & stroke weight; 1-line folded sticky note → arrow → 3-zone Test Case Blueprint (purple header, 3 cyan rows, checkmark footer); nudged top pins to `y=8` for extra clearance. |
| `d09_s04_1.png` | s04 | `1672×941` | **Converted to Coded (`s04`)** | `Neon Shield Validation Interface.png` repeated Slide 02's sticky-note scene (archived in `_unused/`). Per Stage 6 user choice, Slide 04 was converted to a crisp coded Login `ComparisonSplit` (zero PNG needed); Deck 09 now has 2/2 verified images (`s01`, `s02`). |

---

## Stage 5 Build & Self-Review Log
- **Built Components:** `src/components/slides/deck09_test_cases/{shared.tsx,Slide01.tsx..Slide11.tsx,index.ts}` (with clean filename placeholders on `s01`, `s02`, `s04` via `AVAILABLE_IMAGES` in `shared.tsx` until `d09_s01_1.png`, `d09_s02_1.png`, `d09_s04_1.png` are added).
- **Deck & Script:** `src/decks/09_writing_test_cases_template_priority_traceability/{meta.ts,deck.ts,script.ts}` registered in `src/decks/index.ts`.
- **Verification:** `pnpm typecheck` = pass (0 errors); `pnpm lint` = pass (0 errors); static grep audits = 0 hardcoded hex, 0 `console.log`, 0 deep relative imports, 0 forbidden/interaction phrases, `deck.ts` = 107 lines (<150), 100% `{click}`-to-`stepCount` match (`[0,2,3,2,4,4,3,3,3,4,0]`).
- **1920×1080 Render & Self-Review:** Polished Slides 08, 09, and 10 after first screenshot & metric audit (boosted Slide 08 RTM row `minHeight` from 118px → 136px to lift fill from 75% → 83%; boosted Slides 09–10 Google Sheets row padding and cell type to lift fill to 87% / 80%). Final measured fill across all content slides (`s02`–`s11`) = **80%–97%** of free area, vertical gap diff `0–8px`, zero overflow below `y=940`, zero horizontal overflow, zero console errors, verified Cyber Cyan theme switch (`data-theme="cyber-cyan"`).
- **Docs Synced:** Updated `docs/VIDEO_PROGRESS.md` and `docs/PROJECT_BLUEPRINT.md`. No git commit made.
