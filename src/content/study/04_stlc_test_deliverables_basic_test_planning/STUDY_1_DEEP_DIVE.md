# STUDY 1 — DEEP DIVE: M01 V04 — STLC, Test Deliverables & Basic Test Planning

## COVERAGE TABLE
| Curriculum Bullet | Covered in Idea(s) |
|---|---|
| 1. Software Testing Life Cycle (STLC) phases | Idea 1, Idea 2 |
| 2. Entry and exit criteria for each phase | Idea 3 |
| 3. Key deliverables: Test Plan, Test Strategy, Test Cases, Bug Reports, Summary Reports | Idea 4 |
| 4. Traceability Matrix (RTM) basics | Idea 5 |
| 5. High-level test planning and estimation | Idea 6 |
| 6. Walkthrough: Draw the STLC workflow and prepare a basic test plan for a sample web application | Walkthrough Demo |

---

## 1. TOPIC TYPE
**Process + Practical** — এখানে শুধু ৬টা phase-এর নাম মুখস্থ করলে হবে না; প্রতিটা phase কীভাবে Entry gate, কাজ, Exit gate, আর Deliverable দিয়ে চলে এবং কীভাবে একটা real Login feature-এর Basic Test Plan বানানো হয়, সেটা হাতে-কলমে বুঝতে হবে।

## 2. CORE IDEA
**STLC হলো testing-এর নিজের step-by-step process, যেখানে প্রতিটা phase শুরু করার আগে Entry criteria, শেষ করার আগে Exit criteria, আর শেষে একটা clear Deliverable আগে থেকেই ঠিক করা থাকে।**

## 3. WHY A JUNIOR QA CARES
কোনো process ছাড়া আপনি যদি শুধু app খুলে এদিক-ওদিক click করে testing শুরু করেন, তাহলে তিনটা বড় problem হয়: এক, requirement clear না থাকলেও test শুরু হয়ে যায়; দুই, পরে কেউ এসে বলবে "এই scenario তো cover হয়নি"; তিন, testing আসলেই কখন শেষ হলো, সেটার কোনো proof আপনার হাতে থাকবে না। STLC আর Basic Test Plan জানলে একজন Junior QA প্রথম দিন থেকেই গোছানোভাবে কাজ করতে পারেন এবং নিজের কাজের proof (Deliverables) দেখাতে পারেন।

## 4. ROADMAP
1. **Idea 1:** STLC Basics, SDLC vs STLC & Phase Mechanics *(Bullet 1)*
2. **Idea 2:** The 6 STLC Phases Step-by-Step *(Bullet 1)*
3. **Idea 3:** Entry Criteria & Exit Criteria — The Quality Gates *(Bullet 2)*
4. **Idea 4:** Test Strategy vs Test Plan & Key Test Deliverables *(Bullet 3)*
5. **Idea 5:** Requirement Traceability Matrix (RTM) Basics *(Bullet 4)*
6. **Idea 6:** Basic Test Planning & High-Level Test Estimation *(Bullet 5)*

> **Running Example (Course Demo Web App — Login Feature):** পুরো লেসনে আমরা একটাই **Login feature** use করব (`rahim@test.com` / `Pass@123`, আর `5 failed attempts`-এর পর account lock rule), কারণ একটা ছোট কিন্তু বাস্তব feature-এর ওপর দিয়ে ৬টা phase, Bug Report, RTM, Estimation আর Test Plan—সবগুলো গল্পের মতো জোড়া লেগে যায়।

---

## Idea 1: STLC Basics, SDLC vs STLC & Phase Mechanics

**a. What it is**
সহজ কথায়, **STLC (Software Testing Life Cycle)** হলো testing করার একটা structured, step-by-step process। **SDLC** হলো পুরো Software বানানোর journey (`Requirement → Design → Code → Test → Release`), আর **STLC** হলো তার ভেতরে শুধু testing-এর জন্য আলাদা, গোছানো process। প্রতিটা STLC phase-এর তিনটা মূল জিনিস থাকে: শুরু করার condition (**Entry criteria**), শেষ করার condition (**Exit criteria**), আর শেষে তৈরি হওয়া output (**Deliverable**)।
- **Formal definition:** The **Software Testing Life Cycle (STLC)** is a systematic sequence of testing activities conducted across defined phases, where each phase has explicit **Entry Criteria**, **Exit Criteria**, and tangible **Deliverables** to ensure quality goals are met.

**b. Why it exists**
STLC না থাকলে testing একদম এলোমেলো হয়ে যায়। কেউ requirement না পড়েই app-এ click করা শুরু করে, কেউ ভাঙা build-এ সময় নষ্ট করে, আবার release-এর আগে কেউ বলতে পারে না testing শেষ হয়েছে কি না। STLC এই chaos বন্ধ করে testing-কে repeatable আর predictable বানায়।

