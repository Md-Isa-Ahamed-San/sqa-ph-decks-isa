# Visual Spec: M02 V04 — Equivalence Partitioning & Boundary Value Analysis (Stage 3)

Decision: **3 images needed (`s01`, `s02`, `s04`)**, prompts in `IMAGE_PROMPTS.md`. The other 7 slides need none (coded). Build starts only after the 3 images exist and are verified in `public/slides/10_equivalence_partitioning_boundary_value_analysis/`.
Colour code (theme tokens only): Primary accent (`var(--accent)`) for Valid Partition / BVA Boundaries / Active Step / Combined Output; Secondary cyan (`var(--qc-accent)` / `var(--blue)`) for 2-Point & 3-Point Pins / Ordered Rules / Technical Tags; Warm amber (`var(--test-accent)` / `var(--orange)`) for 3-Point High-Risk / Step Size / Warning Callouts; Alert red (`var(--red)`) for Invalid Partitions / Off-by-One Bug / Error Masking.
Mobile-fill: all content blocks ≥ 80% of the free area (`y: 195–940`, AGENTS rule 17); all 3 images ≥ 1280px wide (rule 18) with % positioned HTML overlay chips (≥ 20px).

---

SLIDE 01: Hook — Equivalence Partitioning & Boundary Value Analysis
NEEDS IMAGE: yes (detailed 2D animated-series scene: Nabila at night theme-park roller-coaster height gate with 3-band measuring post, riders in all 3 height zones & child tiptoeing right on the boundary line; prompt in `IMAGE_PROMPTS.md#s01`, §10.1 style)
CORE IDEA: group thousands of inputs into 3 clear zones (EP) and hit the exact gate edges (BVA) to catch bugs fast
VISUAL SPEC: `d10_s01_1.png` ≥ 1280px wide (2D animated scene, calm night-sky top 22%); overlay chip "Height Gate (120–190 cm) · ৩টা Zone + ২টা Edge" (left), "Smart Form Testing · Age · Amount · Password" (right); 3 HeroTitle agenda chips (`Equivalence Partitioning`, `2-Point & 3-Point BVA`, `Age, Amount & Password`). Autoplay.

SLIDE 02: Why Black-Box Test Design Techniques?
NEEDS IMAGE: yes (detailed 2D animated-series before/after: Nabila buried under endless printout strips at midnight vs calm Nabila reading 1 requirement sheet beside a sealed black box & 4-drawer toolbox; prompt in `IMAGE_PROMPTS.md#s02`, §10.1 style)
CORE IDEA: exhaustive testing is impossible, so QA uses 4 specification-based black-box techniques — starting with EP and BVA
VISUAL SPEC: `d10_s02_1.png` ≥ 1280px wide (2D animated scene, calm top-left 22% & bottom 13%); Step 1 reveals left overlay "Exhaustive Testing · ৪,৯০১+ Valid, অসম্ভব!"; Step 2 reveals bottom 4 Black-Box technique strip.

SLIDE 03: Equivalence Partitioning (EP): Valid & Invalid Classes
NEEDS IMAGE: no (coded 3-Zone Number-Line Partition Bar)
CORE IDEA: divide inputs into same-behavior groups (Invalid Low, Valid, Invalid High) and pick 1 representative value per class
VISUAL SPEC: coded. Special form: **3-Zone Number-Line Partition Bar** for **Password Length (`8–20` chars)**. Horizontal full-width segmented bar revealing left-to-right: Step 1 Invalid Low (`< 8` → `1234`, `4` chars, Blocked), Step 2 Valid (`8–20` → `Pass@1234567`, `12` chars, Accepted), Step 3 Invalid High (`> 20` → `25` chars, Blocked + `"ওপরের Invalid ভুলো না!"`) + footer chip noting unordered EP (`bKash` · `Nagad` · `Card`).

SLIDE 04: Boundary Value Analysis (BVA): Why Bugs Hide at Edges
NEEDS IMAGE: yes (detailed 2D animated-series theme-park scene: teenager walks smoothly through middle cyan zone while Nabila spots a bug/glitch right on the lower height boundary line; prompt in `IMAGE_PROMPTS.md#s04`, §10.1 style)
CORE IDEA: developer off-by-one typos (`> 8 && < 20`) hide from middle EP values but get caught immediately at the edge (`Pass@123` = 8 chars), and BVA only works on ordered partitions
VISUAL SPEC: `d10_s04_1.png` ≥ 1280px wide; Step 1 reveals full scene with overlay chips "Middle Passes (12 chars) · > 8 && < 20 Bug লুকায়" over center check and "Edge Catches Bug (Pass@123 = 8 chars)!" over magnifying glass; Step 2 reveals glowing bottom banner "Interview Rule: BVA = Ordered Partitions Only (Dropdown-এ না, শুধু EP!)".

