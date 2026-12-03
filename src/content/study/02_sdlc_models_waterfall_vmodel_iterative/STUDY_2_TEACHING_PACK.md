# STUDY 2 — TEACHING PACK: M01 V02 — SDLC Models: Waterfall, V-Model & Iterative

## 1. STORY OR ANALOGY OPTIONS

### Option A (`CHOSEN`): বাড়ি বানানোর ৩টা উপায় (Three Ways to Build a House)
- **Story (4–6 lines):** একটা বাড়ি বানানোর তিনটা উপায় ভাবুন। **Waterfall**-এ পুরো বাড়ির design আগে শেষ করা হয়, তারপর এক ধাপ শেষ করে পরের ধাপ শুরু হয়—বাড়ি শেষ না হওয়া পর্যন্ত owner ভেতরে ঢুকে দেখতে পারেন না। **V-Model**-এ প্রতিটা construction ধাপের সাথে সাথে একটা করে inspection জোড়া থাকে—ভিত হলেই ভিতের check, ছাদ হলেই ছাদের check। আর **Iterative**-এ একটা একটা ঘর বানানো হয়, owner-কে দেখানো হয়, তারপর উনি যা বলেন সেটা ঠিক করে পরের ঘর বানানো হয়। খেয়াল করবেন, তিনটা উপায়েই বাড়ি বানাতে কিন্তু একই কাজগুলো লাগে—**phase একই, শুধু চলার ধরন আলাদা**।
- **Which idea it explains best:** Idea 1 (Same 7 SDLC phases), Idea 3 (Waterfall), Idea 4 (V-Model), এবং Idea 5 (Iterative & Incremental)।
- **Where it breaks down:** বাস্তবে একটা পাকা বাড়ি এক ঘর এক ঘর করে বানিয়ে বারবার ভাঙা-গড়া করা খুব কঠিন, কিন্তু Software code-এ Iterative loop-এ feature যোগ করা ও বদলানো অনেক সহজ।
- **Facts to verify:** None (everyday analogy).

### Option B: রেস্টুরেন্টে ৩ ভাবে খাবার পরিবেশন (Three Ways to Serve a Feast)
- **Story (4–6 lines):** ধরুন আপনি ১০০ জনের জন্য খাবারের আয়োজন করছেন। **Waterfall**-এ chef পুরো ৫ পদ রান্না শেষ করে একদম শেষে টেবিলে দিল—লবণ বেশি হলেও আর কিছু করার নেই। **V-Model**-এ প্রতিটা পদ রান্নার আগেই taste checklist বানানো ছিল, আর প্রতি ধাপে chef নিজে taste করল। আর **Iterative**-এ আগে starter বানিয়ে guest-দের খাওয়ানো হলো, তাঁদের feedback শুনে ঝাল কমিয়ে main course, তারপর dessert বানানো হলো।
- **Which idea it explains best:** Early feedback (Iterative) বনাম late defect detection (Waterfall)।
- **Where it breaks down:** রান্নায় পুরোনো পদ নতুন পদের কারণে নষ্ট হয়ে যায় না, কিন্তু Software-এ নতুন feature যোগ করলে পুরোনো feature ভেঙে যেতে পারে (Regression)।
- **Facts to verify:** None (everyday analogy).

### Option C: বই প্রকাশের ৩টা উপায় (Three Ways to Publish a Book)
- **Story (4–6 lines):** একজন লেখক পুরো ৩০০ পৃষ্ঠার বই একবারে লিখে শেষে editor-কে দিলে সেটা **Waterfall**—প্রথম চ্যাপ্টারে গল্পের ভুল থাকলে পুরো বই বদলাতে হবে। প্রতিটা চ্যাপ্টারের outline-এর সাথেই আলাদা proofread checklist জুড়ে দিলে সেটা **V-Model**। আর একটা একটা চ্যাপ্টার online-এ publish করে পাঠকের feedback দেখে পরের চ্যাপ্টার লিখলে সেটা **Iterative**।
- **Which idea it explains best:** Document-heavy Waterfall বনাম feedback-driven Iterative।
- **Where it breaks down:** বইয়ের ক্ষেত্রে V-Model-এর ৪টা technical test level (Unit, Integration, System, UAT)-এর সাথে মিলানো একটু কঠিন।
- **Facts to verify:** None (everyday analogy).

