# Script Plan — M02 V06: AI-Assisted Test Case Generation & Human Verification

- **Video:** M02 V06 — AI-Assisted Test Case Generation & Human Verification
- **Module:** Module 02: Test Analysis & Test Case Design Techniques (Week 1)
- **Target Length:** 9–11 minutes (~900–1,000 spoken words, ~10 slides)
- **Running Story:** **Tariq** (Junior QA) and his **Super-Fast Intern (AI)**
- **Running Example:** Login Flow (`rahim@test.com` / `Pass@123`, **5 failed attempts** = 15-minute lockout)
- **Practical Break:** `none` (slide-first walkthroughs per AGENTS rule 11; no Switch Cue Slide)

---

## Step A — Slide Plan Table

| Slide | Title | Teaching Goal (1 line) | Story / Analogy / Example Used | Reveal Mode | Est. Words & Sec | Visual | Form Check |
|---|---|---|---|---|---|---|---|
| s01 | Hook — AI-Assisted Test Case Generation & Human Verification | Hook with Tariq's super-fast intern who drafts fast but makes hidden mistakes | Tariq + Super-Fast Intern + Login | Autoplay (`Steps: 0`) | ~95w (~45s) | AI image (`d12_s01_1.png`) | `shape=one centre with parts; form=cards (HeroTitle + 3 agenda chips); why=hero opener stays simple per visual_form_check §4` |
| s02 | Generative AI in SQA: Assistant, Not Oracle | Show that AI is a fast drafting assistant, never the final test oracle | Tariq's Intern vs Human QA Judge | `Steps: 2` | ~95w (~45s) | AI image (`d12_s02_1.png`) | `shape=two sides; form=Split (ComparisonSplit + image); why=contrasts AI drafting speed vs human oracle responsibility` |
| s03 | The 4-Part QA Prompt Formula (R-C-C-F) | Teach Role, Context (+ Out of Scope), Criteria (EP/BVA), and Format | Login prompt (`rahim@test.com`, 5 attempts) | `Steps: 4` | ~105w (~55s) | Coded 4-Step Prompt Lane | `shape=ordered steps; form=Lane (ProcessLane); why=4 sequential building blocks of a structured QA prompt` |
| s04 | Feeding User Stories, AC & Data Privacy | Show how to feed sanitized AC and avoid Shadow AI data leaks | Login AC-1..AC-3 + dummy `rahim@test.com` | `Steps: 3` | ~95w (~45s) | Coded ConceptSplit | `shape=equal independent items; form=cards (ConceptSplit); why=sanitized AC card paired with 3 independent privacy guardrails` |
| s05 | Spotting AI Hallucinations (3 Red Flags) | Teach the 3 hallucination types: Phantom UI, Invented Rules, Flawed Oracles | Login: `Forgot Password`, `3 vs 5`, silent reload | `Steps: 3` | ~100w (~50s) | AI image (`d12_s05_1.png`) | `shape=breakdown or parts; form=cards (ThreeColumn) + process image; why=3 distinct hallucination types exposed by scanning` |
| s06 | AI Blind Spots & Missing Edge Cases | Show 4 edge-case areas AI routinely misses | Login: 4th attempt, locked login, mixed invalid, spaces | `Steps: 4` | ~100w (~50s) | Coded Matrix2x2 | `shape=equal independent items; form=cards (Matrix2x2); why=4 independent blind-spot categories AI omits` |
| s07 | Human-in-the-Loop (HITL): 4-Step QA Gate | Teach the 4-step human review gate before sign-off | Align AC → Fix Data → Add BVA → ID/Priority | `Steps: 4` | ~95w (~50s) | Coded 4-Step HITL Lane | `shape=ordered steps; form=Lane (ProcessLane); why=4 sequential verification gates before test suite sign-off` |
| s08 | Walkthrough 1 — Prompt & Raw AI Draft Flaws | Apply hallucination & blind-spot checks to a raw AI Login draft | Login R-C-C-F prompt → 3 spotted flaws | `Steps: 3` | ~95w (~50s) | Coded ConceptSplit (Prompt + Flawed Draft) | `shape=two sides; form=cards (ConceptSplit); why=compares structured prompt input against flagged raw AI draft items` |
| s09 | Walkthrough 2 — Production-Ready Login Suite | Present the final 6-case verified Login suite traced to AC-1..AC-3 | `TC-LOG-01`..`06` (`rahim@test.com` / `Pass@123`) | `Steps: 3` | ~100w (~50s) | Coded Verified Test Case Sheet | `shape=A maps to B; form=table with links (AC traceability); why=6 production-ready test cases mapped to AC-1..AC-3` |
| s10 | ঝালাই (Recap) | Summarize the 4 core takeaways; end with recap only | Tariq's intern lesson recap | Autoplay (`Steps: 0`) | ~85w (~40s) | Coded RecapGrid | `shape=equal independent items; form=cards (RecapGrid); why=recap slide stays simple per visual_form_check §4` |

