# STUDY 2 — TEACHING PACK: M01 V01 — SQA Foundations: Mindset, Career & Junior QA Daily Life

## 1. STORY OR ANALOGY OPTIONS

### Option A (`CHOSEN`): NASA Mars Climate Orbiter (1999) + রান্নাঘরের গল্প (Kitchen Analogy)
- **Story (4–6 lines):** **১৯৯৯** সালে NASA-র **Mars Climate Orbiter** spacecraft-এর project-এ এক team হিসেব করেছিল **Pound-force seconds**-এ, আরেক team করেছিল **Newton-seconds**-এ। শুধু unit আলাদা ছিল, কিন্তু দুটোর gap ছিল প্রায় **৪.৪৫ গুণ**—ফলে spacecraft ভুল path-এ চলে গেল এবং **৩২৭ মিলিয়ন ডলারের** পুরো mission নষ্ট হলো! শুরুতেই কেউ দুই team-এর unit মিলিয়ে দেখলে এত বড় loss হতো না। আর **QA vs QC vs Testing** বোঝানোর জন্য সাথে থাকে **রান্নাঘরের গল্প**: **QA = Prevent** (রান্নার সময়ই নিয়ম ঠিক রাখা), **QC = Inspect** (রান্না শেষে খাবার menu-র সাথে মিলিয়ে দেখা), আর **Testing = Find** (সত্যি চেখে দেখা—`"লবণ বেশি"` নাকি `"ঠান্ডা"`)।
- **Which idea it explains best:** Mars Climate Orbiter explains **Idea 1** (Why SQA exists — ছোট ভুল, অনেক বড় loss, bug আটকানো); Kitchen Analogy explains **Idea 2** (QA vs QC vs Testing এবং Testing ⊂ QC)।
- **Where it breaks down:** Mars Orbiter একটা extreme aerospace incident—রোজকার web app-এ কোটি ডলার নষ্ট না হলেও user trust ও business নষ্ট হয়। আর Kitchen analogy-তে একটা খাবার একবার চেখেই শেষ, কিন্তু Software-এ fix করার পর Regression test-ও করতে হয়।
- **Facts to verify:** NASA Mars Climate Orbiter year (`1999`), unit mismatch (`Pound-force seconds` vs `Newton-seconds`), conversion factor (`~4.45x`), total mission cost (`$327M`). *(See Section 7 Verify List.)*

### Option B: Car Factory Assembly Line vs Showroom Test Drive
- **Story (4–6 lines):** একটা গাড়ি বানানোর factory-তে প্রতিটা নাট-বল্টু ঠিকমতো লাগানোর rule ও checklist হলো **QA**, গাড়ি বানানো শেষে পুরো বডি ও লাইট check করা হলো **QC**, আর রাস্তায় নামিয়ে ব্রেক-অ্যাক্সিলারেটর চালিয়ে দেখা হলো **Testing**। যদি ব্রেক ঠিক না থাকে আর সেটা রাস্তায় user-এর হাতে ধরা পড়ে, তবে বড় accident ঘটতে পারে।
- **Which idea it explains best:** **Idea 1** (Prevent defects) ও **Idea 2** (QA vs QC vs Testing)।
- **Where it breaks down:** Manufacturing-এ physical part বদলানো খুব কঠিন, কিন্তু Software-এ প্রতি week-এ নতুন code deploy হয় এবং একই feature বারবার change হয়।
- **Facts to verify:** None (everyday analogy).

### Option C: House Construction Plan vs Final Inspection
- **Story (4–6 lines):** বাড়ি বানানোর আগে architect-এর blueprint ও রড-সিমেন্টের ratio ঠিক রাখা হলো **QA**, বাড়ি তৈরি শেষে দেয়াল-পাইপলাইন plan-এর সাথে মিলিয়ে দেখা হলো **QC**, আর কল খুলে পানি ঠিকমতো পড়ে কি না বা সুইচ টিপে লাইট জ্বলে কি না তা চালানো হলো **Testing**।
- **Which idea it explains best:** **Idea 2** (QA vs QC vs Testing)।
- **Where it breaks down:** বাড়ি একবার বানিয়ে ফেললে রোজ feature add হয় না, কিন্তু Software-এ প্রতি sprint-এ নতুন feature আসে ও Regression লাগে।
- **Facts to verify:** None (everyday analogy).

