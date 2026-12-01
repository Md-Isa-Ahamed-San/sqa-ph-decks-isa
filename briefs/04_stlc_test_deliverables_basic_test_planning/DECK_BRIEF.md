# Deck Brief: STLC, Test Deliverables & Basic Test Planning

## 1. Deck Metadata
- **Video Number:** M01 V04 · **Module:** Module 01
- **Slug:** `04_stlc_test_deliverables_basic_test_planning` (targets `src/decks/04_stlc_test_deliverables_basic_test_planning/deck.ts`)
- **English Title:** STLC, Test Deliverables & Basic Test Planning
- **Bengali Title:** STLC, Test Deliverables ও Basic Test Planning
- **Tags:** `["stlc","test-plan","entry-exit-criteria","rtm","estimation"]`
- **Total Slides:** 23 (script: `LOCKED_SCRIPT.md`). No cue slides, no wheel, no next-video line. 4 slides use AI images (s01, s03, s06, s13), see IMAGE_PROMPTS.md; the other 20 are coded.

## 2. Slides

### Phase 1: STLC কী
**Slide 01: `HeroTitle` — STLC**
- **Eyebrow:** Module 01 · Video 04
- **Title:** Software Testing <span class="hl">Life Cycle</span>
- **Subtitle (BN):** Testing-এর নিজের step-by-step process
- **Content:** Chips: Phases + Entry/Exit (ছয়টা phase আর শুরু-শেষের শর্ত) · Test Plan + Deliverables · RTM + Estimation
- **Script Beats:** Login test করতে দিলে শুধু app খুলে click করলে কী হয় · Requirement অস্পষ্ট, "scenario cover হয়নি" · Testing কখন শেষ বলতে পারা যায় না · সমাধান STLC
- **Visual Need:** story image (d04_s01_1)
- **Notes:** Hook is the problem of testing without a process; one Login feature runs through the whole video.

**Slide 02: `ThreeColumn` — STLC-র মূল কথা**
- **Eyebrow:** Core idea
- **Title:** প্রতিটা phase-এর <span class="hl">তিনটা জিনিস</span>
- **Subtitle (BN):** শুরুর শর্ত, শেষের শর্ত, আর একটা output
- **Content:** Entry criteria (শুরু করার condition) · Exit criteria (শেষ করার condition) · Deliverable (শেষে যে output)
- **Steps:** 3
- **Script Beats:** Entry criteria · Exit criteria · Deliverable · STLC = শর্ত + output ঠিক করা process
- **Visual Need:** none
- **Notes:** Each column reveals on one click, in the order spoken.

**Slide 03: `ComparisonSplit` — SDLC vs STLC**
- **Eyebrow:** SDLC আর STLC
- **Title:** STLC হলো SDLC-র <span class="hl">ভেতরের testing process</span>
- **Subtitle (BN):** Developer বানায়, QA একই সময়ে STLC চালায়
- **Content:** Left: SDLC, Requirement → Design → Code → Test → Release (পুরো process) · Right: STLC, testing-এর গোছানো process · Footer chip: CI/CD pipeline = stage + gate + output; STLC = phase + Entry/Exit gate + Deliverable
- **Steps:** 2
- **Script Beats:** SDLC পুরো process · STLC তার ভেতরের testing process · Login-এ dev আর QA একই সময়ে · STLC ছাড়া testing এলোমেলো · CI/CD pipeline-এর মতো
- **Visual Need:** process image (d04_s03_1)
- **Notes:** The CI/CD line is the only analogy; keep it one chip, not a panel.

**Slide 04: `ProcessLane` — প্রতিটা phase কীভাবে চলে**
- **Eyebrow:** Phase mechanics
- **Title:** Entry → কাজ → Exit → <span class="hl">Deliverable</span>
- **Subtitle (BN):** ছয়টা phase-এই একই নিয়ম
- **Content:** 4 cards: Entry criteria মেলাও · Phase-এর কাজ · Exit criteria মেলাও · Deliverable তৈরি। Chip: উদাহরণ, Test Case Development → test case + test data
- **Steps:** 4
- **Script Beats:** আগে Entry criteria · তারপর কাজ · শেষে Exit criteria · Deliverable তৈরি · Exit পূরণ হলে পরের phase
- **Visual Need:** none
- **Notes:** This lane is the template every later phase slide reuses.

