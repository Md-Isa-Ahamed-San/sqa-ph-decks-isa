# STUDY 1 — DEEP DIVE: M01 V06 — Testing Types & Manual vs Automation

> **Target reader:** Developer ও instructor, যিনি absolute beginner student-দের জন্য natural Bangla-English mix-এ one-way recorded video বানাবেন।
> **Running example:** Course demo web app — **Login Feature**:
> - **Valid user:** `rahim@test.com` / `Pass@123` → Dashboard খোলে।
> - **Invalid password:** `Wrong@999` → Error message দেখায়।
> - **Account lock rule:** ৫ বার ভুল password দিলে account lock হয় (demo assumption)।
> - **Bug ticket (hypothetical):** `BUG-101` — ৫ বার ভুল password দিয়েও account lock হয়নি।
> - **Demo example numbers (standards নয়, শুধু বোঝানোর জন্য):** Login খুলতে **২৫ সেকেন্ড**, measurable target **৩ সেকেন্ডের ভেতরে load**, exploratory time box **৩০ মিনিট**।
> - *Why chosen:* একটাই চেনা Login feature দিয়ে Functional, Non-functional, Smoke, Sanity, Retesting, Regression, Exploratory, আর Manual vs Automation — সবগুলো Testing Type পাশাপাশি দেখানো যায়, যাতে beginner-দের মাথায় পরিষ্কার ছবি বসে।

---

## COVERAGE TABLE

| Curriculum Bullet (M01 V06) | Covered by Idea(s) |
|---|---|
| 1. Functional testing types: Smoke, Sanity, Regression, Retesting | Idea 1, Idea 3, Idea 4 |
| 2. Non-functional testing types: Performance, Security, Usability, Compatibility | Idea 1, Idea 2 |
| 3. Manual vs Automation testing: what each is and why beginners start with manual | Idea 6, Idea 7 |
| 4. Choosing the right testing type for a feature | Idea 5, Idea 7 |
| 5. **Walkthrough:** Match 10 sample features to the right testing type | Walkthrough Demo (supported by Ideas 1–7) |

---

## OVERVIEW

- **TOPIC TYPE:** Concept + Decision Framework — এখানে শুধু নাম মুখস্থ করানো না, বরং beginner QA-কে শেখানো যে **Testing Type = Software-কে আমরা কী প্রশ্ন করছি**, আর feature ও situation দেখে কোন type আর Manual না Automation বেছে নিতে হবে।
- **CORE IDEA:** Testing Type হলো Software-কে করা আলাদা আলাদা প্রশ্ন — কাজ করে কি না (**Functional**), কতটা ভালো করে (**Non-functional**), build আর fix ঠিক আছে কি না (**Smoke, Sanity, Retesting, Regression**), অজানা bug আছে কি না (**Exploratory**), আর test-টা কে চালাবে (**Manual** না **Automation**)।
- **WHY A JUNIOR QA CARES:** শুধু "Login কাজ করছে" দেখে Pass দিয়ে দিলে এমন app live চলে যেতে পারে যেটা খুলতে ২৫ সেকেন্ড নেয়, Safari mobile-এ ভাঙে, বা একটা bug fix করতে গিয়ে valid login ভেঙে দেয়। আবার কোন test-টা Manual থাকবে আর কোনটা Automate হবে সেটা না বুঝলে, team অস্থির UI-র পেছনে script ঠিক করতে করতে পুরো sprint-এর সময় নষ্ট করে ফেলে।
- **ROADMAP (7 Ideas):**
  1. **Functional vs Non-Functional Testing (And Level vs Type)** — কাজ করে কি না বনাম কেমনভাবে করে, measurable target কেন লাগে, আর Level বনাম Type-এর পার্থক্য (Bullets 1 & 2)
  2. **Four Non-Functional Types (Performance, Usability, Security, Compatibility)** — Load বনাম Stress, Usability, Security safety rules, আর Compatibility (Bullet 2)
  3. **Smoke vs Sanity Testing** — নতুন build-এর gate check বনাম ছোট fix-এর focused check, আর team convention-এর বাস্তবতা (Bullet 1)
  4. **Retesting vs Regression Testing** — `BUG-101` fix ঠিক হলো কি না বনাম পুরোনো feature ভাঙল কি না (Bullet 1)
  5. **Exploratory Testing (Plan করে ঘুরে দেখা)** — Charter, Time box, আর Notes নিয়ে অজানা bug ও BA/PO question খোঁজা (Bullet 4)
  6. **Manual vs Automation Testing (And Why Beginners Start with Manual)** — মানুষের চোখ ও judgment বনাম script-এর speed, আর শুরুটা কেন Manual দিয়ে হয় (Bullet 3)
  7. **Choosing the Right Type, Automate-vs-Manual Verdict & Flaky Tests** — Login-এর ৬টা test-এর verdict, account reset, আর Flaky test-এর বিপদ (Bullets 3 & 4)

---

## IDEA 1: Functional vs Non-Functional Testing (And Level vs Type)

**a. What it is**
ধরুন, Developer বলল "Login কাজ করছে।" আপনি `rahim@test.com` আর `Pass@123` দিলেন, ঠিকঠাক Dashboard এলো — কিন্তু খুলতে লাগল ২৫ সেকেন্ড! Login তো কাজ করছে, কিন্তু কোনো user কি এতক্ষণ বসে থাকবে? থাকবে না, সে app বন্ধ করে চলে যাবে। তাই Testing-কে সবার আগে দুটো বড় ভাগে ভাগ করা হয়: **Functional Testing** জিজ্ঞেস করে Software **কী কাজ করছে**, আর **Non-Functional Testing** জিজ্ঞেস করে কাজটা **কেমনভাবে করছে**।
- **Formal English definition:** **Functional Testing** checks *what* the system does against specified functional requirements (inputs, outputs, business behavior). **Non-Functional Testing** evaluates *how well* the system performs on quality attributes such as speed, security, usability, and compatibility.

**b. Why it exists**
শুধু Functional check করলে আমরা জানব feature-টা চলে কি না, কিন্তু সেটা real user-এর ব্যবহারের মতো fast, safe, আর সহজ কি না তা জানব না। আবার শুধু Non-functional দেখলে মূল business কাজটাই হয়তো ভুল থাকবে। দুটো মিলে Software-এর পুরো quality-টা cover হয়।

