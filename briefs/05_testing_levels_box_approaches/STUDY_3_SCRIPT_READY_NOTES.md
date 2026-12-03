# STUDY 3 — SCRIPT-READY NOTES: M01 V05 — Testing Levels & Box Approaches

> **Quick Notes & Cheat Sheet mirroring `src/decks/05_testing_levels_box_approaches/script.ts` 100%.**
> Every definition, rule, example value, and key line below is fact-checked and aligned with `STUDY_1_DEEP_DIVE.md`, `STUDY_2_TEACHING_PACK.md`, and the locked 13-slide script. Zero invented stats. Zero next-video teasers.

---

## 1. Hook Story & Running Example (Exact Values)
- **Opening Hook (Slide 01):** সামনে একটা **Login feature**। Developer বলল, `"আমার unit test সব pass।"` কিন্তু browser-এ login কাজ করছে না! কারণ test অনেক রকম size-এর হয় (**Testing Level** = কত বড় অংশ test করছি) আর ভেতরের code কতটুকু দেখছি (**Box Approach**)। পুরোটা একটাই Login feature দিয়ে দেখানো হবে।
- **Running Example Values (consistent spelling everywhere):**
  - User email: `rahim@test.com` · Valid password: `Pass@123`
  - Unit function: `validatePassword` — Rule: কমপক্ষে ৮ character, একটা uppercase letter, একটা number, একটা special character।
    - `Pass@123` → `true`
    - `pass@123` → `false` (uppercase letter নেই)
    - `Pass@12` → `false` (মাত্র ৭ character)
    - খালি (`""`) → `false`
  - Integration flow: **Login form → API → Database**
    - Bug: Form পাঠাচ্ছে `pass`, কিন্তু API চাইছে `password` → দুটোর unit test-ই pass, তবু login fail!
    - Backend ready না থাকলে fake response = **stub**।
  - System flow: **Register → Login (`rahim@test.com` / `Pass@123`) → Profile page আসে → ৫ বার ভুল password দিলে account locked**।
  - UAT scenario: Client বলল, `"Lock message আমার customer-এর কাছে বেশি কঠিন লাগছে।"` → এটা bug না, **change request**। Client লিখে approval দিলে = **sign-off**।
  - White-box demo code (`login(creds, failedAttempts)`):
    - ১ নম্বর `if`: ৫ বার ভুল → `"LOCKED"`
    - ২ নম্বর `if`: credentials ভুল → `"INVALID"`
    - নইলে → `"SUCCESS"`
    - ৩টা test: (1) ৫ বার ভুল → `LOCKED`, (2) ভুল password → `INVALID`, (3) ঠিক password → `SUCCESS`।
  - Grey-box demo: UI-তে ৫ বার ভুল password → database খুলে দেখা `failed_attempts = 5` হয়েছে কি না।

---

## 2. Core Definitions & Slide-by-Slide Cheat Sheet (Slides 01–13)

### Phase 1: Testing Levels (ছোট অংশ থেকে বড় অংশ)
- **Testing Level (Slide 02):** Testing-এর ধাপ—কত বড় অংশ test করছি। ছোট থেকে শুরু করার কারণ: ছোট level-এ bug ধরা পড়লে কারণ খোঁজা সহজ, দেখার জায়গা কম।
  1. **Unit (Slide 03):** একটা ছোট function আলাদা করে test করা (বাকি app লাগে না)। Usually developer নিজে লেখে code লেখার সাথে সাথে। *Rule:* Unit test pass ≠ পুরো app ঠিক।
  2. **Integration (Slide 04):** আলাদা part জোড়া লাগার পর ঠিকমতো কথা বলছে কি না দেখা (`pass` বনাম `password`)। Backend ready না থাকলে fake response = **stub** (নামটা জেনে রাখুন)।
  3. **System (Slide 05):** সব part জোড়া লাগার পর পুরো app একজন real user-এর মতো শুরু থেকে শেষ পর্যন্ত test করা—এটাই **QA-র মূল কাজ**। দেখা হয় requirement-এ যা লেখা আছে পুরো app ঠিক তাই করছে কি না।
  4. **Acceptance / UAT (Slide 06):**
     - System test জিজ্ঞেস করে: `"ঠিকমতো বানানো হয়েছে?"`
     - UAT জিজ্ঞেস করে: `"আমরা যা চেয়েছিলাম, এটাই কি?"`
     - Client নিজে test করে।
     - **Bug:** Requirement-এ ছিল কিন্তু ভুল কাজ করছে।
     - **Change Request:** Requirement-এ ছিল না, client এখন নতুন কিছু চাইছে।
     - **Sign-off:** সব দেখে client খুশি হয়ে লিখে approval দেওয়া।
  - *(Instructor Reference — Alpha & Beta, not on 13-slide beginner deck per `DECK_BRIEF.md`):* **Alpha Testing** = release-এর আগে company-র ভেতরে controlled environment-এ internal acceptance check; **Beta Testing** = launch-এর আগে বাইরের real user-দের হাতে real environment-এ feedback নেওয়া।

