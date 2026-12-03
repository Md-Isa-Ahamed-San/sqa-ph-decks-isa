# Deck Brief: Test Scenario Identification

## 1. Deck Metadata
- **Video Number:** M02 V02 · **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Slug:** `08_test_scenario_identification` (targets `src/decks/08_test_scenario_identification/deck.ts`)
- **English Title:** Test Scenario Identification
- **Bengali Title:** Test Scenario বের করা ও Matrix তৈরি
- **Tags:** `["test-scenario","test-case","1-to-many","scenario-matrix","checkout-testing","positive-negative","granularity"]`
- **Total Slides:** 10 (script: `LOCKED_SCRIPT.md`, 889 spoken words, ~8–9 min). No Switch Cue Slides (slide-first walkthrough), no wheel, no next-video teaser. 3 slides use AI images (`s01`, `s02`, `s03`), see `IMAGE_PROMPTS.md`; the other 7 are coded.
- **Audience:** absolute beginners, mobile viewers. Easy spoken Bangla, technical terms in English, picture first.
- **Running Story & Example:** **Nadia** (Junior QA engineer) · E-Commerce Checkout (`US-201`: `rahim@test.com`, Wireless Mouse `৳1,200`, valid coupon `SAVE10` → `৳1,080`, expired coupon `EXPIRED50`, Dhaka shipping address & phone `01711-000000`, COD/Card payment, Order `#ORD-1042`).

---

## 2. Slides

### Phase 1: Test Scenario vs Test Case (Scenario কী ও কেন আগে)

**Slide 01: `HeroTitle` — Hook: Test Scenario Identification**
- **Eyebrow:** Module 02 · Video 02
- **Title:** Test <span class="hl">Scenario</span> Identification
- **Subtitle (BN):** Detailed Test Case-এর আগে পুরো Checkout-এর map বানানো
- **Content:** Agenda chips: Scenario vs Test Case · Deriving Scenarios · Scenario Matrix
- **Steps:** 0 (autoplay)
- **Script Beats:**
  1. Nadia Cox's Bazar trip-এর আগে রাস্তার মোড় না লিখে আগে Trip Checklist বানিয়েছে (Bus, Hotel, Sea beach, Return)।
  2. আগে ঠিক করছে কী কী জায়গায় যাবে; exact GPS steps পরে।
  3. আজ Nadia Junior QA; হাতে এসেছে E-Commerce Checkout feature।
  4. আজ শিখব Test Scenario কী, Test Case-এর তফাৎ, requirement থেকে Scenario বের করা, আর Test Scenario Matrix।
