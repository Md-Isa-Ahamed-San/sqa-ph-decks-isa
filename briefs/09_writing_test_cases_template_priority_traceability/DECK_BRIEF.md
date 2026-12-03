# Deck Brief: Writing Test Cases: Standard Template, Priority & Traceability

## 1. Deck Metadata
- **Video Number:** M02 V03 · **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Slug:** `09_writing_test_cases_template_priority_traceability` (targets `src/decks/09_writing_test_cases_template_priority_traceability/deck.ts`)
- **English Title:** Writing Test Cases: Standard Template, Priority & Traceability
- **Bengali Title:** Standard Test Case লেখা, Priority ও RTM
- **Tags:** `["test-case","template","positive-negative","priority","maintenance","rtm","google-sheets"]`
- **Total Slides:** 11 (script: `LOCKED_SCRIPT.md`, 969 spoken words, ~9–10 min). No Switch Cue Slides (slide-first Google Sheets walkthrough), no wheel, no next-video teaser. 2 slides use AI images (`s01`, `s02`), see `IMAGE_PROMPTS.md`; the other 9 are coded.
- **Audience:** absolute beginners, mobile viewers. Easy spoken Bangla, technical terms in English, picture first.
- **Running Story & Example:** **Farhan** (Junior QA engineer) — Biryani recipe card analogy → **User Login** (`REQ-LOG-01`, `REQ-LOG-02`: `rahim@test.com` / `Pass@123`, `Wrong@123`, 5 failed attempts → 15-min lock) and **User Registration** (`REQ-REG-01`: `karim@test.com` / `Strong@123`, duplicate `rahim@test.com`, weak `1234`).

---

## 2. Slides

### Phase 1: Test Case Anatomy & Essential Attributes (কাঠামো ও ৬টা মূল অংশ)

**Slide 01: `HeroTitle` — Hook: Writing Professional Test Cases**
- **Eyebrow:** Module 02 · Video 03
- **Title:** Writing <span class="hl">Test Cases</span>: Template, Priority & RTM
- **Subtitle (BN):** ভাসা-ভাসা নোট না, exact recipe card-এর মতো repeatable Test Case
- **Content:** Agenda chips: Standard Template · Positive vs Negative · Priority & RTM
- **Steps:** 0 (autoplay)
- **Script Beats:**
  1. Farhan ছোট ভাইয়ের জন্য Biryani-র ভাসা-ভাসা নোট লিখে গিয়েছিল; ফল: লবণ বেশি, চাল আধাসিদ্ধ।
  2. কারণ Preconditions, exact মশলা (Test Data), Steps, আর Expected Result কিছুই লেখা ছিল না।
  3. আজ Farhan Junior QA; Senior ছুটিতে যাচ্ছে, Login আর Registration test করার দায়িত্ব তার।
  4. আজ শিখব standard Test Case template, Positive vs Negative, Priority, Maintenance, আর RTM।
- **Visual Need:** analogy scene (`d09_s01_1.png` — exact Recipe Card → Login Test Case Blueprint)
- **Form check:** `shape=the hook story; form=hero with image; why=opener stays simple`
- **Notes:** Deliver Farhan's Biryani note hook brightly, then pivot directly to Login & Registration Test Cases.

**Slide 02: `ConceptSplit` — Anatomy of a Professional Test Case (3 Zones)**
- **Eyebrow:** Core Concept · Repeatability
- **Title:** Professional Test Case-এর <span class="hl">৩টা Zone</span>
- **Subtitle (BN):** যেকোনো QA চালিয়ে যেন ঠিক একই Pass/Fail result পায়
- **Content:**
  - Step 1 (Left): **Vague Note (Avoid)** — `"Login ঠিক আছে"` · কোন email? কী দেখলে Pass? অন্য QA চালাতে পারে না।
  - Step 2 (Right): **3-Zone Standard Blueprint** — 1. **Identity** (ID, Req ID, Title, Type, Priority) · 2. **Setup & Execution** (Preconditions, Test Data, Steps) · 3. **Verification** (Expected Result; `Actual Result` ও `Status` ফাঁকা থাকে execution পর্যন্ত)।