**Slide 05: `CircularWheel` — ছয়টা phase**
- **Eyebrow:** The 6 phases
- **Title:** সবচেয়ে common <span class="hl">৬টা phase</span>
- **Subtitle (BN):** বাঁ থেকে ডানে, এক এক করে
- **Content:** 6 numbered boxes: Requirement Analysis · Test Planning · Test Case Development · Test Environment Setup · Test Execution · Test Closure. Bracket under 1–3: কী test করব আর কীভাবে; under 4–6: চালাই আর শেষ করি
- **Steps:** 6
- **Script Beats:** ছয়টা phase এই ক্রমে · প্রথম তিনটায় ঠিক করা · পরের তিনটায় চালানো ও শেষ করা · প্রতি phase-এর শেষে Deliverable
- **Visual Need:** none
- **Closest fit:** CircularWheel, built as a 6-node Step-by-Step Wheel (custom, 6 nodes, clockwise). Shows phase names and what each phase does, not deliverables (those are on Slide 16).
- **Notes:** Wheel, one phase per click. Slide 20 (a repeat of this slide and Slide 16) was removed.

**Slide 06: `ThreeColumn` — STLC কঠোর linear নয়**
- **Eyebrow:** Gotchas
- **Title:** STLC <span class="hl">কঠোর linear</span> নয়
- **Subtitle (BN):** তিনটা কথা পরিষ্কার করে নাও
- **Content:** Requirement বদলালে আগের phase-এ ফেরা · Code শেষ হলে testing, এটা ভুল ধারণা (প্রথম ৩ phase আগেই শুরু হতে পারে) · Phase-এর নাম ও সংখ্যা আলাদা (কেউ ৬টা, কেউ ৭টা, আমরা common ৬টা) · Agile-এ প্রতি sprint-এ ছোট আকারে ঘোরে
- **Script Beats:** সোজা লাইনের process না · code-এর আগেই phase 1–3 · নাম/সংখ্যা source ভেদে আলাদা · Agile-এ sprint-এ ঘোরে
- **Visual Need:** process image (d04_s06_1)
- **Notes:** Script lists four short points; render three cards and put the Agile line as a footer chip. No steps (autoplay).

### Phase 2: ছয়টা phase ভেতরে
**Slide 07: `ConceptSplit` — Phase 1: Requirement Analysis**
- **Eyebrow:** Phase 1
- **Title:** Requirement পড়ো, <span class="hl">প্রশ্ন</span> লেখো
- **Subtitle (BN):** কী test করা যাবে, আর কী অস্পষ্ট
- **Content:** Left box: "User email + password-এ login করবে। 5 failed attempts-এর পর account lock।" Right cards: 5th না 6th attempt-এ lock? · কতক্ষণ locked? · সফল login-এ counter reset? Footer: BA/PO/Dev-কে জিজ্ঞেস → testable requirement list
- **Steps:** 4
- **Script Beats:** QA requirement পড়ে · আমাদের Login requirement · 5th না 6th · কতক্ষণ locked · counter reset · উত্তর থেকে testable list
- **Visual Need:** none
- **Notes:** Step 1 reveals the requirement box; steps 2–4 reveal one question card each.

**Slide 08: `ProcessLane` — Phase 2: Test Planning**
- **Eyebrow:** Phase 2
- **Title:** কী, কীভাবে, কে, <span class="hl">কখন</span> ঠিক করো
- **Subtitle (BN):** সব একটা Test Plan-এ লেখা হয়
- **Content:** 4 cards: Scope (in: valid/invalid login, 5-attempt lock · out: password reset) · Approach (Chrome + Firefox, manual functional) · Resource, schedule, risk · Entry/Exit criteria + estimation
- **Steps:** 4
- **Script Beats:** কী, কীভাবে, কে, কখন · scope in/out · Chrome আর Firefox-এ manual functional · resource, schedule, risk · Entry/Exit আর estimation
- **Visual Need:** none
- **Notes:** The output of this phase is the Test Plan.

**Slide 09: `ThreeColumn` — Phase 3: Test Case Development**
- **Eyebrow:** Phase 3
- **Title:** Test case আর test data <span class="hl">লেখো</span>
- **Subtitle (BN):** লেখার details Module 02-এ
- **Content:** Test case: ID, title, steps, expected result (TC_LOGIN_01: rahim@test.com + Pass@123 → Dashboard) · TC_LOGIN_05: ভুল password ৫ বার → account locked message · Peer review
- **Steps:** 3
- **Script Beats:** scenario তারপর test case · TC_LOGIN_01 · TC_LOGIN_05 · peer review
- **Visual Need:** none
- **Notes:** Do not teach how to write test cases; that is Module 02.

