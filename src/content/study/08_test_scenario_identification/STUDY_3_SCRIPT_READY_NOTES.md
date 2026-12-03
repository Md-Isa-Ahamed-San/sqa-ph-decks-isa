# STUDY 3 — SCRIPT-READY NOTES: M02 V02 — Test Scenario Identification

> **ONLY source of truth for Stage 2 (`LOCKED_SCRIPT.md`).** Every fact below is verified and traced to `STUDY_1_DEEP_DIVE.md` and `STUDY_2_TEACHING_PACK.md`. Zero unverified stats or claims.

---

## 1. CHOSEN STORY & RUNNING EXAMPLE
- **Named character:** **Nadia** (Junior QA engineer).
- **Hook analogy:** বন্ধুদের নিয়ে **Nadia** Cox's Bazar trip-এ যাচ্ছে। বের হওয়ার আগেই সে প্রতি রাস্তার মোড়ে কোথায় বাঁয়ে ঘুরবে তা লিখতে বসেনি—আগে একটা ছোট্ট **Trip Checklist** বানিয়েছে: *Bus ticket, Hotel check-in, Sea beach, Return bus*। আগে ঠিক করছে **কী কী জায়গায় যাবে**; প্রতি রাস্তার exact GPS steps ঠিক করবে পরে। Software testing-এও ঠিক এটাই হয়।
- **Running example:** Course demo web app — **E-Commerce Checkout** (`US-201`).
  - Logged-in user: `rahim@test.com`
  - Cart item: Wireless Mouse (`৳1,200`, Qty `1`)
  - Valid coupon: `SAVE10` (10% discount → `৳120` off → Total `৳1,080`)
  - Invalid / expired coupon: `EXPIRED50` (error message, total stays `৳1,200`)
  - Shipping: Dhaka address + phone `01711-000000` (required fields)
  - Payment: Cash on Delivery (`COD`) or `Card` (valid vs declined card)
  - Success result: Order Confirmation `#ORD-1042` + Cart cleared
- **Story arc:** Nadia এখন Junior QA, আর তার হাতে এসেছে Checkout feature (`US-201`)। সোজা ৫০টা Test Case লিখতে বসলে বড় path বাদ পড়ে যাবে—তাই আগে সে Test Scenario আর Test Case-এর তফাৎ বুঝে, requirement থেকে চারটা lens দিয়ে Checkout-এর সব scenarios বের করে, ঠিক সাইজ ও নাম দিয়ে, শেষে একটা complete **Test Scenario Matrix** বানায়।

---

## 2. VERIFIED DEFINITIONS, RULES & KEY LINES

1. **What is a Test Scenario & Why Start Here (Idea 1):**
   - একটা feature-এ user কী কী কাজ করতে পারে, তার প্রতিটা high-level আইডিয়া এক লাইনে লিখে রাখাই হলো **Test Scenario**।
   - এটা উত্তর দেয় একটা প্রশ্নের: **What to test?** (কী test করব)—exact click steps বা data এখনো লিখি না।
   - ISTQB-তে Test Analysis-এ এই testable জিনিসগুলোকেই **Test Condition** বা high-level user flow বলে।
   - **Why first:** সোজা ৫০টা Test Case লিখতে গেলে বড় ছবি হারায় আর অনেক flow বাদ পড়ে। আগে ১০ মিনিটে Scenario list বানালে পুরো coverage-এর map হাতে আসে, আর PO বা QA Lead-এর সাথে দ্রুত review করা যায়।

