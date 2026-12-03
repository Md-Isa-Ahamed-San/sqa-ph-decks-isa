# STUDY 1 — DEEP DIVE: M01 V05 — Testing Levels & Box Approaches

> **Target reader:** Developer & instructor preparing to teach absolute beginners (Bangla-English mix, one-way recorded video).
> **Running example:** Course demo web app — **Login Feature** (`rahim@test.com`, `Pass@123`, min 8 chars + uppercase + number + special char, Login form `pass` vs API `password` mismatch, 5 wrong attempts → account locked, database column `failed_attempts = 5`, client UAT lock message feedback).
> - *Why chosen:* একটাই Login feature দিয়ে চারটা Testing Level (একটা ছোট function থেকে শুরু করে client sign-off পর্যন্ত) আর তিনটা Box Approach (Black, White, Grey) পাশাপাশি compare করা যায়—নতুনদের বারবার নতুন feature বুঝতে গিয়ে মাথা ঘুরাতে হয় না।

---

## COVERAGE TABLE

| Curriculum Bullet (M01 V05) | Covered by Idea(s) |
|---|---|
| 1. Levels of testing: Unit, Integration, System and User Acceptance Testing (UAT) | Idea 1, Idea 2, Idea 6 |
| 2. Alpha and Beta testing | Idea 3 |
| 3. Black-box testing: concepts and focus | Idea 4, Idea 6 |
| 4. White-box and gray-box testing: differences and use cases | Idea 5, Idea 6 |
| 5. **Walkthrough:** Label 8 sample testing activities with the right level and box approach | Walkthrough Demo (supported by Ideas 1–6) |

---

## OVERVIEW

- **TOPIC TYPE:** Concept + Classification Practical — এখানে শুধু নাম মুখস্থ করালে হবে না; একজন beginner যেন যেকোনো testing task দেখেই সাথে সাথে বলতে পারে এটা কোন **Level** (কত বড় অংশ) আর কোন **Box Approach** (ভেতরের code কতটুকু দেখা হচ্ছে), তা একটাই Login feature দিয়ে হাতে-কলমে দেখাতে হবে।
- **CORE IDEA:** **Testing Level** বলে আমরা app-এর কত বড় অংশ test করছি (Unit → Integration → System → Acceptance), আর **Box Approach** বলে test করার সময় ভেতরের code কতটুকু দেখছি (Black, White, Grey)।
- **WHY A JUNIOR QA CARES:** Real project-এ developer প্রায়ই বলে, `"আমার unit test সব pass!"`—তবু browser-এ Login ভেঙে থাকে! Level আর Box আলাদা করে না বুঝলে একজন Junior QA বুঝতে পারবেন না bug-টা কোন ধাপে লুকিয়ে আছে, কখন database check করবেন, আর UAT-তে client-এর নতুন চাওয়াকে ভুল করে bug বলে report করে ফেলবেন।
- **ROADMAP (6 Ideas):**
  1. **Testing Levels — Unit & Integration Testing** — ছোট function থেকে দুটো part জোড়া লাগানো (`validatePassword`, `pass` vs `password` mismatch, `stub`) (Bullet 1)
  2. **Testing Levels — System Testing & UAT** — পুরো app real user-এর মতো check করা, আর client-এর হাতে Bug vs Change Request ও Sign-off (Bullet 1)
  3. **Alpha and Beta Testing** — Release-এর আগে company-র ভেতরে (Alpha) বনাম বাইরের real user-এর হাতে (Beta) acceptance check (Bullet 2)
  4. **Box Approaches Overview & Black-Box Testing** — ভেতরের code কতটুকু দেখছি, Manual/Automation-এর সাথে পার্থক্য, আর শুধু screen দেখে user-এর চোখে testing (Bullet 3)
  5. **White-Box & Grey-Box Testing** — Code পড়ে coverage check করা (`login` 2-`if` code) বনাম UI + database (`failed_attempts = 5`) মিলিয়ে দেখা (Bullet 4)
  6. **Level × Box Matrix & The 4 Core Rules** — Level আর Box একসাথে কীভাবে চলে, আর কাজের সময় মনে রাখার ৪টা core rule (Bullets 1, 3, 4, 5 prep)

---

## IDEA 1: Testing Levels — Unit & Integration Testing

**a. What it is**
Testing এক ধাপে হয় না—অনেক রকম size-এর হয়। **Testing Level** মানে হলো testing-এর ধাপ, যেটা বলে আমরা app-এর **কত বড় অংশ** test করছি। আমরা একদম ছোট অংশ থেকে শুরু করে ধীরে ধীরে বড় অংশে যাই।
- **Unit Testing (Component Testing):** একটা ছোট অংশ, যেমন একটা function, পুরো app থেকে আলাদা করে test করা।
  - *Formal English definition:* **Unit (Component) Testing** is the testing of individual software components (such as functions, methods, or classes) in isolation from the rest of the system.
- **Integration Testing:** আলাদা আলাদা part জোড়া লাগার পর, তারা নিজেদের মধ্যে ঠিকমতো কথা বলছে কি না, সেটা check করা।
  - *Formal English definition:* **Integration Testing** is the testing of interfaces and interactions between integrated components or modules to detect defects in how they communicate.

