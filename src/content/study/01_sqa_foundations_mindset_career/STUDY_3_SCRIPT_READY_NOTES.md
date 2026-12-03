# STUDY 3 — SCRIPT-READY NOTES: M01 V01 — SQA Foundations: Mindset, Career & Junior QA Daily Life

> **Quick Notes & Cheat Sheet — 100% aligned with locked `script.ts` (`01_sqa_foundations_mindset_career`).**
> Every story, analogy, number, role, tool, and walkthrough finding below matches `STUDY_1_DEEP_DIVE.md`, `STUDY_2_TEACHING_PACK.md`, and the 10-slide deck. Zero unverified stats or salary claims.

---

## 1. Chosen Story & Running Example

- **Opening True Story (Slide 2 — Why SQA Exists):**
  - **Event:** **NASA Mars Climate Orbiter** (**১৯৯৯**)
  - **Bug:** এক team হিসেব করেছিল **Pound-force seconds**-এ, আরেক team করেছিল **Newton-seconds**-এ।
  - **Numbers:** Unit gap প্রায় **৪.৪৫ গুণ** → Spacecraft ভুল path-এ চলে গেল → পুরো mission শেষ → **৩২৭ মিলিয়ন ডলার** নষ্ট।
  - **Takeaway:** **ছোট ভুল, অনেক বড় loss** — শুরুতেই দুই team-এর unit মিলিয়ে দেখলে এত বড় loss হতো না; ঠিক এখানেই QA দরকার।
- **Core Analogy (Slide 4 — রান্নাঘরের গল্প / Kitchen Story):**
  - **QA = Prevent:** রান্নার সময়ই নিয়মগুলো ঠিক রাখা, যাতে ভুলটা তৈরিই না হয়।
  - **QC = Inspect:** রান্না শেষে খাবারটা menu-র সাথে মিলিয়ে দেখা।
  - **Testing = Find:** সত্যি সত্যি চেখে দেখা — `"লবণ বেশি"` নাকি `"ঠান্ডা"`।
- **Running App Examples (consistent across Slides 5, 8, 9):**
  - **Mindset examples (Slide 5):** `"Payment fail হলে কি টাকা কাটবে?"`, `"Email field-এ শুধু space দিলে কী হবে?"`, `"Pay button দুইবার click করলে কী হবে?"`, button `২px` সরে আছে, price-এ `৳` sign নেই, heading-এ typo।
  - **Junior QA 5-Step Day (Slide 8 — Login Flow):**
    - Requirement question: `"একই Email দিয়ে Password ও Google Login করলে কী হবে?"`
    - Test cases: `Valid email + password`, `Wrong password`, `Empty field`
    - Execution: **Expected** = `Login success` vs **Actual** = `Error 500`
    - Bug ticket: `"Valid email-এও login fail"` (`Steps`, `Expected`, `Actual`, `Severity: High`)
    - Fix check: `Bug #12 retest` (PASS) + `Regression` (PASS); ঠিক না হলে আবার report।
  - **Walkthrough Demo (Slide 9 — `"Create account"` Sign Up Page):** Email field, Password (`MyPass123`), `Forgot Password?` link, `Sign Up` button, `Error 0x0045`।

---

## 2. Core Definitions & Rules

- **What Is SQA (3 Core Ideas — Slide 3):**
  - QA শুধু bug খোঁজে না, QA **bug আটকায়**।
  1. **Prevent defects:** ভুলটা user-এর কাছে পৌঁছানোর আগেই ধরে ফেলা (user-এর হাতে bug গেলে product-এর নাম খারাপ হয় ও fix করা ঝামেলার)।
  2. **Follow quality standards:** প্রতিটা step-এ rule আর checklist follow করা, যাতে শুধু মনে রাখার ওপর ভরসা করে কোনো step বাদ না পড়ে।
  3. **Deliver reliable software:** এমন Software দেওয়া যা মানুষ ভয় ছাড়া use করতে পারে।
- **QA vs QC vs Testing (Slide 4):**
  - **QA** = Prevent (Process) · **QC** = Inspect (Product) · **Testing** = Find (Execute)
  - **Key Rule:** **Testing হলো QC-রই একটা অংশ** (`Testing ⊂ QC`)।
  - **Industry Naming Note:** অনেক company `"QA"` বলে, কিন্তু আসলে testing-এর কাজই বোঝায় — তাই নাম দেখে confuse না হয়ে আসল কাজটা দেখুন।
- **QA Mindset (Slide 5):**
  - **Core Formula:** Developer জিজ্ঞেস করে **`"Does it work?"`** — QA জিজ্ঞেস করে **`"How can it break?"`**।
  - **3 Strengths:**
    1. **Critical Thinking:** যা বলা হয়েছে, চোখ বন্ধ করে মেনে না নিয়ে প্রশ্ন করা।
    2. **Curiosity:** নিজে থেকেই `"এটা করলে কী হবে?"` প্রশ্ন মাথায় আসা।
    3. **Attention to Detail:** ছোট ছোট visual বা text ভুলও চোখে পড়া (`2px` shift, missing `৳`, typo)।
