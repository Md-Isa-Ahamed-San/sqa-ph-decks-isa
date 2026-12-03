# Script Plan & Build Plan — M02 V01: Requirements Analysis & User Stories

> **Slug:** `07_requirements_analysis_user_stories` · **Deck:** `07` · **Target Length:** 8–10 minutes (10 slides, ~920 words, ~7.5–8.5 min at ~115 wpm spoken pace).
> **Running Story & Character:** **Tanvir** (Junior QA engineer) — Tailor analogy → analyzing our Login feature (`rahim@test.com`, `Pass@123`, `Wrong@999`, 5 failed tries → 15 min lock).
> **Practical Break:** None (all walkthrough steps shown inside slides per AGENTS rule 11; no Switch Cue Slide).
> **No Next-Video Teaser:** Ends with recap only (AGENTS rule 12 overrides `step_2` rule 6).

---

## Step A: Slide Plan Table

| Slide | Title | Teaching goal (1 line) | Story / analogy / example used | Reveal Mode | Est. words & sec | Visual | Form check |
|---|---|---|---|---|---|---|---|
| **s01** | Hook — Requirements Analysis & User Stories | Show why vague instructions create wrong results before coding starts | Tanvir's tailor story ("সুন্দর, comfortable শার্ট, তাড়াতাড়ি") → Tanvir's Login requirement | Autoplay (0) | ~90 w · ~45 s | AI image (`d07_s01_1.png`) | `shape=the hook story; form=hero with image; why=opener stays simple` |
| **s02** | Requirements Analysis & Shift-Left | Define Requirements Analysis, Test Basis, and why fixing a doc early beats late rework | Tanvir reading the Login doc before Dev writes code | Steps 2 | ~88 w · ~45 s | AI image (`d07_s02_1.png`) | `shape=two sides (doc fix vs post-code fix); form=split; why=contrasts early clarity against late rework` |
| **s03** | Functional vs Non-Functional Requirements | Separate what Login does from how well it must perform (with measurable targets) | Login: `rahim@test.com`/`Pass@123` → Dashboard, `Wrong@999` → error vs ৩ সেকেন্ড load & masked password | Steps 2 | ~86 w · ~45 s | Coded (2 split panels + Lucide icons, `.reveal`/step) | `shape=two sides; form=split; why=two parallel halves of the same Login requirement` |
| **s04** | Finding Unclear & Missing Details | Teach the 4-question lens to catch vague words and missing paths (not a bug yet, a question) | Raw vague Login text (`quickly`, `strong password`, `too many`, `clear error`) | Steps 4 | ~98 w · ~50 s | Coded (`Matrix2x2` 4-lens cards + red-flag quote strip) | `shape=equal independent items; form=cards (2x2 grid); why=four independent checks on the same requirement, no fixed order` |
| **s05** | Anatomy of a User Story | Break a User Story into `As a` (Role), `I want` (Action), and `So that` (Value) | Login User Story: registered user → log in with email & password → safely access dashboard | Steps 3 | ~92 w · ~48 s | Coded **Tree / Branching Diagram** (SVG connectors from 1 story to 3 parts) | `shape=breakdown or parts of one thing; form=tree or branching diagram; why=one Login User Story splits cleanly into Role, Action, and Value` |
| **s06** | User Story vs Acceptance Criteria | Contrast high-level User Story with testable Acceptance Criteria (+ Junior interview callout by mouth) | Login Story (big picture) vs Login AC (exact Done checklist + 3 QA checks) | Steps 2 | ~92 w · ~48 s | AI image (`d07_s06_1.png`) | `shape=two sides; form=split; why=contrasts high-level User Story against testable Acceptance Criteria` |
| **s07** | Given-When-Then (BDD Format) | Show how Given-When-Then structures clear state, action, and observable outcome | Login GWT: valid login (`Pass@123`) & 5th failed try (`Wrong@999` → ১৫ মিনিট lock) | Steps 3 | ~98 w · ~50 s | Coded **ProcessLane** (3 sequential cards `Given` → `When` → `Then` with drawn arrows) | `shape=ordered steps, each with a note; form=lane of 3; why=Given -> When -> Then is strictly sequential (state -> action -> outcome)` |
| **s08** | Walkthrough 1: Sample User Story US-101 | Read sample story US-101 and spot the 3 hidden vague/missing places on the ticket | US-101 Login User Story + 3 draft AC lines from PO | Steps 3 | ~85 w · ~44 s | Coded **Annotated Ticket Card** (`BugReportMonospace`-style card with gap markers) | `shape=A maps to B (story lines map to hidden gaps); form=annotated ticket card with markers; why=students need to see exact vague lines highlighted directly on the story` |
| **s09** | Walkthrough 2: 5 Questions for the Team | Turn US-101 gaps into 5 concrete questions, route to PO/Designer/Dev, and log in ticket | Tanvir's 5 questions (count, unlock, error text, empty/uppercase/space, locked + valid `Pass@123`) + Requirement Analysis Notes | Steps 5 | ~105 w · ~55 s | Coded (5 numbered question rows with stakeholder tags + golden rule footer) | `shape=equal independent items; form=cards (5 rows); why=five parallel team questions, each paired with who to ask` |
| **s10** | ঝালাই (Recap) | Lock in the 4 core takeaways with no next-video teaser | Complete Tanvir Login journey summary | Autoplay (0) | ~78 w · ~40 s | Coded (`RecapGrid` 4 cards + punchline) | `shape=equal independent items; form=cards; why=recap stays simple` |

