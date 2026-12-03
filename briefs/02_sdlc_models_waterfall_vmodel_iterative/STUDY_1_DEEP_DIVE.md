# STUDY 1 — DEEP DIVE: M01 V02 — SDLC Models: Waterfall, V-Model & Iterative

## COVERAGE TABLE

| Curriculum Bullet | Covered in Idea(s) |
|---|---|
| 1. Software Development Life Cycle (SDLC) overview and phases | Idea 1, Idea 2 |
| 2. Waterfall model: pros, cons and QA involvement | Idea 3 |
| 3. V-Model (Verification and Validation) | Idea 4 |
| 4. Iterative and incremental models vs traditional models | Idea 5, Idea 6 |
| 5. Walkthrough: Fill in a comparison table of the three models | Walkthrough Demo |

---

## 1. TOPIC TYPE
**Concept + Process** — এখানে কোনো tool-এর button টিপে কাজ করা না, বরং Software বানানোর পুরো journey-টা কীভাবে চলে আর আলাদা আলাদা model-এ QA ঠিক কোন সময়ে ঢুকে কী কাজ করে, সেটা clear mental model দিয়ে বোঝাটাই main।

## 2. CORE IDEA
**সব SDLC model-এই Software বানানোর ৭টা phase একই থাকে—শুধু phase-গুলোর ভেতর দিয়ে চলার উপায় আর QA কখন কাজে ঢোকে, সেটাই model অনুযায়ী বদলায়।**

## 3. WHY A JUNIOR QA CARES
আপনি যে company বা team-এই job করুন না কেন, তারা কোনো না কোনো SDLC model follow করে। আপনি যদি না জানেন আপনার team Waterfall, V-Model, নাকি Iterative model-এ কাজ করছে, তাহলে বুঝতেই পারবেন না কখন Test Plan লিখবেন, কখন Requirement review করবেন, আর কখন Regression testing চালাবেন। Model না বুঝলে অনেক Junior QA ভুল সময়ে বসে থাকে, আবার release-এর আগে তাড়াহুড়ো করে বড় bug মিস করে ফেলে।

## 4. ROADMAP
1. **Idea 1:** SDLC Overview & The 7 Phases *(Bullet 1)*
2. **Idea 2:** Developer vs QA Across All 7 Phases & Shift-Left *(Bullet 1)*
3. **Idea 3:** Waterfall Model — Flow, Pros, Cons & Late QA Involvement *(Bullet 2)*
4. **Idea 4:** V-Model — Verification vs Validation & Paired Test Levels *(Bullet 3)*
5. **Idea 5:** Iterative & Incremental Model — Small Loops, Growing Product & Regression *(Bullet 4)*
6. **Idea 6:** Traditional Models vs Iterative & Incremental — Picking the Right Fit *(Bullet 4)*

> **Running Example (পুরো lesson-এর জন্য):** আমাদের course-এর **Demo E-Commerce Web App**, যেখানে ৩টা core module আছে—**Login**, **Product list**, এবং **Checkout**। কেন এই app-টা বেছে নিলাম? কারণ একটাই E-Commerce app দিয়ে আমরা একসাথে দেখাতে পারি কীভাবে পুরোটা এক লাইনে (Waterfall), প্রতিটা design-এর সাথে paired test-এ (V-Model), আর ৩টা ছোট loop-এ (`33% → 66% → 100%`, Iterative) বানানো ও test করা হয়।

---

## Idea 1: SDLC Overview & The 7 Phases

**a. What it is**
সহজ কথায়, একটা Software idea থেকে শুরু করে user-এর হাতে পৌঁছানো এবং তার পরের fix-update পর্যন্ত পুরো যাত্রাটাই হলো **SDLC (Software Development Life Cycle)**। এই যাত্রায় মোট **৭টা phase** থাকে: Planning, Requirements, Design, Development, Testing, Deployment, আর Maintenance। আর মনে রাখবেন, SDLC কোনো সোজা লাইন না—এটা একটা **cycle**; একবার Maintenance পর্যন্ত শেষ হলে নতুন feature বা update নিয়ে আবার Planning থেকে শুরু হয়।
- **Formal definition:** The **Software Development Life Cycle (SDLC)** is a structured, cyclical framework of phases—Planning, Requirements, Design, Development, Testing, Deployment, and Maintenance—that guides a team to plan, build, test, deploy, and maintain reliable software systematically.

**b. Why it exists**
কোনো plan বা phase ছাড়া সরাসরি code লেখা শুরু করলে কী হবে ভাবুন তো? Developer নিজের মনমতো একটা feature বানাবে, client বলবে "আমি তো এটা চাইনি!", QA জানবে না কী check করবে, আর release-এর দিন server crash করবে। SDLC team-কে একটা clear roadmap দেয়, যাতে সবাই জানে এখন কোন ধাপ চলছে, এর পরে কী হবে, আর কে কী দায়িত্ব নেবে।

**c. How it works**
SDLC-এর ৭টা phase একে একে এভাবে কাজ করে:
1. **Planning:** কী বানাব, কত সময় লাগবে, আর কী কী risk আছে তা ঠিক করা।
2. **Requirements:** Client আসলে কী চায়, সেটা পরিষ্কার করে লিখে ফেলা।
3. **Design:** System architecture, database, আর UI-এর blueprint বানানো।
4. **Development:** Design দেখে Developer-দের আসল code লেখা।
5. **Testing:** বানানো Software-এর quality check করা—এটাই QA-র মূল কাজ।
6. **Deployment:** Tested Software-টা live user-এর কাছে release করা।
7. **Maintenance:** User feedback আর live issue দেখে bug fix ও improve করা।