- **SQA Career Paths (Slide 6):**
  - **Starting Base:** **Manual QA** — Coding **Low (1/5)** | Tool: `Jira`। Base শক্ত থাকলে পরে যেকোনো দিকে যাওয়া সহজ।
  - **4 Specialization Tracks:**
    1. **Automation QA:** Code লিখে test নিজে নিজে চালানো | Coding **Medium (3/5)** | Tools: `Selenium`, `Playwright`
    2. **Performance Tester:** App কত দ্রুত চলে, একসাথে কত user সামলাতে পারে | Coding **Medium (3/5)** | Tools: `JMeter`, `k6`
    3. **Security Tester:** Hacker-এর আগেই vulnerability খুঁজে বের করা | Coding **Medium (3/5)** | Tool: `OWASP ZAP`
    4. **SDET** (*Software Development Engineer in Test*): Test + development দুটোই করা | Coding **High (5/5)** | Tech: `Java`, `Python`, `JS` *(প্রায়ই Automation থেকে আসে)*
  - **Selection Rule:** কোনো fixed salary সংখ্যা দেখে না — নিজের interest আর coding comfort দেখে path বাছুন।
- **QA Lead & T-Shaped QA (Slide 7):**
  - **Formula:** `QA Lead = Strong in one area (Manual or Automation) + Wide knowledge (API, Performance, Security, Database) + Leadership (Team, Decisions, Communication)`।
  - **T-Shaped QA:** নিচে গভীর (একটায় depth) + উপরে চওড়া (সব বিষয়ে basic idea)।
  - **Key Truth:** Lead হতে হলে সব topic-এ expert হওয়া লাগে না, প্রতিটা script নিজে লিখতেও হয় না — কিন্তু **কখন কোন testing দরকার**, সেই decision-টা জানতে হয়। *(Lead-এর পর আরও সিনিয়র ধাপ: QA Architect।)*
- **A Junior QA's Day in 5 Steps (Slide 8):**
  1. **Understand requirements** — না বুঝলে প্রশ্ন করুন (না বুঝে test শুরু করলে ভুল জিনিস check হবে)।
  2. **Prepare test cases** — Requirement দেখে positive, negative, empty-field case লিখুন।
  3. **Run test cases** — Expected বনাম Actual মিলিয়ে দেখুন।
  4. **Report bugs** — `Steps`, `Expected`, `Actual`, `Severity` পরিষ্কার লিখুন যাতে Developer বারবার প্রশ্ন না করেই bug দেখতে পারে।
  5. **Verify fixes** — **Retest** (`Bug #12`) + **Regression** (পুরোনো কিছু ভাঙল কি না); ঠিক না হলে আবার Step 4-এ report।

---

## 3. Walkthrough Demo — `"Create account"` Sign Up Page (5 Exact Findings)

1. **Empty email accepted** — Email খালি রেখেও submit হয়ে যাচ্ছে (`Required-field validation` নেই)।
2. **Password shown as plain text (`MyPass123`)** — Password mask করা হয়নি, পাশের কেউ দেখে ফেলতে পারে।
3. **“Forgot Password?” gives `404`** — Link ভাঙা।
4. **“Error 0x0045” message** — এমন technical message সাধারণ user বুঝবেই না।
5. **Double-click creates 2 accounts** — Sign Up button দুইবার click করলে একই সাথে ২টা account তৈরি হয়ে যাচ্ছে।

- **Closing Punchline:** এর একটাও খুঁজতে code লাগেনি — **এটাই QA mindset**: page দেখলেই মাথায় প্রশ্ন আসবে, *কোথায় ভাঙতে পারে?*

---

## 4. Common Mistakes & Junior Interview Callouts

- **Mistake 1:** QA মানে শুধু bug খোঁজা ভাবা → না, QA আগে থেকেই **bug আটকায়** (Prevent)।
- **Mistake 2:** QA, QC, ও Testing এক করে ফেলা → মনে রাখুন: **Testing হলো QC-রই একটা অংশ**।
- **Mistake 3:** Fix-এর পর শুধু Retest করে **Regression** বাদ দেওয়া → নতুন fix-এ পুরোনো feature ভাঙল কি না, সেটাও check করতে হবে।
- **Mistake 4:** Manual QA skip করে বা শুধু অন্যের দেখাদেখি career path নেওয়া → আগে Manual base শক্ত করুন, তারপর interest ও coding comfort দেখে path বাছুন।
- **Junior Interview Callout 1 (QA vs QC vs Testing):** Interview-তে প্রায়ই আসে — ৩টা verb দিয়ে clear বলুন: **QA = Prevent (process), QC = Inspect (product), Testing = Find (subset of QC)**।
- **Junior Interview Callout 2 (Live QA Mindset Test):** Interviewer অনেক সময় একটা Login বা Sign Up screen দেখিয়ে বলে, *"Code না দেখেই বলুন এখানে কী কী ভাঙতে পারে?"* — Validation, Security (masking), Broken links (`404`), Clear error messages, এবং Double-click duplicate submit — এই ৫টা angle বললেই দারুণ impression তৈরি হয়!
- **Closing Recap Line (Slide 10):** QA শুধু bug খোঁজে না, QA **confidence** তৈরি করে — যাতে team ভয় ছাড়া release দিতে পারে আর user নিশ্চিন্তে use করতে পারে।
