# STUDY 2 — TEACHING PACK: M01 V06 — Testing Types & Manual vs Automation

---

## 1. STORY OR ANALOGY OPTIONS

### Option A (`CHOSEN`): Login কাজ করছে, কিন্তু খুলতে লাগছে ২৫ সেকেন্ড!
- **Story (4–6 lines):** আমাদের সেই চেনা Login feature। Developer বলল, `"Login কাজ করছে।"` আপনি `rahim@test.com` আর `Pass@123` দিলেন — ঠিকঠাক Dashboard এলো। কিন্তু page-টা খুলতে লাগল **২৫ সেকেন্ড**! Login তো ঠিকই কাজ করছে, কিন্তু কোনো real user কি ২৫ সেকেন্ড বসে থাকবে? থাকবে না, সে app বন্ধ করে চলে যাবে। তার মানে শুধু "কাজ করে কি না" দেখলেই QA-র কাজ শেষ হয় না — Software-কে আরও অনেক আলাদা প্রশ্ন করতে হয়, আর সেই আলাদা প্রশ্নগুলোই হলো Testing Types!
- **Which idea it explains best:** Idea 1 (Functional vs Non-functional), Idea 2 (Performance speed), এবং পুরো video-র core mental model ("Testing Type = Software-কে আমরা কী প্রশ্ন করি")।
- **Where it breaks down:** ২৫ সেকেন্ডের story-টা speed (Performance) খুব ভালো বোঝায়, কিন্তু Smoke/Sanity বা Retest/Regression-এর flow বোঝাতে গেলে পরে আমাদের একই Login feature-এ নতুন build আর `BUG-101` (account lock) যোগ করতে হয়।
- **Facts to verify:** None — ২৫ সেকেন্ড ও ৩ সেকেন্ড হলো teaching example, কোনো universal industry standard নয়।

### Option B: নতুন গাড়ি কেনার Test Drive
- **Story (4–6 lines):** ধরুন আপনি একটা নতুন গাড়ি test drive করছেন। চাবি ঘোরালেন, গাড়ি start হলো আর চাকা ঘুরল — এটা **Smoke** (গাড়িটা চালানোর মতো অবস্থায় আছে)। তারপর দেখলেন brake চাপলে থামে, headlight জ্বলে — এটা **Functional**। Highway-তে উঠলে গাড়ি কত smooth চলে, seat কত আরামের, seatbelt safe কি না — এগুলো **Non-functional**। Brake-এর একটা ছোট সমস্যা fix করার পর আপনি শুধু ওই brake-টা আবার চাপলেন (**Retest**), আর সাথে দেখলেন ঠিক করতে গিয়ে horn বা light বন্ধ হয়ে গেল কি না (**Regression**)।
- **Which idea it explains best:** Smoke, Functional, Non-functional, Retesting, আর Regression-এর পাশাপাশি সম্পর্ক।
- **Where it breaks down:** গাড়ির example-এ Exploratory Charter বা Manual vs Automation (script ভেঙে যাওয়া, flaky test) সহজে মেলে না, এবং beginner-রা Software context-এ ফিরে আসতে আরেকটা step লাগে।
- **Facts to verify:** None (everyday analogy).

### Option C: রেস্টুরেন্টে খাবার অর্ডার ও সার্ভিস চেক
- **Story (4–6 lines):** ধরুন আপনি রেস্টুরেন্টে বিরিয়ানি order দিলেন। বিরিয়ানি-ই এলো — এটা **Functional**। কিন্তু খাবারটা আসতে ১ ঘণ্টা লাগল (**Performance**), চামচ পরিষ্কার না (**Security/Safety**), আর মেনু পড়ে কিছুই বোঝা যাচ্ছে না (**Usability**)। আবার শেফ লবণ কম থাকার bug fix করে নতুন প্লেট আনল — আপনি আবার লবণ চেখে দেখলেন (**Retest**), আর দেখলেন মাংস ঠিক আছে কি না (**Regression**)।
- **Which idea it explains best:** Functional বনাম Non-functional-এর তফাৎ।
- **Where it breaks down:** Compatibility (Chrome/Firefox/mobile) আর Automation বনাম Manual-এর core idea এই analogy-তে জোর করে ঢোকাতে হয়।
- **Facts to verify:** None (everyday analogy).