**c. How it works (step by step)**
1. **Functional check:** Requirement-এ যা লেখা আছে, ঠিক সেটা মিলছে কি না দেখবেন (valid input → expected output, invalid input → expected error)।
2. **Non-functional check:** এর জন্য সবসময় একটা **measurable target** (সংখ্যা) লাগে — যেমন "৩ সেকেন্ডের ভেতরে page load হবে" (এটি বোঝানোর example, সব app-এর fixed standard নয়)।
3. **কেন সংখ্যা লাগে?** Requirement-এ যদি শুধু লেখা থাকে `"Login fast হতে হবে"`, তাহলে ৫ সেকেন্ড লাগলে আপনি Pass দেবেন না Fail দেবেন, বলতেই পারবেন না। Clear সংখ্যা থাকলেই clear Pass/Fail decision নেওয়া যায়।
4. **Level vs Type আলাদা রাখবেন:** আগের video-তে (M01 V05) আমরা **Testing Level** শিখেছি (Unit, Integration, System, Acceptance)। মনে রাখবেন: **Level বলে আমরা কোথায় test করছি**, আর **Type বলে কী ধরনের check করছি**।

**d. Worked example (Login Feature)**
- **Functional:** `rahim@test.com` + `Pass@123` → Dashboard এলো (Pass)। `Wrong@999` দিলাম → Error message এলো (Pass)।
- **Non-functional:** Target ছিল ৩ সেকেন্ডের ভেতরে Dashboard load হবে; কিন্তু লাগল ২৫ সেকেন্ড → Non-functional Fail!

**e. In real teams**
Sprint-এর শুরুতে QA আর BA/PO মিলে User Story-তে Functional behavior-এর সাথে Non-functional target-ও (যেমন load time বা browser list) লিখে নেয়, যাতে execution-এর সময় তর্ক না হয়।

**f. Edge cases & gotchas**
- **Gotcha 1 (Vague Non-functional requirement):** `"App should be fast"` দেখলে সাথে সাথে BA/PO-কে জিজ্ঞেস করবেন — "ঠিক কত সেকেন্ডের ভেতরে load হলে Pass ধরব?"
- **Gotcha 2 (Mixing Level and Type):** "System Testing" হলো Level, আর "Performance Testing" হলো Type — আপনি System Level-এ গিয়ে Functional আর Non-functional দুটোই করতে পারেন।

**g. Dev bridge**
Developer হিসেবে আপনার controller ঠিকঠাক `200 OK` আর user JSON ফেরত দিচ্ছে কি না সেটা **Functional**; আর ওই query-টা N+1 problem-এর কারণে ২৫ সেকেন্ড নিচ্ছে কি না সেটা **Non-functional**।

**h. Connects to**
Functional vs Non-functional-এর বড় ছবিটা clear হলো। এবার চলুন Non-functional-এর যে চারটা প্রশ্ন beginner QA-দের সবচেয়ে বেশি কাজে লাগে, সেগুলো দেখি — **Idea 2**।

**i. Quick check**
**Q:** Non-functional testing-এ `"App fast হতে হবে"`-এর বদলে `"৩ সেকেন্ডের ভেতরে load হবে"` লেখা কেন জরুরি?
**Answer:** কারণ measurable target (সংখ্যা) না থাকলে ৫ সেকেন্ড বা ২৫ সেকেন্ডে Pass দেবেন না Fail দেবেন, তার কোনো clear decision নেওয়া যায় না।

---

## IDEA 2: Four Non-Functional Types (Performance, Usability, Security, Compatibility)

**a. What it is**
Non-functional testing-এর ভেতরে আমরা Software-কে মূলত চারটা common প্রশ্ন করি — app কত fast ও চাপ সহ্য করতে পারে (**Performance**), নতুন user-এর জন্য কতটা সহজ (**Usability**), account ও data কতটা safe (**Security**), আর আলাদা browser ও device-এ ঠিক চলে কি না (**Compatibility**)।
- **Formal English definitions:**
  - **Performance Testing:** Evaluates system responsiveness, speed, and stability under expected (**Load Testing**) and beyond-expected (**Stress Testing**) user volumes.
  - **Usability Testing:** Evaluates how easily and intuitively real or new users can learn and operate the software.
  - **Security Testing:** Checks whether the system protects user accounts, credentials, and data against unauthorized access or misuse.
  - **Compatibility Testing:** Checks whether the application works properly across different browsers, devices, OS versions, and screen sizes.

**b. Why it exists**
একজন developer-এর laptop-এ Chrome browser-এ একা বসে Login করলে সব দারুণ দেখাতে পারে। কিন্তু real world-এ একসাথে অনেক user আসে, কেউ mobile Safari-তে ঢোকে, কেউ `Forgot password` খুঁজে পায় না, আবার কেউ বারবার ভুল password দিয়ে account ভাঙার চেষ্টা করে। এই ৪টা check না করলে live-এ গিয়ে বড় damage হয়।

**c. How it works (step by step)**
1. **Performance (Load vs Stress):**
   - **Load Testing:** একসাথে এত user আসবে বলে আমরা **expect** করছি, তখন app ঠিক থাকে কি না।
   - **Stress Testing:** expect-এর চেয়ে **অনেক বেশি** user এলে app কতটা pressure নিতে পারে, আর ঠিক কোথায় গিয়ে ভেঙে পড়ে।
   - *Rule:* নিজের browser-এ ৫টা tab খুলে দিলে load test হয় না — কারণ ৫টা tab মানে অনেক user না! অনেক virtual user বানানোর জন্য আলাদা performance tool লাগে।
2. **Usability:** নতুন একজন user-এর চোখে UI দেখা — button, error message, আর `Forgot password` link-এর মতো জিনিস কোনো গাইড ছাড়াই সহজে খুঁজে পাওয়া যায় কি না।
3. **Security:** Basic auth guardrails check করা (account lock, password masking)। কোনো সন্দেহজনক কিছু চোখে পড়লে নিজে নিজে খোঁচাখুঁচি না করে team-কে জানাবেন। আর **permission ছাড়া কোনো real system-এ কখনো attack করবেন না**, কারণ তাতে real user-এর account আর data-র ক্ষতি হতে পারে।
4. **Compatibility:** একই Login flow Chrome, Firefox, আর mobile (যেমন Safari mobile)-এ চালিয়ে layout ও behavior check করা।

