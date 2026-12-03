# STUDY 3 — SCRIPT-READY NOTES: M01 V04 — STLC, Test Deliverables & Basic Test Planning

> **ONLY source of truth for Stage 2 (`LOCKED_SCRIPT.md` / `script.ts`).**
> Every definition, rule, example value, and walkthrough step below mirrors `script.ts` 100%. Zero invented statistics, zero unverified claims, zero next-video teasers.

---

## 1. Chosen Hook, Analogy & Running Example
- **Hook (Slide 01):** আপনাকে একটা **Login feature** test করতে দেওয়া হলো। শুধু app খুলে এদিক-ওদিক click করলে: (1) requirement clear না থাকলেও test শুরু হয়ে যাবে, (2) পরে কেউ বলবে *"এই scenario তো cover হয়নি"*, (3) testing কখন শেষ সেটা ঠিক করে বলতে পারবেন না। Solution: **STLC**।
- **Chosen Analogy (Slide 03 — single analogy only):** **CI/CD pipeline**। Pipeline-এ থাকে `stage`, `gate`, আর `output`। আর STLC-তে থাকে `phase`, `Entry আর Exit gate`, আর `Deliverable`।
- **Running Example (One Login Feature Across All 23 Slides):**
  - **Requirement:** User email আর password দিয়ে login করবে, আর **`5 failed attempts`**-এর পর account lock হবে।
  - **Clarification Questions (Phase 1):**
    1. 5th attempt-এ lock হবে, নাকি 6th-এ?
    2. Lock হলে কতক্ষণ locked থাকবে?
    3. Successful login হলে counter reset হবে কি না?
    *(BA, PO বা Dev-কে জিজ্ঞেস → testable requirement list; না জেনে test লিখলে Expected Result আন্দাজে বসাতে হতো।)*
  - **Scope (Phase 2):**
    - **In-Scope:** Valid login, invalid login, `5-attempt` lock।
    - **Out-of-Scope:** Password reset *(এই sprint-এ নেই)*।
  - **Approach & Environment:** Staging server, **Chrome** আর **Firefox**-এ **manual functional testing**।
  - **Test Data:**
    - Valid user: **`rahim@test.com`** / **`Pass@123`** → Dashboard খোলে।
    - Lock test-এর জন্য **আলাদা একটা account** *(কারণ lock test শেষে account locked হয়ে যায়; একই account-এ করলে বাকি test চালানো যাবে না)*।
  - **Test Case IDs & Execution Results (Example IDs & Statuses):**
    - `TC_LOGIN_01`: `rahim@test.com` + `Pass@123` → Dashboard খোলে → **`Pass`**
    - `TC_LOGIN_02`, `TC_LOGIN_03`: ভুল password-এ error → **`Pass`**
    - `TC_LOGIN_05`: ভুল password পাঁচবার → account locked message আসার কথা, কিন্তু পাঁচবারের পরও 6th বার `Pass@123` দিলে login হয়ে Dashboard খুলে যায় → **`Fail`** → **`BUG-01`**
    - `TC_LOGIN_06`: 5 failed attempts-এ lock (RTM-এ `REQ-L3`-এর সাথে linked)

---

## 2. Core Definitions & Rules (Mirrors `script.ts`)

### STLC Core & SDLC vs STLC (Slides 02–06)
- **STLC-র ৩টা মূল জিনিস:**
  1. **Entry criteria:** প্রতিটা phase শুরু করার condition।
  2. **Exit criteria:** প্রতিটা phase শেষ করার condition।
  3. **Deliverable:** প্রতিটা phase শেষে তৈরি হওয়া output।
- **SDLC vs STLC:**
  - **SDLC:** Software বানানোর পুরো process (`Requirement → Design → Code → Test → Release`)।
  - **STLC:** তার ভেতরে শুধু testing-এর জন্য আলাদা, গোছানো process। Dev যখন Login feature বানাচ্ছেন, QA একই সময়ে STLC চালাচ্ছেন।
- **Phase Mechanics (সব ৬টা phase-এ একই ৪ ধাপ):**
  - `Entry criteria মেলানো → Phase-এর আসল কাজ → Exit criteria মেলানো → Deliverable তৈরি`। Exit criteria মিললে তবেই পরের phase শুরু হয়।