**c. How it works**
প্রতিটা STLC phase ঠিক একই চারটা step মেনে চলে:
1. আগে **Entry criteria** মেলানো হয়—কাজ শুরুর condition মিলেছে কি না।
2. তারপর phase-এর আসল কাজটা করা হয়।
3. কাজ শেষে **Exit criteria** মেলানো হয়।
4. সবশেষে একটা **Deliverable** তৈরি হয়। Exit criteria মিললে তবেই পরের phase শুরু হয়, তার আগে না।

**d. Worked example**
ধরুন, developer-রা যখন আমাদের demo app-এর **Login feature** বানাচ্ছেন, QA তখন বসে থাকবেন না—একই সময়ে STLC চালাবেন। যেমন `Test Case Development` phase-এ Entry হিসেবে clarified Login requirement মিলবে, QA test case লিখবেন, peer review হয়ে Exit মিলবে, আর Deliverable হিসেবে বের হবে Login-এর test cases (`TC_LOGIN_01`, `TC_LOGIN_05`) আর test data (`rahim@test.com` / `Pass@123`)।

**e. In real teams**
Agile বা Scrum team-এ STLC একবারে বড় করে চলে না—প্রতিটা sprint-এ ছোট আকারে ঘুরে ঘুরে আসে। QA Engineer, Test Lead, Dev, BA/PO, আর DevOps মিলে phase-গুলোর কাজ handle করেন; usually Jira, Google Sheets, বা Test Management tool-এ progress track হয়।

**f. Edge cases & gotchas**
- **Not strictly linear:** STLC একদম fixed সোজা লাইনের process না। মাঝপথে requirement বদলালে QA-কে আবার আগের phase-এ ফিরে যেতে হয়।
- **Testing starts before code:** "Code শেষ হলে তবেই testing শুরু"—এই idea-টা ভুল। প্রথম তিনটা phase (Requirement Analysis, Test Planning, Test Case Development) code লেখার আগেই শুরু হতে পারে।
- **6 vs 7 phases:** সব বই বা company-তে phase-এর নাম আর সংখ্যা এক না—কেউ ৬টা বলে, কেউ ৭টা। তাই অন্য কোথাও ৭টা দেখলে confuse হবেন না; আমরা সবচেয়ে common ৬টা ধরে এগোচ্ছি।

**g. Dev bridge**
STLC-কে অনেকটা **CI/CD pipeline**-এর মতো ভাবতে পারেন। Pipeline-এ যেমন `stage`, `gate` আর `output` থাকে (যেমন lint pass না করলে build stage চলে না), STLC-তেও ঠিক তেমনই থাকে `phase`, `Entry/Exit gate`, আর `Deliverable`।

**h. Connects to**
আমরা দেখলাম প্রতিটা phase-এর ভেতরে mechanics কীভাবে চলে। এবার পরের idea-তে ছয়টা STLC phase-এর প্রতিটার ভেতরে ঢুকে দেখব কোন phase-এ ঠিক কী কাজ হয়।

**i. Quick check**
Developer-রা এখনো Login feature-এর code শেষ করেননি। QA কি এখনই STLC শুরু করতে পারবেন?
*Answer:* হ্যাঁ। প্রথম তিনটা phase—Requirement Analysis, Test Planning, এবং Test Case Development—code লেখার আগেই শুরু করা যায়।

---

## Idea 2: The 6 STLC Phases Step-by-Step

**a. What it is**
সবচেয়ে common STLC মডেল-এ **৬টা phase** আছে: (1) **Requirement Analysis**, (2) **Test Planning**, (3) **Test Case Development**, (4) **Test Environment Setup**, (5) **Test Execution**, এবং (6) **Test Closure**। সহজ করে মনে রাখার উপায়: প্রথম তিনটা phase-এ আমরা ঠিক করি *কী test করব আর কীভাবে করব*, আর পরের তিনটায় সেটা *আসলে চালাই আর গুছিয়ে শেষ করি*।
- **Formal definition:** The six standard **STLC phases** progress from analyzing testable requirements and planning the test effort, through designing test cases and preparing the test environment, to executing tests, logging defects, and closing the test cycle with summary reporting and archiving.

**b. Why it exists**
একজন QA-র পুরো কাজকে একটা বড় "Test the app" টাস্কে ফেলে দিলে কোন কাজ কখন করতে হবে আর কাকে কী জিজ্ঞেস করতে হবে তা বোঝা যায় না। ৬টা আলাদা phase থাকায় প্রতিটা step-এর owner, সময়, আর output পরিষ্কার থাকে।