> **Why Option A is CHOSEN:** ১৯৯৯ সালের Mars Climate Orbiter-এর true story প্রথম ৩০ সেকেন্ডেই beginner-দের attention ধরে ফেলে (`"ছোট ভুল, অনেক বড় loss"`), আর রান্নাঘরের গল্প বাংলাদেশি যেকোনো শিক্ষার্থী এক সেকেন্ডে relate করতে পারে (`"লবণ বেশি"` নাকি `"ঠান্ডা"`)।

---

## 2. COMMON MISTAKES AND CONFUSIONS

| Confusion (Beginner যা ভাবে) | Correct Understanding (আসল নিয়ম) | One Line to Say on Video |
|---|---|---|
| "QA মানেই শুধু app বানানোর পর bug খোঁজা।" | QA শুধু bug খোঁজে না, process আর checklist দিয়ে আগে থেকেই bug আটকায়। | "অনেকে ভাবেন QA মানে শুধু bug খোঁজা—আসলে QA-র কাজ এর চেয়ে বেশি, QA bug আটকায়।" |
| "QA, QC, আর Testing—এই তিনটা একই জিনিস।" | QA হলো process (Prevent), QC হলো product inspection (Inspect), আর Testing হলো QC-রই একটা অংশ (Find)। | "মনে রাখবেন, QA = Prevent, QC = Inspect, আর Testing = Find—Testing হলো QC-রই একটা অংশ।" |
| "Job title-এ 'QA Engineer' লেখা মানেই শুধু process-এর কাজ, testing না।" | অনেক company 'QA' নাম use করে, কিন্তু রোজকার কাজে আসলে testing-এর কাজই করায়। | "অনেক company 'QA' বলে, কিন্তু আসলে testing-এর কাজই বোঝায়—তাই নাম না দেখে কাজটা আসলে কী, সেটা দেখবেন।" |
| "Manual QA মানেই ছোট career, দ্রুত skip করে coding-এ যাওয়া উচিত।" | প্রায় সবাই Manual QA দিয়ে base বানায়; base শক্ত না থাকলে Automation বা SDET-এ গিয়েও ভালো করা কঠিন। | "প্রায় সবাই শুরু করে Manual QA দিয়ে—base শক্ত থাকলে পরে যেকোনো দিকে যাওয়া সহজ হয়।" |
| "QA Lead হতে হলে সব topic-এ expert হতে হবে আর সব script নিজে লিখতে হবে।" | QA Lead-এর T-shaped skill লাগে: একটায় depth, সব বিষয়ে basic idea, আর কখন কোন testing দরকার সেই decision। | "Lead হতে হলে সব topic-এ expert হওয়া লাগে না, কিন্তু কখন কোন testing দরকার, সেটা জানতে হয়।" |
| "Bug fix হলে শুধু ওই bug-টা check করলেই কাজ শেষ।" | Fix-এর পর দুটো check লাগে: ওই bug-টা **Retest** করা, আর পুরোনো কিছু ভেঙে গেল কি না তা **Regression** check করা। | "Bug #12 fix হলে retest করবেন, আর Regression check করবেন—পুরোনো কিছু ভেঙে গেল কি না।" |

---

## 3. LIKELY STUDENT QUESTIONS

1. **প্রশ্ন:** আমার coding একদম weak বা আমি non-CS background-এর—আমি কি SQA-তে career শুরু করতে পারব?
   **উত্তর:** হ্যাঁ, অবশ্যই পারবেন। প্রায় সবাই **Manual QA** দিয়ে শুরু করে, যেখানে coding লাগে সবচেয়ে কম (**১/৫**)। আপনার critical thinking, curiosity, আর attention to detail শক্ত হলে Manual QA দিয়ে শুরু করে ধীরে ধীরে নিজের গতিতে Automation বা অন্য track শিখতে পারবেন।

2. **প্রশ্ন:** ভবিষ্যতে Manual QA-র কি কোনো demand থাকবে, নাকি সব Automation হয়ে যাবে?
   **উত্তর:** Manual QA-র foundation কখনোই শেষ হবে না। Automation শুধু repeatable check-গুলো fast চালায়, কিন্তু নতুন feature-এর requirement বোঝা, `"How can it break?"` ভেবে edge case ধরা, আর UX বা visual bug (`2px` shift, typo) চোখে ধরা—এগুলোর জন্য human QA mindset সবসময় লাগবেই।

