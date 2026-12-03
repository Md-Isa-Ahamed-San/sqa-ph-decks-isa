# STUDY 2 — TEACHING PACK: M02 V01 — Requirements Analysis & User Stories

---

## 1. STORY OR ANALOGY OPTIONS

### Option A — **CHOSEN**: Tanvir's Tailor Shop to First Sprint Story (Named character: **Tanvir**)
- **Story (5 lines):**
  ঈদের আগে **Tanvir** দর্জির (tailor) দোকানে গিয়ে শুধু বলল: *"ভাই, একটা সুন্দর, comfortable শার্ট বানিয়ে দাও, তাড়াতাড়ি লাগবে।"* Size, color, হাতা full না half, কবে দেবে—কিছুই বলেনি। তিন দিন পর দর্জি তাকে দিল ঢিলা, উজ্জ্বল হলুদ, হাফ-হাতা শার্ট! দর্জির মতে কাজ একদম ঠিক; Tanvir-এর মাথায় হাত। Software team-এও ঠিক এটাই হয়! আজ **Tanvir** একজন নতুন Junior QA, আর প্রথম sprint-এই তার হাতে এসেছে আমাদের demo app-এর Login requirement—যেখানে লেখা *"User should log in fast and safely, and too many wrong tries should lock the account।"* Tanvir যেন দর্জির মতো ঝামেলায় না পড়ে, তাই code শুরু হওয়ার আগেই সে requirement-টা ভেঙে প্রশ্ন করে clear করবে।
- **Which idea it explains best:** Idea 1 (why Requirements Analysis exists) + Idea 3 (how vague words create two different mental pictures) + seamlessly carries Tanvir through Ideas 4–7 and the Walkthrough.
- **Where it breaks down:** দর্জির দোকানে শুধু দুজন মানুষ থাকে (customer আর tailor), কিন্তু software team-এ PO, Dev, Designer, আর QA সবাই থাকে এবং multiple edge cases (negative paths, security) সামলাতে হয়।
- **Facts to verify:** None (everyday original analogy, zero external stats).
- **Why CHOSEN:** Bangladeshi 15–16+ beginners-রা দর্জির গল্পটা এক সেকেন্ডে relate করতে পারে, এটা থেকে super clean flat-vector visual বানানো যায় (vague order vs clear measurements), আর **Tanvir** নামটা পুরো ভিডিওতে (Tailor hook → Login requirement → User Story → Given-When-Then → 5 questions) একটানা story thread ধরে রাখে!

### Option B: Rina's Restaurant Order Analogy (Named character: Rina)
- **Story (4 lines):**
  Rina রেস্টুরেন্টে গিয়ে waiter-কে বলল: *"ভালো একটা খাবার আনো, তাড়াতাড়ি দিও।"* ৩০ মিনিট পর chef প্রচুর ঝাল একটা dish পাঠাল, অথচ Rina ঝাল খেতেই পারে না আর তার ১০ মিনিটে বের হওয়ার ছিল। এখানে chef-এর দোষ না, দোষ ছিল unclear order-এর।
- **Which idea it explains best:** Idea 3 (vague words like "good" and "fast") and Idea 5 (Acceptance Criteria as a clear order).
- **Where it breaks down:** Restaurant-এ menu fixed থাকে, কিন্তু software-এ নতুন custom feature build হয় যেখানে error states আর after-states আলাদা করে design করতে হয়।
- **Facts to verify:** None.

### Option C: Karim's House Blueprint Analogy (Named character: Karim)
- **Story (4 lines):**
  Karim রাজমিস্ত্রিকে বলল: *"একটা বড় বারান্দা আর মজবুত দরজা বানিয়ে দিন।"* মাপজোখ ছাড়া দেয়াল তুলে ফেলার পর Karim বলল বারান্দা ছোট হয়ে গেছে। কাগজের blueprint-এ পেন্সিলের দাগ মোছা সহজ, কিন্তু ইট-সিমেন্টের দেয়াল ভাঙতে খরচ অনেক বেশি।
- **Which idea it explains best:** Shift-Left cost of fixing defects in requirements vs after coding.
- **Where it breaks down:** Beginners-দের জন্য house construction একটু দূরের অভিজ্ঞতা, আর User Story / Given-When-Then-এর সাথে সরাসরি মিলে না।
- **Facts to verify:** None (we avoid inventing a "10x/100x" cost multiplier unless verified).

---

## 2. COMMON MISTAKES AND CONFUSIONS