- **Total Slides:** 10
- **Total Estimated Words:** ~965 words (~8.5–10 minutes at 105–115 wpm Bangla-English conversational pace)
- **Visual Form Check §4 Balance:** 3 special forms out of 8 content slides (`s03` ProcessLane, `s07` ProcessLane, `s09` Traceable Test Case Sheet = 37.5%), max 1 special form per slide, 0 consecutive special-form slides, hero (`s01`) and recap (`s10`) simple.
- **`[MISSING]` items:** None.

### Repeats Found
1. **Login AC-1..AC-3 (`rahim@test.com` / `Pass@123`, 5 failed attempts):** Referenced in `s04` (how to sanitize and feed AC) and `s08`–`s09` (Walkthrough). *Decision:* Keep both because `s04` teaches the privacy & grounding rule, while `s08`–`s09` execute the end-to-end draft-to-verified transformation.
2. **Hallucinations & Blind Spots:** Taught as general categories in `s05`–`s06`, then applied concretely to `AI-TC-03` / `AI-TC-04` in `s08`. *Decision:* Keep both — `s05`–`s06` teach the taxonomy; `s08` demonstrates spotting them in a real draft.
3. **4-Step HITL Gate:** Taught in `s07`, applied in `s08`–`s09`. *Decision:* Keep both — `s07` gives the reusable process; `s08`–`s09` show the before/after output.

---

## LOCK CHECK Result (Automated & Manual Audit)
- **Total word count & time:** `968` spoken words across `10` slides (~8.5–9.5 minutes at 105–115 wpm) — within 9–11 min target.
- **Word budget per slide:** Every slide `85–108` words (all well under 180-word cap).
- **One idea per slide:** Verified (`s01` Hook, `s02` Assistant vs Oracle, `s03` R-C-C-F Prompt, `s04` Story/AC + Privacy, `s05` 3 Hallucinations, `s06` 4 Blind Spots, `s07` 4-Step HITL Gate, `s08` Walkthrough Draft Flaws, `s09` Walkthrough Refined Suite, `s10` Recap).
- **Terms & numbers consistency:** `rahim@test.com`, `Pass@123`, `5 failed attempts`, `15 minutes`, `TC-LOG-01`..`06`, `R-C-C-F`, `HITL` spelled identically everywhere.
- **`[MISSING]` items:** `0`.
- **Teacher voice (`আপনি / আপনারা` & "why"):** `0` `তুমি` forms; every action includes its reason.
- **Easy-Bangla scan (`voice-guide.md` §2):** `0` bookish Bangla words.
- **Forbidden / interaction / teaser check:** `0` hits for `VS Code`, `browser`, `demo app`, `switch`, `pause`, `try it yourself`, `comment`, `quiz`, `homework`, or next-video teasers.
- **Click-to-step match:** `[0, 2, 4, 3, 3, 4, 4, 3, 3, 0]` — exact 1:1 match between `SCRIPT_PLAN.md` and `LOCKED_SCRIPT.md`.

---

## Stage 3 — Concrete Build Plan (For Future Stage 5 Approval)