> **Why Option A is CHOSEN:** `বাড়ি বানানোর ৩টা উপায়` analogy-টা এক লাইনে পুরো lesson-এর মূল কথা পরিষ্কার করে দেয়—তিনটা উপায়েই কাজ (৭টা phase) একই থাকে, শুধু চলার ধরন আর inspection (QA) কখন ঢোকে সেটাই বদলায়।

---

## 2. COMMON MISTAKES AND CONFUSIONS

| Confusion (Beginner যা ভাবে) | Correct Understanding (আসল নিয়ম) | One Line to Say on Video |
|---|---|---|
| "SDLC মানে একটা সোজা লাইন—Deployment হলেই কাজ শেষ।" | SDLC হলো একটা **cycle**; Maintenance-এর feedback দেখে নতুন update নিয়ে আবার Planning থেকে শুরু হয়। | "মনে রাখবেন, SDLC একটা cycle, সোজা লাইন না—একবার শেষ হলে আবার নতুন করে শুরু হয়।" |
| "QA-র কাজ শুধু Testing phase-এ, এর আগে QA-র কিছু করার নেই।" | QA Planning থেকেই risk খোঁজে (**Shift-Left**), Requirements-এ ফাঁক ধরে, Design-এ scenario আর Dev-এ test case লেখে। | "QA কি শুধু Testing phase-এ কাজ করে? একদম না—QA শুরু থেকে শেষ পর্যন্ত quality-র দিকে খেয়াল রাখে।" |
| "Verification আর Validation একই জিনিস।" | **Verification** = "ঠিকভাবে বানাচ্ছি তো?" (বাঁ দিক, design/document review); **Validation** = "ঠিক জিনিসটাই বানালাম তো?" (ডান দিক, চালু app test)। | "Verification মানে ঠিকভাবে বানাচ্ছি তো, আর Validation মানে ঠিক জিনিসটাই বানালাম তো।" |
| "V-Model-এ শুরু থেকেই test plan থাকে, তাই মাঝপথে change করা সহজ।" | V-Model test planning-এ ভালো হলেও এর structure এখনো **rigid**—মাঝপথে requirement বদলাতে গেলে খরচ বেশি পড়ে। | "V-Model-এ শুরু থেকেই test plan থাকে ঠিকই, কিন্তু এটাও rigid—বদলাতে খরচ বেশি।" |
| "Iterative-এ প্রতিবার শুধু নতুন feature test করলেই হলো।" | নতুন feature যোগ করতে গিয়ে পুরোনো feature ভেঙে যেতে পারে—তাই প্রতি loop-এ **Regression** test করতে হয়। | "নতুন feature যোগ করতে গিয়ে পুরোনো কিছু ভেঙে যেতে পারে, তাই প্রতি iteration-এ পুরোনো feature-ও check করতে হয়—এটাই Regression।" |

---

## 3. LIKELY STUDENT QUESTIONS

1. **প্রশ্ন:** Waterfall-এর এত ঝামেলা থাকলে আমরা এটা শিখছি কেন? এখন কি কোনো company Waterfall use করে?
   **উত্তর:** হ্যাঁ, এখনো অনেক fixed-scope বা government/contract project-এ Waterfall বা এর মতো sequential flow চলে। তাছাড়া Waterfall না বুঝলে V-Model বা Iterative কেন এল আর কী problem fix করল, সেটাও পরিষ্কার বোঝা যায় না—আর Junior QA interview-তে Waterfall নিয়ে প্রশ্ন খুব আসে।

2. **প্রশ্ন:** V-Model-এ Unit Testing-ও কি QA Engineer করে?
   **উত্তর:** বেশিরভাগ team-এ Unit Testing করে Developer, কারণ এর জন্য code-এর ভেতরে ঢুকে function-level test লিখতে হয়। QA মূলত System Testing আর Integration ও UAT-তে বড় ভূমিকা রাখে, আর Design phase থেকেই Test Plan ও Test Case রেডি করে।

3. **প্রশ্ন:** Iterative আর Incremental—দুটো শব্দ একসাথে লেখা থাকে কেন? এদের মধ্যে তফাৎ কী?
   **উত্তর:** **Incremental** মানে একটু একটু করে নতুন feature যোগ করা—যেমন আগে Login (33%), তারপর Product list (66%), তারপর Checkout (100%)। আর **Iterative** মানে user-এর feedback নিয়ে আগের বানানো জিনিসটাকে আরও ভালো করা। বাস্তবে দুটো একসাথেই চলে, তাই একসাথে বলা হয় Iterative & Incremental।

