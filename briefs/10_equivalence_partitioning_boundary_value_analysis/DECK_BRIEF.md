# Deck Brief: Equivalence Partitioning & Boundary Value Analysis

## 1. Deck Metadata
- **Video Number:** M02 V04 · **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Slug:** `10_equivalence_partitioning_boundary_value_analysis` (targets `src/decks/10_equivalence_partitioning_boundary_value_analysis/deck.ts`)
- **English Title:** Equivalence Partitioning & Boundary Value Analysis
- **Bengali Title:** EP ও BVA: Smart Test Data Design
- **Tags:** `["black-box","equivalence-partitioning","boundary-value-analysis","2-point-bva","3-point-bva","test-data"]`
- **Total Slides:** 10 (script: `LOCKED_SCRIPT.md`, 980 spoken words, ~9–10 min). No Switch Cue Slides (slide-first number lines & walkthrough sheets), no wheel, no next-video teaser. 3 slides use AI images (`s01`, `s02`, `s04`), see `IMAGE_PROMPTS.md`; the other 7 are coded.
- **Audience:** absolute beginners, mobile viewers. Easy spoken Bangla, technical terms in English, picture first.
- **Running Story & Example:** **Nabila** (Junior QA engineer) — Theme park roller coaster height gate (`120–190 cm`) analogy → **Password Length** (`8–20` chars, `Pass@123` = 8 chars), **Age** (`18–60` years), and **Checkout Amount** (`100–5000` BDT).

---

## 2. Slides

### Phase 1: Why Black-Box Design & Equivalence Partitioning (কেন Technique আর EP)

**Slide 01: `HeroTitle` — Hook: Equivalence Partitioning & Boundary Value Analysis**
- **Eyebrow:** Module 02 · Video 04
- **Title:** <span class="hl">Equivalence Partitioning</span> & <span class="hl">BVA</span>
- **Subtitle (BN):** হাজারটা input না—smart group আর border-এ bug ধরা
- **Content:** Agenda chips: Equivalence Partitioning · 2-Point & 3-Point BVA · Age, Amount & Password
- **Steps:** 0 (autoplay)
- **Script Beats:**
  1. Nabila theme park-এ roller coaster gate-এ দাঁড়াল: height `120 cm` থেকে `190 cm`।
  2. প্রতিটা centimeter check না করে পুরো লাইন ৩টা group-এ ভাগ হয়: `<120`, `120–190`, `>190`।
  3. আসল ঝামেলা ঠিক গেটের দাগে: `119 vs 120` আর `190 vs 191`!
  4. আজ Junior QA Nabila-র সাথে শিখব Age, Amount ও Password Length-এ EP আর BVA।
- **Visual Need:** analogy scene (`d10_s01_1.png` — glowing theme-park height gate with 3 zones + edge markers → glowing form input card)
- **Form check:** `shape=the hook story; form=hero with image; why=opener stays simple`
- **Notes:** Deliver Nabila's roller coaster height gate hook warmly, then pivot straight into smart test data design.

