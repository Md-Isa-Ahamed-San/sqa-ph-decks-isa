# STUDY 3 — SCRIPT-READY NOTES: M02 V03 — Writing Test Cases: Standard Template, Priority & Traceability

> **ONLY source of truth for Stage 2 (`LOCKED_SCRIPT.md`).**
> Every definition, rule, example value, and walkthrough step below is traced directly to `STUDY_1_DEEP_DIVE.md` and `STUDY_2_TEACHING_PACK.md`. Zero unverified facts. Zero next-video teasers.

---

## 1. Chosen Story & Running Example
- **Character:** **Farhan** (Junior QA engineer).
- **Hook Analogy:** Farhan ছোট ভাইয়ের জন্য Biryani-র ভাসা-ভাসা নোট লিখে গিয়েছিল: *"চাল, মাংস, মশলা দিয়ে ভালো করে রান্না কোরো।"* ফল: লবণ বেশি, চাল আধাসিদ্ধ! কারণ আগে কী রেডি রাখবে (Preconditions), কতটুকু মশলা (Test Data), কোনটার পর কোনটা (Steps), আর ঠিক হলে কেমন দেখাবে (Expected Result)—কিছুই লেখা ছিল না। আজ Farhan Junior QA; Senior ছুটিতে যাচ্ছে, তাই Farhan-কে বানাতে হবে demo app-এর **Login আর Registration**-এর এমন Test Cases—যেন যেকোনো QA চালিয়ে ঠিক একই Pass/Fail result পায়।
- **Running Example Values (consistent spelling everywhere):**
  - **Login:**
    - `REQ-LOG-01`: Registered user logs in with valid credentials; wrong password is blocked.
    - `REQ-LOG-02`: Account locks for 15 minutes after 5 failed login attempts.
    - Valid user: `rahim@test.com` / `Pass@123` → redirects to `/dashboard`, shows `"Welcome, Rahim"`.
    - Wrong password: `rahim@test.com` / `Wrong@123` → stays on `/login`, shows `"Invalid email or password"`.
    - 5 failed attempts: `rahim@test.com` + `Wrong@123` (5 times) → blocked, shows `"Account locked. Try again in 15 minutes."`
  - **Registration:**
    - `REQ-REG-01`: New user registers with unique email and strong password (at least 8 characters).
    - Valid new user: Name `Karim`, Email `karim@test.com`, Password `Strong@123` → `"Registration successful"`, redirects to `/login`.
    - Duplicate email: `rahim@test.com` + `Strong@123` → blocked, shows `"Email already registered"`.
    - Weak password: `new@test.com` + `1234` → blocked, shows `"Password must be at least 8 characters"`.

---

## 2. Core Definitions & Rules (Verified)
- **Test Case (ISTQB):** A set of preconditions, inputs, actions, expected results, and postconditions developed from a Test Scenario (Test Condition) to check *how* a feature works.
- **Professional Test Case Anatomy (3 Zones):**
  1. **Identity & Context:** `TC ID`, `Req ID`, `Title`, `Type`, `Priority`.
  2. **Setup & Execution:** `Preconditions`, `Test Data`, `Test Steps`.
  3. **Verification:** `Expected Result` *(Design-এ `Actual Result` ও `Status` ফাঁকা থাকে—ওগুলো Execution-এ ভরা হয়!)*.
- **The 6 Essential Attributes:**
  1. **ID:** Unique code (`TC-LOG-01`, `TC-REG-01`).
  2. **Title:** ১ লাইনে goal (`Verify ...`).
  3. **Preconditions:** Test শুরু করার আগে যে state রেডি থাকতে হবে (`rahim@test.com` exists, active, logged out — এটা Step না!).
  4. **Test Data:** Exact concrete values (`rahim@test.com`, `Wrong@123` — শুধু `"invalid data"` না!).
  5. **Test Steps:** 1, 2, 3 করে ছোট, clear action (`Open`, `Enter`, `Click`).
  6. **Expected Result:** Measurable, exact outcome (exact redirect `/dashboard` বা exact error message — শুধু `"works fine"` বা `"error shows"` না!).
- **Positive vs Negative Test Cases:**
  - **Positive (Happy Path):** Valid input দিয়ে app-এর ঠিক কাজ করা check (`Pass@123` → `/dashboard`).
  - **Negative:** Invalid/duplicate/weak input দিয়ে app crash না করে ঠিকভাবে block ও error দেখানো check (`Wrong@123`, duplicate `rahim@test.com`, weak `1234`).
  - **Golden Rule (Junior Interview Favorite!):** Negative Test Case-এ expected error দেখালে status হয় **PASS**, Fail না! Wrong input দিয়ে ঢুকতে দিলেই কেবল **FAIL (Bug)**।
- **4 Best Practices for Clean Test Cases:**
  1. **Atomic:** ১টা Test Case = ১টাই goal (Positive আর Negative একসাথে মেশাবে না)।
  2. **Independent:** একটা Test Case আরেকটার ওপর depend না করে একা চলতে পারবে।
  3. **Clear & Repeatable:** Active verb আর concrete data, যাতে যেকোনো QA একই result পায়।
  4. **No Fragile UI Details:** `"Click the blue button on right"` না লিখে `"Click the Login button"`।