**b. Why it exists**
ছোট level থেকে শুরু করার বড় কারণ হলো: ছোট level-এ bug ধরা পড়লে তার কারণ খোঁজা সহজ, কারণ দেখার জায়গা কম। পুরো app-এ গিয়ে bug পেলে কোন part-এ problem সেটা বের করতেই অনেক সময় চলে যায়। আবার শুধু Unit Testing যথেষ্ট না—কারণ প্রতিটা part একা একা ঠিক থাকলেও জোড়া লাগানোর জায়গায় data বা field name না মিললে পুরো feature ভেঙে যেতে পারে!

**c. How it works (step by step)**
1. **Unit level-এ:** Developer কোনো একটা function আলাদা করে নেয়, বাকি app বা database না চালিয়েই কয়েকটা input দিয়ে return value check করে।
2. **Integration level-এ:** যখন Frontend form, Backend API, আর Database একসাথে যুক্ত হয়, তখন check করা হয় এক part থেকে পরের part-এ ঠিক format-এ data যাচ্ছে কি না এবং ঠিক response ফিরছে কি না।
3. **Stub use করা:** অনেক সময় Integration test-এর সময় Backend তখনো ready থাকে না। তখন Backend-এর জায়গায় একটা fake response বসিয়ে test করা হয়—এর নাম **stub**। এতে Backend-এর জন্য বসে থাকতে হয় না।

**d. Worked example (Demo App — Login Feature)**
- **Unit Test (`validatePassword`):** Rule হলো কমপক্ষে ৮ character, একটা uppercase letter, একটা number, আর একটা special character।
  - `Pass@123` → `true`
  - `pass@123` → `false` (uppercase letter নেই)
  - `Pass@12` → `false` (মাত্র ৭ character)
  - খালি (`""`) → `false`
- **Integration Test (Login Form → API → Database):** ধরুন, Login form পাঠাচ্ছে `pass`, কিন্তু API চাইছে `password`। Form একা ঠিক, API একা ঠিক, দুটোর unit test-ই pass—তবু browser-এ login fail! এটাই integration bug। আর API তখনো ready না থাকলে একটা fake JSON response (**stub**) দিয়ে Frontend form check করা যায়।

**e. In real teams**
Unit tests usually **developer** নিজেই লেখে code লেখার সাথে সাথে (Jest, PyTest, JUnit ইত্যাদি tool-এ)। Integration testing করে **developer এবং QA দুজনেই**—API contract, payload, আর database connection ঠিক আছে কি না তা dev/staging environment-এ check করে।

**f. Edge cases & gotchas**
- **Gotcha 1 (Unit pass = App OK ভাবা):** সবচেয়ে বড় ভুল! আমাদের Login গল্পেই দেখলেন—সব unit test pass, তবু `pass` বনাম `password` mismatch-এর কারণে login ভেঙে গেছে।
- **Gotcha 2 (Stub-কে real backend ভাবা):** Stub দিয়ে সাময়িক test করা যায়, কিন্তু real Backend ready হলে অবশ্যই আসল API-র সাথে আবার Integration check করতে হবে।

**g. Dev bridge**
Developer হিসেবে আপনি যখন Jest বা PyTest-এ `expect(validatePassword("Pass@12")).toBe(false)` লেখেন, সেটাই **Unit Testing**। আর যখন Frontend `fetch("/api/login")` কল করে backend route-এ payload পাঠিয়ে 200 OK বা 400 Bad Request check করেন, সেটাই **Integration Testing**।

**h. Connects to**
আগের ভিডিওতে (M01 V04) আমরা STLC-র টেস্ট ধাপগুলো জেনেছি। এখানে আমরা দেখলাম ছোট function (**Unit**) আর part জোড়া লাগানো (**Integration**) কীভাবে কাজ করে। সব part ঠিকমতো জোড়া লাগার পর পুরো app একসাথে check করার পালা—সেটাই **Idea 2: System Testing & UAT**।

**i. Quick check**
**Q:** Form একা ঠিক, API একা ঠিক, দুটোর unit test-ই pass—তবু Login কাজ করছে না। এটা কোন level-এর bug?
**Answer:** **Integration bug**, কারণ আলাদা দুটো part জোড়া লাগার পর নিজেদের মধ্যে ঠিকমতো data (`pass` বনাম `password`) আদান-প্রদান করতে পারছে না।

---

## IDEA 2: Testing Levels — System Testing & User Acceptance Testing (UAT)

**a. What it is**
সব part জোড়া লাগার পর আসে বড় দুটো ধাপ: **System Testing** আর **User Acceptance Testing (UAT)**।
- **System Testing:** পুরো app-টাকে একজন real user-এর মতো শুরু থেকে শেষ পর্যন্ত test করা—এটাই একজন QA-র মূল কাজ।
  - *Formal English definition:* **System Testing** is the testing of a complete, integrated system as a whole to verify that it meets all specified functional and non-functional requirements.
- **User Acceptance Testing (UAT):** Release-এর আগে client বা end-user নিজে app চালিয়ে দেখে যে business-এর আসল প্রয়োজন মিটল কি না।
  - *Formal English definition:* **User Acceptance Testing (UAT)** is formal testing conducted by the client, business users, or stakeholders to validate that the system satisfies business needs and is ready for deployment.

