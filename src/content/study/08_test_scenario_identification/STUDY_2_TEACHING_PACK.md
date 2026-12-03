# STUDY 2 — TEACHING PACK: M02 V02 — Test Scenario Identification

---

## 1. STORY OR ANALOGY OPTIONS

### Option A — **CHOSEN**: Nadia's Cox's Bazar Trip Checklist → Checkout Scenario Map (Named character: **Nadia**)
- **Story (5 lines):**
  বন্ধুদের নিয়ে **Nadia** Cox's Bazar trip-এ যাচ্ছে। বের হওয়ার আগেই সে প্রথমেই প্রতি রাস্তার মোড়ে কোথায় বাঁয়ে ঘুরবে তা লিখতে বসেনি—আগে একটা ছোট্ট **Trip Checklist** বানিয়েছে: *১. Bus ticket, ২. Hotel check-in, ৩. Sea beach, ৪. Return bus।* এখানে সে শুধু ঠিক করছে **কী কী জায়গায় যাবে**—কোন রাস্তায় কখন ঘুরবে সেটা পরে GPS দেখে ঠিক করবে। Software testing-এও ঠিক এটাই হয়! আজ **Nadia** একজন Junior QA, আর তার হাতে এসেছে আমাদের demo app-এর **E-Commerce Checkout** feature। সোজা ৫০টা detailed Test Case লিখতে বসলে বড় কোনো path বাদ পড়ে যাবে—তাই আগে সে পুরো Checkout-এর **Test Scenarios** বের করবে আর সাজাবে একটা **Test Scenario Matrix**-এ।
- **Which idea it explains best:** Idea 1 (why QA maps scenarios before writing detailed test cases) + Idea 2 (**Test Scenario** = the trip stops / *What to test* vs **Test Case** = turn-by-turn GPS steps / *How to test*) + carries Nadia seamlessly through deriving scenarios and building the Checkout Matrix.
- **Where it breaks down:** Trip-এ মূলত happy stops থাকে (কখনো bus cancel হলে plan B লাগে), কিন্তু software-এ QA-কে ইচ্ছা করেই negative ও edge cases (expired coupon, empty address, declined card, double-click) বানাতে হয়।
- **Facts to verify:** None (everyday original analogy, zero external stats).
- **Why CHOSEN:** Bangladeshi 15–16+ beginners Cox's Bazar trip checklist-এর সাথে এক সেকেন্ডে relate করতে পারে, Map/Stops vs Turn-by-Turn GPS থেকে খুব clean flat-vector visual তৈরি করা যায়, আর **Nadia** পুরো ভিডিওতে Checkout-এর শুরু থেকে শেষ পর্যন্ত একটানা story ধরে রাখে।

### Option B: Farhan's Eid Bazar List vs Detailed Recipe (Named character: Farhan)
- **Story (4 lines):**
  ঈদের রান্নার আগে Farhan শুধু একটা বাজারের list বানাল: *বিরিয়ানি, সালাদ, ফিরনি*—এটা হলো কী কী রান্না হবে। পরে প্রতিটা dish-এর জন্য কত চামচ তেল, কত মিনিট জ্বাল দেবে, সেটা হলো detailed recipe। QA-র কাজও আগে list বানানো (Test Scenario), তারপর recipe লেখা (Test Case)।
- **Which idea it explains best:** Idea 2 (What vs How, 1 dish → many detailed recipe steps).
- **Where it breaks down:** Recipe-তে negative/failure test (যেমন লবণ ছাড়া রান্না হলে কী হবে) খুব natural লাগে না; তাছাড়া M01 V01-এ kitchen analogy আগেই use হয়েছে।
- **Facts to verify:** None.

### Option C: Saima's New Flat Inspection Checklist (Named character: Saima)
- **Story (4 lines):**
  নতুন বাসায় ওঠার আগে Saima খাতায় ৫টা বড় area লিখল: *পানির লাইন, ইলেকট্রিক সুইচ, দরজার তালা, ওয়াইফাই, গ্যাস*। এগুলো হলো কী কী check করবে (Test Scenarios)। তারপর প্রতিটা রুমে গিয়ে কোন সুইচ টিপে কোন লাইট জ্বলছে দেখা হলো Test Cases।