- **Steps:** 2
- **Script Beats:**
  1. Farhan শুধু `"Login ঠিক আছে"` লিখলে পরদিন অন্য QA বুঝবেই না কোন email দেবে বা কী দেখলে Pass।
  2. Standard Test Case-এ থাকে ৩টা clear zone: Identity, Setup & Execution, আর Verification।
  3. Test Case লেখার সময় Actual Result আর Pass/Fail ফাঁকা থাকে — ওগুলো ভরব app চালানোর সময়।
- **Visual Need:** process image (`d09_s02_1.png` — before/after split: crumpled messy 1-line note vs clean 3-zone Test Case Blueprint card)
- **Form check:** `shape=two sides (vague note vs 3-zone blueprint); form=split; why=contrasts unrepeatable notes against a clear 3-zone structure`
- **Notes:** Emphasize on Step 2 that Actual Result & Pass/Fail stay empty during Test Design.

**Slide 03: `BugReportMonospace` — The 6 Essential Attributes (`TC-LOG-03`)**
- **Closest fit:** `BugReportMonospace`. Missing: renders an **Annotated Test Case Blueprint** for `TC-LOG-03` highlighting all 6 essential attributes in 3 progressive reveal pairs instead of a bug ticket.
- **Eyebrow:** Standard Template · Interview Favorite
- **Title:** ৬টা <span class="hl">Essential Attribute</span> (`TC-LOG-03`)
- **Subtitle (BN):** Login 5-attempt lockout দিয়ে প্রতিটা field হাতে-কলমে
- **Content:**
  - Step 1 (**Identity**): `1. ID`: `TC-LOG-03` · `2. Title`: `"Verify account locks for 15 minutes after 5 failed login attempts"`
  - Step 2 (**Setup**): `3. Preconditions`: `rahim@test.com` registered, active, logged out *(শুরুর state, Step না!)* · `4. Test Data`: `rahim@test.com` + `Wrong@123` (5 times)
  - Step 3 (**Action & Verification**): `5. Steps`: Open `/login` → Submit email & `Wrong@123` 5 times · `6. Expected Result`: 5th চেষ্টায় block + `"Account locked. Try again in 15 minutes."`
- **Steps:** 3
- **Script Beats:**
  1. Login lockout-এর `TC-LOG-03` দিয়ে ৬টা essential attribute দেখি।
  2. Step 1: ID (`TC-LOG-03`) ও clear Title (`Verify account locks for 15 minutes...`)।
  3. Step 2: Preconditions (শুরুর state, Step না!) আর exact Test Data (`rahim@test.com`, `Wrong@123` × 5)।
  4. Step 3: Numbered Steps ও exact measurable Expected Result — *(slow, by mouth: Junior QA interview-তে এই ৬টা field প্রায়ই জিজ্ঞেস করে!)*
- **Visual Need:** none (coded Annotated Test Case Blueprint breakdown for `TC-LOG-03`)
- **Form check:** `shape=breakdown or parts of one thing (6 attributes of one test case); form=annotated blueprint breakdown; why=shows all 6 essential fields inside one real TC-LOG-03 card`
- **Notes:** Highlight the Precondition ≠ Step callout on Step 2 and slow down on the Junior interview reminder on Step 3.

---

### Phase 2: Positive vs Negative, Best Practices & Priority (মান ও অগ্রাধিকার)

**Slide 04: `ComparisonSplit` — Positive vs Negative Test Cases**
- **Eyebrow:** Test Coverage · Golden Rule
- **Title:** <span class="hl">Positive</span> বনাম <span class="hl">Negative</span> Test Case
- **Subtitle (BN):** Valid flow-এর সাথে ভুল input-এ ঠিক বাধা দেওয়াও check করতে হয়
- **Content:**
  - Step 1 (Left): **Positive (Happy Path)** — Valid input: `rahim@test.com` + `Pass@123` → Redirects to `/dashboard`, `"Welcome, Rahim"` → **PASS**।
  - Step 2 (Right): **Negative (Invalid Input)** — Wrong password: `Wrong@123` → Stays on `/login`, `"Invalid email or password"` → **Expected Error = PASS!**
