# Visual Spec: M02 V03 — Writing Test Cases: Standard Template, Priority & Traceability (Stage 3)

Decision: **2 images needed (`s01`, `s02`)**, prompts in `IMAGE_PROMPTS.md` and verified in `public/slides/09_writing_test_cases_template_priority_traceability/`. The other 9 slides need none (coded — including `s04`, converted to a coded Login `ComparisonSplit` per Stage 6 user decision).
Colour code (theme tokens only): Primary accent (`var(--accent)`) for Standard Blueprint / Positive / `P0` / Identity; Secondary cyan (`var(--qc-accent)` / `var(--blue)`) for Setup & Steps / RTM links / `P1`; Warm amber (`var(--test-accent)` / `var(--orange)`) for `P2` / Update / Warning notes; Alert red (`var(--red)`) for Vague/Avoid / Negative error triggers where semantically fitting.
Mobile-fill: all content blocks ≥ 80% of the free area (`y: 195–940`, AGENTS rule 17); all 3 images ≥ 1280px wide (rule 18) with % positioned HTML overlay chips (≥ 20px).

---

SLIDE 01: Hook — Writing Professional Test Cases
NEEDS IMAGE: yes (detailed 2D animated-series split: Farhan tasting salty half-cooked biryani while little brother holds vague sticky note → Farhan at night desk holding 3-zone Test Case blueprint beside Login screen; prompt in `IMAGE_PROMPTS.md#s01`, §10.1 style)
CORE IDEA: a professional Test Case works like an exact recipe card so any QA gets the same result
VISUAL SPEC: `d09_s01_1.png` ≥ 1280px wide (2D animated scene, calm dark top 20%); overlay chip "Vague Note → Biryani Disaster" (or update pin on restyle) over left kitchen, "Test Case Blueprint · Login ও Registration" over right desk; 3 HeroTitle agenda chips (`Standard Template`, `Positive vs Negative`, `Priority & RTM`). Autoplay.

SLIDE 02: Anatomy of a Professional Test Case (3 Zones)
NEEDS IMAGE: yes (detailed 2D animated-series before/after: next-day QA teammate confused by 1-line sticky note vs relaxed following 3-zone printed Test Case card with Farhan giving thumbs up; prompt in `IMAGE_PROMPTS.md#s02`, §10.1 style)
CORE IDEA: replace unrepeatable 1-line notes with 3 zones (Identity, Setup & Execution, Verification), leaving Actual Result blank in design
VISUAL SPEC: `d09_s02_1.png` ≥ 1280px wide (2D animated scene, calm top 18% & bottom 13%); Step 1 reveals left half with overlay "Vague 1-Line Note · অন্য QA চালাতে পারে না"; Step 2 reveals right half with overlay "3-Zone Blueprint · Identity · Setup · Expected".

SLIDE 03: The 6 Essential Attributes (`TC-LOG-03`)
NEEDS IMAGE: no (coded Annotated Test Case Blueprint breakdown)
CORE IDEA: every standard Test Case needs ID, Title, Preconditions, Test Data, Steps, and a measurable Expected Result
VISUAL SPEC: coded. Special form: **Annotated Test Case Blueprint Breakdown**. Full-width crisp blueprint container for `TC-LOG-03` divided into 3 progressive reveal zones (Step 1: `1. ID` + `2. Title` · Step 2: `3. Preconditions` with badge `"শুরুর state, Step না"` + `4. Test Data` `rahim@test.com` / `Wrong@123` ×5 · Step 3: `5. Steps` + `6. Expected Result` `"Account locked. Try again in 15 minutes."`).

SLIDE 04: Positive vs Negative Test Cases
NEEDS IMAGE: no (coded `ComparisonSplit` with Positive/Negative Login input & outcome mock cards + PASS badges)
CORE IDEA: Positive checks valid input; Negative checks invalid input blocking — and Expected Error = PASS!
VISUAL SPEC: coded. `ComparisonSplit` (2 equal panels, 1 per step): Step 1 left `Positive (Happy Path)` (`rahim@test.com` + `Pass@123` → `/dashboard`, `"Welcome, Rahim"` → `PASS`); Step 2 right `Negative (Invalid Input)` (`Wrong@123` → stays `/login`, `"Invalid email or password"` → `PASS`) + bottom Interview Golden Rule chip.

SLIDE 05: 4 Best Practices for Clean Test Cases
NEEDS IMAGE: no (coded 2×2 rule cards)
CORE IDEA: keep every Test Case Atomic, Independent, Clear & Repeatable, and free of fragile UI details
VISUAL SPEC: coded. `Matrix2x2` (4 equal cards, 1 per step) with Lucide `Target`, `Unlink`, `CheckSquare`, `Layers`: Atomic (1 test = 1 goal), Independent (runs solo), Clear & Repeatable (`Open`, `Enter`, `Click` + exact data), No Fragile UI (`"Click the Login button"`, not `"blue button bottom-right"`).

