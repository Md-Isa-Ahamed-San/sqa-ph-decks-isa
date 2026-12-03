# Script Plan & Build Plan — M02 V02: Test Scenario Identification

> **Slug:** `08_test_scenario_identification` · **Deck:** `08` · **Target Length:** 8–10 minutes (10 slides, 889 verified spoken words, ~7.7–8.8 min at ~110–115 wpm spoken pace + click pauses).
> **Running Story & Character:** **Nadia** (Junior QA engineer) — Cox's Bazar Trip Checklist analogy (Map stops vs Turn-by-Turn GPS) → identifying scenarios and building a Test Scenario Matrix for our E-Commerce Checkout (`US-201`: `rahim@test.com`, Wireless Mouse `৳1,200`, `SAVE10` → `৳1,080`, `EXPIRED50`, Dhaka address & phone `01711-000000`, COD/Card, `#ORD-1042`).
> **Practical Break:** None (all walkthrough steps shown inside slides per AGENTS rule 11; no Switch Cue Slide).
> **No Next-Video Teaser:** Ends with recap only (AGENTS rule 12 overrides `step_2` rule 6).

---

## Step A: Slide Plan Table

| Slide | Title | Teaching goal (1 line) | Story / analogy / example used | Reveal Mode | Est. words & sec | Visual | Form check |
|---|---|---|---|---|---|---|---|
| **s01** | Hook — Test Scenario Identification | Show why QA maps *what* to test before writing detailed steps | Nadia's Cox's Bazar Trip Checklist (Bus, Hotel, Sea beach, Return) → E-Commerce Checkout | Autoplay (0) | 88 w · ~46 s | AI image (`d08_s01_1.png`) | `shape=the hook story; form=hero with image; why=opener stays simple` |
| **s02** | What is a Test Scenario? (And Why First) | Define Test Scenario (What to test / Test Condition) and why mapping first prevents missed flows | Clean 10-min Scenario map vs jumping straight into 50 tangled Test Cases | Steps 2 | 88 w · ~46 s | AI image (`d08_s02_1.png`) | `shape=two sides (scenario map first vs 50 cases straight); form=split; why=contrasts fast big-picture coverage against messy missed paths` |
| **s03** | Test Scenario vs Test Case | Contrast Test Scenario (*What*, 1 line) with Test Case (*How*, steps & data) + Junior interview callout | Trip Map (Scenario) vs Turn-by-Turn GPS (Test Case) on Checkout | Steps 2 | 91 w · ~48 s | AI image (`d08_s03_1.png`) | `shape=two sides; form=split; why=contrasts high-level What to test against detailed How to test` |
| **s04** | One Scenario → Many Test Cases (1-to-Many) | Prove 1 Test Scenario fans out into multiple Positive/Negative Test Cases | Checkout Coupon scenario → `TC-01` (`SAVE10` → `৳1,080`), `TC-02` (`EXPIRED50`), `TC-03` (empty box) | Steps 3 | 84 w · ~44 s | Coded **Tree / Branching Diagram** (SVG cubic-Bézier branches) | `shape=breakdown or parts of one thing; form=tree or branching diagram; why=one Checkout coupon scenario fans out cleanly into three distinct test cases` |
| **s05** | Deriving Scenarios from Requirements | Teach the repeatable 4-step process to extract scenarios from requirement docs | Nadia breaking Checkout into Cart, Coupon, Shipping, Payment → marking rules → writing scenarios → tagging `REQ-01`..`04` | Steps 4 | 88 w · ~46 s | Coded **ProcessLane** (4 sequential cards + drawn SVG arrows) | `shape=ordered steps, each with a note; form=lane of 4; why=deriving scenarios from requirements follows four strict sequential steps` |
| **s06** | 4 Scenario Lenses: Beyond Happy Path | Expand coverage beyond Happy Path into Negative, Edge, and End-to-End scenarios | Checkout: `SAVE10` (Positive), `EXPIRED50`/blank/declined card (Negative), double-click (Edge), full `rahim@test.com` → `#ORD-1042` flow (E2E) | Steps 4 | 95 w · ~50 s | Coded (`Matrix2x2` 4 lens cards + Lucide icons) | `shape=equal independent items; form=cards (2x2 grid); why=four complementary QA angles applied to the same Checkout feature` |
| **s07** | Granularity & Clean Naming Rules | Prevent too-broad and too-tiny scenarios; teach `Verify...`, 1 rule/line, and `TS-CHK-01` IDs | `"Verify Checkout works"` vs `"Typing SAVE10 shows capital letters"` vs `"TS-CHK-03: Verify applying a valid coupon reduces order total"` | Steps 3 | 89 w · ~46 s | Coded (`ThreeColumn` bad/bad/good cards + naming rules strip) | `shape=equal independent items (good vs two bad extremes); form=cards (3 columns); why=three direct examples side by side make the Goldilocks size instantly obvious` |
| **s08** | Walkthrough 1: Checkout Requirements (`US-201`) → Scenarios | Map all 4 Checkout requirements (`REQ-01`..`04`) to 8 clean Scenario IDs (`TS-CHK-01`..`08`) | Sample ticket `US-201` (`REQ-01` Cart, `REQ-02` Coupon, `REQ-03` Shipping, `REQ-04` Payment) | Steps 4 | 89 w · ~46 s | Coded **Annotated Ticket + Connector Mapping** (SVG lines from REQ rows to TS chips) | `shape=A maps to B (4 requirements map to 8 scenarios); form=connector lines from ticket rows to scenario chips; why=shows exact requirement-to-scenario derivation visually before building the matrix` |
| **s09** | Walkthrough 2: Checkout Test Scenario Matrix | Organize all 8 Checkout scenarios into a 6-column Matrix with Type, Priority (`P0`/`P1`), & coverage check (+ interview callout by mouth) | Complete 8-row E-Commerce Checkout Matrix (`TS-CHK-01`..`08`, `4/4 REQ` covered) | Steps 4 | 96 w · ~50 s | Coded 6-column **Test Scenario Matrix** table (grouped reveal by sub-area) | `shape=A maps to B (structured coverage table); form=matrix table; why=the curriculum deliverable itself is a structured 6-column Test Scenario Matrix` |
| **s10** | ঝালাই (Recap) | Lock in the 4 core takeaways with no next-video teaser | Complete Nadia Checkout journey summary | Autoplay (0) | 81 w · ~42 s | Coded (`RecapGrid` 4 cards + punchline) | `shape=equal independent items; form=cards; why=recap stays simple` |

