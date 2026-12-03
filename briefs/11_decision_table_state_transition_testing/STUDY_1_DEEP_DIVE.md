# STUDY 1 — DEEP DIVE: Decision Table & State Transition Testing (M02 V05)

## COVERAGE TABLE

| Curriculum Bullet | Idea Number(s) |
|---|---|
| 1. When simple test cases are not enough: multiple conditions | Idea 1 |
| 2. Building decision tables: conditions, actions and rules | Idea 2, Idea 3 |
| 3. State transition basics: states, inputs, transitions and outputs | Idea 4, Idea 5 |
| 4. **Walkthrough:** Build a decision table for discount logic and a state diagram for order status | Idea 3, Idea 5, Walkthrough Demo |

---

## Overview

1. **TOPIC TYPE:** Concept + structured test-design technique. Taught by showing *why* single-field EP/BVA fails here, then building one Decision Table and one State Transition Diagram step by step on screen so students can copy the exact method.
2. **CORE IDEA:** যখন একটার বেশি condition মিলে decision ঠিক হয় তখন **Decision Table**, আর যখন আগের state-এর ওপর পরের behavior depend করে তখন **State Transition Testing** use করবেন।
3. **WHY A JUNIOR QA CARES:** Real project-এ bug শুধু একটা input field-এ থাকে না—Checkout-এ coupon + membership + cart total একসাথে মিললে wrong discount হয়ে যায়, অথবা `Shipped` order-ও `Cancel` button টিপলে cancel হয়ে টাকা refund হয়ে যায়! এই দুটো technique না জানলে আপনি সবচেয়ে costly business-logic bug-গুলো miss করবেন।
4. **ROADMAP:**
   - **Idea 1:** Why EP & BVA Are Not Enough (Multiple Conditions & History) — *Bullet 1*
   - **Idea 2:** Decision Table Anatomy (Conditions, Actions, Rules & `2^N`) — *Bullet 2*
   - **Idea 3:** Building & Collapsing a Decision Table (Don't-Care `-`) — *Bullet 2 & Walkthrough*
   - **Idea 4:** State Transition Basics (States, Events/Inputs, Transitions, Outputs) — *Bullet 3*
   - **Idea 5:** State Transition Diagram vs State Table (Valid & Invalid Transitions) — *Bullet 3 & Walkthrough*
   - **Idea 6:** Choosing the Right Black-Box Technique (EP/BVA vs Decision Table vs State Transition) — *Wrap-up bridge*

---

## Idea 1: Why Single-Field Test Cases Are Not Enough (Multiple Conditions & State History)

- **a. What it is:**
  আগের video-তে আমরা দেখেছি একটা field (যেমন Age `18–60` বা Password `8–20` chars) কীভাবে EP আর BVA দিয়ে test করতে হয়। কিন্তু real app-এ অনেক সময় একটা single field দেখে output বোঝা যায় না। কখনো ৩–৪টা condition একসাথে মিলে ঠিক করে কী হবে, আবার কখনো app-এর **আগের অবস্থা (state)** ঠিক করে এখন button-টা কাজ করবে কি না।
  *Formal English definition (ISTQB CTFL v4.0):* **Black-box test techniques** beyond single-input partitioning are needed when software behavior depends on **combinations of multiple business conditions** (Decision Table Testing) or on **the system's current state and past event history** (State Transition Testing).

- **b. Why it exists:**
  EP আর BVA দিয়ে আপনি একটা একটা করে field check করলে combinations miss করবেন। যেমন: `Coupon = SAVE10` valid, `Cart = 1500 BDT` valid, `Member = Yes` valid—কিন্তু তিনটা একসাথে দিলে developer `if/else` order ভুল করলে `25%` discount চলে যেতে পারে! আবার Login-এ `5th failed attempt`-এ account `Locked` হলে, `6th` বার ঠিক password দিলেও ঢুকতে দেওয়া উচিত না—এখানে শুধু password check করলে চলবে না, আগের history-ও দেখতে হবে।

- **c. How it works:**
  যখনই requirement পড়বেন, দুটো প্রশ্ন করবেন:
  1. **"এখানে কি ২টা বা তার বেশি condition একসাথে মিলে একটা result ঠিক করছে?"** → উত্তর Yes হলে **Decision Table Testing**।
  2. **"একই action বা input কি আগের অবস্থার ওপর depend করে আলাদা result দেয়?"** → উত্তর Yes হলে **State Transition Testing**।

- **d. Worked example (Running Example — Demo App Checkout & Login):**
  `rahim@test.com` Demo App-এ Checkout করছে।
  - *Multi-condition:* `rahim` কি Member? Cart কি `>= 1000 BDT`? Valid Coupon আছে? — এই ৩টা মিলে discount (`0%`, `10%`, `15%`, `20%`) ঠিক হয়।
  - *State history:* `rahim` যদি `Order` place করে, `Pending` অবস্থায় `Cancel` click করলে order cancel হবে; কিন্তু `Shipped` অবস্থায় একই `Cancel` click করলে cancel **হবে না**। একই button, কিন্তু আগের state অনুযায়ী behavior আলাদা!

- **e. In real teams:**
  QA Engineer-রা **Requirement Analysis / Test Design** phase-এ (Sprint-এর শুরুতে, code শেষ হওয়ার আগেই) Business Analyst (BA) বা PM-এর User Story থেকে এই logic বের করে। অনেক সময় BA নিজেও সব combination লেখেন না—QA-রা Decision Table বানিয়ে BA-কে জিজ্ঞেস করে gap ধরে ফেলে।

- **f. Edge cases & gotchas:**
  1. **Trying to use Decision Table for simple range inputs:** `Age 18–60` এর জন্য Decision Table বানাতে গেলে অযথা জটিল হবে—ওখানে EP/BVA-ই সেরা।
  2. **Ignoring "what happened before":** শুধু fresh login বা fresh order test করে ছেড়ে দিলে `Locked` বা `Shipped` state-এর bug ধরা পড়ে না।

- **g. Dev bridge:**
  Developer হিসেবে আপনি code-এ nested `if (isMember && cart >= 1000) { ... } else if (hasCoupon) { ... }` লেখেন—Decision Table হলো সেই `if/else` branch-গুলোর external QA map। আর State Transition হলো আপনার app-এর `status` enum / state machine (`PENDING`, `CONFIRMED`, `SHIPPED`)!

- **h. Connects to:**
  এখন আমরা বুঝলাম *কখন* EP/BVA যথেষ্ট না। পরের Idea-তে দেখব এই multiple conditions সাজানোর শুরুর tool—**Decision Table**-এর structure।

- **i. Quick check:**
  একই "Apply" বা "Cancel" button দুটো আলাদা সময়ে দুই রকম আচরণ করলে কোন technique লাগবে?
  **Answer:** State Transition Testing, কারণ behavior-টা আগের state-এর ওপর depend করছে।

---

## Idea 2: Decision Table Anatomy (Conditions, Actions, Rules & `2^N`)

- **a. What it is:**
  **Decision Table** হলো এমন একটা ছক (table), যেখানে ওপরে থাকে সব input **Conditions**, নিচে থাকে system-এর **Actions**, আর প্রতিটা column হলো একেকটা **Rule** (একটা unique combination = একটা Test Case)।
  *Formal English definition (ISTQB CTFL v4.0):* **Decision Table Testing (DTT)** is a black-box test technique in which the test conditions are the combinations of conditions and the resulting actions shown in a decision table.

- **b. Why it exists:**
  Requirement doc-এ `if/else` কথাগুলো paragraph আকারে লেখা থাকলে, কোন combination-এ কী হবে তা চোখে ধরা পড়ে না। অনেক সময় ৪টা rule লেখার পর দেখা যায় ২টা combination নিয়ে কেউ ভাবেইনি! Decision Table সব combination চোখের সামনে নিয়ে আসে, ফলে কোনো rule বাদ পড়ে না।

- **c. How it works (step by step):**
  1. **List Conditions (C1, C2, ...):** যেসব factor-এর ওপর decision depend করে সেগুলো row আকারে লিখুন (যেমন `Yes/No` বা `True/False` — একে **Limited-Entry Decision Table** বলে)।
  2. **Count Total Rules (`2^N`):** যদি `N`টা Yes/No condition থাকে, তাহলে মোট possible combination হবে `2^N` (যেমন ২টা condition = `2^2 = 4` rules; ৩টা condition = `2^3 = 8` rules)।
  3. **Fill T/F (or Y/N) Pattern:** এক নম্বর row-তে অর্ধেক `Y`, অর্ধেক `N`; পরের row-তে তার অর্ধেক (`Y, Y, N, N`); শেষ row-তে একটার পর একটা (`Y, N, Y, N...`)—এতে কোনো combination miss হবে না।
  4. **Map Actions (A1, A2, ...):** নিচের rows-এ প্রতিটা Rule-এর জন্য কী Action হবে (`X` বা `✓`, না হলে `-` বা ফাঁকা) তা বসিয়ে দিন।

- **d. Worked example (Running Example — Checkout Discount Logic):**
  `rahim@test.com` Checkout-এ ৩টা Yes/No condition আছে (`N = 3`, তাই `2^3 = 8` rules):
  - **C1:** Is Member? (`Y / N`)
  - **C2:** Cart `>= 1000` BDT? (`Y / N`)
  - **C3:** Valid Coupon? (`Y / N`)
  - **Actions:** `20% Discount`, `15% Discount`, `10% Discount`, `0% Discount`, `Show Invalid Coupon Error` (যদি invalid coupon দেওয়া হয়—তবে এখানে C3 = `Valid Coupon? Y/N`, অর্থাৎ valid coupon আছে কি না)।
  এই ৮টা column বসালে প্রতিটা column-ই ১টা clear Test Case হয়ে যায়!

- **e. In real teams:**
  QA Engineer-রা Google Sheets বা Excel-এ এই table বানায় (প্রতিটা Rule column-এর নিচে `TC-DT-01` ... `TC-DT-08` লিখে রাখে)। Complex pricing, loan approval, বা insurance eligibility-তে BA + Dev + QA মিলে এই table review করে।

- **f. Edge cases & gotchas:**
  1. **Too many conditions (`N > 5`):** `2^6 = 64` বা `2^7 = 128` column হাতে বানানো অসম্ভব। তখন condition-গুলো group করতে হয় বা collapse করতে হয়।
  2. **Contradictory or missing actions:** Requirement-এ যদি বলা না থাকে `Member + Coupon` একসাথে দিলে কী হবে, table বানানোর সময়ই সেই ফাঁক ধরা পড়বে—তখন BA-কে জিজ্ঞেস করে নিতে হবে।

- **g. Dev bridge:**
  এটা ঠিক hardware/digital logic-এর **Truth Table**-এর মতো (`2^N` rows/columns)! Difference শুধু এইটুকু—Truth Table-এ থাকে `0/1` output, আর Decision Table-এ থাকে business **Actions**।

- **h. Connects to:**
  ৮টা column বানানো তো শিখলাম, কিন্তু সব সময় কি ৮টা আলাদা Test Case চালানো দরকার? না! অনেক সময় কিছু condition কোনো rule-এ matter-ই করে না। পরের Idea-তে দেখব কীভাবে table-টাকে ছোট (collapse) করতে হয়।

- **i. Quick check:**
  একটা feature-এ ৪টা Yes/No condition থাকলে, collapse করার আগে মোট কয়টা Rule column হবে?
  **Answer:** `2^4 = 16`টি Rule column।

---

## Idea 3: Building & Collapsing a Decision Table (Don't-Care `-`)

- **a. What it is:**
  সব `2^N` column-ই আলাদা Test Case হিসেবে চালানোর দরকার পড়ে না। যদি দুটো বা তার বেশি column-এ বাকি condition আর action একদম এক থাকে, শুধু একটা condition `Y` হোক বা `N` হোক result বদলায় না—তাহলে সেই condition-এ **`-` (Don't-Care)** বসিয়ে column-গুলোকে **merge (collapse)** করে ফেলা যায়।
  *Formal English definition:* **Collapsing a Decision Table** means combining rules where a condition has no effect on the outcome, marking that condition as `-` (don't care / immaterial) to remove redundant test cases while keeping 100% rule coverage.

- **b. Why it exists:**
  ধরুন rule হলো: "Cart `< 1000` BDT আর Coupon নেই, তাহলে Member হোক বা না হোক, `0%` discount।" এখানে `Is Member?` `Y` এবং `N` দুটোর জন্য আলাদা Test Case চালালে শুধু সময় নষ্ট হবে। Collapse করলে কম Test Case-এ পুরো logic cover হয়।

- **c. How it works (step by step):**
  1. পুরো `2^N` table-এ আগে প্রতিটা column-এর Action ঠিক করে নিন।
  2. এমন দুটো column খুঁজুন যাদের **Actions একদম same**, আর সব condition same—শুধু ১টা condition-এ একটাতে `Y` আর অন্যটাতে `N`।
  3. ওই দুটো column-কে ১টা column বানান, আর যে condition-টা `Y/N` আলাদা ছিল সেখানে **`-` (Don't-Care)** বসান।
  4. **Rule Check:** প্রতিটা collapsed column যেন clear থাকে; কোনো impossible combination (যেমন `Age < 18` এবং `Senior Citizen = Yes` একসাথে হতে পারে না) থাকলে `Impossible / N/A` mark করে বাদ দিন।

- **d. Worked example (Running Example — Demo App Discount Logic):**
  ধরুন আমাদের Checkout Discount policy:
  - Member + Cart `>= 1000` + Coupon (`Y, Y, Y`) → **`20%` Discount**
  - Member + Cart `>= 1000` + No Coupon (`Y, Y, N`) → **`15%` Discount**
  - Non-Member + Cart `>= 1000` + Coupon (`N, Y, Y`) → **`10%` Discount**
  - Member + Cart `< 1000` + Coupon (`Y, N, Y`) → **`10%` Discount**
  - Non-Member + Cart `< 1000` + Coupon (`N, N, Y`) → **`10%` Discount** *(খেয়াল করুন: ওপরের দুটোতে `Cart < 1000` ও `Coupon = Y` থাকলে Member `Y` বা `N` যাই হোক, `10%`! তাই `Is Member?` = `-`, দুটো মিলে ১টা Rule!)*
  - Cart `< 1000` + No Coupon + (Member `Y` বা `N`) → **`0%` Discount** *(দুটো মিলে ১টা Rule: `-, N, N`)*
  - Non-Member + Cart `>= 1000` + No Coupon (`N, Y, N`) → **`0%` Discount** (বা `5%` যদি policy থাকে; আমরা `0%` ধরব স্পষ্ট রাখার জন্য)।
  ফলে `8`টি column কমে **6টি (বা 5টি) clean Rule** হয়ে গেল!

- **e. In real teams:**
  QA Lead বা Senior QA যখন test suite review করে, তখন duplicate test case কমানোর জন্য collapsed decision table দেখে। তবে high-risk banking/payment rule-এ কখনো কখনো team পুরো `2^N` (uncollapsed) table-ই execute করে যাতে কোনো hidden bug না থাকে।

- **f. Edge cases & gotchas:**
  1. **Over-collapsing:** দুটো column-এর Action যদি একটু আলাদা হয় (যেমন একটাতে `10% Discount`, আরেকটাতে `10% Discount + Free Shipping`), তাহলে merge করা যাবে না!
  2. **Impossible combinations:** দুটো condition mutually exclusive হলে (যেমন `Guest User = Yes` এবং `Loyalty Tier = Gold`), সেটা কখনো একসাথে true হবে না—সেই column-টা বাদ দিতে হয়।

- **g. Dev bridge:**
  Code-এ আপনি যেমন `if (cart < 1000 && !hasCoupon) return 0;` লেখেন (এখানে `isMember` check-ই করেননি—মানে `isMember` হলো Don't-Care `-`), Decision Table-এ `-` বসানো ঠিক সেটাই।

- **h. Connects to:**
  Decision Table আমাদের শেখালো একই মুহূর্তে অনেকগুলো condition কীভাবে সামলাতে হয়। কিন্তু যদি কোনো feature-এ condition নয়, বরং **সময়ের সাথে সাথে অবস্থা (state)** বদলায়—যেমন একটা Order `Pending` থেকে `Shipped` হয়ে `Delivered` হয়—তখন কী করব? এখানেই আসে **State Transition Testing** (Idea 4)।

- **i. Quick check:**
  Decision Table-এ `-` (dash) চিহ্ন কী বোঝায়?
  **Answer:** **Don't-Care (Immaterial)** — অর্থাৎ ওই condition-টা `Yes` হোক বা `No`, এই rule-এর action-এ কোনো change আসবে না।

---

## Idea 4: State Transition Basics (States, Inputs/Events, Transitions & Outputs)

- **a. What it is:**
  **State Transition Testing** হলো এমন একটা technique যেখানে আমরা দেখি একটি system এক অবস্থা (**State**) থেকে আরেক অবস্থায় কীভাবে যায়, আর ভুল অবস্থায় ভুল কাজ করতে দিলে system সেটা ঠিকমতো আটকাতে পারে কি না।
  *Formal English definition (ISTQB CTFL v4.0):* **State Transition Testing** is a black-box test technique in which test conditions are state transitions or sequences of them.

- **b. Why it exists:**
  একই button বা API endpoint সব সময় একভাবে কাজ করে না। যেমন:
  - Order যখন `Pending` → `Cancel` করলে cancel হতে হবে।
  - Order যখন `Delivered` → `Cancel` button কাজ করা উচিত না (বা disabled থাকবে)।
  - Login-এ ১ম–৪র্থ ভুল password → `Try again` দেখায়; কিন্তু ৫ম ভুল password (`5 failed attempts`) → account `Locked` হয়ে যায়!
  এই sequence আর state-ভিত্তিক rule-গুলো শুধু State Transition দিয়েই ঠিকমতো test করা যায়।

- **c. How it works (4 building blocks):**
  প্রতিটা State Transition-এ ৪টা মূল জিনিস থাকে:
  1. **State:** System-টা এখন কোন অবস্থায় আছে (যেমন: `Pending`, `Confirmed`, `Shipped`, `Delivered`, `Cancelled`; বা Login-এ `Active`, `Locked`)।
  2. **Input / Event (Trigger):** User বা system কী করল যার কারণে অবস্থা বদলাতে পারে (যেমন: `Payment Success`, `Pack & Ship`, `Click Cancel`, `5th Wrong Password`)।
  3. **Transition:** এক State থেকে আরেক State-এ যাওয়ার তীর বা path (`Pending → Confirmed`)।
  4. **Output / Action:** ওই transition-এর সময় user কী দেখতে পায় (যেমন: `"Order Confirmed" email`, `"Cannot cancel shipped order"` error)।

- **d. Worked example (Running Example — Demo App Order Status & Login):**
  `rahim@test.com` Demo App-এ একটি item checkout করল:
  - **Initial State:** `Pending` (payment হয়নি বা verify হচ্ছে)
  - Input `Payment Success` → **Transition** to `Confirmed` → **Output:** `"Order Confirmed"` badge।
  - Input `Dispatch` → **Transition** to `Shipped` → **Output:** Tracking ID shown।
  - Input `Confirm Delivery` → **Transition** to `Delivered` → **Output:** `"Delivered"` badge + Review button active।
  - আর যদি `Pending` বা `Confirmed` অবস্থায় Input `Click Cancel` হয় → **Transition** to `Cancelled` → **Output:** Refund initiated।

- **e. In real teams:**
  E-commerce (Order lifecycle), Fintech (Transaction `Initiated → Processing → Success / Failed`), আর Auth (`Active → Locked → Reset`) module-এ QA-রা Sprint design-এর সময় এই state flow আঁকে।

- **f. Edge cases & gotchas:**
  1. **Self-transition (Loop back to same state):** যেমন Login-এ ভুল password ১ম থেকে ৪র্থ বার দিলে `Logged Out` থেকে `Logged Out`-এই থাকে (শুধু counter বাড়ে `1, 2, 3, 4`), ৫ম বারে যায় `Locked`-এ!
  2. **Terminal (End) states:** `Delivered` বা `Cancelled` হলো final state—এখান থেকে আর কোনো normal transition সামনে যাওয়া উচিত না।

- **g. Dev bridge:**
  Developer হিসেবে আপনি database-এ `order.status` column বা React-এ `useReducer` / finite state machine (FSM) লেখেন। State Transition Testing হলো সেই FSM-এর প্রতিটি arrow আর blocked arrow check করার QA উপায়।

- **h. Connects to:**
  আমরা ৪টা building block শিখলাম। এবার দেখব কীভাবে **State Transition Diagram** আঁকতে হয়, আর কীভাবে **State Table** বানিয়ে **Invalid Transitions** (যেটা diagram-এ আঁকা থাকে না, কিন্তু সবচেয়ে বড় bug ওখানেই লুকায়!) খুঁজে বের করতে হয়।

- **i. Quick check:**
  State Transition-এর ৪টা মূল অংশ কী কী?
  **Answer:** **State**, **Input (Event)**, **Transition**, এবং **Output (Action)**।

---

## Idea 5: State Transition Diagram vs State Table (Valid & Invalid Transitions)

- **a. What it is:**
  **State Transition Diagram** হলো গোল গোল node (State) আর তীর (Valid Transition) দিয়ে আঁকা ছবি—দেখতে খুব সহজ। আর **State Table** হলো একটা matrix, যেখানে row = প্রতিটি State, আর column = প্রতিটি Input/Event।
  *Formal English definition:* A **State Transition Diagram** visually shows valid transitions between states, while a **State Table** lists all states against all possible inputs to explicitly expose **invalid (disallowed) transitions** as well.

- **b. Why it exists:**
  Diagram-এ শুধু যেগুলো *হওয়া উচিত* (Valid Transitions) সেগুলো আঁকা থাকে। কিন্তু real project-এ সবচেয়ে মারাত্মক bug হয় **Invalid Transition**-এ! যেমন: diagram-এ `Shipped` থেকে `Cancelled`-এ কোনো তীর নেই—তাই beginner QA সেটা test-ই করে না। অথচ developer backend-এ check না বসালে, `Shipped` order-ও cancel হয়ে যায় (টাকাও ফেরত, product-ও পথে)! **State Table** বানানোর সাথে সাথে প্রতিটা ফাঁকা ঘর চোখে পড়ে যায়—আর ওগুলোই আপনার Invalid Transition Test Cases!

- **c. How it works (step by step):**
  1. **Draw the State Diagram:** সব State (circle/box) লিখুন, `Start` চিহ্ন দিন, আর Valid Input-গুলো দিয়ে এক State থেকে আরেক State-এ arrow আঁকুন (`Input / Output` label সহ)।
  2. **Build the State Table:** Row-তে সব State (`Pending`, `Confirmed`, `Shipped`, `Delivered`, `Cancelled`) বসান; Column-এ সব Possible Input (`Pay`, `Ship`, `Deliver`, `Cancel`) বসান।
  3. **Fill Valid Cells:** যেখানে transition allowed, সেখানে পরের State-এর নাম লিখুন (যেমন `Pending` + `Pay` → `Confirmed`)।
  4. **Spot Empty/Invalid Cells (`-` or `Error`):** যেসব ঘরে কোনো valid transition নেই (যেমন `Shipped` + `Cancel`), সেখানে `Invalid / Blocked` লিখুন—এবং প্রতিটার জন্য Negative Test Case লিখুন!

- **d. Worked example (Running Example — Demo App Order Status):**
  - **Valid Transitions (Diagram-এর তীর):**
    - `Pending` + `Pay` → `Confirmed`
    - `Pending` + `Cancel` → `Cancelled`
    - `Confirmed` + `Ship` → `Shipped`
    - `Confirmed` + `Cancel` → `Cancelled`
    - `Shipped` + `Deliver` → `Delivered`
  - **Invalid Transitions (State Table থেকে ধরা):**
    - `Pending` + `Deliver` → **Blocked!** (Pay বা Ship না হয়েই Deliver?)
    - `Shipped` + `Cancel` → **Blocked!** (`"Shipped order cannot be cancelled"`)
    - `Cancelled` + `Pay` → **Blocked!** (Cancel হওয়া order-এ আবার payment নেওয়া যাবে না)
    - `Delivered` + `Cancel` → **Blocked!**

- **e. In real teams:**
  Senior QA-রা শুধু happy path (Valid transitions) চালিয়ে থামে না; তারা API বা UI-তে State Table-এর invalid cell-গুলোও hit করে দেখে (যেমন Postman বা browser back-button দিয়ে `Cancelled` order-এ আবার `Pay` করার চেষ্টা)।

- **f. Edge cases & gotchas:**
  1. **UI hides button, but API allows it:** UI-তে `Shipped` order-এর `Cancel` button hidden থাকতে পারে, কিন্তু direct request পাঠালে backend cancel করে দেয়—তাই Invalid Transition অবশ্যই check করতে হয়।
  2. **0-switch vs 1-switch coverage (Interview note):** 0-switch মানে প্রতিটি single valid transition একবার করে test করা; 1-switch মানে পরপর দুটো transition-এর pair test করা। Junior level-এ **All States + All Valid Transitions + Key Invalid Transitions** cover করাই মূল goal।

- **g. Dev bridge:**
  State Table হলো একটা 2D lookup table (`transitions[currentState][event]`)—যেসব cell `null` বা `throw InvalidTransitionError`, ঠিক সেগুলোই QA-কে negative test হিসেবে check করতে হয়।

- **h. Connects to:**
  এখন আমরা Module 02-এর সবগুলো Black-Box Test Design Technique (EP, BVA, Decision Table, State Transition) শিখে ফেললাম। শেষ Idea-তে দেখব real project-এ কোন পরিস্থিতিতে কোনটা বেছে নেবেন।

- **i. Quick check:**
  State Diagram থাকা সত্ত্বেও আলাদা করে State Table বানানোর সবচেয়ে বড় লাভ কী?
  **Answer:** State Table-এ সব State × Input ঘর থাকে, তাই **Invalid Transitions** (যেমন `Shipped` অবস্থায় `Cancel`) চোখে পড়ে যায়, যেগুলো diagram-এ আঁকা থাকে না।

---

## Idea 6: Choosing the Right Black-Box Technique

- **a. What it is:**
  একজন smart QA সব জায়গায় এক technique ব্যবহার করে না। Feature-এর ধরন দেখে ঠিক করে: EP/BVA নাকি Decision Table নাকি State Transition।
  *Formal English definition:* Selecting the right **black-box test technique** depends on the test basis: input ranges/classes (EP/BVA), multi-condition business rules (Decision Table), or state-dependent sequential behavior (State Transition).

- **b. Why it exists:**
  Beginner-রা প্রায়ই EP/BVA আর Decision Table-এ গুলিয়ে ফেলে, বা State-এর জায়গায় Decision Table বানাতে গিয়ে আটকে যায়। এক নজরে difference clear থাকলে test design অনেক fast হয়।

- **c. How it works (Quick Decision Rule):**
  - **Single field (range / list)** → **EP + BVA** (যেমন `Age 18–60`, `Password 8–20`)
  - **Multiple conditions together → action** → **Decision Table** (যেমন `Member + Cart >= 1000 + Coupon` → `Discount %`)
  - **Step-by-step status / depends on history** → **State Transition** (যেমন `Order: Pending → Confirmed → Shipped → Delivered`, অথবা `Login: Active → Locked`)

- **d. Worked example (Running Example — Demo App Full Picture):**
  `rahim@test.com` একই Demo App-এ ৩টা কাজ করছে:
  1. Registration-এ Password `8–20` chars → **EP + BVA** (M02 V04)
  2. Checkout-এ Discount calculation (`Member + Cart + Coupon`) → **Decision Table** (M02 V05)
  3. Checkout-এর পর Order tracking (`Pending → Confirmed → Shipped → Delivered / Cancelled`) → **State Transition** (M02 V05)

- **e. In real teams:**
  একটা single feature-এ একটার বেশি technique একসাথেও লাগে! যেমন Checkout page-এ Amount field-এ BVA, Discount-এ Decision Table, আর Order Status-এ State Transition।

- **f. Edge cases & gotchas:**
  1. **Don't force a technique:** যদি কোনো simple static page হয় (যেমন About Us), সেখানে কোনো complex table দরকার নেই—একটা simple test case-ই যথেষ্ট।

- **g. Dev bridge:**
  যেমন আপনি code-এ সব সমস্যায় একটাই data structure না ব্যবহার করে কোথাও `Array`, কোথাও `Map`, কোথাও `State Machine` ব্যবহার করেন—QA-তেও ঠিক তাই।

- **h. Connects to:**
  এই framework মাথায় নিয়ে এবার আমরা পুরো curriculum-এর Walkthrough Demo-তে যাব—যেখানে Discount Logic-এর Decision Table আর Order Status-এর State Diagram একসাথে বানাব।

- **i. Quick check:**
  একটা Checkout page-এ Discount % বের করতে কোন technique, আর Order-এর status track করতে কোন technique?
  **Answer:** Discount % → **Decision Table Testing**; Order Status → **State Transition Testing**।

---

## MENTAL MODEL DIAGRAM

```text
               [ Requirement / User Story ]
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
  Single Input        Multiple Conditions   Depends on History
  (Range / List)      (Combined Rules)      (Status / Sequence)
        │                   │                   │
        ▼                   ▼                   ▼
    EP & BVA          Decision Table      State Transition
   (M02 V04)       (Conditions + Rules)  (States + Valid/Invalid)
                            │                   │
                            ▼                   ▼
                   Discount Logic        Order Status Flow
```

---

## WALKTHROUGH DEMO (Curriculum Walkthrough — Slide-First)

### Part A: Decision Table for Discount Logic (Demo App Checkout)
- **Conditions (3 Yes/No → `2^3 = 8` raw combinations):**
  - `C1`: Is Member? (`Y / N`)
  - `C2`: Cart `>= 1000` BDT? (`Y / N`)
  - `C3`: Valid Coupon? (`Y / N`)
- **Collapsed Rules (6 clean rules → 6 Test Cases):**
  - **R1 (`Y, Y, Y`)**: `20%` Discount
  - **R2 (`Y, Y, N`)**: `15%` Discount
  - **R3 (`-, N, Y`)**: `10%` Discount *(Member `Y` ও `N` দুটোই `10%` দেয়, তাই `C1 = -` Don't-Care!)*
  - **R4 (`N, Y, Y`)**: `10%` Discount
  - **R5 (`N, Y, N`)**: `0%` Discount
  - **R6 (`-, N, N`)**: `0%` Discount *(Cart `< 1000` ও No Coupon হলে Member `Y` বা `N` যাই হোক `0%`, তাই `C1 = -`!)*

### Part B: State Diagram & State Table for Order Status (Demo App Checkout)
- **States (5):** `Pending` (Initial), `Confirmed`, `Shipped`, `Delivered` (Terminal), `Cancelled` (Terminal).
- **Valid Transitions (5):**
  1. `Pending` —(`Payment Success`)→ `Confirmed`
  2. `Pending` —(`Click Cancel`)→ `Cancelled`
  3. `Confirmed` —(`Dispatch / Ship`)→ `Shipped`
  4. `Confirmed` —(`Click Cancel`)→ `Cancelled`
  5. `Shipped` —(`Confirm Delivery`)→ `Delivered`
- **Key Invalid Transitions (from State Table — must be blocked):**
  - `Shipped` + `Click Cancel` → **Error: Cannot cancel shipped order**
  - `Delivered` + `Click Cancel` → **Blocked**
  - `Cancelled` + `Payment Success` → **Blocked**
  - `Pending` + `Confirm Delivery` → **Blocked**

---

## GLOSSARY
- **Decision Table Testing (DTT):** একের বেশি condition-এর combination আর তার action ছক করে test করার black-box technique।
- **Condition:** যে input বা rule-এর ওপর decision depend করে (যেমন `Is Member?`)।
- **Action:** ওই condition-গুলো মিললে system যে কাজ বা output দেয় (যেমন `Apply 20% Discount`)।
- **Rule:** Decision Table-এর একটা vertical column, যা ১টা Test Case তৈরি করে।
- **Don't-Care (`-`):** এমন condition যেটা `Yes` বা `No` যাই হোক, ওই rule-এর action বদলায় না।
- **State Transition Testing:** System-এর বর্তমান অবস্থা (state) আর আগের history অনুযায়ী valid ও invalid transition check করার technique।
- **State:** কোনো একটা মুহূর্তে system বা object কোন পর্যায়ে আছে (যেমন `Pending`, `Shipped`, `Locked`)।
- **Transition:** একটা event বা input-এর কারণে এক state থেকে আরেক state-এ যাওয়া।
- **Invalid Transition:** এমন একটা state + input combination যেটা হওয়া উচিত না (যেমন `Shipped` order cancel করা)।
- **State Table:** সব State আর সব Input-এর full grid, যেখান থেকে invalid transition সহজে ধরা যায়।

---

## MEMORY HOOKS (One line per idea to recall on camera)
1. **Why not just EP/BVA?** — "Single field-এ EP/BVA; কিন্তু একসাথে অনেক condition হলে Decision Table, আর history থাকলে State Transition।"
2. **Decision Table Anatomy:** — "`N`টা Yes/No condition মানে `2^N`টা Rule column—প্রতিটা column-ই ১টা Test Case।"
3. **Collapsing (`-`):** — "যেই condition-এ result বদলায় না, সেখানে `-` (Don't-Care) বসিয়ে duplicate column কমান।"
4. **State Transition 4 Parts:** — "State + Input → Transition + Output; একই button আগের state দেখে আলাদা কাজ করে।"
5. **Diagram vs State Table:** — "Diagram দেখায় Valid path, আর State Table-এর ফাঁকা ঘর ধরে দেয় সবচেয়ে দামি Invalid Transition bug!"
6. **Technique Picker:** — "Range = EP/BVA · Multi-condition = Decision Table · Status flow = State Transition।"
