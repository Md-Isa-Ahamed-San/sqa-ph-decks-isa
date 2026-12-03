# STUDY 3 — SCRIPT-READY NOTES: M01 V06 — Testing Types & Manual vs Automation

> **ONLY source of truth mirroring `src/decks/06_testing_types_manual_vs_automation/script.ts` 100%.**
> Every story beat, running example value, definition, rule, and walkthrough check below matches the locked 11-slide script. Zero invented statistics, zero unscripted tool names, zero next-video teasers.

---

## 1. Chosen Story & Running Example
- **Hook Story (Slide 1):** আমাদের সেই **Login** feature। Developer বলল, `"Login কাজ করছে।"` আপনি `rahim@test.com` আর `Pass@123` দিলেন, ঠিকঠাক Dashboard এলো — কিন্তু খুলতে লাগল **পঁচিশ সেকেন্ড (25 seconds)**! Login তো কাজ করছে, কিন্তু একজন user কি এতক্ষণ বসে থাকবে? থাকবে না, সে app বন্ধ করে চলে যাবে। তাই শুধু "কাজ করে কি না" দেখলেই আমাদের কাজ শেষ হয় না।
- **Core Mental Model:** Testing **Type** মানে হলো, আমরা Software-কে কী কী **প্রশ্ন** করি — কাজ করে কি না, কতটা ভালো করে, নতুন build আর fix ঠিক আছে কি না, অজানা bug আছে কি না, আর test-টা কে চালাবে (মানুষ না tool)।
- **Running Example Values (exact consistent spelling everywhere):**
  - Feature: **Login** (পুরো ১১টা slide-এ একটাই feature!)
  - Valid credentials: `rahim@test.com` / `Pass@123` → Dashboard
  - Invalid password: `Wrong@999` → Error message
  - Lock rule (demo assumption): ৫ বার ভুল password → account lock
  - Hypothetical bug ticket: `BUG-101` — ৫ বার ভুল দিয়েও account lock হয়নি
  - Demo example numbers *(examples only, not universal standards)*: **২৫ সেকেন্ড** (slow load), **৩ সেকেন্ডের ভেতরে load** (measurable target example), **৩০ মিনিট** (exploratory time box example), **২৫টা test case** (wasted effort if Smoke fails).

---

## 2. Core Definitions & Rules (Script-Locked Cheat Sheet)

### Functional vs Non-Functional (Slide 2)
- **Functional testing:** Software **কী কাজ করছে?** Requirement-এ যা লেখা আছে, সেটা ঠিকমতো হচ্ছে কি না। (সঠিক email ও password → Dashboard; ভুল → error।)
- **Non-functional testing:** কাজটা **কেমনভাবে করছে?** কত তাড়াতাড়ি, কতটা safe, কতটা সহজ।
- **Measurable target rule:** Non-functional test-এর জন্য একটা **measurable target** (সংখ্যা) লাগে — যেমন ৩ সেকেন্ডের ভেতরে page load হবে। শুধু `"fast হতে হবে"` থাকলে Pass না Fail clear decision নেওয়া যায় না।
- **Level vs Type rule:** **Level** বলে আমরা *কোথায়* test করছি (M01 V05), আর **Type** বলে *কী ধরনের* check করছি।

### ৪টা Non-Functional প্রশ্ন (Slide 3)
1. **Performance:** অনেক user একসাথে এলে app কত fast থাকে, আর টিকে থাকে কি না।
   - **Load:** একসাথে এত user আসবে বলে আমরা expect করছি, তখন app ঠিক থাকে কি না।
   - **Stress:** expect-এর চেয়ে অনেক বেশি user এলে app কতটা pressure নিতে পারে, আর কোথায় গিয়ে ভেঙে পড়ে।
   - *Rule:* ৫টা tab খুলে দিলে load test হয় না — অনেক user বানানোর জন্য tool লাগে।
2. **Usability:** নতুন একজন user কি `Forgot password` link নিজে নিজে খুঁজে পায়?
3. **Security:** ৫ বার ভুল password দিলে account lock হয় কি না? Password কি masked?
   - *Safety rules:* সন্দেহ হলে নিজে নিজে খোঁচাখুঁচি না করে team-কে জানাবেন। Permission ছাড়া কোনো real system-এ কখনো attack করবেন না (real user-এর account আর data-র ক্ষতি হতে পারে)।
4. **Compatibility:** Chrome, Firefox আর mobile (যেমন Safari mobile) — সব জায়গায় কি ঠিকমতো চলে?

