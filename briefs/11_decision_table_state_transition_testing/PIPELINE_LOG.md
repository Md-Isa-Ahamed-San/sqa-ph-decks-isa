# Pipeline Log — M02 V05: Decision Table & State Transition Testing

## Auto-Filled Metadata
- **Video Number:** M02 V05 (Week 1)
- **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Topic Title:** Decision Table & State Transition Testing
- **Curriculum Bullets:**
  1. When simple test cases are not enough: multiple conditions
  2. Building decision tables: conditions, actions and rules
  3. State transition basics: states, inputs, transitions and outputs
  4. **Walkthrough:** Build a decision table for discount logic and a state diagram for order status
- **Previous Video:** M02 V04 — Equivalence Partitioning & Boundary Value Analysis
- **Next Video:** M02 V06 — AI-Assisted Test Case Generation & Human Verification *(boundary reference only — no teaser in script or slides per AGENTS rule 12)*
- **Deck Number (`NN`):** `11` (next free number after `01`–`10` in `src/decks/`)
- **Slug:** `11_decision_table_state_transition_testing`
  - Briefs folder: `briefs/11_decision_table_state_transition_testing/`
  - Images folder: `public/slides/11_decision_table_state_transition_testing/`
  - Deck folder: `src/decks/11_decision_table_state_transition_testing/`
  - Component folder: `src/components/slides/deck11_dt_stt/`
- **Target Length:** 9–11 minutes (~10 slides, ~900–1,020 spoken words; inferred from neighbouring Module 02 decks `07` = 10 slides / 883w, `08` = 10 slides / 889w, `09` = 11 slides / 969w, `10` = 10 slides / 980w)
- **Running Example:** Course demo web app — **E-Commerce Checkout (Discount Logic & Order Status)** for returning user `rahim@test.com` (plus brief mention of `5 failed attempts` → `Locked` state on Login to connect with our earlier Login flow):
  - **Discount Logic (Decision Table):** 3 conditions at Checkout (`Is Member?`, `Cart >= 1000 BDT?`, `Valid Promo Coupon?`) → `2^3 = 8` raw combinations collapsed into clean business rules (`0%`, `10%`, `15%`, `20%` discount + `Apply` / `Error`).
  - **Order Status (State Transition):** `Pending` → `Confirmed` → `Shipped` → `Delivered`, plus `Cancel` transitions (`Pending`/`Confirmed` → `Cancelled`, while `Shipped`/`Delivered` → `Cancel` = **Invalid Transition** blocked).
