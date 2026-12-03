# Script Plan & Build Plan — M02 V03: Writing Test Cases: Standard Template, Priority & Traceability

> **Slug:** `09_writing_test_cases_template_priority_traceability` · **Deck:** `09` · **Target Length:** 9–11 minutes (11 slides, ~990 spoken words, ~9.0–10.0 min at ~110 wpm spoken pace + click pauses).
> **Running Story & Character:** **Farhan** (Junior QA engineer) — Biryani vague note vs exact Recipe Card analogy → writing repeatable Test Cases, setting Priority, maintaining changes, and building an RTM for **User Login** (`rahim@test.com` / `Pass@123`, `Wrong@123`, 5 failed attempts → 15-min lock) and **User Registration** (`karim@test.com` / `Strong@123`, duplicate `rahim@test.com`, weak `1234`).
> **Practical Break:** None (Google Sheets Registration & Login walkthrough presented directly inside Slides 09–10 per AGENTS rule 11; no Switch Cue Slide).
> **No Next-Video Teaser:** Ends with recap only (AGENTS rule 12 overrides `step_2` rule 6).

---

## Step A: Slide Plan Table

| Slide | Title | Teaching goal (1 line) | Story / analogy / example used | Reveal Mode | Est. words & sec | Visual | Form check |
|---|---|---|---|---|---|---|---|
| **s01** | Hook — Writing Professional Test Cases | Show why a vague note fails and why QA needs an exact Test Case recipe card | Farhan's ruined Biryani note vs exact Recipe Card → Login & Registration testing while Senior is on leave | Autoplay (0) | ~90 w · ~48 s | AI image (`d09_s01_1.png`) | `shape=the hook story; form=hero with image; why=opener stays simple` |
| **s02** | Anatomy of a Professional Test Case | Contrast a vague 1-line note with the 3-zone repeatable Test Case anatomy (and note `Actual Result` stays blank in design) | Farhan's vague `"Login ঠিক আছে"` note vs 3 zones (`Identity`, `Setup & Execution`, `Verification`) | Steps 2 | ~92 w · ~49 s | AI image (`d09_s02_1.png`) | `shape=two sides (vague note vs 3-zone blueprint); form=split; why=contrasts unrepeatable notes against a clear 3-zone structure` |
| **s03** | The 6 Essential Attributes | Teach all 6 mandatory fields (`ID`, `Title`, `Preconditions`, `Test Data`, `Steps`, `Expected Result`) + Junior interview callout | `TC-LOG-03`: `rahim@test.com` + `Wrong@123` (5 failed attempts → 15-min account lock) | Steps 3 | ~98 w · ~52 s | Coded **Annotated Test Case Blueprint** (6 labeled fields revealed in 3 pairs) | `shape=breakdown or parts of one thing (6 attributes of one test case); form=annotated blueprint breakdown; why=shows all 6 essential fields inside one real TC-LOG-03 card` |
| **s04** | Positive vs Negative Test Cases | Contrast Positive (Happy Path) vs Negative (Invalid Input) and lock in `"Expected Error = PASS"` (interview favorite) | Login: `Pass@123` → `/dashboard` (Positive) vs `Wrong@123` → `"Invalid email or password"` (Negative = PASS) | Steps 2 | ~94 w · ~50 s | AI image (`d09_s04_1.png`) | `shape=two sides; form=split; why=contrasts valid happy-path checks against invalid-input error blocking` |
| **s05** | 4 Best Practices for Clean Test Cases | Teach 4 writing rules: Atomic, Independent, Clear & Repeatable, No Fragile UI Details | Login & Registration examples (no mixing valid+wrong; `"Click Login button"` instead of `"blue button"`) | Steps 4 | ~88 w · ~47 s | Coded (`Matrix2x2` — 4 rule cards + Lucide icons) | `shape=equal independent items (4 rules); form=cards (2x2 grid); why=four independent writing best practices fit equal cards cleanest` |
| **s06** | Setting Priority: Impact × Likelihood | Teach `P0`–`P3` prioritization via `Business Impact × Likelihood` + why everything cannot be `P0` | Login/Reg: `P0` Valid Login/Signup · `P1` Wrong Pass/5-Attempt Lock/Dup Email · `P2` Weak `1234` · `P3` Placeholder | Steps 4 | ~96 w · ~51 s | Coded **2×2 Risk Matrix with Labelled Axes** (`Business Impact` × `Likelihood`) | `shape=decision with two axes (Business Impact x Likelihood); form=2x2 risk matrix with labelled axes; why=students can redraw the 2x2 grid from memory to pick P0-P3 under deadline` |
| **s07** | Test Case Maintenance (Living Suite) | Explain why suites go stale when requirements change and how to Add, Update, and Retire/Archive | Rule change: Login lockout 5 → 3 attempts (`Update`), trailing-space email bug (`Add`), removed feature (`Archive`) | Steps 3 | ~90 w · ~48 s | Coded (`ThreeColumn` — 3 maintenance action cards + Lucide icons) | `shape=equal independent items (3 change actions); form=cards (3 columns); why=Add, Update, and Archive are parallel responses to product change` |
| **s08** | Requirements Traceability Matrix (RTM) | Show Forward, Backward, and Bidirectional traceability (`REQ ↔ TS ↔ TC`) for 100% coverage & fast impact check | `REQ-REG-01`, `REQ-LOG-01`, `REQ-LOG-02` → `TS` → `TC-REG-01..03` & `TC-LOG-01..03`; changing `REQ-LOG-02` pinpoints `TC-LOG-03` | Steps 3 | ~94 w · ~50 s | Coded **Bidirectional Connector Mapping** (glowing SVG lines linking REQ → TS → TC) | `shape=A maps to B (requirements map to scenarios and test cases); form=connector lines linking REQ rows to TC chips; why=makes forward coverage and 2-second impact tracing visually obvious` |
| **s09** | Walkthrough 1: User Registration Sheet | Write 3 complete Registration Test Cases in Google Sheets format (`REQ-REG-01`) | `TC-REG-01` (`karim@test.com`, `Strong@123`, P0), `TC-REG-02` (duplicate `rahim@test.com`, P1), `TC-REG-03` (weak `1234`, P2) | Steps 3 | ~92 w · ~49 s | Coded **Google Sheets Table** (Registration tab, 1 row per step) | `shape=structured sheet rows (curriculum deliverable); form=sheet table; why=presents Google Sheets Registration test cases crisply on mobile without switching windows` |
| **s10** | Walkthrough 2: User Login Sheet & RTM Check | Write 3 complete Login Test Cases in Google Sheets format (`REQ-LOG-01`, `02`) + live RTM coverage check | `TC-LOG-01` (`Pass@123`, P0), `TC-LOG-02` (`Wrong@123`, P1), `TC-LOG-03` (5 failed attempts, P1) + `3/3 REQ` audit | Steps 4 | ~95 w · ~50 s | Coded **Google Sheets Table + RTM Audit Footer** (3 Login rows + Step 4 coverage check) | `shape=structured sheet rows plus coverage verification; form=sheet table; why=completes the Login Google Sheets walkthrough and proves 100% RTM & priority balance` |
| **s11** | ঝালাই (Recap) | Lock in the 4 core takeaways with zero next-video teaser | Complete Farhan Login & Registration journey summary | Autoplay (0) | ~82 w · ~44 s | Coded (`RecapGrid` — 4 cards + closing punchline) | `shape=equal independent items; form=cards; why=recap stays simple` |