SLIDE 06: Setting Priority: Business Impact × Likelihood
NEEDS IMAGE: no (coded 2×2 Risk Matrix with labelled axes)
CORE IDEA: assign P0–P3 using Business Impact × Likelihood so critical flows run first under deadline
VISUAL SPEC: coded. Special form: **2×2 Risk Matrix with Labelled Axes** (vertical axis `Business Impact: High / Low`, horizontal axis `Likelihood: High / Low`), revealing 1 quadrant per step: Step 1 `P0 Critical` (`TC-LOG-01`, `TC-REG-01`), Step 2 `P1 High` (Wrong Pass, 5-Attempt Lockout, Duplicate Email), Step 3 `P2 Medium` (Weak `1234`), Step 4 `P3 Low` (Placeholder polish) + footer reminder `"সবকিছু P0 হলে কোনো কিছুই P0 না!"`.

SLIDE 07: Test Case Maintenance (Living Document)
NEEDS IMAGE: no (coded 3-column action cards)
CORE IDEA: keep suites accurate as requirements evolve by Updating, Adding, or Archiving (never hard-deleting)
VISUAL SPEC: coded. `ThreeColumn` (1 column per step) with Lucide `RefreshCw`, `PlusCircle`, `Archive`: Step 1 **Update** (Lockout 5 → 3 attempts → update `TC-LOG-03` to prevent false fails), Step 2 **Add** (new feature or production bug like email trailing space), Step 3 **Retire / Archive** (mark `Archived`, preserve history instead of deleting).

SLIDE 08: Requirements Traceability Matrix (RTM)
NEEDS IMAGE: no (coded SVG Bidirectional Connector Mapping)
CORE IDEA: link `REQ ↔ TS ↔ TC` to prove 100% forward coverage, prevent orphan tests, and spot change impact in 2 seconds
VISUAL SPEC: coded. Special form: **Bidirectional Connector Mapping (A → B)**. Three aligned columns (`REQ-REG-01`, `REQ-LOG-01`, `REQ-LOG-02` → `TS-REG-01`, `TS-LOG-01`, `TS-LOG-02` → `TC-REG-01..03`, `TC-LOG-01..02`, `TC-LOG-03`) linked by clean glowing SVG curves: Step 1 lights Forward (`REQ → TC`, 3/3 covered), Step 2 lights Backward (`TC → REQ`, 0 orphans), Step 3 pulses the `REQ-LOG-02` → `TS-LOG-02` → `TC-LOG-03` impact path.

SLIDE 09: Walkthrough 1 — User Registration Test Cases (Google Sheets)
NEEDS IMAGE: no (coded Google Sheets-style table — pure sheet deliverable)
CORE IDEA: write 3 concrete Registration Test Cases (`TC-REG-01`..`03`) cleanly inside the standard Google Sheets template
VISUAL SPEC: coded. Crisp full-width Google Sheets mockup (tab `Registration · REQ-REG-01`, columns `TC ID`, `Req`, `Title`, `Type/P`, `Test Data`, `Expected Result`, font ≥ 18px) revealing 1 row per step: Step 1 `TC-REG-01` (P0 Positive `karim@test.com`), Step 2 `TC-REG-02` (P1 Negative duplicate `rahim@test.com`), Step 3 `TC-REG-03` (P2 Negative weak `1234`).

SLIDE 10: Walkthrough 2 — User Login Test Cases & Live RTM Check
NEEDS IMAGE: no (coded Google Sheets-style table + RTM Audit bar)
CORE IDEA: complete the 3 Login Test Cases (`TC-LOG-01`..`03`) in Google Sheets and verify 100% RTM & priority balance
VISUAL SPEC: coded. Matching Google Sheets mockup (tab `Login · REQ-LOG-01 & 02`) revealing Steps 1–3 (`TC-LOG-01` P0 `Pass@123`, `TC-LOG-02` P1 `Wrong@123`, `TC-LOG-03` P1 5-attempt lockout), and Step 4 illuminating the bottom RTM Coverage Audit bar (`3/3 REQ Covered (100%)` · `2 Positive / 4 Negative` · `2 P0 · 3 P1 · 1 P2 Balanced`).

SLIDE 11: ঝালাই (Recap)
NEEDS IMAGE: no (4-card summary grid)
CORE IDEA: remember the 6-attribute blueprint, Negative Error = PASS, Impact × Likelihood Priority, and Living Suite + RTM
VISUAL SPEC: coded. `RecapGrid` with 4 equal cards (Lucide `FileCheck2`, `ShieldCheck`, `SlidersHorizontal`, `GitCompareArrows`) fading in on autoplay + bold closing punchline: `"Test Case recipe-র মতো clear হলে যেকোনো QA চালিয়ে একই result পাবে।"` No next-video teaser.

---

TABLE: slide to images
- s01: 1 image (`d09_s01_1.png`)
- s02: 1 image (`d09_s02_1.png`)
- s04: 1 image (`d09_s04_1.png`)
- Other 8 slides (`s03`, `s05`–`s11`): 0 images (coded)

CONSISTENCY NOTE: Attach `public/slides/_style/anchor.png` as the style reference for `d09_s01_1.png`, then attach BOTH `anchor.png` and the verified `d09_s01_1.png` as references for `d09_s02_1.png` and `d09_s04_1.png`.
