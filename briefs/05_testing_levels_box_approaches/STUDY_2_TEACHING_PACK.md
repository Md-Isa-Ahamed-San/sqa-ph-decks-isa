# M01 V05 — Testing Levels & Box Approaches: Teaching Pack

## 1. STORY OR ANALOGY OPTIONS

### Option A (`CHOSEN`): Developer-এর `"আমার unit test সব pass"` বনাম Broken Browser Login
- **Story (4–6 lines):** আপনার সামনে আমাদের demo app-এর একটা Login feature। Developer খুব confident হয়ে বলল, `"আমার unit test সব pass!"` কিন্তু আপনি browser খুলে `rahim@test.com` আর `Pass@123` দিয়ে try করলেন—login কাজই করছে না! কেন? পরে দেখা গেল Login form পাঠাচ্ছে `pass`, আর API চাইছে `password`! Form একা ঠিক, API একা ঠিক, দুটোর unit test-ই pass—তবু জোড়ার জায়গায় bug! এরপর পুরো browser flow pass হওয়ার পর UAT-তে Client এসে বলল, `"Lock message আমার customer-এর কাছে বেশি কঠিন লাগছে।"` একটাই Login feature দিয়েই ৪টা Level আর ৩টা Box চোখের সামনে clear হয়ে যায়।
- **Which idea it explains best:** Idea 1 (Unit vs Integration `pass`/`password` bug), Idea 2 (System & UAT Bug vs Change Request), Idea 4 & 5 (Black/White/Grey box on Login), এবং Idea 6 (Level × Box)।
- **Where it breaks down:** Real project-এ একটা feature-এর সাথে আরও অনেক module (email service, OAuth, rate limiter) জড়িত থাকে, তাই integration chain আরও লম্বা হতে পারে।
- **Facts to verify:** None (course demo app running example, matching `script.ts` 100%).

### Option B: Car Factory Assembly (Bolt → Engine+Gearbox → Full Car Road Test → Buyer Test Drive)
- **Story (4–6 lines):** একটা গাড়ির কারখানায় প্রথমে আলাদা করে brake আর engine check হয় (Unit)। তারপর engine আর gearbox জোড়া লাগিয়ে দেখা হয় তারা একসাথে ঘুরছে কি না (Integration)। এরপর পুরো গাড়ি বানিয়ে test track-এ চালানো হয় (System)। শেষে buyer নিজে test drive করে বলে, `"গাড়ি ভালো, কিন্তু seat-টা আরেকটু নরম হলে ভালো হতো"` (UAT Change Request)। আর mechanic বনেট খুলে ভেতর দেখলে White-Box, buyer শুধু steering ধরে চালালে Black-Box!
- **Which idea it explains best:** Idea 1 & 2 (ছোট অংশ থেকে বড় অংশে যাওয়ার ক্রম) এবং Idea 4 & 5 (ভেতর দেখা বনাম বাইরে থেকে চালানো)।
- **Where it breaks down:** গাড়ির ক্ষেত্রে Alpha/Beta software release বা database state (`failed_attempts = 5`) check করার মতো Grey-Box কাজ সরাসরি মেলে না।
- **Facts to verify:** None (everyday analogy).

### Option C: Restaurant Dish Check (Ingredient → Curry+Rice Combo → Full Platter → Guest Taste)
- **Story (4–6 lines):** একটা restaurant-এ chef আগে শুধু মশলা বা সস চেখে দেখে ঠিক আছে কি না (Unit)। তারপর মাছ আর ঝোল একসাথে রান্না করে দেখে স্বাদ মিশল কি না (Integration)। এরপর পুরো থালা সাজিয়ে kitchen manager check করে menu অনুযায়ী সব আছে কি না (System)। শেষে guest খেয়ে বলে, `"রান্না দারুণ, তবে ঝাল আরেকটু কম হলে ভালো লাগতো"` (UAT)।
- **Which idea it explains best:** Idea 1 & 2 (Level-এর ধাপ আর UAT-তে customer-এর চাওয়া)।
- **Where it breaks down:** White-Box code coverage বা Grey-Box database verification-এর সাথে রান্নার analogy-টা জোর করে মেলাতে হয়।
- **Facts to verify:** None (everyday analogy).