**b. Why it exists**
Unit আর Integration-এ আমরা ভেতরের part আর সংযোগ দেখেছি, কিন্তু একজন আসল user তো browser খুলে পুরো journey-টা চালাবে! System Testing নিশ্চিত করে requirement-এ যা লেখা আছে পুরো app ঠিক তাই করছে। আর UAT-তে এসে প্রশ্নটাই বদলে যায়:
- System Test জিজ্ঞেস করে: **"ঠিকমতো বানানো হয়েছে?"** *(Built the product right?)*
- UAT জিজ্ঞেস করে: **"আমরা যা চেয়েছিলাম, এটাই কি?"** *(Built the right product?)*

**c. How it works (step by step)**
1. **System Testing-এ:** QA একটা production-like environment-এ (যেমন Staging) browser খুলে User Story ও requirement দেখে পুরো user journey run করে। এখানে আলাদা আলাদা function বা API না দেখে পুরো app-এর behavior দেখা হয়।
2. **UAT-তে:** QA-র System Testing শেষ হলে Client বা business representative নিজে বাস্তব কাজের মতো app চালায়।
3. **Bug vs Change Request আলাদা করা:** UAT-তে client কোনো আপত্তি তুললে আগে দেখতে হয়—এটা কি requirement-এ ছিল? থাকলে এবং ভুল কাজ করলে সেটা **bug**। আর requirement-এ ছিল না, client এখন নতুন কিছু চাইছে—তাহলে সেটা **change request**।
4. **Sign-off:** সব দেখে Client খুশি হয়ে লিখে approval দিলে তাকে বলে **sign-off**, যার পর app release হয়।

**d. Worked example (Demo App — Login Feature)**
- **System Test (QA):**
  1. প্রথমে Register করি।
  2. তারপর Login করি `rahim@test.com` আর `Pass@123` দিয়ে।
  3. Profile page আসে।
  4. পাঁচবার ভুল password দিলে account locked হয়ে যায়।
  এখানে আমরা check করলাম requirement-এ যা লেখা আছে, পুরো app ঠিক তাই করছে কি না।
- **UAT (Client):** Client নিজে ৫ বার ভুল password দিয়ে lock message দেখে বলল, `"Lock message আমার customer-এর কাছে বেশি কঠিন লাগছে।"` এটা **bug না**, কারণ requirement অনুযায়ী এটা ভুল ছিল না—client এখন নতুন wording চাইছে। এর নাম **change request**। এরপর সব মিললে client লিখে **sign-off** দেয়।

**e. In real teams**
**System Testing** চালায় QA team (QA/Staging environment-এ, Test Cases ও Requirement doc দেখে)। **UAT** চালায় Client, Product Owner, বা business user-রা (UAT environment-এ); QA team অনেক সময় support দেয় এবং feedback-গুলো Bug না Change Request তা আলাদা করতে সাহায্য করে।

**f. Edge cases & gotchas**
- **Gotcha 1 (Change Request-কে Bug বলে report করা):** Bug আর change request আলাদা করে না বুঝলে মনে হবে team ভুল করেছে, অথচ আসলে চাওয়াটাই নতুন! তাই UAT-তে সবকিছুকেই blind-ভাবে bug বলা যাবে না।
- **Gotcha 2 (মৌখিক approval-এ release করা):** Client ফোনে `"হ্যাঁ ঠিক আছে"` বললেই হয় না—সবসময় written **sign-off** (email বা Jira approval) নেওয়া জরুরি, যাতে পরে কোনো confusion না থাকে।

**g. Dev bridge**
Developer হিসেবে System Testing হলো যখন পুরো frontend, backend, database একসাথে deploy করে browser-এ end-to-end flow চালানো হয়। আর UAT হলো sprint review বা demo-র পর client নিজে staging link-এ ঢুকে `"হ্যাঁ, এটাই আমি চেয়েছিলাম, live করে দিন"` বলা।

**h. Connects to**
Idea 1-এ আমরা Unit ও Integration দেখলাম, আর Idea 2-এ System ও UAT দিয়ে ৪টা core Testing Level শেষ করলাম। কিন্তু বাস্তব product company-তে UAT ছাড়াও release-এর আগে আরও দুটো পরিচিত acceptance ধাপ আছে—সেটাই **Idea 3: Alpha and Beta Testing**।

**i. Quick check**
**Q:** UAT-তে client বলল, `"Lock message-টা customer-এর কাছে বেশি কঠিন লাগছে, এটা সহজ করে দিন।"`—এটা কি Bug নাকি Change Request? কেন?
**Answer:** এটা **Change Request**, কারণ requirement অনুযায়ী app ভুল কাজ করেনি; client এখন নতুন wording চাইছে।

---

## IDEA 3: Alpha and Beta Testing

**a. What it is**
অনেক software শুধু একজন client-এর জন্য না, বরং হাজার হাজার সাধারণ user-এর জন্য বানানো হয় (যেমন mobile app বা public web app)। তখন release-এর আগে Acceptance Testing-এর দুটো popular রূপ use হয়: **Alpha Testing** আর **Beta Testing**।
- **Alpha Testing:** Product বাইরের user-দের দেওয়ার আগে company-র নিজের ভেতরে (controlled environment-এ) internal team বা staff-দের দিয়ে চালানো acceptance test।
  - *Formal English definition:* **Alpha Testing** is a type of acceptance testing performed at the developer's site or in a controlled internal environment by internal staff or surrogate users before releasing the software to external customers.