| # | Confusion (Beginner Mix-Up) | Correct Understanding | One Line to Say on Video |
|---|---|---|---|
| 1 | **"QA-এর কাজ শুধু Developer code শেষ করার পর শুরু হয়।"** | QA-এর কাজ শুরু হয় Requirement stage থেকেই (Shift-Left), যাতে ভুল বোঝাবুঝি আগেই ধরা পড়ে। | "QA-এর কাজ code শেষ হলে শুরু হয় না—requirement পড়ার দিন থেকেই শুরু হয়।" |
| 2 | **"User Story আর Acceptance Criteria একই জিনিস।"** | User Story বলে *কে, কী, কেন* (বড় ছবি); Acceptance Criteria বলে *কখন Done/Pass হবে* (exact checklist)। | "User Story হলো বড় ছবি, আর Acceptance Criteria হলো Done বলার exact checklist।" |
| 3 | **"Requirement-এ কিছু লেখা নেই মানেই ওটা Bug।"** | Requirement-এ কিছু না বলা থাকলে আগে PO/team-কে প্রশ্ন করতে হয়; confirm হওয়ার পর না মিললে তবেই Bug। | "Requirement-এ লেখা না থাকলে সেটা সাথে সাথে bug না—আগে team-কে একটা question।" |
| 4 | **"Given-When-Then মানেই Automation কোড লিখতে হবে।"** | Given-When-Then আগে হলো requirement clear করার সহজ English structure; manual QA-রাও প্রতিদিন এটা use করে। | "Given-When-Then শুধু automation-এর জন্য না—এটা manual QA-র সবচেয়ে clean checklist format।" |
| 5 | **"PO মুখে বলে দিয়েছে, ব্যস হয়ে গেল!"** | মুখে বলা rule ভুলে যায় সবাই। Ticket বা AC-তে লিখে update না করলে পরে ঝামেলা হয়। | "PO মুখে বললে সেটা ticket-এ লিখে নাও—না লিখলে দুই সপ্তাহ পর কেউ মনে রাখবে না।" |

---

## 3. LIKELY STUDENT QUESTIONS (For Instructor Prep — Not for Video Interaction)

1. **Q: ছোট company বা startup-এ যদি কোনো written requirement doc বা User Story না থাকে, তখন Junior QA কী করবে?**
   - **A:** Figma design, Slack chat, বা meeting-এ যা বলা হয়েছে, সেখান থেকে তুমি নিজেই ৪–৫টা bullet-এ তোমার understanding আর Given-When-Then লিখে PO বা Developer-কে পাঠাবে—"আমি কি এগুলো ঠিক বুঝেছি?" এতে নিজের কাজের জন্য clear reference তৈরি হয়ে যাবে।
2. **Q: Acceptance Criteria কে লেখে—Product Owner নাকি QA?**
   - **A:** Primary owner হলো Product Owner (PO) বা Business Analyst (BA)। তবে real team-এ QA আর Developer মিলে AC review করে, missing edge case (যেমন empty field, 5th failed login) যোগ করার suggestion দেয়।
3. **Q: একটা User Story-তে কয়টা Given-When-Then থাকতে পারে?**
   - **A:** কোনো fixed সংখ্যা নেই। ছোট story-তে ২–৩টা থাকতে পারে (১টা happy path + ১–২টা negative path), বড় story-তে ৫–৮টা হতে পারে। যদি ১০–১৫টার বেশি হয়ে যায়, তার মানে story-টা খুব বড়—ভেঙে ছোট করা ভালো।
4. **Q: Acceptance Criteria আর Test Case কি একই?**
   - **A:** না। AC হলো business-level rules বা conditions ("৫ বার ভুল দিলে ১৫ মিনিট lock হবে")। আর Test Case হলো QA-এর লেখা detailed steps, exact test data (`Wrong@999`), আর expected result—যেটা আমরা পরের ভিডিওগুলোতে শিখব।
5. **Q: আমি যদি requirement-এ অনেক প্রশ্ন করি, Developer বা PO কি বিরক্ত হবে?**
   - **A:** এলোমেলো বা না পড়ে প্রশ্ন করলে বিরক্ত হতে পারে। কিন্তু আগে পুরো doc পড়ে, clear option দিয়ে প্রশ্ন করলে ("৩ বার না ৫ বার?")—team বরং খুশি হয়, কারণ তুমি তাদের পরের rework বাঁচাচ্ছ।

---

## 4. INTERVIEW QUESTIONS (Cover Junior Qs by Mouth Only — Never Slide-ify)

1. **[Junior QA] What is Requirements Analysis in QA, and why is it important?**
   - **Model Answer:** Requirements Analysis means reading requirement docs or user stories before coding starts to understand what needs to be built and to catch unclear, missing, or untestable details early. It matters because fixing a misunderstanding in a document takes minutes, whereas fixing it after development causes rework, wrong bug reports, and missed edge cases.
   - **What the interviewer is really checking:** Do you think QA only clicks buttons at the end, or do you understand Shift-Left prevention?

2. **[Junior QA] What is the difference between a User Story and Acceptance Criteria?**
   - **Model Answer:** A User Story is a short high-level description of who wants a feature, what they want, and why (`As a... I want... So that...`). Acceptance Criteria are the concrete, testable rules under that story that define when the feature is actually complete and ready to pass. Without AC, a User Story is too vague to test accurately.
   - **What the interviewer is really checking:** Basic Agile fluency and whether you can read a Jira ticket properly.

