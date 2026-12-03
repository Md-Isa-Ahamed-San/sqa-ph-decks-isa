# Pipeline Log — M02 V02: Test Scenario Identification

## Auto-Filled Metadata
- **Video Number:** M02 V02 (Week 1)
- **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Topic Title:** Test Scenario Identification
- **Curriculum Bullets:**
  1. Test Scenario vs Test Case: key differences
  2. Deriving test scenarios from requirement documents
  3. Organizing scenarios into a matrix
  4. **Walkthrough:** Build a Test Scenario Matrix for an E-Commerce Checkout
- **Previous Video:** M02 V01 — Requirements Analysis & User Stories
- **Next Video:** M02 V03 — Writing Test Cases: Standard Template, Priority & Traceability *(boundary reference only — no teaser in script or slides per AGENTS rule 12)*
- **Deck Number (`NN`):** `08` (next free number after `01`–`07` in `src/decks/`)
- **Slug:** `08_test_scenario_identification`
  - Briefs folder: `briefs/08_test_scenario_identification/`
  - Images folder: `public/slides/08_test_scenario_identification/`
  - Deck folder: `src/decks/08_test_scenario_identification/`
  - Component folder: `src/components/slides/deck08_scenarios/`
- **Target Length:** 8–10 minutes (~10 slides, ~900–1000 spoken words; inferred from neighbouring deck `07_requirements_analysis_user_stories` which has 10 slides / 883 words and Module 02's 6-video structure)
- **Running Example:** Course demo web app — **E-Commerce Checkout** (logged-in customer `rahim@test.com`, Wireless Mouse `৳1,200`, coupon `SAVE10` → 10% off = `৳1,080` / expired coupon `EXPIRED50`, Dhaka shipping address & phone `01711-000000`, COD & Card payment, Order `#ORD-1042`). Chosen over Login because the curriculum walkthrough explicitly requires building a **Test Scenario Matrix for an E-Commerce Checkout**, and using Checkout across all slides maintains one single running example.
- **Instructor Level:** Developer, new to this topic.
- **Run Mode:** `auto` (default — template placeholder left unedited; runs Stages 1–4 without stopping, then STOPS before Stage 5 slide code).
- **Images:** `yes` (template placeholder left unedited; generate via `image-generator` subagent and verify pixel dimensions + visual rules).
- **Practical Break(s):** `none` (decided by agent per AGENTS rule 11 Slide-First Demos — comparing Scenario vs Test Case, deriving scenarios from Checkout requirements, and building a clean Test Scenario Matrix are clearer and more mobile-readable directly inside slides than switching to an external spreadsheet or browser; no `STUDY_4_PRACTICAL_DEMO.md`, no Switch Cue Slide).
- **Anything Special:** `if needs then MUST USE.` — No circular lifecycle loop exists in M02 V02 (0 wheel slides); purposefully uses special visual forms on ~1/3 of content slides (`Tree` 1-to-Many branching, `ProcessLane` 4-step derivation, `Mapping Matrix` requirement-to-scenario table).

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
| Setup | Assigned slug `08_test_scenario_identification` and deck `08` | Existing `src/decks/` uses `01`–`07`. Old `VIDEO_PROGRESS.md` combined draft note under `02` is obsolete since `02` is SDLC; M02 V02 gets its own clean numbered deck per AGENTS rule 14. |
| Setup | Selected Course Demo App **E-Commerce Checkout** as the single running example | Curriculum Walkthrough explicitly asks to "Build a Test Scenario Matrix for an E-Commerce Checkout"; using Checkout from Slide 1 through Walkthrough keeps one unified running example while carrying over `rahim@test.com` from M02 V01. |
| Setup | Set Run Mode = `auto`, Images = `yes`, Practical Break = `none` | User left template placeholders for Run Mode / Images / Practical Break; defaulted to `auto` + `yes` images and slide-first walkthrough per AGENTS rule 11 (no Switch Cue Slide, no `STUDY_4_PRACTICAL_DEMO.md`). |
| Stage 1 | Selected Option A (**Nadia's Cox's Bazar Trip Checklist → Checkout Scenarios**) | Instantly relatable map-vs-GPS metaphor for 15–16+ beginners, zero unverified stats, carries one named character (**Nadia**) cleanly from hook through the Checkout matrix walkthrough. |
| Stage 1 | Verified ISTQB CTFL v4.0 definitions of Test Condition, Test Scenario, and Test Case via web search (`istqb.org`, `istqb-glossary.page`, `tricentis.com`, `geeksforgeeks.org`) | Ensures zero invented terminology or stats across `STUDY_1`–`STUDY_3`. |
| Stage 1 | Scanned `STUDY_1`–`STUDY_3` against `voice-guide.md` §2 and replaced 6 bookish Bangla hits (`সীমা`, `একাধিক`, `সাধারণত`, `গুরুত্বপূর্ণ`) | Keeps all study files 100% in easy everyday spoken Bangla. |
| Stage 2 | Planned 10 slides (889 verified spoken words, ~8–9 min); merged Idea 6 (6-column Matrix explanation) into Slide 09 walkthrough and kept Idea 3 focused on the 4-step process so Slide 08 owns the full `US-201` mapping | Eliminates duplicate tables ("Repeats found" check), keeps every slide 81–96 words, and hits 37.5% special-form balance (`s04` Tree, `s05` ProcessLane, `s08` Connector Mapping; max 2 consecutive). |
| Stage 2 | Applied 2 LOCK CHECK consistency fixes (removed early `TS-CHK-03` ID collision on `s04` before naming rule on `s07`; unified `order #ORD-1042` spelling on `s06`/`s08`) and passed automated audit (0 bookish Bangla, 0 forbidden/interaction phrases, exact click counts) | Locked clean script in `LOCKED_SCRIPT.md`. |
| Stage 3 | Selected 3 AI images (`s01`, `s02`, `s03`) and 7 coded slides; zero wheel slides | Strictly follows Step 4 decision rule (story/analogy/before-after → image; coded SVG forms, tables, matrices, lists → coded). |

---

## Stage 4 Image Verification Log

| Filename | Slide | Pixel Size & Aspect | Status | Notes |
|---|---|---|---|---|
| `d08_s01_1.png` | s01 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass** | Renamed from `Neon Journey to Checkout.png`. Zero text/letters/numbers; `#0E0920` dark field; crisp purple `#A78BFA` + cyan `#22D3EE` glow; 4-pin coastal route map → Checkout card; wide empty top/bottom zones with zero overlay overlap. |
| `d08_s02_1.png` | s02 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass** | Renamed from `Neon QA Testing Dashboard.png`. Zero text/letters/numbers; matching `#0E0920` palette & stroke weight; clean QA checklist + shield → Checkout page with magnifying glass catching red bug; overlays sit cleanly in top/bottom empty zones. |
| `d08_s03_1.png` | s03 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass** | Renamed from `Neon Flowchart vs Card Stack.png`. Zero text/letters/numbers; centered purple divider; left high-level checkout flowchart vs right detailed stacked test-case cards; overlays sit cleanly clear of artwork. |

---

## Stage 5 Build & Self-Review Log
- **Built Components:** `src/components/slides/deck08_scenarios/{shared.tsx,Slide01.tsx..Slide10.tsx,index.ts}`.
- **Deck & Script:** `src/decks/08_test_scenario_identification/{meta.ts,deck.ts,script.ts}` registered in `src/decks/index.ts`.
- **Images Wired & Verified:** All 3 images (`d08_s01_1.png`, `d08_s02_1.png`, `d08_s03_1.png`) moved to `public/slides/08_test_scenario_identification/`, enabled in `shared.tsx` (`aspectRatio: 1672 / 941`), and verified in 1920×1080 renders (`1278×718` crisp display, zero overlay collisions, zero console errors).
- **Verification:** `pnpm typecheck` = pass (0 errors); `pnpm lint` = pass (0 errors); static grep audits = 0 hardcoded hex, 0 `console.log`, 0 deep relative imports, 0 forbidden/interaction phrases, `deck.ts` = 98 lines (<150), 100% `{click}`-to-`stepCount` match (`[0,2,2,3,4,4,3,4,4,0]`).
- **1920×1080 Render & Self-Review:** Polished Slides 01, 02, 03, 07, and 09 after first screenshot audit (fixed Slide 01 Hero title clearance + single-line right pin; replaced `left: 75%` shrink-to-fit pill squeeze on Slides 02–03 with a 2-column full-width bottom bar so both icons render sharply; boosted Slide 07 & Slide 09 vertical fill from 78%/77% to 83%/86%). Final measured fill across all content slides (`s02`–`s10`) = **81%–96%** of free area, vertical gap diff `0–2px`, zero overflow below `y=940`, zero horizontal overflow, zero console errors, verified Cyber Cyan theme switch (`data-theme="cyber-cyan"`).
- **Docs Synced:** Updated `docs/VIDEO_PROGRESS.md` and `docs/PROJECT_BLUEPRINT.md`. No git commit made.

