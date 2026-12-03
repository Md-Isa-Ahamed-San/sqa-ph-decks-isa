# Visual Spec: M02 V01 — Requirements Analysis & User Stories (Stage 3)

Decision: **3 images needed (s01, s02, s06)**, prompts in `IMAGE_PROMPTS.md`. The other 7 slides need none (coded). Build starts only after the 3 images exist and are verified in `public/slides/07_requirements_analysis_user_stories/`.
Colour code (theme tokens only): Primary accent (`var(--accent)`) for Requirements/User Story/Given; Secondary cyan (`var(--qc-accent)` / `var(--blue)`) for Acceptance Criteria/When/PO; Warm amber (`var(--test-accent)` / `var(--orange)`) for Red-Flag Gaps/Then.
Mobile-fill: all content blocks ≥ 80% of the free area (`y: 195–940`, AGENTS rule 17); all 3 images ≥ 1280px wide (rule 18) with % positioned HTML overlay chips (≥ 20px).

---

SLIDE 01: Hook — Requirements Analysis & User Stories
NEEDS IMAGE: yes (detailed 2D animated-series split: Tanvir at Dhaka Eid tailor shop in oversized yellow half-sleeve shirt → Tanvir at night desk puzzling over blurry Login requirement; prompt in `IMAGE_PROMPTS.md#s01`, §10.1 style)
CORE IDEA: vague instructions break both a shirt and software before work even starts
VISUAL SPEC: `d07_s01_1.png` ≥ 1280px wide (2D animated scene, calm dark top 22%); overlay chip "Vague Order → ভুল শার্ট" over left tailor scene, "Unclear Requirement → ভুল Login" over right Login desk; 3 HeroTitle agenda chips (`Requirements Analysis`, `User Stories`, `Given-When-Then`). Autoplay.

SLIDE 02: Requirements Analysis & Shift-Left
NEEDS IMAGE: yes (detailed 2D animated-series before/after: Tanvir calmly circling a gap in morning light vs tired Sabbir & Tanvir doing midnight rework; prompt in `IMAGE_PROMPTS.md#s02`, §10.1 style)
CORE IDEA: fixing a requirement gap on paper takes minutes; fixing it after code causes rework
VISUAL SPEC: `d07_s02_1.png` ≥ 1280px wide (2D animated scene, calm dark top 25%); Step 1 reveals left half with overlay "Early Check (Shift-Left) · Doc-এ fix সহজ"; Step 2 reveals right half with overlay "Late Fix · Code শেষ হলে Rework".

SLIDE 03: Functional vs Non-Functional Requirements
NEEDS IMAGE: no (direct 2-panel comparison)
CORE IDEA: every requirement splits into what it does (Functional) and how well (Non-Functional with numbers)
VISUAL SPEC: coded. Two large equal split panels (`ComparisonSplit`), Lucide `CheckCircle2` (left, Step 1: `rahim@test.com`/`Pass@123` → Dashboard, `Wrong@999` → error) and `ShieldCheck` (right, Step 2: ৩ সেকেন্ড load target badge, password masked `••••`, Chrome + mobile). Footer chip: "Measurable সংখ্যা ছাড়া test করা যায় না"।

SLIDE 04: Finding Unclear & Missing Details
NEEDS IMAGE: no (2x2 lens cards + highlighted quote strip)
CORE IDEA: four quick checks expose hidden ambiguity and missing rules in any requirement
VISUAL SPEC: coded. Top quote banner displaying raw Login requirement with glowing amber highlights on `quickly`, `strong`, `too many`, `clear`. Below: 2×2 grid (`Matrix2x2`), one card per step (1. Red-Flag Words · 2. Error Path · 3. Boundary · 4. After-State) with Lucide `Search`, `AlertTriangle`, `SlidersHorizontal`, `RotateCcw`. Bottom chip: "না লেখা থাকলে সাথে সাথে bug না — আগে question"।