- **Beta Testing:** Alpha শেষ হওয়ার পর আসল release-এর আগে সীমিত সংখ্যক real external user-দের কাছে app দেওয়া হয়, যাতে তারা নিজেদের real device ও environment-এ চালিয়ে feedback দেয়।
  - *Formal English definition:* **Beta Testing** is a type of acceptance testing performed by real external users in their own real-world environments before full commercial release to gather feedback and uncover environment-specific issues.

**b. Why it exists**
QA team অফিসের ভালো Wi-Fi আর পরিচিত ২–৩টা laptop/phone-এ test করে। কিন্তু বাইরের real user-রা পুরোনো phone, slow network, আলাদা browser, আর অদ্ভুত সব ব্যবহারের ধরন নিয়ে app চালায়। Alpha আগে বড় bug-গুলো অফিসের ভেতরেই আটকে দেয়, আর Beta হাজার রকম real-world environment থেকে শেষ মুহূর্তের bug ও usability feedback ধরে আনে।

**c. How it works (step by step)**
1. **Alpha Phase (ভেতরে):** System Testing শেষ হলে company-র internal employee-রা (যারা সরাসরি code লেখেনি, যেমন support বা operations team) এবং QA মিলে controlled staging environment-এ app চালায়। ধরা পড়া bug-গুলো দ্রুত fix করা হয়।
2. **Beta Phase (বাইরে):** Product মোটামুটি stable হলে একটি selected group-এর real user-কে (Closed Beta বা Open Beta) access দেওয়া হয়।
3. **Feedback & Fixes:** Beta user-দের দেওয়া bug report, crash log, আর usability feedback fix করে তারপর সবার জন্য final release করা হয়।

**d. Worked example (Demo App — Login & Account Lockout Release)**
ধরুন আমাদের course demo app-এর নতুন Login ও 5-attempt lockout feature সবার জন্য public release হবে:
- **Alpha Test:** অফিসের ভেতরেই ১০ জন internal team member staging server-এ `rahim@test.com`-এর মতো test account দিয়ে Login, ভুল password, আর account lockout flow চালিয়ে দেখল কোনো crash বা confusing message আছে কি না।
- **Beta Test:** এরপর ৫০ জন real external user-কে early access দেওয়া হলো। তাদের মধ্যে একজন পুরোনো Android phone-এর ছোট screen-এ দেখল lockout error message-এর শেষ লাইনটা কেটে যাচ্ছে—এটা তারা feedback হিসেবে জানাল, আর team full launch-এর আগেই fix করে দিল।

**e. In real teams**
Product-based company-তে (যেমন SaaS, mobile app, game) **Alpha Testing** চলে internal staging বা TestFlight/Internal Testing track-এ; **Beta Testing** চলে Google Play Open/Closed Beta, Apple TestFlight, বা web app-এর `"Beta"` opt-in toggle দিয়ে। *(Note: আমাদের 13-slide beginner video deck-এ ভিডিও ছোট রাখার জন্য Alpha/Beta আলাদা slide-এ রাখা হয়নি—এটা আপনার পূর্ণাঙ্গ study ও interview preparation-এর জন্য এখানে রাখা হলো।)*

**f. Edge cases & gotchas**
- **Gotcha 1 (Alpha আর Beta-র জায়গা গুলিয়ে ফেলা):** সহজ shortcut: **A**lpha = **A**t office (internal, controlled environment); **B**eta = **B**aire / external real users (uncontrolled real environment)।
- **Gotcha 2 (Beta-কে System Testing-এর বদলে চালানো):** Beta user-রা আপনার free QA না! System আর Alpha test বাদ দিয়ে কাঁচা app Beta-তে ছাড়লে real user-দের trust নষ্ট হয়।

**g. Dev bridge**
Developer হিসেবে আপনি যখন নতুন feature প্রথমে internal team-এর জন্য feature flag অন করেন, সেটা Alpha-র মতো। আর যখন ৫% real user-এর জন্য Canary বা Beta channel-এ release করে Sentry error আর user feedback দেখেন, সেটাই Beta।

**h. Connects to**
Idea 1–3-এ আমরা পুরো **Testing Level** অধ্যায় শেষ করলাম (Unit → Integration → System → Acceptance / Alpha & Beta)—মানে *"কত বড় অংশ test করছি"*। এবার আমরা দুই নম্বর বড় অক্ষ শিখব: *"test করার সময় ভেতরের code কতটুকু দেখছি"*—সেটাই **Idea 4: Box Approaches & Black-Box Testing**।

**i. Quick check**
**Q:** Alpha Testing আর Beta Testing-এর মূল পার্থক্য কী?
**Answer:** **Alpha Testing** হয় company-র ভেতরে controlled environment-এ internal team-এর মাধ্যমে, আর **Beta Testing** হয় বাইরের real user-দের মাধ্যমে তাদের নিজের real environment-এ।

---

## IDEA 4: Box Approaches Overview & Black-Box Testing

