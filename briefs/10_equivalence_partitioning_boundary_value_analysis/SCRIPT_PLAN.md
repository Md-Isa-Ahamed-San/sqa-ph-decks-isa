# Script Plan & Build Plan — M02 V04: Equivalence Partitioning & Boundary Value Analysis

> **Slug:** `10_equivalence_partitioning_boundary_value_analysis` · **Deck:** `10` · **Target Length:** 9–11 minutes (10 slides, 980 spoken words, ~9.0–9.8 min at ~110 wpm spoken pace + click pauses and slow interview callouts).
> **Running Story & Character:** **Nabila** (Junior QA engineer) — Theme park roller coaster height gate (`120–190 cm`) analogy → designing smart EP & BVA test data for **Password Length** (`8–20` chars, anchored on `Pass@123` = 8 chars), **Age** (`18–60` years), and **Checkout Amount** (`100–5000` BDT).
> **Practical Break:** None (EP/BVA number lines, 2-point vs 3-point boundary tracks, and the 3-field walkthrough tables are shown slide-first per AGENTS rule 11; no Switch Cue Slide).
> **No Next-Video Teaser:** Ends with recap only (AGENTS rule 12 overrides `step_2` rule 6).

---

## Step A: Slide Plan Table

| Slide | Title | Teaching goal (1 line) | Story / analogy / example used | Reveal Mode | Est. words & sec | Visual | Form check |
|---|---|---|---|---|---|---|---|
| **s01** | Hook — Equivalence Partitioning & BVA | Hook with Nabila's height gate (`120–190 cm`) to show 3 zones + sharp edge checks | Nabila at roller coaster gate (`119/120`, `190/191`) → Age, Amount & Password Length fields | Autoplay (0) | 95 w · ~52 s | AI image (`d10_s01_1.png`) | `shape=the hook story; form=hero with image; why=opener stays simple` |
| **s02** | Why Black-Box Test Design Techniques? | Show why Exhaustive Testing is impossible and introduce the 4 ISTQB black-box techniques (spotlight EP & BVA) | Checkout Amount `100–5000` BDT = 4,901 valid + infinite invalid → 4 techniques (EP, BVA, Decision Table, State Transition) | Steps 2 | 97 w · ~53 s | AI image (`d10_s02_1.png`) | `shape=two sides (exhaustive chaos vs systematic black-box techniques); form=split; why=contrasts impossible random guessing against the 4 specification-based techniques` |
| **s03** | Equivalence Partitioning (EP): Valid & Invalid Classes | Teach EP grouping (1 rep per class), both invalid classes (`< Min` & `> Max`), plus unordered options | Password Length `8–20` chars: `< 8` (`1234`), `8–20` (`Pass@1234567`), `> 20` (`25` chars) + Payment Method (`bKash`, `Nagad`, `Card`) | Steps 3 | 98 w · ~54 s | Coded **3-Zone Number-Line Partition Bar** (`<8` \| `8–20` \| `>20`) | `shape=breakdown of an ordered range into 3 partitions; form=3-zone number-line partition bar; why=a horizontal 3-zone bar lets beginners redraw valid and both invalid classes from memory` |
| **s04** | Boundary Value Analysis (BVA): Why Bugs Hide at Edges | Explain off-by-one bugs (`>` vs `>=`) missed by middle EP values + Junior interview rule: BVA is ordered-only | Password `> 8 && < 20` bug: `12` chars passes, `Pass@123` (`8` chars) breaks! + Country/Payment dropdown = EP only | Steps 2 | 103 w · ~56 s | AI image (`d10_s04_1.png`) | `shape=two sides (middle passes vs edge catches off-by-one bug); form=split; why=contrasts safe middle values against boundary bugs and locks in the ordered-only rule` |
| **s05** | 2-Point vs 3-Point BVA | Compare 2-Point (`4` values) vs 3-Point (`6` values), fix `"2-Point ≠ 2 total"`, explain when to pick 3-Point + interview tip | Age `18–60`: 2-Point (`17, 18, 60, 61`) vs 3-Point (`17, 18, 19` & `59, 60, 61`); high-risk Payment catches `==` bug | Steps 3 | 99 w · ~54 s | Coded **Dual Number-Line Boundary Track** (top 2-Point 4 pins, bottom 3-Point 6 pins) | `shape=ordered boundary markers comparing 2-point vs 3-point; form=dual number-line track with boundary pins; why=directly shows why 2-point yields 4 values and 3-point yields 6 values on the same range` |
| **s06** | Combining EP & BVA: 3-Step Smart Workflow | Show how EP + BVA combine into 5 smart values (BVA edges cover all 3 EP zones + 1 middle valid) | Age `18–60`: Step 1 EP map → Step 2 BVA (`17, 18, 60, 61`) → Step 3 +`30` nominal = 5 smart values | Steps 3 | 101 w · ~55 s | Coded **3-Step Horizontal Flow Lane** (`EP Map → BVA Edges → +1 Nominal`) | `shape=ordered steps with notes (3-step EP+BVA workflow); form=horizontal process lane; why=turns combining EP and BVA into a repeatable 3-step recipe students can draw` |
| **s07** | 3 Real-World Input Traps (Must-Know Rules) | Teach Invalid Isolation (avoid Error Masking), Step Size / Precision (decimal), and Extra Invalid Classes | Age `17` + 7-char Password Error Masking · `99` vs `99.99` / `5000.01` · `""`, `"abc"`, `0/-100`, `8 spaces` | Steps 3 | 99 w · ~54 s | Coded (`ThreeColumn` — 3 guardrail cards + Lucide icons) | `shape=equal independent items (3 practical form rules); form=cards (3 columns); why=three independent field-testing guardrails fit equal cards cleanest` |
| **s08** | Walkthrough 1: Age & Checkout Amount Matrix | Apply combined EP + BVA to **Age (`18–60`)** (2-Point) and **Checkout Amount (`100–5000` BDT)** (High-Risk 3-Point) | Age (`17, 18, 30, 60, 61` + `""`, `"abc"`) & Amount (`99, 100, 101, 1500, 4999, 5000, 5001` + `0/-100`, decimal `99.99/5000.01`) | Steps 3 | 101 w · ~55 s | Coded **EP + BVA Comparison Sheet Table** (Age + Amount rows) | `shape=structured data matrix (curriculum walkthrough); form=sheet table; why=presents Age and Amount EP+BVA test data cleanly side by side on mobile` |
| **s09** | Walkthrough 2: Password Length Test Cases | Convert **Password Length (`8–20` chars)** EP + BVA values directly into 6 executable Test Case rows | `TC-PWD-01` (`Pass@12` = 7), `02` (`Pass@123` = 8), `03` (`Pass@1234567` = 12), `04` (20), `05` (21), `06` (`8 spaces`) | Steps 4 | 91 w · ~50 s | Coded **Executable Test Case Sheet** (`TC-PWD-01`–`06`) | `shape=structured sheet rows (curriculum deliverable); form=sheet table; why=shows how EP+BVA values become real executable Test Cases with Expected Results` |
| **s10** | ঝালাই (Recap) | Lock in the 4 core EP + BVA takeaways with zero next-video teaser | Complete Nabila height-gate to smart test data summary | Autoplay (0) | 96 w · ~52 s | Coded (`RecapGrid` — 4 cards + closing punchline) | `shape=equal independent items; form=cards; why=recap stays simple` |