- **Total Slides:** 10
- **Total Verified Words:** 883 spoken words (s1: 82, s2: 78, s3: 75, s4: 90, s5: 84, s6: 97, s7: 84, s8: 98, s9: 106, s10: 89 — every slide within 60–110 words)
- **Total Estimated Time:** ~7.5 to 8.5 minutes (fits 8–10 min target smoothly with click pauses and slow interview callouts)
- **`[MISSING]` items:** None (all facts sourced from `STUDY_3_SCRIPT_READY_NOTES.md`).
- **Visual Form Check §4 Balance Audit:**
  - Special-form slides: 3 out of 8 content slides (**s05** Tree, **s07** ProcessLane, **s08** Annotated Ticket with gap markers) = **37.5%** (~1/3 target).
  - Max special forms per slide: 1.
  - Max consecutive special-form slides: 2 (s07–s08).
  - Hero (s01) and Recap (s10): simple.
  - Circular/Wheel slides: None (0 wheel slides).

---

## Repeats Found (Duplicate-Content Check)

1. **Vague Login phrases in Idea 3 vs Walkthrough US-101:** Both mention `"too many failed tries"` and `"error message"`.
   - **Decision:** Keep the general 4-Question Lens on **s04** (highlighting red-flag word types like `quickly`, `strong`, `too many`, `clear`), and reserve the full **US-101** ticket and its exact 3 draft AC lines for **s08–s09** where Tanvir derives the 5 questions.
2. **Functional vs Non-Functional (covered as Testing Types in M01 V06 vs Requirement Types here):**
   - **Decision:** Keep on **s03** strictly as *reading two types of requirement lines* (what Login does vs measurable target), without repeating M01 V06's testing-type list.
3. **Idea 7 (Who to ask + Requirement Analysis Notes) vs Walkthrough (5 Questions):** Both list questions + stakeholder owners (PO / Designer / Dev).
   - **Decision:** Merge Idea 7's stakeholder routing and the "write it back on the ticket" golden rule directly into **s09** alongside the 5 Walkthrough questions. Zero duplicate tables.
4. **Mental Model Diagram vs Recap:**
   - **Decision:** Keep summary strictly on **s10** (`RecapGrid`); no mid-deck recap slide.

---

## LOCK CHECK (Self-Audited After Drafting `LOCKED_SCRIPT.md`)

*(Verified programmatically right after writing `LOCKED_SCRIPT.md`; any issue fixed immediately in-place before Stage 3.)*

- **Word count & timing:** Every slide checked within 60–110 spoken words (hard cap 120 words).
- **Consistent spelling:** `Tanvir`, `rahim@test.com`, `Pass@123`, `Wrong@999`, `৫ বার`, `১৫ মিনিট`, `৩ সেকেন্ড`, `US-101`, `User Story`, `Acceptance Criteria`, `Given-When-Then`, `Dashboard`, `Login`, `PO`, `Test Basis`, `Shift-Left` spelled identically everywhere.
- **`[MISSING]` left:** None.
- **One idea per slide:** Verified across s01–s10.
- **Easy-Bangla scan (`voice-guide.md` §2):** Scanned programmatically — 0 bookish Bangla words, 0 formal ordinals (`দ্বিতীয়/তৃতীয়/পঞ্চম` replaced with `এক নম্বর/দুই নম্বর` or `5th`).
- **One-way teaching & forbidden terms:** 0 viewer-interaction phrases (`pause`, `try it yourself`, `comment`, `homework`, `quiz`, `feedback`), 0 mentions of `VS Code`, `browser`, `demo app`, `switch`, and 0 next-video teasers (AGENTS rules 11, 12, 13).
- **Step count match:** Exact match between `Steps N` in the plan table and `[CLICK → step N]` cues in `LOCKED_SCRIPT.md` on all 10 slides (s01:0, s02:2, s03:2, s04:4, s05:3, s06:2, s07:3, s08:3, s09:5, s10:0).

---

## Stage 3 Build Plan (Concrete Plan for Future Stage 5 — DO NOT BUILD YET in `auto` Mode)

### Exact Files to Create / Modify (when user approves Stage 5)
- **Create slide components (`src/components/slides/deck07_requirements/`):**
  - `Slide01.tsx` … `Slide10.tsx` (`"use client"`, built on `SlideShell`, CSS variables only, Lucide `<Icon>`/`<IconBadge>` only, motion from `~/lib/motion`, safe area `x: 100–1820`, `y: 72–940`, content fill ≥ 80%)
  - `index.ts` (barrel exports for `Slide01`–`Slide10`)