- **Which idea it explains best:** Idea 3 (breaking a big system into sub-areas) and Idea 6 (organizing into a checklist matrix).
- **Where it breaks down:** Beginners-দের জন্য flat inspection-এর চেয়ে trip plan বেশি relatable এবং visual হিসেবেও route-map বেশি পরিষ্কার।
- **Facts to verify:** None.

---

## 2. COMMON MISTAKES AND CONFUSIONS

| # | Confusion (Beginner Mix-Up) | Correct Understanding | One Line to Say on Video |
|---|---|---|---|
| 1 | **"Test Scenario আর Test Case তো একই জিনিস!"** | Test Scenario বলে *কী test করব* (high-level, ১ লাইন); Test Case বলে *কীভাবে test করব* (steps, exact data, expected result)। | "Test Scenario বলে *কী* test করব, আর Test Case বলে *কীভাবে* step-by-step test করব।" |
| 2 | **"একটা Test Scenario মানেই একটাই Test Case।"** | এটা 1-to-Many সম্পর্ক—একটা Scenario (যেমন Coupon behavior) ভেঙে ২–৫+ Test Case হয়। | "একটা Test Scenario মানে একটা Test Case না—একটা Scenario থেকেই অনেকগুলো Test Case বের হয়।" |
| 3 | **"পুরো Checkout-এর জন্য ১টা Scenario লিখলেই হবে: 'Verify Checkout works'!"** | এটা অনেক বেশি vague; প্রতিটা sub-area আর business rule-এর জন্য আলাদা, clear scenario দরকার। | "'Verify Checkout works' লিখলে কিছুই বোঝা যায় না—প্রতিটা sub-area আর rule-এর জন্য আলাদা Scenario লেখো।" |
| 4 | **"Scenario-র ভেতরে Step 1, Step 2 আর click instructions লিখে ফেলা।"** | Step-by-step instructions আর exact data হলো Test Case-এর কাজ, Scenario-র না। | "Scenario থাকবে এক লাইনে, high-level—exact click steps আর test data থাকবে Test Case-এ।" |
| 5 | **"শুধু Happy Path লিখলেই তো coverage হয়ে গেল!"** | Real bugs লুকিয়ে থাকে Negative (expired coupon, declined card) আর Edge (double-click) scenarios-এ। | "শুধু Happy Path-এ থেমো না—ভুল data, ফাঁকা field, আর double-click-এর মতো Negative ও Edge Scenario যোগ করো।" |

---

## 3. LIKELY STUDENT QUESTIONS (For Instructor Prep — Not for Video Interaction)

1. **Q: ছোট feature হলে কি আগে Test Scenario লিখতেই হবে, নাকি সরাসরি Test Case লেখা যায়?**
   - **A:** একদম ছোট ১-বাটন change হলে সরাসরি Test Case লেখা যায়। তবে যেকোনো real feature-এ (যেমন Login বা Checkout) আগে ১০ মিনিট নিয়ে Test Scenarios লিখে নিলে কোনো major flow বাদ পড়ে না এবং PO/Lead-এর review নেওয়া অনেক সহজ হয়।
2. **Q: একটা Checkout feature-এ ঠিক কয়টা Test Scenario থাকা উচিত?**
   - **A:** কোনো fixed সংখ্যা নেই—requirement যত বড়, scenario তত বেশি। আমাদের ৪টা requirement-এর demo Checkout-এ ৮টা clean scenario পুরো coverage দেয়; বড় real-world e-commerce-এ ১৫–২৫টাও হতে পারে। আসল কথা হলো প্রতিটা `Req ID` cover হওয়া।
