# STUDY 1 — DEEP DIVE: M02 V03 — Writing Test Cases: Standard Template, Priority & Traceability

> **Target reader:** Developer & instructor preparing to teach absolute beginners (Bangla-English mix, one-way recorded video).
> **Running example:** Course demo web app — **User Login & User Registration**.
> - **Login (primary thread):** registered user `rahim@test.com` / `Pass@123`, wrong password `Wrong@123`, 5 failed login attempts → account locked for 15 minutes.
> - **Registration (paired for Walkthrough & RTM):** new user `karim@test.com` / `Strong@123` (valid signup), duplicate email `rahim@test.com` (already registered → error), weak password `1234` (under 8 chars → validation error).
> - *Why chosen:* Keeps the default Login example (`rahim@test.com` / `Pass@123`, 5 failed attempts) from start to finish while smoothly covering the exact M02 V03 curriculum walkthrough ("Write test cases for User Registration and Login in Google Sheets").

---

## COVERAGE TABLE

| Curriculum Bullet (from `MASTER_CURRICULUM_AND_VIDEO_PLAN.md`) | Covered by Idea(s) |
|---|---|
| 1. Anatomy of a professional test case | Idea 1 |
| 2. Essential attributes: ID, Title, Preconditions, Test Data, Steps, Expected Result | Idea 2 |
| 3. Positive vs negative test cases with best practices | Idea 3 |
| 4. Setting priority based on business impact and likelihood | Idea 4 |
| 5. Test case maintenance and Traceability Matrix (RTM) | Idea 5, Idea 6 |
| 6. **Walkthrough:** Write test cases for User Registration and Login in Google Sheets | Walkthrough Demo (supported by Ideas 1–6) |

---

## OVERVIEW

- **TOPIC TYPE:** Concept + Hands-on Template Craft — এখানে শুধু theory না, একজন Junior QA কীভাবে একটা পরিষ্কার, repeatable Test Case লেখে, Priority ঠিক করে, আর Requirement-এর সাথে link করে, তা হাতে-কলমে শেখানো হবে। তাই teach করতে হবে **Recipe Card analogy** + আমাদের demo app-এর Login ও Registration দিয়ে live template fill করে।
- **CORE IDEA:** একটা ভালো Test Case হলো exact recipe card—যাতে team-এর যেকোনো QA একই Preconditions, Test Data, আর Steps follow করে ঠিক একই Pass বা Fail result পায়।
- **WHY A JUNIOR QA CARES:** নতুন QA-রা প্রায়ই Test Case লিখে ফেলে এক লাইনে: *"Login check করো — কাজ করলে Pass"*। পরদিন অন্য একজন QA যখন ওটা চালায়, সে বুঝতেই পারে না কোন email দেবে, account আগে থেকে বানানো থাকতে হবে কি না, আর ঠিক কী দেখলে Pass বলবে। তার ওপর release-এর আগে সময় কম থাকলে কোনটা আগে run করবে (Priority) আর কোন requirement বাকি আছে (RTM) তা না জানলে critical bug production-এ চলে যায়।
- **ROADMAP (6 Ideas):**
  1. **Anatomy of a Professional Test Case** — একটা messy note বনাম professional, repeatable Test Case-এর কাঠামো (Bullet 1)
  2. **The 6 Essential Attributes** — ID, Title, Preconditions, Test Data, Steps, আর Expected Result (Bullet 2)
  3. **Positive vs Negative Test Cases & Best Practices** — Happy Path বনাম Invalid input, "Expected Error = Pass!", আর clean writing rules (Bullet 3)
  4. **Setting Priority: Business Impact × Likelihood** — P0, P1, P2, P3 ঠিক করার আসল logic, আর সবকিছু কেন P0 না (Bullet 4)
  5. **Test Case Maintenance** — Requirement বদলালে Test Case কীভাবে Add, Update, আর Retire করে alive রাখতে হয় (Bullet 5)
  6. **Requirements Traceability Matrix (RTM)** — `REQ` → `TS` → `TC` → `Bug` link করে 100% coverage আর fast impact check (Bullet 5 + Walkthrough)

---

## IDEA 1: Anatomy of a Professional Test Case