4. **প্রশ্ন:** Agile আর Iterative কি একই জিনিস?
   **উত্তর:** Agile আসলে Iterative & Incremental চিন্তার ওপর দাঁড়িয়ে থাকা modern mindset ও framework (যেমন Scrum)। আজকে আমরা ভিত্তি হিসেবে Iterative & Incremental বুঝলাম; পরের video-তে (M01 V03) Agile & Scrum বিস্তারিত দেখব।

5. **প্রশ্ন:** একজন Junior QA হিসেবে আমি নতুন job-এ ঢুকে কীভাবে বুঝব কোন model-এ আমার কাজ কখন শুরু?
   **উত্তর:** Onboarding-এর সময়ই আপনার QA Lead বা PM-কে জিজ্ঞেস করবেন—release cycle কীভাবে চলে, আর QA কোন phase থেকে ticket বা document review-তে ঢোকে। তাহলেই বুঝে যাবেন আপনি Waterfall-এর মতো শেষে, V-Model-এর মতো design-এ, নাকি Iterative-এর মতো প্রতি loop-এ কাজ করবেন।

---

## 4. INTERVIEW QUESTIONS

1. **Question:** What is SDLC, and does QA only work in the Testing phase? *(Junior QA)*
   - **Model Answer:** SDLC (Software Development Life Cycle) is a 7-phase cycle—Planning, Requirements, Design, Development, Testing, Deployment, and Maintenance—used to build and maintain software. QA does not work only in the Testing phase; following the Shift-Left approach, QA identifies risks in Planning, finds gaps and clarifies acceptance criteria in Requirements, creates test scenarios in Design, writes test cases during Development, executes tests in Testing, runs Smoke/Sanity checks in Deployment, and performs Regression testing in Maintenance.
   - **What the interviewer is really checking:** আপনি কি QA-কে শুধু শেষে বসে bug খোঁজার কাজ ভাবেন, নাকি পুরো lifecycle-এ quality-র ভূমিকা আর Shift-Left বোঝেন।

2. **Question:** What is the difference between Verification and Validation in the V-Model? *(Junior QA)*
   - **Model Answer:** Verification sits on the left side of the V-Model and asks, "Are we building the product right?"—it checks documents, requirements, and designs before code is executed. Validation sits on the right side and asks, "Are we building the right product?"—it executes the actual software through Unit, Integration, System, and Acceptance Testing to confirm it meets user needs.
   - **What the interviewer is really checking:** Junior QA interview-র সবচেয়ে classic প্রশ্ন—আপনি দুটো term-এর আসল তফাৎ পরিষ্কার ও ছোট কথায় বলতে পারেন কি না।

3. **Question:** How does QA involvement differ across Waterfall, V-Model, and Iterative models? *(Junior QA)*
   - **Model Answer:** In Waterfall, QA usually joins late at the Testing phase after coding ends, which makes fixing defects expensive. In the V-Model, QA starts early from the Design and Requirements phases to plan each corresponding test level in parallel, even though test execution happens after coding. In the Iterative & Incremental model, QA tests inside every short loop, gives early feedback, and runs Regression testing each time a new increment is added.
   - **What the interviewer is really checking:** আপনি কি শুধু model-এর নাম মুখস্থ করেছেন, নাকি প্রতিটা model-এ QA-র কাজের সময় ও impact-টা বাস্তবে বুঝেছেন।

4. **Question:** When would you recommend V-Model over Iterative & Incremental for a project? *(Mid/Senior QA)*
   - **Model Answer:** I would recommend the V-Model for high-risk, safety-critical, or heavily regulated systems—such as medical, aviation, or core banking software—where requirements are clear and fixed upfront, and strict phase-to-test traceability is mandatory. If requirements evolve frequently and the business needs early working releases for user feedback, Iterative & Incremental is the better fit.
   - **What the interviewer is really checking:** আপনি কি সব project-এ চোখ বন্ধ করে একটাই model চাপিয়ে দেন, নাকি risk আর requirement stability দেখে model বেছে নিতে পারেন।