**a. What it is**
এতক্ষণ আমরা Level দেখলাম (কত বড় অংশ)। এবার দুই নম্বর কথা: **Box Approach**। এটা বলে, test করার সময় আমরা **ভেতরের code কতটুকু দেখছি**। Box তিনটা:
- **Black box:** ভেতরের কিছুই দেখি না—শুধু input দিই, output দেখি।
- **White box:** ভেতরের code পুরোটা দেখি।
- **Grey box:** ভেতরের কিছুটা জানি, যেমন database বা API structure।

এই Idea-তে আমাদের focus হলো **Black-Box Testing**: এখানে Tester কোনো source code দেখে না, শুধু screen বা UI দেখে input দেয় আর result check করে।
- *Formal English definition:* **Black-Box Testing** (also called *specification-based* or *behavioral testing*) is testing based on an analysis of the requirements or specifications without any knowledge of the internal code or structure of the system.

**b. Why it exists**
একটু ভাবুন—আমাদের app যে real user চালাবে, সে-ও তো কখনো ভেতরের code দেখে না! সে শুধু browser বা phone খুলে input দেয় আর screen-এ result দেখে। তাই app-টা একজন আসল user-এর চোখে কেমন কাজ করছে, সেটা unbiasedভাবে check করার জন্য Black-Box Testing দরকার। আর এর আরেকটা বড় সুবিধা হলো: এখানে programming না জানলেও চলে।

**c. How it works (step by step)**
1. **Requirement পড়া:** Tester শুধু requirement doc, User Story, বা Acceptance Criteria পড়ে বোঝে কোন input-এ কী output আসার কথা।
2. **Input দেওয়া:** Browser বা app-এর screen-এ valid আর invalid input দেয় (ভেতরের function বা `if` condition না দেখেই)।
3. **Output মেলানো:** Screen-এ যা দেখা গেল (Actual Result), সেটা requirement-এর expected output-এর সাথে মিলল কি না check করে।
4. **Manual vs Automation-এর সাথে না গোলানো:** মনে রাখবেন, Box মানে ভেতর কতটুকু দেখছি। Test manual-এ হচ্ছে নাকি automation-এ (যেমন Playwright/Selenium দিয়ে), সেটা এখানে কোনো matter করে না—দুটোই Black-box হতে পারে!

**d. Worked example (Demo App — Login Feature)**
একজন QA code না দেখেই শুধু Login screen দেখে ৩টা check করল:
- `rahim@test.com` আর `Pass@123` দিলাম → **Profile page** এলো।
- ভুল password দিলাম → **error message** এলো।
- পাঁচবার ভুল password দিলাম → **account locked** হয়ে গেল।
পুরো কাজটাই হলো শুধু screen দেখে—ভেতরে কোন function চলছে, বা database column-এর নাম কী, কিছুই দেখা হয়নি। এটাই খাঁটি Black-Box Testing।

**e. In real teams**
**System Testing** আর **Acceptance (UAT)** level-এ বেশিরভাগ test Black-Box approach-এই হয়—কারণ এখানে QA এবং Client দুজনেই app-টা user-এর চোখে দেখতে চায়। Junior QA-দের প্রতিদিনের বেশিরভাগ UI testing-ই Black-Box।

**f. Edge cases & gotchas**
- **Gotcha 1 ("Black-box মানেই Manual Testing"):** একদম ভুল! আপনি Playwright বা Cypress দিয়ে UI automation চালালেও, যদি code না দেখে শুধু screen-এর input→output check করেন, সেটাও Black-Box Testing।
- **Gotcha 2 (ভেতরের silent data bug মিস হওয়া):** ধরুন screen-এ দেখাল `"Account Locked"`, কিন্তু database-এ আসলে `failed_attempts` ঠিকমতো save হলো না—শুধু screen দেখলে এই ভেতরের গণ্ডগোলটা অনেক সময় ধরা পড়ে না। এখানেই দরকার পড়ে **Grey-Box** (Idea 5)।

**g. Dev bridge**
Developer হিসেবে আপনি যখন কোনো third-party npm library বা REST API-এর শুধু documentation পড়ে function call করেন—ভেতরের source code না খুলে—আপনি তখন সেই library-টাকে একটা Black Box হিসেবেই treat করছেন।

**h. Connects to**
Black-Box-এ আমরা ভেতরের কিছুই দেখলাম না—শুধু বাইরের screen দেখলাম। কিন্তু যখন ভেতরের code পুরোটা পড়তে হয় অথবা database-এ ঢুকে দেখতে হয় ভেতরে আসলেই ঠিক data save হলো কি না, তখন আসে **Idea 5: White-Box & Grey-Box Testing**।

**i. Quick check**
**Q:** একজন QA Playwright দিয়ে Login screen-এর automated test চালাচ্ছে, কিন্তু সে app-এর source code দেখেনি। এটা কি Black-Box নাকি White-Box?
**Answer:** **Black-Box Testing**, কারণ Box Approach বলে ভেতরের code কতটুকু দেখা হচ্ছে—test manual-এ হচ্ছে নাকি automation-এ, সেটা কোনো matter করে না।

---

## IDEA 5: White-Box & Grey-Box Testing — Differences & Use Cases