**c. How it works**
1. **Requirement Analysis:** QA requirement পড়ে দেখেন কী test করা যাবে আর কোথায় জিনিস clear না। প্রশ্ন লিখে BA, PO বা Dev-কে জিজ্ঞেস করেন এবং testable requirement list বানান।
2. **Test Planning:** ঠিক হয় কী test করব (scope), কীভাবে করব (approach), কে করবে (roles), কখন করবে (schedule), risk কী, Entry/Exit criteria, আর estimation—সব Test Plan-এ লেখা হয়।
3. **Test Case Development:** আগে scenario, তারপর test case (ID, title, steps, expected result) ও test data লেখা হয়, শেষে peer review হয় (নিজের ভুল নিজের চোখে সহজে ধরা পড়ে না)।
4. **Test Environment Setup:** Staging-এ build deploy হয়, test tool ready থাকে (Dev/DevOps সাহায্য করে), আর test account ও data তৈরি করা হয়।
5. **Test Execution:** QA test case চালিয়ে actual result-কে expected result-এর সাথে মেলান; `Pass`, `Fail`, বা `Blocked` mark করেন। Fail হলে bug log হয়, Dev fix করলে retest ও regression চলে, আর progress update হয়।
6. **Test Closure:** সব result জমা করে Test Summary Report লেখা হয় (total tests, Pass/Fail/Blocked, open bugs, Pass percentage), lessons learned লেখা হয়, আর সব artifact archive করা হয়।

**d. Worked example**
আমাদের **Login feature**-এ (email + password দিয়ে login, `5 failed attempts`-এর পর account lock):
- **Phase 1:** QA প্রশ্ন লেখেন—5th না 6th attempt-এ lock হবে? কতক্ষণ locked থাকবে? Successful login হলে counter reset হবে কি না? উত্তর না জেনে test লিখলে Expected Result আন্দাজে বসাতে হতো।
- **Phase 2:** Scope-এ valid/invalid login ও 5-attempt lock inside; password reset এই sprint-এ নেই তাই outside। Chrome ও Firefox-এ manual functional testing ঠিক হয়।
- **Phase 3:** `TC_LOGIN_01` (`rahim@test.com` + `Pass@123` → Dashboard) আর `TC_LOGIN_05` (ভুল password ৫ বার → account locked message) লিখে peer review হয়।
- **Phase 4:** Staging build ready, database-এ `rahim@test.com` / `Pass@123` তৈরি, আর lock test-এর জন্য **আলাদা একটা account** রাখা হয় (একই account lock হয়ে গেলে বাকি test চালানো যাবে না)।
- **Phase 5:** `TC_LOGIN_01` **Pass**, কিন্তু `TC_LOGIN_05` চালিয়ে দেখা গেল ৫ বারের পরও login হচ্ছে → **Fail** → bug log (`BUG-01`)। Fix এলে retest ও regression।
- **Phase 6:** Test Summary Report, Pass percentage, open bugs, lessons learned ও archive।

**e. In real teams**
Phase 1–5-এ Junior QA সরাসরি কাজ করেন (Dev/DevOps environment-এ সাহায্য করে, BA/PO/Dev requirement clear করেন)। Phase 6-এ Test Summary Report usually **Test Lead** বানান, আর Junior QA হিসেবে আপনি execution data দিয়ে সাহায্য করেন।

**f. Edge cases & gotchas**
- **Same account for lock test:** `rahim@test.com` দিয়েই যদি lock test চালান, তাহলে account lock হয়ে বাকি valid login test-গুলো আটকে যাবে—তাই lock test-এর জন্য আলাদা test account লাগবে।
- **Skipping peer review:** একা test case লিখে সরাসরি execution-এ গেলে নিজের চোখে না পড়া scenario বাদ পড়ে যায়।
- **Phase 3 details boundary:** Test case লেখার deep rules আমরা এখানে টানব না—সেটার details পরের Module 02-এ আছে।

**g. Dev bridge**
Software development-এ যেমন আপনি coding শুরুর আগে spec review, architecture design, coding, staging deploy, PR review, আর release notes করেন—STLC-র ৬টা phase QA-র দিক থেকে ঠিক একই disciplined pipeline।

**h. Connects to**
৬টা phase-এর ভেতরে কী হয় তা আমরা দেখলাম। কিন্তু এক phase থেকে আরেক phase-এ যাওয়ার দরজাটা কীভাবে control হয়? সেটাই পরের idea: **Entry Criteria ও Exit Criteria**।

**i. Quick check**
Phase 4 (Test Environment Setup)-এ lock test-এর জন্য কেন আলাদা test account রাখতে হয়?
*Answer:* কারণ lock test শেষে ওই account locked হয়ে যাবে; একই account use করলে বাকি login test-গুলো আর ওই account দিয়ে চালানো যাবে না।

---

## Idea 3: Entry Criteria & Exit Criteria — The Quality Gates

**a. What it is**
**Entry criteria** হলো সেই condition-গুলো, যেগুলো না মিললে কোনো phase বা testing শুরু করা ঠিক না। আর **Exit criteria** হলো সেই condition-গুলো, যেগুলো মিললে phase-টা শেষ ধরা যায়। দুটোই আগে থেকে লিখে রাখা gate, যেগুলো testing শুরু ও শেষের decision-কে opinion থেকে proof-এ নিয়ে আসে।
- **Formal definition:** **Entry Criteria** define the preconditions that must be satisfied before a testing phase can start, whereas **Exit Criteria** define the measurable conditions that must be met to conclude a phase or release testing.