- **Total Slides:** 10
- **Total Verified Words:** 889 spoken words (s1: 88, s2: 88, s3: 91, s4: 84, s5: 88, s6: 95, s7: 89, s8: 89, s9: 96, s10: 81 — every slide within 60–110 words)
- **Total Estimated Time:** ~7.7 to 8.8 minutes (fits 8–10 min target cleanly with click pauses and slow interview callouts)
- **`[MISSING]` items:** None (all facts sourced from `STUDY_3_SCRIPT_READY_NOTES.md`).
- **Visual Form Check §4 Balance Audit:**
  - Special-form slides: 3 out of 8 content slides (**s04** Tree, **s05** ProcessLane, **s08** Requirement-to-Scenario Connector Mapping) = **37.5%** (~1/3 target). (`s09` is the curriculum's structured Matrix table deliverable.)
  - Max special forms per slide: 1.
  - Max consecutive special-form slides: 2 (`s04`–`s05`).
  - Hero (`s01`) and Recap (`s10`): simple.
  - Circular/Wheel slides: None (0 wheel slides).

---

## Repeats Found (Duplicate-Content Check)

1. **Idea 6 (6-column Test Scenario Matrix explanation & preview table) vs Walkthrough (Full 8-row Checkout Matrix):** Both define the 6 columns and show Checkout rows.
   - **Decision:** Merge Idea 6's 6-column explanation and `P0`/`P1` priority balance directly into **s09** alongside Nadia's full 8-row E-Commerce Checkout Matrix. Zero duplicate tables.
2. **Idea 3 (`REQ-01`/`REQ-02` worked example) vs Walkthrough 1 (`US-201` `REQ-01`..`REQ-04`):** Both show deriving Checkout scenarios from requirements.
   - **Decision:** Keep **s05** focused strictly on the 4-step derivation process, and show the full `US-201` requirement-to-scenario mapping (`REQ-01`..`REQ-04` → `TS-CHK-01`..`TS-CHK-08`) on **s08**.
3. **Mental Model Diagram vs Recap:**
   - **Decision:** Keep summary strictly on **s10** (`RecapGrid`); no mid-deck recap slide.

---

## LOCK CHECK (Self-Audited After Drafting `LOCKED_SCRIPT.md`)

*(Verified programmatically right after writing `LOCKED_SCRIPT.md`; two consistency polish fixes applied — removed early `TS-CHK-03` ID collision on `s4` and unified `order #ORD-1042` spelling on `s6`/`s8` — then re-verified cleanly.)*

- **Word count & timing:** Every slide between 81 and 96 words (all inside 60–110 target, well under 120 hard cap). Total 889 words (~8–9 min).
- **Consistent spelling:** `Nadia`, `Cox's Bazar`, `E-Commerce Checkout`, `rahim@test.com`, `Wireless Mouse`, `১,২০০`, `১,০৮০`, `SAVE10`, `EXPIRED50`, `01711-000000`, `#ORD-1042`, `US-201`, `REQ-01`–`REQ-04`, `TS-CHK-01`–`TS-CHK-08`, `Test Scenario`, `Test Case`, `Test Scenario Matrix`, `P0`, `P1` spelled identically everywhere.
- **`[MISSING]` left:** None.
- **One idea per slide:** Verified across `s01`–`s10`.
- **Easy-Bangla scan (`voice-guide.md` §2):** Programmatically scanned — 0 bookish Bangla words, 0 formal ordinals (`এক নম্বর / দুই নম্বর / তিন নম্বর / চার নম্বর` used consistently).
- **One-way teaching & forbidden terms:** 0 viewer-interaction phrases (`pause`, `try it yourself`, `comment`, `homework`, `quiz`, `feedback`), 0 mentions of `VS Code`, `browser`, `demo app`, `switch`, and 0 next-video teasers (AGENTS rules 11, 12, 13).
- **Step count match:** Exact match between `Steps N` in the plan table and `[CLICK → step N]` cues in `LOCKED_SCRIPT.md` on all 10 slides (`s01:0, s02:2, s03:2, s04:3, s05:4, s06:4, s07:3, s08:4, s09:4, s10:0`).

---

## Stage 3 Build Plan (Concrete Plan for Future Stage 5 — DO NOT BUILD YET in `auto` Mode)

### Exact Files to Create / Modify (when user approves Stage 5)
- **Create slide components (`src/components/slides/deck08_scenarios/`):**
  - `Slide01.tsx` … `Slide10.tsx` (`"use client"`, built on `SlideShell`, CSS variables only, Lucide `<Icon>`/`<IconBadge>` only, motion from `~/lib/motion`, safe area `x: 100–1820`, `y: 72–940`, content fill ≥ 80%)
  - `index.ts` (barrel exports for `Slide01`–`Slide10`)
- **Create deck manifest & script (`src/decks/08_test_scenario_identification/`):**
  - `meta.ts` (deck metadata, slug `08_test_scenario_identification`, tags, slide count `10`)
  - `deck.ts` (< 150 lines, `stepCount` matching `Steps`, `initialStep: 0` for all stepped slides)
  - `script.ts` (converted from `LOCKED_SCRIPT.md` using AGENTS rule 15 markup: `{click}` count = `stepCount`, `**amber**` highlights)
- **Modify registries & progress docs (Stage 5 only):**
  - `src/decks/index.ts` (register `meta08`, `deckRegistry`, and `scriptRegistry`)
  - `docs/VIDEO_PROGRESS.md` & `docs/PROJECT_BLUEPRINT.md`

### Circular / Wheel Mode Decision
- **None:** Zero circular/wheel slides in this deck (no repeating lifecycle loop in M02 V02).

### Slide-by-Slide Concrete Build Table

| # | Component | Archetype | Title + Bangla Subtitle | Steps | Visual | Form | Overlay Labels (Image Slides) |
|---|---|---|---|---:|---|---|---|
| 01 | `Slide01.tsx` | `HeroTitle` | Test Scenario Identification · *Detailed Test Case-এর আগে পুরো Checkout-এর map বানানো* | 0 | `d08_s01_1.png` (≥1280px) | Hero with image | `"Trip Checklist · কী কী জায়গায় যাব"` · `"Test Scenarios · Checkout-এ কী কী test করব"` |
| 02 | `Slide02.tsx` | `ConceptSplit` | Test Scenario কী, আর কেন আগে বানাই? · *আগে ১০ মিনিটের map, যাতে কোনো flow বাদ না পড়ে* | 2 | `d08_s02_1.png` (≥1280px) | Split (before/after) | `"Scenario Map First · এক নজরে পুরো Coverage"` · `"Straight to 50 Cases · বড় ছবি হারায়, Flow বাদ পড়ে"` |
| 03 | `Slide03.tsx` | `ComparisonSplit` | Test Scenario বনাম Test Case · *Map বলে কী test করব, GPS বলে কীভাবে* | 2 | `d08_s03_1.png` (≥1280px) | Split (analogy) | `"Test Scenario · What to test (১ লাইনের Map)"` · `"Test Case · How to test (Steps, Data, Expected)"` |
| 04 | `Slide04.tsx` | `ConceptSplit` *(Closest fit)* | ১টা Scenario → অনেক Test Case · *1-to-Many সম্পর্কটা Checkout Coupon দিয়ে দেখি* | 3 | Coded (SVG cubic-Bézier branches) | **Tree / Branching Diagram** | — |
| 05 | `Slide05.tsx` | `ProcessLane` | Requirement থেকে Scenario বের করার ৪ ধাপ · *Guess না করে systematic উপায়ে সব path ধরা* | 4 | Coded (4 lane cards + drawn SVG arrows) | **ProcessLane (4 steps)** | — |
| 06 | `Slide06.tsx` | `Matrix2x2` | Happy Path-এর বাইরে ৪টা Lens · *আসল bug ধরতে চার দিক থেকেই ভাবো* | 4 | Coded (2×2 lens cards + Lucide icons) | Cards (2×2) | — |
| 07 | `Slide07.tsx` | `ThreeColumn` | ঠিক সাইজ (Granularity) আর Naming Rule · *খুব বড় না, খুব ছোট না — এক লাইনে একটাই rule* | 3 | Coded (3 contrast cards + naming rules strip) | Cards (3 columns) | — |
| 08 | `Slide08.tsx` | `BugReportMonospace` *(Closest fit)* | Walkthrough 1: Checkout `US-201` → ৮টা Scenario · *প্রতিটা Requirement থেকে বের হচ্ছে exact Scenario ID* | 4 | Coded (`US-201` ticket + SVG connector lines) | **Connector Mapping (A → B)** | — |
| 09 | `Slide09.tsx` | `ThreeColumn` *(Closest fit)* | Walkthrough 2: Checkout Test Scenario Matrix · *৬ কলামে পুরো Coverage ও Priority এক নজরে* | 4 | Coded (6-column Matrix table, grouped steps) | Matrix Table | — |
| 10 | `Slide10.tsx` | `RecapGrid` | ৪টা কথা মনে রাখো · *Nadia-র Checkout journey থেকে আজকের ঝালাই* | 0 | Coded (4 cards + punchline, autoplay) | Cards (RecapGrid) | — |

### Stage 5 Verification Plan
1. Confirm `d08_s01_1.png`, `d08_s02_1.png`, and `d08_s03_1.png` exist in `public/slides/08_test_scenario_identification/`.
2. Run `pnpm typecheck` and `pnpm lint`; verify zero hardcoded hex, `~/` imports only, Lucide icons only, zero `console.log`.
3. Render all 10 slides at 1920×1080 and measure: fill ≥ 80% of free area (`y: 195–940`), top/bottom gap balanced within ±30px, zero overflow below `y: 940`, crisp Bangla rendering, theme switch check (`T`).
4. Run `step_6_slide_review_prompt.md` WHAT'S OFF + `visual_form_check.md` §6 self-review + grep check for forbidden words.