**d. Worked example (Login Feature)**
- **Performance:** Login করতে ২৫ সেকেন্ড লাগছে → speed problem; expect করা user সংখ্যায় load test ও তার চেয়ে বেশি user-এ stress test দরকার।
- **Usability:** একজন নতুন user কি সহজে `Forgot password` link-টা নিজে নিজে খুঁজে পায়?
- **Security:** `Wrong@999` ৫ বার দিলে account lock হয় কি না? Password field-এ টাইপ করলে অক্ষরগুলো dots/asterisks দিয়ে masked থাকে কি না?
- **Compatibility:** Desktop Chrome, Firefox, আর mobile Safari — সব জায়গায় Login form ভেঙে না গিয়ে ঠিকমতো কাজ করে কি না?

**e. In real teams**
Usability, basic Security checks (masking, lockout), আর Compatibility (cross-browser/mobile) Junior QA প্রতিদিনই করে। বড় scale-এর Load/Stress testing ও deep security testing করে dedicated performance/security team বা senior QA, staging environment-এ permission নিয়ে।

**f. Edge cases & gotchas**
- **Gotcha 1 (5 browser tabs ≠ load test):** নিজের laptop-এ কয়েকটা tab খুলে "Load test হয়ে গেছে" বললে interview ও বাস্তব project দুটোতেই বড় ভুল হবে।
- **Gotcha 2 (Unauthorized security probing):** Real live site বা client-এর production-এ অনুমতি ছাড়া SQL injection বা brute-force চালানো সম্পূর্ণ নিষিদ্ধ — সবসময় team-কে জানাতে হবে।

**g. Dev bridge**
Frontend-এ CSS media query বা Safari-র date/autofill bug fix করা হলো **Compatibility**; আর backend-এ rate-limiter বা password hashing হলো **Security**। QA এগুলোর user-facing behavior check করে।

**h. Connects to**
এখন আমরা Functional আর ৪টা Non-functional প্রশ্ন জানি। কিন্তু Developer যখন নতুন একটা build হাতে দেয়, তখন কি সাথে সাথে সব test শুরু করে দেব? না! আগে দেখতে হবে build-টা আদৌ test করার মতো অবস্থায় আছে কি না — সেটাই **Idea 3: Smoke vs Sanity**।

**i. Quick check**
**Q:** Load Testing আর Stress Testing-এর মধ্যে মূল পার্থক্য কী?
**Answer:** Load Testing দেখে যত user একসাথে আসবে বলে আমরা expect করছি তখন app ঠিক থাকে কি না; আর Stress Testing দেখে expect-এর চেয়ে অনেক বেশি user এলে app কতটা pressure নিতে পারে এবং কোথায় গিয়ে ভেঙে পড়ে।

---

## IDEA 3: Build & Fix Gate Checks — Smoke vs Sanity Testing

**a. What it is**
Developer নতুন build পাঠালেই আমরা ৫০টা test case নিয়ে বসে পড়ি না। আগে ছোট দুটো gate check করি: **Smoke Testing** দেখে নতুন build-টা আদৌ test করার মতো অবস্থায় আছে কি না, আর **Sanity Testing** ছোট একটা fix এলে শুধু ওই fix আর তার আশেপাশের জায়গাটা ভালো করে দেখে নেয়।
- **Formal English definitions:**
  - **Smoke Testing:** A shallow, wide initial check on a new build to verify that the most critical functions work so the build is stable enough for further testing.
  - **Sanity Testing:** A narrow, focused check on a specific bug fix or small change (and its immediate area) to confirm it works before running deeper testing.

**b. Why it exists**
ধরুন, নতুন একটা build এলো, আর সেখানে Login-ই কাজ করছে না। এখন আপনি যদি পুরো ২৫টা test case ধরে একটার পর একটা চালাতে বসেন, তাহলে পুরো সময়টাই নষ্ট হবে! Smoke Testing শুরুতেই ভাঙা build-কে gate-এ আটকে reject করে দেয়। আর Sanity Testing একটা ছোট fix এলে পুরো suite না চালিয়ে দ্রুত দেখে নেয় fix-টা ঠিকমতো কাজ করছে কি না।

**c. How it works (step by step)**
1. **Smoke Testing (নতুন build-এর gate):**
   - সব main feature অল্প অল্প করে (wide & shallow) check করবেন।
   - সব critical flow Pass হলে → **Full testing শুরু**।
   - একটা main flow-ও ভাঙলে → **Build reject**, সরাসরি Developer-এর কাছে ফেরত।
2. **Sanity Testing (ছোট fix-এর gate):**
   - শুধু যে জায়গাটা fix হয়েছে আর তার আশেপাশের অংশটা (narrow & focused) দ্রুত ভালো করে দেখবেন।
   - ঠিক থাকলে → **এগোই** (পরের testing-এ যাই)।
   - এখনো ভাঙা থাকলে → **Developer-এর কাছে ফেরত**।
3. **Team Convention Rule:** খেয়াল করবেন, বাস্তবে Smoke আর Sanity-র exact মানে সব team-এ একটু আলাদা হতে পারে। তাই নতুন কোনো team-এ ঢুকে প্রথম সপ্তাহেই তাদের convention জিজ্ঞেস করে নেবেন — নইলে আপনি এক জিনিস বুঝবেন আর team আরেক জিনিস।

**d. Worked example (Login Feature)**
- **Smoke on new build:** ৩টা quick check — (1) App খোলে? (2) `rahim@test.com` + `Pass@123` দিয়ে Login হয়? (3) Logout হয়? তিনটাই Pass করলে full testing শুরু; Login-ই না হলে build reject!
- **Sanity on fix build:** Developer বলল ৫ বার ভুলে account lock-এর fix পাঠিয়েছে → আপনি দ্রুত শুধু ওই lock behavior-টা check করবেন। না হলে সাথে সাথে Developer-এ ফেরত।

**e. In real teams**
নতুন build QA environment-এ deploy হওয়ার সাথে সাথে QA (অথবা automated smoke suite) ৫–১৫ মিনিটের Smoke check চালায়। আর Sprint চলাকালীন ছোট hotfix বা bug-fix build এলে QA দ্রুত Sanity চালায়।