**d. Worked example**
আমাদের **Demo E-Commerce Web App** ধরুন। **Planning**-এ team ঠিক করল আগে Login, Product list, আর Checkout বানাবে। **Requirements**-এ লেখা হলো user email-password দিয়ে login করবে, product দেখতে পারবে, আর order place করতে পারবে। **Design**-এ UI wireframe আর API structure আঁকা হলো। **Development**-এ developer code লিখল। **Testing**-এ QA পুরো flow test করে bug report করল। **Deployment**-এ app-টা live URL-এ release হলো। আর **Maintenance**-এ user-দের feedback দেখে ছোট bug fix করে নতুন update-এর জন্য cycle আবার ঘুরে Planning-এ এল।

**e. In real teams**
Product Manager বা Project Manager ও Tech Lead মিলে Planning ও Requirements সামলায় (document থাকে Jira, Confluence বা SRS-এ)। UI/UX Designer ও Architect করে Design (Figma, Architecture doc)। Developers code লেখে Git repo-তে। QA Engineer testing চালায়। DevOps বা Release team করে Deployment, আর Support + Dev + QA মিলে Maintenance চালায়।

**f. Edge cases & gotchas**
- **SDLC = শুধু coding ভাবা:** অনেক beginner ভাবে Development phase-টাই পুরো SDLC। আসলে code লেখার আগে ৩টা আর পরে ৩টা phase আছে—যেকোনো একটা বাদ দিলে পুরো product-এর quality পড়ে যায়।
- **Deployment মানেই কাজ শেষ ভাবা:** অনেক team release দিয়েই ভুলে যায়, কিন্তু real user ব্যবহার শুরু করলে আসল feedback আর production issue আসে Maintenance phase-এ।
- **Model আর SDLC গুলিয়ে ফেলা:** SDLC হলো ৭টা phase-এর framework, আর Waterfall/V-Model/Iterative হলো ওই ৭টা phase চালানোর আলাদা আলাদা উপায়।

**g. Dev bridge**
একজন developer হিসেবে আপনি যেমন একটা feature branch-এ সরাসরি production-এ code push না করে `plan → branch → code → PR review → test → merge → monitor` pipeline follow করেন, SDLC হলো পুরো product-এর জন্য ঠিক সেই structured lifecycle।

**h. Connects to**
আমরা তো ৭টা phase চিনলাম। কিন্তু একটা বড় প্রশ্ন থেকেই যায়—এই ৭টা phase-এর মধ্যে QA কি শুধু ৫ নম্বর Testing phase-এ বসে কাজ করে? পরের idea-তে দেখব প্রতিটা phase-এ Developer আর QA আসলে কী করে।

**i. Quick check**
SDLC-কে সোজা লাইন না বলে "cycle" বলা হয় কেন?
*Answer:* কারণ Maintenance phase-এ user feedback দেখে fix বা নতুন feature যোগ করার সময় পুরো process-টা আবার Planning থেকে নতুন করে শুরু হয়—একবার release হলেই কাজ শেষ হয়ে যায় না।

---

## Idea 2: Developer vs QA Across All 7 Phases & Shift-Left

**a. What it is**
অনেকে ভুল করে ভাবে যে QA শুধু Testing phase-এ এসে app click করে bug খোঁজে। একদম না! Developer পুরো lifecycle-এ code বানায়, আর QA **শুরু থেকে শেষ পর্যন্ত** প্রতিটা phase-এ quality-র দিকে খেয়াল রাখে। Planning আর Requirements phase-এর মতো একদম শুরুর দিক থেকেই QA-কে যুক্ত করাকে বলে **Shift-Left**।
- **Formal definition:** **Shift-Left Testing** is the practice of involving QA early in the SDLC—starting from Planning, Requirements, and Design—to identify ambiguities, risks, and defects before code is written, when fixing them is cheapest and easiest.

**b. Why it exists**
ধরুন, Requirements phase-এ একটা rule লেখা বাদ পড়ল বা clear ছিল না। তখন QA প্রশ্ন করে ১ মিনিটে ঠিক করে নিতে পারত। কিন্তু সেটা যদি কেউ না ধরে, Developer ওই ভুল বুঝেই পুরো code লিখে ফেলবে। তারপর Testing phase-এ গিয়ে bug ধরা পড়লে design, code, আর test—সব আবার বদলাতে হবে। যত আগে problem ধরা পড়ে, ঠিক করা তত সহজ আর কম খরচের হয়—এই কারণেই Shift-Left দরকার।

**c. How it works**
প্রতিটা SDLC phase-এ Developer আর QA-র কাজ একসাথে এভাবে চলে:
1. **Planning:** Dev scope ও timeline ঠিক করে; QA শুরুতেই risk খোঁজে (**Shift-Left**)।
2. **Requirements:** Client requirement লেখা হয়; QA ফাঁক খোঁজে আর **Acceptance Criteria** clear করে।
3. **Design:** Dev architecture ও UI বানায়; QA **Test Scenario** আর **Test Strategy** তৈরি করে।
4. **Development:** Dev আসল code লেখে; QA **Test Case** আর **Test Data** লিখে রেডি রাখে।
5. **Testing:** QA সব Test Case চালায়, bug report করে, আর Dev fix করলে আবার **verify** করে।
6. **Deployment:** Dev/DevOps live release দেয়; QA **Smoke Testing** আর **Sanity Testing** চালায়।
7. **Maintenance:** Dev live bug fix বা update করে; QA **Regression Testing** চালায় যাতে পুরোনো feature ভেঙে না যায়।

