# Script Plan — M02 V05: Decision Table & State Transition Testing

## Step A: Slide Plan Table

| Slide | Title | Teaching Goal (1 line) | Story / Example Used | Reveal Mode | Est. Words & Sec | Visual | Form Check |
|---|---|---|---|---|---|---|---|
| s1 | Hook — Decision Table & State Transition | Grab curiosity with Sadia's café combo rules and un-cancellable cooking order, then introduce both techniques. | Sadia's café counter & order desk | Autoplay (Steps 0) | ~98w (~50s) | AI image (`d11_s01_1.png` — café combo + order flow visual) | `shape=the hook story; form=hero with image; why=opener stays simple` |
| s2 | Why Single-Field Testing Isn't Enough | Show why EP/BVA miss multi-condition rules and state-dependent history. | `rahim@test.com` Checkout & `5 failed attempts` Login | Steps 2 | ~95w (~48s) | AI image (`d11_s02_1.png` — single-field vs multi-condition & state history split) | `shape=two sides (single field vs multi-condition & history); form=split; why=contrasts what EP/BVA handle against what they miss` |
| s3 | Decision Table Anatomy (`2^N`) | Explain Conditions, Actions, Rules, `2^N` formula (not `2×N`), and the `Y/N` fill pattern. | `C1/C2/C3` (`2^3 = 8` rules) | Steps 3 | ~102w (~52s) | Coded (`ConceptSplit` + `Y/N` pattern card) | `shape=breakdown of a decision table; form=cards; why=three equal parts (Conditions, Actions, Rules) plus 2^N rule` |
| s4 | Collapsing Rules with Don't-Care (`-`) | Teach how to merge identical-action columns using `-` (Don't-Care) and warn against over-collapsing. | Generic `Cart < 1000 + No Coupon` (`Member Y/N` → `-`) | Steps 3 | ~98w (~50s) | Coded special form (**Collapsible Decision Table Grid**) | `shape=A maps to B (table with merging columns); form=decision table grid; why=shows column collapse with '-' visually so students can redraw it` |
| s5 | State Transition Basics (4 Parts) | Introduce State, Input/Event, Transition, and Output using Sadia's café order + Login lockout. | Sadia's `Ordered → Cooking → Ready → Served` & `5 failed attempts → Locked` | Steps 2 | ~100w (~50s) | AI image (`d11_s05_1.png` — 4-stage café order flow with blocked cancel at Cooking) | `shape=steps over time (4 building blocks); form=image with overlay chips; why=students need to see state flow and blocked transition before formalizing` |
| s6 | State Diagram vs State Table | Contrast valid-only Diagrams with State Tables that expose hidden Invalid Transitions (and API-level risk). | `Shipped + Cancel` UI hidden vs backend risk | Steps 2 | ~98w (~50s) | Coded (`ComparisonSplit`: Diagram vs State Table) | `shape=two sides (diagram vs state table); form=split; why=directly contrasts valid-path view against full-grid invalid-transition detection` |
| s7 | Walkthrough 1 — Checkout Discount Decision Table | Build the collapsed 6-rule Decision Table (`TC-DT-01`–`06`) for `rahim@test.com` Checkout Discount. | `rahim@test.com` Checkout (`Member`, `Cart >= 1000`, `Coupon`) | Steps 3 | ~105w (~54s) | Coded special form (**Discount Decision Table Matrix**) | `shape=A maps to B (conditions to discount actions); form=decision table matrix; why=walkthrough builds the exact 6-rule table step by step` |
| s8 | Walkthrough 2 — Order Status State Diagram | Build the 5-state Order Status diagram (`Pending` to `Delivered`/`Cancelled`) and spot 4 blocked Invalid Transitions. | `rahim@test.com` Order Status (`Pending`, `Confirmed`, `Shipped`, `Delivered`, `Cancelled`) | Steps 3 | ~105w (~54s) | Coded special form (**State Transition Diagram + Blocked Chips**) | `shape=ordered states with branches & blocks; form=state transition diagram; why=node-and-arrow diagram lets beginners trace valid paths and blocked exits` |
| s9 | Choosing the Right Black-Box Technique | Summarize when to pick EP/BVA vs Decision Table vs State Transition on one feature. | `rahim@test.com` Demo App (`Password`, `Discount`, `Order`) | Steps 3 | ~92w (~46s) | Coded (`ThreeColumn` cards) | `shape=equal independent items (3 techniques); form=cards; why=three parallel technique cards map cleanly to feature types` |
| s10 | ঝালাই (Recap) | Recap the 4 core takeaways clearly with zero next-video teaser. | Sadia's café + `rahim@test.com` Checkout | Autoplay (Steps 0) | ~90w (~45s) | Coded (`RecapGrid` 4 cards + punchline) | `shape=recap summary; form=cards; why=recap slides stay simple per balance rules` |

- **Total Slides:** 10
- **Total Estimated Words:** ~983 words
- **Total Estimated Time:** ~9.5–10 minutes (matches 9–11 min target)
- **`[MISSING]` Items:** None
- **Balance Check (`visual_form_check.md` §4):**
  - Content slides (`s2`–`s9`): 8 slides.
  - Special-form slides: `s4` (Collapsible Decision Table Grid), `s7` (Discount Decision Table Matrix), `s8` (State Transition Diagram) = **3 / 8 (37.5%)**, right at ~1/3!
  - Max consecutive special-form slides: `2` (`s7`, `s8`), never > 2.
  - Hero (`s1`), Recap (`s10`), and ThreeColumn (`s9`) stay simple.

