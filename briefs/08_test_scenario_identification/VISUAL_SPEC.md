# Visual Spec: M02 V02 — Test Scenario Identification (Stage 3)

Decision: **3 images needed (`s01`, `s02`, `s03`)**, prompts in `IMAGE_PROMPTS.md`. The other 7 slides need none (coded). Build starts only after the 3 images exist and are verified in `public/slides/08_test_scenario_identification/`.
Colour code (theme tokens only): Primary accent (`var(--accent)`) for Test Scenarios / Positive / `Just Right`; Secondary cyan (`var(--qc-accent)` / `var(--blue)`) for Test Cases / Process / E2E; Warm amber (`var(--test-accent)` / `var(--orange)`) for Edge / `Too Tiny` / `P1`; Alert red (`var(--red)`) for Negative / `Too Broad` / `P0` badges where semantically fitting.
Mobile-fill: all content blocks ≥ 80% of the free area (`y: 195–940`, AGENTS rule 17); all 3 images ≥ 1280px wide (rule 18) with % positioned HTML overlay chips (≥ 20px).

---

SLIDE 01: Hook — Test Scenario Identification
NEEDS IMAGE: yes (detailed 2D animated-series split: Nadia & friends making a Cox's Bazar Trip Checklist notebook in bedroom → Nadia at night desk planning E-Commerce Checkout scenarios; prompt in `IMAGE_PROMPTS.md#s01`, §10.1 style)
CORE IDEA: map the high-level stops first before writing turn-by-turn steps
VISUAL SPEC: `d08_s01_1.png` ≥ 1280px wide (2D animated scene, calm dark top 20%); overlay chip "Trip Checklist · কী কী জায়গায় যাব" over left bedroom scene, "Test Scenarios · Checkout-এ কী কী test করব" over right Checkout desk; 3 HeroTitle agenda chips (`Scenario vs Test Case`, `Deriving Scenarios`, `Scenario Matrix`). Autoplay.

SLIDE 02: What is a Test Scenario? (And Why First)
NEEDS IMAGE: yes (detailed 2D animated-series before/after: Nadia mapping 4 Checkout zones on whiteboard in 10 min vs buried under 50 pages with a dropped credit-card flow on floor; prompt in `IMAGE_PROMPTS.md#s02`, §10.1 style)
CORE IDEA: a 10-minute Scenario map gives instant full coverage before spending hours on detailed Test Cases
VISUAL SPEC: `d08_s02_1.png` ≥ 1280px wide (2D animated scene, calm top 20% & bottom 13%); Step 1 reveals left half with overlay "Scenario Map First · এক নজরে পুরো Coverage"; Step 2 reveals right half with overlay "Straight to 50 Cases · বড় ছবি হারায়, Flow বাদ পড়ে".

SLIDE 03: Test Scenario vs Test Case
NEEDS IMAGE: yes (detailed 2D animated-series split: Nadia & friends checking folded coastal map at roadside tea stall vs Nadia following turn-by-turn phone GPS on night bus; prompt in `IMAGE_PROMPTS.md#s03`, §10.1 style)
CORE IDEA: Test Scenario = What to test (1-line map); Test Case = How to test (steps, data, expected result)
VISUAL SPEC: `d08_s03_1.png` ≥ 1280px wide (2D animated scene, calm top 20% & bottom 13%); Step 1 reveals left half with overlay "Test Scenario · What to test (১ লাইনের Map)"; Step 2 reveals right half with overlay "Test Case · How to test (Steps, Data, Expected)".

SLIDE 04: One Scenario → Many Test Cases (1-to-Many)
NEEDS IMAGE: no (coded SVG branching tree)
CORE IDEA: one Checkout Coupon scenario fans out into multiple positive and negative Test Cases
VISUAL SPEC: coded. Special form: **Tree / Branching Diagram**. Left root card (`"Verify discount coupon on Checkout"`) connected by 3 smooth SVG cubic-Bézier curves to 3 stacked right-hand cards that reveal 1 per step (`TC-01 Positive`: `SAVE10` → `৳1,200` → `৳1,080` · `TC-02 Negative`: `EXPIRED50` → error, `৳1,200` · `TC-03 Negative`: empty box → validation message).

SLIDE 05: Deriving Test Scenarios from Requirements (4 Steps)
NEEDS IMAGE: no (coded sequential ProcessLane)
CORE IDEA: follow 4 repeatable steps to extract complete, traceable scenarios from any requirement
VISUAL SPEC: coded. Special form: **ProcessLane** of 4 wide horizontal cards with drawn SVG connector arrows revealing 1 per step (`1. Split Sub-Areas` → `2. Mark Rules` → `3. Write Scenarios` → `4. Tag Req ID`), each showing a crisp Checkout hint (`Cart/Coupon/Shipping/Payment`, `10% off / required`, `Happy + Negative`, `REQ-01..04`).

SLIDE 06: 4 Scenario Lenses: Beyond the Happy Path
NEEDS IMAGE: no (coded 2×2 lens cards)
CORE IDEA: check Positive, Negative, Edge, and End-to-End angles so real Checkout bugs never slip past
VISUAL SPEC: coded. `Matrix2x2` (4 equal cards, 1 per step) with Lucide `CheckCircle2`, `ShieldAlert`, `Zap`, `Route`: Positive (`SAVE10` → `৳1,080`), Negative (`EXPIRED50`/blank/declined card + badge "Expected Error = Pass"), Edge (Double-click Place Order → no duplicate), End-to-End (`rahim@test.com` Cart → `SAVE10` → Dhaka → COD → `#ORD-1042` + Cart empty).

SLIDE 07: Granularity & Clean Naming Rules
NEEDS IMAGE: no (coded 3-column comparison + naming strip)
CORE IDEA: avoid too-broad and too-tiny scenarios; write one clear `Verify...` rule with a consistent ID
VISUAL SPEC: coded. `ThreeColumn` revealing 1 column per step: `Too Broad (Avoid)` (`"Verify Checkout works"`, red tone, `XCircle`), `Too Tiny (Avoid)` (`"Typing SAVE10 shows capital letters"`, amber tone, `AlertTriangle`), `Just Right (Good)` (`"TS-CHK-03: Verify applying a valid coupon reduces order total"`, accent tone, `CheckCircle2`). Bottom naming strip reveals on Step 3 (`Verify...` · `1 Rule / Line` · `TS-CHK-01`).

SLIDE 08: Walkthrough 1 — Checkout Requirements (`US-201`) → Scenarios
NEEDS IMAGE: no (coded `US-201` requirement ticket with glowing SVG connector mapping)
CORE IDEA: every requirement in `US-201` maps directly to concrete, numbered Checkout scenarios
VISUAL SPEC: coded. Special form: **Requirement-to-Scenario Connector Mapping**. Left monospace ticket card (`US-201`: `REQ-01` Cart, `REQ-02` Coupon, `REQ-03` Shipping, `REQ-04` Payment); on Steps 1–4 each `REQ` row lights up and draws a clean glowing SVG connector line to its derived `TS-CHK` chips on the right (`01, 02` · `03, 04` · `05` · `06, 07, 08`).

SLIDE 09: Walkthrough 2 — E-Commerce Checkout Test Scenario Matrix
NEEDS IMAGE: no (coded 6-column Matrix table — pure matrix/table deliverable)
CORE IDEA: a 6-column Matrix proves 100% requirement coverage, type diversity, and realistic `P0`/`P1` priority balance
VISUAL SPEC: coded. Full-width crisp 6-column table (`ID`, `Req`, `Area`, `Test Scenario`, `Type`, `Priority`), typography ≥ 18px; rows reveal in 4 grouped steps: Step 1 Cart (`TS-CHK-01` P0, `02` P1), Step 2 Coupon (`03` P1, `04` P1), Step 3 Shipping (`05` P0), Step 4 Payment & E2E (`06` P0 E2E, `07` P0 Neg, `08` P1 Edge) + bottom Coverage Audit banner (`4/4 REQ Covered · 4 P0 / 4 P1 Balanced`).

SLIDE 10: ঝালাই (Recap)
NEEDS IMAGE: no (4-card summary grid)
CORE IDEA: map first, remember 1-to-Many, think with 4 lenses, and prove coverage in a Matrix
VISUAL SPEC: coded. `RecapGrid` with 4 equal cards (Lucide `Map`, `GitFork`, `Layers`, `TableProperties`) fading in on autoplay + bold closing punchline: "Scenario clear থাকলে একটাও বড় path আর বাদ পড়ে না।" No next-video teaser.

---

TABLE: slide to images
- s01: 1 image (`d08_s01_1.png`)
- s02: 1 image (`d08_s02_1.png`)
- s03: 1 image (`d08_s03_1.png`)
- Other 7 slides (`s04`–`s10`): 0 images (coded)

CONSISTENCY NOTE: Attach `public/slides/_style/anchor.png` as the style reference for `d08_s01_1.png`, then attach BOTH `anchor.png` and the verified `d08_s01_1.png` as references for `d08_s02_1.png` and `d08_s03_1.png`.