> **Why Option A is CHOSEN:** Option A সরাসরি আমাদের locked script (`script.ts` Slide 1)-এর opening hook — কোনো extra analogy ছাড়াই একদম প্রথম ৫ সেকেন্ডে আমাদের running **Login** feature (`rahim@test.com` / `Pass@123`) দিয়ে দেখিয়ে দেয় কেন "কাজ করছে" মানেই "ভালো Software" না।

---

## 2. COMMON MISTAKES AND CONFUSIONS

| Confusion (Beginner যা ভাবে) | Correct Understanding (আসল নিয়ম) | One Line to Say on Video |
|---|---|---|
| "Testing Level আর Testing Type একই জিনিস।" | Level বলে **কোথায়** test করছি (Unit, Integration, System, Acceptance); Type বলে **কী ধরনের** check করছি (Functional, Performance, Security ইত্যাদি)। | "খেয়াল করবেন, Level বলে আমরা কোথায় test করছি, আর Type বলে কী ধরনের check করছি — এই দুটো গুলিয়ে ফেলবেন না।" |
| "`App fast হতে হবে` লিখলেই Performance test করা যায়।" | Measurable target (সংখ্যা, যেমন ৩ সেকেন্ডের ভেতরে load) ছাড়া Pass না Fail বলা যায় না। | "Non-functional test-এর জন্য measurable target লাগে — সংখ্যা থাকলে তবেই clear decision নেওয়া যায়।" |
| "নিজের browser-এ ৫টা tab খুলে Login করলেই Load Testing হয়ে গেল।" | ৫টা tab মানে অনেক user না; real Load/Stress test-এ অনেক virtual user বানানোর জন্য tool লাগে। | "মনে রাখবেন, পাঁচটা tab খুলে দিলে load test হয় না — অনেক user বানানোর জন্য tool লাগে।" |
| "Smoke আর Sanity-র মানে দুনিয়ার সব company-তে একদম এক।" | Core idea হলো Smoke = নতুন build gate, Sanity = ছোট fix check; কিন্তু team ভেদে নাম বা scope একটু আলাদা হতে পারে। | "Smoke আর Sanity-র মানে সব team-এ একটু আলাদা হতে পারে, তাই প্রথম সপ্তাহেই team-এর convention জিজ্ঞেস করে নেবেন।" |
| "Developer bug fix করেছে, শুধু Retest করে bug Close করলেই কাজ শেষ।" | Fix-টার কারণে পুরোনো অন্য feature ভেঙে যেতে পারে — তাই Retest-এর পর Regression-ও করতে হয়। | "Retest দেখে bug-টা ঠিক হলো কি না, আর Regression দেখে বাকি সব ঠিক আছে কি না — দুটোই করতে হয়।" |
| "Exploratory Testing মানে যা খুশি এলোমেলো click করে ঘোরা।" | এটা plan করে ঘুরে দেখা — যার জন্য Charter (1-line goal), Time box (যেমন ৩০ মিনিট), আর Notes লাগে। | "Exploratory যা খুশি click করা না — এটা plan করে ঘুরে দেখা: Charter, Time box, আর Notes নিয়ে।" |
| "Requirement-এ লেখা নেই এমন কিছু দেখলেই সাথে সাথে Bug report করে দিই।" | Requirement-এ না থাকলে আগে BA বা PO-কে জিজ্ঞেস করতে হয় expected behavior কী; confirm হলে তবেই Bug। | "Requirement-এ কিছু লেখা না থাকলে সেটা সাথে সাথে bug না, সেটা BA বা PO-কে করার মতো একটা question।" |
| "Automation শিখলে Manual QA-র আর কোনো দরকার নেই, সবই Automate করে দেব!" | Automation বোরিং ও বারবারের stable কাজ নেয়; মানুষের judgment, usability, exploratory, আর বদলাতে থাকা feature-এ Manual-ই সেরা। | "Automation মানুষের জায়গা নেয় না — সে শুধু বোরিং, বারবারের কাজটা নেয়; মানুষের judgment মানুষের কাছেই থাকে।" |