**f. Edge cases & gotchas**
- **Gotcha 1 (Mixing Smoke and Sanity):** মনে রাখার সহজ সূত্র: **Smoke = নতুন build, wide & shallow** (সব main জিনিস একটু একটু); **Sanity = ছোট fix, narrow & focused** (শুধু ওই fix আর আশেপাশে)।
- **Gotcha 2 (Arguing textbook words with your team):** কোনো company যদি দুটোকেই "Sanity" বা "Build check" বলে, তর্ক না করে তাদের convention মেনে কাজ করবেন।

**g. Dev bridge**
CI pipeline-এ deployment-এর পর health-check endpoint আর main login route ping করে build green কি না দেখাটা Developer-এর **Smoke** check-এর মতো; আর একটা ছোট PR merge করার পর শুধু ওই feature-টা locally চালিয়ে দেখাটা **Sanity**-র মতো।

**h. Connects to**
ধরুন, নতুন fix build-এ Sanity পাস করল। এখন আমরা formally check করব আমাদের আগের bug-টা সত্যিই fix হয়েছে কি না, আর এই fix-এর কারণে পুরোনো কোনো feature ভেঙে গেল কি না — সেটাই **Idea 4: Retesting vs Regression**।

**i. Quick check**
**Q:** নতুন build-এ Login-ই যদি না হয়, তাহলে Smoke Testing-এ আপনার পরের step কী হবে?
**Answer:** Build-টা reject করে Developer-এর কাছে ফেরত পাঠাতে হবে; Login না হলে বাকি ২৫টা test case চালিয়ে সময় নষ্ট করার কোনো মানে নেই।

---

## IDEA 4: Bug Fix Verification — Retesting vs Regression Testing

**a. What it is**
Developer যখন একটা bug fix করে নতুন build দেয়, তখন QA-কে দুটো আলাদা প্রশ্ন করতে হয়: **(1) আগের bug-টা সত্যিই ঠিক হয়েছে কি না?** — এটাই **Retesting**। আর **(2) এই fix-এর কারণে app-এর অন্য কোনো পুরোনো feature ভেঙে গেল কি না?** — এটাই **Regression Testing**।
- **Formal English definitions:**
  - **Retesting (Confirmation Testing):** Re-executing the exact test case(s) that previously failed, using the same steps and test data, to confirm that the reported defect has been fixed.
  - **Regression Testing:** Re-running existing test cases on unchanged areas of the application to confirm that a code change or bug fix has not introduced new defects into previously working features.

**b. Why it exists**
শুধু Retest করে থেমে গেলে একটা বড় ফাঁদ তৈরি হয়: ধরুন, Developer account lock ঠিক করতে গিয়ে auth logic বদলাল — তাতে ৫ বার ভুলে lock তো ঠিক হলো, কিন্তু valid login বা `Forgot password` ভেঙে গেল! আপনি শুধু Retest করে bug Close করে দিলে ওই ভাঙা feature কেউ টেরই পাবে না। তাই **দুটোই করতে হয়**।

**c. How it works (step by step)**
পুরো flow-টা ৪টা ordered step-এ চলে:
1. **Bug পাওয়া গেল:** আপনি bug report লিখলেন — exact **steps** আর **data** সহ।
2. **Fix + নতুন build:** Developer code fix করে নতুন build deploy করল।
3. **Retesting:** যে test-টা আগে Fail করেছিল, ঠিক সেটাই আবার চালাবেন — **একই steps, একই data**। কেন একই data? কারণ data বদলে দিলে আপনি আর একই bug check করছেন না! Pass করলে bug-টার status **Closed** করবেন।
4. **Regression Testing:** এবার আশেপাশের ও আগের সব working feature আবার check করবেন — দেখবেন fix-টার side effect-এ অন্য কিছু ভেঙেছে কি না।

**d. Worked example (Login Feature — `BUG-101`)**
- **Step 1 (Bug):** `BUG-101` — `rahim@test.com` দিয়ে `Wrong@999` ৫ বার দেওয়ার পরও account lock হয়নি। Steps ও data ticket-এ লেখা আছে।
- **Step 2 (Fix):** Developer lock logic fix করে নতুন build দিল।
- **Step 3 (Retest):** ঠিক একই steps ও একই data — `rahim@test.com` + `Wrong@999` ৫ বার দিলাম। Account lock হলো! → `BUG-101` **Closed**।
- **Step 4 (Regression):** এবার check করলাম: (1) Valid login (`rahim@test.com` + `Pass@123` reset-এর পর), (2) Logout, (3) `Forgot password`, এবং (4) অন্য একজন user-এর login — সব ঠিক আছে কি না।

**e. In real teams**
প্রতিটা bug ticket "Ready for QA" column-এ এলেই QA প্রথমে **Retesting** করে ticket Close বা Reopen করে। তারপর release-এর আগে বা major fix-এর পর **Regression** suite (manual বা automated) চালানো হয়।

**f. Edge cases & gotchas**
- **Gotcha 1 (Changing test data during Retesting):** `BUG-101` হয়েছিল `Wrong@999` ৫ বার দিয়ে; Retest-এ গিয়ে নতুন অদ্ভুত data দিয়ে check করলে মূল bug ঠিকমতো confirm হয় না।
- **Gotcha 2 (Stopping after Retest):** Bug Close করাই কাজ শেষ না — অন্তত related feature-গুলোতে quick Regression চালাতেই হবে।
- **Gotcha 3 (Retesting = passed tests?):** না! Retesting হয় শুধু **আগে Fail করা** test-এ; আর Regression হয় **আগে Pass করা** পুরোনো feature-গুলোতে।

**g. Dev bridge**
Developer হিসেবে আপনি একটা bug fix করে আগে সেই bug-এর failing unit test-টা green করেন (**Retesting**), তারপর পুরো test suite চালান যেন অন্য কোনো module ভেঙে না যায় (**Regression**)।

**h. Connects to**
Smoke, Sanity, Retesting, Regression — এগুলো সবই হলো আগে থেকে জানা বা লেখা test। কিন্তু যেসব অজানা bug কোনো script বা test case-এ লেখাই নেই, সেগুলো কীভাবে ধরব? সেটাই **Idea 5: Exploratory Testing**।