**a. What it is**
Black-Box-এ ভেতরটা পুরো অন্ধকার ছিল। এবার আলো জ্বালানো যাক:
- **White-Box Testing:** ভেতরের source code পুরোটা দেখে, code-এর line আর `if-else` logic পড়ে test বানানো হয়। এটা মূলত developer করে।
  - *Formal English definition:* **White-Box Testing** (also called *structure-based* or *glass-box testing*) is testing based on an analysis of the internal structure, source code, and logic paths of a component or system.
- **Grey-Box Testing:** এখানে ভেতরের পুরো code পড়া হয় না, কিন্তু ভেতরের কিছুটা জানি—যেমন database table, API payload, বা system architecture—আর সেটা test-এ কাজে লাগাই।
  - *Formal English definition:* **Grey-Box Testing** is a hybrid testing approach where the tester has partial knowledge of the internal structure (such as database schemas, API contracts, or logs) and uses it to design and verify tests from the user or interface level.

**b. Why it exists**
শুধু Black-Box দিয়ে ভেতরের লুকানো code branch (যেমন কোনো `else` block আদৌ চলল কি না) check করা কঠিন—সেখানে লাগে **White-Box**। আবার একজন QA-র পক্ষে পুরো codebase লাইন বাই লাইন পড়া সবসময় বাস্তবসম্মত না, কিন্তু শুধু screen দেখলে database-এর silent bug মিস হয়—সেখানে সেতু হিসেবে কাজ করে **Grey-Box**।

**c. How it works (step by step)**
- **White-Box step by step:**
  1. Function-এর source code পড়ে সব `if`, `else`, আর loop চিহ্নিত করা।
  2. এমন test case বানানো যাতে প্রতিটা line আর প্রতিটা `if`-এর True ও False—দুই দিকই চলে।
  3. কতটুকু code test-এর সময় চলেছে তা মাপা—একে বলে **coverage**।
- **Grey-Box step by step:**
  1. UI বা API দিয়ে user-এর মতো action চালানো।
  2. ভেতরের জানা অংশে (যেমন Database বা browser DevTools Network tab / server log) ঢুকে দেখা যে screen যা দেখাচ্ছে, ভেতরে আসলেই ঠিক সেই change হয়েছে কি না।

**d. Worked example (Demo App — Login Feature)**
- **White-Box (`login(creds, failedAttempts)` — demo code):**
  - ১ নম্বর `if`: পাঁচবার ভুল হলে (`failedAttempts >= 5`) return `"LOCKED"`।
  - ২ নম্বর `if`: credentials ভুল হলে return `"INVALID"`।
  - নইলে return `"SUCCESS"`।
  - এর জন্য ৩টা test বানাই: (1) পাঁচবার ভুল → expected `"LOCKED"`, (2) ভুল password → expected `"INVALID"`, (3) ঠিক password → expected `"SUCCESS"`। এখন প্রতিটা line আর প্রতিটা `if`-এর দুই দিকই চলল → 100% **coverage**!
- **Grey-Box (UI + Database):**
  1. UI-তে ৫ বার ভুল password দিলাম → screen দেখাল account locked।
  2. তারপর database খুলে দেখলাম `failed_attempts` কি `5` হয়েছে?
  Screen-এর message আর database-এর data মিলছে কি না—এটাই Grey-Box! না মিললে বুঝবেন, screen যা দেখাচ্ছে ভেতরে আসলে তা হচ্ছে না।

**e. In real teams**
**White-Box** মূলত **developer** করে Unit level-এ (code coverage report দেখে)। **Grey-Box** করে **QA এবং developer দুজনেই**—Integration ও System testing-এর সময় SQL query চালিয়ে DB check করা, DevTools Network payload দেখা, বা API docs দেখে edge case বানানো।

**f. Edge cases & gotchas**
- **Gotcha 1 ("Coverage 100% মানেই bug নেই"):** একদম না! Coverage শুধু বোঝায় code-টা চলেছে। যদি developer requirement-এর একটা rule-ই code-এ লিখতে ভুলে যায় (যেমন 8-character check-ই না লেখে), তবু বিদ্যমান code-এ 100% coverage হতে পারে—কিন্তু bug ঠিকই থাকবে!
- **Gotcha 2 ("Postman use করলেই সেটা Grey-Box"):** না! আপনি শুধু API doc দেখে blind-ভাবে Postman-এ request পাঠালে সেটা Black-Box-ও হতে পারে। Tool না—ভেতরের structure কতটুকু জেনে test-এ কাজে লাগাচ্ছেন, সেটাই আসল।

**g. Dev bridge**
Developer হিসেবে `jest --coverage` চালিয়ে branch coverage দেখা হলো **White-Box**। আর UI-তে checkout click করে সাথে সাথে PostgreSQL/MySQL-এ গিয়ে `SELECT failed_attempts FROM users` চালিয়ে state verify করা হলো **Grey-Box**।

**h. Connects to**
এখন আমাদের হাতে ৪টা Testing Level (Idea 1–3) আর ৩টা Box Approach (Idea 4–5)—সবই আছে। শেষ Idea-তে আমরা দুটো অক্ষ একসাথে জুড়ে দেব এবং কাজের সময় মনে রাখার ৪টা golden rule lock করব (**Idea 6**)।

