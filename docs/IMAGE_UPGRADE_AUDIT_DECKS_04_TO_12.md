# Ultimate Image Upgrade Audit — Decks 04 to 12 (28 Images, 2D Animated-Series Style)

> **Style Source of Truth:** [docs/DESIGN_AND_TECH_GUIDE.md](./DESIGN_AND_TECH_GUIDE.md) (§10.1 & §10.4) — **detailed 2D animated-series illustrations** matching `public/slides/_style/anchor.png` (warm practical lighting on deep `#0E0920` indigo-purple night palette, expressive named characters, lived-in scenes, **zero baked-in text**, calm dark zones reserved for HTML overlays).
> **Status (2026-12-03):** ✅ **28/28 COMPLETE & VERIFIED** across Decks `04`–`12` (Batch 1 = 6, Batch 2 = 10, Batch 3 = 12; plus `StoryHeroSlide` redesign on all 9 hero slides and `d11_s02_1.png` dropped → coded 2-card split). Every slide visually verified at 1920×1080 with `pnpm typecheck`, `pnpm lint`, and zero console errors.

---

## 1. Master Audit Matrix (All 28 Images Across Decks 04–12)

| Batch | Deck | Slide | Filename | Action | Character(s) | Exact Prompt Source | Notes / Watch-Outs |
|---|---|---|---|---|---|---|---|
| **Batch 1** *(Story Hooks)* | **07** Requirements | `s01` | `d07_s01_1.png` | **RESTYLE** | Tanvir, Tailor | `briefs/07_requirements_analysis_user_stories/IMAGE_PROMPTS.md` | Dhaka Eid tailor shop (oversized yellow shirt) → night Login desk |
| **Batch 1** *(Story Hooks)* | **08** Scenarios | `s01` | `d08_s01_1.png` | **RESTYLE** | Nadia *(QA look)*, Friends | `briefs/08_test_scenario_identification/IMAGE_PROMPTS.md` | Distinct teal-cardigan QA Nadia (not Deck 03 PO!) planning Cox's Bazar checklist → Checkout |
| **Batch 1** *(Story Hooks)* | **09** Test Cases | `s01` | `d09_s01_1.png` | **RESTYLE** | Farhan, Little Brother | `briefs/09_writing_test_cases_template_priority_traceability/IMAGE_PROMPTS.md` | Salty half-cooked Biryani disaster → 3-zone Test Case desk. *(Update left overlay chip in `Slide01.tsx` after drop)* |
| **Batch 1** *(Story Hooks)* | **10** EP & BVA | `s01` | `d10_s01_1.png` | **RESTYLE** | Nabila | `briefs/10_equivalence_partitioning_boundary_value_analysis/IMAGE_PROMPTS.md` | Night theme-park roller-coaster height gate (3 color bands + kid tiptoeing on edge) |
| **Batch 1** *(Story Hooks)* | **11** DT & STT | `s01` | `d11_s01_1.png` | **RESTYLE** | Sadia, Barista | `briefs/11_decision_table_state_transition_testing/IMAGE_PROMPTS.md` | Night café counter: 3 combo cards left + barista blocking Cooking cancel right |
| **Batch 1** *(Story Hooks)* | **12** AI Test Cases | `s01` | `d12_s01_1.png` | **RESTYLE** | Tariq, Robot Intern | `briefs/12_ai_assisted_test_case_generation_human_verification/IMAGE_PROMPTS.md` | White-cyan robot intern blasting draft sheets → Tariq inspecting flagged Login sheet |
| **Batch 2** *(Core Restyles + Missing + New)* | **04** STLC | `s01` | `d04_s01_1.png` | **RESTYLE** | Mim | `briefs/04_stlc_test_deliverables_basic_test_planning/IMAGE_PROMPTS.md` | Random clicking chaos vs calm 6-column STLC board |
| **Batch 2** | **05** Levels & Box | `s01` | `d05_s01_1.png` | **RESTYLE** | Mim, Sabbir | `briefs/05_testing_levels_box_approaches/IMAGE_PROMPTS.md` | Sabbir's green local test vs Mim's broken Login screen |
| **Batch 2** | **05** Levels & Box | `s06` | `d05_s06_1.png` | **NEW** | Mim, Client | `briefs/05_testing_levels_box_approaches/IMAGE_PROMPTS.md` | UAT: Client points at lock message, Mim notes change request *(needs `Slide06.tsx` layout update)* |
| **Batch 2** | **06** Types | `s01` | `d06_s01_1.png` | **RESTYLE** | Mim, Sabbir | `briefs/06_testing_types_manual_vs_automation/IMAGE_PROMPTS.md` | Functional works, Non-functional 25s loading frustration |
| **Batch 2** | **06** Types | `s06` | `d06_s06_1.png` | **NEW** | Mim | `briefs/06_testing_types_manual_vs_automation/IMAGE_PROMPTS.md` | Exploratory Testing: charter card, sand timer, notebook *(needs `Slide06.tsx` layout update)* |
| **Batch 2** | **06** Types | `s07` | `d06_s07_1.png` | **RESTYLE** | Mim, Sabbir | `briefs/06_testing_types_manual_vs_automation/IMAGE_PROMPTS.md` | Manual human judgment vs automated overnight runner |
| **Batch 2** | **07** Requirements | `s02` | `d07_s02_1.png` | **RESTYLE** | Tanvir, Sabbir | `briefs/07_requirements_analysis_user_stories/IMAGE_PROMPTS.md` | Morning Shift-Left doc check vs midnight rework chaos |
| **Batch 2** | **07** Requirements | `s06` | `d07_s06_1.png` | **MISSING → GEN** | Tanvir, Tailor | `briefs/07_requirements_analysis_user_stories/IMAGE_PROMPTS.md` | Fixes live placeholder in Deck 07 `Slide06.tsx`! |
| **Batch 2** | **12** AI Test Cases | `s02` | `d12_s02_1.png` | **RESTYLE** | Tariq, Robot Intern | `briefs/12_ai_assisted_test_case_generation_human_verification/IMAGE_PROMPTS.md` | Robot intern handing stack vs Tariq holding back approval stamp |
| **Batch 2** | **12** AI Test Cases | `s05` | `d12_s05_1.png` | **RESTYLE** | Tariq, Robot Intern | `briefs/12_ai_assisted_test_case_generation_human_verification/IMAGE_PROMPTS.md` | Tariq spotting 3 hallucinations on pinned draft sheets |
| **Batch 3** *(Supporting Scenes)* | **04** STLC | `s03` | `d04_s03_1.png` | **RESTYLE** | Mim, Sabbir | `briefs/04_stlc_test_deliverables_basic_test_planning/IMAGE_PROMPTS.md` | **Tight overlay zone:** verify top/center calm zones first! |
| **Batch 3** | **04** STLC | `s06` | `d04_s06_1.png` | **RESTYLE** | Mim, Nadia (PO) | `briefs/04_stlc_test_deliverables_basic_test_planning/IMAGE_PROMPTS.md` | Non-linear STLC return loop on STLC board |
| **Batch 3** | **04** STLC | `s13` | `d04_s13_1.png` | **RESTYLE** | Mim, Sabbir | `briefs/04_stlc_test_deliverables_basic_test_planning/IMAGE_PROMPTS.md` | Entry vs Exit gate criteria scene |
| **Batch 3** | **05** Levels & Box | `s02` | `d05_s02_1.png` | **RESTYLE** | Mim, Sabbir, Client | `briefs/05_testing_levels_box_approaches/IMAGE_PROMPTS.md` | **Tight overlay zone:** verify label clearance first! |
| **Batch 3** | **05** Levels & Box | `s04` | `d05_s04_1.png` | **RESTYLE** | Mim, Sabbir | `briefs/05_testing_levels_box_approaches/IMAGE_PROMPTS.md` | Integration handoff mismatch scene |
| **Batch 3** | **05** Levels & Box | `s07` | `d05_s07_1.png` | **RESTYLE** | Mim, Sabbir | `briefs/05_testing_levels_box_approaches/IMAGE_PROMPTS.md` | Black, White, and Grey Box approaches with characters |
| **Batch 3** | **08** Scenarios | `s02` | `d08_s02_1.png` | **RESTYLE** | Nadia *(QA look)* | `briefs/08_test_scenario_identification/IMAGE_PROMPTS.md` | 10-min whiteboard Scenario Map vs buried under 50 pages |
| **Batch 3** | **08** Scenarios | `s03` | `d08_s03_1.png` | **RESTYLE** | Nadia *(QA look)*, Friends | `briefs/08_test_scenario_identification/IMAGE_PROMPTS.md` | Roadside tea-stall folded map vs night-bus turn-by-turn GPS |
| **Batch 3** | **09** Test Cases | `s02` | `d09_s02_1.png` | **RESTYLE** | Farhan, QA Teammate | `briefs/09_writing_test_cases_template_priority_traceability/IMAGE_PROMPTS.md` | Teammate baffled by 1-line sticky note vs smiling with 3-zone card |
| **Batch 3** | **10** EP & BVA | `s02` | `d10_s02_1.png` | **RESTYLE** | Nabila | `briefs/10_equivalence_partitioning_boundary_value_analysis/IMAGE_PROMPTS.md` | Paper printout flood vs calm sealed black box + 4-drawer toolbox |
| **Batch 3** | **10** EP & BVA | `s04` | `d10_s04_1.png` | **RESTYLE** | Nabila | `briefs/10_equivalence_partitioning_boundary_value_analysis/IMAGE_PROMPTS.md` | Middle rider passes vs bug caught right on the boundary post |
| **Batch 3** | **11** DT & STT | `s05` | `d11_s05_1.png` | **RESTYLE** | Sadia, Barista | `briefs/11_decision_table_state_transition_testing/IMAGE_PROMPTS.md` | 4 coffee-order stages: Ordered Cancel OK vs Cooking Cancel Blocked |
| **Dropped** | **11** DT & STT | `s02` | `d11_s02_1.png` | **DROP** | — | `briefs/11_decision_table_state_transition_testing/VISUAL_SPEC.md` | Convert `Slide02.tsx` to coded 2-card split (no café story beat) |

---

## 2. How to Generate Any Batch in Banana Pro (Consistent Style Workflow)
1. **Attach `public/slides/_style/anchor.png`** to every generation as your style anchor.
2. **Prepend:** `Match the exact art style, palette, line weight, and lighting of the attached reference image.`
3. **One chat thread per deck:** Generate `s01` first; once approved, attach `s01` as a **second reference** alongside `anchor.png` for that deck's remaining slides (`s02`, `s04`, `s05`, `s06`) so the hero character stays 100% on-model.
4. **Drop straight into `public/slides/<deck-slug>/`** using the exact filename above — for all **25 restyled slides**, the React slides pick up the new image automatically with zero code changes!
5. **Post-drop code follow-ups (only 4 slides):**
   - `deck05_levels/Slide06.tsx` (wire new `d05_s06_1.png`)
   - `deck06_types/Slide06.tsx` (wire new `d06_s06_1.png`)
   - `deck09_test_cases/Slide01.tsx` (align left chip wording with the Biryani disaster scene)
   - `deck11_dt_stt/Slide02.tsx` (replace dropped `d11_s02_1.png` with coded 2-card split)
   - Update stale `"flat vector"` `alt` text across restyled slides.