- **Steps:** 2
- **Script Beats:**
  1. শুধু সব ঠিক থাকলে কী হবে লিখলেই চলবে না — QA লেখে ২ ধরনের Test Case।
  2. Positive (Happy Path): `rahim@test.com` + `Pass@123` দিলে `/dashboard` ও `"Welcome, Rahim"`।
  3. Negative: `Wrong@123` দিলে `/login`-এ থাকবে আর `"Invalid email or password"` দেখাবে।
  4. *(Slow, by mouth — Junior interview callout)* Negative Test Case-এ expected error দেখানো মানেই PASS, Fail না!
- **Visual Need:** none (coded `ComparisonSplit` contrasting unlocked valid Login card vs shield-blocked invalid Login card with PASS badges and Golden Rule footer)
- **Form check:** `shape=two sides; form=split; why=contrasts valid happy-path checks against invalid-input error blocking`
- **Notes:** Pause slightly before delivering the `"Expected Error = PASS"` Junior interview callout.

**Slide 05: `Matrix2x2` — 4 Best Practices for Clean Test Cases**
- **Eyebrow:** Craft Standards
- **Title:** Clean Test Case লেখার <span class="hl">৪টা Best Practice</span>
- **Subtitle (BN):** ছোট, স্বাধীন, clear, আর UI-বদলেও টিকে থাকে এমন লেখা
- **Content:**
  - 4 equal cards (1 per step):
    1. **1. Atomic** — ১টা Test Case = ১টাই goal (valid login ও wrong password একসাথে না)
    2. **2. Independent** — অন্য Test Case-এর ওপর depend না করে একা চলতে পারবে
    3. **3. Clear & Repeatable** — Active verbs (`Open`, `Enter`, `Click`) + exact test data
    4. **4. No Fragile UI Details** — `"নিচের নীল বাটন"` না, লেখো `"Click the Login button"`
- **Steps:** 4
- **Script Beats:**
  1. Clean ও repeatable Test Case রাখতে ৪টা best practice মেনে চলো।
  2. Atomic (১ Test = ১ goal) আর Independent (একা চলতে পারবে)।
  3. Clear & Repeatable (`Open`, `Enter`, `Click` + exact data)।
  4. No Fragile UI Details (`"Click the Login button"`, color বা position না)।
- **Visual Need:** none (coded 2×2 grid with Lucide `Target`, `Unlink`, `CheckSquare`, `Layers`)
- **Form check:** `shape=equal independent items (4 rules); form=cards (2x2 grid); why=four independent writing best practices fit equal cards cleanest`
- **Notes:** Keep crisp pacing across all 4 cards — each rule is one concrete habit.

**Slide 06: `Matrix2x2` — Setting Priority: Business Impact × Likelihood**
- **Eyebrow:** Risk-Based Execution · Interview Favorite
- **Title:** Priority ঠিক করা: <span class="hl">Impact × Likelihood</span>
- **Subtitle (BN):** Release-এর আগে সময় কম থাকলে কোন Test Case আগে চালাব?
- **Content:**
  - 2×2 Risk Grid with explicit labelled axes (Y-axis: **Business Impact** High/Low · X-axis: **Likelihood** High/Low), 1 quadrant revealed per step:
    1. **`P0` Critical** (High Impact × High Likelihood) — Valid Login (`TC-LOG-01`), New Registration (`TC-REG-01`)
    2. **`P1` High** (High Impact × Lower Likelihood) — Wrong Password, 5-Attempt Lockout, Duplicate Email
    3. **`P2` Medium** (Low Impact × High Likelihood) — Weak password `1234` validation
    4. **`P3` Low** (Low Impact × Low Likelihood) — Placeholder text / small alignment polish
- **Steps:** 4
- **Script Beats:**
  1. Release-এর আগে হাতে ১ ঘণ্টা থাকলে কোনটা আগে চালাব? Priority = Business Impact × Likelihood।
  2. P0 Critical: Valid Login (`TC-LOG-01`) ও New Registration (`TC-REG-01`) — ভাঙলে কেউ ঢুকতেই পারবে না।
  3. P1 High: Wrong Password, 5-Attempt Lockout, Duplicate Email · P2 Medium: Weak password `1234` · P3 Low: Placeholder polish।
  4. *(Slow, by mouth — Junior interview callout)* সব Test Case-কে P0 বানালে আসলে কোনো কিছুই আর P0 থাকে না!