**b. Why it exists**
Entry criteria না থাকলে QA ভাঙা build বা clear না হওয়া requirement নিয়েই testing শুরু করে ফেলেন, আর পুরো সময় নষ্ট হয়। আর Exit criteria না থাকলে `"testing কখন শেষ?"` প্রশ্নের উত্তর হয়ে যায় কারো personal opinion, কোনো proof না।

**c. How it works**
1. **Test Planning (Phase 2)**-এর সময় পুরো team মিলে প্রতিটা phase-এর Entry ও Exit criteria ঠিক করে এবং **Test Plan**-এ লিখে রাখে।
2. Condition-গুলো সবসময় **measurable (মাপা যায় এমন)** হতে হয়—`"enough test হয়েছে"`-এর মতো ঝাপসা কথা লেখা যাবে না, যাতে যে কেউ দেখে হ্যাঁ/না বলতে পারে।
3. Phase শুরু করার আগে QA checklist মেলান (Entry); শেষ করার আগে আবার checklist মেলান (Exit)।

**d. Worked example**
আমাদের **Login feature**-এর **Test Execution (Phase 5)**-এর জন্য:
- **Entry Criteria:**
  1. Requirement clarified (lock-এর rule সহ)।
  2. Test cases peer reviewed।
  3. Staging-এ build deployed।
  4. Test account (`rahim@test.com` / `Pass@123` + আলাদা lock account) ready।
- **Exit Criteria:**
  1. সব planned test cases চালানো হয়েছে।
  2. প্রতিটা Fail-এর জন্য bug logged আছে।
  3. কোনো Critical bug open নেই *(এই threshold team ঠিক করে)*।
  4. Test Summary Report ready।

**e. In real teams**
Test Lead বা QA Lead Test Planning-এর সময় PO/Dev Lead-এর সাথে align করে criteria ঠিক করেন এবং Test Plan doc বা Jira release checklist-এ রাখেন। Execution শুরুর আগে Junior QA নিজেও check করে দেখেন Entry মিলেছে কি না।

**f. Edge cases & gotchas**
- **Entry criteria না মিললে কী করবেন? (Key Rule):** কখনোই চুপচাপ testing শুরু করে দেবেন না! যে condition মেলেনি তার risk লিখে Lead বা Manager-কে জানাবেন—testing তবুও শুরু হবে কি না, সেই decision নেবেন Lead বা Manager।
- **Vague Exit Criteria:** `"সব ঠিকঠাক মনে হচ্ছে"` বা `"enough test হয়েছে"` কোনো Exit criteria না; মাপা যায় এমন সংখ্যা বা condition লিখুন।
- **Critical bug threshold:** "Zero Critical bug" বা কোন bug নিয়ে release হবে—এটা কোনো universal fixed law না, প্রতিটা project-এ team মিলে threshold ঠিক করে।

**g. Dev bridge**
GitHub-এ Pull Request merge করার আগে যেমন Branch Protection Rules থাকে (tests green হতে হবে, 1 reviewer approve লাগবে)—Entry আর Exit criteria হলো QA phase-এর ঠিক সেই automated/manual merge gate।

**h. Connects to**
Gate-গুলো তো ঠিক হলো। এখন প্রতিটা phase-এর gate পেরিয়ে হাতে ঠিক কী কী document বা proof বের হয়, আর Test Strategy বনাম Test Plan-এর তফাৎ কী—তা দেখব পরের idea-তে।

**i. Quick check**
Staging build এখনো ঠিকমতো deploy হয়নি, কিন্তু deadline কাছাকাছি। Junior QA হিসেবে আপনার কী করা উচিত?
*Answer:* Entry criteria মেলেনি, তাই চুপচাপ testing শুরু করা যাবে না। Risk-টা লিখে Test Lead বা Manager-কে জানাতে হবে, আর তারা পরের decision নেবেন।

---

## Idea 4: Test Strategy vs Test Plan & Key Test Deliverables

**a. What it is**
প্রতিটা STLC phase শেষে যে output তৈরি হয়, সেগুলোই **Test Deliverables**—মানে QA-র কাজের proof। এর মধ্যে সবচেয়ে বেশি যে দুটো document গুলিয়ে যায়, তা হলো **Test Strategy** আর **Test Plan**। **Test Strategy** হলো high-level rule—পুরো company বা product জুড়ে testing কীভাবে হবে। আর **Test Plan** হলো একটা project বা release-এর details সহ plan।
- **Formal definition:** **Test Deliverables** are the artifacts produced across STLC phases as verifiable evidence of testing work. A **Test Strategy** is an organization- or product-level high-level testing guideline that rarely changes, whereas a **Test Plan** is a project- or release-level document detailing scope, approach, environment, schedule, roles, criteria, risks, and deliverables.