**a. What it is**
আগের ভিডিওতে (M02 V02) আমরা শিখেছি Test Scenario বলে **What to test** (১ লাইনের map)। আর **Test Case** বলে **How to test**—অর্থাৎ একটা ঠিকঠাক feature check করতে গেলে আগে কী অবস্থা থাকতে হবে, ঠিক কী data দিতে হবে, কোনটার পর কোন click করতে হবে, আর শেষে screen-এ কী দেখলে Pass বলা যাবে, তার পুরো blueprint।
- **Formal English definition (ISTQB Glossary):** A **Test Case** is *"a set of preconditions, inputs, actions (where applicable), expected results, and postconditions, developed based on test conditions."* *(Verified: https://www.istqb.org · https://istqb-glossary.page)*
- ISTQB আরও বলে, টেস্ট কেস দুই স্তরের হতে পারে: **High-Level (Abstract)** Test Case (যেখানে concrete value থাকে না) আর **Low-Level (Concrete)** Test Case (যেখানে exact email, password, আর exact error message লেখা থাকে)। Junior QA-রা বেশিরভাগ সময় Low-Level Concrete Test Case লেখে। *(Verified: https://www.istqb.org)*

**b. Why it exists**
ধরো আজ **Farhan** Login test করল আর শুধু নোট রাখল *"Login ঠিক আছে"*। কাল Farhan ছুটিতে গেল, আর নতুন একজন QA এসে build-টা আবার test করবে। ভাসা-ভাসা নোট দেখে সে জানবেই না `rahim@test.com` দিয়ে test করা হয়েছিল নাকি locked account দিয়ে! Professional anatomy থাকলে একটা Test Case হয় **self-contained** এবং **repeatable**—যেকোনো মানুষ, যেকোনো দিন চালিয়ে ঠিক একই result পাবে।

**c. How it works (step by step)**
একটা standard Test Case-এর anatomy তিনটা logical zone-এ ভাগ করা যায় (ISO/IEC/IEEE 29119-3 ও পুরোনো IEEE 829 standard-এর ভাবনা অনুযায়ী): *(Verified: https://www.ieee.org)*
1. **Identity & Context (পরিচয়):** Unique `Test Case ID`, `Req / Scenario ID`, `Title`, `Type` (Positive/Negative), আর `Priority`।
2. **Setup & Execution (কীভাবে চালাব):** `Preconditions` (শুরুর অবস্থা), `Test Data` (exact input values), আর numbered `Test Steps`।
3. **Verification (কীভাবে Pass/Fail বুঝব):** `Expected Result` (app-এর কী করা উচিত)। Execution-এর সময় (Module 03-এ) এর পাশে বসে `Actual Result` আর `Status (Pass/Fail/Blocked)`।

**d. Worked example (Demo App — User Login)**
- **Bad / Vague note:** *"Check login with valid data → user logs in."* (কোন email? user কি আগে থেকেই registered? কোথায় যাবে?)
- **Professional Anatomy (`TC-LOG-01`):**
  - **Identity:** `TC-LOG-01` | `REQ-LOG-01` | Positive | `P0` | *"Verify login with valid email and password"*
  - **Setup & Execution:** Precondition: `rahim@test.com` already registered & logged out · Data: `rahim@test.com`, `Pass@123` · Steps: 1. Open Login page → 2. Enter email → 3. Enter password → 4. Click Login.
  - **Verification:** Expected Result: User redirects to `/dashboard` and sees `"Welcome, Rahim"`.

**e. In real teams**
Sprint-এ Test Scenario review হয়ে গেলে (Test Design phase-এ) QA Engineer Test Case লেখে। ছোট startup-এ **Google Sheets / Excel** use হয়, আর বড় team-এ **TestRail, Zephyr, Xray (Jira plugin), বা Qase**-এর মতো Test Management tool use হয়—কিন্তু সব জায়গাতেই এই same anatomy থাকে।

**f. Edge cases & gotchas**
- **Gotcha 1: Test Case লেখার সময়ই `Actual Result` আর `Pass/Fail` ভরে ফেলা!** — Design phase-এ `Actual Result` ও `Status` সবসময় ফাঁকা থাকে; ওগুলো ভরা হয় Execution-এর সময় (M03 V01)।
- **Gotcha 2: Test Case-এর ভেতরে অন্য Test Case-এর ওপর লুকানো dependency রাখা।** — যেমন `TC-LOG-02` চালাতে হলে আগে `TC-LOG-01` চালাতেই হবে—এমনটা না করে প্রতিটা Test Case যেন একা চলতে পারে (independent) সেভাবে লেখা উচিত।

**g. Dev bridge**
Developer হিসেবে তুমি যেমন Unit Test লেখার সময় **AAA Pattern** follow করো—**Arrange** (Preconditions + Test Data), **Act** (Test Steps), **Assert** (Expected Result)—একটা professional Test Case ঠিক সেই AAA structure-এরই human-readable version!

**h. Connects to**
Idea 1-এ আমরা দেখলাম professional Test Case-এর ৩টা zone (Identity, Setup/Execution, Verification)। এখন Idea 2-এ আমরা প্রতিটা core attribute—মোট ৬টা essential field—খুঁটিনাটি দেখব।

**i. Quick check**
Test Case লেখার (Design) সময় কোন দুটো field ফাঁকা রাখতে হয়—`Preconditions` ও `Expected Result`, নাকি `Actual Result` ও `Status`?
- **Answer:** **`Actual Result` ও `Status`** — কারণ এগুলো শুধু Test Execution-এর সময় (app চালিয়ে দেখার পর) fill করা হয়।

---

## IDEA 2: The 6 Essential Attributes of a Test Case

**a. What it is**
Google Sheets হোক বা Jira/TestRail—যেকোনো standard Test Case template-এ **৬টা essential attribute** থাকতেই হয়:
1. **Test Case ID** — Unique নাম্বার/কোড (যেমন `TC-LOG-01`, `TC-REG-01`)।
2. **Title (Summary)** — এক লাইনে কী test হচ্ছে (`Verify ...`)।
3. **Preconditions** — Test শুরু করার আগে app বা user-এর কী state রেডি থাকতে হবে।
4. **Test Data** — Exact input values যা form-এ type করবে।
5. **Test Steps** — 1, 2, 3 করে ছোট, clear action।
6. **Expected Result** — Steps চালানোর পর app-এর ঠিক কী দেখানো বা করা উচিত।
- **Formal English definitions (ISTQB Glossary):**
  - **Precondition:** *"Environmental and state conditions that must be fulfilled prior to the execution of a test case."*
  - **Expected Result:** *"The behavior of a component or system as predicted by the specification or another source, prior to execution."* *(Verified: https://istqb-glossary.page)*

**b. Why it exists**
এই ৬টার একটাও বাদ পড়লে Test Case ভেঙে পড়ে:
- `ID` না থাকলে bug report-এ বা RTM-এ কোন test fail করেছে তা বলা যায় না।
- `Preconditions` না থাকলে QA খালি বসে অবাক হয় *"আরে, account-টাই তো নেই!"*
- `Test Data` না থাকলে একেক QA একেক random data দিয়ে একেক result পায়।
- `Steps` ঝাপসা হলে bug reproduce করা যায় না।
- `Expected Result` clear না থাকলে *"এটা কি bug নাকি ঠিক আছে?"* নিয়ে Dev আর QA-এর মধ্যে তর্ক লাগে!

**c. How it works (step by step — Field-by-Field Rule)**

| Attribute | কাজ কী? | Good Example | Bad Example (Avoid) |
|---|---|---|---|
| **1. ID** | Unique reference (`TC-<MOD>-<NUM>`) | `TC-LOG-03` | `Test 3` বা ফাঁকা |
| **2. Title** | ১ লাইনে goal (`Verify ...`) | `Verify account locks after 5 failed login attempts` | `Login test` |
| **3. Preconditions** | শুরুর required state | `rahim@test.com` exists, active, logged out | `User opens browser` (এটা step!) |
| **4. Test Data** | Exact values | Email: `rahim@test.com`, Pass: `Wrong@123` (5 times) | `Invalid password` (কোনটা?) |
| **5. Steps** | Numbered atomic actions (4–7 steps) | 1. Open `/login` 2. Enter email & `Wrong@123` 3. Click Login (repeat 5 times) | `Try logging in wrongly` |
| **6. Expected Result** | Measurable, exact outcome | Account locks for 15 min; message: `"Account locked. Try again in 15 minutes."` | `Error should come` (কোন error?) |

**d. Worked example (Demo App — Login 5 Failed Attempts, `TC-LOG-03`)**
- **ID:** `TC-LOG-03`
- **Title:** Verify account locks for 15 minutes after 5 failed login attempts
- **Preconditions:** Account `rahim@test.com` is registered, active, and currently logged out; failed attempt count = 0.
- **Test Data:** Email = `rahim@test.com`, Password = `Wrong@123` (used 5 times in a row).
- **Steps:**
  1. Open the `/login` page.
  2. Enter `rahim@test.com` in Email and `Wrong@123` in Password.
  3. Click the `Login` button.
  4. Repeat Steps 2–3 four more times (total 5 failed attempts).
- **Expected Result:** After the 5th failed attempt, login is blocked and message `"Account locked. Try again in 15 minutes."` is displayed.

**e. In real teams**
Peer review-এর সময় Senior QA সবচেয়ে আগে দুটো জিনিস check করে: **Test Data কি concrete?** আর **Expected Result কি measurable?** (যেমন `"works properly"` দেখলেই review comment দেয়: *"Change to exact UI message / redirect URL!"*)। অনেক team-এ optional হিসেবে **Postconditions** (যেমন test শেষে account unlock করে রাখা) আর **Module / Req ID** column-ও থাকে।

**f. Edge cases & gotchas**
- **Gotcha 1: Precondition আর Step 1 গুলিয়ে ফেলা।** — `"User account rahim@test.com already exists"` হলো Precondition (আগে থেকে থাকা state); `"Enter rahim@test.com"` হলো Step (তুমি যে action করছ)।
- **Gotcha 2: `"Error message should appear"` লিখে ছেড়ে দেওয়া।** — কোন error? Blank page-এ 500 error এলেও কি Pass বলবে? সবসময় exact behavior বা message intent লেখো।
- **Gotcha 3: একটা Step-এ ৫টা action গুঁজে দেওয়া।** — প্রতিটা Step-এ ১টা ছোট action রাখো, যাতে Step 3-এ bug এলে developer সাথে সাথে ধরতে পারে।

**g. Dev bridge**
`Expected Result` হলো ঠিক Jest/Playwright-এর `expect(page).toHaveURL('/dashboard')` assertion-এর মতো। Assertion যদি হয় `expect(true).toBe(true)`, test-টা কোনো bug ধরতে পারে না—`"Works fine"` লেখা Expected Result-ও ঠিক তেমনি useless!

**h. Connects to**
৬টা essential attribute শিখে আমরা এখন একটা clean Test Case বানাতে পারি। কিন্তু শুধু সব ঠিকঠাক (valid) data দিয়ে Test Case লিখলেই চলবে না—Idea 3-এ দেখব **Positive vs Negative Test Cases** আর best practices।

**i. Quick check**
`"User rahim@test.com is already registered and logged out"`—এটা কোন attribute-এ বসবে: `Preconditions` নাকি `Test Steps`?
- **Answer:** **`Preconditions`** — কারণ এটা test শুরু করার আগের required state, test চলাকালীন click বা action না।

---

## IDEA 3: Positive vs Negative Test Cases & Best Practices

**a. What it is**
যে কোনো feature-এর জন্য QA দুই ধরনের Test Case লেখে:
- **Positive Test Case (Happy Path):** Valid input দিয়ে check করা যে app ঠিক যেভাবে কাজ করার কথা, সেভাবেই কাজ করছে কি না।
- **Negative Test Case:** Invalid, missing, duplicate, বা wrong input দিয়ে check করা যে app crash না করে, ভুল data save না করে, ঠিকঠাকভাবে বাধা দিচ্ছে ও clear error message দেখাচ্ছে কি না।
- **Formal English definitions:**
  - **Positive Testing:** Testing with valid inputs and expected user flows to confirm the system performs its intended function.
  - **Negative Testing:** Testing with invalid, unexpected, or missing inputs to confirm the system handles errors gracefully without crashing or allowing unauthorized actions. *(Verified: https://www.istqb.org)*

**b. Why it exists**
Real users সবসময় ভদ্রভাবে app চালায় না—কেউ password ভুল দেয়, কেউ আগে থেকে থাকা email দিয়ে আবার register করে, কেউ খালি form submit করে। শুধু Positive Test Case লিখলে app happy path-এ সুন্দর চলবে, কিন্তু প্রথম real user একটা ভুল input দিলেই crash করবে বা duplicate account ঢুকে security hole তৈরি করবে!

**c. How it works (step by step — Golden Rule + 4 Best Practices)**
1. **The Golden Rule of Negative Test Cases (Interview Favorite!):** Negative Test Case-এ তুমি expect করছ app **error দেখাবে ও কাজটা আটকাবে**। তাই app যদি আসলেই সেই expected error message দেখায়, তাহলে Test Case-এর status হয় **PASS** (Fail না!)। আর যদি wrong password বা weak password দিয়েও ঢুকতে দেয়, তখনই সেটা **FAIL (Bug)**!
2. **4 Best Practices for Clean Test Cases:**
   - **Atomic (1 Test = 1 Goal):** একটা Test Case-এ একটাই behavior check করো। Valid login আর wrong password একসাথে মেশাবে না।
   - **Independent:** প্রতিটা Test Case যেন অন্যটার ওপর depend না করে একা চলতে পারে।
   - **Clear & Repeatable:** Active verb (`Open`, `Enter`, `Click`) আর exact data use করো—যেন নতুন যে কেউ চালাতে পারে।
   - **No Fragile UI Details:** `"Click the blue button on bottom-right"` না লিখে লেখো `"Click the Login button"`—কারণ button-এর color বা position বদলালেই তোমার Test Case পুরোনো হয়ে যাবে।

**d. Worked example (Demo App — Login & Registration)**
- **Positive (`TC-LOG-01`):** `rahim@test.com` + `Pass@123` → Redirects to `/dashboard`, shows `"Welcome, Rahim"`. (Expected = login success → occurs → **PASS**).
- **Negative (`TC-LOG-02`):** `rahim@test.com` + `Wrong@123` → Stays on `/login`, shows `"Invalid email or password"`. (Expected error shown → **PASS**! If it logs in → **FAIL / Bug**).
- **Positive (`TC-REG-01`):** New email `karim@test.com` + `Strong@123` → Account created, shows `"Registration successful"`.
- **Negative (`TC-REG-02`):** Duplicate email `rahim@test.com` + `Strong@123` → Registration blocked, shows `"Email already registered"`.
- **Negative (`TC-REG-03`):** `new@test.com` + weak password `1234` → Blocked, shows `"Password must be at least 8 characters"`.

**e. In real teams**
Agile sprint-এ সাধারণ অনুপাত (no strict rule, depends on risk) হলো প্রতিটা feature-এ core Positive case-এর পাশাপাশি সব validation ও error rules-এর জন্য Negative cases লেখা। Security-sensitive area যেমন Login, Registration, Payment-এ প্রায়ই Positive-এর চেয়ে Negative Test Case সংখ্যায় বেশি হয়।

**f. Edge cases & gotchas**
- **Gotcha 1: Negative case-এ error এলেই "Fail" লিখে Bug তুলে ফেলা!** — নতুন QA-দের #1 ভুল। মনে রাখো: `Actual Result == Expected Result` হলেই **Pass**, সেটা error message হলেও!
- **Gotcha 2: এক Test Case-এ Positive + Negative দুটোই ঢুকিয়ে দেওয়া।** — যেমন "আগে wrong password দাও, তারপর right password দাও"। এতে failure হলে report দেখে বোঝা যায় না কোন অংশটা fail করেছে।
- **Gotcha 3: Error message-এ security leak।** — Login-এ `"Email not found"` আর `"Wrong password"` আলাদা করে বললে attacker বুঝে যায় কোন email registered আছে; তাই অনেক app-এ expected message হয় generic `"Invalid email or password"`।

**g. Dev bridge**
Unit testing-এ যেমন একটা `it('logs in with valid credentials')` আর আলাদা একটা `it('rejects wrong password with 401')` লিখলে দুটোই green tick (PASS) দেখায় যখন ঠিক behavior হয়—Negative Test Case-এর PASS হওয়াটা ঠিক তেমনই!

**h. Connects to**
Positive ও Negative মিলিয়ে আমাদের ঝুলিতে এখন অনেকগুলো Test Case জমবে। কিন্তু release-এর আগের দিন হাতে মাত্র ২ ঘণ্টা সময় থাকলে কোন Test Case আগে চালাব? উত্তর আছে Idea 4-এ: **Priority**।

**i. Quick check**
`TC-REG-02`-এ duplicate email `rahim@test.com` দিয়ে Register ক্লিক করলে app `"Email already registered"` error দেখিয়ে account তৈরি আটকে দিল। এই Test Case-এর status কী হবে—Pass নাকি Fail?
- **Answer:** **Pass** — কারণ app ঠিক সেটাই করেছে যা আমরা Expected Result-এ চেয়েছিলাম!

---

## IDEA 4: Setting Priority Based on Business Impact & Likelihood

**a. What it is**
একটা বড় app-এ শত শত Test Case থাকে। Release-এর আগে প্রতিবার সব ৩০০টা Test Case চালানোর সময় নাও থাকতে পারে। তাই প্রতিটা Test Case-কে একটা **Priority** লেভেল দেওয়া হয় (`P0 / Critical`, `P1 / High`, `P2 / Medium`, `P3 / Low`)—যাতে বোঝা যায় **কোন Test Case আগে run করতে হবে**।
- **Formal English definition (Risk-Based Testing / ISO 29119 & ISTQB):** **Test Case Priority** indicates the urgency and execution order of a test case, determined primarily by **Risk Exposure = Business Impact × Likelihood** (how badly a failure hurts users/business × how likely the failure is to happen in production). *(Verified: https://www.astqb.org · https://www.ieee.org)*

**b. Why it exists**
ধরো শুক্রবার বিকেল ৫টায় release, আর হাতে আছে মাত্র ১ ঘণ্টা। সব Test Case যদি সমান (বা সব `P0`) হয়, তাহলে QA হয়তো footer-এর copyright text আর "Forgot password" link color check করতে করতে আসল `Login` আর `Registration` test করার সময়ই পাবে না! Priority ঠিক থাকলে আমরা আগে `P0` চালাই, তারপর `P1`, তারপর সময় থাকলে `P2`/`P3`।

**c. How it works (step by step — Impact × Likelihood Matrix)**
দুটো প্রশ্ন করে Priority বের করো:
1. **Business Impact (কতটা বড় ক্ষতি হবে?):** এটা ভেঙে গেলে কি user app-এ ঢুকতেই পারবে না, টাকা হারাবে, বা security ভাঙবে? (High vs Low)
2. **Likelihood (ভাঙার বা ঘটানোর chance কত?):** এটা কি প্রতিটা user রোজ করে, বা code-টা কি নতুন/complex? (High vs Low)

```text
                  HIGH LIKELIHOOD              LOW LIKELIHOOD
              +---------------------------+---------------------------+
HIGH BUSINESS |  P0 — CRITICAL (Run 1st)  |  P1 — HIGH (Run 2nd)      |
IMPACT        |  Valid Login, New Signup  |  5-Attempt Lockout,       |
              |  Wrong Password Block     |  Duplicate Email Block    |
              +---------------------------+---------------------------+
LOW BUSINESS  |  P2 — MEDIUM (If time)    |  P3 — LOW (Run last)      |
IMPACT        |  Weak Password Hint Text  |  Footer Year / Label      |
              |  Show/Hide Password Eye   |  Alignment on Login Page  |
              +---------------------------+---------------------------+
```

**d. Worked example (Demo App — Login & Registration)**
- **`P0 (Critical)`:** `TC-LOG-01` (Valid Login `rahim@test.com` / `Pass@123`) এবং `TC-REG-01` (New User Registration `karim@test.com`) — High Business Impact + High Likelihood। এগুলো ভাঙলে কেউ app-ই ব্যবহার করতে পারবে না!
- **`P1 (High)`:** `TC-LOG-02` (Wrong password `Wrong@123` blocked), `TC-LOG-03` (5 failed attempts → 15-min lockout), `TC-REG-02` (Duplicate email `rahim@test.com` blocked) — High Business/Security Impact, প্রতিদিন সব user-এর সাথে না ঘটলেও ভাঙলে মারাত্মক ক্ষতি।
- **`P2 (Medium)`:** `TC-REG-03` (Weak password `1234` validation message) বা Password "Show/Hide" eye icon — দরকারি validation/UX, কিন্তু core login আটকে দেয় না।
- **`P3 (Low)`:** Login page-এ placeholder text capitalization বা ছোট alignment polish।

**e. In real teams**
Test Design phase-এ QA প্রথম draft Priority বসায়, আর QA Lead বা Product Owner review করে confirm করে। পরে Smoke Test বানাতে গেলে team সোজা সব `P0` filter করে নেয়!

**f. Edge cases & gotchas**
- **Gotcha 1: সব Test Case-কে `P0` বা `High` বানিয়ে ফেলা!** — "If everything is P0, nothing is P0।" একটি realistic suite-এ মোট Test Case-এর ছোট একটা অংশ থাকে `P0` (মূল blocker flows), বাকিগুলো `P1`, `P2`, `P3`-এ ভাগ থাকে।
- **Gotcha 2: Test Case Priority আর Bug Severity গুলিয়ে ফেলা।** — Test Case Priority বলে *কোন test আগে চালাব* (execution order); Bug Severity (Module 04-এ বিস্তারিত) বলে *একটা bug app-এর কতটা ক্ষতি করেছে*।
- **Gotcha 3: Static Priority — একবার দিয়ে ভুলে যাওয়া।** — যদি নতুন sprint-এ Login module-এ বড় code change হয়, তখন Login-এর Likelihood বেড়ে যায়—তাই Priority বাড়াতে হতে পারে।

**g. Dev bridge**
Developer হিসেবে তুমি যেমন production incident এলে আগে `SEV-1 / P0` (site down, login broken) fix করো, তারপর `P1` bug, তারপর `P2` UI polish—Test Case Priority হলো ঠিক সেই triage logic, শুধু testing শুরু করার আগেই!

**h. Connects to**
এখন আমরা জানি কীভাবে Test Case লিখতে হয় আর Priority বসাতে হয়। কিন্তু app তো একবার বানিয়ে শেষ হয়ে যায় না—প্রতি sprint-এ requirement বদলায়! তখন পুরোনো Test Case-এর কী হবে? সেটাই Idea 5: **Test Case Maintenance**।

**i. Quick check**
Release-এর আগে সময় খুব কম, আর QA দেখল তার ৬০টা Test Case-এর মধ্যে ৫৫টাই `P0` মার্ক করা। এখানে আসল problem-টা কী?
- **Answer:** সবগুলোকে `P0` করলে Priority-র কোনো মানে থাকে না—QA বুঝতে পারবে না কোন ৮–১০টা আসল critical flow আগে run করা দরকার।

---

## IDEA 5: Test Case Maintenance (Keeping Your Suite Alive)

**a. What it is**
Test Case কোনো "একবার লিখে ফেলে রাখার" document না—এটা একটা **living document**। Product-এর requirement, UI, বা business rule বদলালে তার সাথে তাল মিলিয়ে Test Case-গুলোকে নিয়মিত **Add, Update, বা Retire (Archive)** করার কাজটাই হলো **Test Case Maintenance**।
- **Formal English definition:** **Test Case Maintenance** is the ongoing process of reviewing, updating, adding, or retiring existing test cases whenever requirements, features, or business rules change, so the test suite remains accurate and reliable.

**b. Why it exists**
ধরো গত sprint-এ Login lockout ছিল **5 failed attempts → 15 min lock**। নতুন sprint-এ Product Owner নিয়ম বদলে করল **3 failed attempts → 30 min lock**। Farhan যদি `TC-LOG-03` update না করে, তাহলে পরের release-এ টেস্ট চালাতে গিয়ে False Failure হবে (অর্থাৎ app ঠিক কাজ করছে, কিন্তু পুরোনো Test Case ভুল বলছে!)—এতে QA-এর সময় নষ্ট হয় আর team-এর trust কমে যায়।

**c. How it works (step by step — 3 Maintenance Actions)**
কখন Maintenance করবে? ৩টা trigger আছে: (1) Requirement বদলালে, (2) নতুন feature এলে বা পুরোনো feature বাদ গেলে, (3) Production-এ কোনো bug ধরা পড়লে (যেটা আগে test ছিল না)।
1. **Add (নতুন যোগ করা):** নতুন feature বা production-এ মিস হওয়া কোনো bug-এর জন্য নতুন Test Case যোগ করো।
2. **Update (আপডেট করা):** Business rule বা message বদলালে (যেমন 5 attempts → 3 attempts) পুরোনো Test Case-এর Steps, Test Data, ও Expected Result update করো—এবং `Last Updated` বা version নোট রাখো।
3. **Retire / Archive (বাদ দেওয়া বা Archive করা):** কোনো feature সরিয়ে ফেললে সেই Test Case একেবারে delete না করে `Deprecated / Archived` মার্ক করে আলাদা রাখো—যাতে পুরোনো history বা audit trail না হারায়।

**d. Worked example (Demo App — Login Rule Change)**
- **Change Request (`CR-12`):** Security team নিয়ম বদলাল—Login lockout এখন **5 failed attempts** থেকে কমে **3 failed attempts**।
- **Maintenance Action:** Farhan `TC-LOG-03` খুঁজে বের করে:
  - Title update: `"...after 3 failed login attempts"`
  - Test Data & Steps update: Repeat wrong password `Wrong@123` **3 times** (আগে ছিল 5 times)
  - Expected Result update: Locks after the 3rd failed attempt.
- **Bug Escape Action:** ধরো production-এ একটা bug এলো—Email-এ শেষে একটা space থাকলে (`"rahim@test.com "`) login fail করে। Farhan নতুন `TC-LOG-04` **Add** করবে যাতে পরের release-এ এই bug আর কখনো না ফেরে।

**e. In real teams**
Agile team-এ প্রতিটা Sprint-এর **Refinement / Planning**-এ যখন পুরোনো feature-এ change আসে, QA তখনই affected Test Case update করার task নেয় (অনেক team-এ প্রতি release-এর শেষে ছোট **Test Suite Cleanup / Grooming** হয়)।

**f. Edge cases & gotchas**
- **Gotcha 1: পুরোনো Test Case একেবারে hard-delete করে ফেলা।** — Delete করলে পুরোনো test run-এর ID link ভেঙে যেতে পারে; তাই `Archived / Deprecated` status দেওয়া নিরাপদ।
- **Gotcha 2: "একবার change এলে কোন কোন Test Case ভাঙল তা খুঁজব কীভাবে?"** — ২০০টা Test Case হাতে-হাতে পড়া অসম্ভব! এর ঠিক পরের Idea-তেই (RTM) এর smart উপায় আছে।

**g. Dev bridge**
Code-এ যেমন feature বদলালে পুরোনো Unit Test ভেঙে যায় এবং সেগুলো update করতে হয় (নাহলে CI লাল হয়ে থাকে), তেমনি manual Test Case-ও code-এর সাথে সাথে maintain করতে হয়—না করলে "stale test suite" তৈরি হয়।

**h. Connects to**
এখনই একটা বিশাল প্রশ্ন উঠল: *"Requirement বদলালে ২০০টা Test Case-এর মধ্যে ঠিক কোন ৩টা update করতে হবে, তা আমি ২ সেকেন্ডে বুঝব কীভাবে?"* উত্তর হলো Idea 6: **Requirements Traceability Matrix (RTM)**!

**i. Quick check**
Product থেকে একটা পুরোনো feature পুরোপুরি সরিয়ে ফেলা হলে তার Test Case-গুলোর সাথে কী করা সবচেয়ে ভালো—চুপচাপ রেখে দেওয়া, নাকি `Archived / Deprecated` মার্ক করা?
- **Answer:** **`Archived / Deprecated` মার্ক করা** — যাতে আর অকারণে run না হয়, আবার পুরোনো history-ও ঠিক থাকে।

---

## IDEA 6: Requirements Traceability Matrix (RTM)

**a. What it is**
**Requirements Traceability Matrix (RTM)** হলো একটা mapping table যা দেখায় **কোন Requirement-এর জন্য কোন Test Scenario ও কোন Test Case লেখা হয়েছে**—আর execution-এর পর কোনো Bug এলে সেই Bug ID-ও তার পাশে বসে।
- **Formal English definition (ISTQB Syllabus & Glossary):** A **Traceability Matrix (RTM)** is a document or table that maps relationships between work products—linking **Requirements** to **Test Scenarios / Test Cases** (and execution results / defects).
  - **Forward Traceability:** `Requirement → Test Case` (কোনো requirement test ছাড়া বাকি আছে কি না)।
  - **Backward Traceability:** `Test Case → Requirement` (অকারণে extra/scope-এর বাইরের test লেখা হচ্ছে কি না)।
  - **Bidirectional Traceability:** দুদিকেই link রাখা—যাতে requirement বদলালে কোন Test Case update করতে হবে (Impact Analysis) তা সাথে সাথে বের করা যায়। *(Verified: https://www.istqb.org · https://istqb-glossary.page)*

**b. Why it exists**
দুইটা বড় সমস্যার উত্তর দেয় RTM:
1. **Coverage Proof:** Release-এর আগে ম্যানেজার জিজ্ঞেস করল *"সব requirement কি test হয়েছে?"* — RTM-এ এক নজর তাকালেই দেখা যায় কোনো `REQ` row-এর পাশে Test Case ফাঁকা আছে কি না!
2. **Fast Impact Analysis:** ধরো `REQ-LOG-02` (5-attempt lockout) বদলে গেল। RTM-এ `REQ-LOG-02` filter করলেই ১ সেকেন্ডে বেরিয়ে আসবে শুধু `TC-LOG-03` update করতে হবে—পুরো ২০০টা Test Case পড়তে হবে না!

**c. How it works (step by step)**
Google Sheets-এ একটা আলাদা tab বানাও: `RTM`। Core columns:
`Req ID` | `Requirement Summary` | `Scenario ID` | `Test Case IDs` | `Priority` | `Status / Bug ID (Execution-এ)`

```text
  [Requirement]      [Scenario]       [Test Cases]           [Execution / Bug]
   REQ-REG-01  --->  TS-REG-01  --->  TC-REG-01, 02, 03 ---> (Filled in M03)
   REQ-LOG-01  --->  TS-LOG-01  --->  TC-LOG-01, 02     ---> (Filled in M03)
   REQ-LOG-02  --->  TS-LOG-02  --->  TC-LOG-03         ---> (Filled in M03)
```
*(একটা Requirement-এর বিপরীতে ১টা বা তার বেশি Test Case থাকতে পারে—ঠিক 1-to-Many!)*

**d. Worked example (Demo App — Registration & Login RTM)**

| Req ID | Requirement Summary | Scenario ID | Test Case IDs | Coverage |
|---|---|---|---|---|
| `REQ-REG-01` | New user registers with unique email & strong password (≥8 chars) | `TS-REG-01` | `TC-REG-01`, `TC-REG-02`, `TC-REG-03` | Covered (3 TCs) |
| `REQ-LOG-01` | Registered user logs in with valid credentials; wrong password blocked | `TS-LOG-01` | `TC-LOG-01`, `TC-LOG-02` | Covered (2 TCs) |
| `REQ-LOG-02` | Account locks for 15 min after 5 failed login attempts | `TS-LOG-02` | `TC-LOG-03` | Covered (1 TC) |

দেখো:
- **Forward check:** ৩টা Requirement-এর ৩টাই covered (`3/3 = 100%`) — কোনো ফাঁকা row নেই!
- **Backward check:** ৬টা Test Case-এর প্রতিটাই একটা valid `REQ` থেকে এসেছে — কোনো অপ্রয়োজনীয় test নেই!
- **Change impact:** `REQ-LOG-02` বদলালে শুধু `TC-LOG-03` update করলেই কাজ শেষ!

**e. In real teams**
ছোট বা mid-size team-এ Google Sheets-এই আলাদা `RTM` tab থাকে (বা `Test Cases` sheet-এই `Req ID` column দিয়ে filter/pivot করা হয়)। বড় team-এ Jira + Xray / Zephyr / TestRail automatically Jira Story (`REQ`) থেকে Test Case ও Bug-এর bidirectional link তৈরি করে দেয়।

**f. Edge cases & gotchas**
- **Gotcha 1: শুধু release-এর শেষে তাড়াহুড়ো করে RTM বানানো।** — RTM তৈরি হয় Test Design-এর সময় থেকেই (প্রতিটা Test Case লেখার সময় `Req ID` বসালেই ৮০% RTM এমনিতেই হয়ে যায়!)।
- **Gotcha 2: Orphan Test Case (যার কোনো `Req ID` নেই)।** — যদি কোনো Test Case-এর পাশে `Req ID` না থাকে, check করো: এটা কি missing requirement, নাকি পুরোনো বাদ পড়া feature?
- **Gotcha 3: `100% RTM Coverage` মানেই `0 Bugs` ভাবা!** — RTM বলে প্রতিটা requirement-এর অন্তত ১টা Test Case আছে; কিন্তু Test Case-গুলোর quality ভালো না হলে bug তখনো মিস হতে পারে।

**g. Dev bridge**
Git commit message-এ বা PR-এ যেমন আমরা Jira ticket ID (`feat: login lockout [REQ-LOG-02]`) জুড়ে দিই যাতে পরে `git blame` বা release notes দেখে বোঝা যায় কোন code কোন requirement-এর জন্য লেখা—RTM হলো QA-এর জন্য ঠিক সেই ticket-to-test link!

**h. Connects to**
এখন আমাদের সব ৬টা piece রেডি: Anatomy, 6 Essential Attributes, Positive/Negative Best Practices, Priority (Impact × Likelihood), Maintenance, আর RTM। চলো এবার আমাদের **Walkthrough Demo**-তে Google Sheets-এর মতো টেবিলে User Registration ও Login-এর পুরো ৬টা Test Case আর RTM একসাথে বানাই!

**i. Quick check**
`REQ-LOG-02` (5-attempt lockout) যদি বদলে 3 attempts হয়ে যায়, কোন document দেখে QA ২ সেকেন্ডে বের করবে কোন Test Case-টা update করতে হবে?
- **Answer:** **Requirements Traceability Matrix (RTM)** — `REQ-LOG-02` বরাবর দেখলেই `TC-LOG-03` বেরিয়ে আসবে।

---

## MENTAL MODEL DIAGRAM

```text
  [Requirement (REQ)]
          |
          v  (M02 V02: What to test)
  [Test Scenario (TS)]
          |
          v  (M02 V03: How to test — 6 Essential Attributes)
  [Standard Test Case (TC)]
    |-- Type: Positive (Happy) vs Negative (Expected Error = PASS)
    |-- Priority: Business Impact x Likelihood (P0 > P1 > P2 > P3)
    |-- Maintenance: Add / Update / Retire when REQ changes
          |
          v  (Bidirectional Link)
  [RTM: REQ <-> TS <-> TC <-> Bug]  --> 100% Coverage + Fast Impact Check
```

---

## WALKTHROUGH DEMO (Slide-First: User Registration & Login Test Case Suite in Google Sheets)

*(Instructor demos directly inside a clean Google-Sheets-style slide layout — no live browser/spreadsheet switch needed per AGENTS rule 11.)*

**Sheet Setup (Google Sheets Columns):**
`TC ID` | `Req ID` | `Title` | `Type` | `Priority` | `Preconditions` | `Test Data` | `Steps` | `Expected Result`

### Part 1: User Registration Test Cases (`REQ-REG-01`)
1. **`TC-REG-01`** | `REQ-REG-01` | Verify new user registration with valid details | **Positive** | **`P0`**
   - **Preconditions:** `karim@test.com` is not registered; user is on `/register`.
   - **Test Data:** Name: `Karim`, Email: `karim@test.com`, Password: `Strong@123`.
   - **Steps:** 1. Enter Name, Email, Password → 2. Click `Register`.
   - **Expected Result:** Account is created, success message `"Registration successful"` appears, and user redirects to `/login`.
2. **`TC-REG-02`** | `REQ-REG-01` | Verify registration is blocked with duplicate email | **Negative** | **`P1`**
   - **Preconditions:** `rahim@test.com` already exists in the system; user is on `/register`.
   - **Test Data:** Name: `Rahim`, Email: `rahim@test.com`, Password: `Strong@123`.
   - **Steps:** 1. Enter Name, existing Email, Password → 2. Click `Register`.
   - **Expected Result:** Registration is blocked; error `"Email already registered"` displays. *(Expected error = PASS!)*
3. **`TC-REG-03`** | `REQ-REG-01` | Verify registration rejects weak password under 8 chars | **Negative** | **`P2`**
   - **Preconditions:** User is on `/register`.
   - **Test Data:** Name: `Karim`, Email: `new@test.com`, Password: `1234`.
   - **Steps:** 1. Enter Name, Email, and weak Password `1234` → 2. Click `Register`.
   - **Expected Result:** Registration is blocked; validation error `"Password must be at least 8 characters"` displays.

### Part 2: User Login Test Cases (`REQ-LOG-01`, `REQ-LOG-02`)
4. **`TC-LOG-01`** | `REQ-LOG-01` | Verify login with valid email and password | **Positive** | **`P0`**
   - **Preconditions:** `rahim@test.com` is registered, active, and logged out.
   - **Test Data:** Email: `rahim@test.com`, Password: `Pass@123`.
   - **Steps:** 1. Open `/login` → 2. Enter Email & Password → 3. Click `Login`.
   - **Expected Result:** User redirects to `/dashboard` and sees `"Welcome, Rahim"`.
5. **`TC-LOG-02`** | `REQ-LOG-01` | Verify login fails with incorrect password | **Negative** | **`P1`**
   - **Preconditions:** `rahim@test.com` is registered, active, and logged out.
   - **Test Data:** Email: `rahim@test.com`, Password: `Wrong@123`.
   - **Steps:** 1. Open `/login` → 2. Enter Email & `Wrong@123` → 3. Click `Login`.
   - **Expected Result:** User stays on `/login`; error `"Invalid email or password"` displays.
6. **`TC-LOG-03`** | `REQ-LOG-02` | Verify account locks for 15 min after 5 failed attempts | **Negative** | **`P1`**
   - **Preconditions:** `rahim@test.com` is active, logged out, failed attempts = 0.
   - **Test Data:** Email: `rahim@test.com`, Password: `Wrong@123` (5 times).
   - **Steps:** 1. Open `/login` → 2. Submit `rahim@test.com` + `Wrong@123` → 3. Repeat 5 times total.
   - **Expected Result:** After 5th attempt, login is blocked; message `"Account locked. Try again in 15 minutes."` displays.

### Part 3: Instant RTM Check (`RTM` Tab)
- `REQ-REG-01` → `TC-REG-01`, `TC-REG-02`, `TC-REG-03` (3/3 Covered)
- `REQ-LOG-01` → `TC-LOG-01`, `TC-LOG-02` (2/2 Covered)
- `REQ-LOG-02` → `TC-LOG-03` (1/1 Covered)
- **Audit Summary:** `3/3 REQ Covered (100%)` · `2 Positive + 4 Negative` · `2 P0 / 3 P1 / 1 P2` (realistic Priority spread, zero orphan cases!).

---

## GLOSSARY (English Term + 1 Easy Bangla Line)

- **Test Case:** একটা feature কীভাবে step-by-step test করতে হবে আর কী দেখলে Pass হবে তার exact blueprint।
- **Preconditions:** Test শুরু করার আগে app বা user-এর যে state আগে থেকেই রেডি থাকতে হবে।
- **Test Data:** Test চালানোর সময় form বা input-এ যে exact value দিতে হবে।
- **Test Steps:** 1, 2, 3 করে ছোট ও clear user actions।
- **Expected Result:** Steps চালানোর পর app-এর ঠিক যা দেখানো বা করা উচিত।
- **Positive Test Case:** Valid input দিয়ে app ঠিকঠাক কাজ করছে কি না তার check।
- **Negative Test Case:** Invalid বা wrong input দিয়ে app crash না করে ঠিক error দেখাচ্ছে কি না তার check।
- **Priority (`P0`–`P3`):** কোন Test Case আগে run করতে হবে তার order (Business Impact × Likelihood থেকে ঠিক হয়)।
- **Test Case Maintenance:** Requirement বদলালে Test Case-গুলো Add, Update, বা Retire করে ঠিকঠাক রাখা।
- **RTM (Requirements Traceability Matrix):** Requirement থেকে Test Case (এবং Bug) পর্যন্ত map করার table।
- **Bidirectional Traceability:** Requirement → Test Case আর Test Case → Requirement দুদিকেই link রাখা।

---

## MEMORY HOOKS (One Line Per Idea for Camera Recall)

1. **Anatomy:** Test Case = exact recipe card (Identity + Setup/Execution + Verification)।
2. **6 Attributes:** ID, Title, Preconditions, Test Data, Steps, Expected Result — একটাও বাদ পড়লে repeatability ভাঙে।
3. **Positive vs Negative:** Negative Test Case-এ expected error এলে status **PASS**, Fail না!
4. **Priority:** Business Impact × Likelihood = Priority; সবকিছু P0 হলে কোনো কিছুই P0 না।
5. **Maintenance:** Requirement বদলালে Test Case-ও বদলায় — Add, Update, Retire (Delete না!)।
6. **RTM:** `REQ ↔ TS ↔ TC` link রাখলে ১ নজরে 100% coverage আর ২ সেকেন্ডে impact analysis।