### Smoke vs Sanity (Slide 4)
- **Smoke testing (নতুন build gate):** Build-টা test করার মতো অবস্থায় আছে কি না — সব main জিনিস অল্প অল্প করে দেখি (App খোলে? Login হয়? Logout হয়?)। তিনটাই ঠিক থাকলে full testing শুরু; একটাও ভাঙলে **build reject** (Login-ই না হলে ২৫টা test case ধরে সময় নষ্ট করার মানে নেই)।
- **Sanity testing (ছোট fix gate):** ছোট একটা fix এলে শুধু ওই fix আর তার আশেপাশের জায়গাটা ভালো করে দেখি (যেমন ৫ বার ভুল দিলে account lock হয় কি না)। ঠিক থাকলে এগোই, নইলে Developer-এর কাছে ফেরত পাঠাই।
- *Convention rule:* Smoke আর Sanity-র মানে সব team-এ একটু আলাদা হতে পারে — নতুন team-এ ঢুকে প্রথম সপ্তাহেই তাদের convention জিজ্ঞেস করে নেবেন।

### Retesting vs Regression (Slide 5)
- **Flow (`BUG-101` — ৫ বার ভুল দিয়েও account lock হয়নি):**
  1. Bug পাওয়া গেল (steps আর data লেখা আছে)
  2. Developer fix করল, নতুন build এলো
  3. **Retesting:** যে test Fail করেছিল, ঠিক সেটাই আবার চালাই — **একই steps, একই data** (`Wrong@999` ৫ বার)। Data বদলে দিলে আর একই bug check করা হয় না। Account lock হলে bug **Closed**।
  4. **Regression:** এই fix-এর কারণে অন্য পুরোনো feature ভেঙেছে কি না — Valid login, logout, `Forgot password`, আর অন্য user।
- *Rule:* Retest দেখে bug-টা ঠিক হলো কি না, আর Regression দেখে বাকি সব ঠিক আছে কি না — **দুটোই করতে হয়**।

### Exploratory Testing (Slide 6)
- ঘুরতে ঘুরতে app-টা শিখি, আর সাথে সাথে নতুন test ভেবে চালাই।
- এটা যা খুশি click করা না — এটা **plan করে ঘুরে দেখা**।
- **৩টা জিনিস লাগে:**
  1. **Charter:** এক লাইনে goal — `"অদ্ভুত input দিয়ে Login দেখব।"`
  2. **Time box:** সময় ঠিক করে নেওয়া — যেমন **৩০ মিনিট**।
  3. **Notes:** কী করলাম আর কী দেখলাম লিখে রাখা (যেমন email-এর শেষে একটা space দিলে কী হয়? Uppercase email দিলে কী হয়?)।
- *Rules:* Requirement-এ কিছু লেখা না থাকলে সেটা সাথে সাথে bug না, সেটা **BA বা PO-কে করার মতো একটা question**। Notes না রাখলে পরে bug-টা আবার দেখাতে পারবেন না।

### Manual vs Automation (Slide 7) & Why Beginners Start with Manual
- **Manual testing:** মানুষ নিজের হাতে test চালায়। যেখানে চোখে দেখে বুঝতে হয়, সেখানে সেরা (error message পড়তে পরিষ্কার কি না, layout ঠিক আছে কি না, যে feature এখনো বারবার বদলাচ্ছে)। Minus point: একই কাজ বারবার হাতে করা slow, আর বোরিং।
- **Automation testing:** tool বা script নিজে নিজে test চালায়, আর Pass বা Fail বলে দেয়। যে কাজ বারবার চালাতে হয় সেখানে সেরা। কিন্তু UI বদলালে script ভেঙে যায় — ঠিক করতে সময় আর খরচ লাগে।
- *Core rule:* **Automation মানুষের জায়গা নেয় না।** সে শুধু বোরিং, বারবারের কাজটা নেয় — মানুষের judgment মানুষের কাছেই থাকে।
- *Why beginners start with manual:* আগে Manual-এর মাধ্যমে requirement বোঝা, bug খোঁজা, আর QA judgment তৈরি হয়; সেই foundation ছাড়া automation script-এ কী check করবেন তা বোঝা যায় না।