- **সবচেয়ে Common ৬টা STLC Phase (ঘড়ির কাঁটার দিকে / order-এ):**
  - *প্রথম ৩টা (ঠিক করি কী test করব আর কীভাবে করব):*
    1. **Requirement Analysis**
    2. **Test Planning**
    3. **Test Case Development** *(লেখার details Module 02-এ; peer review জরুরি কারণ নিজের ভুল নিজে সহজে ধরা পড়ে না)*
  - *পরের ৩টা (আসলে চালাই আর শেষ করি):*
    4. **Test Environment Setup** *(Dev বা DevOps সাহায্য করে)*
    5. **Test Execution** *(QA-র মূল কাজ: actual vs expected, Pass/Fail/Blocked, bug log, fix → retest → regression, progress update)*
    6. **Test Closure** *(Test Summary Report, metrics: Pass percentage & open bug — সংখ্যা প্রতি project-এ আলাদা, শুধু format; lessons learned, archive; report usually Test Lead বানায়, Junior QA data দিয়ে সাহায্য করে)*
- **STLC Gotchas (Slide 06):**
  - STLC fixed সোজা লাইনের (strict linear) process না — requirement বদলালে আগের phase-এ ফিরতে হয়।
  - "Code শেষ হলে তবেই testing শুরু" — ভুল idea! প্রথম তিনটা phase code লেখার আগেই শুরু হতে পারে।
  - Phase-এর নাম আর সংখ্যা সব জায়গায় এক না (কেউ ৬টা বলে, কেউ ৭টা) — আমরা সবচেয়ে common ৬টা ধরে এগোচ্ছি।
  - Agile-এ এই phase-গুলো প্রতি sprint-এ ছোট আকারে ঘুরে ঘুরে আসে।

### Entry vs Exit Criteria (Slides 13–14)
- **Entry criteria:** যেগুলো না মিললে phase/testing শুরু করা ঠিক না (না থাকলে ভাঙা build বা clear না হওয়া requirement নিয়েই testing শুরু হয়ে সময় নষ্ট হয়)।
- **Exit criteria:** যেগুলো মিললে phase শেষ ধরা যায় (না থাকলে "testing কখন শেষ?" প্রশ্নের উত্তর হয় কারো opinion, proof না)।
- Team মিলে Test Planning-এর সময় ঠিক করে Test Plan-এ লিখে রাখে।
- **Rule:** `"enough test হয়েছে"`-এর মতো ঝাপসা কথা না—মাপা যায় এমন (measurable) condition লিখতে হবে।
- **Login Execution Entry Criteria:** Requirement clarified (lock-এর rule সহ) · Test cases reviewed · Staging-এ build deployed · `rahim@test.com` আর `Pass@123` account আছে।
- **Login Execution Exit Criteria:** সব planned test cases চালানো হয়েছে · প্রতিটা Fail-এর bug logged আছে · কোনো Critical bug open নেই *(threshold team ঠিক করে)* · Test Summary Report ready।

### Test Strategy vs Test Plan (Slide 15)
- **Test Strategy:** High-level rule, পুরো company বা product জুড়ে testing কীভাবে হবে। খুব কম বদলায়।
- **Test Plan:** একটা project বা release-এর details সহ plan। Project বদলালে Plan বদলায়।
- **Quick check:** `"Login feature-এর জন্য আমরা Chrome আর Firefox-এ test করব"` → **Test Plan**।
- ছোট team-এ আলাদা Strategy না লিখে Plan-এর ভেতরেই approach রেখে দেওয়া হয়। *(Do not claim who writes Strategy.)*

### 6-Phase Test Deliverables & Bug Report Example (Slides 16–17)
- Deliverables = QA-র কাজের প্রমাণ।
  1. **Requirement Analysis** → প্রশ্নের list + testable requirement list
  2. **Test Planning** → Test Plan + estimation
  3. **Test Case Development** → test case + test data
  4. **Test Environment Setup** → environment ready confirmation
  5. **Test Execution** → execution result + Bug Reports
  6. **Test Closure** → Test Summary Report + lessons learned
- **Bug Report Example (`TC_LOGIN_05` Fail হওয়ার পর — Phase 5 Deliverable):**
  - **Title:** 5 ভুল password-এর পরও account lock হচ্ছে না
  - **Steps:** `rahim@test.com` আর ভুল password পাঁচবার দিলাম, তারপর 6th বার `Pass@123` দিলাম
  - **Expected:** account locked message
  - **Actual:** Dashboard খুলে যায়
  - **Why steps matter:** Steps ছাড়া দিলে Dev bug reproduce করতে পারেন না, আর `"cannot reproduce"` বলে ফেরত পাঠান। *(No Severity/Priority here — Module 04.)*