> **Why Option A is CHOSEN:** Developer-এর `"আমার unit test সব pass"` বনাম broken browser login hook-টা প্রথম ৫ সেকেন্ডেই real-world কৌতূহল তৈরি করে, আর একটাই Login feature (`validatePassword` → `pass`/`password` mismatch → browser flow → client lock message → Black/White/Grey box) পুরো ১৩টা slide-এ একটানা জুড়ে থাকে।

---

## 2. COMMON MISTAKES AND CONFUSIONS

| Confusion (Beginner যা ভাবে) | Correct Understanding (আসল নিয়ম) | One Line to Say on Video |
|---|---|---|
| "Unit test সব pass মানে পুরো app ঠিক আছে।" | আলাদা part একা ঠিক থাকলেও জোড়া লাগার জায়গায় (`pass` বনাম `password`) integration bug থাকতে পারে। | "Unit test pass মানেই app ঠিক, এমন না—part-গুলো জোড়া লাগাতে গিয়ে সমস্যা থাকতে পারে।" |
| "Level আর Box একই জিনিস—White-Box মানেই Unit Test।" | Level বলে কত বড় অংশ test করছি, আর Box বলে ভেতরের code কতটুকু দেখছি; দুটো আলাদা কথা। | "Level মানে কত বড় অংশ, আর Box মানে ভেতর কতটুকু দেখছি—একটার জায়গায় আরেকটা বলবেন না।" |
| "UAT-তে Client কিছু বদলাতে বললেই সেটা Bug।" | Requirement-এ ছিল আর ভুল কাজ করছে = Bug; requirement-এ ছিল না, নতুন চাওয়া = Change Request। | "Requirement-এ ছিল কিন্তু ভুল কাজ করছে সেটা bug, আর নতুন চাওয়া হলে সেটা change request।" |
| "Black-Box মানে Manual, আর White-Box মানে Automation।" | Box approach বলে code কতটুকু দেখছি; test manual না automation সেটা এখানে কোনো matter করে না। | "Box মানে ভেতর কতটুকু দেখছি—manual-এ হচ্ছে নাকি automation-এ, সেটা এখানে কোনো matter করে না।" |
| "Code coverage 100% মানে আর কোনো bug নেই।" | 100% coverage শুধু বোঝায় লেখা code-এর সব line/branch চলেছে—ভুল logic বা বাদ পড়া rule-এ bug ঠিকই থাকতে পারে। | "Coverage 100% মানেই bug নেই, এমন না—এটা শুধু বোঝায় code-টা চলেছে।" |
| "Postman use করলেই সেটা Grey-Box Testing।" | Tool দিয়ে Box ঠিক হয় না; ভেতরের database, payload বা structure কতটুকু জেনে কাজে লাগাচ্ছেন সেটাই আসল। | "শুধু Postman use করলেই সেটা grey box হয়ে যায় না—ভেতরটা কতটুকু জানি, সেটাই আসল।" |
| "Performance, Security, Regression হলো Testing Level।" | এগুলো Testing Type (পরের ভিডিও M01 V06-এ); Testing Level হলো Unit, Integration, System, Acceptance। | "Performance, security, regression—এগুলো Level না, এগুলো Testing Type।" |

---

## 3. LIKELY STUDENT QUESTIONS

1. **প্রশ্ন:** একজন Junior QA হিসেবে আমাকে কি Unit Testing বা White-Box Testing লিখতে হবে?
   **উত্তর:** বেশিরভাগ team-এ Unit Testing আর White-Box মূলত developer-রা code লেখার সাথে সাথেই করে। Junior QA হিসেবে আপনার মূল কাজ হবে **System Testing (Black-Box)** আর ধীরে ধীরে **Integration / Grey-Box** (যেমন UI + database বা API payload check করা)। তবে code-এর basic logic বুঝলে developer-দের সাথে কথা বলা অনেক সহজ হয়।

2. **প্রশ্ন:** Backend ready না থাকলে stub কে বানায়—developer নাকি QA?
   **উত্তর:** বেশিরভাগ সময় Frontend বা Backend developer-রাই mock/stub server সেট করে দেয় যাতে কাজ আটকে না থাকে। তবে API testing-এ অভিজ্ঞ হলে QA-ও Postman mock server বা fake JSON response দিয়ে basic flow আগে থেকে check করতে পারে।

3. **প্রশ্ন:** System Testing আর UAT-তে কি একই জিনিস দুইবার test করা হয়?
   **উত্তর:** দেখতে কাছাকাছি মনে হলেও প্রশ্নটাই আলাদা! System Testing-এ QA দেখে `"Requirement অনুযায়ী ঠিকমতো বানানো হয়েছে কি না?"`। আর UAT-তে Client দেখে `"আমার আসল business-এ যা চেয়েছিলাম, এটাই কি?"`—তাই UAT-তে অনেক সময় নতুন change request বের হয়।