### Phase 2: Box Approaches (ভেতরের code কতটুকু দেখছি)
- **Box Approach (Slide 07):** Test করার সময় ভেতরের code কতটুকু দেখছি। **Manual না automation, সেটা এখানে কোনো matter করে না।**
  1. **Black-Box (Slide 08):** ভেতরের কিছুই দেখি না—শুধু input দিই, output/screen দেখি। User-ও code দেখে না, তাই System আর Acceptance-এ বেশিরভাগ test এভাবেই হয়। Programming না জানলেও চলে।
  2. **White-Box (Slide 09):** ভেতরের code পুরোটা পড়ে test বানানো হয়, মূলত developer করে। Code-এর প্রতিটা line ও `if`-এর দুই দিক চলল কি না মাপা = **coverage**। *Rule:* Coverage 100% মানেই bug নেই, এমন না—শুধু বোঝায় code চলেছে।
  3. **Grey-Box (Slide 10):** ভেতরের কিছুটা জানি (যেমন database) আর সেটা test-এ কাজে লাগাই (screen message বনাম `failed_attempts = 5` মেলানো)। *Rule:* শুধু Postman use করলেই grey box হয়ে যায় না—ভেতরটা কতটুকু জানি, সেটাই আসল।

### Phase 3: Level × Box & 4 Key Rules
- **Level × Box Trend (Slide 11 — general trend, strict rule না):**
  | Testing Level | Usually Who | Mostly Box Approach |
  |---|---|---|
  | **Unit** | Developer | White-Box |
  | **Integration** | Developer + QA | Grey-Box |
  | **System** | QA | Black-Box |
  | **Acceptance (UAT)** | Client | Black-Box |
  - *Pattern:* Scope ছোট হলে ভেতরের দিকে তাকাই, scope বড় হলে user-এর চোখে দেখি।
- **৪টা Key Rule (Slide 12):**
  1. **Level** মানে কত বড় অংশ, **Box** মানে ভেতর কতটুকু দেখছি—দুটো আলাদা কথা।
  2. **Unit test pass** মানেই app ঠিক, এমন না—জোড়ার জায়গায় (`pass` বনাম `password`) সমস্যা থাকতে পারে।
  3. Requirement-এ ছিল কিন্তু ভুল কাজ করছে = **bug**; requirement-এ ছিল না, নতুন চাওয়া = **change request**।
  4. Performance, security, regression—এগুলো Level না, এগুলো **Testing Type**।
- **ঝালাই (Slide 13):** ৪টা Level (Unit, Integration, System, Acceptance) · ৩টা Box (Black, White, Grey) · একটাই Login feature: function → API+DB জোড়া → পুরো browser flow → client sign-off।

---

## 3. Walkthrough Quick Reference — 8 Sample Testing Activities
| # | Activity (Short) | Level | Box |
|---|---|---|---|
| 1 | `validatePassword("Pass@12")` → `false` check | Unit | White-Box |
| 2 | `login()`-এর ২টা `if` branch-এ ৩টা test ও coverage check | Unit | White-Box |
| 3 | Login form `pass` বনাম API `password` payload match check | Integration | Grey-Box |
| 4 | Backend ready না থাকায় **stub** বসিয়ে Login form check | Integration | Grey-Box |
| 5 | UI-তে ৫ বার ভুল password → DB-তে `failed_attempts = 5` check | System | Grey-Box |
| 6 | Browser-এ Register → Login (`rahim@test.com` / `Pass@123`) → Profile → 5 wrong lock | System | Black-Box |
| 7 | Launch-এর আগে internal staff-দের staging flow check | Acceptance (Alpha) | Black-Box |
| 8 | Client lock message feedback (UAT) / external user real-device test (Beta) | Acceptance (UAT / Beta) | Black-Box |

---

## 4. By-Mouth Reminders (If Asked — Not Extra Slides)
- **Interview Favorite 1:** `"Performance / Regression কি Testing Level?"` → না, এগুলো Testing Type; ৪টা Level হলো Unit, Integration, System, Acceptance।
- **Interview Favorite 2:** `"100% coverage মানে কি zero bugs?"` → না, missing requirement বা ভুল logic-এ bug ঠিকই থাকতে পারে।
- **Interview Favorite 3:** `"UAT-তে Client নতুন wording চাইলে কি Bug?"` → না, requirement-এ না থাকলে ওটা Change Request।