- **Total Slides:** 11
- **Target Word Range:** ~980–1,030 words (~9–10 minutes with click pauses and slow Junior interview callouts)
- **`[MISSING]` items:** None (all facts sourced strictly from `STUDY_3_SCRIPT_READY_NOTES.md`).
- **Visual Form Check §4 Balance Audit:**
  - Special-form content slides: 3 out of 9 content slides (**s03** Annotated Blueprint Breakdown, **s06** 2×2 Risk Matrix with Labelled Axes, **s08** Bidirectional RTM Connector Mapping) = **33.3%** (exact 1/3 target!). (`s09`–`s10` are the curriculum's structured Google Sheets deliverable.)
  - Max special forms per slide: 1.
  - Max consecutive special-form slides: 1 (`s03`, `s06`, `s08` are never back-to-back).
  - Hero (`s01`) and Recap (`s11`): simple.
  - Circular/Wheel slides: None (0 wheel slides).

---

## Repeats Found (Duplicate-Content Check)

1. **`TC-LOG-03` (5 failed login attempts → 15-min lock) in Idea 2 vs Walkthrough Part 2:**
   - **Decision:** Keep both because each adds distinct teaching value — **s03** dissects all 6 individual attributes inside `TC-LOG-03` (Preconditions vs Steps vs measurable Expected Result), while **s10** puts `TC-LOG-03` as Row 3 in the full 3-row Login Google Sheet alongside `TC-LOG-01` and `TC-LOG-02` to complete the suite and verify `REQ-LOG-02`.
2. **RTM mapping (`REQ-REG-01`, `REQ-LOG-01`, `REQ-LOG-02`) in Idea 6 vs Walkthrough Part 3:**
   - **Decision:** Keep the full visual RTM connector map on **s08**, and merge Walkthrough Part 3 into a concise Step 4 coverage audit bar at the bottom of **s10** (`3/3 REQ Covered · 2 P0 / 3 P1 / 1 P2`) — zero duplicate RTM tables.
3. **Priority worked examples (`P0`–`P3`) in Idea 4 vs Walkthrough sheets (`s09`–`s10`):**
   - **Decision:** Explain the `Business Impact × Likelihood` formula exclusively on **s06**, and apply the resulting `P0`/`P1`/`P2` badges cleanly inside the sheet rows on **s09**–**s10** without re-teaching the formula.
4. **Mental Model Diagram vs Recap:**
   - **Decision:** Keep summary strictly on **s11** (`RecapGrid`); no mid-deck recap slide.

---

## LOCK CHECK (Self-Audited After Drafting `LOCKED_SCRIPT.md`)

*(Verified programmatically right after writing `LOCKED_SCRIPT.md` — 0 fixes needed, passed every check on first pass.)*

- **Word count & timing:** Every slide between 80 and 96 words (all inside 60–110 target, well under 120 hard cap): `s01:90, s02:85, s03:92, s04:86, s05:86, s06:93, s07:92, s08:89, s09:80, s10:80, s11:96`. Total **969 spoken words** (~8.8–9.7 min with click pauses and slow interview callouts).
- **Consistent spelling:** `Farhan`, `Biryani`, `rahim@test.com`, `Pass@123`, `Wrong@123`, `karim@test.com`, `Strong@123`, `1234`, `REQ-REG-01`, `REQ-LOG-01`, `REQ-LOG-02`, `TC-REG-01`–`03`, `TC-LOG-01`–`03`, `P0`, `P1`, `P2`, `P3`, `RTM`, `5th`, `15 মিনিট` spelled identically everywhere.
- **`[MISSING]` left:** None.
- **One idea per slide:** Verified across `s01`–`s11`.
- **Easy-Bangla scan (`voice-guide.md` §2):** Programmatically scanned — **0** bookish Bangla words, **0** formal ordinals (`এক নম্বর / দুই নম্বর / তিন নম্বর / চার নম্বর` and `5th` used consistently).
- **One-way teaching & forbidden terms:** **0** viewer-interaction phrases (`pause`, `try it yourself`, `comment`, `homework`, `quiz`, `feedback`), **0** mentions of `VS Code`, `browser`, `demo app`, `switch`, and **0** next-video teasers (AGENTS rules 11, 12, 13).
- **Step count match:** Exact 100% match between `Steps N` in the plan table and `[CLICK → step N]` cues in `LOCKED_SCRIPT.md` on all 11 slides (`s01:0, s02:2, s03:3, s04:2, s05:4, s06:4, s07:3, s08:3, s09:3, s10:4, s11:0`).

---

## Stage 3 Build Plan (Concrete Plan for Future Stage 5 — DO NOT BUILD YET in `auto` Mode)

### Exact Files to Create / Modify (when user approves Stage 5)
- **Create slide components (`src/components/slides/deck09_test_cases/`):**
  - `shared.tsx` (deck image helper & reusable sheet/badge primitives using CSS variables only)
  - `Slide01.tsx` … `Slide11.tsx` (`"use client"`, built on `SlideShell`, CSS variables only, Lucide `<Icon>`/`<IconBadge>` only, motion from `~/lib/motion`, safe area `x: 100–1820`, `y: 72–940`, content fill ≥ 80%)
  - `index.ts` (barrel exports for `Slide01`–`Slide11`)
- **Create deck manifest & script (`src/decks/09_writing_test_cases_template_priority_traceability/`):**
  - `meta.ts` (deck metadata, slug `09_writing_test_cases_template_priority_traceability`, tags, slide count `11`)
  - `deck.ts` (< 150 lines, `stepCount` matching `Steps`, `initialStep: 0` for all stepped slides)
  - `script.ts` (converted from `LOCKED_SCRIPT.md` using AGENTS rule 15 markup: `{click}` count = `stepCount`, `**amber**` highlights)
- **Modify registries & progress docs (Stage 5 only):**
  - `src/decks/index.ts` (register `meta09`, `deckRegistry`, and `scriptRegistry`)
  - `docs/VIDEO_PROGRESS.md` & `docs/PROJECT_BLUEPRINT.md`

### Circular / Wheel Mode Decision
- **None:** Zero circular/wheel slides in this deck (no repeating lifecycle loop in M02 V03).

### Slide-by-Slide Concrete Build Table

| # | Component | Archetype | Title + Bangla Subtitle | Steps | Visual | Form | Overlay Labels (Image Slides) |
|---|---|---|---|---:|---|---|---|
| 01 | `Slide01.tsx` | `HeroTitle` | Writing Test Cases: Template, Priority & RTM · *ভাসা-ভাসা নোট না, exact recipe card-এর মতো repeatable Test Case* | 0 | `d09_s01_1.png` (≥1280px) | Hero with image | `"Exact Recipe Card · কতটুকু মশলা, কোন ধাপ"` · `"Test Case Blueprint · Login ও Registration"` |
| 02 | `Slide02.tsx` | `ConceptSplit` | Professional Test Case-এর ৩টা Zone · *যেকোনো QA চালিয়ে যেন ঠিক একই Pass/Fail result পায়* | 2 | `d09_s02_1.png` (≥1280px) | Split (before/after) | `"Vague 1-Line Note · অন্য QA চালাতে পারে না"` · `"3-Zone Blueprint · Identity · Setup · Expected"` |
| 03 | `Slide03.tsx` | `BugReportMonospace` *(Closest fit)* | ৬টা Essential Attribute (`TC-LOG-03`) · *Login 5-attempt lockout দিয়ে প্রতিটা field হাতে-কলমে* | 3 | Coded (Annotated Test Case Blueprint) | **Annotated Blueprint Breakdown** | — |
| 04 | `Slide04.tsx` | `ComparisonSplit` | Positive বনাম Negative Test Case · *Valid flow-এর সাথে ভুল input-এ ঠিক বাধা দেওয়াও check করতে হয়* | 2 | `d09_s04_1.png` (≥1280px) | Split (analogy) | `"Positive (Happy Path) · Pass@123 → /dashboard (PASS)"` · `"Negative (Invalid) · Wrong@123 Blocked → Expected Error = PASS!"` |
| 05 | `Slide05.tsx` | `Matrix2x2` | Clean Test Case লেখার ৪টা Best Practice · *ছোট, স্বাধীন, clear, আর UI-বদলেও টিকে থাকে এমন লেখা* | 4 | Coded (4 rule cards + Lucide icons) | Cards (2×2) | — |
| 06 | `Slide06.tsx` | `Matrix2x2` | Priority ঠিক করা: Impact × Likelihood · *Release-এর আগে সময় কম থাকলে কোন Test Case আগে চালাব?* | 4 | Coded (2×2 Risk Grid + X/Y Axes) | **2×2 Risk Matrix with Axes** | — |
| 07 | `Slide07.tsx` | `ThreeColumn` | Test Case Maintenance: Suite-কে Alive রাখা · *Product-এর নিয়ম বদলালে Test Case-ও বদলায়* | 3 | Coded (3 action cards + Lucide icons) | Cards (3 columns) | — |
| 08 | `Slide08.tsx` | `ConceptSplit` *(Closest fit)* | Requirements Traceability Matrix (RTM) · *`REQ ↔ TS ↔ TC` link থাকলে ১ নজরে Coverage ও ২ সেকেন্ডে Impact* | 3 | Coded (3-col SVG connector lines) | **Bidirectional Connector Mapping** | — |
| 09 | `Slide09.tsx` | `ThreeColumn` *(Closest fit)* | Walkthrough 1: User Registration Test Cases · *Google Sheets standard template-এ Farhan-এর ৩টা Registration case* | 3 | Coded (Google Sheets Registration table) | Sheet Table | — |
| 10 | `Slide10.tsx` | `ThreeColumn` *(Closest fit)* | Walkthrough 2: User Login Test Cases ও Live RTM Check · *Login-এর ৩টা case আর পুরো suite-এর coverage ও priority balance* | 4 | Coded (Google Sheets Login table + RTM audit bar) | Sheet Table | — |
| 11 | `Slide11.tsx` | `RecapGrid` | ৪টা কথা মনে রাখো · *Farhan-এর Recipe Card থেকে আজকের ঝালাই* | 0 | Coded (4 cards + punchline, autoplay) | Cards (RecapGrid) | — |

### Stage 5 Verification Plan
1. Confirm `d09_s01_1.png`, `d09_s02_1.png`, and `d09_s04_1.png` exist in `public/slides/09_writing_test_cases_template_priority_traceability/`.
2. Run `pnpm typecheck` and `pnpm lint`; verify zero hardcoded hex, `~/` imports only, Lucide icons only, zero `console.log`.
3. Render all 11 slides at 1920×1080 and measure: fill ≥ 80% of free area (`y: 195–940`), top/bottom gap balanced within ±30px, zero overflow below `y: 940`, crisp Bangla rendering, theme switch check (`T`).
4. Run `step_6_slide_review_prompt.md` WHAT'S OFF + `visual_form_check.md` §6 self-review + grep check for forbidden words.
