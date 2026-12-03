# STUDY 1 — DEEP DIVE: M02 V02 — Test Scenario Identification

> **Target reader:** Developer & instructor preparing to teach absolute beginners (Bangla-English mix, one-way recorded video).
> **Running example:** Course demo web app — **E-Commerce Checkout** (logged-in user `rahim@test.com`, Cart item: Wireless Mouse `৳1,200`, valid coupon `SAVE10` → 10% off = `৳1,080`, invalid/expired coupon `EXPIRED50`, Dhaka shipping address + phone `01711-000000`, Payment: Cash on Delivery / Card, Order Confirmation `#ORD-1042`). Chosen because the M02 V02 curriculum walkthrough explicitly asks for a **Test Scenario Matrix for an E-Commerce Checkout**, and using Checkout from start to finish keeps one single running example across the whole video.

---

## COVERAGE TABLE

| Curriculum Bullet (from `MASTER_CURRICULUM_AND_VIDEO_PLAN.md`) | Covered by Idea(s) |
|---|---|
| 1. Test Scenario vs Test Case: key differences | Idea 1, Idea 2 |
| 2. Deriving test scenarios from requirement documents | Idea 3, Idea 4, Idea 5 |
| 3. Organizing scenarios into a matrix | Idea 5, Idea 6 |
| 4. **Walkthrough:** Build a Test Scenario Matrix for an E-Commerce Checkout | Walkthrough Demo (supported by Ideas 3, 4, 5, 6) |

---

## OVERVIEW

- **TOPIC TYPE:** Concept + Process — এটা কোনো tool-এর button-by-button demo না, বরং একজন QA কীভাবে requirement পড়ে আগে "কী কী test করব" তার পুরো map বানায় তার thinking process। তাই এটা teach করতে হবে Trip Checklist analogy + E-Commerce Checkout-এর live requirement-to-matrix breakdown দিয়ে।
- **CORE IDEA:** Detailed Test Case লেখার আগে, requirement দেখে "কী কী test করতে হবে" তার এক-লাইনের high-level checklist বানানোকেই Test Scenario Identification বলে।
- **WHY A JUNIOR QA CARES:** নতুন QA-রা অনেক সময় requirement দেখেই সোজা বিস্তারিত Test Case লিখতে বসে যায়। ফল? ৫০টা Test Case লেখার পর হঠাৎ মনে পড়ে "আরে, expired coupon আর declined card-এর কথা তো ভুলেই গেছি!" আগে Test Scenario বের করে Matrix বানালে পুরো coverage এক নজরে দেখা যায়, team-এর review সহজ হয়, আর কোনো বড় path বাদ পড়ে না।
- **ROADMAP (6 Ideas):**
  1. **What is a Test Scenario?** — High-level "কী test করব" এবং কেন আগে Scenario বানাতে হয় (Bullet 1)
  2. **Test Scenario vs Test Case** — What বনাম How, আর 1-to-Many সম্পর্ক (Bullet 1)
  3. **Deriving Scenarios from Requirements** — Requirement doc ও AC থেকে Scenario বের করার ৪টা step (Bullet 2)
  4. **Beyond the Happy Path** — Positive, Negative, Edge, আর End-to-End scenarios (Bullet 2)
  5. **Granularity & Naming Rules** — Scenario কতটা বড় বা ছোট হবে, আর clean ID/নাম লেখার নিয়ম (Bullets 2, 3)
  6. **Test Scenario Matrix** — সব Scenario এক টেবিলে সাজিয়ে coverage ও priority track করা (Bullet 3 + Walkthrough)

---

## IDEA 1: What is a Test Scenario (and Why Start Here)?