### Repeats Found
1. **Discount Decision Table (`s3` vs `s4` vs `s7`):** Could repeat the same `rahim@test.com` Discount table across anatomy, collapsing, and walkthrough. **Decision:** Keep `s3` on abstract `C1/C2/C3` (`2^3 = 8` Y/N pattern), `s4` on the 2-column merge rule (`Cart < 1000 + No Coupon` → `-`), and `s7` as the full 6-rule `TC-DT-01`–`TC-DT-06` Checkout Discount walkthrough. No two slides repeat the same table.
2. **Order Status Flow (`s5` vs `s8`):** Both talk about order stages. **Decision:** Keep `s5` on Sadia's café order (`Ordered → Cooking → Ready → Served`) + Login `5 failed attempts → Locked` to teach the 4 building blocks, and `s8` on the Demo App E-Commerce Order Status (`Pending → Confirmed → Shipped → Delivered / Cancelled`) + 4 Invalid Transitions.

---

## LOCK CHECK (on `LOCKED_SCRIPT.md`)
- **Total words & time:** 984 spoken words across 10 slides (~9.5 minutes at ~105–115 wpm), inside the 9–11 min target.
- **Per-slide word range:** 89–106 words per slide (every slide well inside 80–160, zero slides > 180 words).
- **Spelling consistency:** `Decision Table`, `State Transition`, `Don't-Care`, `Sadia`, `rahim@test.com`, `Pending`, `Confirmed`, `Shipped`, `Delivered`, `Cancelled`, `TC-DT-01`–`TC-DT-06` spelled identically across all slides.
- **`[MISSING]` items:** 0.
- **One idea per slide:** Verified — each of s1–s10 carries a single clear teaching goal.
- **Teacher style (`আপনি / আপনারা / আমরা`, no `তুমি`, no bare commands):** Verified — `তুমি` count = 0; every action includes the *why*.
- **Easy-Bangla check (`voice-guide.md` §2):** Scanned for all avoided bookish words (`প্রত্যাশিত`, `সিদ্ধান্ত`, `ঝুঁকি`, `যাচাই`, `সাধারণত`, `সংক্ষেপে`, `গুরুত্বপূর্ণ`, `পরিবর্তন`, `উদাহরণ`, `পদ্ধতি`, `ধারণা`, `অস্পষ্ট`, `পূরণ হওয়া`, `শর্ত`, `সীমা`, `সংজ্ঞা`, `হুবহু`, `প্রথম`, `দ্বিতীয়`, `তৃতীয়`, etc.) → **0 hits**.
- **Forbidden phrases check:** 0 hits for "pause", "try it yourself", "comment", "homework", "quiz", "feedback", "VS Code", "browser", "demo app", "switch", or next-video teasers.
- **`Steps N` vs `[CLICK → step N]` exact match:**
  - s1: `0` steps (`0` clicks)
  - s2: `2` steps (`2` clicks)
  - s3: `3` steps (`3` clicks)
  - s4: `3` steps (`3` clicks)
  - s5: `2` steps (`2` clicks)
  - s6: `2` steps (`2` clicks)
  - s7: `3` steps (`3` clicks)
  - s8: `3` steps (`3` clicks)
  - s9: `3` steps (`3` clicks)
  - s10: `0` steps (`0` clicks)
  — **100% match!**

---

## Stage 3 Build Plan (for Stage 5)
- **Files to Create:**
  - `src/components/slides/deck11_dt_stt/Slide01.tsx` … `Slide10.tsx`, `shared.tsx`, `index.ts`
  - `src/decks/11_decision_table_state_transition_testing/meta.ts`, `deck.ts` (< 150 lines, `initialStep: 0` for stepped slides), `script.ts` (`{click}` count = `stepCount`)
- **Files to Update:** `src/decks/index.ts` (register deck meta, lazy deck, and `scriptRegistry`), `docs/VIDEO_PROGRESS.md`, `docs/PROJECT_BLUEPRINT.md`
- **Safe Area & Fill:** All slides inside `x: 100–1820, y: 72–940`, content ≥ 80% of free area (`y: 195–940`), gap above ≈ gap below (±30px), images ≥ 1280px wide with % positioned HTML overlays (≥ 20px), Lucide icons only, CSS variables only.
- **Slide-by-Slide Build Table:**
  - `s01` `HeroTitle` · Steps: `0` · Visual: `d11_s01_1.png` + 2 overlay chips + 3 agenda chips · Form: `hero with image`
  - `s02` `ComparisonSplit` · Steps: `2` · Visual: `d11_s02_1.png` + 2 step-revealed overlay chips · Form: `split`
  - `s03` `ConceptSplit` · Steps: `3` · Visual: coded anatomy + `2^3 = 8` + `Y/N` pattern · Form: `cards`
  - `s04` `ConceptSplit` (closest fit) · Steps: `3` · Visual: coded Collapsible Decision Table Grid (`-` Don't-Care) · Form: `decision table grid`
  - `s05` `ConceptSplit` · Steps: `2` · Visual: `d11_s05_1.png` + 4-part overlay chips + Login tie-in banner · Form: `image with overlay chips`
  - `s06` `ComparisonSplit` · Steps: `2` · Visual: coded mini Diagram vs `States × Inputs` grid · Form: `split`
  - `s07` `ProcessLane` (closest fit) · Steps: `3` · Visual: coded 6-rule Checkout Discount Decision Table (`TC-DT-01`–`06`) · Form: `decision table matrix`
  - `s08` `ProcessLane` (closest fit) · Steps: `3` · Visual: coded 5-state Order Status Diagram + 4 Blocked Invalid chips · Form: `state transition diagram`
  - `s09` `ThreeColumn` · Steps: `3` · Visual: coded 3-column Technique Picker · Form: `cards`
  - `s10` `RecapGrid` · Steps: `0` · Visual: coded 4-card RecapGrid + punchline · Form: `cards`