**i. Quick check**
**Q:** Retesting করার সময় আগের ঠিক একই steps আর একই data কেন দিতে হয়?
**Answer:** কারণ steps বা data বদলে দিলে আপনি আর আগের সেই exact bug-টা ঠিক হয়েছে কি না তা confirm করতে পারবেন না।

---

## IDEA 5: Exploratory Testing — Plan করে ঘুরে দেখা

**a. What it is**
এতক্ষণ আমরা আগে থেকে লেখা test case দেখলাম। কিন্তু **Exploratory Testing**-এ আমরা app-টা ঘুরতে ঘুরতে শিখি, আর সাথে সাথে মাথায় আসা নতুন নতুন test ভেবে চালাই। তবে একটা কথা খুব ভালো করে খেয়াল করবেন: এটা যা খুশি এলোমেলো click করা না — এটা **plan করে ঘুরে দেখা**।
- **Formal English definition:** **Exploratory Testing** is an approach to testing where the tester simultaneously learns about the software, designs tests, and executes them in real time, guided by a clear charter and time box.

**b. Why it exists**
আগে থেকে লেখা Test Case সব সময় চেনা path-গুলো check করে। কিন্তু real user-রা এমন অদ্ভুত কাজ করে যা কেউ আগে ভাবেনি — যেমন email-এর শেষে ভুলে একটা space রেখে দেওয়া, বা uppercase email টাইপ করা। এই ধরনের অজানা edge case আর hidden bug সবচেয়ে ভালো ধরা পড়ে Exploratory Testing-এ।

**c. How it works (step by step)**
Exploratory Testing-কে structured রাখতে ৩টা জিনিস অবশ্যই লাগে:
1. **Charter (এক লাইনে goal):** Session শুরু করার আগে এক লাইনে লিখে নেবেন আজ ঠিক কী explore করবেন। Goal না থাকলে অনেকক্ষণ ঘুরেও শেষে বুঝবেন না কী check করলেন।
2. **Time box (সময় ঠিক করে নেওয়া):** একটা fixed সময় ধরে নেবেন — যেমন **৩০ মিনিট** (example)। এতে focus থাকে, আর সারা দিন এক পেজেই আটকে থাকতে হয় না।
3. **Notes (লিখে রাখা):** আপনি ঠিক কী কী input দিলেন, কোন steps করলেন, আর app কী দেখাল — সব সাথে সাথে note করে রাখবেন। Notes না রাখলে পরে কোনো bug পেলে সেটা Developer-কে আর আবার দেখাতে (reproduce করতে) পারবেন না!

**d. Worked example (Login Feature)**
- **Charter:** `"অদ্ভুত input দিয়ে Login দেখব।"`
- **Time box:** ৩০ মিনিট।
- **Notes ও findings:**
  - `rahim@test.com ` (email-এর শেষে একটা space) দিয়ে Login করলাম → কী হলো লিখে রাখলাম।
  - `RAHIM@TEST.COM` (uppercase email) দিয়ে Login করলাম → কী হলো লিখে রাখলাম।
- **Question vs Bug Rule:** ধরুন Requirement-এ email-এর trailing space বা uppercase নিয়ে কিছুই লেখা নেই। তখন সেটা সাথে সাথে Bug বলে ঝগড়া করবেন না — ওটা **BA বা PO-কে করার মতো একটা question** হিসেবে note করবেন!

**e. In real teams**
Formal Test Case execution শেষ হওয়ার পর, অথবা নতুন feature হাতে আসার পর QA-রা ৩০–৪৫ মিনিটের focused exploratory session চালায় এবং notes-গুলো Jira comment বা team doc-এ share করে।

**f. Edge cases & gotchas**
- **Gotcha 1 (Random clicking without Charter or Notes):** Charter ছাড়া ঘুরলে coverage অগোছালো হয়; আর Notes ছাড়া bug পেলে Developer বলবে "আমার এখানে তো হচ্ছে না", তখন আপনি steps মনে করতে পারবেন না।
- **Gotcha 2 (Calling every surprise a Bug):** Requirement-এ কিছু বলা না থাকলে আগে BA/PO-কে জিজ্ঞেস করবেন expected behavior কী — তারপর confirm হলে তবেই Bug report করবেন।

**g. Dev bridge**
একটা নতুন API বা library ব্যবহার করার আগে Developer যেমন sandbox-এ ১৫–৩০ মিনিট একটু নেড়েচেড়ে edge case-গুলো বোঝে আর নোট রাখে, QA-র Exploratory Testing-ও ঠিক তেমনই structured curiosity।

**h. Connects to**
আমাদের সব Testing Type (Functional, Non-functional, Smoke, Sanity, Retest, Regression, Exploratory) clear হয়ে গেল। এখন বড় প্রশ্ন: এই test-গুলো **কে চালাবে — মানুষ নাকি tool?** সেটাই **Idea 6: Manual vs Automation Testing**।

**i. Quick check**
**Q:** Exploratory Testing করার সময় Requirement-এ লেখা নেই এমন অদ্ভুত কোনো behavior দেখলে প্রথমে কী করবেন?
**Answer:** সাথে সাথে Bug বলে declare না করে, behavior-টা Notes-এ লিখে BA বা PO-কে question হিসেবে জিজ্ঞেস করবেন যে expected behavior কী হওয়া উচিত।

---

## IDEA 6: Manual vs Automation Testing (And Why Beginners Start with Manual)

**a. What it is**
Testing Type বলে *কী* check করব; আর **Manual vs Automation** বলে test-টা *কে* চালাবে। **Manual Testing**-এ মানুষ নিজের হাতে app চালিয়ে চোখে দেখে Pass/Fail বোঝে। আর **Automation Testing**-এ tool বা script নিজে নিজে test চালায় এবং Pass বা Fail report দেয়।
- **Formal English definitions:**
  - **Manual Testing:** Test execution performed directly by a human tester interacting with the application, relying on human observation and judgment.
  - **Automation Testing:** Using software tools and scripts to execute predefined test cases automatically, compare actual outcomes with expected outcomes, and report Pass/Fail.

