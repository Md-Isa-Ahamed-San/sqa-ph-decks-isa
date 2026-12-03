# STUDY 2 — TEACHING PACK: M02 V03 — Writing Test Cases: Standard Template, Priority & Traceability

---

## 1. STORY OR ANALOGY OPTIONS

### Option A — **CHOSEN**: Farhan's Biryani Recipe Card (ভাসা-ভাসা নোট বনাম Exact Recipe Card)
- **Named Character:** **Farhan** (Junior QA engineer)
- **The Story (5 lines):** ধরো Farhan বাসা থেকে বের হওয়ার আগে ছোট ভাইয়ের জন্য Biryani-র নোট লিখে গেল: *"চাল, মাংস, মশলা দিয়ে ভালো করে রান্না কোরো।"* বিকেলে এসে দেখল লবণ বেশি আর চাল আধাসিদ্ধ! কারণ আগে থেকে চাল ভিজিয়ে রাখা (Preconditions), ঠিক কত চামচ মশলা (Test Data), কোনটার পর কোনটা দেওয়া (Steps), আর রান্না ঠিক হলে কেমন দেখাবে (Expected Result)—কিছুই লেখা ছিল না। আজ Farhan একজন Junior QA; তার Senior ছুটিতে যাচ্ছে, আর Farhan-কে দিয়ে গেছে আমাদের demo app-এর **Login ও Registration** test করতে। একটা professional Test Case হলো ঠিক সেই exact recipe card—যাতে যেকোনো QA চালিয়ে ঠিক একই Pass/Fail result পায়।
- **Which idea it explains best:** Anatomy of a Test Case, the 6 Essential Attributes (especially Preconditions, Test Data, Steps, Expected Result), and Maintenance (when the chef changes the spice rule, update the recipe card!).
- **Where it breaks down:** রান্নায় একটু আন্দাজ করে লবণ-ঝাল এদিক-ওদিক করা যায়, কিন্তু software Test Case-এ Expected Result একদম objective (Pass/Fail) হতে হয়, আর রান্নার রেসিপিতে `P0`/`P1` Priority বা RTM mapping থাকে না।
- **Facts to verify:** None (everyday household analogy, zero external stats).
- **Why CHOSEN:** Every 15–16+ beginner in Bangladesh immediately feels the difference between a messy one-line note and an exact recipe card; carries one named character (**Farhan**) seamlessly into Login & Registration without introducing extra characters or unverified facts.

### Option B — Airline Pilot's Pre-Flight Checklist
- **The Story (4 lines):** বিমান ওড়ানোর আগে pilot কখনো স্মৃতি থেকে check করে না—হাতে একটা numbered checklist থাকে, প্রতিটা switch-এর exact expected reading লেখা থাকে, আর engine/fuel থাকে P0 priority-তে। কোনো switch-এর reading না মিললে বিমান ওড়ে না।
- **Which idea it explains best:** Repeatability, Steps + Expected Result, and Priority (`P0` engine vs `P3` cabin light).
- **Where it breaks down:** Pilot checklist বেশিরভাগ সময় Positive check করে; QA ইচ্ছে করে Negative input (ভুল password, duplicate email) দিয়ে system-কে ধাক্কা মেরে check করে।
- **Facts to verify:** None (general analogy).

### Option C — School Chemistry Practical Sheet
- **The Story (4 lines):** Chemistry lab-এ practical করার সময় খাতায় লেখা থাকে: আগে কী apparatus রেডি রাখবে (Preconditions), ঠিক কত ml acid দেবে (Test Data), step 1-2-3 কী করবে (Steps), আর শেষে নীল থেকে লাল হবে (Expected Result)।
- **Which idea it explains best:** The 6 Essential Attributes and objective Expected Result.
- **Where it breaks down:** School lab-এ requirement প্রতি সপ্তাহে বদলায় না, তাই Maintenance আর RTM-এর গল্প এখানে জমে না।
- **Facts to verify:** None.

---

## 2. COMMON MISTAKES AND CONFUSIONS

| Confusion (Beginners Mix Up) | Correct Understanding | One Line to Say on Video |
|---|---|---|
| **Negative Test Case-এ error দেখালে Status = FAIL** | `Expected Result`-এই লেখা আছে error দেখাবে। তাই expected error দেখালে status হয় **PASS**! | "মনে রাখো—Negative Test Case-এ expected error দেখানো মানেই **PASS**, Fail না!" |
| **Test Case লেখার সময়ই `Actual Result` ও `Status` ভরে ফেলা** | Design phase-এ শুধু `Expected Result` লিখি; `Actual Result` আর `Pass/Fail` ভরা হয় Execution-এর সময়। | "Test Case লেখার সময় `Actual Result` ফাঁকা থাকে—ওটা আমরা ভরব app চালানোর সময়।" |
| **Preconditions আর Step 1 গুলিয়ে ফেলা** | Precondition হলো শুরুর রেডি state (`rahim@test.com` exists); Step 1 হলো তোমার প্রথম action (`Open /login`)। | "আগে থেকে যে অবস্থা রেডি থাকতে হবে তা Precondition, আর তুমি যেটা click বা type করবে তা Step।" |
| **সব Test Case-কে `P0 / High` দিয়ে দেওয়া** | Priority হলো execution order; সবাই `P0` হলে release-এর আগে সময় কম থাকলে কোনটা আগে চালাবে বোঝা যায় না। | "সব Test Case-কে P0 বানিয়ে দিলে আসলে কোনো Test Case-ই আর P0 থাকে না!" |
| **Vague Expected Result (`"Works fine"`, `"Shows error"`)** | Expected Result measurable হতে হবে—exact redirect page বা exact error message লিখে দিতে হবে। | "`Error shows` না লিখে exact লেখো কোন page-এ যাবে আর কোন error message দেখাবে।" |
| **Requirement বদলালে পুরোনো Test Case delete করে ফেলা** | পুরোনো Test Case hard-delete না করে `Update` বা `Archived / Deprecated` মার্ক করা নিরাপদ। | "Feature বাদ গেলে Test Case delete না করে Archive করো, যাতে পুরোনো history না হারায়।" |

