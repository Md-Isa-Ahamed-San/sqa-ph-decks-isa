# STUDY 2 — TEACHING PACK: M01 V04 — STLC, Test Deliverables & Basic Test Planning

## 1. STORY OR ANALOGY OPTIONS

### Option A (`CHOSEN`): CI/CD Pipeline Analogy + Unplanned Login Testing Hook
- **Story (4–6 lines):** ধরুন, আপনাকে একটা **Login feature** test করতে দেওয়া হলো। আপনি কোনো process ছাড়া শুধু app খুলে এদিক-ওদিক click করা শুরু করলেন। ফলাফল: requirement clear না থাকলেও test শুরু হয়ে যাবে, পরে কেউ বলবে *"এই scenario তো cover হয়নি"*, আর testing কখন শেষ হলো সেটা আপনি প্রমাণ সহ বলতে পারবেন না। এর solution হলো **STLC**—যেটাকে অনেকটা **CI/CD pipeline**-এর মতো ভাবতে পারেন। CI/CD pipeline-এ যেমন প্রতিটা ধাপে `stage`, `gate`, আর `output` থাকে, STLC-তেও ঠিক তেমনই প্রতিটা ধাপে থাকে `phase`, `Entry ও Exit gate`, আর `Deliverable`।
- **Which idea it explains best:** Idea 1 (STLC core 3 things & SDLC vs STLC), Idea 2 (6 Phases), এবং Idea 3 (Entry & Exit Criteria as gates)।
- **Where it breaks down:** CI/CD pipeline পুরোপুরি automated এবং বেশিরভাগ সময় একদিকে চলে, কিন্তু STLC মানুষ-চালিত (human-driven) এবং requirement বদলালে আগের phase-এ ফিরে যেতে হয়।
- **Facts to verify:** None (everyday software engineering analogy used in `script.ts` Slide 01 & Slide 03).

### Option B: Restaurant Kitchen Prep-to-Serve Workflow
- **Story (4–6 lines):** একটা বড় restaurant-এ order এলেই chef হুট করে চুলা জ্বালিয়ে রান্না শুরু করেন না। আগে order check করা হয় (Requirement Analysis), মেনু ও সময় plan করা হয় (Planning), recipe ও ingredients কাটা হয় (Test Case & Data), চুলা-হাঁড়ি ready করা হয় (Environment), তারপর রান্না ও taste check (Execution), আর শেষে dish serve করে হিসাব মেলানো (Closure)। কোনো ধাপ বাদ দিলে খাবার কাঁচা থাকে বা ভুল order চলে যায়।
- **Which idea it explains best:** Idea 2 (6 STLC Phases-এর order ও প্রথম ৩ বনাম পরের ৩ ভাগ)।
- **Where it breaks down:** Kitchen-এ usually আলাদা Bug Report বা RTM-এর মতো traceability table থাকে না।
- **Facts to verify:** None.

### Option C: Airport Boarding Gate & Checklist
- **Story (4–6 lines):** Flight-এ ওঠার আগে যেমন passport ও boarding pass ছাড়া কাউকে gate পার হতে দেওয়া হয় না (Entry criteria), আর সব যাত্রী বসে seat belt বাঁধা ও crew check শেষ না হলে plane take-off করে না (Exit criteria)—STLC-র প্রতিটা phase-এর শুরু ও শেষেও ঠিক তেমনই measurable gate থাকে।
- **Which idea it explains best:** Idea 3 (Entry Criteria vs Exit Criteria)।
- **Where it breaks down:** এটা শুধু gate-টা বোঝায়, কিন্তু Deliverables, RTM, বা Estimation cover করে না।
- **Facts to verify:** None.

> **Why Option A is CHOSEN:** `script.ts`-এ সরাসরি Login feature-এ unplanned clicking-এর বাস্তব ঝামেলা দিয়ে শুরু করে **CI/CD pipeline (`stage + gate + output` = `phase + Entry/Exit gate + Deliverable`)** analogy নেওয়া হয়েছে—এটা beginner ও developer দুজনের কাছেই ১ লাইনে পরিষ্কার হয় এবং কোনো বাড়তি story character ছাড়াই পুরো Login demo-র সাথে মিলে যায়।

---

## 2. COMMON MISTAKES AND CONFUSIONS