**b. Why it exists**
প্রতিটা release-এ একই ১০০টা regression check মানুষের হাতে বারবার করা খুব slow আর বোরিং — এখানে ভুল হওয়ার chance-ও বাড়ে। আবার মানুষের চোখ আর judgment ছাড়া layout, readability, বা নতুন অজানা bug কোনো script ধরতে পারে না। তাই দুটোই দরকার — প্রতিটার আলাদা জায়গা আছে।

**c. How it works (step by step)**
1. **Manual Testing কোথায় সেরা ও তার minus point:**
   - **সেরা:** যেখানে চোখে দেখে বুঝতে হয় — যেমন error message পড়তে পরিষ্কার কি না, layout ঠিক আছে কি না, Exploratory testing, আর যে feature এখনো বারবার বদলাচ্ছে।
   - **Minus point:** একই কাজ বারবার হাতে করা slow আর বোরিং।
2. **Automation Testing কোথায় সেরা ও তার খরচ:**
   - **সেরা:** যে stable কাজ বারবার (প্রতি build বা প্রতি release-এ) চালাতে হয়।
   - **খরচ:** UI বদলালে script ভেঙে যায়; তখন script ঠিক করতে আবার সময় আর খরচ লাগে (maintenance cost)।
3. **মূল সত্য:** মনে রাখবেন, **Automation মানুষের জায়গা নেয় না।** সে শুধু বোরিং, বারবারের কাজটা নেয় — মানুষের judgment কিন্তু মানুষের কাছেই থাকে।
4. **কেন Beginners আগে Manual Testing শেখে?** (Curriculum core point!)
   - Automation script তো নিজে থেকে বোঝে না *কী* test করতে হবে, কোন edge case-এ bug লুকাবে, বা কোনটা real bug আর কোনটা requirement question!
   - আগে Manual Testing দিয়ে QA mindset, requirement পড়া, test design, আর bug reporting শক্ত না করলে, আপনি Automation লিখলেও ভুল জিনিস assert করবেন বা আসল bug miss করবেন। তাই ভিত্তিটা শুরু হয় Manual দিয়েই।

**d. Worked example (Login Feature)**
- Error message `"Invalid credentials"` user-এর কাছে পড়তে পরিষ্কার কি না আর লাল রঙ ঠিক জায়গায় দেখাচ্ছে কি না → **Manual** (চোখ আর judgment লাগে)।
- প্রতিটা নতুন build এলেই `rahim@test.com` + `Pass@123` দিয়ে Dashboard আসে কি না check করা → **Automation** (stable, বারবার লাগে)।

**e. In real teams**
প্রায় সব real QA team-ই **hybrid** ভাবে কাজ করে: নতুন feature, exploratory, ও usability চলে **Manual**-এ; আর stable smoke ও regression চলে **Automation**-এ। Junior QA-রা শুরু করে Manual দিয়ে, তারপর core QA skill পাকাপোক্ত করে Automation শেখে।

**f. Edge cases & gotchas**
- **Gotcha 1 ("100% Automation is the goal"):** বাস্তবে 100% automation সম্ভব না এবং দরকারও না — usability, visual feel, আর exploratory সবসময় মানুষকেই দেখতে হয়।
- **Gotcha 2 (Jumping straight to Automation tools without QA basics):** শুধু script চালাতে জানলেই ভালো QA হওয়া যায় না; কী test করতে হবে সেই judgment আসে Manual QA foundation থেকে।

**g. Dev bridge**
Code-এ আপনি repetitive unit/integration check CI-তে Automate করেন, কিন্তু নতুন PR-এর code readability আর architecture decision-এর জন্য তো human Code Review-ই লাগে। Manual vs Automation-ও ঠিক একই balance।

**h. Connects to**
Manual আর Automation-এর শক্তি ও minus point বুঝলাম। এবার চলুন আমাদের Login feature-এর ৬টা real test নিয়ে হাতে-কলমে decision নিই কোনটা Automate হবে আর কোনটা Manual, আর সাথে চিনে নিই **Flaky Test**-কে — **Idea 7**।

**i. Quick check**
**Q:** Beginner QA-দের আগে Manual Testing শেখা কেন জরুরি?
**Answer:** কারণ Automation শুধু আগে থেকে বলে দেওয়া কাজটা বারবার চালায়; কিন্তু কী test করতে হবে, edge case কোথায়, আর কোনটা real bug সেই QA mindset ও judgment তৈরি হয় Manual Testing দিয়ে।

---

## IDEA 7: Choosing the Right Type, Automate-vs-Manual Verdict & Flaky Tests

**a. What it is**
বাস্তব project-এ সবচেয়ে জরুরি skill হলো **সঠিক decision নেওয়া**: (1) একটা feature দেখেই ঠিক করা কোন **Testing Type** লাগবে, এবং (2) কোন test-টা **Automate** করব আর কোনটা **Manual** রাখব — সাথে Automation suite-এ **Flaky Test** জমতে না দেওয়া।
- **Formal English definition:** **Flaky Test** — an automated test that sometimes passes and sometimes fails on the exact same code without any change in the application, eroding team trust in test results.

**b. Why it exists**
একই Login feature-এ আপনি যদি সব check-কে এক কাতারে ফেলেন, তাহলে কী test করবেন আর কী automate করবেন তা গুলিয়ে যাবে। আর Automation-এ যদি অস্থির feature ঢুকিয়ে দেন বা Flaky Test ফেলে রাখেন, তাহলে প্রতিদিন script ঠিক করতে সময় নষ্ট হবে, আর একসময় team কোনো Fail-কেই আর বিশ্বাস করবে না — তাতে real bug-ও চোখ এড়িয়ে যাবে!

**c. How it works (step by step)**
1. **Testing Type বেছে নেওয়ার সহজ নিয়ম:** নিজেকে জিজ্ঞেস করুন আপনার **প্রশ্নটা কী?**
   - কাজ করে কি না? → **Functional**
   - Speed / চাপ? → **Performance** · সহজ? → **Usability** · safe? → **Security** · অন্য browser/mobile? → **Compatibility**
   - নতুন build test করার মতো? → **Smoke** · ছোট fix ঠিক? → **Sanity**
   - আগের bug fix হলো? → **Retesting** · অন্য কিছু ভাঙল? → **Regression**
   - অজানা bug খুঁজব? → **Exploratory**