**i. Quick check**
**Q:** White-Box testing-এ code coverage 100% হলে কি বলা যায় যে code-এ আর কোনো bug নেই? কেন?
**Answer:** না। Coverage 100% শুধু বোঝায় যে লেখা code-এর সব line/branch test-এর সময় চলেছে—কিন্তু requirement-এর কোনো logic বাদ পড়ে থাকলে বা ভুল লেখা থাকলে bug ঠিকই থাকতে পারে।

---

## IDEA 6: Combining Level × Box & The 4 Core Rules

**a. What it is**
Testing Level আর Box Approach দুটো আলাদা dimension—কিন্তু real project-এ প্রতিটা testing activity-রই একটা **Level** থাকে এবং একটা **Box Approach** থাকে। এই দুটোকে একসাথে মেলালে একটা খুব সুন্দর pattern পাওয়া যায়:
- **Unit** → usually Developer → বেশিরভাগ **White-Box**
- **Integration** → Developer + QA → বেশিরভাগ **Grey-Box**
- **System** → QA → বেশিরভাগ **Black-Box**
- **Acceptance (UAT)** → Client → **Black-Box**

**b. Why it exists**
Beginners-রা প্রায়ই ভাবে `"White-box মানেই Unit Test"` অথবা `"Performance হলো একটা Testing Level"`। Level × Box একসাথে দেখলে পরিষ্কার বোঝা যায়: দুটো আলাদা প্রশ্ন—একটা বলে **কত বড় অংশ**, আরেকটা বলে **ভেতর কতটুকু দেখছি**। আর এটা কোনো কঠোর নিয়ম না, একটা general trend—team ভেদে বদলাতে পারে।

**c. How it works (step by step)**
যেকোনো testing activity-কে classify করার ২-step নিয়ম:
1. **প্রথমে Scope দেখুন (Level):** একটা ছোট function? → **Unit**। দুটো part-এর সংযোগ? → **Integration**। পুরো app? → **System**। Client/real user-এর approval? → **Acceptance**।
2. **তারপর ভেতর কতটুকু দেখছি (Box):** Source code পুরোটা? → **White-Box**। Code না দেখে শুধু UI/output? → **Black-Box**। কিছুটা ভেতর (DB/API/logs) + বাইরের behavior? → **Grey-Box**।
- **মনে রাখার Pattern:** Scope ছোট হলে আমরা ভেতরের দিকে তাকাই (White/Grey), আর scope বড় হলে user-এর চোখে দেখি (Black)।

**d. Worked example (4 Key Rules on Demo App — Login)**
কাজের সময় যে **৪টা Key Rule** একদম clear রাখতে হবে:
1. **Level ≠ Box:** Level মানে কত বড় অংশ, Box মানে ভেতর কতটুকু দেখছি। দুটো আলাদা কথা—একটার জায়গায় আরেকটা বলবেন না।
2. **Unit pass ≠ পুরো app ঠিক:** `validatePassword` pass করলেও `pass` বনাম `password` mismatch-এর মতো integration problem থাকতে পারে।
3. **Bug vs Change Request:** Requirement-এ ছিল কিন্তু ভুল কাজ করছে = **bug**। Requirement-এ ছিল না, নতুন চাওয়া (যেমন client-এর নতুন lock message) = **change request**।
4. **Level ≠ Testing Type:** Performance, security, regression—এগুলো Level না, এগুলো **Testing Type** (পরের ভিডিও M01 V06-এ আলাদা করে শেখানো হবে)।

**e. In real teams**
Daily standup, Test Plan, বা Jira ticket-এ QA আর developer-রা এই দুই axis আলাদা করেই কথা বলে—যেমন `"System level-এ Black-Box regression চলছে"` অথবা `"Integration level-এ Grey-Box API+DB check করব"`। এতে team-এ কোনো ভুল বোঝাবুঝি থাকে না।

**f. Edge cases & gotchas**
- **Gotcha 1 (Matrix-কে strict rule ভাবা):** System level-এ বেশিরভাগ Black-Box হয় ঠিকই, কিন্তু একজন QA যদি UI-তে ৫ বার ভুল password দিয়ে database-এ `failed_attempts = 5` check করে, তাহলে সেটা System level-এ **Grey-Box**! তাই trend মনে রাখবেন, মুখস্থ rule না।
- **Gotcha 2 (Testing Type-কে Level বলে ফেলা):** Interview-তে `"Testing Level কী কী?"` জিজ্ঞেস করলে অনেকে ভুল করে `"Smoke, Regression, Performance"` বলে ফেলে! সঠিক উত্তর হলো: **Unit, Integration, System, Acceptance**।

**g. Dev bridge**
Software architecture-এ যেমন layer (Frontend / Backend / DB) আর concern (Security / Logging) আলাদা axis, তেমনি QA-তে **Testing Level** (scope-এর সিঁড়ি) আর **Box Approach** (ভেতরের visibility) দুটো orthogonal axis।

**h. Connects to**
এই Idea 6-এ আমাদের পুরো M01 V05-এর concept একসাথে জোড়া লাগল। এবার এক নজরে পুরো picture-টা Mental Model Diagram-এ দেখে নিই, তারপর ৮টা real testing activity-তে Level আর Box label করে Walkthrough Demo করব।