- **Total Slides:** 10
- **Total Spoken Words:** **980 words** (~9.0–9.8 min with click pauses and slow Junior interview callouts)
- **`[MISSING]` items:** None (100% traced to `STUDY_3_SCRIPT_READY_NOTES.md`).
- **Visual Form Check §4 Balance Audit:**
  - Special-form content slides: **3 out of 8** content slides (**s03** 3-Zone Number-Line Partition Bar, **s05** Dual Number-Line Boundary Track, **s06** 3-Step Combined Flow Lane) = **37.5%** (~1/3 target). (`s08`–`s09` are structured curriculum walkthrough tables.)
  - Max special forms per slide: 1.
  - Max consecutive special-form slides: 2 (`s05` and `s06`; ≤ 2 limit respected).
  - Hero (`s01`) and Recap (`s10`): simple.
  - Circular/Wheel slides: None (0 wheel slides).

---

## Repeats Found (Duplicate-Content Check)

1. **Age (`18–60`) in Idea 4 (2-Point vs 3-Point), Idea 5 (Combining EP+BVA), and Walkthrough Field 1:**
   - **Decision:** Keep each with strictly distinct purpose — **s05** uses Age solely to compare the 2-Point (`4` pins) vs 3-Point (`6` pins) number lines; **s06** uses Age to demonstrate the 3-step combination & deduplication (`5` smart values); **s08** places Age as Row 1 of Nabila's final executable Walkthrough Matrix alongside **Checkout Amount (`100–5000` BDT)** (brand-new 3-Point high-risk values) + extra invalid inputs (`""`, `"abc"`, `0`, `-100`).