| Confusion (Beginner যা ভাবে) | Correct Understanding (আসল নিয়ম) | One Line to Say on Video |
|---|---|---|
| "Code লেখা শেষ হলে তবেই testing আর STLC শুরু হয়।" | STLC-র প্রথম তিনটা phase (Requirement Analysis, Test Planning, Test Case Development) code লেখার আগেই শুরু হতে পারে। | "অনেকে ভাবেন code শেষ হলে তবেই testing শুরু—এই idea-টা ভুল; প্রথম তিনটা phase আগেই শুরু হতে পারে।" |
| "STLC একটা fixed সোজা লাইনের process, আর সব জায়গায় ঠিক ৬টা phase-ই থাকে।" | STLC strict linear না (requirement বদলালে পেছনে ফিরতে হয়), Agile-এ প্রতি sprint-এ ছোট আকারে ঘোরে, আর source ভেদে ৬টা বা ৭টা phase দেখা যায়। | "STLC সোজা লাইনের process না; requirement বদলালে আগের phase-এ ফিরতে হয়, আর অন্য কোথাও ৭টা phase দেখলেও confuse হবেন না।" |
| "Test Strategy আর Test Plan একই জিনিস।" | Test Strategy হলো company/product-level high-level rule (খুব কম বদলায়), আর Test Plan হলো একটা project/release-এর details (project বদলালে বদলায়)। | "Strategy হলো পুরো company-র high-level rule, আর Plan হলো একটা project বা release-এর details।" |
| "Staging environment down থাকলে test case-কে `Fail` mark করতে হয়।" | Environment down হলে সেটা app-এর bug না; তাই status **`Blocked`** হবে, `Fail` না। | "Environment down থাকলে `Blocked` mark করবেন, `Fail` না—নাহলে Dev শুধু শুধু এমন bug খুঁজবেন যেটা আসলে নেই।" |
| "Entry criteria না মিললেও সময় বাঁচাতে চুপচাপ testing শুরু করে দিই।" | চুপচাপ শুরু করলে ভাঙা build বা unclear requirement-এ সময় নষ্ট হয়; risk লিখে Lead বা Manager-কে জানাতে হবে, decision তারা নেবেন। | "Entry criteria না মিললে চুপচাপ test শুরু করবেন না—risk লিখে জানাবেন, আর decision নেবেন Lead বা Manager।" |
| "Exit criteria হিসেবে 'enough test হয়েছে' লিখলেই চলবে।" | ঝাপসা কথা চলবে না—Exit criteria সবসময় মাপা যায় এমন (measurable) হতে হবে (যেমন সব planned TC run, 0 Critical bug open)। | "'Enough test হয়েছে' টাইপের ঝাপসা কথা লিখবেন না—মাপা যায় এমন condition লিখতে হয়।" |
| "Bug Report-এ শুধু problem-টা লিখে দিলেই Dev ঠিক করে ফেলবেন।" | Clear reproduction steps ছাড়া Bug Report দিলে Dev reproduce করতে পারেন না এবং `"cannot reproduce"` বলে ফেরত পাঠান। | "Steps ছাড়া bug report দিলে Dev reproduce করতে পারেন না, আর 'cannot reproduce' বলে ফেরত পাঠান।" |

---

## 3. LIKELY STUDENT QUESTIONS

1. **প্রশ্ন:** অন্য কোনো website বা বইয়ে দেখলাম STLC-তে ৭টা phase আছে, কিন্তু আজ আমরা ৬টা দেখলাম—কোনটা ঠিক?
   **উত্তর:** দুটোই ঠিক। Source ভেদে phase-এর নাম আর সংখ্যা একটু আলাদা হয় (কেউ Test Case Development আর Test Data-কে আলাদা করে, বা Entry/Exit-কে আলাদা ধাপ ধরে ৭টা বলে)। সবচেয়ে common হলো এই ৬টা phase, আর মূল কাজ সব জায়গাতেই এক।

2. **প্রশ্ন:** Junior QA হিসেবে কি আমাকে প্রথম দিনেই পুরো Test Plan আর Test Summary Report লিখতে হবে?
   **উত্তর:** Usually না। বড় বা মাঝারি team-এ Test Plan ও Test Summary Report **Test Lead** বা Senior QA লেখেন। তবে Junior QA হিসেবে আপনাকে Test Plan পড়ে কাজ করতে হবে, Test Cases ও Bug Reports লিখতে হবে, আর Summary Report-এর জন্য execution data দিয়ে সাহায্য করতে হবে। ছোট team-এ basic Test Plan নিজেও লিখতে হতে পারে।