**d. Worked example**
আমাদের **Demo E-Commerce Web App**-এর Checkout feature ধরুন। **Planning**-এ QA বলল, "Payment fail হলে order status কী হবে—এখানে risk আছে।" **Requirements**-এ QA clear করল যে empty cart-এ Checkout button disabled থাকবে (Acceptance Criteria)। **Design**-এ UI দেখে QA Checkout-এর Test Scenario বানাল। **Development** চলাকালেই QA valid/invalid card আর empty cart-এর Test Case ও Test Data লিখে রাখল। **Testing**-এ build পেতেই সব চালিয়ে bug ধরল। **Deployment**-এর পর live site-এ Login আর Checkout-এর basic flow কাজ করছে কি না দেখতে Smoke test চালাল। **Maintenance**-এ promo code fix হলে পুরো Checkout-এ Regression testing চালাল।

**e. In real teams**
Modern software team-এ QA Engineer-রা Sprint Planning, Requirement Grooming, এবং Design Review meeting-এ শুরু থেকেই থাকে। Jira ticket-এ Acceptance Criteria clear না থাকলে QA comment করে PM/BA-কে জিজ্ঞেস করে। Release-এর সময় production বা staging-এ Smoke/Sanity checklist চালিয়ে green signal দেয়।

**f. Edge cases & gotchas**
- **"Build আসুক, তারপর দেখব" মানসিকতা:** কোনো Junior QA যদি Development চলাকালীন বসে থাকে আর Testing phase-এ গিয়ে Test Case লেখা শুরু করে, তাহলে time শেষ হয়ে যাবে আর testing অর্ধেক বাকি থেকে যাবে।
- **Deployment-এর পর Smoke test বাদ দেওয়া:** Staging-এ সব pass করলেও live server-এ config বা URL ভুল থাকতে পারে। তাই release-এর পরপরই quick Smoke check করা খুব জরুরি।
- **Maintenance-এ শুধু নতুন fix check করা:** শুধু fix-টা check করে ছেড়ে দিলে পাশের কোনো পুরোনো feature (যেমন Login) ভেঙে গেছে কি না তা ধরা পড়বে না—তাই Regression লাগবেই।

**g. Dev bridge**
Developer-রা যেমন production-এ crash হওয়ার আগে IDE-র linter, TypeScript type-check, আর pre-commit hook দিয়ে শুরুতেই ভুল ধরে ফেলে, QA-র **Shift-Left** ঠিক সেটাই—code লেখার আগেই requirement আর design পর্যায়ে ভুল ধরা।

**h. Connects to**
আমরা দেখলাম আদর্শভাবে QA-র পুরো ৭টা phase-এই ভূমিকা আছে। কিন্তু বাস্তবে সব SDLC model QA-কে শুরুতে ঢুকতে দেয় না! চলুন এক নম্বর model **Waterfall**-এ গিয়ে দেখি সেখানে QA আসলে কখন ঢোকে।

**i. Quick check**
Shift-Left কেন বলা হয়, আর এর সবচেয়ে বড় লাভ কী?
*Answer:* SDLC timeline-এ Testing-কে ডান দিক (শেষে) থেকে বাঁ দিকে (Planning ও Requirements-এ) নিয়ে আসাকে Shift-Left বলে। এর সবচেয়ে বড় লাভ হলো—যত আগে problem ধরা পড়ে, সেটা fix করা তত সহজ এবং কম খরচের হয়।

---

## Idea 3: Waterfall Model — Flow, Pros, Cons & Late QA Involvement

**a. What it is**
**Waterfall** হলো সবচেয়ে traditional SDLC model, যেখানে সব phase এক সোজা লাইনে ওপর থেকে নিচে ঝরনার মতো নামে: `Requirements → Design → Build → Test → Deploy → Maintain`। এখানে strict নিয়ম হলো—**এক ধাপ পুরোপুরি শেষ না হলে পরের ধাপ শুরু হয় না**, আর পেছনে ফিরে যাওয়াও খুব কঠিন।
- **Formal definition:** The **Waterfall Model** is a linear, sequential SDLC model in which each phase must be fully completed and signed off before the next phase begins, with minimal overlap and testing occurring only after development is finished.

**b. Why it exists**
একসময় software project-গুলোকে construction বা factory কাজের মতো ভাবা হতো—আগে পুরো blueprint final করা হবে, তারপর এক ধাপ শেষ করে পরের ধাপে যাওয়া হবে। যেসব project-এ requirements শুরু থেকেই একদম clear ও fixed থাকে এবং প্রতিটা ধাপে formal sign-off আর পরিষ্কার document লাগে, সেখানে কাজ organize ও manage করার জন্য Waterfall তৈরি হয়েছিল।