2. **Test Scenario vs Test Case & 1-to-Many (Idea 2):**
   - **Test Scenario** = **What** to test (high-level, ১ লাইন, আসে Requirement/User Story থেকে, লিখতে কম সময় লাগে)।
   - **Test Case** = **How** to test (step-by-step actions, preconditions, exact test data, expected result — আসে Test Scenario থেকে)।
   - **1-to-Many Relationship:** একটা Test Scenario ভেঙে অনেকগুলো Test Case হয়।
   - **Checkout 1-to-Many Example:**
     - 1 Scenario: `TS-CHK-03: Verify discount coupon behavior on Checkout`
     - 3 Test Cases from it:
       1. `TC-01`: `SAVE10` দিলে `৳1,200` কমে `৳1,080` হয় (Positive)
       2. `TC-02`: `EXPIRED50` দিলে error দেখায়, total `৳1,200`-ই থাকে (Negative)
       3. `TC-03`: Coupon box ফাঁকা রেখে Apply click করলে validation message দেখায় (Negative)
   - **Mistake to clear:** Test Scenario আর Test Case এক জিনিস না, আর 1 Scenario মানে 1 Test Case না।

3. **Deriving Test Scenarios from Requirements — 4-Step Process (Idea 3):**
   - Requirement doc, User Story, আর AC দেখে ৪টা সহজ step-এ Scenario বের করে QA:
     1. **Split Sub-Areas:** বড় feature-কে ছোট অংশে ভাগ করো (Checkout → `Cart`, `Coupon`, `Shipping`, `Payment`)।
     2. **Mark Actions & Rules:** প্রতিটা requirement-এ user action আর business rule দাগ দাও (যেমন `10% discount`, `required fields`, `clears cart`)।
     3. **Write Scenarios:** প্রতিটা rule থেকে অন্তত ১টা Happy Path + ১টা Negative/Error scenario লেখো।
     4. **Tag `Req ID`:** প্রতিটা scenario-র পাশে তার source `Req ID` (`REQ-01`..`REQ-04`) লিখে রাখো, যাতে কোনো requirement বাদ না পড়ে।

4. **Thinking Beyond the Happy Path — 4 Scenario Lenses (Idea 4):**
   - শুধু সব ঠিক থাকলে কী হবে দেখলেই হয় না—QA ৪ দিক থেকে Scenario ভাবে:
     1. **Positive (Happy Path):** Valid input দিলে ঠিক কাজ করে (যেমন `SAVE10` দিলে `৳1,080`)।
     2. **Negative:** ভুল input, ফাঁকা required field, বা declined card দিলে crash না করে ঠিক error দেখায় (আরেকটা কথা: Negative-এ expected error দেখানো মানে **Pass**, Fail না)।
     3. **Edge:** অদ্ভুত বা limit-এর কাছাকাছি কাজ—যেমন Place Order বাটনে দ্রুত দুবার click (double-click) করলে যেন দুটো duplicate order না হয়।
     4. **End-to-End (E2E):** পুরো flow একসাথে জোড়া লাগিয়ে দেখা—`rahim@test.com` Cart → `SAVE10` → Dhaka address → COD → `#ORD-1042` + Cart empty (কারণ আলাদা ঠিক থাকলেও পুরো flow-এ discount reset হয়ে যেতে পারে)।

5. **Granularity & Naming Rules (Idea 5):**
   - **Too Broad (Bad):** `"Verify Checkout works"` — কিছুই বোঝা যায় না; Coupon বা Payment বাদ পড়ল কি না ধরা যাবে না।
   - **Too Tiny (Bad):** `"Verify typing SAVE10 shows capital letters"` — এটা Test Case-এর detail, Scenario না।
   - **Just Right (Good):** `"TS-CHK-03: Verify applying a valid coupon reduces order total"` — এক লাইনে পরিষ্কার একটা business rule।
   - **3 clean rules:** (a) এক লাইনে একটাই clear rule (৩টা জিনিস "and" দিয়ে জোড়া না), (b) `Verify ...` বা `Check ...` দিয়ে শুরু, (c) Consistent ID (`TS-CHK-01`, `TS-CHK-02`)।