### Login-এর ৬টা Test — Automate না Manual? + Flaky Test (Slide 8)
| # | Login Test Check | Verdict | Reason |
|---|---|---|---|
| 1 | সঠিক login (`rahim@test.com` + `Pass@123`) | **Automate** | প্রতিটা build-এ এটা লাগে |
| 2 | ভুল password-এ error (`Wrong@999`) | **Automate** | Stable আর বারবার চলে |
| 3 | পাঁচবার ভুল দিলে account lock | **Automate** | তবে test-এর পর **account reset** করতে হবে, নইলে পরের বার আগে থেকেই lock থাকবে |
| 4 | Error message পড়তে পরিষ্কার কি না | **Manual** | মানুষের judgment লাগে |
| 5 | অদ্ভুত input দিয়ে ঘুরে দেখা | **Manual** | এটা exploratory |
| 6 | নতুন `"Login with Google"` (এখনো বানানো হচ্ছে) | **Manual আপাতত** | Stable হলে তখন automate, নইলে প্রতিদিন script ঠিক করতেই সময় চলে যাবে |

- **Flaky test rule:** যে test কখনো Pass করে, কখনো Fail করে — এমন test ফেলে রাখবেন না, ঠিক করে ফেলবেন। নইলে একসময় team আর কোনো Fail-কেই বিশ্বাস করবে না, আর real bug-ও চোখ এড়িয়ে যাবে।

---

## 3. Walkthrough Demo — 10 Login Checks → Testing Types (Slides 9 & 10)

### Slide 9 (চর্চা ১ — প্রথম ৫টা)
1. নতুন build এসেছে: App খোলে, login হয়, logout হয় → **Smoke** *(build test করার মতো কি না)*
2. ভুল password `Wrong@999` দিলে error আসে কি না → **Functional** *(কাজটা হচ্ছে কি না)*
3. Login খুলতে পঁচিশ সেকেন্ড → **Performance** *(প্রশ্নটা speed নিয়ে)*
4. Safari mobile-এ login → **Compatibility** *(browser আর device বদলাচ্ছে)*
5. `Forgot password` link সহজে খুঁজে পাওয়া যায় কি না → **Usability** *(user-এর কাছে কতটা সহজ)*

### Slide 10 (চর্চা ২ — পরের ৫টা)
6. পাঁচবার ভুল দিলে account lock, আর password masked কি না → **Security**
7. Lock-এর fix এলো, শুধু ওই fix-টা তাড়াতাড়ি দেখে নিই → **Sanity**
8. `BUG-101`-এর একই steps আবার চালাই → **Retesting**
9. Fix-এর পর valid login, logout, `Forgot password` দেখি অন্য কিছু ভেঙেছে কি না → **Regression**
10. Email-এ space আর uppercase letter দিয়ে charter ধরে ঘুরে দেখা → **Exploratory**

> **Punchline:** Feature কিন্তু একটাই — **Login**। শুধু প্রশ্নটা আলাদা, তাই **type-ও আলাদা**।

---

## 4. Slide-by-Slide Map (Quick Reference to `script.ts`)
- **s01 (Hook):** Login কাজ করছে কিন্তু খুলতে ২৫ সেকেন্ড → Testing Type = Software-কে আমরা কী প্রশ্ন করি।
- **s02 (Functional vs Non-functional):** কী কাজ করছে বনাম কেমনভাবে করছে, ৩ সেকেন্ড measurable target, Level vs Type।
- **s03 (৪টা Non-functional প্রশ্ন):** Performance (Load/Stress, ৫টা tab ≠ load test), Usability, Security (safety rule), Compatibility।
- **s04 (Smoke vs Sanity):** নতুন build gate বনাম ছোট fix gate + team convention জিজ্ঞেস করা।
- **s05 (Retest vs Regression):** `BUG-101` — bug → fix → Retest (একই steps/data) → Regression (বাকি সব)।
- **s06 (Exploratory):** Plan করে ঘুরে দেখা — Charter + Time box (৩০ মিনিট) + Notes + BA/PO question।
- **s07 (Manual vs Automation):** মানুষ না tool, minus points, Automation judgment নেয় না।
- **s08 (Automate or Manual?):** Login-এর ৬টা test verdict + account reset + Flaky test rule।
- **s09 (চর্চা ১):** ১–৫ নম্বর Login check → Smoke, Functional, Performance, Compatibility, Usability।
- **s10 (চর্চা ২):** ৬–১০ নম্বর Login check → Security, Sanity, Retesting, Regression, Exploratory।
- **s11 (ঝালাই):** পুরো লেসনের 4-card recap — একটাই Login feature দিয়ে সবকিছু।