5. **Question:** In an Iterative & Incremental model, what is the biggest testing risk as the product grows from Iteration 1 to Iteration 3, and how do you handle it? *(Mid/Senior QA)*
   - **Model Answer:** The biggest testing risk is regression—new features added in later iterations (like Product list or Checkout) can unintentionally break working features from earlier iterations (like Login). To handle this, QA maintains a growing Regression test suite, prioritizes critical user flows, and executes regression checks inside every iteration before sign-off.
   - **What the interviewer is really checking:** Product বড় হওয়ার সাথে সাথে QA strategy (Regression management ও close coordination) কীভাবে সামলাতে হয়, তা আপনি জানেন কি না।

---

## 5. BOUNDARY
- **Previous Video (M01 V01 — SQA Foundations):** QA কী, QC বনাম QA, আর Software Quality কেন দরকারি—সেগুলো ওখানে শেষ হয়েছে; এখানে আমরা সরাসরি Software বানানোর ৭টা phase আর SDLC model-এ ঢুকছি।
- **Next Video (M01 V03 — Agile & Scrum: QA's Role in Modern Sprints):** Iterative & Incremental-এর ওপর ভিত্তি করে modern team-গুলো কীভাবে Agile, Scrum, Sprint ceremony, এবং User Story নিয়ে কাজ করে, তা পরের video-তে যাবে—এখানে Scrum-এর ভেতরে ঢুকব না।

---

## 6. SELF-CHECK
1. SDLC-এর ৭টা phase কী কী, আর কোন phase-এ QA Smoke/Sanity ও Regression testing করে?
2. Waterfall model-এ bug দেরিতে ধরা পড়লে fix করার খরচ বেশি হয় কেন?
3. V-Model-এর বাঁ দিকের ৪টা ধাপের সাথে ডান দিকের কোন ৪টা test level জোড়া থাকে?
4. Verification আর Validation-এর এক লাইনের পার্থক্য কী?
5. আমাদের Demo E-Commerce App-এর ৩টা Iteration-এ কোন feature যোগ হয়, আর প্রতি iteration-এ কোন ৪টা ধাপ ঘোরে?

### SELF-CHECK ANSWERS
1. ৭টা phase হলো: **Planning, Requirements, Design, Development, Testing, Deployment, Maintenance**। QA **Deployment**-এ Smoke ও Sanity testing করে, আর **Maintenance**-এ Regression testing করে।
2. কারণ Waterfall-এ Testing শুরু হয় পুরো Build শেষ হওয়ার পর—ততদিনে ওই ভুল requirement বা design-এর ওপর অনেক code লেখা হয়ে গেছে, তাই বদলাতে গেলে অনেক কাজ নতুন করে করতে হয়।
3. **Requirements ↔ Acceptance Testing (UAT)**, **System Design ↔ System Testing**, **Architecture Design ↔ Integration Testing**, **Module Design ↔ Unit Testing** (মাঝখানে নিচে Coding)।
4. **Verification** = "ঠিকভাবে বানাচ্ছি তো?" (বাঁ দিক, বানানোর সময় check); **Validation** = "ঠিক জিনিসটাই বানালাম তো?" (ডান দিক, চালু software check)।
5. **Iteration 1** → `Login` (33%), **Iteration 2** → `Product list` (66%), **Iteration 3** → `Checkout` (100%)। প্রতি loop-এ ৪টা ধাপ ঘোরে: **Plan → Build → Test → Review**।

---

## 7. VERIFY LIST

| Fact / Claim | What to Search | Result (Checked) |
|---|---|---|
| ISTQB standard distinction between Verification ("Are we building the product right?") and Validation ("Are we building the right product?") | `ISTQB glossary verification vs validation Boehm` | Standard software engineering & ISTQB CTFL foundational definitions (originally attributed to Barry Boehm); matches locked `script.ts` Slide 6. |
| V-Model paired levels: Requirements ↔ UAT, System Design ↔ System Testing, Architecture Design ↔ Integration Testing, Module Design ↔ Unit Testing | `V-Model SDLC pairs ISTQB CTFL` | Standard ISTQB CTFL sequential V-Model mapping; matches locked `script.ts` Slide 6 & `Slide06.tsx` 100%. |
| Shift-Left testing principle: early QA involvement reduces defect-fixing cost | `ISTQB CTFL shift-left testing early defect detection` | Standard ISTQB CTFL 4.0 principle (no specific unverified multiplier/percentage numbers invented). |
| No invented statistics, years, or company case studies | Cross-checked against `src/decks/02_sdlc_models_waterfall_vmodel_iterative/script.ts` | **Verified** — zero unverified numbers, dates, or third-party stats added. |