**Slide 02: `ConceptSplit` — Why Black-Box Test Design Techniques?**
- **Eyebrow:** Black-Box Overview · ISTQB
- **Title:** Why <span class="hl">Black-Box</span> Test Design?
- **Subtitle (BN):** সব input test করা অসম্ভব—তাই requirement দেখে smart technique
- **Content:**
  - Step 1 (Left): **Exhaustive Testing = Impossible** — Checkout Amount `100–5000` BDT-তেই ৪,৯০১ valid + অসীম invalid সংখ্যা।
  - Step 2 (Right): **4 ISTQB Black-Box Techniques** (code না দেখে requirement থেকে):
    - **1. Equivalence Partitioning (EP)** *(Today's Focus)*
    - **2. Boundary Value Analysis (BVA)** *(Today's Focus)*
    - 3. Decision Table Testing · 4. State Transition Testing *(Other lessons)*
- **Steps:** 2
- **Script Beats:**
  1. Test Case-এর Test Data ঘরে কোন value বসাব? `100–5000` BDT-তেই ৪,৯০১ valid + অসীম invalid—Exhaustive Testing অসম্ভব।
  2. তাই code না দেখেই requirement পড়ে ৪টা Black-Box Technique use হয়: EP, BVA, Decision Table, State Transition।
  3. আজকের পুরো focus শুরুর দুটো—EP আর BVA, যা প্রতিদিনের input field testing-এ সবচেয়ে কাজে লাগে।
- **Visual Need:** analogy scene (`d10_s02_1.png` — split: chaotic cloud of countless random inputs vs sleek funnel focusing into 4 glowing diamond technique gems)
- **Form check:** `shape=two sides (exhaustive chaos vs systematic black-box techniques); form=split; why=contrasts impossible random guessing against the 4 specification-based techniques`
- **Notes:** Keep Decision Table and State Transition as 1-line mentions only (scope fence for M02 V05; no teaser).

**Slide 03: `ThreeColumn` — Equivalence Partitioning (EP): Valid & Invalid Classes**
- **Closest fit:** `ThreeColumn`. Missing: renders a horizontal **3-Zone Number-Line Partition Bar** (`Invalid Low < 8` | `Valid 8–20` | `Invalid High > 20`) with glowing representative pins (`4`, `12`, `25` chars) plus a compact bottom note on unordered lists (`bKash`, `Nagad`, `Card`).
- **Eyebrow:** Technique 01 · Grouping
- **Title:** <span class="hl">Equivalence Partitioning</span> (EP)
- **Subtitle (BN):** একই আচরণের input = ১টা group, প্রতিটা থেকে ১টা representative value
- **Content:**
  - Range header: **Password Length (`8` to `20` chars)**
  - Step 1 (Left zone): **Invalid Low (`< 8` chars)** — Rep: `1234` (`4` chars) → Blocked
  - Step 2 (Center zone): **Valid (`8–20` chars)** — Rep: `Pass@1234567` (`12` chars) → Accepted
  - Step 3 (Right zone): **Invalid High (`> 20` chars)** — Rep: `25` chars → Blocked *(Don't forget `> Max`!)* + Footer chip: **Unordered EP** (`bKash` · `Nagad` · `Card`)
- **Steps:** 3
- **Script Beats:**
  1. EP মানে একই behavior-এর input-কে group করে প্রতিটা group থেকে মাত্র ১টা value নেওয়া (Password `8–20` chars)।
  2. Step 1 Invalid Low (`< 8`): `1234` (`4` chars) block · Step 2 Valid (`8–20`): `Pass@1234567` (`12` chars) accept।
  3. Step 3 Invalid High (`> 20`): `25` chars block — ওপরের invalid class ভুলে যেও না! Unordered option-এও (`bKash`, `Nagad`, `Card`) EP চলে।
- **Visual Need:** none (coded 3-Zone Number-Line Partition Bar)
- **Form check:** `shape=breakdown of an ordered range into 3 partitions; form=3-zone number-line partition bar; why=a horizontal 3-zone bar lets beginners redraw valid and both invalid classes from memory`
- **Notes:** Emphasize on Step 3 that closed ranges always have TWO invalid partitions (below Min AND above Max).

---

### Phase 2: Boundary Value Analysis & Combining Techniques (Border-এ Bug ও Smart Combination)

**Slide 04: `ComparisonSplit` — Boundary Value Analysis (BVA): Why Bugs Hide at Edges**
- **Eyebrow:** Technique 02 · Edge Bugs · Interview Favorite
- **Title:** <span class="hl">Boundary Value Analysis</span> (BVA)
- **Subtitle (BN):** Off-by-one bug মাঝখানে না, ঠিক border-এ লুকায়!
- **Content:**
  - Step 1 (Left/Top): **Off-by-One Bug (`>` vs `>=`)** — Developer লিখল `> 8 && < 20`: `12` chars Pass করে, কিন্তু ঠিক border-এর `Pass@123` (`8` chars) ভেঙে যায়!
  - Step 2 (Right/Bottom): **Strict BVA Rule (Interview Favorite)** — BVA চলে **শুধু Ordered Partitions**-এ (Number, Amount, Length, Date)। Country/Payment dropdown-এ BVA না, শুধু EP!
- **Steps:** 2
- **Script Beats:**
  1. EP-তে `12` chars Pass পেলেও field safe না—developer `>= 8 && <= 20`-এর বদলে ভুলে `> 8 && < 20` লিখে ফেলতে পারে।
  2. তখন `12` chars Pass করে, কিন্তু ঠিক border-এর `Pass@123` (`8` chars) ভেঙে যায়! BVA ঠিক edge-এ bug ধরে।
  3. *(Slow, by mouth — Junior interview callout)* BVA চলে শুধু ordered partitions-এ; Country বা Payment dropdown-এ শুধু EP!
- **Visual Need:** process image (`d10_s04_1.png` — horizontal 3-zone neon range track with a glowing magnifying lens locked onto the left boundary edge post revealing a bug right on the line)
- **Form check:** `shape=two sides (middle passes vs edge catches off-by-one bug); form=split; why=contrasts safe middle values against boundary bugs and locks in the ordered-only rule`
- **Notes:** Slow down on Step 2 for the ordered-only Junior QA interview rule.

**Slide 05: `ComparisonSplit` — 2-Point vs 3-Point BVA (Age `18–60`)**
- **Closest fit:** `ComparisonSplit`. Missing: renders a stacked **Dual Number-Line Boundary Track** for `Age: 18–60` (Top track = **2-Point BVA** with 4 glowing pins `17, 18` & `60, 61`; Bottom track = **3-Point BVA** with 6 glowing pins `17, 18, 19` & `59, 60, 61`) + Step 3 decision strip.
- **Eyebrow:** BVA Depth · ISTQB CTFL 4.0
- **Title:** <span class="hl">2-Point</span> বনাম <span class="hl">3-Point</span> BVA
- **Subtitle (BN):** Age `18–60` দিয়ে প্রতি border-এ ২টা বনাম ৩টা value
- **Content:**
  - Step 1 (**Top Track — 2-Point BVA = 4 Values**): Lower `17` (Invalid), `18` (Valid) · Upper `60` (Valid), `61` (Invalid) · Badge: `"মোট ২টা না, প্রতি border-এ ২টা = ৪টা!"`
  - Step 2 (**Bottom Track — 3-Point BVA = 6 Values**): Lower `17, 18, 19` · Upper `59, 60, 61` *(adds inside neighbors `Min+1`, `Max-1`)*
  - Step 3 (**When to Choose**): Regular fields → **2-Point** (`<` vs `<=`) · High-risk Payment/Security → **3-Point** (ভুলে `==` লিখলেও ধরে!)
- **Steps:** 3
- **Script Beats:**
  1. Age `18–60` দিয়ে BVA-র ২টা standard উপায় দেখি।
  2. Step 1 (2-Point): প্রতি border-এ ২টা = `17, 18` এবং `60, 61` (মোট ৪টা, ২টা না!)।
  3. Step 2 (3-Point): ভেতরের neighbor যোগ = `17, 18, 19` ও `59, 60, 61` (মোট ৬টা)।
  4. Step 3: Regular field-এ 2-Point, high-risk Payment হলে 3-Point (`==` bug-ও ধরে); interview-তে Age `18–60` খুব আসে!
- **Visual Need:** none (coded Dual Number-Line Boundary Track)
- **Form check:** `shape=ordered boundary markers comparing 2-point vs 3-point; form=dual number-line track with boundary pins; why=directly shows why 2-point yields 4 values and 3-point yields 6 values on the same range`
- **Notes:** Point directly to the extra `19` and `59` glowing pins on Step 2 so students visually lock in 4 vs 6 values.

**Slide 06: `ProcessLane` — Combining EP & BVA: 3-Step Smart Workflow**
- **Eyebrow:** Smart Coverage Workflow
- **Title:** EP + BVA Combine করার <span class="hl">৩ ধাপ</span>
- **Subtitle (BN):** অসীম সংখ্যা থেকে মাত্র ৫টা smart value-তে full coverage
- **Content:**
  - 3 connected lane steps (1 per click) on **Age (`18–60`)**:
    1. **Step 1 · EP Partition Map** — `< 18` (Invalid Low) · `18–60` (Valid) · `> 60` (Invalid High)
    2. **Step 2 · Pin BVA Edges** — `17, 18, 60, 61` *(এই ৪টাই একাই ৩টা EP partition cover করে!)*
    3. **Step 3 · +1 Nominal & Clean** — মাঝের `30` যোগ + duplicate বাদ → Final 5: **`17, 18, 30, 60, 61`**
- **Steps:** 3
- **Script Beats:**
  1. বাস্তবে Nabila EP আর BVA আলাদা চালায় না—৩ ধাপে combine করে।
  2. Step 1 (EP Map): `< 18`, `18–60`, `> 60`—৩টা group আঁকো।
  3. Step 2 (BVA Edges): `17, 18, 60, 61` বসাও—এই ৪টাই অলরেডি ৩টা EP zone cover করে ফেলে!
  4. Step 3 (+1 Nominal): মাঝের স্বাভাবিক valid value `30` যোগ করে duplicate বাদ দাও → মাত্র ৫টা value-তে পূর্ণ coverage!
- **Visual Need:** none (coded 3-Step Horizontal Flow Lane with connecting arrows + final 5-chip output bar)
- **Form check:** `shape=ordered steps with notes (3-step EP+BVA workflow); form=horizontal process lane; why=turns combining EP and BVA into a repeatable 3-step recipe students can draw`
- **Notes:** Highlight the "aha!" insight on Step 2 that BVA values already sit inside all 3 EP zones.

**Slide 07: `ThreeColumn` — Real-World Form Traps: 3 Must-Know Rules**
- **Eyebrow:** Practical Form Discipline
- **Title:** Real Form-এর <span class="hl">৩টা Input Trap</span>
- **Subtitle (BN):** Invalid Isolation, Step Size আর Extra Invalid Classes
- **Content:**
  - 3 equal columns (1 per step):
    1. **1. Invalid Isolation** — Valid মেশানো যায়, কিন্তু **Invalid সবসময় আলাদা Test Case-এ**! একসাথে `Age 17 + 7-char Password` দিলে **Error Masking** হয়।
    2. **2. Step Size / Precision** — Whole BDT-তে neighbor `99 / 100`, কিন্তু 2-decimal paisa হলে **`99.99 / 100.00`** আর **`5000.01`**!
    3. **3. Extra Invalid Classes** — Range-এর বাইরেও **Empty `""`**, **Non-numeric `"abc"`**, **`0 / -100`**, আর **`8 spaces`** আলাদা check করো।
- **Steps:** 3
- **Script Beats:**
  1. Walkthrough-এ যাওয়ার আগে বাস্তব web form-এর ৩টা trap জেনে রাখো।
  2. Step 1 (Invalid Isolation): এক টেস্টে দুটো invalid দিলে ১টা error আরেকটা bug ঢেকে দেয় (Error Masking)।
  3. Step 2 (Step Size): Decimal paisa হলে `100.00`-এর neighbor `99` না, `99.99` আর ওপরেরটা `5000.01`!
  4. Step 3 (Extra Invalids): Empty `""`, `"abc"`, `0/-100`, আর Password-এ `8 spaces` আলাদা invalid class।
- **Visual Need:** none (coded 3-column guardrail cards with Lucide `ShieldAlert`, `Scale`, `Ban`)
- **Form check:** `shape=equal independent items (3 practical form rules); form=cards (3 columns); why=three independent field-testing guardrails fit equal cards cleanest`
- **Notes:** Keep crisp contrast between valid combination (OK) and invalid combination (Error Masking = Avoid).

---

### Phase 3: Hands-On Walkthrough & Recap (Age, Amount, Password Length ও ঝালাই)

**Slide 08: `ThreeColumn` — Walkthrough 1: Age & Checkout Amount Matrix**
- **Closest fit:** `ThreeColumn`. Missing: renders a clean full-width **EP + BVA Test Data Matrix** comparing **Age (`18–60`, 2-Point)** and **Checkout Amount (`100–5000` BDT, High-Risk 3-Point)** with columns `Field & Rule`, `EP Classes`, `BVA Strategy & Values`, `Final Smart Set + Extras`.
- **Eyebrow:** Walkthrough · Part 1 · Age & Amount
- **Title:** Walkthrough 1: <span class="hl">Age</span> ও Checkout <span class="hl">Amount</span>
- **Subtitle (BN):** 2-Point (Age) আর High-Risk 3-Point (Amount) এক নজরে
- **Content:**
  - Step 1 (**Row 1 — Age `18–60` yrs · Registration**): EP `10, 30, 75` · 2-Point `17, 18, 60, 61` · Final 5: **`17, 18, 30, 60, 61`** + Extras: `""`, `"abc"`
  - Step 2 (**Row 2 — Amount `100–5000` BDT · Checkout High-Risk**): EP `50, 1500, 7000` · **3-Point BVA:** `99, 100, 101` & `4999, 5000, 5001`
  - Step 3 (**Amount Final Smart Set + Traps**): Final 7: **`99, 100, 101, 1500, 4999, 5000, 5001`** + Extras: `0`, `-100` *(Paisa হলে `99.99 / 5000.01`)*
- **Steps:** 3
- **Script Beats:**
  1. চলো Nabila-র সাথে শুরুর দুটো field—Age আর Checkout Amount—clean matrix-এ সাজাই।
  2. Step 1 (Age `18–60`): EP + 2-Point combine করে ৫টা smart value (`17, 18, 30, 60, 61`) + `""`, `"abc"`।
  3. Step 2 (Amount `100–5000` BDT): High-risk টাকা-পয়সার field বলে 3-Point BVA (`99, 100, 101` ও `4999, 5000, 5001`) + middle `1500`।
  4. Step 3: মোট ৭টা smart value + `0`, `-100` (আর paisa থাকলে `99.99` ও `5000.01`)!
- **Visual Need:** none (coded EP + BVA Walkthrough Matrix table)
- **Form check:** `shape=structured data matrix (curriculum walkthrough); form=sheet table; why=presents Age and Amount EP+BVA test data cleanly side by side on mobile`
- **Notes:** Call out explicitly why Checkout Amount upgrades to 3-Point BVA while Age uses 2-Point BVA.

**Slide 09: `ThreeColumn` — Walkthrough 2: Password Length Executable Test Cases**
- **Closest fit:** `ThreeColumn`. Missing: renders a crisp full-width **Executable Test Case Sheet** (`TC ID`, `Technique`, `Test Input (Length)`, `Expected Result`) for **Password Length (`8–20` chars)** revealing rows progressively across 4 steps.
- **Eyebrow:** Walkthrough · Part 2 · Password Length (`8–20` chars)
- **Title:** Walkthrough 2: <span class="hl">Password Length</span> Test Cases
- **Subtitle (BN):** `8–20` chars থেকে ৬টা executable Test Case (`TC-PWD-01`–`06`)
- **Content:**
  - Step 1: `TC-PWD-01` | BVA Lower Invalid | `Pass@12` (`7` chars) | Blocked: `"Password must be 8–20 characters"` *(PASS)*
  - Step 2: `TC-PWD-02` | BVA Lower Valid | `Pass@123` (`8` chars) | Accepted · `TC-PWD-03` | EP Nominal | `Pass@1234567` (`12` chars) | Accepted
  - Step 3: `TC-PWD-04` | BVA Upper Valid | `20` chars | Accepted · `TC-PWD-05` | BVA Upper Invalid | `21` chars | Blocked *(PASS)*
  - Step 4: `TC-PWD-06` | Extra Invalid | `"        "` (`8 spaces`) | Blocked: space-only rejected *(PASS)*
- **Steps:** 4
- **Script Beats:**
  1. এবার ৩ নম্বর field—Password Length (`8–20` chars)—সরাসরি executable Test Case table-এ বসাই।
  2. Step 1: `TC-PWD-01` (`Pass@12`, `7` chars) → block + exact error = PASS।
  3. Step 2: `TC-PWD-02` (`Pass@123`, `8` chars) আর `TC-PWD-03` (`Pass@1234567`, `12` chars) → Accepted।
  4. Step 3: `TC-PWD-04` (`20` chars) Accepted, `TC-PWD-05` (`21` chars) Blocked · Step 4: `TC-PWD-06` (`8 spaces`) Rejected — মাত্র ৬টা Test Case-এই rock-solid!
- **Visual Need:** none (coded Executable Test Case Sheet table)
- **Form check:** `shape=structured sheet rows (curriculum deliverable); form=sheet table; why=shows how EP+BVA values become real executable Test Cases with Expected Results`
- **Notes:** Point back to `Pass@123` (`8` chars) as the familiar password from earlier decks sitting right on the lower boundary.

**Slide 10: `RecapGrid` — ঝালাই (Recap)**
- **Eyebrow:** Recap · Key Takeaways
- **Title:** ৪টা কথা <span class="hl">মনে রাখো</span>
- **Subtitle (BN):** Nabila-র Height Gate থেকে আজকের ঝালাই
- **Content:**
  - 4 cards (autoplay):
    1. **Equivalence Partitioning** — Valid + Invalid (`< Min` ও `> Max`) group, প্রতিটা থেকে ১টা value
    2. **Boundary Value Analysis** — Off-by-one (`<` vs `<=`) bug ধরে border-এ; শুধু **ordered** partitions-এ!
    3. **2-Point vs 3-Point** — 2-Point = `4` values (প্রতি border-এ ২টা); High-risk = 3-Point (`6` values)
    4. **Combine + Isolate** — EP + BVA = ৫–৭টা smart value; প্রতিটা Invalid সবসময় **আলাদা** Test Case-এ!
  - Punchline: "সব input না, smart partition আর exact boundary-ই ধরে আসল bug।" *(No next-video teaser per AGENTS rule 12.)*
- **Steps:** 0 (autoplay)
- **Script Beats:**
  1. এক: EP—Valid আর Invalid (কম ও বেশি দুটোই) group করে প্রতিটা থেকে ১টা value।
  2. দুই: BVA—off-by-one bug ধরে border-এ, আর চলে শুধু ordered partitions-এ।
  3. তিন: 2-Point দেয় ৪টা value; high-risk field হলে 3-Point দেয় ৬টা।
  4. চার: EP + BVA combine করে ৫–৭টা smart value নাও, আর প্রতিটা Invalid আলাদা Test Case-এ test করো।
- **Visual Need:** none (coded RecapGrid with 4 cards + closing punchline)
- **Form check:** `shape=equal independent items; form=cards; why=recap stays simple`
- **Notes:** End cleanly on the punchline — do not tease M02 V05.

---

## 3. Assumptions
- Running example uses our Course Demo Web App's Registration, Profile, and Checkout fields (**Password Length `8–20` chars** anchored on `Pass@123` = 8 chars, **Age `18–60`**, and **Checkout Amount `100–5000` BDT**) to satisfy the exact M02 V04 curriculum walkthrough while maintaining continuity with `rahim@test.com` / `Pass@123`.
- Practical break is `none`: number lines, boundary tracks, and the 3-field walkthrough tables are delivered slide-first per AGENTS rule 11 for clear mobile readability.
- Zero unverified statistics or claims exist in the script or slides; all standard definitions were verified against ISTQB CTFL 4.0 and ISTQB Glossary.