3. **প্রশ্ন:** Developer আর QA-র মধ্যে কি সবসময় ঝগড়া হয়, কারণ QA তো Developer-এর ভুল ধরে?
   **উত্তর:** একদম না—ভালো team-এ Developer আর QA একই side-এ থাকে। QA-র কাজ developer-কে blame করা না, বরং product-টাকে user-এর জন্য safe করা। আপনি যদি clear `Steps`, `Expected`, `Actual`, আর `Severity` দিয়ে polite-ভাবে bug report লেখেন, developer-রা বরং আপনাকে ধন্যবাদ দেবে।

4. **প্রশ্ন:** Manual QA-র পর কোন specialization-টা সবচেয়ে ভালো—Automation, Performance, Security, নাকি SDET?
   **উত্তর:** সবার জন্য একটাই "best" track নেই, আর শুধু অন্যরা যাচ্ছে বলে কোনো দিকে যাবেন না। আপনার interest কোথায় আর coding-এ আপনি কতটা comfortable (`3/5` নাকি `5/5`), সেটা দেখে path বাছুন—নাহলে পরে কাজে মন বসানো কঠিন হয়।

5. **প্রশ্ন:** Junior QA-র প্রথম দিন থেকেই কি আমাকে বড় বড় automation script লিখতে হবে?
   **উত্তর:** না। একজন Junior QA-র মূল কাজ হলো ৫টা step ভালো করে করা: **Understand requirements**, **Prepare test cases**, **Run test cases**, **Report bugs**, আর **Verify fixes** (Retest + Regression)। এই ৫টা step-এ expert হয়ে গেলে তারপরেই ধীরে ধীরে automation বা advanced track-এ যাওয়া হয়।

---

## 4. INTERVIEW QUESTIONS

1. **Question:** What is the difference between QA, QC, and Testing? *(Junior QA)*
   - **Model Answer:** Quality Assurance (QA) is process-oriented and proactive—it focuses on preventing defects by setting standards and checklists throughout development. Quality Control (QC) is product-oriented and reactive—it inspects the built product against requirements. Testing is a subset of QC where we execute the software to actually find defects by comparing expected and actual results.
   - **What the interviewer is really checking:** আপনি কি তিনটা term গুলিয়ে ফেলেন, নাকি **Prevent vs Inspect vs Find** এবং **Testing ⊂ QC** সম্পর্কটা পরিষ্কার বোঝেন।

2. **Question:** Why do we need QA when Developers already test their own code? *(Junior QA)*
   - **Model Answer:** Developers naturally ask "Does it work?" and tend to focus on the happy path because they wrote the code (confirmation bias). QA brings an independent "How can it break?" mindset—combining critical thinking, curiosity, and attention to detail—to catch edge cases, unclear requirements, and user-facing bugs before release.
   - **What the interviewer is really checking:** আপনি কি QA-কে শুধু "second pair of eyes" ভাবেন, নাকি **QA Mindset** (`Does it work?` vs `How can it break?`) আর independent perspective-এর value বোঝেন।

3. **Question:** Walk me through a typical day in the life of a Junior QA Engineer. *(Junior QA)*
   - **Model Answer:** A Junior QA follows a structured five-step loop: first, understand requirements and ask clarifying questions; second, prepare positive, negative, and empty-field test cases; third, run those test cases and compare expected vs actual behavior; fourth, report bugs clearly with steps, expected/actual results, and severity; and fifth, verify fixes through both retesting and regression checks—reopening if it still fails.
   - **What the interviewer is really checking:** আপনি কি বাস্তব কাজের flow জানেন (requirement → test case → run → report → retest & regression), নাকি শুধু "bug খুঁজব" বলে থেমে যান।

4. **Question:** Suppose I show you a simple Sign Up page. Without looking at the code, name 5 things that could go wrong. *(Junior QA)*
   - **Model Answer:** First, submitting with an empty email might still work due to missing required-field validation. Second, the password might show as plain text instead of being masked. Third, links like "Forgot Password?" could lead to a broken 404 page. Fourth, the form might display cryptic technical errors like "Error 0x0045" instead of a clear user message. Fifth, double-clicking the Sign Up button could submit twice and create duplicate accounts.
   - **What the interviewer is really checking:** আপনার **QA Mindset** live-এ কাজ করে কি না—code না দেখেই functional, security, navigation, usability, এবং duplicate-submit risk ধরতে পারেন কি না।

5. **Question:** How do you describe a T-shaped QA Engineer, and why does it matter for a QA Lead role? *(Mid/Senior QA)*
   - **Model Answer:** A T-shaped QA has deep expertise in one core area—such as Manual or Automation testing—paired with broad working knowledge across API, Performance, Security, and Database fundamentals, plus leadership skills. A QA Lead does not need to write every script or be an expert in every tool, but this T-shaped profile lets them decide which types of testing a release needs and where the team should invest its time.
   - **What the interviewer is really checking:** আপনি কি শুধু নিজের task-এ আটকে থাকেন, নাকি leadership ও risk-based test decision-এর বড় ছবিটা বোঝেন।