**c. How it works**
```text
[Requirements] ─► [Design] ─► [Build] ─► [Test] ─► [Deploy] ─► [Maintain]
                                            ▲
                                    QA joins mostly here
```
1. প্রথমে সব **Requirements** একসাথে লিখে sign-off করা হয়।
2. তারপর পুরো app-এর **Design** একবারে শেষ করা হয়।
3. এরপর Developer-রা পুরো product-এর code (**Build**) লেখে।
4. পুরো coding শেষ হওয়ার পর **Test** phase শুরু হয়—এখানেই QA প্রায় প্রথমবারের মতো active হয়।
5. সব pass হলে **Deploy**, তারপর **Maintain**।
- **Pros:** Model-টা সহজ, তাই manage করাও সহজ; প্রতিটা phase শেষে পরিষ্কার document থাকে; Requirements আগে থেকে ঠিক থাকলে ভালো কাজ করে।
- **Cons:** Testing শুরু হয় **অনেক দেরিতে**, আর দেরিতে পাওয়া bug ঠিক করতে খরচ বেশি (কারণ ততদিনে তার ওপর অনেক কাজ হয়ে গেছে); মাঝপথে Requirements বদলানো কঠিন; চালু Software হাতে পাওয়া যায় একদম শেষে।

**d. Worked example**
ধরুন, আমাদের **Demo E-Commerce Web App** (Login, Product list, Checkout) Waterfall-এ বানানো হচ্ছে। প্রথম মাসে পুরো ৩টা module-এর Requirements লেখা হলো, ২য় মাসে Design, ৩য় ও ৪র্থ মাসে পুরো code (Build) লেখা হলো। ৫ম মাসে গিয়ে QA প্রথম চালু app হাতে পেল। Test করতে গিয়ে QA দেখল—Login-এর session design-এ একটা বড় ভুল আছে, যার ওপর Product list আর Checkout-এর অনেক code লেখা হয়ে গেছে! এখন সেই পুরোনো ভুল ঠিক করতে গেলে Design আর Build-এর বড় অংশ আবার বদলাতে হবে, সময় ও খরচ দুটোই অনেক বেড়ে যাবে।

**e. In real teams**
Traditional Waterfall-এ QA প্রায় সবসময় **Test phase**-এ এসে যোগ দেয়; Document review হয় শুধু team চাইলে। Government portal, fixed-contract tender project, বা strict compliance-ভিত্তিক ছোট fixed-scope project-এ এখনো Waterfall বা Waterfall-এর মতো sequential flow দেখা যায়।

**f. Edge cases & gotchas**
- **Testing phase-এ সময় কমে যাওয়া:** আগের Design বা Build phase-এ দেরি হলে release date কিন্তু বদলায় না—ফলে পুরো চাপটা এসে পড়ে শেষের Test phase-এ, QA-কে কম সময়ে পুরো app test করতে হয়।
- **মাঝপথে client নতুন feature চাইলে:** Waterfall-এ মাঝপথে ছোট একটা requirement change এলেও পুরোনো document, design, আর code সব ঘাঁটতে হয়।
- **Client একদম শেষে গিয়ে product দেখে:** Build শেষ না হওয়া পর্যন্ত চালু Software দেখা যায় না, তাই client যদি শেষে এসে বলে "Checkout-টা এমন চাইনি", তখন অনেক দেরি হয়ে যায়।

**g. Dev bridge**
Waterfall অনেকটা বড় একটা feature-এর জন্য ২ মাস ধরে কোনো PR review বা unit test ছাড়াই একটানা ৫,০০০ লাইন code লিখে একদম শেষ দিন merge করার মতো—ভুলটা প্রথম দিনেই হয়েছিল, কিন্তু ধরা পড়ল ২ মাস পরে, যখন সব code তার ওপর দাঁড়িয়ে গেছে।

**h. Connects to**
Waterfall-এর সবচেয়ে বড় problem দেখলাম—QA আসে অনেক দেরিতে, Build শেষ হওয়ার পর। এই problem-টা কিছুটা সামাল দিতে গিয়েই এল দুই নম্বর model: **V-Model**, যেখানে প্রতিটা build ধাপের সাথে একটা করে test ধাপ জোড়া থাকে।

**i. Quick check**
Waterfall model-এ দেরিতে bug ধরা পড়লে সেটা fix করতে খরচ বেশি হয় কেন?
*Answer:* কারণ Testing শুরু হয় পুরো Build শেষ হওয়ার পর; ততদিনে ওই ভুল requirement বা design-এর ওপর অনেক code আর feature তৈরি হয়ে গেছে, তাই এক জায়গা বদলালে অনেক কিছু আবার ঠিক করতে হয়।

---

## Idea 4: V-Model — Verification vs Validation & Paired Test Levels

**a. What it is**
**V-Model** হলো Waterfall-এর একটা disciplined রূপ, যার আকার ইংরেজি **V** অক্ষরের মতো। এর **বাঁ দিকে বানানোর (design) ধাপ**, **ডান দিকে test (check) করার ধাপ**, আর একদম নিচে মাঝখানে থাকে **Coding**। বাঁ দিকের প্রতিটা ধাপ ডান দিকের একটা test ধাপের সাথে সরাসরি জোড়া থাকে। এখানে দুটো core term আছে—**Verification** ("ঠিকভাবে বানাচ্ছি তো?") আর **Validation** ("ঠিক জিনিসটাই বানালাম তো?")।
- **Formal definition:** The **V-Model (Verification and Validation Model)** is a sequential SDLC model in which every development phase on the left side (Verification) is directly paired with a corresponding testing level on the right side (Validation), enabling test planning and test design in parallel with development phases before coding ends.

**b. Why it exists**
Waterfall-এ QA বসে থাকত coding শেষ হওয়া পর্যন্ত—তারপর তাড়াহুড়ো করে test plan আর test case বানাত। V-Model এই gap-টা বন্ধ করে: এখানে coding শেষ হওয়ার অপেক্ষা না করে, প্রতিটা design ধাপ চলার সময়ই QA ওই ধাপের paired test level-এর plan করে ফেলে। ফলে testing-এর সময় এলে সব plan আগেই ready থাকে।