SLIDE 05: 2-Point vs 3-Point BVA (Age `18–60`)
NEEDS IMAGE: no (coded Dual Number-Line Boundary Track)
CORE IDEA: 2-Point BVA tests 2 values per boundary (4 total: `17, 18, 60, 61`), while 3-Point BVA adds the inside neighbors (6 total: `17, 18, 19, 59, 60, 61`) for high-risk fields
VISUAL SPEC: coded. Special form: **Dual Number-Line Boundary Track** for `Age: 18–60`. Step 1 lights Top Track (**2-Point = 4 Values**: `17, 18` & `60, 61`, badge `"মোট ২টা না, প্রতি border-এ ২টা = ৪টা!"`); Step 2 lights Bottom Track (**3-Point = 6 Values**: `17, 18, 19` & `59, 60, 61` with amber highlight on `19` & `59`); Step 3 reveals decision strip (Regular → 2-Point · High-Risk Payment → 3-Point catches `==` bug).

SLIDE 06: Combining EP & BVA: 3-Step Smart Workflow
NEEDS IMAGE: no (coded 3-Step Horizontal Flow Lane)
CORE IDEA: combine EP and BVA in 3 steps to shrink infinite inputs down to 5 smart values (`17, 18, 30, 60, 61`)
VISUAL SPEC: coded. Special form: **3-Step Horizontal Flow Lane** (`ProcessLane`) with glowing directional arrows on `Age: 18–60`: Step 1 **EP Partition Map** (`<18 | 18–60 | >60`), Step 2 **Pin BVA Edges** (`17, 18, 60, 61` — callout `"এই ৪টাই ৩টা EP zone cover করে!"`), Step 3 **+1 Nominal & Deduplicate** (`+30` → 5 final glowing value chips `17 · 18 · 30 · 60 · 61`).

SLIDE 07: Real-World Form Traps: 3 Must-Know Rules
NEEDS IMAGE: no (coded 3-column guardrail cards)
CORE IDEA: isolate invalid values to prevent Error Masking, match boundary neighbors to step size (`99.99`), and test extra invalid classes (`""`, `"abc"`, `0/-100`, `8 spaces`)
VISUAL SPEC: coded. `ThreeColumn` (1 card per step) with Lucide `ShieldAlert`, `Scale`, `Ban`: Step 1 **Invalid Isolation** (`Age 17 + 7-char Password` causes Error Masking — test 1 invalid per case), Step 2 **Step Size / Precision** (Whole `99/100` vs 2-decimal `99.99/100.00` & `5000.01`), Step 3 **Extra Invalid Classes** (Empty `""`, `"abc"`, `0 / -100`, `8 spaces`).

SLIDE 08: Walkthrough 1 — Age & Checkout Amount Matrix
NEEDS IMAGE: no (coded EP + BVA Comparison Sheet table)
CORE IDEA: apply 2-Point combined EP+BVA to Age (`18–60`) and High-Risk 3-Point combined EP+BVA to Checkout Amount (`100–5000` BDT)
VISUAL SPEC: coded. Full-width crisp matrix table (font ≥ 18px, columns `Field & Rule`, `EP (3 Classes)`, `BVA Strategy`, `Final Smart Set + Extras`): Step 1 reveals **Age (`18–60` yrs)** row (`17, 18, 30, 60, 61` + `""`, `"abc"`); Step 2 reveals **Checkout Amount (`100–5000` BDT · High-Risk)** 3-Point row (`99, 100, 101` & `4999, 5000, 5001` + `1500`); Step 3 highlights the Final 7 Amount set + `0`, `-100` & decimal `99.99 / 5000.01` pill.

SLIDE 09: Walkthrough 2 — Password Length Executable Test Cases
NEEDS IMAGE: no (coded Executable Test Case Sheet table)
CORE IDEA: convert Password Length (`8–20` chars) EP+BVA values straight into 6 ready-to-run Test Cases (`TC-PWD-01`–`06`)
VISUAL SPEC: coded. Full-width Google-Sheets-style Test Case table (`TC ID`, `Technique`, `Input (Length)`, `Expected Result`, font ≥ 18px): Step 1 `TC-PWD-01` (`Pass@12` = 7 → Blocked, PASS), Step 2 `TC-PWD-02` (`Pass@123` = 8) & `TC-PWD-03` (`Pass@1234567` = 12 → Accepted), Step 3 `TC-PWD-04` (20 → Accepted) & `TC-PWD-05` (21 → Blocked, PASS), Step 4 `TC-PWD-06` (`8 spaces` → Blocked, PASS).

SLIDE 10: ঝালাই (Recap)
NEEDS IMAGE: no (4-card summary grid)
CORE IDEA: remember EP valid+invalid classes, BVA ordered edges, 2-Point vs 3-Point, and Combine + Invalid Isolation
VISUAL SPEC: coded. `RecapGrid` with 4 equal cards (Lucide `LayoutGrid`, `ScanLine`, `SlidersHorizontal`, `ShieldCheck`) fading in on autoplay + bold closing punchline: `"সব input না, smart partition আর exact boundary-ই ধরে আসল bug।"` No next-video teaser.

---

TABLE: slide to images
- s01: 1 image (`d10_s01_1.png`)
- s02: 1 image (`d10_s02_1.png`)
- s04: 1 image (`d10_s04_1.png`)
- Other 7 slides (`s03`, `s05`–`s10`): 0 images (coded)

CONSISTENCY NOTE: Attach `public/slides/_style/anchor.png` as the style reference for `d10_s01_1.png`, then attach BOTH `anchor.png` and the verified `d10_s01_1.png` as references for `d10_s02_1.png` and `d10_s04_1.png`.