- **Instructor Level:** Developer, new to this topic.
- **Run Mode:** `auto` (default — template placeholder left unedited; runs Stages 1–4 without stopping, then STOPS before Stage 5 slide code).
- **Images:** `yes` (template placeholder left unedited; generate via `image-generator` subagent and verify pixel dimensions + visual rules).
- **Practical Break(s):** `none` (decided by agent per AGENTS rule 11 Slide-First Demos — multi-condition Decision Tables, collapsed rule columns, and Order Status State Transition Diagrams are far clearer inside slides than switching live to a browser; no `STUDY_4_PRACTICAL_DEMO.md`, no Switch Cue Slide).
- **Anything Special:** `if needs then MUST USE.` — No circular lifecycle loop (Order Status is a directed progression with terminal states `Delivered` and `Cancelled`, not an infinite repeating cycle, so no wheel slide is needed); uses purpose-built Decision Table matrix, State Transition Diagram, and State Table on ~1/3 of content slides (`visual_form_check.md` §4 balance rules).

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
| Setup | Assigned deck `11`, slug `11_decision_table_state_transition_testing`, component folder `deck11_dt_stt` | Next free number after `01`–`10` in `src/decks/`; slug mirrors topic title per AGENTS rule 14. |
| Setup | Anchored running example on Demo App **E-Commerce Checkout (Discount Logic & Order Status)** for `rahim@test.com` | Directly matches M02 V05 curriculum walkthrough ("Build a decision table for discount logic and a state diagram for order status") while keeping continuity with `rahim@test.com`. |
| Setup | Set Run Mode = `auto`, Images = `yes`, Practical Break = `none` | User left template placeholders; defaulted to `auto` + `yes` images + slide-first walkthrough per AGENTS rule 11. |
| Stage 1 | Selected Story Option 1 (**Sadia's Café Combo Offer & Food Order Tracker**) | One relatable everyday story that explains BOTH multi-condition rules (Combo Discount) and step-by-step status changes + invalid cancel (`Cooking` → `Cancel` blocked) with one named character (**Sadia**). |
| Stage 1 | Verified ISTQB CTFL v4.0 definitions of Decision Table Testing (DTT) and State Transition Testing via `search_web` (`istqb.org`) | Ensures exact, standards-accurate definitions across `STUDY_1`–`STUDY_3`. |
| Stage 1 | Scanned `STUDY_1`–`STUDY_3` against `voice-guide.md` §2 and replaced all bookish/formal Bangla hits (`প্রথম`, `হুবহু`, `একাধিক`, `নির্দিষ্ট`, `দ্বিতীয়`, `তৃতীয়`) | Guarantees 100% easy everyday conversational Bangla (`0` hits on re-scan). |
| Stage 2 | Planned 10 slides (984 spoken words, ~9.5 min); separated abstract `C1/C2/C3` anatomy (`s03`) and 2-column `-` collapse (`s04`) from `rahim@test.com` Checkout Discount (`s07`), and Sadia's café flow (`s05`) from Order Status (`s08`) | Eliminates duplicate tables/diagrams ("Repeats found") and hits 37.5% (3/8) special-form balance (`s04`, `s07`, `s08`, max 2 consecutive). |
| Stage 2 | Ran LOCK CHECK on `LOCKED_SCRIPT.md`, replaced 2 `প্রথম` hits with `এক নম্বর` / `শুরুর`, re-verified 0 bookish/forbidden/interaction/teaser hits and 100% `[CLICK → step N]` match | Locked final clean script in `LOCKED_SCRIPT.md`. |
| Stage 3 | Selected 3 AI images (`s01`, `s02`, `s05`) and 7 coded slides (`s03`, `s04`, `s06`–`s10`); 0 wheel slides | Follows Step 4 decision rule (story/analogy/visual state flow → image; tables, state diagram, comparison split, cards → coded). |
| Stage 4 | Generated `d11_s01_1.png` and `d11_s02_1.png` via `image-generator` (both passed); `d11_s05_1.png` hit `RESOURCE_EXHAUSTED (code 429)` quota exhaustion (resets in ~4h58m) | Followed Stage 4 Rule 1 strictly: did not retry or fake placeholder; logged `d11_s05_1.png` as pending Banana Pro generation from `IMAGE_PROMPTS.md` (or retry after reset). |

---

## Stage 4 Image Verification Log

| Filename | Slide | Pixel Size & Aspect | Status | Notes |
|---|---|---|---|---|
| `d11_s01_1.png` | s01 | `1376×768` (ratio `1.7917`, 16:9 within `0.8%`) | **Pass** | Saved in `public/slides/11_decision_table_state_transition_testing/d11_s01_1.png`. Zero text/letters/numbers; `#0E0920` dark field; purple `#A78BFA` + cyan `#22D3EE` + purple-red shield; left rule card + coffee cup, right 4-node flow with blocked branch; wide empty top/bottom bands. |
| `d11_s02_1.png` | s02 | `1376×768` (ratio `1.7917`, 16:9 within `0.8%`) | **Pass** | Saved in `public/slides/11_decision_table_state_transition_testing/d11_s02_1.png`. Generated with `anchor.png` + `d11_s01_1.png` references. Zero text/letters/numbers; clean vertical divider, 3 converging inputs → rule card on left, 3-node chain → padlock-shield on right. |
| `d11_s05_1.png` | s05 | — | **Failed (Quota 429)** | `RESOURCE_EXHAUSTED (code 429): quota resets in ~4h58m`. Generate in Banana Pro using `IMAGE_PROMPTS.md` (attaching `anchor.png` + `d11_s01_1.png`) and save to `public/slides/11_decision_table_state_transition_testing/d11_s05_1.png` before Stage 5 build. |