### RTM — Requirement Traceability Matrix (Slide 18)
- Table দেখায় কোন requirement-এর জন্য কোন test case আছে আর তার result কী।
- **Login RTM Example** *(ID ও status এখানে শুধু example)*:
  - `REQ-L1` (valid login) → `TC_LOGIN_01` → `Pass`
  - `REQ-L2` (ভুল password-এ error) → `TC_LOGIN_02`, `03` → `Pass`
  - `REQ-L3` (5 failed attempts-এ lock) → `TC_LOGIN_05`, `06` → `Fail` → `BUG-01`
- **Gap rule:** কোনো requirement-এর পাশে test case না থাকলে সেটাই **gap** → test case লিখে gap ভরতে হয়।

### Test Estimation — 3 Techniques (Slide 19)
- আগেই আন্দাজ করা testing-এ কতটা সময় লাগবে (না করলে deadline-এর আগে সময় শেষ হয়ে যাবে, অথচ test বাকি)।
  1. **Work Breakdown:** কাজ ছোট ভাগে ভেঙে সময় যোগ করা। *Example:* `12`টা test case × average `15` মিনিট (লেখা) = **`180` মিনিট**; চালাতে `12` × average `5` মিনিট = **`60` মিনিট**।
  2. **Experience-based:** আগের একই ধরনের কাজে কত সময় লেগেছিল সেটা দেখে আন্দাজ।
  3. **Three-Point Estimation:** **`(O + 4M + P) / 6`**। *Example:* `O = 4`, `M = 6`, `P = 12` ঘণ্টা → `(4 + 24 + 12) / 6 ≈ 6.7` ঘণ্টা। *(সংখ্যাগুলো শুধু example।)*

---

## 3. Walkthrough Demo: Basic Test Plan for Login Feature (Slide 20)
1. **Objective:** Login feature check করা।
2. **Scope:** Valid ও invalid login এবং `5-attempt` lock ভেতরে; password reset বাইরে।
3. **Approach:** Manual functional testing।
4. **Environment:** Staging; Chrome আর Firefox।
5. **Test Data:** `rahim@test.com` আর `Pass@123`; আর lock test-এর জন্য আলাদা account।
6. **Roles:** QA test case লেখেন ও চালান, Dev bug fix করেন।
7. **Entry & Exit Criteria:** Slide 14-এর মতোই।
8. **Risks:** Lock test-এ account locked হয়; requirement বদলাতে পারে।
9. **Deliverables:** Test cases, Bug Reports, Summary Report।
10. **Estimate:** Example হিসেবে প্রায় **৭ ঘণ্টা**।

---

## 4. Junior QA Interview Qs & 4 Key Rules (Slides 21–22)

### 4 Junior QA Interview Questions (Say Slowly & Clearly)
1. **STLC কী?** Testing-এর structured process, যার প্রতিটা phase-এর Entry criteria, Exit criteria আর Deliverable আছে।
2. **Entry আর Exit criteria কী?** Entry হলো শুরু করার আগে যা মেলাতে হবে; Exit হলো শেষ ধরার আগে যা মেলাতে হবে।
3. **Test Strategy আর Test Plan-এর difference কী?** Strategy হলো high-level, আর Plan একটা project বা release-এর details সহ।
4. **RTM কী?** Requirement থেকে test case আর result পর্যন্ত link দেখানোর table।

### 4 Key Workplace Rules
1. **Blocked ≠ Fail:** Environment down থাকলে test case-কে **`Blocked`** mark করবেন, `Fail` না (এটা app-এর bug না)।
2. **Escalate Unmet Entry Criteria:** Entry criteria না মিললে চুপচাপ test শুরু করবেন না—risk লিখে জানাবেন, decision নেবেন Lead বা Manager।
3. **Update Both TC & RTM:** Requirement বদলালে test case আর RTM দুটোই update করবেন (পুরনো RTM ভুল confidence দেয়)।
4. **Honest Summary Report:** Summary Report-এ Fail লুকাবেন না, কোন build-এ test হয়েছে সেটাও লিখবেন (report ছোট হলেও লিখতে হবে)।

---

## 5. Recap Beats (Slide 23 — No Next-Video Teaser)
- ৬টা phase: Requirement Analysis, Test Planning, Test Case Development, Environment Setup, Execution, Closure।
- প্রতিটা phase-এর Entry criteria, Exit criteria, আর Deliverable।
- Test Plan-এর সব section (Objective, Scope, Approach, Environment, Test data, Roles, Entry/Exit, Risks, Deliverables, Estimate)।
- RTM দেখায় প্রতিটা requirement-এর জন্য test case আছে কি না।
- পুরো কাজটা একটাই Login feature দিয়ে দেখা হলো।