4. **প্রশ্ন:** Alpha আর Beta Testing কি সব software project-েই করা হয়?
   **উত্তর:** না। কোনো একটা company-র জন্য custom software বানালে সাধারণভাবে client-এর সাথে UAT-ই যথেষ্ট। কিন্তু যখন product-টা হাজার হাজার public user-এর জন্য বানানো হয় (যেমন mobile app বা public SaaS), তখন launch-এর আগে Alpha (অফিসের ভেতরে) আর Beta (বাইরের real user-দের হাতে) করা হয়।

5. **প্রশ্ন:** আমি যদি UI-তে Login করে browser DevTools-এ Network response বা database check করি, সেটা কি System Testing নাকি Integration Testing?
   **উত্তর:** আপনি যদি পুরো deployed app-এ user-এর মতো browser flow চালিয়ে সাথে database (`failed_attempts = 5`) মেলান, তাহলে Level হলো **System Testing** আর Approach হলো **Grey-Box**। মনে রাখবেন, Level × Box table-টা একটা general trend, strict rule না।

---

## 4. INTERVIEW QUESTIONS

1. **Question:** What is the difference between Unit, Integration, System, and Acceptance Testing? *(Junior QA)*
   - **Model Answer:** These are the four Testing Levels ordered from smallest to largest scope. Unit Testing checks a single function in isolation (usually by developers), Integration Testing checks whether connected parts like a Login form, API, and database communicate properly, System Testing checks the complete application end-to-end against requirements (main QA job), and Acceptance Testing (UAT) lets the client validate if the product matches their business needs before sign-off.
   - **What the interviewer is really checking:** আপনি চারটা Level-এর scope আর কার কী দায়িত্ব সেটা পরিষ্কার আলাদা করতে পারেন কি না, আর Testing Type (যেমন Regression/Performance)-এর সাথে গুলিয়ে ফেলেন কি না।

2. **Question:** What is the difference between Black-Box, White-Box, and Grey-Box Testing? Give an example of Grey-Box. *(Junior QA)*
   - **Model Answer:** Box approaches describe how much internal code or structure you see while testing. In Black-Box testing you see no code and only check inputs and outputs on the screen; in White-Box testing you read the source code to check logic paths and coverage; and in Grey-Box testing you use partial internal knowledge. For example, entering a wrong password 5 times on the Login UI and then querying the database to confirm `failed_attempts = 5` is Grey-Box testing.
   - **What the interviewer is really checking:** আপনি শুধু bookish line মুখস্থ বলেছেন নাকি real project-এ Grey-Box কীভাবে কাজে লাগে তা বলতে পারেন।

3. **Question:** During UAT, the client says the account lock message feels too harsh and wants new wording. Is this a bug? *(Junior QA)*
   - **Model Answer:** No, if the current message matches the agreed requirements, it is not a bug—it is a Change Request. A bug means the app fails to meet an existing requirement, whereas a Change Request means the client wants something new or different from what was originally specified. We log it separately so the team can prioritize and estimate it properly.
   - **What the interviewer is really checking:** আপনি UAT-তে Bug আর Change Request-এর পার্থক্য বুঝে professionalভাবে handle করতে পারেন কি না।

4. **Question:** If developers achieve 100% code coverage in White-Box Unit Testing, why do we still need QA and Integration/System Testing? *(Mid/Senior QA)*
   - **Model Answer:** First, 100% code coverage only proves that every written line or branch executed during tests—it cannot catch missing requirements or wrong business logic. Second, Unit Tests run in isolation, so interface mismatches between modules (like a form sending `pass` while the API expects `password`) and end-to-end user workflow issues only surface in Integration and System Testing.
   - **What the interviewer is really checking:** আপনি Coverage-এর limitation আর multi-level testing-এর আসল value গভীরভাবে বোঝেন কি না।

5. **Question:** How do Alpha Testing and Beta Testing differ, and where do they fit in the Testing Levels? *(Mid/Senior QA)*
   - **Model Answer:** Both Alpha and Beta Testing are forms of Acceptance Testing performed before full public release. Alpha Testing is conducted internally at the developer's or company's site in a controlled environment to catch major usability and workflow issues early. Beta Testing is conducted by external real users in their own real-world environments (devices, networks, usage habits) to gather real feedback and catch environment-specific bugs before launch.
   - **What the interviewer is really checking:** আপনি Alpha/Beta-কে ঠিকভাবে Acceptance Level-এর ভেতর বসাতে পারেন কি না এবং controlled বনাম real environment-এর পার্থক্য বোঝেন কি না।