**c. How it works**
V-Model-এর বাঁ দিক (**Verification — Static check, document/design review**) আর ডান দিক (**Validation — Dynamic check, code run করে test**) এভাবে জোড়া থাকে:

```text
Verification (ঠিকভাবে বানাচ্ছি তো?)          Validation (ঠিক জিনিস বানালাম তো?)
[Requirements]        ◄ ─ ─ ─ ─ ─ ─ ─ ─ ─ ► [Acceptance Testing (UAT)]
  [System Design]     ◄ ─ ─ ─ ─ ─ ─ ─ ─ ► [System Testing]
    [Arch. Design]    ◄ ─ ─ ─ ─ ─ ─ ─ ► [Integration Testing]
      [Module Design] ◄ ─ ─ ─ ─ ─ ─ ► [Unit Testing]
                      └──► [Coding] ──┘
```
- **৪টা exact জোড়া মনে রাখবেন:**
  1. **Requirements ↔ Acceptance Testing (UAT)**
  2. **System Design ↔ System Testing**
  3. **Architecture Design ↔ Integration Testing**
  4. **Module Design ↔ Unit Testing**
- **QA involvement:** প্রতিটা design ধাপ চলার সময়ই QA ওই ধাপের test level-এর plan করে ফেলে, coding শেষ হওয়ার পরে না। এতে শেষ মুহূর্তে তাড়াহুড়া করতে হয় না।

**d. Worked example**
আমাদের **Demo E-Commerce Web App** V-Model-এ বানালে কী হবে দেখুন:
1. **Requirements** লেখার সময়ই QA **Acceptance Testing (UAT)**-এর plan রেডি করে—যেমন user কি login করে order complete করতে পারছে?
2. **System Design**-এর সময় QA পুরো app-এর end-to-end **System Testing** plan করে (Login → Product list → Checkout)।
3. **Architecture Design**-এ API ও service কীভাবে কথা বলবে দেখে QA **Integration Testing** plan করে (যেমন Login token কি Checkout API-তে ঠিকমতো যাচ্ছে?)।
4. **Module Design**-এ Developer প্রতিটা function-এর **Unit Testing** plan করে (যেমন cart total calculation)।
5. তারপর **Coding** হয়, আর ডান দিকে নিচ থেকে ওপরে Unit → Integration → System → UAT চালিয়ে Validation করা হয়।

**e. In real teams**
**High-risk system**—যেমন medical device software, banking core system, aviation বা automotive software—যেখানে Requirements পরিষ্কার ও strict, আর প্রতিটা requirement-এর সাথে test-এর clear traceability লাগে, সেখানে V-Model খুব কাজে লাগে। QA Engineer-রা Requirements ও System Design phase থেকেই Test Plan ও Test Cases লিখে রাখে।

**f. Edge cases & gotchas**
- **Verification আর Validation উল্টে ফেলা:** অনেকেই দুটো গুলিয়ে ফেলে। সহজ trick: **Verification** = বাঁ দিকে, code চালানোর আগে ("ঠিকভাবে বানাচ্ছি তো?" — process ও document check); **Validation** = ডান দিকে, চালু software-এ ("ঠিক জিনিসটাই বানালাম তো?" — user-এর আসল চাহিদা মেলে কি না)।
- **V-Model কিন্তু এখনো rigid:** Waterfall-এর চেয়ে test planning অনেক ভালো হলেও, V-Model-ও sequential। মাঝপথে Requirements বদলাতে গেলে এখানেও খরচ বেশি পড়ে, আর চালু software হাতে আসে Coding ও Testing-এর পরেই।
- **QA সব ৪টা level একা করে না:** Unit Testing মূলত Developer করে; Integration Testing Dev + QA মিলে করে; System Testing করে QA; আর UAT করে Client/Business user + QA।

**g. Dev bridge**
V-Model-এ Design-এর সাথে Test Plan জোড়া দেওয়াটা অনেকটা Developer-দের **interface/contract আগে define করে তারপর test stub লিখে রাখা**-র মতো—implementation (Coding) আসার আগেই আপনি জানেন প্রতিটা layer কীভাবে verify করবেন।

**h. Connects to**
V-Model QA-কে Design phase থেকেই কাজে নিয়ে এল, কিন্তু একটা বড় ঝামেলা রয়েই গেল—Requirements যদি মাঝপথে বারবার বদলায়, তখন কী হবে? আর client যদি শুরুতেই চালু software দেখতে চায়? এর answer নিয়েই আসছে তিন নম্বর model: **Iterative & Incremental**।

**i. Quick check**
V-Model-এ `Architecture Design` আর `Requirements` কোন কোন test level-এর সাথে জোড়া থাকে?
*Answer:* `Architecture Design ↔ Integration Testing`, এবং `Requirements ↔ Acceptance Testing (UAT)`।

---

## Idea 5: Iterative & Incremental Model — Small Loops, Growing Product & Regression

**a. What it is**
**Iterative & Incremental** model-এ পুরো product একবারে বানানো হয় না। বরং পুরো কাজটাকে ছোট ছোট **loop (Iteration)**-এ ভাগ করা হয়। প্রতিটা loop-এ product-এর একটা ছোট চালু অংশ যোগ হয় (**Incremental**), আর user feedback নিয়ে আগের অংশ আরও ভালো করা হয় (**Iterative**)।
- **Formal definition:** The **Iterative and Incremental Model** builds software in repeated, short cycles (**iterations**), where each cycle runs through Plan, Build, Test, and Review to deliver a working **increment** of the product, collect early feedback, and refine previous work.