---

## 3. LIKELY STUDENT QUESTIONS (For Instructor Prep — Not On-Video Interaction)

1. **Q: Test Case কি সবসময় Google Sheets-এ লিখতে হয়, নাকি আলাদা কোনো software লাগে?**
   - **A:** ছোট team আর startup-এ Google Sheets বা Excel খুব চলে, তাই beginners-দের জন্য এটাই সেরা শুরু। বড় company-তে TestRail, Zephyr, Xray, বা Qase-এর মতো tool use হয়—কিন্তু column-গুলো (ID, Preconditions, Data, Steps, Expected Result) সব জায়গাতেই এক।
2. **Q: একটা Test Case-এ কয়টা Step থাকা ভালো?**
   - **A:** বেশিরভাগ সময় ৩ থেকে ৮টা ছোট, clear step রাখা ভালো। ১৫–২০টা step হয়ে গেলে বুঝবে এক Test Case-এর ভেতর একটার বেশি goal ঢুকে গেছে—তখন ওটা ভেঙে দুটো Test Case বানানো উচিত।
3. **Q: `Actual Result` আর `Expected Result`-এর তফাৎ কী?**
   - **A:** `Expected Result` হলো requirement অনুযায়ী app-এর কী করা উচিত (Test Design-এ লিখি)। আর `Actual Result` হলো app চালানোর পর screen-এ আসলেই কী দেখা গেল (Test Execution-এ লিখি)। দুটো মিললে Pass, না মিললে Fail!
4. **Q: সব requirement-এর জন্যই কি আলাদা RTM file বানাতে হয়?**
   - **A:** আলাদা file লাগবেই এমন না—Google Sheets-এর ভেতরেই আলাদা একটা `RTM` tab রাখা যায়, অথবা Test Case sheet-এ `Req ID` column রাখলেই filter করে RTM বানানো যায়। মূল কথা হলো link-টা থাকা।
5. **Q: Priority আর Severity কি এক জিনিস?**
   - **A:** না! Test Case-এ আমরা দিই **Priority**—মানে কোন test আগে run করব। আর Bug report করার সময় দিই **Severity** (bug-টা কতটা বড় ক্ষতি করছে) ও Bug Priority (কত দ্রুত fix করতে হবে)। Module 04-এ Severity vs Priority পুরোটা দেখব।

---

## 4. INTERVIEW QUESTIONS (Covered by Mouth — Never Slide-ified per AGENTS Rule 16)

1. **Q1 [Junior QA]: What are the essential fields of a standard Test Case?**
   - **Model Answer:** A standard Test Case has six core fields: Test Case ID, Title, Preconditions, Test Data, numbered Test Steps, and a clear, measurable Expected Result. Alongside these, teams usually include Requirement ID (for RTM) and Priority (`P0`–`P3`) so we know execution order, while Actual Result and Status are filled during execution.
   - **What the interviewer is really checking:** Can the candidate write a repeatable Test Case from day one without missing Preconditions, concrete Test Data, or measurable Expected Results?

2. **Q2 [Junior QA]: In a Negative Test Case, the app shows an error message—is that Pass or Fail?**
   - **Model Answer:** It is a **Pass**, as long as the error message matches the Expected Result and blocks the invalid action cleanly. For example, if entering `Wrong@123` shows `"Invalid email or password"` and keeps the user on `/login`, the Negative Test Case passes. It only fails if the app crashes, lets the user log in, or shows the wrong behavior.
   - **What the interviewer is really checking:** Does the candidate truly understand how Expected vs Actual comparison works for Negative testing?

3. **Q3 [Junior QA]: How do you decide the Priority of a Test Case?**
   - **Model Answer:** I set Priority using Business Impact and Likelihood—basically risk. Core flows with high business impact and high usage like valid Login (`TC-LOG-01`) or New Registration (`TC-REG-01`) get `P0`. Security or validation checks with high impact like 5-attempt lockout (`TC-LOG-03`) or duplicate email block get `P1`, and minor UI/label checks get `P2` or `P3`.
   - **What the interviewer is really checking:** Does the candidate prioritize logically under time pressure instead of marking everything "High / P0"?