2. **Password Length (`8–20` chars) in Idea 2 (EP), Idea 3 (BVA edge bug), and Walkthrough Field 3:**
   - **Decision:** Keep distinct — **s03** draws the 3 EP partitions (`4`, `12`, `25` chars), **s04** zooms into the `> 8` off-by-one bug with `Pass@123` (`8` chars), and **s09** converts the full Combined Password Length set into 6 ready-to-run Test Case rows (`TC-PWD-01`–`06`) with Expected Results and the `8 spaces` trap.
3. **Decimal step size (`99.99 / 5000.01`) in Idea 6 vs Walkthrough Field 2:**
   - **Decision:** Explain the concept on **s07** (Trap 2), and attach only a 1-phrase reminder tag inside **s08**'s Amount row without re-explaining the rule.
4. **Mental Model Diagram vs Recap:**
   - **Decision:** Keep summary strictly on **s10** (`RecapGrid`); no mid-deck recap slide.

---

## LOCK CHECK (Self-Audited After Drafting `LOCKED_SCRIPT.md`)

*(Verified programmatically right after fixing 2 `প্রথম` formal-ordinal hits and 1 formal `কৌশল` word — passed 100% on re-scan.)*

- **Word count & timing:** Every slide between **91 and 103 words** (all inside 60–110 target, far below 120 hard cap): `s1:95, s2:97, s3:98, s4:103, s5:99, s6:101, s7:99, s8:101, s9:91, s10:96`. Total **980 spoken words** (~9.0–9.8 min with click pauses and slow interview callouts).
- **Consistent spelling:** `Nabila`, `120 cm`, `190 cm`, `Age`, `18–60`, `17, 18, 19, 30, 59, 60, 61`, `Amount`, `100–5000 BDT`, `99, 100, 101, 1500, 4999, 5000, 5001`, `99.99`, `5000.01`, `Password Length`, `8–20`, `Pass@12`, `Pass@123`, `Pass@1234567`, `TC-PWD-01`–`06`, `2-Point`, `3-Point`, `Error Masking` spelled identically everywhere.
- **`[MISSING]` left:** None.
- **One idea per slide:** Verified across `s1`–`s10`.
- **Easy-Bangla scan (`voice-guide.md` §2):** Programmatically scanned — **0** bookish Bangla words, **0** formal ordinals (`এক নম্বর / দুই নম্বর / তিন নম্বর / চার নম্বর` used consistently).
- **One-way teaching & forbidden terms:** **0** viewer-interaction phrases (`pause`, `try it yourself`, `comment`, `homework`, `quiz`, `feedback`), **0** mentions of `VS Code`, `browser`, `demo app`, `switch`, and **0** next-video teasers (AGENTS rules 11, 12, 13).
- **Step count match:** Exact 100% match between `Steps N` in the plan table and `[CLICK → step N]` cues in `LOCKED_SCRIPT.md` on all 10 slides (`s1:0, s2:2, s3:3, s4:2, s5:3, s6:3, s7:3, s8:3, s9:4, s10:0`).

---

## Stage 3 Build Plan (Concrete Plan for Future Stage 5 — DO NOT BUILD YET in `auto` Mode)

### Exact Files to Create / Modify (when user approves Stage 5)
- **Create slide components (`src/components/slides/deck10_ep_bva/`):**
  - `shared.tsx` (deck image helper & reusable number-line / badge / sheet primitives using CSS variables only)
  - `Slide01.tsx` … `Slide10.tsx` (`"use client"`, built on `SlideShell`, CSS variables only, Lucide `<Icon>`/`<IconBadge>` only, motion from `~/lib/motion`, safe area `x: 100–1820`, `y: 72–940`, content fill ≥ 80%)
  - `index.ts` (barrel exports for `Slide01`–`Slide10`)
- **Create deck manifest & script (`src/decks/10_equivalence_partitioning_boundary_value_analysis/`):**
  - `meta.ts` (deck metadata, slug `10_equivalence_partitioning_boundary_value_analysis`, tags, slide count `10`)
  - `deck.ts` (< 150 lines, `stepCount` matching `Steps`, `initialStep: 0` for all stepped slides)
  - `script.ts` (converted from `LOCKED_SCRIPT.md` using AGENTS rule 15 markup: `{click}` count = `stepCount`, `**amber**` highlights)
- **Modify registries & progress docs (Stage 5 only):**
  - `src/decks/index.ts` (register `meta10`, `deckRegistry`, and `scriptRegistry`)
  - `docs/VIDEO_PROGRESS.md` & `docs/PROJECT_BLUEPRINT.md`