---

## 3. LIKELY STUDENT QUESTIONS

1. **প্রশ্ন:** Account lock check (৫ বার ভুল password দিলে lock) — এটা কি Functional না Security?
   **উত্তর:** দারুণ প্রশ্ন! একই check-কে আপনি কোন angle থেকে দেখছেন তার ওপর নির্ভর করে। Business rule হিসেবে ৫ বার ভুলে lock হওয়াটা Functional behavior, কিন্তু যেহেতু এর মূল goal হলো unauthorized login (brute-force) আটকে account safe রাখা, তাই আমাদের Login walkthrough-এ এটাকে **Security** check হিসেবে ধরা হয়েছে।
2. **প্রশ্ন:** Smoke Testing আর Sanity Testing-এ কি আলাদা আলাদা Test Case লিখতে হয়?
   **উত্তর:** আলাদা নতুন কিছু লেখার দরকার হয় না। আপনার existing test suite থেকেই সবচেয়ে critical কয়েকটি check (যেমন app খোলে, login, logout) বেছে নিয়ে **Smoke** চালানো হয়। আর কোনো ছোট fix এলে সেই fix-এর সংশ্লিষ্ট কয়েকটি check বেছে নিয়ে **Sanity** চালানো হয়।
3. **প্রশ্ন:** Retest-এর সময় আমি যদি `Wrong@999`-এর বদলে আরেকটা ভুল password দিয়ে check করি, তাতে problem কী?
   **উত্তর:** কখনো কখনো bug শুধু একটা বিশেষ input বা data pattern-এই হয়। তাই আগের ঠিক একই steps আর একই data (`Wrong@999` × ৫) না দিলে আপনি ১০০% নিশ্চিত হতে পারবেন না যে মূল reported bug-টা (`BUG-101`) সত্যিই fix হয়েছে।
4. **প্রশ্ন:** আমি যদি শুরু থেকেই সরাসরি Automation Testing শিখি, Manual না শিখে — তাহলে কি job পাব?
   **উত্তর:** খুব কঠিন হবে। Automation হলো একটা tool বা script — কী test করতে হবে, কোন edge case-এ bug লুকায়, আর Pass/Fail-এর আসল meaning কী, সেই QA mindset তৈরি হয় Manual Testing দিয়ে। তাই প্রায় সব company আগে strong Manual QA foundation খোঁজে, তারপর Automation।
5. **প্রশ্ন:** একটা automated test মাঝে মাঝে Fail করে, আবার rerun করলে Pass করে — ওটা রেখে দিলে কী ক্ষতি?
   **উত্তর:** ওটাকেই বলে **Flaky Test**। এমন test ফেলে রাখলে কিছুদিন পর পুরো team-এর অভ্যাস হয়ে যাবে লাল (Fail) দেখলেই ignore করা। আর তখন যেদিন সত্যিই একটা বড় bug ধরা পড়বে, সেটাও "আবার flaky হয়েছে" ভেবে সবার চোখ এড়িয়ে যাবে!

---

## 4. INTERVIEW QUESTIONS

1. **Question:** What is the difference between Smoke Testing and Sanity Testing? *(Junior QA)*
   - **Model Answer:** Smoke Testing is a broad, shallow check done on a new build to verify that critical features work — for example, checking if the app opens, Login works, and Logout works — before investing time in full testing. If it fails, we reject the build. Sanity Testing is a narrow, focused check done after a small bug fix or minor change to verify that the specific fix and its immediate area work properly. I also make sure to align with each team's local convention since exact terminology can vary slightly across teams.
   - **What the interviewer is really checking:** আপনি কি শুধু মুখস্থ বইয়ের কথা বলছেন, নাকি বাস্তবে build gate বনাম fix check আর team convention-এর বাস্তবতাটা বোঝেন।