**a. What it is**
সহজ কথায়, একটা feature-এর ভেতরে user কী কী কাজ করতে পারে—তার প্রতিটা high-level আইডিয়াকে এক লাইনে লিখে রাখাই হলো **Test Scenario**। এখানে আমরা শুধু ঠিক করি **কী test করব** ("What to test"), কিন্তু প্রতিটা click বা exact data এখনই লিখি না।
- **Formal English definition:** A **Test Scenario** is a high-level description of a testable feature, user workflow, or business condition derived from requirements (the *test basis*) that defines *what* needs to be tested. In ISTQB terminology, identifying these high-level testable items during Test Analysis closely maps to identifying **Test Conditions** and end-to-end flows. *(Verified: https://www.istqb.org · https://istqb-glossary.page · https://www.tricentis.com)*

**b. Why it exists**
একটা বড় feature (যেমন E-Commerce Checkout) পেলে তার ভেতরে দশ-পনেরো রকম ঘটনা ঘটতে পারে—cart update, coupon, address, payment, order confirmation। QA যদি শুরুতেই প্রতিটার জন্য ৮–১০ step-এর Test Case লিখতে বসে, তাহলে অনেক সময় নষ্ট হয়, বড় ছবিটা হারিয়ে যায়, আর মাঝে মাঝে পুরো একটা area (যেমন payment fail হলে কী হবে) মিস হয়ে যায়। আগে এক-লাইনের Test Scenarios বের করে নিলে ১০–১৫ মিনিটেই পুরো coverage-এর map হাতে চলে আসে।

**c. How it works (step by step)**
1. আগের ধাপে clear করা requirement বা User Story ও Acceptance Criteria সামনে নাও।
2. নিজেকে user-এর জায়গায় বসাও: "আমি এই feature-টা use করতে গেলে কী কী করতে চাইব, আর কী কী ভুল হতে পারে?"
3. প্রতিটা testable situation এক লাইনে লেখো—usual format হলো `Verify ...` বা `Check ...`।
4. এই তালিকাটা PO বা QA Lead-কে দেখিয়ে দ্রুত confirm করে নাও যে কোনো big flow বাদ পড়েনি।

**d. Worked example (Demo App — E-Commerce Checkout)**
আমাদের demo app-এর Checkout page-এ `rahim@test.com` Wireless Mouse (`৳1,200`) কিনছে। এখানে কিছু Test Scenario হতে পারে:
- `TS-CHK-01`: Verify order checkout with valid item, valid address, and Cash on Delivery (COD).
- `TS-CHK-02`: Verify applying a valid discount coupon (`SAVE10`) updates the order total.
- `TS-CHK-03`: Verify applying an expired or invalid coupon (`EXPIRED50`) shows an error and keeps total unchanged.
লক্ষ্য করো—এখানে কোন button-এ আগে click করবে বা exact step 1, 2, 3 কী, তা লেখা নেই; শুধু **কী test করব** তা একদম clear।

**e. In real teams**
Agile sprint-এ Backlog Refinement বা Sprint Planning-এর পরপরই (Test Analysis phase-এ) QA Engineer Test Scenarios লিখে ফেলে—usually Google Sheets, Jira sub-tasks/comments, বা TestRail/Zephyr-এ। অনেক সময় tight deadline-এ startup team শুধু Test Scenario list দেখেই review করে নেয়, তারপর জরুরি area-র জন্য detailed Test Cases লেখে।

**f. Edge cases & gotchas**
- **Gotcha 1: "Test Scenario লিখলে কি আর Test Case লাগবে না?"** — না! Scenario হলো map, আর Test Case হলো detailed execution steps। বেশিরভাগ team-এ আগে Scenario list বানিয়ে coverage lock করা হয়, তারপর সেগুলো থেকে Test Cases লেখা হয়।
- **Gotcha 2: "Scenario কি শুধু UI feature-এর হয়?"** — না, API, database, বা mobile flow—সবকিছুরই high-level Test Scenario হতে পারে।
- **Gotcha 3: Requirement না পড়েই guess করে Scenario লেখা।** — এতে হয় অপ্রয়োজনীয় scenario যোগ হয়, না হয় আসল business rule বাদ পড়ে।

**g. Dev bridge**
Developer হিসেবে তুমি যেমন বড় feature code করার আগে একটা TODO outline বা `describe()` block-এর list বানাও (যেমন `describe('Checkout coupon logic')`, `describe('COD order placement')`)—তারপর ভেতরে গিয়ে প্রতিটা `it()` unit test লেখো—Test Scenario হলো ঠিক সেই `describe()` level-এর map!

**h. Connects to**
M02 V01-এ আমরা requirement পড়ে সব confusion clear করেছি। Idea 1 দেখাল সেই clear requirement থেকে প্রথম QA output হলো Test Scenario। এখন Idea 2-এ আমরা সবচেয়ে বেশি করা confusion-টা ভাঙব: Test Scenario আর Test Case-এর আসল তফাৎ কী।

**i. Quick check**
Test Scenario মূলত কোন প্রশ্নের উত্তর দেয়—*What to test* নাকি *How to test*?
- **Answer:** **What to test** (কী test করব—high-level testable flow বা behavior)।

---

## IDEA 2: Test Scenario vs Test Case (Key Differences & 1-to-Many)

**a. What it is**
Beginners-রা সবচেয়ে বেশি যে দুটো term গুলিয়ে ফেলে, তা হলো **Test Scenario** আর **Test Case**।
- **Test Scenario** বলে **কী test করব** (high-level, এক লাইন)।
- **Test Case** বলে **কীভাবে test করব** (step-by-step actions, exact test data, preconditions, আর expected result)।
- **Formal English definition:** A **Test Scenario** is a high-level statement of *what* to test derived from requirements, whereas a **Test Case** is a detailed, executable set of preconditions, inputs/test data, step-by-step actions, and expected results derived from a test scenario to verify *how* a specific condition behaves (Pass/Fail). *(Verified: https://www.istqb.org · https://www.geeksforgeeks.org · https://www.tricentis.com)*

**b. Why it exists**
দুটো আলাদা level রাখার কারণ হলো **speed বনাম precision**।
- Scenario লেভেল খুব দ্রুত লেখা যায় এবং PO/Manager-দের সাথে 5 মিনিটে coverage align করা যায় (তারা ২০০টা Test Case পড়ার সময় পায় না, কিন্তু ১০টা Scenario এক নজরে বুঝতে পারে)।
- Test Case লেভেল দেয় exact repeatability—যাতে অন্য কোনো QA বা নতুন teammate বসেও একই input দিয়ে একইভাবে Pass/Fail check করতে পারে।

**c. How it works (step by step — Side-by-Side + 1-to-Many)**

| দিক | Test Scenario | Test Case |
|---|---|---|
| **Main Question** | **What** to test? (কী test করব) | **How** to test? (কীভাবে test করব) |
| **Detail Level** | High-level, ১ লাইন | Detailed (ID, Precondition, Steps, Data, Expected Result) |
| **Comes From** | Requirement / User Story / AC | Test Scenario |
| **Time to Write** | কম সময় লাগে (fast) | বেশি সময় লাগে (detailed) |
| **Relationship** | **1** Test Scenario → | **Many** Test Cases (1-to-Many) |

**d. Worked example (Demo App — E-Commerce Checkout)**
দেখো কীভাবে **একটা Test Scenario** ভেঙে **অনেকগুলো Test Case** তৈরি হয়:
- **1 Test Scenario:** `TS-CHK-02: Verify discount coupon behavior on Checkout.`
- **3 Test Cases (from that 1 scenario):**
  - `TC-01`: Cart-এ `৳1,200` Wireless Mouse রেখে `SAVE10` coupon দিয়ে Apply click → 10% (`৳120`) discount হয়ে Total `৳1,080` দেখায়।
  - `TC-02`: `EXPIRED50` coupon দিয়ে Apply click → `"Coupon expired or invalid"` error দেখায়, Total `৳1,200`-ই থাকে।
  - `TC-03`: Coupon box ফাঁকা রেখে Apply click → `"Please enter a coupon code"` message দেখায়, Total unchanged।

**e. In real teams**
Sprint-এর শুরুতে QA Lead বা PO-র সাথে **Test Scenarios** review হয়। Approval পেলে QA Engineer সেই Scenario গুলো ধরে M02 V03-এ শেখা template-এ detailed **Test Cases** লেখে। যদি requirement বদলায় (যেমন discount 10% থেকে 15% হলো), Scenario-র লাইনটা প্রায়ই একই থাকে, শুধু ভেতরের Test Case-এর expected total update হয়!

**f. Edge cases & gotchas**
- **Gotcha 1: 1-to-1 copy করা।** — অনেকে একটা Scenario লিখে ঠিক একই লাইন copy করে ১টা Test Case বানিয়ে দেয়—তখন আলাদা করে Scenario বানানোর কোনো লাভ থাকে না। একটা Scenario usually ২–৫+ Test Case-এ ভাঙে।
- **Gotcha 2: Scenario-র ভেতরে exact click steps ঢুকিয়ে দেওয়া।** — Scenario-তে `"Step 1: Open Chrome, Step 2: Type rahim@test.com..."` লিখবে না; ওটা Test Case-এর কাজ।
- **Gotcha 3: Interview-তে শুধু "high-level vs low-level" বলে থেমে যাওয়া।** — সাথে একটা real Checkout বা Login example বললেই interviewer বুঝবে তুমি আসলে কাজটা জানো।

**g. Dev bridge**
যেমন একটা Jira Epic/Feature ticket (High-level goal) ভেঙে নিচে ৫টা Dev Sub-task (Exact file change, API endpoint, validation) তৈরি হয়—Test Scenario আর Test Case-এর 1-to-Many সম্পর্কটা ঠিক তেমনই।

**h. Connects to**
এখন আমরা clear জানি Test Scenario কী আর Test Case থেকে কোথায় আলাদা। পরের ধাপে (Idea 3) শিখব—হাতে একটা requirement doc বা User Story এলে সেখান থেকে step-by-step Test Scenarios বের করব কীভাবে।

**i. Quick check**
একটা Test Scenario থেকে কি একটাই Test Case লেখা যায়, নাকি একটার বেশি?
- **Answer:** একটার বেশি (**1-to-Many** relationship)—একটা Test Scenario থেকে positive, negative, আর edge মিলিয়ে অনেকগুলো Test Case বের হয়।

---

## IDEA 3: Deriving Test Scenarios from Requirement Documents (4-Step Process)

**a. What it is**
Requirement doc, User Story, আর Acceptance Criteria (AC) পড়ে systematic উপায়ে সব Test Scenarios বের করে আনার process-টাকেই বলে **Deriving Test Scenarios from Requirements**।
- **Formal English definition:** Deriving test scenarios is the structured Test Analysis process of reading requirements, user stories, acceptance criteria, and UI flows (the *test basis*) to break down every functional area, business rule, and user journey into a traceable list of testable scenarios. *(Verified: https://www.istqb.org)*

**b. Why it exists**
কোনো process ছাড়া মাথায় যা আসে তাই লিখলে শুধু চোখের সামনের easy জিনিসগুলোই লেখা হয় (যেমন "Buy button works")। কিন্তু requirement-এর ভেতরে লুকিয়ে থাকা business rules (যেমন empty cart-এ checkout block হওয়া, বা card decline হলে order না হওয়া) বাদ পড়ে যায়। ৪টা সহজ step follow করলে প্রতিটা requirement লাইন থেকে clean scenario বের হয়ে আসে।

**c. How it works (4-step process)**
1. **Read & Break into Sub-Areas:** পুরো feature-টাকে ছোট ছোট অংশে ভাগ করো (যেমন Checkout → Cart Summary, Coupon, Shipping Address, Payment & Confirmation)।
2. **Underline Actions & Rules:** প্রতিটা requirement ও AC-তে user কী action নিচ্ছে আর system-এর কী rule আছে তা mark করো (যেমন `"10% discount"`, `"required fields"`, `"clears cart"`)।
3. **Turn Each Rule into Scenarios:** প্রতিটা sub-area আর rule থেকে অন্তত ১টা Happy Path + ১টা Negative/Error Scenario বানাও।
4. **Tag the Requirement ID:** প্রতিটা scenario-র পাশে কোন `Req ID` (যেমন `REQ-01`, `REQ-02`) থেকে এটা এসেছে তা লিখে রাখো—যাতে কোনো requirement ফাঁকা না থাকে।

**d. Worked example (Demo App — E-Commerce Checkout `US-201`)**
ধরো আমাদের Checkout requirement-এর দুটো লাইন:
- `REQ-01`: *"Cart summary shows item name, quantity, price, and auto-updated total. Empty cart must block checkout."*
  - Sub-area: **Cart Summary**
  - Derived Scenarios:
    - `TS-CHK-01` (`REQ-01`): Verify cart summary shows correct item, quantity, and auto-updated total.
    - `TS-CHK-02` (`REQ-01`): Verify user cannot proceed to checkout when the cart is empty.
- `REQ-02`: *"Valid coupon (`SAVE10`) applies 10% discount. Invalid or expired coupon shows an error and keeps total unchanged."*
  - Sub-area: **Coupon / Discount**
  - Derived Scenarios:
    - `TS-CHK-03` (`REQ-02`): Verify applying a valid coupon reduces the order total by 10%.
    - `TS-CHK-04` (`REQ-02`): Verify applying an invalid or expired coupon shows an error and keeps total unchanged.

**e. In real teams**
QA Engineer Jira story (`US-201`), linked Figma screen, আর M02 V01-এ লেখা Requirement Analysis Notes—এই তিনটা পাশাপাশি খুলে বসে Scenario বের করে। শেষ হলে PO-র সাথে ২ মিনিট check করে নেয়: "এই ৮টা scenario-ই কি পুরো story cover করছে?"

**f. Edge cases & gotchas**
- **Gotcha 1: শুধু Happy AC লাইন পড়ে থেমে যাওয়া।** — অনেক সময় AC-তে শুধু valid case লেখা থাকে, negative case লেখা থাকে না। QA-কে নিজে থেকে জিজ্ঞেস করতে হবে: "এই rule-টা ভাঙলে কী হবে?"
- **Gotcha 2: Figma বা UI screen না দেখা।** — অনেক সময় text requirement-এ Back button বা Remove item icon-এর কথা থাকে না, কিন্তু Figma screen-এ থাকে। দুটোই দেখে scenario বের করতে হয়।
- **Gotcha 3: Requirement ID না লেখা।** — পরে যদি PO জিজ্ঞেস করে `REQ-03` test হয়েছে কি না, ID tag না থাকলে পুরো sheet খুঁজতে হয়।

**g. Dev bridge**
Requirement থেকে Test Scenario বের করাটা অনেকটা API spec বা database schema দেখে backend endpoints-এর list বানানোর মতো—প্রতিটা business rule-এর বিপরীতে অন্তত একটা handler আর একটা error handler থাকে।

**h. Connects to**
Idea 3 আমাদের শেখাল requirement-এর প্রতিটা লাইন থেকে কীভাবে scenario বের করব। কিন্তু শুধু requirement-এর সোজা লাইনগুলো নিলেই কি real-world bug ধরা যাবে? না! Idea 4-এ দেখব Happy Path-এর বাইরে আরও কোন ৩ ধরনের Scenario ভাবতে হয়।

**i. Quick check**
Requirement থেকে Test Scenario বের করার সময় প্রতিটা scenario-র পাশে `Req ID` লিখে রাখা কেন জরুরি?
- **Answer:** যাতে সহজেই check করা যায় প্রতিটা requirement-এর জন্য অন্তত একটা scenario আছে কি না (coverage check / traceability), এবং কোনো requirement বাদ না পড়ে।

---

## IDEA 4: Thinking Beyond the Happy Path (4 Scenario Lenses)

**a. What it is**
একটা feature শুধু ঠিক input দিলেই কাজ করে কি না দেখলে চলে না—ভুল input, weird user behavior, আর পুরো flow মিলিয়ে কাজ করে কি না তাও দেখতে হয়। তাই QA প্রতিটা feature-কে **৪টা lens** দিয়ে দেখে Test Scenarios বের করে: **Positive (Happy Path)**, **Negative**, **Edge / Boundary**, আর **End-to-End (E2E)**।
- **Formal English definition:** Comprehensive scenario identification covers four complementary angles: **Positive scenarios** (valid inputs and normal flows), **Negative scenarios** (invalid inputs, missing data, and failure handling), **Edge/Boundary scenarios** (unusual limits or user actions), and **End-to-End (E2E) scenarios** (complete multi-step user journeys from start to finish).

**b. Why it exists**
Real users কখনো শুধু nice, clean input দেয় না। কেউ ভুল coupon দেয়, কেউ phone number না লিখেই Next চাপে, কেউ slow internet-এ "Place Order" বাটনে পরপর দুবার click করে! QA যদি শুধু Positive scenario লেখে, তাহলে ঠিক এই জায়গাগুলোতেই production-এ বড় bug (যেমন double charge বা blank order) ঘটে।

**c. How it works (step by step — The 4 Lenses)**
1. **Positive (Happy Path):** সব ঠিকঠাক দিলে expected কাজটা হয় কি না।
2. **Negative (Error Handling):** ভুল data, ফাঁকা required field, বা failed payment দিলে app সুন্দর error দেখিয়ে থামে কি না (crash বা ভুল order না করে)।
3. **Edge / Unusual User Action:** Limit-এর কাছাকাছি বা অদ্ভুত কাজ—যেমন quantity `0` বা stock-এর বেশি দেওয়া, পেজ refresh করা, বা Place Order দুবার click করা।
4. **End-to-End (E2E Flow):** সব ছোট ধাপ একসাথে জোড়া লাগিয়ে user-এর আসল পুরো journey—Cart → Coupon → Address → Payment → Order Confirmation।

**d. Worked example (Demo App — E-Commerce Checkout)**
| Lens | Checkout Scenario Example | Real Value Used |
|---|---|---|
| **Positive** | Valid coupon apply করে order total 10% কমা | Wireless Mouse `৳1,200` + `SAVE10` → `৳1,080` |
| **Negative** | Required shipping address ফাঁকা রেখে Payment-এ যেতে চাওয়া | Address blank → block + validation error |
| **Negative** | Declined card দিয়ে payment করার চেষ্টা | Declined card → error দেখায়, কোনো order তৈরি হয় না |
| **Edge** | Place Order বাটনে দ্রুত পরপর ২ বার click করা (double-click) | শুধু ১টাই order (`#ORD-1042`) তৈরি হবে, duplicate না |
| **End-to-End** | Logged-in user-এর পুরো COD checkout journey | `rahim@test.com` → Cart → `SAVE10` → Dhaka address → COD → `#ORD-1042` + Cart empty |

**e. In real teams**
Senior QA-রা review করার সময় Junior QA-র scenario list-এ সবার আগে দেখে: "এখানে Negative আর Edge scenario কয়টা আছে?" যদি ১০টার মধ্যে ৯টাই Positive হয়, তাহলে review-তেই feedback আসে—"ভুল হলে কী হবে, সেই scenarios যোগ করো।"

**f. Edge cases & gotchas**
- **Gotcha 1: Negative scenario-তে error দেখালে সেটাকে Fail ভাবা।** — মনে রাখো (M01 থেকে): `EXPIRED50` দিলে যদি expected error message দেখায় আর total `৳1,200`-ই থাকে, তাহলে ওটা **Pass**!
- **Gotcha 2: খুব অদ্ভুত, impossible edge case লিখে list বড় করা।** — আগে যেসব ভুল real user সত্যিই করতে পারে (double click, empty field, declined card, refresh) সেগুলোকে priority দাও।
- **Gotcha 3: সব ধাপ আলাদা check করে End-to-End flow ভুলে যাওয়া।** — Coupon আলাদা ঠিক কাজ করলেও, Payment-এর সময় যদি discount-টা আবার reset হয়ে `৳1,200` কেটে নেয়—ওটা শুধু End-to-End scenario-তেই ধরা পড়ে!

**g. Dev bridge**
Developer হিসেবে তুমি যেমন শুধু `200 OK` path handle করো না, `400 Bad Request`, `402 Payment Failed`, আর idempotency (double submit protection) নিয়েও ভাবো—QA-র ৪টা scenario lens ঠিক একই defensive thinking।

**h. Connects to**
এখন আমরা জানি কোন ৪ দিক থেকে scenario ভাবতে হয়। কিন্তু একটা বড় প্রশ্ন থেকেই যায়—একটা scenario ঠিক কতটা বড় বা ছোট করে লিখব? সেটা দেখব Idea 5-এ।

**i. Quick check**
Checkout-এ `SAVE10` আলাদাভাবে কাজ করছে আর COD payment-ও আলাদাভাবে কাজ করছে—তবুও End-to-End scenario কেন দরকার?
- **Answer:** কারণ পুরো flow একসাথে চলার সময় এক ধাপের data পরের ধাপে ঠিকঠাক যাচ্ছে কি না (যেমন discounted total `৳1,080`-ই final order-এ গেল, নাকি আবার `৳1,200` হয়ে গেল) সেটা শুধু End-to-End scenario-তেই ধরা পড়ে।

---

## IDEA 5: Granularity & Naming Rules (Not Too Broad, Not Too Tiny)

**a. What it is**
Test Scenario লেখার সবচেয়ে common skill হলো **ঠিক সাইজ (granularity)** বজায় রাখা—খুব বেশি বড় (vague) না, আবার খুব বেশি ছোট (Test Case-এর মতো) না—আর প্রতিটা scenario-কে পরিষ্কার, এক-লাইনের নাম ও ID দেওয়া।
- **Formal English definition:** **Scenario Granularity** refers to choosing the right level of abstraction for each test scenario—specific enough to verify a distinct requirement or risk without collapsing an entire module into one line or bloating into granular field-level test cases.

**b. Why it exists**
- **খুব বড় (Too Broad):** পুরো Checkout-এর জন্য যদি মাত্র ১টা scenario লেখো—`"Verify E-Commerce Checkout works"`—তাহলে কেউ বুঝতে পারবে না Coupon, Address, আর Card decline আদৌ test হবে কি না।
- **খুব ছোট (Too Tiny):** আবার প্রতিটা ছোট UI click-কে আলাদা scenario বানালে—`"Verify user can type 'D' in address box"`, `"Verify address box accepts space"`—তাহলে একটা Checkout-এই ৮০টা scenario হয়ে যাবে, আর Matrix পড়ার অযোগ্য হয়ে যাবে।

**c. How it works (step by step — 3 Clean Rules)**
1. **The Goldilocks Check (Right Size):** একটা scenario = একটা clear user goal বা business rule (যা ভেঙে পরে ২–৫টা Test Case হতে পারে)।
2. **Action-First Naming:** শুরু করো `Verify ...` বা `Check ...` দিয়ে, আর এক লাইনে স্পষ্ট করে বলো কী behavior check হচ্ছে।
   - Bad: `"Coupon"` বা `"Test checkout"`
   - Good: `"Verify applying a valid coupon updates the order total"`
3. **Clean Consistent IDs:** Short prefix + module + number ব্যবহার করো, যেমন `TS-CHK-01`, `TS-CHK-02` (`TS` = Test Scenario, `CHK` = Checkout)। এতে Jira বা Slack-এ কথা বলা খুব সহজ হয়।

**d. Worked example (Demo App — E-Commerce Checkout)**
| Quality | Example | Why? |
|---|---|---|
| **Too Broad (Avoid)** | `Verify Checkout functionality.` | পুরো module এক লাইনে; Coupon/Payment/Empty cart কিছুই বোঝা যায় না। |
| **Too Tiny (Avoid)** | `Verify typing SAVE10 in coupon box shows capital letters.` | এটা Test Case-এর detail, high-level Scenario না। |
| **Just Right (Good)** | `TS-CHK-03: Verify applying a valid coupon reduces the order total.` | একদম clear একটা business rule; এর নিচে পরে multiple Test Cases লেখা যাবে। |

**e. In real teams**
QA team-এ usually একটা naming convention থাকে (`TS-LOGIN-01`, `TS-CHK-01`)। Code review-এর মতোই **Test Scenario Review**-তে Lead চেক করে: নাম পড়েই কি বোঝা যাচ্ছে কী check হবে, আর granularity ঠিক আছে কি না।

**f. Edge cases & gotchas**
- **Gotcha 1: Scenario-র ভেতরে "and" দিয়ে ৩টা আলাদা জিনিস জুড়ে দেওয়া।** — যেমন `"Verify coupon, shipping address, and card payment work"`—এটাকে ৩টা আলাদা scenario-তে ভাগ করো, নাহলে tracking আর priority দেওয়া যায় না।
- **Gotcha 2: Hardcoded test data দিয়ে scenario আটকে ফেলা।** — Scenario-তে `"Verify SAVE10 gives ৳120 off on Wireless Mouse"` না লিখে `"Verify applying a valid coupon reduces the order total"` লেখা ভালো; exact values (`SAVE10`, `৳1,200` → `৳1,080`) থাকবে Test Case-এ (অথবা Matrix-এর Notes কলামে)।

**g. Dev bridge**
এটা ঠিক clean function naming-এর মতো—`doEverything()` যেমন খারাপ, আবার প্রতিটা `x + 1`-এর জন্য আলাদা function বানানোও খারাপ। প্রতিটা function-এর মতো প্রতিটা Test Scenario-র একটা clear responsibility থাকে।

**h. Connects to**
এখন আমাদের হাতে clean, right-sized, named Test Scenarios তৈরি! কিন্তু এগুলো এলোমেলো Notepad-এ ফেলে রাখলে চলবে না—এগুলোকে গুছিয়ে team-এর সামনে রাখার format-টাই হলো **Test Scenario Matrix** (Idea 6)।

**i. Quick check**
`"Verify Checkout works"`—এটা কেন একটা খারাপ Test Scenario?
- **Answer:** কারণ এটা **খুব বেশি broad (vague)**—এটা পড়ে বোঝা যায় না Cart, Coupon, Address, নাকি Payment—কোন কোন rule test করা হবে, আর কোনটা বাদ পড়ল।

---

## IDEA 6: Organizing Scenarios into a Test Scenario Matrix

**a. What it is**
সব বের করা Test Scenarios-কে একটা সুন্দর, structured টেবিলে সাজিয়ে প্রতিটাকে তার Requirement ID, Sub-Area, Type, আর Priority-র সাথে জুড়ে দেওয়াকেই বলে **Test Scenario Matrix**।
- **Formal English definition:** A **Test Scenario Matrix** is a structured tabular document (usually in a spreadsheet or test management tool) that organizes all identified test scenarios by module/sub-area, maps each scenario to its source Requirement ID, and tags its test type (Positive/Negative/Edge/E2E) and business priority so coverage is visible at a glance.

**b. Why it exists**
একটা plain bullet list-এ ১৫টা লাইন লিখে রাখলে ৩টা বড় প্রশ্নের উত্তর দ্রুত পাওয়া যায় না:
1. সব requirement (`REQ-01` থেকে `REQ-04`) কি cover হয়েছে?
2. Negative আর Edge case যথেষ্ট আছে কি না?
3. সময় কম থাকলে সবার আগে কোন scenario-গুলো test করব?
Matrix এই ৩টা প্রশ্নের উত্তর এক সেকেন্ডে চোখের সামনে নিয়ে আসে।

**c. How it works (step by step — 6 Essential Columns)**
একটা clean Beginner-Friendly Test Scenario Matrix-এ ৬টা core column থাকে:
1. **`Scenario ID`** — Unique code (`TS-CHK-01`, `TS-CHK-02`...)
2. **`Req ID`** — কোন Requirement/AC থেকে এসেছে (`REQ-01`, `REQ-02`...)
3. **`Sub-Area`** — Feature-এর কোন অংশ (`Cart`, `Coupon`, `Shipping`, `Payment`, `E2E`)
4. **`Test Scenario`** — পরিষ্কার এক-লাইনের `Verify ...` statement
5. **`Type`** — `Positive` / `Negative` / `Edge` / `E2E`
6. **`Priority`** — Business impact অনুযায়ী `P0 (Critical)` / `P1 (High)` / `P2 (Medium)`
*(Note: Detailed Test Steps, Test Data, এবং Full RTM with Test Case IDs + Bug IDs আসবে M02 V03-এ—এখানে আমরা শুধু Scenario Matrix-এই থাকব!)*

**d. Worked example (Demo App — E-Commerce Checkout Preview)**
| Scenario ID | Req ID | Sub-Area | Test Scenario | Type | Priority |
|---|---|---|---|---|---|
| `TS-CHK-01` | `REQ-01` | Cart | Verify cart summary displays correct item, qty & auto-updated total | Positive | P0 |
| `TS-CHK-02` | `REQ-01` | Cart | Verify empty cart blocks user from entering checkout | Negative | P1 |
| `TS-CHK-03` | `REQ-02` | Coupon | Verify applying a valid coupon reduces order total by 10% | Positive | P1 |

**e. In real teams**
Junior QA Google Sheets বা Excel-এ এই Matrix বানিয়ে Jira ticket-এ link দেয় বা Slack-এ PO ও QA Lead-এর review চায়। Lead দেখে বলে "Nice, সব REQ cover হয়েছে—একটা double-click edge scenario add করো, তারপর এগুলো থেকে Test Cases লেখা শুরু করো।"

**f. Edge cases & gotchas**
- **Gotcha 1: Priority সবাইকে P0 দিয়ে রাখা।** — সবকিছু Critical হলে কোনো কিছুই আসলে Critical না! টাকা কাটা, order তৈরি হওয়া, আর empty-cart/declined-card block হওয়া = `P0`; discount/validation error = `P1`; minor UI edge case = `P2`।
- **Gotcha 2: Matrix বানিয়ে ফেলে রাখা, requirement বদলালে update না করা।** — Sprint-এর মাঝে PO নতুন rule যোগ করলে (যেমন minimum order `৳500` for coupon), আগে Matrix-এ নতুন row যোগ করতে হয়।

**g. Dev bridge**
Test Scenario Matrix হলো অনেকটা project-এর **API route inventory / feature checklist table**—code লেখার আগেই এক পাতায় দেখে নেওয়া যায় কোন endpoint কোন requirement serve করছে আর কোনটার priority সবচেয়ে বেশি।

**h. Connects to**
Idea 1–6 মিলে আমাদের পুরো pipeline তৈরি হয়ে গেল। এখন চলো আমাদের Curriculum Walkthrough-এ গিয়ে `US-201` E-Commerce Checkout-এর পুরো **Test Scenario Matrix** হাতে-কলমে বানিয়ে দেখি!

**i. Quick check**
Test Scenario Matrix-এ `Req ID` আর `Priority`—এই দুটো column কেন রাখা হয়?
- **Answer:** `Req ID` প্রমাণ করে কোনো requirement বাদ পড়েনি (coverage), আর `Priority` বলে দেয় সময় কম থাকলে কোন critical scenarios সবার আগে test করতে হবে।

---

## MENTAL MODEL DIAGRAM

```text
  [ Requirements / User Story US-201 (REQ-01 .. REQ-04) ]
                          |
       1. Break into Sub-Areas (Cart, Coupon, Shipping, Payment)
       2. Apply 4 Lenses (Positive, Negative, Edge, E2E)
       3. Right Size + Clean ID (TS-CHK-01 .. TS-CHK-08)
                          v
        +---------------------------------------------+
        |         TEST SCENARIO MATRIX (WHAT)         |
        |  ID | Req ID | Sub-Area | Scenario | Type | P |
        +---------------------------------------------+
                          |
                  (1-to-Many Branching)
                          v
     [ Detailed Test Cases: Steps, Data, Expected (Next Step) ]
```

---

## WALKTHROUGH DEMO: Build a Test Scenario Matrix for E-Commerce Checkout

*(Instructor demos step-by-step directly inside slides — no external spreadsheet or browser switch needed.)*

**Step 0 — The Checkout Requirement Brief (`US-201` — Course Demo App):**
- Logged-in user: `rahim@test.com` · Item: Wireless Mouse (`৳1,200`) · Valid coupon: `SAVE10` (10% off → `৳1,080`) · Invalid coupon: `EXPIRED50` · Shipping: Dhaka address + phone `01711-000000` · Payment: COD or Card · Confirmation: `#ORD-1042`
- **4 Requirements:**
  - `REQ-01`: Cart summary shows item, quantity, price, and auto-updated total; empty cart blocks checkout.
  - `REQ-02`: Valid coupon (`SAVE10`) applies 10% discount; invalid/expired coupon (`EXPIRED50`) shows error and keeps total unchanged.
  - `REQ-03`: Shipping address and phone are required before proceeding to payment.
  - `REQ-04`: User can place order via COD or Card; success shows confirmation (`#ORD-1042`) and clears cart; declined card shows error and creates no order.

**Step 1 — Break into 4 Sub-Areas:** `Cart` → `Coupon` → `Shipping` → `Payment & Order`.

**Step 2 — Derive Scenarios using the 4 Lenses & Build the 8-Row Test Scenario Matrix:**

| Scenario ID | Req ID | Sub-Area | Test Scenario (What to Test) | Type | Priority |
|---|---|---|---|---|---|
| `TS-CHK-01` | `REQ-01` | Cart | Verify cart summary displays correct item, qty, and auto-updated total | Positive | **P0** |
| `TS-CHK-02` | `REQ-01` | Cart | Verify empty cart blocks user from proceeding to checkout | Negative | **P1** |
| `TS-CHK-03` | `REQ-02` | Coupon | Verify applying a valid coupon reduces order total by 10% (`৳1,200` → `৳1,080`) | Positive | **P1** |
| `TS-CHK-04` | `REQ-02` | Coupon | Verify invalid or expired coupon shows error and keeps total unchanged | Negative | **P1** |
| `TS-CHK-05` | `REQ-03` | Shipping | Verify checkout blocks payment when required address or phone is missing | Negative | **P0** |
| `TS-CHK-06` | `REQ-04` | Payment | Verify placing an order with valid Card or COD shows confirmation (`#ORD-1042`) & clears cart | Positive / E2E | **P0** |
| `TS-CHK-07` | `REQ-04` | Payment | Verify declined Card shows payment error and does not create an order | Negative | **P0** |
| `TS-CHK-08` | `REQ-04` | Payment | Verify double-clicking Place Order creates only one order (no duplicate) | Edge | **P1** |

**Step 3 — Final Matrix Coverage Audit (what Nadia checks before sending to Lead):**
- Every Requirement (`REQ-01` to `REQ-04`) mapped? **Yes — 100% covered (4/4).**
- Mix of types? **Yes — Positive, Negative, Edge, and E2E all present.**
- Priorities realistic? **Yes — 4 P0 (money/order/blocking flow), 4 P1 (discounts/validations/edge).**
- Ready to branch into detailed Test Cases next!

---

## GLOSSARY

- **Test Scenario:** কোনো feature বা user flow-এ *কী test করব* তার এক-লাইনের high-level statement।
- **Test Case:** একটা scenario *কীভাবে test করব* তার exact step-by-step instructions, test data, আর expected result।
- **Test Condition:** ISTQB অনুযায়ী requirement-এর ভেতরে থাকা যেকোনো testable জিনিস বা rule যা এক বা একটার বেশি test case দিয়ে check করা যায়।
- **1-to-Many Relationship:** একটা Test Scenario ভেঙে তার নিচে অনেকগুলো detailed Test Case তৈরি হওয়ার সম্পর্ক।
- **Happy Path (Positive Scenario):** সব valid input দিলে feature-টা ঠিকঠাক কাজ করে কি না তার check।
- **Negative Scenario:** ভুল input, ফাঁকা field, বা failed action দিলে app crash না করে ঠিক error দেখায় কি না তার check।
- **Edge Scenario:** অদ্ভুত বা limit-এর কাছাকাছি user behavior (যেমন double-click, qty 0) সামলাতে পারে কি না তার check।
- **End-to-End (E2E) Scenario:** শুরু থেকে শেষ পর্যন্ত পুরো user journey একটানা ঠিকঠাক চলে কি না তার check।
- **Granularity:** একটা Test Scenario ঠিক কতটা বড় বা ছোট (high-level) করে লেখা হবে তার balance।
- **Test Scenario Matrix:** সব Test Scenario-কে ID, Req ID, Sub-Area, Type, আর Priority সহ এক টেবিলে সাজানো coverage sheet।

---

## MEMORY HOOKS (One Line per Idea for On-Camera Recall)

1. **Test Scenario:** "Test Case লেখার আগে *কী কী test করব* তার এক-লাইনের map।"
2. **Scenario vs Test Case:** "Scenario বলে *What to test* (Map); Test Case বলে *How to test* (GPS steps) — আর সম্পর্কটা **1-to-Many**।"
3. **Deriving from Requirements:** "Feature ভাগ করো → rules দাগ দাও → scenario লেখো → `Req ID` tag করো।"
4. **4 Lenses:** "শুধু Happy Path না — **Positive, Negative, Edge, আর End-to-End** চার দিক থেকেই ভাবো।"
5. **Granularity & Naming:** "খুব বড় (`Checkout works`) না, খুব ছোট (`Type 'D'`) না — `Verify ...` দিয়ে এক-লাইনের clear rule।"
6. **Test Scenario Matrix:** "এক টেবিলে ID, Req ID, Sub-Area, Scenario, Type, Priority — এক নজরে পুরো coverage।"