**Slide 10: `ThreeColumn` — Phase 4: Test Environment Setup**
- **Eyebrow:** Phase 4
- **Title:** Test করার জায়গা <span class="hl">ready</span> করো
- **Subtitle (BN):** Build, account, tool
- **Content:** Staging-এ build deployed + tool ready (Dev/DevOps সাহায্য করে) · Test account/data: rahim@test.com / Pass@123 · Lock test-এর জন্য আলাদা account
- **Steps:** 3
- **Script Beats:** build deploy, tool ready · test account আর data · lock test-এর আলাদা account কারণ locked হয়ে যায়
- **Visual Need:** none
- **Notes:** No smoke-check claim (not in locked script).

**Slide 11: `ProcessLane` — Phase 5: Test Execution**
- **Eyebrow:** Phase 5
- **Title:** চালাও, মেলাও, <span class="hl">Pass / Fail / Blocked</span>
- **Subtitle (BN):** QA-র মূল কাজ
- **Content:** 4 cards: Test case চালাও, actual vs expected · Pass / Fail / Blocked mark · TC_LOGIN_01 Pass; TC_LOGIN_05 Fail (৫ বারের পরও login হচ্ছে) → bug log · Fix → retest → regression → progress update
- **Steps:** 4
- **Script Beats:** actual vs expected · Pass/Fail/Blocked · TC_LOGIN_05 Fail, bug log · retest, regression
- **Visual Need:** none
- **Notes:** Execution details come in Module 03.

**Slide 12: `ThreeColumn` — Phase 6: Test Closure**
- **Eyebrow:** Phase 6
- **Title:** Testing <span class="hl">শেষ</span> করো
- **Subtitle (BN):** Report, metrics, lessons learned
- **Content:** Test Summary Report: কতগুলো test, Pass/Fail/Blocked, open bug · Metrics: Pass শতাংশ, open bug (সংখ্যা প্রতি প্রকল্পে আলাদা) · Lessons learned + artifacts archive. Chip: Report: Test Lead · data: Junior QA
- **Steps:** 3
- **Script Beats:** Summary Report · metrics · lessons learned, archive · Test Lead বানায়, Junior QA data দেয়
- **Visual Need:** none
- **Notes:** Numbers are format-only, as in the script.

### Phase 3: Criteria, Plan ও Deliverables
**Slide 13: `ComparisonSplit` — Entry vs Exit criteria**
- **Eyebrow:** Gates
- **Title:** <span class="hl">Entry</span> আর <span class="hl">Exit</span> criteria
- **Subtitle (BN):** শুরুর শর্ত আর শেষের শর্ত
- **Content:** Entry: পূরণ না হলে শুরু করা উচিত না (না থাকলে ভাঙা build, অস্পষ্ট requirement) · Exit: পূরণ হলে শেষ ধরা যায় (না থাকলে উত্তর হয় মতামত, প্রমাণ না). Footer: Test Planning-এ ঠিক হয়, Test Plan-এ লেখা
- **Steps:** 2
- **Script Beats:** Entry criteria · না থাকলে সময় নষ্ট · Exit criteria · না থাকলে মতামত · team ঠিক করে Test Plan-এ লেখে
- **Visual Need:** analogy scene (d04_s13_1)
- **Notes:** Do not mention Definition of Done (unverified in notes).

**Slide 14: `ComparisonSplit` — Login-এর Entry/Exit**
- **Eyebrow:** Login, Execution phase
- **Title:** Login-এর <span class="hl">Entry / Exit</span>
- **Subtitle (BN):** মাপা যায় এমন condition
- **Content:** Entry: requirement clarified (lock-এর rule-সহ) · test case reviewed · staging-এ build deployed · rahim@test.com / Pass@123 আছে. Exit: সব planned test চালানো · প্রতিটা Fail-এর bug logged · কোনো Critical bug open নেই (threshold team ঠিক করে) · Summary Report ready
- **Steps:** 2
- **Script Beats:** Entry list · Exit list · "যথেষ্ট test" অস্পষ্ট, মাপা যায় এমন লিখতে হয়
- **Visual Need:** none
- **Notes:** Critical-bug threshold is a team decision, say so.

**Slide 15: `ComparisonSplit` — Test Strategy vs Test Plan**
- **Eyebrow:** Strategy vs Plan
- **Title:** <span class="hl">Strategy</span> আর <span class="hl">Plan</span> এক না
- **Subtitle (BN):** পুরো company বনাম একটা project
- **Content:** Test Strategy: উঁচু স্তরের নিয়ম, company/product জুড়ে, খুব কম বদলায় · Test Plan: একটা project/release-এর বিস্তারিত, project বদলালে বদলায় · Example chip: "Login-এ Chrome + Firefox" → Plan
- **Steps:** 4
- **Script Beats:** Strategy · Plan · Strategy কম বদলায়, Plan বদলায় · Chrome আর Firefox উদাহরণ Plan-এর · ছোট team-এ Plan-এর ভেতরেই approach
- **Visual Need:** none
- **Notes:** No "who writes Strategy" row (unverified).

