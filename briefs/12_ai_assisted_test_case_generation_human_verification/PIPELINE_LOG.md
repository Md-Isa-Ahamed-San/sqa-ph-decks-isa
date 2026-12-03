# Pipeline Log — M02 V06: AI-Assisted Test Case Generation & Human Verification

## Auto-Filled Metadata
- **Video Number:** M02 V06 (Week 1)
- **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Topic Title:** AI-Assisted Test Case Generation & Human Verification
- **Curriculum Bullets:**
  1. Role of generative AI in modern SQA workflows
  2. Prompt engineering for QA: feeding user stories and acceptance criteria
  3. Spotting AI hallucinations, edge cases and blind spots
  4. Human-in-the-loop verification steps
  5. **Walkthrough:** Generate a test suite with AI and refine it to a production-ready standard
- **Previous Video:** M02 V05 — Decision Table & State Transition Testing
- **Next Video:** M03 V01 — Manual Testing Basics: How to Execute a Test Case *(boundary reference only — no teaser in script or slides per AGENTS rule 12)*
- **Deck Number (`NN`):** `12` (12th curriculum video: M01 V01–V06 = 01–06, M02 V01–V06 = 07–12; deck `11` reserved for M02 V05)
- **Slug:** `12_ai_assisted_test_case_generation_human_verification`
  - Briefs folder: `briefs/12_ai_assisted_test_case_generation_human_verification/`
  - Images folder: `public/slides/12_ai_assisted_test_case_generation_human_verification/`
  - Deck folder: `src/decks/12_ai_assisted_test_case_generation_human_verification/`
  - Component folder: `src/components/slides/deck12_ai_test_cases/`
- **Target Length:** 9–11 minutes (~10 slides, ~900–1000 spoken words; inferred from neighbouring Module 02 decks `07` = 10 slides / 883w, `08` = 10 slides / 889w, `09` = 11 slides / 969w, `10` = 10 slides / 980w)
- **Running Example:** Course demo web app — **Login Flow** (`rahim@test.com` / `Pass@123`, lock account after **5 failed attempts** for 15 minutes)
- **Instructor Level:** Developer, new to this topic.
- **Run Mode:** `auto` (default — template placeholder left unedited; runs Stages 1–4 without stopping, then STOPS before Stage 5 slide code).
- **Images:** `yes` (template placeholder left unedited; generate via `image-generator` subagent and verify pixel dimensions + visual rules).
- **Practical Break(s):** `none` (decided by agent per AGENTS rule 11 Slide-First Demos — structured prompt anatomy, raw AI output with hallucination/blind-spot markers, and the refined test suite table are clearer inside slides than switching live to an external chat UI; no `STUDY_4_PRACTICAL_DEMO.md`, no Switch Cue Slide).
- **Anything Special:** `if needs then MUST USE.` — No circular lifecycle loop in M02 V06 (0 wheel slides); uses purpose-built coded forms (Role-Context-Criteria-Format prompt anatomy, Hallucination/Blind-Spot diagnostic split, Human-in-the-Loop 4-step review lane, and AI-vs-Refined Walkthrough table) balanced per `visual_form_check.md` §4.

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
| Setup | Assigned deck `12`, slug `12_ai_assisted_test_case_generation_human_verification`, component folder `deck12_ai_test_cases` | M02 V06 is the 12th curriculum video (deck `11` reserved for M02 V05); slug mirrors topic title per AGENTS rule 14. |
| Setup | Anchored running example on Demo App **Login (`rahim@test.com` / `Pass@123`, 5 failed attempts)** | Directly matches the default running example and fits AI test case generation from a Login User Story + Acceptance Criteria. |
| Setup | Set Run Mode = `auto`, Images = `yes`, Practical Break = `none` | User left template placeholders; defaulted to `auto` + `yes` images + slide-first walkthrough per AGENTS rule 11 (no `STUDY_4_PRACTICAL_DEMO.md`, no Switch Cue Slide). |
| Stage 1 | Selected Story Option A (**Tariq এবং তার Super-Fast Intern**) | Everyday workplace analogy covering AI speed (drafting), hallucinations (inventing features/rules), blind spots (missing BVA), and Human-in-the-Loop sign-off with one named character (**Tariq**). |
| Stage 1 | Verified ISTQB CT-GenAI principles via web search (`istqb.org`, `astqb.org`, `surikoo.ai`, `isqi.org`) | Grounded non-oracle AI draft stance, hallucination types, Risk-Proportional Evaluation, and Shadow AI privacy risk in verified sources. |
| Stage 1 | Scanned `STUDY_1`–`STUDY_3` against `voice-guide.md` §2 and replaced 6 bookish Bangla hits in `STUDY_1` | Guarantees 100% everyday conversational Bangla (`0` hits on re-scan). |
| Stage 2 | Planned 10 slides (968 spoken words, ~9–10 min); separated general AC/privacy rules (`s04`) and hallucination/blind-spot taxonomy (`s05`–`s06`) from Walkthrough (`s08`–`s09`) | Keeps every slide 85–108 words, hits 37.5% (3/8) special-form balance (`s03` ProcessLane, `s07` ProcessLane, `s09` Traceable Sheet; 0 consecutive special forms). |
| Stage 2 | Ran LOCK CHECK + static scan on `LOCKED_SCRIPT.md` (`0` bookish Bangla, `0` forbidden/interaction/teaser hits, `100%` click-to-step match `[0,2,4,3,3,4,4,3,3,0]`) | Locked clean script in `LOCKED_SCRIPT.md`. |
| Stage 3 | Selected 3 AI images (`s01`, `s02`, `s05`) and 7 coded slides; 0 wheel slides | Follows Step 4 decision rule strictly (story/contrast/scanner process → image; R-C-C-F lane, AC+privacy split, blind-spot matrix, HITL lane, walkthrough prompt/sheet, recap → coded). |
| Stage 4 | Generated and verified `d12_s01_1.png` (`1376×768`, 16:9); `d12_s02_1.png` and `d12_s05_1.png` hit `ResourceExhausted (HTTP 429)` (quota resets in ~4h 58m); did not fake or retry | Logged honestly per Stage 4 Rule 1; user can generate the remaining 2 images in Banana Pro from `IMAGE_PROMPTS.md` (using `anchor.png` + `d12_s01_1.png` as references) before running Stage 5. |