**b. Why it exists**
Deliverables না থাকলে কেউ জিজ্ঞেস করলে আপনি দেখাতে পারবেন না কী কী test করেছেন, কোন bug পেয়েছেন, আর কোন build-এ test হয়েছে। আবার Strategy আর Plan আলাদা করে না বুঝলে প্রতিটা ছোট sprint-এ company-র rule নতুন করে লিখতে গিয়ে সময় নষ্ট হয়, অথবা project-এর detail বাদ পড়ে যায়।

**c. How it works**
**Test Strategy vs Test Plan:**
- **Test Strategy:** High-level rule · পুরো company/product জুড়ে · খুব কম বদলায়।
- **Test Plan:** Project/release-এর details · project বদলালে বদলায়। *(ছোট team-এ আলাদা Strategy না লিখে Plan-এর ভেতরেই approach রাখা হয়।)*

**6-Phase Deliverables Map:**
| STLC Phase | Key Deliverables |
|---|---|
| 1. Requirement Analysis | প্রশ্নের list + Testable requirement list |
| 2. Test Planning | Test Plan + Estimation |
| 3. Test Case Development | Test Cases + Test Data |
| 4. Environment Setup | Environment ready confirmation |
| 5. Test Execution | Execution results + Bug Reports |
| 6. Test Closure | Test Summary Report + Lessons learned |

**d. Worked example**
- **Strategy vs Plan check:** `"Login feature-এর জন্য আমরা Chrome আর Firefox-এ test করব"`—এটা **Test Plan**-এর কথা, কারণ এটা একটা project আর feature-এর decision।
- **Bug Report Deliverable (`BUG-01`, `TC_LOGIN_05` Fail হওয়ার পর):**
  - **Title:** 5 ভুল password-এর পরও account lock হচ্ছে না
  - **Steps:** `rahim@test.com` আর ভুল password পাঁচবার দিলাম, তারপর 6th বার `Pass@123` দিলাম
  - **Expected:** account locked message
  - **Actual:** Dashboard খুলে যায়
  *(Steps ছাড়া দিলে Dev bug reproduce করতে পারবেন না, আর `"cannot reproduce"` বলে ফেরত পাঠাবেন!)*
- **Test Summary Report Deliverable:** মোট কতগুলো test চলল, কতগুলো Pass/Fail/Blocked, কোন bug এখনো open, আর metrics (Pass percentage, open bug)।

**e. In real teams**
Test Plan ও Test Summary Report usually Test Lead বা Senior QA maintain করেন (ছোট team-এ QA নিজেও করেন)। Junior QA প্রতিদিন Test Cases, Execution Results, আর Bug Reports লেখেন (Jira, Google Sheets, বা TestRail-এ) এবং Closure-এ Summary Report-এর data দেন।

**f. Edge cases & gotchas**
- **Blocked vs Fail (Key Rule):** Staging environment down থাকলে test case-কে **`Blocked`** mark করবেন, **`Fail`** না। কারণ এটা app-এর bug না; Fail দিলে Dev অযথা এমন bug খুঁজতে বসবেন যেটা আসলে নেই।
- **Honest Summary Report (Key Rule):** Summary Report-এ কখনোই Fail লুকাবেন না, আর কোন build-এ test হয়েছে সেটাও লিখে রাখবেন। Report ছোট হলেও লিখতে হবে।
- **Numbers in Summary Report:** Pass percentage বা open bug-এর সংখ্যা প্রতিটা project-এ আলাদা—এখানে আমরা শুধু format-টা শিখছি।

**g. Dev bridge**
Test Strategy হলো company-র **Engineering RFC / Coding Guidelines** (খুব কম বদলায়), আর Test Plan হলো একটা নতুন feature-এর **Technical Design Doc / Sprint Spec** (প্রতি project-এ নতুন করে লেখা হয়)।

**h. Connects to**
আমাদের হাতে Test Cases, Bug Reports, আর Summary Report চলে এল। কিন্তু কীভাবে নিশ্চিত হব যে একটা requirement-ও test case ছাড়া বাদ পড়ে যায়নি? সেটার জন্যই পরের idea: **RTM**।

**i. Quick check**
Staging server down থাকায় `TC_LOGIN_01` চালানো গেল না। এর status `Fail` নাকি `Blocked` দেবেন? কেন?
*Answer:* `Blocked`। কারণ এটা app-এর bug না, environment-এর problem। `Fail` দিলে Dev ভুল করে app-এর code-এ bug খুঁজতে বসবেন।

---

## Idea 5: Requirement Traceability Matrix (RTM) Basics

**a. What it is**
**RTM (Requirement Traceability Matrix)** হলো একটা সহজ table, যেটা দেখায় কোন requirement-এর জন্য কোন test case লেখা হয়েছে, আর execution-এর পর তার result ও bug কী। সোজা কথায়, requirement থেকে test case আর result পর্যন্ত link দেখানোর map।
- **Formal definition:** A **Requirement Traceability Matrix (RTM)** is a document—usually a table—that maps each requirement to its corresponding test cases, execution statuses, and defect IDs to verify full test coverage and identify gaps.