**Slide 16: `ProcessLane` — Test Deliverables**
- **Eyebrow:** Deliverables
- **Title:** প্রতিটা phase থেকে <span class="hl">কিছু বের হয়</span>
- **Subtitle (BN):** এগুলোই QA-র কাজের প্রমাণ
- **Content:** 6 boxes (same order as Slide 05), each with its deliverable: প্রশ্নের list + testable requirement list · Test Plan + estimation · test case + test data · environment ready (নিশ্চিতকরণ) · execution result + Bug Reports · Test Summary Report + lessons learned
- **Steps:** 6
- **Script Beats:** Phase 1 → প্রশ্নের list · Phase 2 → Test Plan · Phase 3 → test case · Phase 4 → environment ready · Phase 5 → Bug Reports · Phase 6 → Summary Report
- **Visual Need:** none
- **Closest fit:** ProcessLane. It has 4 or 5 cards; this slide needs 6 boxes with a deliverable row.
- **Notes:** Mirror of Slide 05 so students link phase and output.

**Slide 17: `BugReportMonospace` — Bug Report example**
- **Eyebrow:** Deliverable example
- **Title:** একটা <span class="hl">Bug Report</span>
- **Subtitle (BN):** TC_LOGIN_05 Fail হওয়ার পর
- **Content:** Title: 5 ভুল password-এর পরও account lock হচ্ছে না · Steps: rahim@test.com + ভুল password ৫ বার → ৬ষ্ঠবার Pass@123 · Expected: account locked message · Actual: Dashboard খুলে যায়. Chip: Steps ছাড়া → "cannot reproduce"
- **Steps:** 4
- **Script Beats:** Title · Steps · Expected · Actual · steps ছাড়া reproduce হয় না
- **Visual Need:** none
- **Notes:** No Severity/Priority fields (Module 04 later).

**Slide 18: `ConceptSplit` — RTM**
- **Eyebrow:** RTM
- **Title:** Requirement Traceability <span class="hl">Matrix</span>
- **Subtitle (BN):** Requirement আর test-এর যোগসূত্র
- **Content:** Left: RTM = table, কোন requirement-এর কোন test case আর result. Right: sheet-style table, REQ-L1 · valid login · TC_LOGIN_01 · Pass | REQ-L2 · ভুল password-এ error · TC_LOGIN_02, 03 · Pass | REQ-L3 · 5 failed attempts-এ lock · TC_LOGIN_05, 06 · Fail · BUG-01. Footer chip: test case নেই = gap → test লেখো
- **Steps:** 4
- **Script Beats:** RTM কী · REQ-L1 row · REQ-L2 row · REQ-L3 row Fail BUG-01 · requirement-এর পাশে test case না থাকলে gap
- **Visual Need:** none
- **Closest fit:** ConceptSplit. A Google-Sheets-style table is not a listed archetype, so the right side is a styled table inside the ConceptSplit right panel.
- **Notes:** ID and status are examples, label them so.

**Slide 19: `ThreeColumn` — Test Estimation**
- **Eyebrow:** Estimation
- **Title:** আগেই <span class="hl">আন্দাজ</span> করা
- **Subtitle (BN):** কতটা সময় লাগবে
- **Content:** Work Breakdown: 12 test case × 15 মিনিট = 180 মিনিট; চালাতে 12 × 5 = 60 মিনিট · Experience-based: আগের একই ধরনের কাজের সময় · Three-point: (O + 4M + P) / 6 → O = 4, M = 6, P = 12 → ≈ 6.7 ঘণ্টা
- **Steps:** 4
- **Script Beats:** Work Breakdown · 12 × 15 আর 12 × 5 · Experience-based · three-point formula · O/M/P উদাহরণ ≈ 6.7 ঘণ্টা
- **Visual Need:** none
- **Notes:** Steps: 1 Work Breakdown column, 2 Experience-based column, 3 formula in third column, 4 the O/M/P numbers. Figures are examples.

