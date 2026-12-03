# Visual Spec: M02 V06 — AI-Assisted Test Case Generation & Human Verification (Stage 3)

Decision: **3 images needed (`s01`, `s02`, `s05`)**, prompts in `IMAGE_PROMPTS.md`. The other 7 slides need none (coded). Build starts only after the 3 images exist and are verified in `public/slides/12_ai_assisted_test_case_generation_human_verification/`.
Colour code (theme tokens only): Primary accent (`var(--accent)`) for R-C-C-F Prompt / HITL Gate / Verified Cases; Secondary cyan (`var(--qc-accent)` / `var(--blue)`) for AI Speed / Drafts / BVA Tags; Warm amber (`var(--test-accent)` / `var(--orange)`) for Blind Spots / Warnings / Fix-to-5; Alert red (`var(--red)`) for Hallucinations / Shadow AI / Delete Flags.
Mobile-fill: all content blocks ≥ 80% of the free area (`y: 195–940`, AGENTS rule 17); all 3 images ≥ 1280px wide (rule 18) with % positioned HTML overlay chips (≥ 20px).

---

SLIDE 01: Hook — AI-Assisted Test Case Generation & Human Verification
NEEDS IMAGE: yes (detailed 2D animated-series office scene: friendly white-cyan AI robot intern blasting out draft sheets on left → Tariq inspecting flagged sheet with magnifying glass beside Login screen on right; prompt in `IMAGE_PROMPTS.md#s01`, §10.1 style)
CORE IDEA: AI drafts test cases in seconds like a super-fast intern, but human verification catches hidden errors before sign-off
VISUAL SPEC: `d12_s01_1.png` ≥ 1280px wide (2D animated scene, calm dark top 25%); overlay chip "AI Intern · ১০ সেকেন্ডে ১০টা Draft" over left robot intern, "Human QA · Production-Ready" over right Tariq desk; 3 HeroTitle agenda chips (`R-C-C-F Prompt`, `Hallucination & Blind Spots`, `4-Step HITL Gate`). Autoplay.

SLIDE 02: Generative AI in SQA: Assistant, Not Oracle
NEEDS IMAGE: yes (detailed 2D animated-series split: robot intern happily handing stack with stopwatch on left → Tariq at review desk holding back approval stamp beside rejected tray on right; prompt in `IMAGE_PROMPTS.md#s02`, §10.1 style)
CORE IDEA: GenAI is a fast drafting assistant, never a Test Oracle or final judge
VISUAL SPEC: `d12_s02_1.png` ≥ 1280px wide (2D animated scene, calm dark top 20%); Step 1 reveals left overlay "1. Fast Drafting Assistant"; Step 2 reveals right overlay "2. Human QA = Final Judge (AI Oracle না)".

SLIDE 03: The 4-Part QA Prompt Formula (R-C-C-F)
NEEDS IMAGE: no (coded 4-Step ProcessLane)
CORE IDEA: structure every QA prompt with Role, Context (+ out of scope), Criteria (AC + EP/BVA), and Format
VISUAL SPEC: coded. `ProcessLane` with 4 horizontal connected step cards (`1. Role`, `2. Context`, `3. Criteria`, `4. Format`) + Lucide `UserCheck`, `Layers`, `ListChecks`, `Table2`. Steps 1–4 reveal left-to-right.

SLIDE 04: Feeding User Stories, AC & Data Privacy
NEEDS IMAGE: no (coded ConceptSplit)
CORE IDEA: feed sanitized ACs with dummy data (`rahim@test.com` / `Pass@123`) and never paste confidential specs or real PII into public AI
VISUAL SPEC: coded. `ConceptSplit`: Left card (Step 1) shows Login Story & AC-1..AC-3 (`rahim@test.com` / `Pass@123`, 5 failed attempts = 15m lock); Right cards show Shadow AI Privacy Warning (Step 2) and Dummy Data + Strict Constraint (Step 3).