**b. Why it exists**
বাস্তব জীবনের বেশিরভাগ product-এ শুরুতেই client ১০০% জানে না সে ঠিক কী চায়—চালু software চোখে দেখলে তবেই নতুন idea বা বদল মাথায় আসে। Waterfall বা V-Model-এ পুরো product একদম শেষে হাতে পাওয়ায় তখন বদল করা খুব খরচসাপেক্ষ হয়ে যায়। Iterative & Incremental-এ প্রতিটা ছোট loop-এই working product হাতে পাওয়া যায়, তাই **early feedback** মেলে আর কিছু বদলাতে হলে খরচ কম থাকে।

**c. How it works**
প্রতিটা loop (Iteration)-এ ৪টা ধাপ ঘুরে ঘুরে চলে:
```text
[Plan] ─► [Build] ─► [Test (+ Regression)] ─► [Review] ─┐
  ▲                                                      │
  └────────────────── Next Iteration ◄───────────────────┘
```
1. **Plan:** এই loop-এ কোন feature যোগ হবে তা ঠিক করা।
2. **Build:** শুধু ওই feature-টার design ও code লেখা।
3. **Test:** QA নতুন feature test করে এবং পুরোনো feature-গুলো আবার check করে (**Regression**)।
4. **Review:** Working product-টা client বা team-কে দেখিয়ে feedback নেওয়া, আর সেই feedback নিয়ে পরের loop-এ যাওয়া।

**d. Worked example**
আমাদের **Demo E-Commerce Web App** ৩টা ছোট loop-এ এভাবে বড় হয়:
- **Iteration 1 → Login যোগ হলো (Working product: 33%)।** `Plan → Build → Test → Review` হলো। QA শুধু Login flow test করল। Client চালু Login দেখে feedback দিল।
- **Iteration 2 → Product list যোগ হলো (Working product: 66%)।** QA নতুন Product list test করল, আর **সাথে Login আবার check করল (Regression)**—দেখার জন্য যে নতুন code-এ Login ভেঙে গেল কি না।
- **Iteration 3 → Checkout যোগ হলো (Working product: 100%)।** QA নতুন Checkout test করল, আর **আগের Login ও Product list-ও আবার check করল (Regression)**। পুরো app ready!

**e. In real teams**
Modern web, mobile, এবং startup product team-গুলো এই Iterative & Incremental চিন্তার ওপর ভিত্তি করেই কাজ করে (পরের video-তে আমরা যে Agile ও Scrum দেখব, সেগুলোও এর ওপরই দাঁড়িয়ে)। এখানে **QA প্রতিটা iteration-এর ভেতরেই** test করে, review-তে feedback শোনে, এবং প্রতিবার Regression suite চালিয়ে পুরোনো feature সুরক্ষিত রাখে।

**f. Edge cases & gotchas**
- **Regression testing বাদ দেওয়া:** অনেক Junior QA Iteration 2-এ শুধু নতুন `Product list` test করে ছেড়ে দেয়। অথচ নতুন code-এর কারণে আগের `Login` ভেঙে যেতে পারে! তাই প্রতিটা loop-এ নতুন feature + পুরোনো feature (Regression) দুটোই check করতে হবে।
- **Management-এর চাপ:** ছোট ছোট অনেকগুলো loop চালানোর ফলে team-কে খুব **কাছ থেকে manage** করতে হয়—নাহলে scope বাড়তেই থাকে (scope creep) আর পুরোনো architecture এলোমেলো হয়ে যায়।
- **Iterative আর Incremental-কে এক মনে করা:** Incremental মানে ধাপে ধাপে নতুন অংশ যোগ করা (`Login → Product list → Checkout`), আর Iterative মানে feedback পেয়ে আগের জিনিস ঘষেমেজে আরও ভালো করা—বাস্তবে দুটো একসাথেই চলে।

**g. Dev bridge**
Git-এ আপনি যেমন একটা বিশাল branch না বানিয়ে ছোট ছোট working PR (`PR #1: Login`, `PR #2: Product list`, `PR #3: Checkout`) merge করেন আর প্রতিবার আগের test suite (CI) run করেন যেন পুরোনো code না ভাঙে—Iterative & Incremental আর Regression ঠিক সেটাই।

**h. Connects to**
আমরা ৩টা model-ই আলাদা করে শিখলাম—Waterfall, V-Model, আর Iterative & Incremental। এখন পরের idea-তে দেখব Traditional model (Waterfall ও V-Model) বনাম Iterative model-এর আসল তফাৎ কী, আর কোন project-এ কোনটা বেছে নেওয়া উচিত।

**i. Quick check**
Iterative & Incremental model-এ Iteration 2-এ Product list যোগ হলে QA-কে আবার Login check করতে হয় কেন?
*Answer:* কারণ নতুন feature (Product list) যোগ করতে গিয়ে পুরোনো feature (Login)-এ কোনো কিছু ভেঙে যেতে পারে। এটা ধরার জন্যই প্রতি iteration-এ **Regression testing** করতে হয়।

---

## Idea 6: Traditional Models vs Iterative & Incremental — Picking the Right Fit