3. **[Junior QA] Can you explain Given-When-Then with a quick Login example?**
   - **Model Answer:** Given-When-Then structures an acceptance criterion into three clear parts: `Given` sets the starting state (e.g., `rahim@test.com` is a registered user on the Login page), `When` describes the action (enters `Wrong@999` and clicks Login), and `Then` states the expected observable result (sees `"Invalid email or password"` and stays on the Login page).
   - **What the interviewer is really checking:** Can you turn a real feature into clear, testable behavior without getting confused between precondition and action?

4. **[Junior QA] What would you do if a requirement or user story is unclear or missing details?**
   - **Model Answer:** First, I note down the exact vague words or missing edge cases (like error messages or retry limits) and prepare specific, option-based questions. Then I ask the Product Owner or BA during refinement or in the ticket comments—never just guess. Once confirmed, I make sure the answer is written back into the Acceptance Criteria so Dev and QA share the same truth.
   - **What the interviewer is really checking:** Communication maturity, ownership, and whether you document verbal decisions.

5. **[Mid/Senior QA] How do you handle changing or conflicting requirements mid-sprint?**
   - **Model Answer:** I immediately flag the conflict between the doc, design, and latest change to the PO and Scrum Master, assess the impact on already-written test cases and regression scope, and get written sign-off on the updated Acceptance Criteria before updating tests. If the change threatens sprint commitment, I raise the timeline risk transparently during standup.
   - **What the interviewer is really checking:** Impact analysis, risk communication, and process discipline under pressure.

---

## 5. BOUNDARY

- **Previous video (M01 V06 — Testing Types & Manual vs Automation):** ওখানে আমরা শিখেছি software-কে কী কী ধরনের প্রশ্ন করে test করা হয় (Functional, Non-Functional, Smoke, Sanity, Retest, Regression, Exploratory, Manual vs Automation)—এই ভিডিওতে সেগুলো repeat করব না, শুধু Functional vs Non-Functional কথাটা requirement পড়ার context-এ ১ লাইনে connect করব।
- **Next video (M02 V02 — Test Scenario Identification):** এই clear করা Requirement আর Acceptance Criteria থেকে কীভাবে **Test Scenario** আর **Test Scenario Matrix** বানাতে হয়, সেটা পরের ভিডিওর কাজ—এই ভিডিওতে Test Scenario Matrix বা Test Case template-এ ঢুকব না।

---

## 6. SELF-CHECK (Instructor Prep)

1. Requirements Analysis-এ QA-এর প্রধান ২টা লক্ষ্য কী?
2. একটা Login requirement-এ কোন ৩ ধরনের red-flag শব্দ দেখলেই তুমি থামবে?
3. User Story-র ৩টা অংশের নাম কী, আর `So that` কেন দরকার?
4. `Given`, `When`, আর `Then`-এর প্রতিটা কী বোঝায়?
5. PO মুখে একটা rule বলে দিলে QA-এর next step কী?

### SELF-CHECK ANSWERS
1. Feature-টা ভালো করে বোঝা এবং code শুরু হওয়ার আগেই unclear/missing/untestable details প্রশ্ন করে clear করা।
2. Subjective/vague words যেমন `fast` / `quickly`, `strong` / `proper` / `clear`, এবং uncounted words যেমন `too many` বা `etc.`।
3. `As a` (Role), `I want` (Action), `So that` (Value/Goal)। `So that` জানায় আসল business purpose কী, যাতে QA বুঝে কোন quality (যেমন security) বেশি জরুরি।
4. `Given` = শুরুর অবস্থা (precondition), `When` = user-এর action/trigger, `Then` = চোখে দেখা expected result।
5. সেই confirmed উত্তরটা Jira ticket-এর Acceptance Criteria বা comment-এ লিখে PO-কে tag করে record করে রাখা।

---

## 7. VERIFY LIST

| Fact / Concept | What to Search | Status & Source |
|---|---|---|
| ISTQB Test Analysis & Test Basis definitions | `ISTQB CTFL v4.0 test analysis test basis definition` | **Verified** via web search (`https://www.istqb.org` — Test Analysis identifies test conditions by analyzing the test basis and evaluating it for testability/defects early). |
| User Story Connextra format (`As a... I want... So that...`) | `User Story Connextra format` | **Verified** via web search (`https://dannorth.net`). |
| Given-When-Then & BDD structure | `Given When Then Dan North BDD martinfowler` | **Verified** via web search (`https://dannorth.net`, `https://martinfowler.com`). |
| Any numerical percentage like "56% of bugs start in requirements" | *(Not used)* | **Intentionally excluded** — no unverified statistics are included in `STUDY_1`, `STUDY_2`, or `STUDY_3`. |