- **Visual Need:** none (coded 2×2 Risk Matrix with explicit X/Y axes for Business Impact and Likelihood)
- **Form check:** `shape=decision with two axes (Business Impact x Likelihood); form=2x2 risk matrix with labelled axes; why=students can redraw the 2x2 grid from memory to pick P0-P3 under deadline`
- **Notes:** Emphasize the X/Y axes first so students can redraw the 2×2 grid from memory in interviews.

---

### Phase 3: Maintenance, RTM & Google Sheets Walkthrough (আপডেট, লিংক ও হাতে-কলমে)

**Slide 07: `ThreeColumn` — Test Case Maintenance (Living Document)**
- **Eyebrow:** Living Test Suite
- **Title:** Test Case <span class="hl">Maintenance</span>: Suite-কে Alive রাখা
- **Subtitle (BN):** Product-এর নিয়ম বদলালে Test Case-ও বদলায়
- **Content:**
  - 3 equal columns (1 per step):
    1. **Update** — Rule বদলালে (Lockout 5 → 3 attempts) `TC-LOG-03`-এর Title, Data ও Steps update করো; নাহলে মিথ্যা fail!
    2. **Add** — নতুন feature বা production bug (email-এর শেষে space) এলে নতুন Test Case যোগ করো।
    3. **Retire / Archive** — Feature বাদ গেলে hard-delete না করে `Archived` মার্ক করো, যাতে history ঠিক থাকে।
- **Steps:** 3
- **Script Beats:**
  1. Test Case একবার লিখে শেষ না — এটা একটা living document।
  2. Update: Lockout 5 থেকে 3 attempts হলে `TC-LOG-03` update করো, নাহলে মিথ্যা fail দেখাবে।
  3. Add: নতুন feature বা production bug (email trailing space) এলে নতুন Test Case যোগ।
  4. Retire / Archive: feature বাদ গেলে delete না করে `Archived` মার্ক করো যাতে history থাকে।
- **Visual Need:** none (coded 3-column action cards with Lucide `RefreshCw`, `PlusCircle`, `Archive`)
- **Form check:** `shape=equal independent items (3 change actions); form=cards (3 columns); why=Add, Update, and Archive are parallel responses to product change`
- **Notes:** Contrast `Archived` vs hard-delete on Step 3, then bridge directly to RTM ("২০০টা Test Case থেকে কোনটা update করব ২ সেকেন্ডে বুঝব কীভাবে?").

**Slide 08: `ConceptSplit` — Requirements Traceability Matrix (RTM)**
- **Closest fit:** `ConceptSplit`. Missing: renders a 3-column **Bidirectional Connector Mapping** (`Req ID` ↔ `Scenario ID` ↔ `Test Case IDs`) with glowing SVG connector lines that highlight Forward coverage, Backward orphan check, and Bidirectional impact analysis (`REQ-LOG-02` → `TC-LOG-03`).
- **Eyebrow:** Traceability · Coverage & Impact
- **Title:** Requirements Traceability Matrix (<span class="hl">RTM</span>)
- **Subtitle (BN):** `REQ ↔ TS ↔ TC` link থাকলে ১ নজরে Coverage ও ২ সেকেন্ডে Impact
- **Content:**
  - Connected rows:
    - `REQ-REG-01` → `TS-REG-01` → `TC-REG-01`, `TC-REG-02`, `TC-REG-03`
    - `REQ-LOG-01` → `TS-LOG-01` → `TC-LOG-01`, `TC-LOG-02`
    - `REQ-LOG-02` → `TS-LOG-02` → `TC-LOG-03`
  - 3 reveal badges/highlights (1 per step):
    1. **Forward (`REQ → TC`)** — 3/3 Requirement covered; কোনো ফাঁকা row নেই
    2. **Backward (`TC → REQ`)** — Zero orphan বা অকারণ Test Case
    3. **Bidirectional Impact** — `REQ-LOG-02` বদলালে ১ সেকেন্ডে highlight হয় শুধু `TC-LOG-03`!