6. **Organizing into a Test Scenario Matrix (Idea 6):**
   - সব scenario এক টেবিলে সাজানোই হলো **Test Scenario Matrix**।
   - **6 Essential Columns:** `Scenario ID` · `Req ID` · `Sub-Area` · `Test Scenario` · `Type` (`Positive / Negative / Edge / E2E`) · `Priority` (`P0 / P1 / P2`)।
   - **Why Matrix:** এক নজরে ৩টা জিনিস প্রমাণ করে—(1) সব `Req ID` cover হয়েছে কি না, (2) Negative আর Edge balance আছে কি না, (3) সময় কম থাকলে কোন `P0` critical flow আগে test করব।
   - **Priority tip:** সবাইকে `P0` দেবে না! টাকা, order তৈরি, আর core block = `P0`; discount/validation/edge = `P1`।

---

## 3. WALKTHROUGH DEMO (Slide-First — Shown Inside Slides)

**Checkout Requirement Brief (`US-201` — Course Demo App):**
- `REQ-01` (**Cart**): Cart summary shows item, qty, price & auto-updated total; empty cart blocks checkout.
- `REQ-02` (**Coupon**): Valid coupon (`SAVE10`) gives 10% off (`৳1,200` → `৳1,080`); expired/invalid (`EXPIRED50`) shows error & keeps total unchanged.
- `REQ-03` (**Shipping**): Address & phone (`01711-000000`) are required before payment.
- `REQ-04` (**Payment**): Valid COD or Card creates order (`#ORD-1042`) & clears cart; declined Card shows error with no order.

**8-Row E-Commerce Checkout Test Scenario Matrix (built step-by-step by Nadia):**
1. `TS-CHK-01` | `REQ-01` | Cart | Verify cart summary displays correct item, qty & auto-updated total | Positive | `P0`
2. `TS-CHK-02` | `REQ-01` | Cart | Verify empty cart blocks user from entering checkout | Negative | `P1`
3. `TS-CHK-03` | `REQ-02` | Coupon | Verify applying valid coupon reduces order total by 10% | Positive | `P1`
4. `TS-CHK-04` | `REQ-02` | Coupon | Verify invalid or expired coupon shows error & keeps total unchanged | Negative | `P1`
5. `TS-CHK-05` | `REQ-03` | Shipping | Verify missing required address or phone blocks payment | Negative | `P0`
6. `TS-CHK-06` | `REQ-04` | Payment | Verify valid COD or Card completes E2E order (`#ORD-1042`) & clears cart | E2E / Positive | `P0`
7. `TS-CHK-07` | `REQ-04` | Payment | Verify declined Card shows error & does not create an order | Negative | `P0`
8. `TS-CHK-08` | `REQ-04` | Payment | Verify double-clicking Place Order creates only one order (no duplicate) | Edge | `P1`

**Coverage Check Nadia Runs:** 4/4 `Req ID` covered · Positive + Negative + Edge + E2E balanced · Realistic `P0`/`P1` split!

---

## 4. JUNIOR INTERVIEW CALLOUTS (By Mouth Only — Do NOT Make a Separate Interview Slide)
- Weave naturally and slowly into spoken script on the relevant slides:
  1. **Test Scenario vs Test Case** (on the Scenario vs Test Case slide): "এই কথাটা একটু ভালো করে মনে রাখো, কারণ Junior QA interview-তে প্রায়ই জিজ্ঞেস করে—Test Scenario আর Test Case-এর তফাৎ কী? সহজ উত্তর: Scenario বলে *What to test* (এক লাইন), আর Test Case বলে *How to test* (steps আর data), আর সম্পর্কটা 1-to-Many।"
  2. **Checkout Scenarios in Interviews** (on the Walkthrough Matrix slide): "Interview-তে যদি বলে 'একটা Checkout page-এর ৪–৫টা Test Scenario বলো', তাহলে শুধু Happy Path বোলো না—Cart, Coupon, empty Address, declined Card, আর double-click—এই mix-টাই বলে দিও।"

---

## 5. BOUNDARY REMINDER
- **From M02 V01:** Requirements & AC are already clarified — don't re-teach Given-When-Then or asking requirement questions.
- **Left for M02 V03:** Detailed Test Case template (Preconditions, Test Steps, Test Data, Expected Result) and full RTM — do NOT tease M02 V03 in script or slides (AGENTS rule 12).