- **Create deck manifest & script (`src/decks/07_requirements_analysis_user_stories/`):**
  - `meta.ts` (deck metadata, slug `07_requirements_analysis_user_stories`, tags, slide count `10`)
  - `deck.ts` (< 150 lines, `stepCount` matching `Steps`, `initialStep: 0` for all stepped slides)
  - `script.ts` (converted from `LOCKED_SCRIPT.md` using AGENTS rule 15 markup: `{click}` count = `stepCount`, `**amber**` highlights)
- **Modify registries & progress docs (Stage 5 only):**
  - `src/decks/index.ts` (register `meta07`, `deckRegistry`, and `scriptRegistry`)
  - `docs/VIDEO_PROGRESS.md` & `docs/PROJECT_BLUEPRINT.md`

### Circular / Wheel Mode Decision
- **None:** Zero circular/wheel slides in this deck (no lifecycle loop in M02 V01).

### Slide-by-Slide Concrete Build Table

| # | Component | Archetype | Title + Bangla Subtitle | Steps | Visual | Form | Overlay Labels (Image Slides) |
|---|---|---|---|---:|---|---|---|
| 01 | `Slide01.tsx` | `HeroTitle` | Requirements Analysis & User Stories · *Code শুরু হওয়ার আগেই সব কথা clear করার কৌশল* | 0 | `d07_s01_1.png` (≥1280px) | Hero with image | `"Vague Order → ভুল শার্ট"` · `"Unclear Requirement → ভুল Login"` |
| 02 | `Slide02.tsx` | `ConceptSplit` | Code-এর আগেই Requirement Check · *Doc-এ bug ধরা মানে কয়েক মিনিটে fix* | 2 | `d07_s02_1.png` (≥1280px) | Split (before/after) | `"Early Check (Shift-Left) · Doc-এ fix সহজ"` · `"Late Fix · Code শেষ হলে Rework"` |
| 03 | `Slide03.tsx` | `ComparisonSplit` | কী কাজ করবে, আর কেমনভাবে করবে · *Login requirement-এর দুটো আলাদা ভাগ* | 2 | Coded (`CheckCircle2`, `ShieldCheck`) | Split | — |
| 04 | `Slide04.tsx` | `Matrix2x2` | Unclear আর Missing কথা ধরার ৪টা চেক · *Vague শব্দ দেখলেই থেমে প্রশ্ন করো* | 4 | Coded (quote strip + 2×2 cards) | Cards (2×2) | — |
| 05 | `Slide05.tsx` | `ConceptSplit` *(Closest fit)* | User Story-র ৩টা সহজ ভাগ · *User-এর চোখ দিয়ে লেখা ছোট requirement* | 3 | Coded (SVG cubic-Bézier branches) | **Tree / Branching Diagram** | — |
| 06 | `Slide06.tsx` | `ComparisonSplit` | User Story বনাম Acceptance Criteria · *Feature কখন "Done" বলা যাবে তার exact checklist* | 2 | `d07_s06_1.png` (≥1280px) | Split (analogy) | `"User Story · বড় ছবি (কে, কী, কেন)"` · `"Acceptance Criteria · Exact Done Checklist"` |
| 07 | `Slide07.tsx` | `ProcessLane` | Given – When – Then দিয়ে Clear AC · *শুরুর অবস্থা → কাজ → চোখে দেখা result* | 3 | Coded (3 lane cards + drawn SVG arrows) | **ProcessLane (3 steps)** | — |
| 08 | `Slide08.tsx` | `BugReportMonospace` *(Closest fit)* | Sample Story US-101-এ কোথায় Gap? · *PO-র দেওয়া ৩টা Draft AC পড়ে vague জায়গাগুলো ধরি* | 3 | Coded (Jira ticket card + gap connectors) | **Annotated Ticket Card** | — |
| 09 | `Slide09.tsx` | `ThreeColumn` *(Closest fit)* | Team-কে করার ৫টা Sharp প্রশ্ন · *সঠিক মানুষকে জিজ্ঞেস করো, উত্তর ticket-এ লিখে রাখো* | 5 | Coded (5 numbered rows + owner pills) | Cards (5 rows) | — |
| 10 | `Slide10.tsx` | `RecapGrid` | ৪টা কথা মনে রাখো · *Tanvir-এর Login journey থেকে আজকের ঝালাই* | 0 | Coded (4 cards + punchline, autoplay) | Cards (RecapGrid) | — |

### Stage 5 Verification Plan
1. Confirm `d07_s01_1.png`, `d07_s02_1.png`, and `d07_s06_1.png` exist in `public/slides/07_requirements_analysis_user_stories/`.
2. Run `pnpm typecheck` and `pnpm lint`; verify zero hardcoded hex, `~/` imports only, Lucide icons only, zero `console.log`.
3. Render all 10 slides at 1920×1080 and measure: fill ≥ 80% of free area (`y: 195–940`), top/bottom gap balanced within ±30px, zero overflow below `y: 940`, crisp Bangla rendering, theme switch check (`T`).
4. Run `step_6_slide_review_prompt.md` WHAT'S OFF + `visual_form_check.md` §6 self-review + grep check for forbidden words.