**a. What it is**
Waterfall আর V-Model-কে একসাথে **Traditional (Sequential) Models** বলা হয়, কারণ দুটোতেই পুরো product একবারে শেষ হয় এবং মাঝপথে বদলানো কঠিন। অন্যদিকে **Iterative & Incremental** হলো loop-ভিত্তিক modern approach, যেখানে ছোট ছোট অংশে কাজ হয় এবং বদল সামলানো সহজ। কোনো একটা model "সবসময় সেরা" না—project-এর ধরন আর Requirements কতটা বদলায়, তার ওপর নির্ভর করে কোনটা মানাবে।
- **Formal definition:** **Traditional (sequential) models** (Waterfall, V-Model) deliver a complete product after one full pass through the phases and suit stable, well-defined requirements, whereas **Iterative & Incremental models** deliver working increments in short loops and suit evolving requirements where early feedback matters.

**b. Why it exists**
অনেক beginner ইন্টারভিউতে বলে বসে, "Waterfall খারাপ, Iterative ভালো!" এটা ভুল উত্তর। একটা fixed-spec medical বা banking system-এ strict documentation আর upfront verification ছাড়া কাজ করা risky—ওখানে V-Model দারুণ। আবার একটা নতুন startup e-commerce app-এ যেখানে user feedback দেখে প্রতি সপ্তাহে feature বদলায়, সেখানে Waterfall নিলে project ব্যর্থ হবে। তাই QA হিসেবে আপনাকে জানতে হবে **কোন model কখন fit করে**।

**c. How it works**
সঠিক model বেছে নেওয়ার ৩টা সোজা rule:
1. **Requirements পরিষ্কার ও fixed, project সহজ:** **Waterfall** চলতে পারে (কম বদল, পরিষ্কার document)।
2. **Requirements পরিষ্কার, কিন্তু system-টা high-risk:** **V-Model** সেরা (শুরু থেকেই প্রতিটা design ধাপের সাথে paired test plan ও strict check)।
3. **Requirements বারবার বদলায় ও early feedback দরকার:** **Iterative & Incremental** সেরা (ছোট loop, প্রতিবার working product ও সস্তা change)।
- আর সবচেয়ে বড় rule: **Model বদলায়, QA-র responsibility বদলায় না।** যে model-ই হোক, QA-র দায়িত্ব quality নিশ্চিত করা—শুধু model দেখে বুঝতে হয় আপনি **কখন** কাজে ঢুকবেন (Test phase, Design phase, নাকি প্রতিটা loop-এ)।

**d. Worked example**
ধরুন আপনি জুনিয়র QA হিসেবে ২টা আলাদা company-তে interview দিলেন:
- **Company A** বানাচ্ছে একটা **high-risk healthcare device firmware**, যেখানে Requirements আগেই fixed এবং প্রতিটা step-এর proof লাগে → তারা **V-Model** follow করবে, আর QA হিসেবে আপনি Design phase থেকেই Test Plan লিখবেন।
- **Company B** বানাচ্ছে আমাদের **Demo E-Commerce Web App**, যেখানে user-এর চাহিদা দেখে প্রতি ২ সপ্তাহে নতুন feature যোগ হবে → তারা **Iterative** model (বা Agile) follow করবে, আর QA হিসেবে আপনি প্রতিটা loop-এ নতুন feature test ও Regression চালাবেন।

**e. In real teams**
বাস্তবে অনেক বড় company hybrid approach-ও use করে—যেমন core compliance অংশে V-Model-এর মতো strict documentation ও traceability রাখে, আর customer-facing web app-এ Iterative loop চালায়। Onboarding-এর প্রথম সপ্তাহেই একজন smart Junior QA তার Lead-কে জিজ্ঞেস করে নেয়: "আমাদের team কোন SDLC model follow করে, আর QA ঠিক কোন phase-এ ঢোকে?"

**f. Edge cases & gotchas**
- **"Waterfall একদম dead" ভাবা:** Interview-এ কখনো বলবেন না Waterfall কোথাও use হয় না; বলবেন fixed, stable requirement-এ এটি কাজ করে, কিন্তু changing requirement-এ ঝামেলা হয়।
- **Iterative-এ document লাগবে না ভাবা:** Iterative মানে zero documentation না—কম ও দরকারি document থাকে, কিন্তু close management আর clear Regression checklist না রাখলে quality পড়ে যায়।
- **QA-র কাজ model-এর সাথে কমে যায় ভাবা:** Waterfall-এ QA দেরিতে ঢুকলেও quality-র দায়িত্ব একই থাকে—বরং দেরিতে ঢুকলে চাপ আরও বাড়ে।

**g. Dev bridge**
একটা programming language বা framework যেমন সব project-এর জন্য এক হয় না—static landing page-এর জন্য যা ভালো, real-time trading platform-এর জন্য তা না—SDLC model-ও ঠিক তেমনই project-এর risk ও change rate দেখে বেছে নেওয়া হয়।

**h. Connects to**
আমরা পুরো SDLC আর ৩টা core model বুঝে ফেললাম। এবার চলুন এক নজরে পুরো mental model-টা দেখে নিই, আর তারপর Walkthrough Demo-তে ৩টা model পাশাপাশি বসিয়ে আমাদের **SDLC Comparison Sheet** পুরোটা ভরে ফেলি।

**i. Quick check**
Requirements যদি বারবার বদলায় এবং client শুরু থেকেই চালু product দেখতে চায়, তাহলে ৩টা model-এর কোনটা সবচেয়ে ভালো হবে এবং কেন?
*Answer:* **Iterative & Incremental**, কারণ প্রতিটা ছোট loop-এ working product হাতে পাওয়া যায়, early feedback মেলে, আর মাঝপথে কিছু বদলাতে হলে খরচ কম হয়।