- **Setting Priority (`Business Impact × Likelihood`):**
  - Priority ঠিক করে release-এর আগে সময় কম থাকলে **কোন Test Case আগে run করব**।
  - Formula: **Business Impact** (ভাঙলে কত বড় ক্ষতি) × **Likelihood** (ঘটার chance কত)।
  - **`P0 (Critical)`:** High Impact + High Likelihood — আগে run করব (`TC-LOG-01` Valid Login, `TC-REG-01` New Registration)।
  - **`P1 (High)`:** High Impact + Lower Likelihood — 2nd run (`TC-LOG-02` Wrong Password, `TC-LOG-03` 5-Attempt Lockout, `TC-REG-02` Duplicate Email)।
  - **`P2 (Medium)`:** Medium/Low Impact + High Likelihood — সময় থাকলে (`TC-REG-03` Weak Password `1234` validation)।
  - **`P3 (Low)`:** Low Impact + Low Likelihood — একদম শেষে (placeholder/alignment polish)।
  - **Common Mistake:** সব Test Case-কে `P0` বানালে আসলে কোনো কিছুই আর `P0` থাকে না! (Interview callout by mouth.)
- **Test Case Maintenance (Living Document — 3 Actions):**
  - Requirement বদলালে, feature বাদ গেলে, বা production bug এলে Test Case-ও বদলাতে হয়—না হলে পুরোনো Test Case মিথ্যা fail (stale suite) তৈরি করে।
  - **Add:** নতুন feature বা production bug (যেমন trailing space in email) ধরার নতুন Test Case যোগ।
  - **Update:** Rule বদলালে (যেমন 5 attempts lockout → 3 attempts) Steps, Data, Expected Result update করা।
  - **Retire / Archive:** Feature বাদ গেলে hard-delete না করে `Archived / Deprecated` মার্ক করা, যাতে history ঠিক থাকে।
- **Requirements Traceability Matrix (RTM):**
  - Mapping table linking `Req ID` → `Scenario ID` → `Test Case IDs` (→ Execution-এ `Bug ID`)।
  - **Forward Traceability (`REQ → TC`):** প্রমাণ করে 100% requirement covered—কোনো requirement ফাঁকা নেই।
  - **Backward Traceability (`TC → REQ`):** নিশ্চিত করে কোনো অপ্রয়োজনীয়/orphan Test Case নেই।
  - **Bidirectional Traceability (Impact Analysis):** `REQ-LOG-02` বদলালে RTM-এ filter করলেই ২ সেকেন্ডে বেরিয়ে আসে শুধু `TC-LOG-03` update করতে হবে!

---

## 3. Walkthrough Demo Steps (Slide-First Google Sheets Format)
Show directly inside clean Google-Sheets-style slides (no external browser/app switch):
- **Walkthrough Part 1 — User Registration (`REQ-REG-01`) — 3 Test Cases in Sheet:**
  1. `TC-REG-01` | `REQ-REG-01` | Valid new user (`karim@test.com`, `Strong@123`) | Positive | `P0` → `"Registration successful"`, redirect `/login`.
  2. `TC-REG-02` | `REQ-REG-01` | Duplicate email (`rahim@test.com`) | Negative | `P1` → Blocked, `"Email already registered"`.
  3. `TC-REG-03` | `REQ-REG-01` | Weak password (`1234`) | Negative | `P2` → Blocked, `"Password must be at least 8 characters"`.
- **Walkthrough Part 2 — User Login (`REQ-LOG-01`, `REQ-LOG-02`) — 3 Test Cases in Sheet:**
  4. `TC-LOG-01` | `REQ-LOG-01` | Valid login (`rahim@test.com`, `Pass@123`) | Positive | `P0` → Redirect `/dashboard`, `"Welcome, Rahim"`.
  5. `TC-LOG-02` | `REQ-LOG-01` | Wrong password (`Wrong@123`) | Negative | `P1` → Stays on `/login`, `"Invalid email or password"`.
  6. `TC-LOG-03` | `REQ-LOG-02` | 5 failed attempts (`Wrong@123` × 5) | Negative | `P1` → Blocked, `"Account locked. Try again in 15 minutes."`
- **Walkthrough Part 3 — Live RTM Coverage Check (3 Requirements → 6 Test Cases):**
  - `REQ-REG-01` → `TC-REG-01`, `TC-REG-02`, `TC-REG-03`
  - `REQ-LOG-01` → `TC-LOG-01`, `TC-LOG-02`
  - `REQ-LOG-02` → `TC-LOG-03`
  - Audit: `3/3 REQ Covered (100%)` · `2 Positive + 4 Negative` · `2 P0 / 3 P1 / 1 P2` · Zero orphan cases.

---

## 4. Junior QA Interview Points (Cover by Mouth Only — Never Dedicated Q&A Slides)
1. **Essential fields of a Test Case:** ID, Title, Preconditions, Test Data, Steps, Expected Result (+ Req ID & Priority; Actual Result filled at execution).
2. **Negative Test Case showing error = PASS:** `Actual == Expected` means Pass!
3. **How to set Priority:** Business Impact × Likelihood (`P0`–`P3`), never mark everything `P0`.
4. **Why RTM matters:** 100% requirement coverage (Forward) + instant change-impact check (Bidirectional).