**b. Why it exists**
RTM না থাকলে কোনো একটা requirement test ছাড়াই চুপচাপ বাদ পড়ে থাকতে পারে, কেউ টেরও পাবে না। আবার release-এর আগে PO যদি জিজ্ঞেস করেন `"5-attempt lock-টা কি test হয়েছে?"`, RTM দেখে ১০ সেকেন্ডেই proof সহ উত্তর দেওয়া যায়।

**c. How it works**
1. Requirement Analysis থেকে পাওয়া প্রতিটা testable requirement-কে একটা ID দিয়ে table-এর row হিসেবে বসান।
2. Test Case Development-এ লেখা সংশ্লিষ্ট Test Case ID-গুলো প্রতিটা requirement-এর পাশে map করুন।
3. **Gap check:** কোনো requirement-এর পাশে কোনো test case না থাকলে, সেটাই **coverage gap**—তখনই test case লিখে gap ভরতে হবে।
4. Test Execution-এর সময় প্রতিটা row-তে Pass/Fail status আর কোনো bug এলে তার Bug ID আপডেট করুন।

**d. Worked example**
আমাদের **Login feature**-এর RTM *(ID আর status এখানে example)*:

| Req ID | Requirement | Test Case ID(s) | Status | Bug ID |
|---|---|---|---|---|
| `REQ-L1` | Valid login | `TC_LOGIN_01` | Pass | — |
| `REQ-L2` | ভুল password-এ error | `TC_LOGIN_02`, `TC_LOGIN_03` | Pass | — |
| `REQ-L3` | 5 failed attempts-এ lock | `TC_LOGIN_05`, `TC_LOGIN_06` | Fail | `BUG-01` |

এখানে ধরুন `REQ-L4` ("Successful login হলে failed attempt counter reset হবে") যোগ হলো, কিন্তু পাশে কোনো `TC_LOGIN` নেই—তাহলে সেটাই gap! সাথে সাথে নতুন test case লিখে gap ভরতে হবে।

**e. In real teams**
ছোট বা startup team-এ RTM usually Google Sheets বা Excel-এ রাখা হয়। বড় team-এ Jira + Xray/Zephyr-এর মতো tool-এ Requirement ticket-এর সাথে Test Case link করে auto-generated RTM দেখা যায়। *(VERIFY: exact tool features vary by Jira plugin setup.)*

**f. Edge cases & gotchas**
- **Stale RTM (Key Rule):** Requirement বদলালে **test case আর RTM দুটোই update** করবেন। পুরনো RTM ভুল confidence দেয়—মনে হয় সব cover হয়েছে, আসলে নতুন বা বদলানো requirement test ছাড়াই থেকে যায়।
- **1-to-Many mapping:** একটা requirement-এর জন্য শুধু একটা test case থাকবে এমন না; যেমন `REQ-L2`-এর জন্য `TC_LOGIN_02` ও `TC_LOGIN_03`, আর `REQ-L3`-এর জন্য `TC_LOGIN_05` ও `TC_LOGIN_06` থাকতে পারে।

**g. Dev bridge**
RTM অনেকটা backend-এর **API route-to-test coverage map** বা **Foreign Key relation**-এর মতো—যেমন আপনি check করেন প্রতিটা endpoint-এর integration test আছে কি না, RTM-ও ঠিক সেভাবে check করে প্রতিটা requirement-এর test case আছে কি না।

**h. Connects to**
RTM দিয়ে আমরা coverage guarantee করলাম। এবার পুরো testing-টা শুরু করার আগে কত সময় লাগবে তা কীভাবে আন্দাজ করব এবং একটা complete Basic Test Plan কীভাবে ভরব—তা দেখব শেষ idea-তে।

**i. Quick check**
RTM table-এ একটা requirement-এর পাশে কোনো Test Case ID লেখা নেই। এর মানে কী, আর QA-র কী করা উচিত?
*Answer:* এর মানে সেখানে একটা **coverage gap** আছে—ওই requirement-এর জন্য কোনো test লেখা হয়নি। QA-কে তখন নতুন test case লিখে সেই gap ভরতে হবে এবং RTM update করতে হবে।

---

## Idea 6: Basic Test Planning & High-Level Test Estimation

**a. What it is**
**Basic Test Planning** মানে testing শুরুর আগে একটা এক-পাতার বা গোছানো document-এ সব key decision লিখে রাখা (Objective, Scope, Approach, Environment, Test Data, Roles, Entry/Exit, Risks, Deliverables, Estimate)। আর **Test Estimation** হলো আগেই আন্দাজ করা, পুরো testing-এ কতটা সময় লাগবে।
- **Formal definition:** **Test Planning** defines the scope, approach, resources, schedule, risks, criteria, and deliverables of a testing effort, while **Test Estimation** forecasts the time and effort required to complete those testing activities using structured techniques.