---

## 5. BOUNDARY
- **Previous Video:** Course Start (none) — এটাই পুরো SQA & Agile Testing কোর্সের একদম প্রথম video; তাই কোনো আগের topic assume করা হয়নি।
- **Next Video (`M01 V02 — SDLC Models: Waterfall, V-Model & Iterative`):** একটা Software পুরো lifecycle-এ কীভাবে তৈরি হয় এবং Waterfall, V-Model ও Iterative-এর প্রতিটা model-এ QA ঠিক কোন ধাপে কাজ করে, তা M01 V02-তে detail-এ শেখানো হবে।

---

## 6. SELF-CHECK
1. ১৯৯৯ সালের NASA Mars Climate Orbiter-এ কোন দুই unit-এর mismatch হয়েছিল, gap কত গুণ ছিল, আর মোট কত ডলার নষ্ট হয়েছিল?
2. QA, QC, আর Testing—এই তিনটার প্রতিটিকে ১টা করে English verb দিয়ে কী বলা হয়, আর Testing কার অংশ?
3. QA Mindset-এর ৩টা pillar কী কী, এবং প্রতিটার ১টা করে concrete example বলুন।
4. Manual QA থেকে বের হওয়া ৪টা specialization কী কী, আর কোনটার coding level `1/5`, `3/5`, ও `5/5`?
5. Junior QA-র ৫-step daily work-এর ৫ নম্বর step (**Verify fixes**)-এ কোন ২টা check করতে হয়?

### SELF-CHECK ANSWERS
1. **Pound-force seconds** বনাম **Newton-seconds**; gap ছিল প্রায় **৪.৪৫ গুণ**; মোট **৩২৭ মিলিয়ন ডলার** নষ্ট হয়েছিল।
2. **QA = Prevent**, **QC = Inspect**, **Testing = Find**; আর **Testing হলো QC-রই একটা অংশ**।
3. (১) **Critical Thinking** — `"Payment fail হলে কি টাকা কাটবে?"`; (২) **Curiosity** — `"Email field-এ শুধু space দিলে কী হবে?"` / `"Pay button দুইবার click করলে কী হবে?"`; (৩) **Attention to Detail** — button `2px` সরে আছে, price-এ `৳` sign নেই, heading-এ typo।
4. **Manual QA** (`1/5`, base) → **Automation QA** (`3/5`), **Performance Tester** (`3/5`), **Security Tester** (`3/5`), **SDET** (`5/5`, Software Development Engineer in Test)।
5. **Retest** (যেমন `Bug #12` fix হলো কি না) এবং **Regression** (পুরোনো কোনো feature ভেঙে গেল কি না)—ঠিক না হলে আবার Step 4-এ ফিরে গিয়ে report।

---

## 7. VERIFY LIST

| Fact / Claim | What to Search | Status / Notes |
|---|---|---|
| NASA Mars Climate Orbiter (1999): Pound-force seconds vs Newton-seconds mismatch (~4.45x conversion factor) | `NASA Mars Climate Orbiter 1999 pound-force seconds newton-seconds 4.45` | **Match locked script (`script.ts` Slide 2).** Verify exact NASA Mishap Investigation Board phrasing if citing external doc (1 lbf ≈ 4.44822 N). |
| NASA Mars Climate Orbiter total mission cost: `$327.6M` (rounded as `$327M` / ৩২৭ মিলিয়ন ডলার in script) | `Mars Climate Orbiter total cost 327.6 million NASA` | **Match locked script (`script.ts` Slide 2: ৩২৭ মিলিয়ন ডলার).** Note: spacecraft alone was ~$125M, total mission cost including launch & operations was ~$327.6M. |
| QA vs QC vs Testing hierarchy (`Testing` is a subset of `QC`; QA = process/prevent, QC = product/inspect) | `ISTQB glossary quality assurance vs quality control vs testing` | **Standard ISTQB / ISO 9000 alignment.** |
| Coding level scale (`1/5`, `3/5`, `5/5`) for Manual QA / Automation / Performance / Security / SDET | N/A — Course-internal heuristic scale | **Teaching visual heuristic only** (not an official industry standard; clearly framed as relative comfort level, with zero salary claims). |