2. **Automate vs Manual বেছে নেওয়ার নিয়ম:**
   - **Stable + বারবার চলে** (প্রতি build/release-এ) → **Automate**।
   - **মানুষের judgment লাগে / Exploratory / Feature এখনো বদলাচ্ছে** → **Manual**।
3. **Test Data Cleanup (Reset) ও Flaky Test Rule:**
   - যে automated test app-এর state বদলে দেয় (যেমন account lock করে ফেলে), test শেষ হলে **account reset** করতে হবে — নইলে পরের run-এ account আগে থেকেই lock থাকবে এবং test Fail করবে!
   - কোনো test যদি কখনো Pass আর কখনো Fail করে (**Flaky Test**), ওটা ফেলে রাখবেন না — ঠিক করে ফেলবেন।

**d. Worked example (Login-এর ৬টা Test — Automate না Manual?)**
1. **সঠিক login (`rahim@test.com` + `Pass@123`)** → **Automate** (কারণ প্রতিটা build-এ এটা লাগে)।
2. **ভুল password-এ error (`Wrong@999`)** → **Automate** (কারণ এটা stable, আর বারবার চলে)।
3. **পাঁচবার ভুল দিলে account lock** → **Automate** *(তবে test-এর পর account reset করতে হবে, নইলে পরের বার চালানোর সময় account আগে থেকেই lock থাকবে!)*
4. **Error message পড়তে পরিষ্কার কি না** → **Manual** (কারণ এখানে মানুষের judgment লাগে)।
5. **অদ্ভুত input দিয়ে ঘুরে দেখা** → **Manual** (কারণ এটা exploratory)।
6. **নতুন `"Login with Google"` (এখনো বানানো হচ্ছে)** → **Manual আপাতত** (stable হলে তখন automate করব, নইলে প্রতিদিন script ঠিক করতেই সময় চলে যাবে)।

**e. In real teams**
Sprint planning বা Test strategy meeting-এ QA lead আর team মিলে ঠিক করে নতুন story-র কোন test-গুলো Manual থাকবে আর কোন stable critical path-গুলো Automation backlog-এ যাবে। আর CI pipeline-এ কোনো Flaky test ধরা পড়লেই দ্রুত fix বা quarantine করা হয়।

**f. Edge cases & gotchas**
- **Gotcha 1 (Automating an under-development UI):** `"Login with Google"` এখনো বদলাচ্ছে — এখনই automate করলে প্রতি সপ্তাহে locator ভাঙবে। আগে stable হতে দিন, তারপর automate করুন।
- **Gotcha 2 (Forgetting account reset in lock test):** ৫ বার ভুলের test-এর পর state reset না করলে পরের build-এ test-টা নিজেই নিজের জন্য false failure (flaky behavior) তৈরি করবে।
- **Gotcha 3 (Ignoring Flaky Tests):** "ওটা মাঝে মাঝে এমনিই Fail করে, বাদ দিন" — এই অভ্যাস শুরু হলেই team-এর automation-এর ওপর বিশ্বাস শেষ হয়ে যায়, আর আসল bug production-এ চলে যায়।

**g. Dev bridge**
যে developer-এর CI suite-এ ৩টা flaky unit test পড়ে থাকে, কিছুদিন পর কেউ আর red build দেখে না — সবাই শুধু "Re-run jobs" click করে। QA automation-এ Flaky Test ঠিক সেই একই বিপদ ডেকে আনে।

**h. Connects to**
আমাদের ৭টা core idea শেষ! এবার চলুন পুরো picture-টা এক নজরে **Mental Model Diagram**-এ দেখি, তারপর **Walkthrough Demo**-তে আমাদের Login app-এর ১০টা check একে একে সঠিক Testing Type-এর সাথে match করি।

**i. Quick check**
**Q:** `"Login with Google"` feature-টা এখনো বানানো হচ্ছে এবং UI বদলাচ্ছে — এটা এখনই Automate না করে Manual রাখা ভালো কেন?
**Answer:** কারণ UI বারবার বদলালে automation script প্রতিদিন ভেঙে যাবে, আর script ঠিক করতেই পুরো সময় চলে যাবে; তাই feature-টা stable হলে তারপর Automate করা ভালো।

---

## MENTAL MODEL DIAGRAM (Max 12 Lines)

```text
               ONE FEATURE (Login) — TESTING TYPE = QUESTION WE ASK
                                       │
     ┌──────────────────┬──────────────┴──────────────┬───────────────────┐
     ▼                  ▼                             ▼                   ▼
 কাজ করে?          কেমনভাবে করে?                 Build ও Fix ঠিক?     অজানা Bug?
 Functional        Non-Functional (target!)      - Smoke (new build)  Exploratory
 (Req. check)      - Performance (Load/Stress)   - Sanity (small fix) (Charter +
                   - Usability  - Security       - Retest (same bug)   Time box +
                   - Compatibility               - Regression (rest)   Notes)
                                       │
              WHO RUNS IT?  Manual (judgment, changing UI, exploratory)
                                vs  Automation (stable, repetitive; fix flaky!)
```

---

## WALKTHROUGH DEMO (Match 10 Sample Checks to the Right Testing Type)

*(Curriculum Walkthrough: Match 10 sample features/checks to the right testing type — সবগুলোই আমাদের একটাই **Login** feature-এর ওপর, যেভাবে video-তে Slide 9 ও Slide 10-এ demo করা হয়েছে।)*

### Part 1 — প্রথম ৫টা Check (Slide 9)
1. **Check 1:** নতুন build এসেছে — App খোলে, login হয়, আর logout হয় কি না দ্রুত দেখে নেওয়া।
   - **Testing Type:** **Smoke Testing**
   - **কেন:** নতুন build-টা আদৌ full testing করার মতো অবস্থায় আছে কি না, সেই gate check করছি।
2. **Check 2:** ভুল password `Wrong@999` দিলে error message আসে কি না।
   - **Testing Type:** **Functional Testing**
   - **কেন:** Requirement অনুযায়ী মূল কাজটা ঠিকমতো হচ্ছে কি না, সেটাই দেখছি।
3. **Check 3:** `rahim@test.com` + `Pass@123` দিয়ে Login খুলতে ২৫ সেকেন্ড লাগছে।
   - **Testing Type:** **Performance Testing**
   - **কেন:** এখানে প্রশ্নটা কাজ হওয়া নিয়ে না, **speed** নিয়ে।