3. **প্রশ্ন:** ছোট team বা startup-এ কি আলাদা Test Strategy document বানাতেই হয়?
   **উত্তর:** না। ছোট team-এ আলাদা ভারী Test Strategy document না লিখে Test Plan-এর ভেতরেই testing approach-টা রেখে দেওয়া হয়। Company বা product বড় হলে তখন আলাদা Test Strategy রাখা কাজে দেয়।

4. **প্রশ্ন:** Estimation-এ Three-Point formula-তে `4M` কেন করা হয়, মানে `M`-কে ৪ দিয়ে গুণ কেন?
   **উত্তর:** কারণ `M` হলো Most Likely (সবচেয়ে realistic) সময়, তাই formula-তে `M`-কে বেশি weight দেওয়া হয় যাতে খুব optimistic (`O`) বা খুব pessimistic (`P`) সংখ্যা পুরো estimate-কে বেশি টেনে না নেয়। শেষে মোট weight `(1 + 4 + 1 = 6)` দিয়ে ভাগ করা হয়।

5. **প্রশ্ন:** Requirement বদলে গেলে আমার পুরনো RTM-টা রেখে দিলে সমস্যা কী?
   **উত্তর:** পুরনো RTM ভুল confidence দেয়—বাইরে থেকে দেখে মনে হবে ১০০% requirement cover হয়েছে, কিন্তু আসলে নতুন বা বদলানো requirement-এর কোনো test case নেই। তাই requirement বদলালেই test case আর RTM দুটোই update করতে হয়।

---

## 4. INTERVIEW QUESTIONS

1. **Question:** What is STLC? *(Junior QA)*
   - **Model Answer:** STLC (Software Testing Life Cycle) is a structured, step-by-step process for testing software. It commonly has six phases—Requirement Analysis, Test Planning, Test Case Development, Test Environment Setup, Test Execution, and Test Closure—and each phase has clear Entry Criteria, Exit Criteria, and Deliverables. It runs alongside SDLC, and the first three phases can start even before coding finishes.
   - **What the interviewer is really checking:** আপনি testing-কে শুধু random clicking ভাবেন, নাকি structured process হিসেবে বোঝেন।

2. **Question:** What are Entry Criteria and Exit Criteria? Give an example. *(Junior QA)*
   - **Model Answer:** Entry Criteria are the conditions that must be met before a testing phase starts, and Exit Criteria are the measurable conditions required to finish that phase. For example, in Login Test Execution, Entry Criteria include clarified requirements, peer-reviewed test cases, a deployed staging build, and ready test accounts (`rahim@test.com` / `Pass@123`). Exit Criteria include all planned test cases executed, bugs logged for every failure, zero open Critical bugs (as agreed by the team), and a ready Test Summary Report.
   - **What the interviewer is really checking:** আপনি ঝাপসা কথা না বলে measurable gate চিন্তা করতে পারেন কি না।

3. **Question:** What is the difference between a Test Strategy and a Test Plan? *(Junior QA)*
   - **Model Answer:** A Test Strategy is a high-level document defining organization- or product-wide testing rules and rarely changes. A Test Plan is a detailed document for a specific project or release—covering scope, approach, environment, test data, roles, risks, criteria, deliverables, and estimation—and changes from project to project. For instance, deciding to test a Login feature on Chrome and Firefox belongs in the Test Plan.
   - **What the interviewer is really checking:** দুটো খুব কাছাকাছি শোনানো document-এর আসল তফাৎ আপনার clear কি না।

4. **Question:** What is an RTM (Requirement Traceability Matrix), and why do we use it? *(Junior QA)*
   - **Model Answer:** An RTM is a table that maps each requirement to its corresponding test cases, execution status, and linked bugs. We use it to make sure no requirement is left untested—if a requirement row has no test case mapped to it, that reveals a coverage gap that QA must fill. Whenever a requirement changes, both the test cases and the RTM must be updated.
   - **What the interviewer is really checking:** আপনি requirement coverage ও gap tracking কীভাবে নিশ্চিত করেন।

5. **Question:** What would you do if Entry Criteria for Test Execution are not met, or if the staging environment goes down mid-execution? *(Mid/Senior QA)*
   - **Model Answer:** If Entry Criteria are not met (for example, unclear lockout rules or an unstable build), I would not silently start testing; I would document the risk and escalate it to the Test Lead or Manager so they can make an informed go/no-go decision. If the staging environment goes down during execution, I would mark affected test cases as `Blocked`—never `Fail`—so developers are not misled into investigating non-existent application defects, and I would note the build and blocker transparently in the status/summary report.
   - **What the interviewer is really checking:** চাপের মুখে আপনার QA judgment, risk communication, আর honest reporting maturity।

---