3. **Q: Test Scenario-র মধ্যে কি exact test data (যেমন `SAVE10` বা `৳1,200`) লেখা উচিত?**
   - **A:** Scenario-র main লাইনে usually generic rule লেখা ভালো ("Verify applying a valid coupon reduces order total by 10%"), কারণ পরে coupon code বদলালেও scenario ঠিক থাকে। Exact data (`SAVE10`, `EXPIRED50`) থাকবে Test Case-এ (অথবা Matrix-এর Notes কলামে)।
4. **Q: Test Scenario Matrix আর RTM (Requirements Traceability Matrix) কি এক জিনিস?**
   - **A:** কাছাকাছি, তবে একদম এক না। Test Scenario Matrix মূলত `Req ID` → `Test Scenario` map করে coverage দেখায়। আর Full RTM (যা M02 V03-এ শিখবে) আরও গভীরে গিয়ে `Req ID` → `Test Scenario` → `Test Case ID` → `Execution Status` → `Bug ID` পর্যন্ত পুরোটা link করে।
5. **Q: কোন Scenario-কে P0 দেব আর কোনটাকে P1/P2 দেব, কীভাবে বুঝব?**
   - **A:** সহজ rule: এটা ভাঙলে কি user কিনতেই পারবে না বা টাকা/order নষ্ট হবে? তাহলে **P0 (Critical)** (যেমন Cart total, Shipping block, Card/COD order placement, Declined card)। জরুরি feature কিন্তু core order আটকাচ্ছে না (যেমন Coupon discount বা double-click edge) = **P1**। ছোটখাটো non-blocking বিষয় = **P2**।

---

## 4. INTERVIEW QUESTIONS (Cover Junior Qs by Mouth Only — Never Slide-ify)

1. **[Junior QA] What is the difference between a Test Scenario and a Test Case?**
   - **Model Answer:** A Test Scenario is a high-level one-line statement of *what* needs to be tested, derived directly from requirements or user stories. A Test Case is a detailed, step-by-step document explaining *how* to test a specific condition, including preconditions, exact test data, steps, and expected results. They have a one-to-many relationship—for example, one scenario like "Verify discount coupon on Checkout" can expand into separate test cases for valid coupon (`SAVE10`), expired coupon (`EXPIRED50`), and empty coupon box.
   - **What the interviewer is really checking:** Can you explain the difference clearly with a concrete example instead of memorizing a textbook line?

2. **[Junior QA] How do you identify Test Scenarios from a requirement document or User Story?**
   - **Model Answer:** First I read the User Story, Acceptance Criteria, and UI design carefully and break the feature into logical sub-areas (like Cart, Coupon, Shipping, and Payment for Checkout). Then I underline every user action and business rule, turn each rule into Positive, Negative, Edge, and End-to-End scenarios starting with "Verify...", and tag every scenario with its `Req ID` inside a Test Scenario Matrix so nothing is missed.
   - **What the interviewer is really checking:** Do you follow a repeatable, structured thinking process rather than random guessing?

3. **[Junior QA] Give me 4–5 Test Scenarios for an E-Commerce Checkout page.**
   - **Model Answer:** I'd cover both happy and failure paths: (1) Verify cart summary shows correct item, quantity, and auto-updated total; (2) Verify applying a valid coupon reduces the order total and an expired coupon shows an error; (3) Verify missing shipping address or phone blocks payment; (4) Verify placing an order via COD or valid Card shows order confirmation and clears the cart; and (5) Verify a declined card shows an error without creating an order (plus an edge scenario for double-clicking Place Order).
   - **What the interviewer is really checking:** Practical QA mindset—do you immediately think of negative and edge cases around money/orders, not just "click buy"?

4. **[Junior QA] Why do teams write Test Scenarios before jumping straight into Test Cases?**
   - **Model Answer:** Writing Test Scenarios first gives a fast, high-level map of full test coverage in minutes. Product Owners and QA Leads can quickly review 8–10 scenarios to spot missing flows before QA spends hours writing 40–50 detailed test cases—saving rework and keeping coverage aligned with requirements.
   - **What the interviewer is really checking:** Efficiency, teamwork, and understanding of how QA saves sprint time.