- **Visual Need:** analogy scene (`d08_s01_1.png` — Cox's Bazar route map with 4 checkpoints → E-Commerce Checkout card)
- **Form check:** `shape=the hook story; form=hero with image; why=opener stays simple`
- **Notes:** Deliver Nadia's Cox's Bazar trip analogy brightly, then pivot straight into her E-Commerce Checkout task.

**Slide 02: `ConceptSplit` — What is a Test Scenario? (And Why Start Here)**
- **Eyebrow:** Core Concept · Map First
- **Title:** <span class="hl">Test Scenario</span> কী, আর কেন আগে বানাই?
- **Subtitle (BN):** আগে ১০ মিনিটের map, যাতে কোনো flow বাদ না পড়ে
- **Content:**
  - Step 1 (Left): **Test Scenario (What to test)** — Feature-এ user কী কী কাজ করতে পারে তার ১-লাইনের high-level আইডিয়া (ISTQB: Test Condition / user flow); click steps এখনো না।
  - Step 2 (Right): **Why Start Here?** — সোজা ৫০টা Test Case লিখলে বড় ছবি হারায় ও flow বাদ পড়ে; ১০ মিনিটের Scenario map-এ PO/Lead এক নজরে পুরো coverage দেখে।
- **Steps:** 2
- **Script Beats:**
  1. Feature-এ user কী কী কাজ করতে পারে তার ১-লাইনের high-level আইডিয়াই Test Scenario (What to test)।
  2. ISTQB-তে এগুলোকে Test Condition বা user flow-ও বলে; exact click steps এখনো লিখি না।
  3. সোজা ৫০টা Test Case লিখতে বসলে বড় ছবি হারায় আর জরুরি flow বাদ পড়ে।
  4. আগে ১০ মিনিটে Scenario map বানালে PO ও QA Lead এক নজরে পুরো coverage দেখে নিতে পারে।
- **Visual Need:** process image (`d08_s02_1.png` — clean bird's-eye Scenario checklist map vs chaotic pile of 50 tangled cards with missed gap)
- **Form check:** `shape=two sides (scenario map first vs 50 cases straight); form=split; why=contrasts fast big-picture coverage against messy missed paths`
- **Notes:** Advance Step 1 for the definition, Step 2 to contrast fast coverage alignment against jumping straight into 50 cases.

**Slide 03: `ComparisonSplit` — Test Scenario vs Test Case**
- **Eyebrow:** Key Difference · Interview Favorite
- **Title:** <span class="hl">Test Scenario</span> বনাম <span class="hl">Test Case</span>
- **Subtitle (BN):** Map বলে কী test করব, GPS বলে কীভাবে
- **Content:**
  - Step 1 (Left): **Test Scenario** — **What** to test · ১ লাইন, high-level · আসে Requirement / User Story থেকে · কম সময় লাগে।
  - Step 2 (Right): **Test Case** — **How** to test · Preconditions, exact test data, step-by-step actions, expected result · আসে Test Scenario থেকে।
- **Steps:** 2
- **Script Beats:**
  1. Beginners-রা সবচেয়ে বেশি confuse হয় — Test Scenario আর Test Case এক না!
  2. Test Scenario হলো Trip-এর map: What to test, এক লাইন, Requirement থেকে আসে, fast।
  3. Test Case হলো turn-by-turn GPS: How to test, preconditions, exact data, steps, expected result।
  4. *(Slow, by mouth — Junior interview callout)* Interview-তে তফাৎ চাইলে: Scenario = What to test, Test Case = How to test।
- **Visual Need:** analogy scene (`d08_s03_1.png` — simplified 4-pin travel map vs sleek turn-by-turn GPS route over Checkout card)
- **Form check:** `shape=two sides; form=split; why=contrasts high-level What to test against detailed How to test`
- **Notes:** Slow down slightly on the Junior QA interview summary line (spoken by mouth, not turned into a Q&A slide).

**Slide 04: `ConceptSplit` — One Scenario → Many Test Cases (1-to-Many)**
- **Closest fit:** `ConceptSplit`. Missing: SVG cubic-Bézier branching curves fanning out from 1 left root Scenario card into 3 stacked right-hand Test Case cards.
- **Eyebrow:** 1-to-Many Relationship
- **Title:** ১টা Scenario → <span class="hl">অনেক Test Case</span>
- **Subtitle (BN):** 1-to-Many সম্পর্কটা Checkout Coupon দিয়ে দেখি
- **Content:**
  - Root card (left): **1 Test Scenario** — `"Verify discount coupon on Checkout"`
  - 3 connected branches (right, 1 per step):
    1. **`TC-01` (Positive)** — `৳1,200` Wireless Mouse + `SAVE10` → ১০% কমে `৳1,080`
    2. **`TC-02` (Negative)** — `EXPIRED50` → Error দেখায়, total `৳1,200`-ই থাকে
    3. **`TC-03` (Negative)** — Coupon box ফাঁকা রেখে Apply → Validation message
- **Steps:** 3
- **Script Beats:**
  1. ১টা Test Scenario মানেই ১টা Test Case না — সম্পর্কটা 1-to-Many।
  2. `TC-01` (Positive): ১,২০০ টাকার Mouse-এ `SAVE10` দিলে ১০% কমে ১,০৮০ টাকা।
  3. `TC-02` (Negative): `EXPIRED50` দিলে error, total ১,২০০ টাকাই থাকে।
  4. `TC-03`: ফাঁকা box-এ Apply click করলে validation message — এভাবে ১টা Scenario ভেঙে অনেক Test Case হয়।
- **Visual Need:** none (coded SVG branching tree — 1 root card + 3 cubic-Bézier branches)
- **Form check:** `shape=breakdown or parts of one thing; form=tree or branching diagram; why=one Checkout coupon scenario fans out cleanly into three distinct test cases`
- **Notes:** Point directly to how one short scenario line cleanly spawns three concrete test cases with real Checkout values.

---

### Phase 2: Deriving & Shaping Scenarios (Requirement থেকে পরিষ্কার Scenario)

**Slide 05: `ProcessLane` — Deriving Test Scenarios from Requirements (4 Steps)**
- **Eyebrow:** Repeatable QA Process
- **Title:** Requirement থেকে Scenario বের করার <span class="hl">৪ ধাপ</span>
- **Subtitle (BN):** Guess না করে systematic উপায়ে সব path ধরা
- **Content:**
  - 4 sequential lane cards with drawn SVG arrows (1 per step):
    1. **1. Split Sub-Areas** — Checkout ভাগ করো: `Cart` · `Coupon` · `Shipping` · `Payment`
    2. **2. Mark Rules** — User action ও business rule দাগ দাও (`10% off`, `required`)
    3. **3. Write Scenarios** — প্রতিটা rule থেকে ১টা Happy + ১টা Negative scenario
    4. **4. Tag `Req ID`** — পাশে `REQ-01`, `REQ-02` জুড়ে দাও যাতে কিছু বাদ না পড়ে
- **Steps:** 4
- **Script Beats:**
  1. এলোমেলো guess না করে QA চারটা সহজ step follow করে।
  2. Split Sub-Areas: Checkout-কে Cart, Coupon, Shipping, Payment-এ ভাগ।
  3. Mark Rules ও Write Scenarios: rule দাগ দিয়ে প্রতিটা থেকে Happy + Negative scenario।
  4. Tag `Req ID`: `REQ-01`/`REQ-02` জুড়ে দেওয়া যাতে কোনো requirement বাদ না পড়ে।
- **Visual Need:** none (coded ProcessLane of 4 horizontal cards with drawn SVG connector arrows)
- **Form check:** `shape=ordered steps, each with a note; form=lane of 4; why=deriving scenarios from requirements follows four strict sequential steps`
- **Notes:** Keep crisp left-to-right pacing across the 4 lane cards; students will immediately see these 4 steps applied on Slide 08.

**Slide 06: `Matrix2x2` — 4 Scenario Lenses: Beyond the Happy Path**
- **Eyebrow:** Complete QA Thinking
- **Title:** Happy Path-এর বাইরে <span class="hl">৪টা Lens</span>
- **Subtitle (BN):** আসল bug ধরতে চার দিক থেকেই ভাবো
- **Content:**
  - 4 cards in 2×2 grid (1 per step):
    1. **Positive (Happy Path)** — Valid coupon `SAVE10` দিলে total কমে `৳1,080`
    2. **Negative** — `EXPIRED50`, ফাঁকা address, declined card → ঠিক error দেখানো মানে **Pass**!
    3. **Edge** — Place Order দ্রুত ২ বার click → যেন duplicate order না হয়
    4. **End-to-End (E2E)** — `rahim@test.com` Cart → `SAVE10` → Dhaka → COD → `#ORD-1042` + Cart empty
- **Steps:** 4
- **Script Beats:**
  1. শুধু সব ঠিক থাকলে কী হবে দেখলেই ভালো QA হওয়া যায় না — ৪টা lens দিয়ে দেখো।
  2. Positive (`SAVE10` → `৳1,080`) ও Negative (`EXPIRED50`, ফাঁকা address, declined card; expected error = Pass!)।
  3. Edge: Place Order বাটনে দ্রুত দুবার click করলে যেন duplicate order না হয়।
  4. End-to-End: `rahim@test.com`-এর Cart থেকে `#ORD-1042` ও Cart empty পুরো journey একসাথে।
- **Visual Need:** none (coded 2×2 grid with Lucide `CheckCircle2`, `ShieldAlert`, `Zap`, `Route`)
- **Form check:** `shape=equal independent items; form=cards (2x2 grid); why=four complementary QA angles applied to the same Checkout feature`
- **Notes:** Emphasize the Negative = Pass reminder on Step 2 and why E2E catches broken handoffs between Checkout steps on Step 4.

**Slide 07: `ThreeColumn` — Granularity & Clean Naming Rules**
- **Eyebrow:** Quality Standards
- **Title:** ঠিক সাইজ (<span class="hl">Granularity</span>) আর Naming Rule
- **Subtitle (BN):** খুব বড় না, খুব ছোট না — এক লাইনে একটাই rule
- **Content:**
  - 3 contrast columns (1 per step):
    1. **Too Broad (Avoid)** — `"Verify Checkout works"` · Coupon, Address, Card কিছুই বোঝা যায় না
    2. **Too Tiny (Avoid)** — `"Verify typing SAVE10 shows capital letters"` · এটা Test Case detail, Scenario না
    3. **Just Right (Good)** — `"TS-CHK-03: Verify applying a valid coupon reduces order total"` · পরিষ্কার এক business rule
  - Bottom Naming Strip (revealed with Step 3): `Verify ... দিয়ে শুরু` · `এক লাইনে একটাই rule` · `Consistent ID (TS-CHK-01)`
- **Steps:** 3
- **Script Beats:**
  1. Scenario লেখার সময় সাইজ ঠিক আছে কি না দেখতে হয় — একে বলে Granularity।
  2. Too Broad (`Verify Checkout works`) আর Too Tiny (`typing SAVE10 shows capital letters`) দুটোই এড়িয়ে চলো।
  3. Just Right: `"TS-CHK-03: Verify applying a valid coupon reduces order total"`।
  4. ৩টা clean rule: `Verify` দিয়ে শুরু, এক লাইনে একটাই rule, আর consistent ID `TS-CHK-01`।
- **Visual Need:** none (coded 3-column contrast cards with Lucide `XCircle`, `AlertTriangle`, `CheckCircle2` + bottom naming strip)
- **Form check:** `shape=equal independent items (good vs two bad extremes); form=cards (3 columns); why=three direct examples side by side make the Goldilocks size instantly obvious`
- **Notes:** Visually contrast red (Too Broad) and amber (Too Tiny) against glowing accent (Just Right) so phone viewers grasp granularity in 2 seconds.

---

### Phase 3: Walkthrough & Recap (Checkout Scenario Matrix ও ঝালাই)

**Slide 08: `BugReportMonospace` — Walkthrough 1: Checkout Requirements (`US-201`) → Scenarios**
- **Closest fit:** `BugReportMonospace`. Missing: renders a Checkout Requirements ticket (`US-201`: `REQ-01`–`REQ-04`) on the left with glowing horizontal SVG connector lines mapping each `REQ` row to its derived `TS-CHK` chips on the right.
- **Eyebrow:** Walkthrough · Part 1
- **Title:** Checkout <span class="hl">US-201</span> → ৮টা Scenario
- **Subtitle (BN):** প্রতিটা Requirement থেকে বের হচ্ছে exact Scenario ID
- **Content:**
  - Ticket header: `US-201` · E-Commerce Checkout (`rahim@test.com`, Wireless Mouse `৳1,200`)
  - 4 mapped rows (1 per step):
    1. `REQ-01` (**Cart**): Item, qty, auto-total; empty cart blocks checkout → `TS-CHK-01`, `TS-CHK-02`
    2. `REQ-02` (**Coupon**): `SAVE10` 10% off; `EXPIRED50` error → `TS-CHK-03`, `TS-CHK-04`
    3. `REQ-03` (**Shipping**): Address & phone `01711-000000` required → `TS-CHK-05`
    4. `REQ-04` (**Payment**): COD/Card → `#ORD-1042` & clear cart; declined error → `TS-CHK-06`, `TS-CHK-07`, `TS-CHK-08` (double-click)
- **Steps:** 4
- **Script Beats:**
  1. চলো Nadia-র সাথে `US-201`-এর ৪টা requirement থেকে Scenarios বের করি।
  2. `REQ-01` (Cart) → `TS-CHK-01, 02`; `REQ-02` (Coupon) → `TS-CHK-03, 04`।
  3. `REQ-03` (Shipping: address ও phone `01711-000000` required) → `TS-CHK-05`।
  4. `REQ-04` (Payment: COD/Card `#ORD-1042`, declined card, double-click) → `TS-CHK-06, 07, 08`।
- **Visual Need:** none (coded `US-201` requirement ticket with glowing SVG connector lines to `TS-CHK` chips)
- **Form check:** `shape=A maps to B (4 requirements map to 8 scenarios); form=connector lines from ticket rows to scenario chips; why=shows exact requirement-to-scenario derivation visually before building the matrix`
- **Notes:** Walk requirement by requirement directly on the slide (slide-first demo — no external browser or spreadsheet).

**Slide 09: `ThreeColumn` — Walkthrough 2: E-Commerce Checkout Test Scenario Matrix**
- **Closest fit:** `ThreeColumn`. Missing: renders a full-width 6-column **Test Scenario Matrix** table (`Scenario ID`, `Req ID`, `Sub-Area`, `Test Scenario`, `Type`, `Priority`) with grouped step reveals and a bottom coverage audit bar instead of 3 equal vertical columns.
- **Eyebrow:** Walkthrough · Part 2 · Key Deliverable
- **Title:** E-Commerce Checkout <span class="hl">Test Scenario Matrix</span>
- **Subtitle (BN):** ৬ কলামে পুরো Coverage ও Priority এক নজরে
- **Content:**
  - Table columns: `ID` · `Req` · `Area` · `Test Scenario` · `Type` · `Priority`
  - Step 1 (**Cart**):
    - `TS-CHK-01` | `REQ-01` | Cart | Correct item, qty & auto-updated total | Positive | `P0`
    - `TS-CHK-02` | `REQ-01` | Cart | Empty cart blocks checkout | Negative | `P1`
  - Step 2 (**Coupon**):
    - `TS-CHK-03` | `REQ-02` | Coupon | Valid coupon (`SAVE10`) reduces total 10% | Positive | `P1`
    - `TS-CHK-04` | `REQ-02` | Coupon | Invalid/expired coupon (`EXPIRED50`) shows error | Negative | `P1`
  - Step 3 (**Shipping**):
    - `TS-CHK-05` | `REQ-03` | Shipping | Missing required address or phone blocks payment | Negative | `P0`
  - Step 4 (**Payment & E2E**):
    - `TS-CHK-06` | `REQ-04` | Payment | Valid COD/Card completes order (`#ORD-1042`) & clears cart | E2E | `P0`
    - `TS-CHK-07` | `REQ-04` | Payment | Declined Card shows error & creates no order | Negative | `P0`
    - `TS-CHK-08` | `REQ-04` | Payment | Double-clicking Place Order creates only one order | Edge | `P1`
  - Coverage Audit Footer (Step 4): `4/4 REQ Covered` · `Positive + Negative + Edge + E2E` · `4 P0 / 4 P1 Balanced`
- **Steps:** 4
- **Script Beats:**
  1. ৬টা মূল column-এ Nadia সাজায় Test Scenario Matrix: Scenario ID, Req ID, Sub-Area, Test Scenario, Type, Priority।
  2. Cart (`TS-CHK-01` P0, `02` P1) → Coupon (`03`, `04` P1) → Shipping (`05` P0)।
  3. Payment: `06` E2E ও `07` declined card = P0, আর `08` double-click = Edge P1 — সবাইকে P0 দিইনি!
  4. *(Slow, by mouth — Junior interview callout)* ৪/৪ `Req ID` cover; interview-তে Checkout Scenario চাইলে এই mix-টাই বলে দিও।
- **Visual Need:** none (coded 6-column Test Scenario Matrix table — pure matrix/table per Step 4 rule)
- **Form check:** `shape=A maps to B (structured coverage table); form=matrix table; why=the curriculum deliverable itself is a structured 6-column Test Scenario Matrix`
- **Notes:** Keep table typography ≥ 18px with concise cell wording so all 8 rows sit cleanly inside `y: 195–940` without clipping on phones.

**Slide 10: `RecapGrid` — ঝালাই (Recap)**
- **Eyebrow:** Recap · Key Takeaways
- **Title:** ৪টা কথা <span class="hl">মনে রাখো</span>
- **Subtitle (BN):** Nadia-র Checkout journey থেকে আজকের ঝালাই
- **Content:**
  - 4 cards (autoplay):
    1. **Map First** — Test Case-এর আগে ১-লাইনের Scenario-তে *What to test* ঠিক করো
    2. **1-to-Many** — Scenario = What, Test Case = How; ১টা Scenario → অনেক Test Case
    3. **4 Lenses** — Positive, Negative, Edge, আর End-to-End চার দিক থেকেই ভাবো
    4. **Matrix = Proof** — ID, `Req ID`, Sub-Area, Type, Priority এক টেবিলে
  - Punchline: "Scenario clear থাকলে একটাও বড় path আর বাদ পড়ে না।" *(No next-video teaser per AGENTS rule 12.)*
- **Steps:** 0 (autoplay)
- **Script Beats:**
  1. এক: Map First — Test Case-এর আগে এক-লাইনের Test Scenario বানিয়ে What to test ঠিক।
  2. দুই: 1-to-Many — Scenario বলে What, Test Case বলে How; একটা Scenario ভেঙে অনেক Test Case।
  3. তিন: 4 Lenses — Positive, Negative, Edge, আর End-to-End চার দিক থেকেই ভাবা।
  4. চার: Matrix হলো Coverage-এর প্রমাণ — এক টেবিলে রাখলে কোনো বড় path বাদ পড়ে না।
- **Visual Need:** none (coded RecapGrid with 4 cards + punchline)
- **Form check:** `shape=equal independent items; form=cards; why=recap stays simple`
- **Notes:** End crisply on the punchline — do not tease M02 V03.

---

## 3. Assumptions
- Running example is **E-Commerce Checkout** (`US-201`: `rahim@test.com`, Wireless Mouse `৳1,200`, `SAVE10` → 10% off = `৳1,080`, `EXPIRED50`, Dhaka address & phone `01711-000000`, COD/Card, `#ORD-1042`) because the M02 V02 curriculum walkthrough explicitly requires building a **Test Scenario Matrix for an E-Commerce Checkout**.
- Practical break is `none` (all walkthrough steps are presented directly inside Slides 08–09 per AGENTS rule 11).
- No external unverified statistics or claims are included anywhere in the script or slides.
