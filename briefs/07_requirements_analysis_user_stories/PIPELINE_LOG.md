# Pipeline Log — M02 V01: Requirements Analysis & User Stories

## Auto-Filled Metadata
- **Video Number:** M02 V01 (Week 1)
- **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Topic Title:** Requirements Analysis & User Stories
- **Curriculum Bullets:**
  1. Introduction to requirements analysis in SQA
  2. Reading requirement documents: finding unclear or missing details
  3. Analyzing user stories and acceptance criteria (Given-When-Then)
  4. **Walkthrough:** Read a sample user story and list 5 questions you would ask the team
- **Previous Video:** M01 V06 — Testing Types & Manual vs Automation
- **Next Video:** M02 V02 — Test Scenario Identification *(boundary reference only — no teaser in script or slides per AGENTS rule 12)*
- **Deck Number (`NN`):** `07` (next free number after `01`–`06` in `src/decks/`)
- **Slug:** `07_requirements_analysis_user_stories`
  - Briefs folder: `briefs/07_requirements_analysis_user_stories/`
  - Images folder: `public/slides/07_requirements_analysis_user_stories/`
  - Deck folder: `src/decks/07_requirements_analysis_user_stories/`
  - Component folder: `src/components/slides/deck07_requirements/`
- **Target Length:** 8–10 minutes (~10–11 slides, ~900–1100 spoken words; inferred from neighbouring deck `06_testing_types_manual_vs_automation` which has 11 slides / ~1050 words and Module 02's 6-video structure)
- **Running Example:** Course demo web app — **Login** (`rahim@test.com` / `Pass@123`, wrong password `Wrong@999`, 5 failed attempts → account lock). Fits every bullet cleanly including the walkthrough sample User Story.
- **Instructor Level:** Developer, new to this topic.
- **Run Mode:** `auto` (default — runs Stages 1–4, stops before Stage 5 slide code).
- **Images:** `yes` (generate via `image-generator` tool and verify pixel dimensions + visual rules).
- **Practical Break(s):** `none` (proposed — reading requirements, spotting vague words, writing Given-When-Then, and listing 5 team questions are all clearer and more mobile-readable directly inside slides per AGENTS rule 11; no live VS Code / browser switch needed).

---

## Conflict Rule Overrides Applied
- **Override 1 (AGENTS rule 12 vs `step_2` rule 6):** Dropped next-video teaser from the final slide and script; video ends with the recap only.
- **Override 2 (`DESIGN_AND_TECH_GUIDE.md` §10.1 vs `step_4` STYLE LINE):** Used the verbatim §10.1 STYLE + NEGATIVE block in every prompt instead of the older `step_4` STYLE LINE.
- **Override 3 (AGENTS Step 4 rule 4 vs `step_4` aspect ratio options):** Locked every image to `16:9` aspect ratio instead of `1:1` / `4:3`.
- **Override 4 (Pipeline rule 5 vs AGENTS rule 16 baked-in text):** Zero text, letters, or numbers inside any generated image; all labels are HTML overlays.
- **Override 5 (Pipeline rule 6 vs `DESIGN_AND_TECH_GUIDE.md` §10):** Generated the images directly using the session's `image-generator` tool while keeping all §10 anchor, style block, and template rules.
- **Override 6 (Pipeline rule 7 vs chat-based step prompts):** Wrote complete files directly without stopping for "ready" / "next" / "summary" chat loops.
- **Override 7 (AGENTS §3 vs older `step_5` safe area):** Recorded safe area as `x: 100–1820, y: 72–940`, fill ≥ 80%, for the Stage 3 build plan.

---

## Stage Decisions Log

| Stage | Decision | Reason |
|---|---|---|
| Setup | Assigned slug `07_requirements_analysis_user_stories` and deck `07` | Existing `src/decks/` uses `01`–`06`. Old `VIDEO_PROGRESS.md` combined draft note under `02` is obsolete since `02` is SDLC; M02 V01 gets its own clean numbered deck per AGENTS rule 14. |
| Setup | Set Practical Break = `none` (no `STUDY_4_PRACTICAL_DEMO.md`, no Switch Cue Slide) | AGENTS rule 11 (Slide-First Demos): reading a requirement doc, highlighting ambiguous words, building Given-When-Then, and listing 5 questions are all taught more cleanly inside slides than by switching to an external app. |
| Setup | Selected Demo App **Login** as single running example | Matches default and keeps continuity from M01 V06 (`rahim@test.com`, `Pass@123`, `Wrong@999`, 5 failed attempts → lock). |
| Stage 1 | Selected Option A (**Tanvir's Tailor-to-Login Story**) | Instantly relatable to beginners, zero unverified stats, carries one named character (`Tanvir`) from hook through walkthrough. |
| Stage 1 | Verified ISTQB Test Analysis/Test Basis, Connextra User Story, and Dan North BDD Given-When-Then via web search; excluded unverified stats (e.g. "56% of bugs") | Ensures 100% factual accuracy in `STUDY_1`–`STUDY_3` with zero unverified claims. |
| Stage 1 | Scanned `STUDY_1`–`STUDY_3` against `voice-guide.md` §2 and replaced 7 bookish Bangla hits in `STUDY_1` | Keeps all study files in easy everyday spoken Bangla. |
| Stage 2 | Planned 10 slides (883 verified spoken words, ~8 min); merged Idea 7 (stakeholder routing + notes) into Slide 09 walkthrough | Eliminates duplicate tables ("Repeats found" check), maintains 60–110 words per slide, and achieves 37.5% special-form balance (s05 Tree, s07 ProcessLane, s08 Annotated Ticket). |
| Stage 2 | Passed automated LOCK CHECK (0 bookish Bangla words, 0 forbidden/interaction phrases, exact click counts) | Script locked cleanly in `LOCKED_SCRIPT.md`. |
| Stage 3 | Selected 3 AI images (`s01`, `s02`, `s06`) and 7 coded slides; zero wheel slides | Strictly follows Step 4 decision rule (analogy/story/before-after → image; tables/lists/code/SVG forms/ticket mocks → coded). |

---

## Stage 4 Image Verification Log

| Filename | Slide | Pixel Size & Aspect | Status | Notes |
|---|---|---|---|---|
| `d07_s01_1.png` | s01 | `1376×768` (ratio `1.7917`, 16:9 within `0.78%`) | **Pass** *(native cap noted)* | Zero text/letters/numbers; `#0E0920` field; `#A78BFA` purple + `#22D3EE` cyan glow; exact Login card geometry matching `d06_s01_1.png`; wide empty top/bottom overlay zones; clearly depicts mismatched shirt → foggy Login card. Tool max 16:9 output is `1376×768` (same as `d06_s01_1.png`, below ideal `1600px` width). |
| `d07_s02_1.png` | s02 | `1376×768` (ratio `1.7917`, 16:9 within `0.78%`) | **Pass** *(native cap noted)* | Generated in same session using `anchor.png` + `d07_s01_1.png`. Zero text/letters/numbers; identical stroke weight & glow; clean center divider; left doc + magnifying glass catching spark vs right broken gears & tangled wires; wide empty top third for overlay labels. |
| `d07_s06_1.png` | s06 | — | **Failed (Quota 429)** | `generate_image` returned `RESOURCE_EXHAUSTED (code 429)` — capacity resets in ~3h58m. Do not fake or draw a placeholder; generate `d07_s06_1.png` in Banana Pro from `IMAGE_PROMPTS.md` (attaching `anchor.png` + `d07_s01_1.png`) and save to `public/slides/07_requirements_analysis_user_stories/d07_s06_1.png`, or ask me to generate it after quota reset. |

---

## Stage 5 Build & Self-Review Log
- **Built Components:** `src/components/slides/deck07_requirements/shared.tsx`, `Slide01.tsx`–`Slide10.tsx`, `index.ts`.
- **Deck & Script:** `src/decks/07_requirements_analysis_user_stories/{meta.ts,deck.ts,script.ts}` registered in `src/decks/index.ts`.
- **Missing Image Handling (Stage 5 Rule 1):** `d07_s06_1.png` is missing due to earlier 429 quota; `Slide06.tsx` renders a clean 1280px 16:9 dashed filename placeholder with all Step 1–2 overlay pins and 3 QA check pills positioned cleanly.
- **Verification:** `pnpm typecheck` = pass (0 errors); `pnpm lint` = pass (0 errors); static grep audits = 0 hardcoded hex, 0 `console.log`, 0 deep relative imports, 0 forbidden/interaction phrases, 100% `{click}`-to-`stepCount` match.
- **1920×1080 Render & Self-Review:** Polished Slides 04, 05, 07, 08, 09, and 10 after first render pass; final measured fill across all content slides = **82%–96%** of free area, vertical gap balance `0–2px`, zero overflow below `y=940`, zero horizontal overflow, zero console errors.
- **Docs Synced:** Updated `docs/VIDEO_PROGRESS.md` and `docs/PROJECT_BLUEPRINT.md`. No git commit made.