**i. Quick check**
**Q:** `"Performance Testing আর Regression Testing কি Testing Level?"`
**Answer:** না। এগুলো **Testing Type**। চারটা Testing Level হলো: Unit, Integration, System, এবং Acceptance।

---

## MENTAL MODEL DIAGRAM

```text
   TESTING LEVEL (কত বড় অংশ?)          BOX APPROACH (ভেতর কতটুকু দেখছি?)
   ============================          =================================
   [1] Unit        (একটা function)  ---> Mostly WHITE-BOX  (পুরো code দেখি)
         |                                    ^  scope ছোট -> ভেতরের দিকে
         v                                    |
   [2] Integration (part জোড়া)     ---> Mostly GREY-BOX   (কিছুটা, e.g. DB/API)
         |                                    |
         v                                    |
   [3] System      (পুরো app)       ---> Mostly BLACK-BOX  (শুধু screen দেখি)
         |                                    |
         v                                    v  scope বড় -> user-এর চোখে
   [4] Acceptance  (UAT/Alpha/Beta) ---> Mostly BLACK-BOX  (Client / User দেখে)
```

---

## WALKTHROUGH DEMO

**Task (Curriculum Bullet 5):** নিচে আমাদের course demo web app (Login ও সংশ্লিষ্ট flow)-এর **৮টা sample testing activity** দেওয়া হলো। প্রতিটার জন্য চলুন ঠিক **Testing Level** এবং **Box Approach** label করি—আর কেন সেই label দিলাম তা clear করি।

| # | Sample Testing Activity (Demo App — Login & Flow) | Testing Level | Box Approach | Who | কেন এই Label? |
|---|---|---|---|---|---|
| **1** | `validatePassword("Pass@12")` function একা run করে check করা যে 7-char password-এ `false` return করে কি না। | **Unit Testing** | **White-Box** | Developer | পুরো app ছাড়া একটা ছোট function আলাদা করে code দেখে test করা হচ্ছে। |
| **2** | `login(creds, failedAttempts)` function-এর ২টা `if` branch (`LOCKED`, `INVALID`, `SUCCESS`) cover করতে ৩টা test চালিয়ে coverage দেখা। | **Unit Testing** | **White-Box** | Developer | Source code-এর প্রতিটা line ও `if`-এর দুই দিক চলল কি না check করা হচ্ছে। |
| **3** | Login form-এর পাঠানো field `pass` আর API-র চাওয়া field `password` মিলছে কি না তা payload ও API contract দেখে check করা। | **Integration Testing** | **Grey-Box** | Dev + QA | দুটো আলাদা part (Form + API) জোড়া লাগিয়ে দেখা হচ্ছে, আর ভেতরের API payload structure জানা আছে। |
| **4** | Backend তখনো ready না থাকায় একটা fake response (**stub**) বসিয়ে Login form ঠিকমতো response handle করছে কি না check করা। | **Integration Testing** | **Grey-Box** | Dev + QA | Frontend-এর সাথে Backend interface-এর সংযোগ check হচ্ছে, ভেতরের response format জেনে stub বানানো হয়েছে। |
| **5** | Browser-এর UI-তে ৫ বার ভুল password দিয়ে তারপর database খুলে দেখা যে `failed_attempts = 5` হয়েছে কি না। | **System Testing** *(trend-এর exception!)* | **Grey-Box** | QA | পুরো app-এ user action চালিয়ে (System), ভেতরের database-এর data মেলানো হচ্ছে (Grey-Box)। |
| **6** | Code বা database না দেখে, browser-এ real user-এর মতো Register → Login (`rahim@test.com` / `Pass@123`) → Profile → ৫ বার ভুল password-এ account locked check করা। | **System Testing** | **Black-Box** | QA | পুরো app শুরু থেকে শেষ পর্যন্ত requirement মিলিয়ে শুধু screen দেখে check করা হচ্ছে। |
| **7** | Public launch-এর আগে company-র internal staff staging server-এ Login ও checkout flow চালিয়ে feedback দেওয়া। | **Acceptance Testing (Alpha)** | **Black-Box** | Internal Staff / QA | Release-এর আগে company-র ভেতরের controlled environment-এ user-এর মতো app চালিয়ে check হচ্ছে। |
| **8** | Client নিজে Login lockout message দেখে বলল `"Customer-এর কাছে বেশি কঠিন লাগছে"` (Change Request), অথবা সীমিত external user-রা real phone-এ চালিয়ে feedback দিল (Beta)। | **Acceptance Testing (UAT / Beta)** | **Black-Box** | Client / External Users | Code না দেখে real business বা end-user-এর চোখে `"আমরা যা চেয়েছিলাম, এটাই কি?"` দেখা হচ্ছে। |

### Walkthrough Key Takeaway
খেয়াল করবেন **Activity #5**-এ: System Testing বেশিরভাগ সময় Black-Box হলেও, যখন QA screen-এর সাথে database-ও মেলায় (`failed_attempts = 5`), তখন সেটা **System + Grey-Box** হয়! এটাই প্রমাণ করে Level × Box একটা general trend, strict rule না—দুটো প্রশ্ন সবসময় আলাদা করেই করতে হবে: **(১) কত বড় অংশ?** আর **(২) ভেতর কতটুকু দেখছি?**