2. **Question:** What is the difference between Retesting and Regression Testing? Give an example. *(Junior QA)*
   - **Model Answer:** Retesting confirms that a specific reported bug is fixed by re-running the exact same failed test case with the same steps and data. For example, for BUG-101 where 5 wrong passwords (`Wrong@999`) didn't lock the account, I re-run those exact 5 attempts after the fix to close the bug. Regression Testing then checks previously working features — like valid login, logout, and Forgot password — to ensure the fix didn't break anything else. Both are necessary.
   - **What the interviewer is really checking:** আপনি কি Retest-এ same steps/same data-র নিয়ম জানেন, আর fix-এর side effect ধরার জন্য Regression কেন জরুরি তা পরিষ্কার বোঝাতে পারেন কি না।

3. **Question:** How is Exploratory Testing different from random clicking? *(Junior QA)*
   - **Model Answer:** Exploratory Testing is structured learning and test design happening at the same time — not random clicking. It uses three key elements: a one-line Charter defining the goal (e.g., "Explore Login with unusual inputs"), a fixed Time box (e.g., 30 minutes) to stay focused, and clear Notes recording what was tried and observed so any defect can be reproduced. If an undocumented behavior appears, I note it as a question for the BA or PO rather than immediately calling it a bug.
   - **What the interviewer is really checking:** আপনি কি structured Exploratory Testing করতে পারেন, নাকি শুধু আন্দাজে click করাকে Exploratory ভাবেন।

4. **Question:** How do you decide which test cases to automate and which to keep manual? *(Junior QA)*
   - **Model Answer:** I automate stable, repetitive tests that need to run on every build — such as valid login, invalid password error, and account lockout (making sure to reset the account state after the test). I keep tests manual when they need human judgment (like checking if an error message is clear), involve exploratory testing, or cover new features still under active UI change (like an in-progress "Login with Google"), because frequent UI changes cause heavy script maintenance.
   - **What the interviewer is really checking:** আপনার practical ROI sense আছে কি না — আপনি কি "সব Automate করব" না বলে smartly Manual ও Automation ভাগ করতে পারেন।