4. **Q4 [Junior QA]: What is an RTM (Requirements Traceability Matrix) and why is it important?**
   - **Model Answer:** An RTM maps each Requirement ID to its Test Scenarios, Test Cases, and (after execution) Bug IDs. It gives two big benefits: forward traceability proves 100% of requirements have test coverage before release, and bidirectional traceability lets us do fast impact analysis whenever a requirement changes.
   - **What the interviewer is really checking:** Does the candidate think about coverage accountability and handling changing requirements?

5. **Q5 [Mid/Senior QA]: A requirement changes mid-sprint (e.g. Login lockout drops from 5 attempts to 3)—how do you maintain the test suite?**
   - **Model Answer:** First, I filter the RTM by the changed Requirement ID (`REQ-LOG-02`) to pinpoint every affected Test Case (`TC-LOG-03`) immediately. Next, I update the Title, Test Data, Steps, and Expected Result (and mark deprecated cases as Archived rather than hard-deleting them), get a quick peer check if needed, and flag the updated cases for re-execution in the sprint regression run.
   - **What the interviewer is really checking:** Systematic change-impact management and keeping test suites trustworthy over long projects.

---

## 5. BOUNDARY

- **Previous Video (M02 V02 — Test Scenario Identification):** Test Scenario কীভাবে বের করে আর Test Scenario Matrix কীভাবে বানায় তা আগের ভিডিওতে শেষ—এখানে শুধু ১ লাইনে connect করব ("Scenario থেকে Test Case")।
- **Next Video (M02 V04 — Equivalence Partitioning & Boundary Value Analysis):** Smart test data বের করার formal black-box techniques (EP, BVA) পরের ভিডিওর—এখানে শুধু plain valid/invalid Test Data দেখাব, EP/BVA নাম বা math আনব না। *(এবং কোনো next-video teaser দেব না — AGENTS rule 12।)*

---

## 6. SELF-CHECK (Instructor Prep Before Script)

1. একটা professional Test Case-এর ৩টা zone আর ৬টা essential attribute কী কী?
2. `Preconditions` আর `Test Steps`-এর মধ্যে আসল তফাৎ কী?
3. Negative Test Case-এ expected error message এলে status কী হয়, আর কেন?
4. `Business Impact × Likelihood` দিয়ে Login-এর `TC-LOG-01`, `TC-LOG-03`, আর একটা minor placeholder typo-র Priority কী হবে?
5. Requirement বদলালে RTM কীভাবে Test Case Maintenance-কে ১০ গুণ দ্রুত করে?

### SELF-CHECK ANSWERS
1. ৩টা zone: Identity & Context, Setup & Execution, Verification। ৬টা attribute: ID, Title, Preconditions, Test Data, Steps, Expected Result।
2. `Preconditions` হলো test শুরু করার আগের রেডি state (যেমন `rahim@test.com` exists, logged out); `Test Steps` হলো test চলাকালীন user-এর numbered actions (যেমন Open `/login`, Click `Login`)।
3. **Pass** — কারণ `Actual Result` ঠিক `Expected Result`-এর সাথে মিলে গেছে।
4. `TC-LOG-01` (Valid Login) = `P0` (High Impact + High Likelihood), `TC-LOG-03` (5-attempt Lockout) = `P1` (High Impact + Lower Likelihood), Placeholder typo = `P3` (Low Impact + Low Likelihood)।
5. RTM-এ changed `Req ID` filter করলেই ২ সেকেন্ডে বেরিয়ে আসে ঠিক কোন Test Case-গুলো Update করতে হবে—পুরো suite হাতে খুঁজতে হয় না।

---

## 7. VERIFY LIST

| Fact / Standard | What Was Searched | Verification Result & Source |
|---|---|---|
| ISTQB Glossary definitions of Test Case, Precondition, Expected Result, High-Level vs Low-Level Test Case | `ISTQB glossary test case definition expected result precondition traceability matrix` | **Verified.** Official ISTQB Glossary definitions matched word-for-word (`https://www.istqb.org`, `https://istqb-glossary.page`). |
| Forward, Backward, and Bidirectional Traceability (RTM) | `ISTQB glossary test case definition expected result precondition traceability matrix` | **Verified.** ISTQB syllabus traceability concepts confirmed (`https://www.istqb.org`, `https://istqb-glossary.page`). |
| IEEE 829 superseded by ISO/IEC/IEEE 29119-3 for Test Case Specification attributes | `ISO 29119-3 IEEE 829 test case specification standard attributes priority likelihood business impact` | **Verified.** ISO/IEC/IEEE 29119-3 superseded IEEE 829 and defines Test Case Specification core attributes (`https://www.ieee.org`). |
| Risk-based prioritization using Business Impact × Likelihood | `ISO 29119-3 IEEE 829 test case specification standard attributes priority likelihood business impact` | **Verified.** Standard risk exposure model `Risk = Likelihood × Business Impact` drives test prioritization (`https://www.astqb.org`, `https://www.ieee.org`). |
| Open unverified items | — | **None.** Zero unverified facts remain for `STUDY_3`. |