---

## 5. BOUNDARY

- **Previous Video (M01 V04 — STLC, Test Deliverables & Basic Test Planning):** STLC-র ধাপ, Test Plan ও deliverable-গুলো ওখানে শেষ হয়েছে; এখানে আমরা ঠিক কোন scope-এ (Level) আর কতটুকু ভেতর দেখে (Box) test করব তা শিখলাম।
- **Next Video (M01 V06 — Testing Types & Manual vs Automation):** Functional, Non-Functional (Performance, Security), Smoke, Sanity, Regression (Testing Types) এবং Manual বনাম Automation পরের ভিডিওতে যাবে—এখানে শুধু এক লাইনে বলা হয়েছে এগুলো Level না, Type।

---

## 6. SELF-CHECK

1. Testing Level আর Box Approach-এর মধ্যে এক লাইনে পার্থক্য কী?
2. `validatePassword` pass করার পরও Login ভেঙে গেলে সেটা কোন Level-এর bug হতে পারে, আর কেন?
3. UAT-তে Bug আর Change Request আলাদা করবেন কীভাবে?
4. `login(creds, failedAttempts)`-এ 100% code coverage হয়ে গেলে কি বলা যায় bug নেই?
5. একজন QA UI-তে ৫ বার ভুল password দিয়ে DB-তে `failed_attempts = 5` check করল—এটার Level আর Box Approach কী?

### SELF-CHECK ANSWERS

1. **Level** বলে আমরা app-এর কত বড় অংশ test করছি, আর **Box Approach** বলে test করার সময় ভেতরের code কতটুকু দেখছি।
2. **Integration bug**—কারণ আলাদা part একা ঠিক থাকলেও জোড়া লাগার জায়গায় mismatch থাকতে পারে (যেমন form পাঠায় `pass`, API চায় `password`)।
3. Requirement-এ ছিল কিন্তু ভুল কাজ করছে = **Bug**; requirement-এ ছিল না, client-এর নতুন চাওয়া = **Change Request**।
4. না। Coverage 100% শুধু বোঝায় লেখা code-টা চলেছে—বাদ পড়া rule বা ভুল logic-এ bug ঠিকই থাকতে পারে।
5. Level = **System Testing**, Box Approach = **Grey-Box** (পুরো app-এ UI action চালিয়ে ভেতরের database state মেলানো হচ্ছে)।

---

## 7. VERIFY LIST

| Fact / Claim | What to Search | Result (Checked) |
|---|---|---|
| ISTQB CTFL 4.0 Test Levels: officially ৫টা level (Component, Component Integration, System, System Integration, Acceptance); beginner courses teach the classic 4 (Unit, Integration, System, Acceptance) | `ISTQB CTFL 4.0 test levels component integration system acceptance` | **Verified** via ISTQB CTFL 4.0 summaries (web search). Video teaches the classic 4 beginner levels (Unit, Integration, System, Acceptance). |
| Alpha & Beta Testing = sub-types of Acceptance Testing (Alpha = developer's site / internal controlled; Beta = external real users in real environment) | `ISTQB glossary alpha testing beta testing acceptance` | **Verified** via ISTQB CTFL 4.0 summaries (web search). Kept in Study 1/2/3; omitted from 13-slide beginner deck per `DECK_BRIEF.md` cut decisions. |
| Black-Box (specification-based) & White-Box (structure-based) apply across multiple test levels; Grey-Box is a widely used industry term (hybrid partial internal knowledge) | `ISTQB black-box white-box testing definition gray-box` | **Verified** for Black-Box & White-Box (web search). Note that "Grey-Box" is standard industry terminology rather than a core ISTQB CTFL 4.0 technique category. |
| Demo values: `rahim@test.com`, `Pass@123`, `validatePassword`, `pass` vs `password` mismatch, `login(creds, failedAttempts)`, DB column `failed_attempts = 5` | Course demo app (`DECK_BRIEF.md` & `script.ts`) | **Demo assumptions** aligned 100% with `src/decks/05_testing_levels_box_approaches/script.ts` and `DECK_BRIEF.md`. |