## 5. BOUNDARY
- **Previous Video (M01 V03 — Agile & Scrum):** Agile sprint, Scrum ceremonies, আর iterative delivery ওখানে শেষ হয়েছে; এখানে আমরা শুধু ১ লাইনে মনে করিয়ে দেব যে Agile-এ STLC-র phase-গুলো প্রতি sprint-এ ছোট আকারে ঘুরে ঘুরে আসে।
- **Next Video (M01 V05 — Testing Levels & Box Approaches):** Unit, Integration, System, Acceptance Testing এবং Black-Box / White-Box / Grey-Box testing M01 V05-এ যাবে; এখানে আমরা শুধু manual functional testing (approach হিসেবে) নামটুকুই রাখব।
- **Later Modules (Module 02 & 03 & 04):** Test case লেখার deep format Module 02-এ, Execution details Module 03-এ, এবং Bug Severity/Priority fields Module 04-এ যাবে—এখানে শুধু STLC Deliverables হিসেবে তাদের role ও basic structure দেখানো হয়েছে।

---

## 6. SELF-CHECK
1. প্রতিটা STLC phase-এর ভেতরে যে ৩টা core জিনিস আর ৪টা step থাকে, সেগুলো কী কী?
2. STLC-র কোন ৩টা phase developer-দের code লেখার আগেই শুরু করা যায়?
3. "Login feature Chrome ও Firefox-এ test করব"—এটা Test Strategy নাকি Test Plan-এর অংশ? কেন?
4. `TC_LOGIN_05` Fail হওয়ার পর Bug Report-এ কোন ৪টা core অংশ থাকা জরুরি, আর steps না লিখলে কী হয়?
5. Work Breakdown (`12` test cases × `15` min writing, `5` min execution) এবং Three-Point (`O=4, M=6, P=12`) দিয়ে estimated সময় কত হয়?

### SELF-CHECK ANSWERS
1. **৩টা core জিনিস:** Entry criteria, Exit criteria, Deliverable। **৪টা step:** Entry criteria মেলানো → Phase-এর আসল কাজ → Exit criteria মেলানো → Deliverable তৈরি।
2. Phase 1 (`Requirement Analysis`), Phase 2 (`Test Planning`), এবং Phase 3 (`Test Case Development`)।
3. **Test Plan**-এর অংশ, কারণ এটা একটা project আর feature-এর decision (পুরো company-র high-level rule না)।
4. **৪টা অংশ:** Title, Steps, Expected Result, Actual Result। Steps না লিখলে Dev bug-টা reproduce করতে পারেন না এবং `"cannot reproduce"` বলে ফেরত পাঠান।
5. **Work Breakdown:** লেখা `12 × 15 = 180` মিনিট + চালানো `12 × 5 = 60` মিনিট (মোট `240` মিনিট = `4` ঘণ্টা)। **Three-Point:** `(4 + 4×6 + 12) / 6 = 40 / 6 ≈ 6.7` ঘণ্টা (Basic Test Plan demo-তে example হিসেবে প্রায় `৭ ঘণ্টা`)।

---

## 7. VERIFY LIST
| Fact / Claim | What to Search | Status / Note |
|---|---|---|
| Standard 6 STLC phases (Requirement Analysis, Test Planning, Test Case Development, Test Environment Setup, Test Execution, Test Closure) — industry common variant vs 7-phase sources | `ISTQB test process vs STLC 6 phases` | **Verified** as widely taught industry STLC model; `script.ts` explicitly notes phase count/names vary by source (6 vs 7). |
| Three-Point Estimation (PERT) formula `E = (O + 4M + P) / 6` | `ISTQB three-point estimation formula PERT` | **Verified** standard ISTQB CTFL 4.0 estimation formula; example numbers (`O=4, M=6, P=12 ≈ 6.7h`) are explicitly labeled as examples. |
| Critical-bug Exit Criteria threshold (`0 Critical open`) | `test exit criteria critical bugs team decision` | **Verified** as project-specific; `script.ts` explicitly states the threshold is decided by the team, not a universal law. |
| Who writes Test Strategy vs Test Summary Report | `who writes test strategy test plan test summary report` | `script.ts` intentionally omits "who writes Strategy" (unverified across org sizes) and states Summary Report is usually written by Test Lead with Junior QA providing data. Keep that exact boundary. |
| Jira + Xray/Zephyr auto-generated RTM capability | `Jira Xray Zephyr requirement traceability matrix` | Mentioned only as optional real-team context in Deep Dive; not in `script.ts` (keep out of script). |