5. **[Mid/Senior QA] When requirements keep changing in a fast Agile sprint, how do you balance Test Scenarios vs detailed Test Cases?**
   - **Model Answer:** In rapidly shifting features, I keep a lightweight, always-updated Test Scenario Matrix mapped to `Req ID`s and prioritize writing detailed Test Cases only for high-risk `P0` flows (like payment and order creation) and stable regression areas, while covering lower-risk UI tweaks through scenario-guided exploratory charters until the behavior stabilizes.
   - **What the interviewer is really checking:** Risk-based testing judgment and avoiding documentation waste.

---

## 5. BOUNDARY

- **Previous video (M02 V01 — Requirements Analysis & User Stories):** ওখানে আমরা শিখেছি কীভাবে requirement পড়ে, vague কথা ধরে, User Story ও Given-When-Then AC clear করতে হয়—এই ভিডিওতে আমরা ধরে নিচ্ছি requirement already clear করা আছে, এখন সেখান থেকে Test Scenarios বের করব।
- **Next video (M02 V03 — Writing Test Cases: Standard Template, Priority & Traceability):** প্রতিটি Test Scenario ভেঙে কীভাবে full Test Case template (Preconditions, Steps, Test Data, Expected Result) ও complete RTM লিখতে হয়, সেটা পরের ভিডিওর কাজ—এই ভিডিওতে detailed Test Case template-এ ঢুকব না।

---

## 6. SELF-CHECK (Instructor Prep)

1. Test Scenario আর Test Case-এর মধ্যে সবচেয়ে সহজ ১-লাইনের তফাৎ কী?
2. একটা Test Scenario থেকে usually কয়টা Test Case তৈরি হয়?
3. Requirement থেকে Scenario বের করার ৪টা step কী কী?
4. Happy Path-এর বাইরে QA আর কোন ৩ ধরনের Scenario ভাবে?
5. Test Scenario Matrix-এর ৬টা মূল column কী কী?

### SELF-CHECK ANSWERS
1. Test Scenario বলে *What to test* (কী test করব, high-level); Test Case বলে *How to test* (কীভাবে step-by-step test করব)।
2. অনেকগুলো (**1-to-Many** relationship—একটা Scenario ভেঙে Positive, Negative, Edge মিলিয়ে একটার বেশি Test Case হয়)।
3. (1) Feature-কে Sub-Areas-এ ভাগ করা, (2) Actions ও business rules দাগ দেওয়া, (3) প্রতিটা rule থেকে Positive + Negative scenario লেখা, (4) `Req ID` tag করা।
4. **Negative**, **Edge / Boundary**, এবং **End-to-End (E2E)**।
5. `Scenario ID`, `Req ID`, `Sub-Area`, `Test Scenario`, `Type`, এবং `Priority`।

---

## 7. VERIFY LIST

| Fact / Concept | What Was Searched | Verification Result & Source |
|---|---|---|
| ISTQB CTFL v4.0 definitions of Test Condition, Test Scenario, and Test Case | `ISTQB CTFL v4.0 test condition test scenario test case definition` | **Verified:** ISTQB defines Test Condition (what to test from test basis) and Test Case (preconditions, inputs, actions, expected results, postconditions); industry uses Test Scenario as high-level *what to test* / user flow. Sources: `https://www.istqb.org`, `https://istqb-glossary.page`. |
| Test Scenario vs Test Case (What vs How, 1-to-Many, Matrix mapping) | `test scenario vs test case difference software testing QA matrix` | **Verified:** Standard QA distinction: Scenario = What to test (high-level, derived from requirements), Test Case = How to test (granular steps/data/expected, derived from scenarios, 1-to-Many). Sources: `https://www.tricentis.com`, `https://www.geeksforgeeks.org`. |
| Demo Checkout numbers (`৳1,200`, `SAVE10` 10% = `৳1,080`, `EXPIRED50`, `#ORD-1042`, `rahim@test.com`) | Teaching demo values (not external facts) | **Confirmed teaching values:** Internal arithmetic verified (`1200 - 10% = 1200 - 120 = 1080`). No external statistics or company claims used. |