### Phase 4: Demo ও ঝালাই
**Slide 20: `ConceptSplit` — Demo: Basic Test Plan**
- **Eyebrow:** Demo
- **Title:** Login-এর <span class="hl">Test Plan</span>
- **Subtitle (BN):** section ধরে ধরে ভরি
- **Content:** Sheet-style two-column table (Section | Login plan): Objective: Login feature যাচাই · Scope: in valid/invalid login + 5-attempt lock, out password reset · Approach: manual functional; Environment: staging, Chrome + Firefox · Test data: rahim@test.com / Pass@123 + আলাদা lock account; Roles: QA লেখে ও চালায়, Dev fix করে · Entry/Exit criteria; Risks: lock-এ account locked, requirement বদলাতে পারে · Deliverables: test cases, Bug Reports, Summary Report; Estimate ≈ ৭ ঘণ্টা (উদাহরণ)
- **Steps:** 6
- **Script Beats:** Objective · Scope · Approach + Environment · Test data + Roles · Entry/Exit + Risks · Deliverables + Estimate
- **Visual Need:** none
- **Closest fit:** ConceptSplit. A Google Doc/Sheet template is not an archetype, so the table sits in the right panel and the left shows "Basic Test Plan".
- **Notes:** Shown as an in-slide table (project rule 11), not a live Google Doc.

**Slide 21: `ConceptSplit` — Junior QA Interview Questions**
- **Eyebrow:** Interview
- **Title:** Junior QA <span class="hl">Interview</span> প্রশ্ন
- **Subtitle (BN):** ধীরে ধীরে, এক এক করে
- **Content:** Q1 STLC কী? → testing-এর structured process, phase-এ Entry, Exit, Deliverable · Q2 Entry আর Exit criteria কী? → শুরুর আগে যা পূরণ হতে হবে / শেষ ধরার আগে যা পূরণ হতে হবে · Q3 Test Strategy vs Test Plan? → Strategy উঁচু স্তরের, Plan একটা project/release-এর বিস্তারিত · Q4 RTM কী? → requirement থেকে test case ও result-এর যোগসূত্রের table
- **Steps:** 4
- **Script Beats:** প্রশ্ন এক STLC · প্রশ্ন দুই Entry/Exit · প্রশ্ন তিন Strategy vs Plan · প্রশ্ন চার RTM
- **Visual Need:** none
- **Closest fit:** ConceptSplit. A Q-box on the left stays fixed and the answer card on the right swaps per step.
- **Notes:** Kept as a slide because the locked script has it. AGENTS.md rule 16 says interview Q&A is covered by mouth, so drop this slide if you prefer that.

**Slide 22: `RecapGrid` — চারটা Key Rule**
- **Eyebrow:** Key rules
- **Title:** চারটা rule <span class="hl">মনে রাখো</span>
- **Subtitle (BN):** কাজের সময় এগুলো কাজে লাগবে
- **Content:** Environment down → Blocked, Fail না · Entry criteria না মিললে চুপচাপ শুরু না, ঝুঁকি জানাও, Lead/Manager সিদ্ধান্ত নেবে · Requirement বদলালে test case আর RTM update · Summary Report-এ ব্যর্থতা লুকিও না, কোন build-এ test সেটাও লেখো
- **Steps:** 4
- **Script Beats:** Blocked ≠ Fail · Entry না মিললে ঝুঁকি জানাও · test case + RTM update · honest Summary Report, build লেখা
- **Visual Need:** none
- **Notes:** No closing punchline strip; Slide 24 closes the deck.

**Slide 23: `RecapGrid` — ঝালাই**
- **Eyebrow:** Recap
- **Title:** আজ যা <span class="hl">দেখলাম</span>
- **Subtitle (BN):** একটাই Login feature দিয়ে পুরোটা
- **Content:** ৬টা phase: Requirement Analysis, Test Planning, Test Case Development, Environment Setup, Execution, Closure · প্রতি phase-এর Entry criteria, Exit criteria, Deliverable · Test Plan: Objective, Scope, Approach, Environment, Test data, Roles, Entry/Exit, Risks, Deliverables, Estimate · RTM: প্রতিটা requirement-এর test case আছে কি না
- **Script Beats:** ছয়টা phase · প্রতিটায় Entry, Exit, Deliverable · Test Plan-এর section · RTM
- **Visual Need:** none
- **Notes:** Autoplay. Ends on the recap only, with no next-video line.

## 3. Assumptions
- Phase grouping follows the rule of 3-4 phases; order is unchanged from the script.
- The 6-phase STLC uses a left-to-right ProcessLane (6 cards) instead of a wheel, as you chose. ProcessLane is defined for 4 or 5 cards, so Slides 05, 16 and 20 note `Closest fit`.
- 4 slides use AI images (s01, s03, s06, s13); the rest are coded. No named character.
- Slide 22 (Interview) is kept because the locked script has it; it conflicts with AGENTS.md rule 16.
- Slide 06 has four short points in the script; they are rendered as three cards plus a footer chip.
- Table-style slides (18, 21) are rendered as styled tables inside a ConceptSplit panel, since no table archetype exists.