---

## MENTAL MODEL DIAGRAM

```text
           [ SDLC: Same 7 Phases (Cycle) ]
  Plan -> Req -> Design -> Dev -> Test -> Deploy -> Maintain
              │                 │                 │
     ┌────────┴────────┐        │        ┌────────┴────────┐
     ▼                 ▼        ▼        ▼                 ▼
 [WATERFALL]              [V-MODEL]            [ITERATIVE & INCR.]
 Straight line         Left(Verif.) ↔         Small Loops (33→66→100%)
 1 step after 1        Right(Valid.)          Plan→Build→Test→Review
 QA: Test phase        QA: Design phase       QA: Every loop + Regression
 Fixed Req             High-risk, clear Req   Changing Req, early feedback
```

---

## WALKTHROUGH DEMO

**Demo Goal:** Instructor screen-এ একটা খালি **SDLC Comparison Sheet** (৫টা row: `Flow`, `Pros`, `Cons`, `QA involvement`, `Best for`) খুলে এক এক করে **Waterfall**, **V-Model**, এবং **Iterative**—এই ৩টা column ভরে দেখাবেন।

### Step-by-Step Instructor Walkthrough

**Step 1 — Sheet-এর কাঠামো দেখানো:**
> "চলুন, আজকে আমরা যে ৩টা model শিখলাম—Waterfall, V-Model, আর Iterative—সেগুলো পাশাপাশি রেখে একটা Comparison Sheet ভরে ফেলি। বাঁ দিকে আমাদের ৫টা প্রশ্ন আছে: **Flow** কেমন, **Pros** কী, **Cons** কী, **QA involvement** কখন, আর কোন ধরনের project-এ এটা **Best for**।"

**Step 2 — Column 1 ভরা (`Waterfall`):**
- **Flow:** সোজা এক লাইনে — এক phase শেষ হলে পরের phase।
- **Pros:** সহজ, document পরিষ্কার।
- **Cons:** Testing দেরিতে, বদলানো কঠিন।
- **QA involvement:** প্রায় শুধু Test phase-এ।
- **Best for:** Requirements পরিষ্কার ও fixed।
> *"খেয়াল করবেন, Waterfall-এ সবকিছু সোজা লাইনে চলে। তাই document clean থাকে ঠিকই, কিন্তু QA আসে একদম শেষে Test phase-এ—ততদিনে ভুল ঠিক করতে খরচ বেড়ে যায়।"*

**Step 3 — Column 2 ভরা (`V-Model`):**
- **Flow:** লাইনটা V আকারে — প্রতি build ধাপের সাথে একটা test ধাপ।
- **Pros:** শুরু থেকেই test plan, check পরিষ্কার।
- **Cons:** Rigid, বদলাতে খরচ বেশি।
- **QA involvement:** Design phase থেকেই test plan।
- **Best for:** Requirements পরিষ্কার, high-risk system।
> *"এবার V-Model-টা দেখুন। Waterfall-এর সাথে বড় তফাৎ হলো QA এখানে coding শেষ হওয়ার অপেক্ষা করে না—Design phase থেকেই প্রতিটা test level-এর plan করে রাখে। তবে এটাও rigid, তাই high-risk কিন্তু clear requirement-এর project-এ এটা দারুণ।"*

**Step 4 — Column 3 ভরা (`Iterative`):**
- **Flow:** ছোট ছোট loop, প্রতিবার product একটু বড় হয়।
- **Pros:** Early feedback, বদল সামলানো সহজ।
- **Cons:** কাছ থেকে manage করতে হয়।
- **QA involvement:** প্রতিটা loop-এর ভেতরেই testing।
- **Best for:** Requirements বারবার বদলায়।
> *"সবশেষে Iterative। আমাদের E-Commerce app-এর মতো Login (33%) → Product list (66%) → Checkout (100%) করে প্রতিটা ছোট loop-এ product বাড়ে, আর QA প্রতিটা loop-এই নতুন feature-এর সাথে Regression test করে। তাই Requirements বারবার বদলালেও সামলানো সহজ।"*

### Completed SDLC Comparison Sheet

| Criteria | Waterfall | V-Model | Iterative |
|---|---|---|---|
| **Flow** | সোজা এক লাইনে — এক phase শেষ হলে পরের phase | লাইনটা V আকারে — প্রতি build ধাপের সাথে একটা test ধাপ | ছোট ছোট loop, প্রতিবার product একটু বড় হয় |
| **Pros** | সহজ, document পরিষ্কার | শুরু থেকেই test plan, check পরিষ্কার | Early feedback, বদল সামলানো সহজ |
| **Cons** | Testing দেরিতে, বদলানো কঠিন | Rigid, বদলাতে খরচ বেশি | কাছ থেকে manage করতে হয় |
| **QA involvement** | প্রায় শুধু Test phase-এ | Design phase থেকেই test plan | প্রতিটা loop-এর ভেতরেই testing |
| **Best for** | Requirements পরিষ্কার ও fixed | Requirements পরিষ্কার, high-risk system | Requirements বারবার বদলায় |

**Demo Closing Takeaway:**
> "তাহলে পুরো table-টা এক নজরে দেখলেই বুঝবেন—**model বদলায়, QA-র responsibility বদলায় না**। আপনি শুধু চিনে নেবেন আপনার team কোন column-এ আছে, তাহলেই প্রথম দিন থেকে বুঝে যাবেন QA হিসেবে আপনার কাজ কখন শুরু।"