- **Steps:** 3
- **Script Beats:**
  1. ২০০টা Test Case-এর মধ্যে কোনটা update করব ২ সেকেন্ডে বুঝতে লাগে RTM।
  2. Step 1 (Forward `REQ → TC`): প্রতিটা Requirement থেকে Scenario ও Test Case ID link — প্রমাণ হয় কিছু বাকি নেই।
  3. Step 2 (Backward `TC → REQ`): check করে কোনো orphan বা অকারণ Test Case নেই তো!
  4. Step 3 (Bidirectional Impact): `REQ-LOG-02` বদলালে filter করলেই বেরিয়ে আসবে শুধু `TC-LOG-03`!
- **Visual Need:** none (coded SVG Bidirectional Connector Mapping linking `REQ` → `TS` → `TC`)
- **Form check:** `shape=A maps to B (requirements map to scenarios and test cases); form=connector lines linking REQ rows to TC chips; why=makes forward coverage and 2-second impact tracing visually obvious`
- **Notes:** On Step 3, visually pulse/highlight the `REQ-LOG-02` → `TS-LOG-02` → `TC-LOG-03` connector path so impact analysis clicks instantly.

**Slide 09: `ThreeColumn` — Walkthrough 1: User Registration Test Cases (Google Sheets)**
- **Closest fit:** `ThreeColumn`. Missing: renders a crisp full-width **Google Sheets-style Test Case Table** (`TC ID`, `Req ID`, `Title`, `Type / P`, `Test Data`, `Expected Result`) for `REQ-REG-01` with 1 row revealed per step.
- **Eyebrow:** Walkthrough · Part 1 · Google Sheets
- **Title:** User <span class="hl">Registration</span> Test Cases (`REQ-REG-01`)
- **Subtitle (BN):** Google Sheets standard template-এ Farhan-এর ৩টা Registration case
- **Content:**
  - Sheet columns: `TC ID` · `Req ID` · `Title` · `Type / Priority` · `Test Data` · `Expected Result`
  - Step 1: `TC-REG-01` | `REQ-REG-01` | Valid new user registration | Positive · `P0` | `Karim`, `karim@test.com`, `Strong@123` | `"Registration successful"` → `/login`
  - Step 2: `TC-REG-02` | `REQ-REG-01` | Block duplicate email | Negative · `P1` | `rahim@test.com`, `Strong@123` | Blocked: `"Email already registered"` *(PASS)*
  - Step 3: `TC-REG-03` | `REQ-REG-01` | Reject weak password (<8 chars) | Negative · `P2` | `new@test.com`, `1234` | Blocked: `"Password must be at least 8 characters"`
- **Steps:** 3
- **Script Beats:**
  1. চলো Farhan-এর সাথে Google Sheets-এ `REQ-REG-01`-এর ৩টা Registration Test Case লিখি।
  2. `TC-REG-01` (Positive, P0): নতুন user `karim@test.com` ও `Strong@123` → `"Registration successful"` ও `/login`।
  3. `TC-REG-02` (Negative, P1): duplicate `rahim@test.com` → `"Email already registered"` (PASS!)।
  4. `TC-REG-03` (Negative, P2): weak password `1234` → `"Password must be at least 8 characters"`।
- **Visual Need:** none (coded Google Sheets-style Registration table — pure table/sheet deliverable)
- **Form check:** `shape=structured sheet rows (curriculum deliverable); form=sheet table; why=presents Google Sheets Registration test cases crisply on mobile without switching windows`
- **Notes:** Keep sheet font ≥ 18px with clean row height so mobile viewers can read every Test Data and Expected Result cell effortlessly.

**Slide 10: `ThreeColumn` — Walkthrough 2: User Login Test Cases & Live RTM Check**
- **Closest fit:** `ThreeColumn`. Missing: renders the matching **Google Sheets-style Login Table** (`REQ-LOG-01`, `REQ-LOG-02`) for Steps 1–3 plus a glowing bottom **RTM & Priority Audit Bar** on Step 4.
- **Eyebrow:** Walkthrough · Part 2 · Google Sheets & RTM
- **Title:** User <span class="hl">Login</span> Test Cases ও Live <span class="hl">RTM Check</span>
- **Subtitle (BN):** Login-এর ৩টা case আর পুরো suite-এর coverage ও priority balance
- **Content:**
  - Step 1: `TC-LOG-01` | `REQ-LOG-01` | Valid email & password login | Positive · `P0` | `rahim@test.com`, `Pass@123` | Redirect `/dashboard`, `"Welcome, Rahim"`
  - Step 2: `TC-LOG-02` | `REQ-LOG-01` | Block incorrect password | Negative · `P1` | `rahim@test.com`, `Wrong@123` | Stays `/login`, `"Invalid email or password"`
  - Step 3: `TC-LOG-03` | `REQ-LOG-02` | Lock account after 5 failed attempts | Negative · `P1` | `rahim@test.com`, `Wrong@123` (×5) | Blocked 15 min: `"Account locked..."`
  - Step 4 (**RTM Audit Footer**): `3/3 REQ Covered (100%)` · `2 Positive / 4 Negative` · `2 P0 · 3 P1 · 1 P2 Balanced`