### Circular / Wheel Mode Decision
- **None:** Zero circular/wheel slides in this deck (no repeating lifecycle loop in M02 V04).

### Slide-by-Slide Concrete Build Table

| # | Component | Archetype | Title + Bangla Subtitle | Steps | Visual | Form | Overlay Labels (Image Slides) |
|---|---|---|---|---:|---|---|---|
| 01 | `Slide01.tsx` | `HeroTitle` | Equivalence Partitioning & BVA · *হাজারটা input না—smart group আর border-এ bug ধরা* | 0 | `d10_s01_1.png` (≥1280px) | Hero with image | `"Height Gate (120–190 cm) · ৩টা Zone + ২টা Edge"` · `"Smart Form Testing · Age · Amount · Password"` |
| 02 | `Slide02.tsx` | `ConceptSplit` | Why Black-Box Test Design? · *সব input test করা অসম্ভব—তাই requirement দেখে smart technique* | 2 | `d10_s02_1.png` (≥1280px) | Split (before/after) | `"Exhaustive Testing · ৪,৯০১+ Valid, অসম্ভব!"` · `"4 Black-Box Techniques · আজ ফোকাস: EP ও BVA"` |
| 03 | `Slide03.tsx` | `ThreeColumn` *(Closest fit)* | Equivalence Partitioning (EP) · *একই আচরণের input = ১টা group, প্রতিটা থেকে ১টা value* | 3 | Coded (3-Zone Number-Line Bar) | **3-Zone Number-Line Partition Bar** | — |
| 04 | `Slide04.tsx` | `ComparisonSplit` | Boundary Value Analysis (BVA) · *Off-by-one bug মাঝখানে না, ঠিক border-এ লুকায়!* | 2 | `d10_s04_1.png` (≥1280px) | Split (process) | `"Middle Passes (12 chars) · > 8 && < 20 Bug লুকায়"` · `"Edge Catches Bug (Pass@123 = 8) · BVA = Ordered Only!"` |
| 05 | `Slide05.tsx` | `ComparisonSplit` *(Closest fit)* | 2-Point বনাম 3-Point BVA · *Age 18–60 দিয়ে প্রতি border-এ ২টা বনাম ৩টা value* | 3 | Coded (Dual Number-Line Boundary Track) | **Dual Number-Line Boundary Track** | — |
| 06 | `Slide06.tsx` | `ProcessLane` | EP + BVA Combine করার ৩ ধাপ · *অসীম সংখ্যা থেকে মাত্র ৫টা smart value-তে full coverage* | 3 | Coded (3-Step Horizontal Flow Lane) | **Horizontal Process Lane** | — |
| 07 | `Slide07.tsx` | `ThreeColumn` | Real Form-এর ৩টা Input Trap · *Invalid Isolation, Step Size আর Extra Invalid Classes* | 3 | Coded (3 guardrail cards + Lucide icons) | Cards (3 columns) | — |
| 08 | `Slide08.tsx` | `ThreeColumn` *(Closest fit)* | Walkthrough 1: Age ও Checkout Amount · *2-Point (Age) আর High-Risk 3-Point (Amount) এক নজরে* | 3 | Coded (EP + BVA Comparison Sheet) | Sheet Table | — |
| 09 | `Slide09.tsx` | `ThreeColumn` *(Closest fit)* | Walkthrough 2: Password Length Test Cases · *`8–20` chars থেকে ৬টা executable Test Case (`TC-PWD-01`–`06`)* | 4 | Coded (Executable Test Case Sheet) | Sheet Table | — |
| 10 | `Slide10.tsx` | `RecapGrid` | ৪টা কথা মনে রাখো · *Nabila-র Height Gate থেকে আজকের ঝালাই* | 0 | Coded (4 cards + punchline, autoplay) | Cards (RecapGrid) | — |

### Stage 5 Verification Plan
1. Confirm `d10_s01_1.png`, `d10_s02_1.png`, and `d10_s04_1.png` exist in `public/slides/10_equivalence_partitioning_boundary_value_analysis/`.
2. Run `pnpm typecheck` and `pnpm lint`; verify zero hardcoded hex, `~/` imports only, Lucide icons only, zero `console.log`.
3. Render all 10 slides at 1920×1080 and measure: fill ≥ 80% of free area (`y: 195–940`), top/bottom gap balanced within ±30px, zero overflow below `y: 940`, crisp Bangla rendering, theme switch check (`T`).
4. Run `step_6_slide_review_prompt.md` WHAT'S OFF + `visual_form_check.md` §6 self-review + grep check for forbidden words.