SLIDE 05: Anatomy of a User Story
NEEDS IMAGE: no (coded SVG branching tree)
CORE IDEA: one User Story breaks cleanly into Who (`As a`), What (`I want`), and Why (`So that`)
VISUAL SPEC: coded. Special form: **Tree / Branching Diagram**. Left root card (`Login User Story`) connected by 3 smooth SVG cubic-Bézier curves to 3 stacked right-hand cards that reveal one per step (`As a` → registered user · `I want` → email & password login · `So that` → safely access dashboard). SVG curve draws smoothly with each step.

SLIDE 06: User Story vs Acceptance Criteria (AC)
NEEDS IMAGE: yes (detailed 2D animated-series split in tailor shop: Tanvir waving broad photo vs tailor measuring Tanvir while ticking checklist slip; prompt in `IMAGE_PROMPTS.md#s06`, §10.1 style)
CORE IDEA: User Story is the high-level big picture; Acceptance Criteria is the exact Done checklist
VISUAL SPEC: `d07_s06_1.png` ≥ 1280px wide; Step 1 reveals left half with overlay "User Story · বড় ছবি (কে, কী, কেন)"; Step 2 reveals right half with overlay "Acceptance Criteria · Exact Done Checklist" + 3 crisp QA check pills below (`Pass/Fail বলা যায়?` · `Negative case আছে?` · `Exact সংখ্যা আছে?`).

SLIDE 07: Given-When-Then (BDD Format)
NEEDS IMAGE: no (coded sequential ProcessLane)
CORE IDEA: Given (state) → When (action) → Then (observable outcome) removes all guesswork
VISUAL SPEC: coded. Special form: **ProcessLane** of 3 wide horizontal cards with drawn SVG connector arrows between them, revealing 1 per step (`Given`: ৪ বার ভুল দিয়েছে → `When`: 5th বার `Wrong@999` দিয়ে Login click → `Then`: ১৫ মিনিট lock + `And` exact message badge). Bottom note chip: "Manual QA-র সেরা checklist · `Then` কখনো vague না"।

SLIDE 08: Walkthrough 1 — Sample User Story US-101
NEEDS IMAGE: no (coded Jira User Story ticket mock with gap markers)
CORE IDEA: reading real draft AC line-by-line immediately exposes hidden gaps
VISUAL SPEC: coded. Special form: **Annotated Ticket Card** (`BugReportMonospace`-style card). Left/main monospace Jira ticket box showing `US-101` header + 3 Draft AC rows; on Steps 1, 2, 3 each AC row highlights and draws a clean right-side callout marker showing the exact gap (`Empty/Uppercase?` · `Exact error text?` · `কতবার / কতক্ষণ / Unlock?`).

SLIDE 09: Walkthrough 2 — 5 Questions for the Team
NEEDS IMAGE: no (5 numbered question rows with stakeholder tags)
CORE IDEA: turn every gap into a specific question for the right owner and record answers on the ticket
VISUAL SPEC: coded. 5 clean full-width rows (1 per step: `Q1`–`Q5`) with large readable Bangla/English questions (`≥ 22px`) and right-aligned stakeholder chips (`PO`, `PO · Designer`, `PO · Dev`). Bottom Golden Rule banner: "Guess না — Requirement Analysis Notes ও Jira ticket-এ উত্তর লিখে রাখো"।

SLIDE 10: ঝালাই (Recap)
NEEDS IMAGE: no (4-card summary grid)
CORE IDEA: read early, hunt gaps, structure Story + GWT AC, ask and write answers down
VISUAL SPEC: coded. `RecapGrid` with 4 equal cards (Lucide `BookOpenCheck`, `Search`, `ListChecks`, `ClipboardCheck`) fading in on autoplay + bold closing punchline: "Requirement clear হলে অর্ধেক bug code-এর আগেই আটকানো যায়।" No next-video teaser.

---

TABLE: slide to images
- s01: 1 image (`d07_s01_1.png`)
- s02: 1 image (`d07_s02_1.png`)
- s06: 1 image (`d07_s06_1.png`)
- Other 7 slides (s03, s04, s05, s07, s08, s09, s10): 0 images (coded)

CONSISTENCY NOTE: Attach `public/slides/_style/anchor.png` as the style reference for `d07_s01_1.png`, then attach BOTH `anchor.png` and the verified `d07_s01_1.png` as references for `d07_s02_1.png` and `d07_s06_1.png`.
