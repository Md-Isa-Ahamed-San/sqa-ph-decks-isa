# Pipeline Log — M02 V04: Equivalence Partitioning & Boundary Value Analysis

## Auto-Filled Metadata
- **Video Number:** M02 V04 (Week 1)
- **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Topic Title:** Equivalence Partitioning & Boundary Value Analysis
- **Curriculum Bullets:**
  1. Overview of black-box test design techniques
  2. Equivalence Partitioning (EP): valid and invalid classes
  3. Boundary Value Analysis (BVA): 2-point and 3-point values
  4. Combining EP and BVA for better coverage
  5. **Walkthrough:** Apply EP and BVA to Age, Amount and Password Length fields
- **Previous Video:** M02 V03 — Writing Test Cases: Standard Template, Priority & Traceability
- **Next Video:** M02 V05 — Decision Table & State Transition Testing *(boundary reference only — no teaser in script or slides per AGENTS rule 12)*
- **Deck Number (`NN`):** `10` (next free number after `01`–`09` in `src/decks/`)
- **Slug:** `10_equivalence_partitioning_boundary_value_analysis`
  - Briefs folder: `briefs/10_equivalence_partitioning_boundary_value_analysis/`
  - Images folder: `public/slides/10_equivalence_partitioning_boundary_value_analysis/`
  - Deck folder: `src/decks/10_equivalence_partitioning_boundary_value_analysis/`
  - Component folder: `src/components/slides/deck10_ep_bva/`
- **Target Length:** 9–11 minutes (~10 slides, ~900–980 spoken words; inferred from neighbouring Module 02 decks `07` = 10 slides / 883w, `08` = 10 slides / 889w, and `09` = 11 slides / 969w)
- **Running Example:** Course demo web app — **Registration, Profile & Checkout Input Fields** (anchored directly to `rahim@test.com` / `Pass@123` = 8 chars from Login & Registration):
  - **Password Length (Registration / Login):** `8` to `20` characters inclusive (`Pass@123` = exact `8` chars lower boundary; `Pass@12` = `7` chars invalid; `Pass@1234` = `9` chars; `Pass@1234567` = `12` chars; `19` / `20` / `21` chars)
  - **Age (Registration / Profile):** `18` to `60` years inclusive (EP: `10`, `30`, `75`; 2-point BVA: `17, 18, 60, 61`; 3-point BVA: `17, 18, 19, 59, 60, 61`)
  - **Order / Promo Amount (E-Commerce Checkout):** `100` to `5000` BDT inclusive (EP: `50`, `1500`, `7000`; 2-point BVA: `99, 100, 5000, 5001`; 3-point BVA: `99, 100, 101, 4999, 5000, 5001`)