**b. Why it exists**
Estimation না করলে deadline-এর আগের দিন হঠাৎ দেখবেন সময় শেষ, অথচ অর্ধেক test এখনো বাকি! আর Scope আগে থেকে Test Plan-এ লেখা না থাকলে release-এর পরে কেউ এসে বলবে, `"Password reset test হলো না কেন?"`—তখন আপনার কাছে কোনো written proof থাকবে না।

**c. How it works**
Test Estimation-এর সবচেয়ে common **৩টা উপায়**:
1. **Work Breakdown (WBS):** পুরো কাজটাকে ছোট ছোট ভাগে ভেঙে (যেমন test case লেখা + execution), প্রতিটার সময় যোগ করা।
2. **Experience-based:** আগের একই ধরনের feature test করতে কত সময় লেগেছিল, সেটা দেখে আন্দাজ করা।
3. **Three-Point Estimation (PERT Formula):** তিনটা সময় ধরে weighted average বের করা:
   - `O` = Optimistic (সব ঠিকঠাক চললে কম সময়)
   - `M` = Most Likely (সবচেয়ে realistic সময়)
   - `P` = Pessimistic (ঝামেলা বা bug বেশি এলে বেশি সময়)
   - Formula: **`E = (O + 4M + P) / 6`**

**d. Worked example**
আমাদের **Login feature**-এর জন্য *(সংখ্যাগুলো শুধু example)*:
- **Work Breakdown:** ধরুন `12`টা test case। প্রতিটা লিখতে average `15` মিনিট → `12 × 15 = 180` মিনিট (`3` ঘণ্টা)। আর প্রতিটা চালাতে average `5` মিনিট → `12 × 5 = 60` মিনিট (`1` ঘণ্টা)।
- **Experience-based:** আগের sprint-এ এমনই একটা form feature-এ প্রায় ১ দিন লেগেছিল, তাই একই রেঞ্জে ধরা।
- **Three-Point Estimation:** ধরুন `O = 4` ঘণ্টা, `M = 6` ঘণ্টা, `P = 12` ঘণ্টা।
  - `E = (4 + 4×6 + 12) / 6 = (4 + 24 + 12) / 6 = 40 / 6 ≈ 6.7` ঘণ্টা → Basic Test Plan-এ rounded করে প্রায় **`৭ ঘণ্টা`** (example)।

**e. In real teams**
Sprint Planning বা Phase 2 (Test Planning)-এ Test Lead বা QA Engineer estimate দেন। Junior QA-কে শুরুতে পুরো project-এর estimate করতে হয় না, কিন্তু নিজের assigned story-র জন্য Work Breakdown করে সময় বলতে জানতে হয়।

**f. Edge cases & gotchas**
- **Forgetting retest & bug logging time:** শুধু test case লেখা ও প্রথমবার চালানোর সময় ধরলে হবে না—bug log, Dev fix-এর পর retest, আর environment delay-এর জন্য buffer (যেমন Three-Point-এর `P`) ধরতে হয়।
- **Treating estimate as a promise:** Estimate হলো educated guess, ১০০% গ্যারান্টি না; নতুন বড় requirement বা blocker এলে re-estimate করে team-কে জানাতে হয়।
- **Out-of-scope omission:** Test Plan-এ শুধু In-Scope লিখলে হয় না, **Out-of-Scope** (যেমন `Password reset`) আলাদা করে লিখতে হয়, নাহলে পরে ভুল বোঝাবুঝি হয়।

**g. Dev bridge**
Developer-রা যেমন Sprint Planning-এ একটা feature-কে subtasks-এ ভেঙে (API, UI, Unit Test) hours বা story points estimate করেন—QA-র Work Breakdown আর Three-Point estimation ঠিক একই লজিকে কাজ করে।

**h. Connects to**
এখন আমাদের হাতে ৬টা STLC phase, Entry/Exit gate, Deliverables, RTM, Estimation, আর Test Plan-এর সব piece আছে। চলুন, পুরোটা একসাথে **Mental Model Diagram** আর **Walkthrough Demo**-তে সাজিয়ে দেখি।

**i. Quick check**
Three-Point Estimation-এ যদি `O = 4`, `M = 6`, `P = 12` ঘণ্টা হয়, তাহলে estimated সময় কত?
*Answer:* `(4 + 4×6 + 12) / 6 = (4 + 24 + 12) / 6 = 40 / 6 ≈ 6.7` ঘণ্টা (প্রায় ৭ ঘণ্টা)।

---

## MENTAL MODEL DIAGRAM

