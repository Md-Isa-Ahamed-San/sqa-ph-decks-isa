# Parked Slides for Later Videos

Slides removed from a deck's `slides: [...]` array but kept on disk for reuse. Never delete these files.

| Component path | Original deck & slide # | Topic | Target video | Slot in target deck | Fixes needed before reuse |
|---|---|---|---|---|---|
| `src/components/slides/deck01/Slide07.tsx` | Deck 01 (M01 V01) #07 | 7 Phases of SDLC (step-by-step cycle) | M01 V02 SDLC Models | Slide 3 | Change note/wording (see below); fix `NN / TOTAL` counter |
| `src/components/slides/deck01/Slide08.tsx` | Deck 01 #08 | What Developer & QA do in each SDLC phase (Shift-Left) | M01 V02 SDLC Models | Slide 4 (optional short callback in M01 V04 STLC) | Fix counter |
| `src/components/slides/deck01/Slide10.tsx` | Deck 01 #10 | Test Scenario vs Test Case | M02 V02 (backup only) | Not needed; M02 V02 uses a copy of deck02 Slide09 | — |
| `src/components/slides/deck01/Slide11.tsx` | Deck 01 #11 | Anatomy of a Bug Report | M04 V02 | TBD | Fix counter |
| `src/components/slides/deck01/Slide12.tsx` | Deck 01 #12 | Bug Title Formula: Where + What + When | M04 V02 | TBD | Fix counter |
| `src/components/slides/deck01/Slide13.tsx` | Deck 01 #13 | Severity vs Priority Matrix | M04 V02 | TBD | Fix counter |
| `src/components/slides/deck01/Slide14.tsx` | Deck 01 #14 | Retesting vs Regression | M03 V05 | TBD | Fix counter (currently `14 / 15`) |

## Wording note — deck01 Slide07 (SDLC 7 phases)
Current note says *"a continuous cycle, not a one-time waterfall line"*. This clashes with M01 V02, which teaches Waterfall as a linear model. When reused, change it to:
*"Every model uses these same 7 phases. The models only differ in how you move through them: once in a line (Waterfall), with a test phase paired to each step (V-Model), or in repeated loops (Iterative)."*

## Old combined Requirements deck — `src/components/slides/deck02/` (14 slides, Module 02)
The old Deck 2 (`From Requirements to Test Cases`) is no longer a registered deck; its `deck.ts` is in git history. Deck 2 is now M01 V02 (SDLC Models). All 14 slide files stay on disk for Module 02 (build Module 01 first).

| Component path | Original deck & slide # | Topic | Target video | Slot in target deck | Fixes needed before reuse |
|---|---|---|---|---|---|
| `deck02/Slide01.tsx` | old Deck 2 #01 | Hero: From Requirements to Test Cases | M02 V01 | Hero | New title, eyebrow "Module 02 · Video 01", chips; counter |
| `deck02/Slide02.tsx`–`Slide08.tsx` | #02–#08 | Cost of vague reqs, 3 pillars, red flags, QA pipeline, User Story + INVEST, AC, Checklist vs GWT | M02 V01 | Slides 2–8 | Counters (`NN / 14`); Slide05 present as module roadmap |
| `deck02/Slide09.tsx`, `Slide10.tsx` | #09, #10 | Scenario vs Test Case; 1 Scenario = Many TCs | M02 V02 | Slides 3, 5 (copy) | Counters |
| `deck02/Slide11.tsx`, `Slide12.tsx` | #11, #12 | Production-grade test case; Amateur vs Professional | M02 V03 | TBD | Counters |
| `deck02/Slide13.tsx` | #13 | Live demo: Login test sheet | M02 V03 walkthrough | TBD | Note says "Video 6" for the 25-case practical — verify; show in-slide, no Sheets |
| `deck02/Slide14.tsx` | #14 | 4 Golden Rules recap | Parked | — | Note wrongly says EP/BVA is "Video 02" (it is M02 V04) |

## Copies used by Deck 2 (M01 V02)
`deck02_sdlc/Slide03.tsx` = copy of `deck01/Slide07.tsx` (loop-back arrowhead removed, Bangla subtitle reworded as in the wording note above). `deck02_sdlc/Slide04.tsx` = copy of `deck01/Slide08.tsx`. The deck01 originals are untouched.