4. **Check 4:** Safari mobile-এ Login ঠিকমতো কাজ করে কি না।
   - **Testing Type:** **Compatibility Testing**
   - **কেন:** এখানে browser আর device বদলে behavior check করছি।
5. **Check 5:** একজন নতুন user কি `Forgot password` link-টা সহজে নিজে নিজে খুঁজে পায়?
   - **Testing Type:** **Usability Testing**
   - **কেন:** User-এর কাছে জিনিসটা ব্যবহার করা কতটা সহজ, সেটাই দেখছি।

### Part 2 — পরের ৫টা Check (Slide 10)
6. **Check 6:** পাঁচবার ভুল password দিলে account lock হয় কি না, আর password field masked কি না।
   - **Testing Type:** **Security Testing**
   - **কেন:** User-এর account আর password safe থাকছে কি না, সেটাই প্রশ্ন।
7. **Check 7:** Account lock-এর ছোট fix এলো — শুধু ওই fix-টা তাড়াতাড়ি ভালো করে দেখে নেওয়া।
   - **Testing Type:** **Sanity Testing**
   - **কেন:** পুরো app না দেখে শুধু ওই ছোট fix-টা ঠিক কাজ করছে কি না দ্রুত check করছি।
8. **Check 8:** `BUG-101`-এর ঠিক একই steps আর একই data (`Wrong@999` ৫ বার) আবার চালিয়ে দেখা।
   - **Testing Type:** **Retesting**
   - **কেন:** আগে Fail করা সেই exact bug-টা সত্যিই fix হয়েছে কি না confirm করছি।
9. **Check 9:** Fix-এর পর valid login, logout, আর `Forgot password` আবার চালিয়ে দেখা।
   - **Testing Type:** **Regression Testing**
   - **কেন:** নতুন fix-এর কারণে পুরোনো কোনো working feature ভেঙে গেল কি না, সেটা check করছি।
10. **Check 10:** Email-এ শেষে space আর uppercase letter দিয়ে charter ধরে ৩০ মিনিট ঘুরে দেখা।
    - **Testing Type:** **Exploratory Testing**
    - **কেন:** আগে থেকে লেখা script ছাড়াই charter, time box, আর notes নিয়ে অজানা edge case খুঁজছি।

> **Key Takeaway:** খেয়াল করবেন — feature কিন্তু একটাই (**Login**)! শুধু আমাদের **প্রশ্নটা আলাদা**, তাই **Testing Type-ও আলাদা**।

---

## GLOSSARY

| English Term | One Easy Bangla Line |
|---|---|
| **Functional Testing** | Software কী কাজ করছে — Requirement-এ যা লেখা আছে তা ঠিকমতো হচ্ছে কি না দেখা। |
| **Non-Functional Testing** | কাজটা কেমনভাবে করছে — speed, safety, usability, আর compatibility (measurable target সহ)। |
| **Performance Testing** | অনেক user একসাথে এলে app কত fast থাকে আর টিকে থাকে কি না (Load ও Stress)। |
| **Load Testing** | একসাথে যত user আসবে বলে expect করছি, তখন app ঠিক থাকে কি না দেখা। |
| **Stress Testing** | Expect-এর চেয়ে অনেক বেশি user এলে app কতটা pressure নিতে পারে আর কোথায় ভাঙে। |
| **Usability Testing** | নতুন user কোনো help ছাড়াই app-টা সহজে বুঝতে ও ব্যবহার করতে পারে কি না। |
| **Security Testing** | Account আর password safe আছে কি না (যেমন 5 wrong attempts lock, masked password)। |
| **Compatibility Testing** | আলাদা আলাদা browser আর device-এ (Chrome, Firefox, Safari mobile) app ঠিক চলে কি না। |
| **Smoke Testing** | নতুন build এলে সব main জিনিস অল্প অল্প দেখে নেওয়া — build-টা test করার মতো আছে কি না। |
| **Sanity Testing** | ছোট একটা fix এলে শুধু ওই fix আর তার আশেপাশে দ্রুত ভালো করে দেখা। |
| **Retesting** | আগে Fail করা test-টা ঠিক একই steps ও একই data দিয়ে আবার চালিয়ে bug fix confirm করা। |
| **Regression Testing** | নতুন fix বা change-এর কারণে পুরোনো কোনো working feature ভেঙে গেল কি না দেখা। |
| **Exploratory Testing** | Charter, Time box, আর Notes নিয়ে plan করে ঘুরে দেখা আর সাথে সাথে নতুন test ভাবা। |
| **Manual Testing** | মানুষ নিজের হাতে app চালিয়ে চোখ আর judgment দিয়ে test করা। |
| **Automation Testing** | Tool বা script দিয়ে stable ও বারবারের test নিজে নিজে চালানো। |
| **Flaky Test** | যে automated test একই code-এ কখনো Pass করে, কখনো Fail করে — যা team-এর বিশ্বাস নষ্ট করে। |

---

## MEMORY HOOKS (One Line per Idea to Recall on Camera)

1. **Functional vs Non-functional:** "Functional বলে কাজ করে কি না, Non-functional বলে কেমনভাবে করে — আর Level বলে কোথায়, Type বলে কী ধরনের।"
2. **4 Non-functional Types:** "Performance (speed/চাপ), Usability (সহজ), Security (safe), Compatibility (সব browser/device) — আর ৫টা tab মানে load test না।"
3. **Smoke vs Sanity:** "Smoke দেখে নতুন build test করার মতো আছে কি না; Sanity দেখে ছোট fix-টা ঠিকমতো কাজ করছে কি না।"
4. **Retest vs Regression:** "Retest দেখে bug-টা ঠিক হলো কি না (একই steps, একই data); Regression দেখে বাকি সব ঠিক আছে কি না।"
5. **Exploratory:** "Exploratory = যা খুশি click না, plan করে ঘুরে দেখা — Charter + Time box + Notes।"
6. **Manual vs Automation:** "Automation মানুষের জায়গা নেয় না — বোরিং, বারবারের কাজটা নেয়; মানুষের judgment মানুষের কাছেই থাকে।"
7. **Automate or Manual + Flaky:** "Stable + বারবার = Automate; judgment + বদলাতে থাকা feature = Manual — আর Flaky test ফেলে রাখবেন না।"