- **Instructor Level:** Developer, new to this topic.
- **Run Mode:** `auto` (default — template placeholder left unedited; runs Stages 1–4 without stopping, then STOPS before Stage 5 slide code).
- **Images:** `yes` (template placeholder left unedited; generate via `image-generator` subagent and verify pixel dimensions + visual rules).
- **Practical Break(s):** `none` (decided by agent per AGENTS rule 11 Slide-First Demos — EP number-line partitions, 2-point vs 3-point boundary tracks, and the Age / Amount / Password Length walkthrough table are far clearer inside slides than switching live to a tiny browser form; no `STUDY_4_PRACTICAL_DEMO.md`, no Switch Cue Slide).
- **Anything Special:** `if needs then MUST USE.` — Zero circular lifecycle loops in M02 V04 (0 wheel slides); uses purpose-built number-line partition & boundary diagrams on ~1/3 of content slides (`visual_form_check.md` §4 balance rules).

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
| Setup | Assigned deck `10`, slug `10_equivalence_partitioning_boundary_value_analysis`, component folder `deck10_ep_bva` | Next free number after `01`–`09` in `src/decks/`; slug mirrors topic title per AGENTS rule 14. |
| Setup | Anchored running example on Demo App **Password Length (`8–20` chars, reusing `Pass@123` = 8 chars), Age (`18–60`), and Checkout Amount (`100–5000` BDT)** | Directly matches the M02 V04 curriculum walkthrough ("Apply EP and BVA to Age, Amount and Password Length fields") while preserving continuity with `rahim@test.com` / `Pass@123`. |
| Setup | Set Run Mode = `auto`, Images = `yes`, Practical Break = `none` | User left template placeholders; defaulted to `auto` + `yes` images + slide-first walkthrough per AGENTS rule 11 (no `STUDY_4_PRACTICAL_DEMO.md`, no Switch Cue Slide). |
| Stage 1 | Selected Story Option A (**Nabila's Amusement Park Ride Height Gate**) | Everyday, zero-unverified-stats analogy that maps directly onto 3 EP zones (`< Min`, `Valid`, `> Max`) and exact BVA gate edges (`119 / 120`, `190 / 191`) with one named character (**Nabila**). |
| Stage 1 | Verified ISTQB CTFL v4.0 definitions of Black-Box Test Techniques, Equivalence Partitioning, and 2-Value vs 3-Value BVA via web search (`istqb.org`, `astqb.org`) | Ensures exact, standards-accurate definitions across `STUDY_1`–`STUDY_3`. |
| Stage 1 | Scanned `STUDY_1`–`STUDY_3` against `voice-guide.md` §2 and replaced 3 bookish/formal Bangla hits in `STUDY_1` (`সীমানা`, `প্রথম`, `দ্বিতীয়`) | Guarantees 100% easy everyday conversational Bangla across all study files (`0` hits on re-scan). |
| Stage 2 | Planned 10 slides (980 verified spoken words, ~9–10 min); separated Age/Password teaching uses from the Walkthrough tables to eliminate duplicates ("Repeats found") | Keeps every slide 91–103 words, hits 37.5% (3/8) special-form balance (`s03` 3-Zone Number-Line Partition Bar, `s05` Dual Number-Line Boundary Track, `s06` 3-Step Flow Lane; max 2 consecutive). |
| Stage 2 | Ran automated LOCK CHECK on `LOCKED_SCRIPT.md`, fixed 2 `প্রথম` formal-ordinal hits + 1 formal `কৌশল`, re-verified 100% pass (0 bookish Bangla, 0 forbidden/interaction phrases, 0 teasers, 100% click-to-step match) | Locked final clean script in `LOCKED_SCRIPT.md`. |
| Stage 3 | Selected 3 AI images (`s01`, `s02`, `s04`) and 7 coded slides; 0 wheel slides | Follows Step 4 decision rule strictly (story/analogy/visual-edge process → image; coded number lines, lanes, rule cards, walkthrough tables → coded). |
| Stage 4 | Invoked `image-generator` subagent for `d10_s01_1.png`, hit `RESOURCE_EXHAUSTED (HTTP 429): quota exhausted (resets in ~1h15m)`; did not retry or fake placeholder images; stopped Stage 4 cleanly for Banana Pro generation from `IMAGE_PROMPTS.md` (or retry after reset) | Follows Stage 4 Rule 1 strictly. |

---

## Stage 4 Image Verification Log

| Filename | Slide | Pixel Size & Aspect | Status | Notes |
|---|---|---|---|---|
| `d10_s01_1.png` | s01 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass (Wired)** | Moved & renamed from `Neon Cyberpunk Scanner to UI Form.png`. Zero text/letters/numbers; `#0E0920` dark field; purple `#A78BFA` + cyan `#22D3EE` glow; 3-zone height gate → dotted cyan arrow → 3-field form card; top chips sit cleanly in empty band. |
| `d10_s02_1.png` | s02 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass (Wired)** | Moved & renamed from `Neon Input Chaos to Smart Funnel.png`. Zero text/letters/numbers; matching palette & stroke weight; tangled exhaustive inputs → arrow → clean cyan funnel; top-left pin & centered bottom 4-technique strip have zero overlap. |
| `d10_s04_1.png` | s04 | `1672×941` (ratio `1.7768`, 16:9 within `0.05%`) | **Pass (Wired)** | Moved & renamed from `Neon Boundary Value Testing Diagram.png`. Zero text/letters/numbers; 3-zone horizontal neon range track with two sharp glowing boundary posts and X / checkmark circles; top pins and bottom interview-rule banner sit cleanly in empty dark bands. |

---

## Stage 5 Build & Self-Review Log
- **Built Components:** `src/components/slides/deck10_ep_bva/{shared.tsx, Slide01.tsx..Slide10.tsx, index.ts}` with all 3 verified images wired (`d10_s01_1.png`, `d10_s02_1.png`, `d10_s04_1.png`).
- **Deck & Script:** `src/decks/10_equivalence_partitioning_boundary_value_analysis/{meta.ts, deck.ts, script.ts}` registered in `src/decks/index.ts`.
- **Verification:** `pnpm typecheck` = pass (0 errors); `pnpm lint` = pass (0 errors); static grep audits = 0 hardcoded hex, 0 `console.log`, 0 deep relative imports, 0 forbidden/interaction/teaser phrases, `deck.ts` = 98 lines (<150), 100% `{click}`-to-`stepCount` match (`[0,2,3,2,3,3,3,3,4,0]`).
- **1920×1080 Render & Self-Review:** Polished `Slide02` (removed redundant bottom-left pill so centered 4-technique chip strip has zero right-edge clipping) and lifted `Slide05` (76% → 87%) and `Slide06` (76% → 85%) vertical fill. Final measured fill across all content slides (`s02`–`s10`) = **83%–97%** of free area (`y: 196–940`), vertical gap diff `0–8px` (≤ ±30px), zero overflow below `y=940`, zero horizontal overflow, zero console errors, verified Cyber Cyan theme switch (`data-theme="cyber-cyan"`).
- **Docs Synced:** Updated `docs/VIDEO_PROGRESS.md` and `docs/PROJECT_BLUEPRINT.md`. No git commit made.