- **Steps:** 4
- **Script Beats:**
  1. এবার একই Google Sheets-এ সাজাই `REQ-LOG-01` আর `REQ-LOG-02`-এর ৩টা Login Test Case।
  2. `TC-LOG-01` (P0 Positive `Pass@123` → `/dashboard`) ও `TC-LOG-02` (P1 Negative `Wrong@123` → error)।
  3. `TC-LOG-03` (P1 Negative `Wrong@123` × 5 → 5th চেষ্টায় 15 min lock)।
  4. নিচের RTM audit: ৩/৩ Requirement 100% covered, ২ Positive ও ৪ Negative, আর ২ P0, ৩ P1, ১ P2 — balanced suite!
- **Visual Need:** none (coded Google Sheets-style Login table + bottom RTM audit strip)
- **Form check:** `shape=structured sheet rows plus coverage verification; form=sheet table; why=completes the Login Google Sheets walkthrough and proves 100% RTM & priority balance`
- **Notes:** Point directly to the Step 4 RTM audit bar to close the loop from Requirements → Test Cases → Coverage Proof.

**Slide 11: `RecapGrid` — ঝালাই (Recap)**
- **Eyebrow:** Recap · Key Takeaways
- **Title:** ৪টা কথা <span class="hl">মনে রাখো</span>
- **Subtitle (BN):** Farhan-এর Recipe Card থেকে আজকের ঝালাই
- **Content:**
  - 4 cards (autoplay):
    1. **6-Attribute Blueprint** — ID, Title, Preconditions, Data, Steps, measurable Expected Result
    2. **Negative Error = PASS** — Expected error দেখালে Pass; Test Case রাখো Atomic ও Independent
    3. **Priority = Impact × Likelihood** — আগে P0, তারপর P1–P3; সবাইকে P0 না
    4. **Living Suite + RTM** — নিয়ম বদলালে Update/Add/Archive, আর RTM-এ 100% coverage ও fast impact
  - Punchline: "Test Case recipe-র মতো clear হলে যেকোনো QA চালিয়ে একই result পাবে।" *(No next-video teaser per AGENTS rule 12.)*
- **Steps:** 0 (autoplay)
- **Script Beats:**
  1. এক: 6-Attribute Blueprint ছাড়া Test Case repeatable হয় না।
  2. দুই: Negative Test Case-এ expected error দেখালে PASS; সব Test Case Atomic ও Independent।
  3. তিন: Priority = Impact × Likelihood — আগে P0, সবাইকে কখনোই P0 না।
  4. চার: Living Suite + RTM — নিয়ম বদলালে Add, Update, Archive করো আর RTM দিয়ে coverage ও impact ধরো।
- **Visual Need:** none (coded RecapGrid with 4 cards + closing punchline)
- **Form check:** `shape=equal independent items; form=cards; why=recap stays simple`
- **Notes:** End cleanly on the punchline — do not tease M02 V04.

---

## 3. Assumptions
- Running example combines default **User Login** (`rahim@test.com` / `Pass@123`, `Wrong@123`, 5 failed attempts → 15-min lock) as the core concept thread with **User Registration** (`karim@test.com` / `Strong@123`, duplicate `rahim@test.com`, weak `1234`) so the M02 V03 curriculum walkthrough ("Write test cases for User Registration and Login in Google Sheets") is fulfilled completely.
- Practical break is `none`: the Google Sheets walkthrough is presented slide-first on Slides 09–10 per AGENTS rule 11 for superior mobile legibility.
- Zero unverified statistics or claims exist in the script or slides; all standard terms were verified against ISTQB Glossary and ISO/IEC/IEEE 29119-3.