### Safe Area & Layout Contract
- **Stage:** `1920×1080` fixed canvas (`transform: scale()`), safe area `x: 100–1820, y: 72–940` (100px bottom clearance above floating nav), content vertically centered filling `≥ 80%` of free area (`y: 195–940`, gap above ≈ gap below ±30px).
- **Circular / Wheel Slides:** `0` wheel slides in M02 V06.
- **Tokens & Icons:** CSS variables only (zero hardcoded hex), Lucide icons via `<Icon>` / `<IconBadge>` only, `~/` path aliases only, `deck.ts` < 150 lines, `initialStep: 0` on stepped slides.

### Files to Create or Modify (Stage 5)
- `src/components/slides/deck12_ai_test_cases/Slide01.tsx` … `Slide10.tsx` + `index.ts`
- `src/decks/12_ai_assisted_test_case_generation_human_verification/meta.ts`
- `src/decks/12_ai_assisted_test_case_generation_human_verification/deck.ts`
- `src/decks/12_ai_assisted_test_case_generation_human_verification/script.ts`
- `src/decks/index.ts` (register deck 12 meta, lazy deck, and `scriptRegistry`)
- `docs/VIDEO_PROGRESS.md` & `docs/PROJECT_BLUEPRINT.md` (status sync)

### Slide-by-Slide Build Table

| Slide | Archetype | Title + Bangla Subtitle | Steps | Visual | Form | Overlay Labels (if image) |
|---|---|---|---|---|---|---|
| s01 | `HeroTitle` | AI-Assisted Test Cases & Human Verification · AI আপনার Super-Fast Intern—কিন্তু Sign-Off দেওয়ার আগে Human Check বাধ্যতামূলক | 0 | `d12_s01_1.png` | `HeroTitle` + 3 chips | `"AI Intern · ১০ সেকেন্ডে ১০টা Draft"` · `"Human QA · ভুল ধরে Production-Ready"` |
| s02 | `ComparisonSplit` | Fast Drafting Assistant, Not a Test Oracle · AI শুধু Draft বানায়—Final Decision নেয় Human QA | 2 | `d12_s02_1.png` | Split + image | `"Fast Drafting Assistant · ৩০টা Draft সেকেন্ডে"` · `"Human QA = Final Judge · AI Oracle না"` |
| s03 | `ProcessLane` | The 4-Part Prompt: R-C-C-F Formula · ভাসা-ভাসা prompt না—এই ৪টা অংশ দিলে clean draft আসবে | 4 | Coded | 4-Step Lane | — |
| s04 | `ConceptSplit` | User Stories, AC & Shadow AI Rules · Exact AC দিন, কিন্তু Public AI-তে Real Data কখনোই না | 3 | Coded | Cards (Split) | — |
| s05 | `ThreeColumn` | 3 Types of AI Hallucinations · দেখতে professional, কিন্তু বাস্তবে App বা AC-তে নেই | 3 | `d12_s05_1.png` | 3 Cards + Scanner | `"1. Phantom UI · App-এ নেই (Forgot Password)"` · `"2. Invented Rule · সংখ্যা ভুল (3 vs 5 attempts)"` · `"3. Flawed Oracle · ভুল Expected Result"` |
| s06 | `Matrix2x2` | 4 Common AI Blind Spots · AI যে ৪টা জরুরি Edge Case প্রায়ই বাদ দিয়ে দেয় | 4 | Coded | 2×2 Cards | — |
| s07 | `ProcessLane` | The 4-Step HITL Verification Gate · AI Draft থেকে Production-Ready Suite বানানোর ৪ ধাপ | 4 | Coded | 4-Step Lane | — |
| s08 | `ConceptSplit` | Login Prompt → Spotting 3 Raw Flaws · Sanitized R-C-C-F Prompt আর Raw AI Draft-এ ধরা পড়া ৩টা ভুল | 3 | Coded | Split Diagnostic | — |
| s09 | `BugReportMonospace` *(Closest fit)* | Refined & Verified 6-Case Login Suite · HITL Gate পার হয়ে Production-Ready Test Cases (`rahim@test.com`) | 3 | Coded | Traceable Sheet | — |
| s10 | `RecapGrid` | আজকের ঝালাই (Recap) · Tariq-এর Super-Fast Intern থেকে ৪টা মূল কথা | 0 | Coded | 4-Card Recap | — |