```text
SDLC: Requirement -> Design -> Code -> Test -> Release
                                 |
STLC (Non-linear, repeats per Agile sprint; Phase 1-3 start before Code):
 [1.Req Analysis] -> [2.Test Planning] -> [3.TC Dev]
        ^                                      |
        | (Req changes: loop back + update RTM)v
 [6.Test Closure] <- [5.Test Execution] <- [4.Env Setup]

Every Phase Gate: [Entry] -> [Work] -> [Exit] -> [Deliverable]
RTM links: REQ-L1..L3 -> TC_LOGIN_01..06 -> Pass/Fail -> BUG-01
```

---

## WALKTHROUGH DEMO

> **Instructor Demo (One-Way):** এখানে আমরা আমাদের demo web app-এর **Login feature** নিয়ে (A) পুরো ৬-phase STLC workflow আঁকব, এবং (B) একটা complete Basic Test Plan section ধরে ধরে ভরব।

### Part A: Login Feature-এর STLC Workflow (6 Phases)

| Phase | Entry Criteria | Main Activity (Login Feature) | Exit Criteria | Deliverable |
|---|---|---|---|---|
| **1. Requirement Analysis** | Login spec/requirement পাওয়া গেছে | Requirement পড়া (`email + password`, `5 failed attempts lock`), প্রশ্ন লেখা (5th না 6th? কতক্ষণ locked? counter reset?), BA/PO/Dev-কে জিজ্ঞেস করা | সব প্রশ্নের উত্তর clear | প্রশ্নের list + Testable requirement list |
| **2. Test Planning** | Testable requirement list ready | Scope (in/out), Approach, Environment, Roles, Entry/Exit, Risks, Estimation ঠিক করা | Team Test Plan-এ agree করেছে | Test Plan + Estimation (~৭ ঘণ্টা example) |
| **3. Test Case Development** | Test Plan approved | `TC_LOGIN_01` (`rahim@test.com`/`Pass@123` → Dashboard), `TC_LOGIN_02/03`, `TC_LOGIN_05/06` লেখা + peer review + RTM map | Peer review done, RTM-এ gap নেই | Test Cases + Test Data + Initial RTM |
| **4. Test Environment Setup** | Build & test data list ready | Staging-এ build deploy (Dev/DevOps), `rahim@test.com` / `Pass@123` তৈরি, lock test-এর জন্য আলাদা account তৈরি | Staging accessible ও data ready | Environment ready confirmation |
| **5. Test Execution** | Req clarified, TCs reviewed, Staging deployed, test accounts ready | TCs চালানো: `TC_LOGIN_01..03` Pass; `TC_LOGIN_05` Fail → `BUG-01` log; fix হলে retest + regression | সব planned TC run, Fail-এর bug logged, 0 Critical open (team threshold) | Execution results + Bug Reports (`BUG-01`) + Updated RTM |
| **6. Test Closure** | Execution Exit criteria মিলেছে | Test Summary Report লেখা (counts, Pass %, open bugs, build info), lessons learned, artifacts archive | Summary Report signed off & archived | Test Summary Report + Lessons learned |

*(Note: মাঝপথে requirement বদলালে Phase 1-এ ফিরে গিয়ে Test Cases আর RTM দুটোই update করতে হবে।)*

---

### Part B: Login Feature-এর Basic Test Plan (Filled Template)

| Test Plan Section | Login Feature-এর জন্য যা বসবে |
|---|---|
| **1. Objective** | Login feature ঠিকমতো কাজ করছে কি না check করা। |
| **2. Scope** | **In-Scope:** Valid login, invalid login, এবং `5-attempt` account lock।<br>**Out-of-Scope:** Password reset *(এই sprint-এ নেই)*। |
| **3. Approach** | Manual functional testing। |
| **4. Environment** | Staging server; **Chrome** ও **Firefox** browser। |
| **5. Test Data** | Valid account: `rahim@test.com` / `Pass@123`; আর lock test-এর জন্য **আলাদা একটা test account**। |
| **6. Roles** | QA: Test case লেখা, চালানো, bug log করা ও data দেওয়া; Dev: Bug fix করা (Dev/DevOps: staging deploy; Test Lead: Summary Report)। |
| **7. Entry Criteria** *(Execution)* | Requirement clarified (lock rule সহ); Test cases peer reviewed; Staging-এ build deployed; `rahim@test.com` / `Pass@123` ও আলাদা lock account ready। |
| **8. Exit Criteria** *(Execution)* | সব planned test cases চালানো হয়েছে; প্রতিটা Fail-এর bug logged আছে; কোনো Critical bug open নেই *(threshold team ঠিক করে)*; Test Summary Report ready। |
| **9. Risks** | (1) Lock test চালালে account locked হয়ে যায় (আলাদা account লাগবে); (2) Sprint চলাকালীন requirement বদলাতে পারে। |
| **10. Deliverables** | Test Cases, Bug Reports (যেমন `BUG-01`), RTM, Test Summary Report। |
| **11. Estimate** | প্রায় **৭ ঘণ্টা** *(example — Three-Point: `O=4, M=6, P=12 → ≈ 6.7` ঘণ্টা)*। |