SLIDE 05: Spotting AI Hallucinations (3 Red Flags)
NEEDS IMAGE: yes (detailed 2D animated-series scene: Tariq inspecting 3 pinned AI draft sheets with magnifying glass revealing Phantom UI, Wrong Rule 3 vs 5, and Flawed Oracle while robot intern looks sheepish; prompt in `IMAGE_PROMPTS.md#s05`, §10.1 style)
CORE IDEA: catch confident-looking hallucinations by checking every case against the real UI and ACs
VISUAL SPEC: `d12_s05_1.png` ≥ 1280px wide; Steps 1–3 reveal % positioned HTML overlay cards/chips over each scanned card: `1. Phantom UI · App-এ নেই (Forgot Password)`, `2. Invented Rule · সংখ্যা ভুল (3 vs 5 attempts)`, `3. Flawed Oracle · ভুল Expected Result`.

SLIDE 06: AI Blind Spots & Missing Edge Cases
NEEDS IMAGE: no (coded Matrix2x2)
CORE IDEA: AI routinely misses BVA edges (4th attempt), locked-state interactions, error masking, and spaces/empty inputs
VISUAL SPEC: coded. `Matrix2x2` (4 equal cards revealing Steps 1–4) with Lucide `SlidersHorizontal`, `Lock`, `ShieldAlert`, `Space`: `1. Exact BVA (4th vs 5th)`, `2. Locked State Login`, `3. Error Masking`, `4. Spaces & Empty`.

SLIDE 07: Human-in-the-Loop (HITL): 4-Step QA Gate
NEEDS IMAGE: no (coded 4-Step ProcessLane)
CORE IDEA: apply the 4-step HITL gate (Align AC → Fix Data/Oracles → Add BVA/Gaps → Standardize & Trace) to every AI draft
VISUAL SPEC: coded. `ProcessLane` with 4 sequential gate cards revealing Steps 1–4: `1. Align with AC`, `2. Fix Data & Oracles`, `3. Add BVA & Gaps`, `4. Standardize & Trace`.

SLIDE 08: Walkthrough 1 — Prompt & Raw AI Draft Flaws
NEEDS IMAGE: no (coded ConceptSplit diagnostic view)
CORE IDEA: inspect a raw AI Login draft against the sanitized R-C-C-F prompt to spot 3 concrete flaws (Delete, Fix, Add)
VISUAL SPEC: coded. `ConceptSplit`: Left (Step 1) shows Sanitized Login R-C-C-F Prompt Card; Right shows Raw AI Draft items with diagnostic verdict pills: Step 2 `AI-TC-03` ("Forgot Password") → red `DELETE (Phantom UI)`, Step 3 `AI-TC-04` ("3 failed attempts") → amber `FIX → 5` + cyan `ADD (4th attempt + Locked Login)`.

SLIDE 09: Walkthrough 2 — Production-Ready Login Suite
NEEDS IMAGE: no (coded Verified Test Case Sheet table)
CORE IDEA: produce a clean, AC-traceable 6-case Login suite (`TC-LOG-01`..`06`) combining AI speed with human BVA & state checks
VISUAL SPEC: coded. Full-width Google-Sheets-style table (`TC ID`, `Title`, `Priority`, `Test Data`, `Expected Result`, `AC`; font ≥ 18px): Step 1 `TC-LOG-01`..`03` (AC-1, AC-2), Step 2 `TC-LOG-04` (4th attempt = No Lock) & `TC-LOG-05` (5th attempt = 15m Lock), Step 3 `TC-LOG-06` (Valid Login While Locked = Blocked).

SLIDE 10: ঝালাই (Recap)
NEEDS IMAGE: no (coded RecapGrid)
CORE IDEA: remember AI = Assistant not Oracle, R-C-C-F + Privacy, Hallucinations & Blind Spots, and 4-Step HITL Gate
VISUAL SPEC: coded. `RecapGrid` with 4 equal cards + bold punchline: `"AI দেয় speed, কিন্তু Test Suite-এর quality-র মালিক আপনি।"` No next-video teaser.

---

TABLE: slide to images
- s01: 1 image (`d12_s01_1.png`)
- s02: 1 image (`d12_s02_1.png`)
- s05: 1 image (`d12_s05_1.png`)
- Other 7 slides (`s03`, `s04`, `s06`–`s10`): 0 images (coded)

CONSISTENCY NOTE: Attach `public/slides/_style/anchor.png` as the style reference for `d12_s01_1.png`, then attach BOTH `anchor.png` and the verified `d12_s01_1.png` as references for `d12_s02_1.png` and `d12_s05_1.png`.