5. **Question:** What is a flaky test, and why is it dangerous in an automation suite? *(Mid/Senior QA)*
   - **Model Answer:** A flaky test is an automated test that passes sometimes and fails other times on the same build without any code change — often due to leftover test state (like a locked account that wasn't reset) or unstable timing. It is dangerous because ignored flaky failures destroy team trust in the test suite; once engineers stop believing red builds, real bugs slip straight into production. Flaky tests should be fixed or isolated promptly rather than left running.
   - **What the interviewer is really checking:** Real automation maintenance experience এবং test-suite reliability নিয়ে আপনার সচেতনতা।

---

## 5. BOUNDARY

- **Previous Video (M01 V05 — Testing Levels & Box Approaches):** Testing কোথায় হয় (Unit, Integration, System, Acceptance) আর code দেখি কি না (Black/White/Grey Box) — তা ওখানে শেষ হয়েছে; এখানে শুধু এক লাইনে link দেব ("Level বলে কোথায়, Type বলে কী ধরনের")।
- **Next Video (M02 V01 — Requirements Analysis & User Stories):** Requirement কীভাবে পড়তে হয়, User Story আর Acceptance Criteria কীভাবে ভেঙে clear প্রশ্ন বের করতে হয় — তা Module 02-র শুরুতে M02 V01-এ যাবে; এই video-তে কোনো next-video teaser দেব না।

---

## 6. SELF-CHECK

1. Functional Testing আর Non-functional Testing-এর মূল প্রশ্ন দুটো কী কী, আর Non-functional-এর জন্য কী না থাকলে Pass/Fail বলা যায় না?
2. Load Testing আর Stress Testing-এর মধ্যে তফাৎ কী, আর ৫টা browser tab খুললে কেন Load Testing হয় না?
3. Smoke vs Sanity এবং Retesting vs Regression — এই দুই জোড়ার প্রতিটার কাজ এক লাইনে কী?
4. Exploratory Testing-এর ৩টা দরকারি অংশ কী কী, আর Requirement-এ না থাকলে অদ্ভুত behavior দেখে কী করবেন?
5. Login-এর কোন ৩টা test Automate করবেন আর কোন ৩টা Manual রাখবেন — আর account lock test automate করলে কোন extra কাজটা করতে হবে?

### SELF-CHECK ANSWERS

1. Functional জিজ্ঞেস করে Software **কী কাজ করছে**; Non-functional জিজ্ঞেস করে **কেমনভাবে করছে**। Non-functional-এ **measurable target** (সংখ্যা, যেমন ৩ সেকেন্ডের ভেতরে load) না থাকলে Pass না Fail বলা যায় না।
2. **Load** দেখে expect করা user সংখ্যায় app ঠিক থাকে কি না; **Stress** দেখে expect-এর চেয়ে অনেক বেশি user এলে app কতটা pressure নিতে পারে আর কোথায় ভাঙে। ৫টা tab মানে অনেক user না — অনেক user বানানোর জন্য tool লাগে।
3. **Smoke** দেখে নতুন build test করার মতো অবস্থায় আছে কি না; **Sanity** দেখে ছোট fix-টা ঠিক কাজ করছে কি না। **Retesting** দেখে আগের bug-টা (একই steps, একই data-তে) ঠিক হলো কি না; **Regression** দেখে fix-এর কারণে পুরোনো বাকি সব ঠিক আছে কি না।
4. ৩টা অংশ: **Charter** (এক লাইনে goal), **Time box** (যেমন ৩০ মিনিট), আর **Notes** (কী করলাম, কী দেখলাম)। Requirement-এ না থাকলে সেটা সাথে সাথে bug না, BA বা PO-কে করার মতো একটা question।
5. **Automate:** সঠিক login, ভুল password error, ৫ বার ভুলে lock *(test-এর পর account reset করতে হবে!)*। **Manual:** error message পড়তে পরিষ্কার কি না, অদ্ভুত input exploratory, আর এখনো বানানো হচ্ছে এমন `"Login with Google"` (stable হলে পরে automate)।

---

## 7. VERIFY LIST

| Fact / Claim | What to Search | Status / Note |
|---|---|---|
| Hook figure `25 seconds`, target `3 seconds`, exploratory time box `30 minutes`, `5 wrong attempts → lock`, `BUG-101` | N/A — demo assumptions | **Demo examples only** (not universal industry standards; `DECK_BRIEF.md` §4-এ explicitly marked as examples). |
| Smoke vs Sanity terminology varies slightly across companies/teams | `ISTQB glossary smoke testing vs sanity testing` | **VERIFY** exact ISTQB wording if quoting formally in advanced content; in this beginner script we intentionally state out loud that team conventions vary and students should ask their team in week 1. |
| Retesting (Confirmation Testing) vs Regression Testing core distinction | `ISTQB glossary confirmation testing vs regression testing` | Standard foundational SQA concepts; script uses beginner-friendly everyday terms (`Retesting` + `Regression`) matching curriculum bullets. |
| Exploratory testing core elements (Charter, Time box, Notes) | `exploratory testing charter time box notes` | Widely accepted practice; tool names and session-based author names intentionally cut per `DECK_BRIEF.md` §2 to keep beginner focus clean. |
| Security testing safety rule (never test/attack real systems without written authorization) | `authorized security testing permission policy` | Standard ethical & legal QA safety practice — keep clearly stated on Slide 3. |