---

## Stage 4 Image Verification Log

| Filename | Slide | Pixel Size & Aspect | Status | Notes |
|---|---|---|---|---|
| `d12_s01_1.png` | s01 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass (Wired)** | Moved & renamed from `Neon AI Verification Workflow.png`. Zero text/letters/numbers; `#0E0920` dark field; cyan spark-cube + 3 stacked cards → dotted purple arrow → purple magnifying lens highlighting red `!` dot inside login form card; clean top/bottom empty bands. |
| `d12_s02_1.png` | s02 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass (Wired)** | Moved & renamed from `Neon AI Drafts and Quality Shield.png`. Zero text/letters/numbers; vertical glowing divider separating fast cyan funnel + 3 draft cards from purple balance scale over verification shield with cyan checkmark. |
| `d12_s05_1.png` | s05 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass (Wired)** | Moved & renamed from `Neon Cybersecurity Alert Dashboard.png`. Zero text/letters/numbers; 3 horizontal dark test-case cards scanned by glowing cyan laser beam exposing 3 red warning triangles (broken link, mismatched bars, crossed circle). |

---

## Stage 5 Build & Self-Review Log
- **Built Components:** `src/components/slides/deck12_ai_test_cases/{shared.tsx, Slide01.tsx..Slide10.tsx, index.ts}` with all 3 verified images wired (`d12_s01_1.png`, `d12_s02_1.png`, `d12_s05_1.png`).
- **Deck & Script:** `src/decks/12_ai_assisted_test_case_generation_human_verification/{meta.ts, deck.ts, script.ts}` registered in `src/decks/index.ts`.
- **Verification:** `pnpm typecheck` = pass (0 errors); `pnpm lint` = pass (0 errors); static grep audits = 0 hardcoded hex, 0 `console.log`, 0 deep relative imports, 0 forbidden/interaction/teaser phrases, `deck.ts` = 98 lines (<150), 100% `{click}`-to-`stepCount` match (`[0,2,4,3,3,4,4,3,3,0]`).
- **1920×1080 Render & Self-Review:** Tightened `Slide01` left column (`440px` → `410px`) for clean gap beside image frame; lifted `Slide02` pins (`y=11` → `y=9`) to clear balance scale top; removed literal backticks on `Slide03`, `Slide04`, `Slide09`; lifted vertical fill on `Slide03`, `Slide04`, `Slide06`, `Slide07`, `Slide09` from `75%–79%` to `83%–85%`. Final measured fill across all content slides (`s02`–`s10`) = **83%–97%** of free area (`y: 196–940`), vertical `gapDiff` `0–8px` (≤ ±30px), zero overflow below `y=940`, zero horizontal overflow, 0 console errors, Cyber Cyan theme switch verified.
- **Docs Synced:** Updated `docs/VIDEO_PROGRESS.md` and `docs/PROJECT_BLUEPRINT.md`. No git commit made.
