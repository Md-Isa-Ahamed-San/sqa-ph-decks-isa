# STUDY 2 — TEACHING PACK: M01 V03 — Agile & Scrum: QA's Role in Modern Sprints

## 1. STORY OR ANALOGY OPTIONS

### Option A (`CHOSEN`): Mim's First Sprint (Running Workplace Story + House Inspector Shift-Left Analogy)
- **Story (4–6 lines):** **Mim** একজন নতুন Junior QA, আজ তার প্রথম দিন আর প্রথম ২-সপ্তাহের sprint। তার team (PO **Nadia**, SM **Karim**, Developers **Sabbir**, **Tania**, আর **Mim**) বানাচ্ছে demo app-এর Login page (`LGN-12`)। Waterfall হলে Mim Month 5-এ প্রথমবার Login দেখে lockout bug ধরত—তখন redesign অনেক খরচের হতো। Agile-এ Mim Day 1 থেকেই Planning-এ QA task যোগ করে, Three Amigos-এ ৩টা প্রশ্ন করে bug আটকায়, Day 4-এ `BUG-45` ধরে, আর Day 5-এই fix ও retest শেষ করে Day 9-এ DoD pass করায়। সাথে **House Inspector analogy** (পুরো বাড়ি শেষ করে শেষ দিনে inspector না ডেকে প্রতিটা ঘর শেষেই wiring ও plumbing check করা) Shift-Left-টা চোখের সামনে পরিষ্কার করে দেয়।
- **Which idea it explains best:** পুরো video-র সব idea—Agile vs Waterfall (Idea 1), 3 Accountabilities (Idea 2), Artifacts & DoD (Idea 3), Story & AC (Idea 4), Sprint Events (Idea 5), Shift-Left & Three Amigos (Idea 6), এবং Mini-Waterfall Trap ও 10-day QA flow (Idea 7)।
- **Where it breaks down:** House analogy-র একটা limit আছে—software-এ design বদলানো বাড়ির ইট-দেয়াল ভাঙার চেয়ে সহজ, তাই Agile মানে "কোনো plan নেই" না।
- **Facts to verify:** None for fictional characters (Mim, Nadia, Karim, Sabbir, Tania); Scrum & Manifesto facts verified in Section 7.

### Option B: Restaurant Kitchen — Tasting Dish While Cooking
- **Story (4–6 lines):** ধরুন একটা বড় বিয়ের রান্নায় chef একবারে ২০০ জনের বিরিয়ানি রান্না শেষ করে খাওয়ার ৫ মিনিট আগে taste করল—দেখল লবণ কম! তখন পুরো হাঁড়ি ঠিক করা প্রায় অসম্ভব। কিন্তু smart chef প্রতিটা ধাপে মশলা আর লবণ taste করে (Agile + Shift-Left), আর খাবার টেবিলে যাওয়ার আগে head chef-এর checklist (DoD) মিলিয়ে তবেই serve করে।
- **Which idea it explains best:** Idea 1 (Early feedback) এবং Idea 6 (Shift-Left testing)।
- **Where it breaks down:** Kitchen analogy-তে Scrum-এর ৩টা accountability (PO, SM, Developers), Sprint Backlog বনাম Product Backlog, বা Three Amigos-এর requirement clarity ভালোভাবে বসে না।
- **Facts to verify:** None.

### Option C: College Magazine Printed on the Last Night
- **Story (4–6 lines):** একটা college magazine team ৩ মাস ধরে লেখা জমাল, আর ছাপানোর আগের রাতে proofreader-এর হাতে পুরো ৫০ পাতা ধরিয়ে দিল। এক রাতে সব বানান আর layout ভুল ধরা অসম্ভব (Mini-Waterfall Trap)। তার বদলে প্রতি সপ্তাহে ৪ পাতা করে proofread করলে ভুল আগে ধরা পড়ত আর চাপও থাকত না।
- **Which idea it explains best:** Idea 7 (Mini-Waterfall Trap) এবং Idea 1 (Waterfall vs Agile)।
- **Where it breaks down:** Magazine-এ Scrum-এর DoD বনাম Beta testing বা stakeholder Review-এর পরের sprint planning ঠিকমতো আসে না।
- **Facts to verify:** None.

> **Why Option A is CHOSEN:** **Mim's First Sprint** একাই পুরো video-র ২-সপ্তাহের journey (Waterfall contrast → Scrum team → LGN-12 → DoD → Three Amigos → BUG-45 → Sprint Board) একটানা ধরে রাখে, আর সাথে House Inspector analogy (Shift-Left) ও Daily Login Reward game example (DoD vs Beta) ঠিক যে জায়গাটায় দরকার সেখানেই কাজ করে।

---

## 2. COMMON MISTAKES AND CONFUSIONS

| Confusion (Beginner যা ভাবে) | Correct Understanding (আসল নিয়ম) | One Line to Say on Video |
|---|---|---|
| "Agile আর Scrum একই জিনিস।" | **Agile** হলো mindset (ছোট step, দ্রুত feedback); **Scrum** হলো সেই mindset মেনে চলার একটা framework (Kanban, XP-ও অন্য framework)। | "মনে রাখবেন, Agile হলো mindset, আর Scrum হলো তার একটা রাস্তা।" |
| "Agile মানে কোনো documentation বা planning নেই।" | Agile Manifesto-তে বাঁ দিকেরটা বেশি important, কিন্তু ডান দিকেরটাও দরকার। Mim এখনো Test Case আর Bug Report লেখে, আর plan হয় ছোট cycle-এ। | "Agile মানে documentation নেই তা না—Mim এখনো Test Case আর Bug Report লেখে, আর plan হয় ছোট cycle-এ।" |
| "Scrum-এ আলাদা একটা QA role আছে।" | Scrum Guide-এ ৩টা accountability: PO, SM, Developers। QA হলো job title, আর Scrum accountability হলো **Developers**। | "QA হলো job title, আর Scrum accountability হলো Developers—তাই Mim team-এর পুরো member, বাইরের কেউ না।" |
| "Scrum Master হলো team-এর boss বা manager।" | SM হলো coach এবং blocker remover; কাজ assign করা বা হুকুম চালানো SM-এর কাজ না। | "Scrum Master team-কে coach করে আর blocker সরায়—খেয়াল করবেন, সে team-এর boss না।" |
| "AC আর DoD একই জিনিস।" | **AC** প্রতিটা story-র নিজের condition (যেমন `LGN-12`-এ 5th চেষ্টায় lock); **DoD** পুরো team-এর সব story-র জন্য একই shared checklist। | "AC প্রতিটা story-র নিজের, DoD সব story-র জন্য এক।" |
| "Definition of Ready (DoR) Scrum-এর official rule।" | **DoD** হলো Scrum-এর official commitment। **DoR** অনেক team নিজেদের সুবিধার জন্য use করে, কিন্তু Scrum Guide-এ নেই। | "DoD হলো Scrum-এর official commitment; DoR অনেক team use করে, কিন্তু এটা Scrum Guide-এ নেই।" |
| "কাজ শেষ না হলে Sprint-এর সময় ২ দিন বাড়িয়ে দেওয়া যায়।" | Sprint হলো fixed timebox—কাজ বাকি থাকলেও সময় বাড়ে না। বাকি story Product Backlog-এ ফিরে যায়। | "একবার ঠিক হয়ে গেলে sprint-এর সময় আর বাড়ানো হয় না, কাজ বাকি থাকলেও না।" |
| "Development শেষ হলে শেষে QA test করবে।" | এতে ২ সপ্তাহের ভেতর Mini-Waterfall Trap তৈরি হয়—Day 9-এ সব এলে fix ও retest-এর সময় থাকে না। QA Day 1 থেকেই কাজ শুরু করে। | "QA শেষে একা না, পুরো sprint জুড়ে team-এর সাথে।" |

---

## 3. LIKELY STUDENT QUESTIONS

1. **প্রশ্ন:** Scrum-এ যদি আলাদা "QA role" না থাকে, তাহলে কি আমরা job-এ গিয়ে শুধু QA-এর কাজ করব নাকি coding-ও করতে হবে?
   **উত্তর:** Job title হিসেবে আপনি QA Engineer-ই থাকবেন এবং আপনার core কাজ হবে testing, quality check, ও bug prevention। "Developers" accountability-র মানে হলো আপনি আলাদা কোনো বাইরের team না—একই sprint team-এর সমান member হয়ে product বানাতে সাহায্য করছেন।

2. **প্রশ্ন:** যদি sprint-এর Day 1 আর Day 2-এ কোনো code বা build না থাকে, তাহলে QA তখন বসে বসে কী করবে?
   **উত্তর:** একদম বসে থাকবে না! Mim-এর মতো আপনি Day 1–2-এ AC পড়ে Test Cases লিখবেন, `rahim@test.com` ও locked user-এর মতো test data রেডি করবেন, আর Three Amigos-এ question করে requirement-এর ফাঁকফোকর আগে থেকেই বন্ধ করবেন।

3. **প্রশ্ন:** আমাদের company-তে যদি Daily Scrum ৩০–৪৫ মিনিট চলে, সেটা কি ঠিক?
   **উত্তর:** Scrum Guide অনুযায়ী Daily Scrum-এর timebox মাত্র **১৫ মিনিট**—Sprint Goal-এর দিকে কতটা এগোলেন আর পরের ২৪ ঘণ্টায় কী করবেন, শুধু এটুকুই। কোনো বড় bug বা design নিয়ে লম্বা আলোচনা হলে সেটা Daily Scrum-এর পর আলাদা ছোট call-এ করা উচিত।

4. **প্রশ্ন:** DoD-এর একটা ছোট item (যেমন একটা High bug) খোলা রেখে কি PO-র কথায় story-টা `Done` করে দেওয়া যাবে?
   **উত্তর:** না। একটা item বাদ দিলেই DoD checklist-এর আর কোনো মানে থাকে না—তখন story Increment-এ ঢুকবে না, Product Backlog-এ ফিরে যাবে। যদি Day 9-এ bug ধরা পড়ে, তাহলে team আর PO মিলে খোলাখুলি decision নেবে, চুপচাপ skip করবে না।

5. **প্রশ্ন:** আমার team-এ যদি Story Points use না করে সরাসরি hours use করে, তাহলে কি ওটা Scrum না?
   **উত্তর:** Scrum Guide-এ Story Points বাধ্যতামূলক না—এটি একটা জনপ্রিয় Agile estimation practice। আপনার team Story Points, T-shirt sizing, বা অন্য যেকোনো way-তে estimate করুক না কেন, QA হিসেবে আপনার মূল কাজ হলো নিশ্চিত করা যে estimate-এ **testing effort** ধরা হয়েছে।

---

## 4. INTERVIEW QUESTIONS

1. **Question:** What is the difference between Agile and Scrum? *(Junior QA)*
   - **Model Answer:** Agile is a mindset and set of values—captured in the 2001 Agile Manifesto—focused on delivering software in small slices, getting early feedback, and responding to change. Scrum is one specific framework that puts Agile into practice through fixed-length Sprints, three accountabilities (Product Owner, Scrum Master, Developers), three artifacts, and four formal events. Other Agile frameworks include Kanban and XP.
   - **What the interviewer is really checking:** আপনি কি Agile আর Scrum গুলিয়ে ফেলেন, নাকি দুটোর আসল সম্পর্ক পরিষ্কার জানেন।

2. **Question:** What is the difference between Acceptance Criteria (AC) and Definition of Done (DoD)? *(Junior QA)*
   - **Model Answer:** Acceptance Criteria are unique to each individual User Story and define the specific functional conditions that story must meet—for example, locking a user after 5 wrong passwords on `LGN-12`. Definition of Done is a single, team-wide quality checklist applied to every story—such as code reviewed, unit tests passed, all ACs tested by QA, no open Critical or High bugs, regression passed, and deployed to staging—before a story can enter the Increment.
   - **What the interviewer is really checking:** আপনি real sprint-এ প্রতিটা story-র requirement আর পুরো team-এর quality gate আলাদা করে বুঝতে পারেন কি না।

3. **Question:** What does a QA engineer actually do across a 2-week Scrum sprint? *(Junior QA)*
   - **Model Answer:** QA is active from Day 1, not just at the end. In Refinement, QA asks testability questions and joins Three Amigos to clarify ACs before coding starts. In Sprint Planning, QA ensures testing effort is estimated and adds QA tasks like test case design and test data prep. During the sprint, QA writes test cases early, tests builds as soon as slices arrive, reports progress and blockers in Daily Scrum, runs regression, checks DoD, confirms verified scope in Sprint Review, and brings quality data to the Retrospective.
   - **What the interviewer is really checking:** আপনার mindset কি "শেষে বসে test করা" (Waterfall), নাকি পুরো sprint জুড়ে proactive Agile QA।

4. **Question:** What is the Mini-Waterfall trap in Scrum, and how would you prevent it as a QA? *(Mid/Senior QA)*
   - **Model Answer:** The Mini-Waterfall trap happens when developers finish all coding on Day 8 or Day 9 of a 10-day sprint, squeezing all testing, bug fixing, and retesting into the last day—causing stories to fail DoD. To prevent it, I advocate for smaller vertical slices so testable builds arrive by Day 3, write test cases and test data on Days 1–2, and raise an early risk flag in Daily Scrum around Day 3 or 4 if nothing is ready to test yet.
   - **What the interviewer is really checking:** Real sprint-এ শেষ দিনের চাপ সামলানোর বাস্তব অভিজ্ঞতা ও proactive communication skill।

5. **Question:** You find a High-severity bug on Day 9 of a 10-day sprint and there may not be enough time to fix and retest it. What do you do? *(Mid/Senior QA)*
   - **Model Answer:** I never silently skip the bug or mark the story Done against our DoD. I immediately log the defect linked to the story with clear steps to reproduce, expected vs actual results, and user impact, then bring it to the Developers and Product Owner with a reminder of our DoD. Together, the team and PO make an intentional, transparent decision—either fix and retest before Sprint Review, or return the story to the Product Backlog and plan the fix for the next sprint.
   - **What the interviewer is really checking:** Pressure-এর মুখে integrity, DoD discipline, এবং team-এর সাথে transparent risk communication।

---

## 5. BOUNDARY
- **Previous Video (M01 V02 — SDLC Models):** Waterfall, V-Model, এবং Iterative SDLC-এর বিস্তারিত তুলনা ওখানে শেষ হয়েছে; এখানে আমরা শুধু Agile-এর সাথে contrast দেখানোর জন্য Waterfall-এর ১টা short story নিচ্ছি।
- **Next Video (M01 V04 — STLC, Test Deliverables & Basic Test Planning):** Software Testing Life Cycle (STLC)-এর ধাপগুলো, Test Plan, ও Test Deliverables বিস্তারিত M01 V04-এ যাবে; এখানে আমরা শুধু Agile sprint-এর ceremony-গুলোতে QA-এর ভূমিকাতেই থাকব।

---

## 6. SELF-CHECK
1. Scrum Guide অনুযায়ী ৩টা accountability, ৩টা artifact, আর ৪টা official event কী কী?
2. `DoR` আর `DoD`-এর মধ্যে কোনটা Scrum Guide-এর official commitment, আর কোনটা team practice?
3. Three Amigos-এ কোন ৩ জন বসে, এবং `LGN-12`-এ Mim কোন ৩টা প্রশ্ন করে?
4. ১ মাসের sprint-এ Sprint Planning, Daily Scrum, Sprint Review, আর Sprint Retrospective-এর max timebox কত?
5. Mini-Waterfall Trap এড়াতে Mim Day 3 বা Day 4-এ Daily Scrum-এ কী বলে?

### SELF-CHECK ANSWERS
1. **3 Accountabilities:** Product Owner, Scrum Master, Developers (QA এর ভেতরেই)। **3 Artifacts:** Product Backlog, Sprint Backlog, Increment। **4 Official Events:** Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective *(Refinement হলো ongoing activity)*।
2. **DoD** হলো Scrum Guide-এর official commitment; **DoR** অনেক team নিজেদের সুবিধার জন্য use করে, কিন্তু এটা Scrum Guide-এ নেই।
3. **PO/BA**, **Developer**, এবং **QA**। Mim-এর ৩টা প্রশ্ন: (1) 5th ভুল password-এ lock হবে নাকি 6th-এ? (2) Lock কি কিছুক্ষণ পর খুলবে নাকি admin বা email লাগবে? (3) Lock থাকা অবস্থায় সঠিক `Pass@123` দিলে কি কাজ করবে?
4. Sprint Planning: **max 8 hours**, Daily Scrum: **15 minutes**, Sprint Review: **max 4 hours**, Sprint Retrospective: **max 3 hours** *(ছোট sprint-এ আরও কম)*।
5. *"এখনো test করার মতো কিছু নেই, sprint-এ risk আছে।"* — যাতে team সময় থাকতেই কাজ ছোট slice-এ ভাগ করে build দিতে পারে।

---

## 7. VERIFY LIST
| Fact / Claim | What to Search | Result (Checked) |
|---|---|---|
| Agile Manifesto created in **February 2001**, **Snowbird, Utah**, by **17** software practitioners; exact 4 value pairs | `agilemanifesto.org` | **Verified** — official Agile Manifesto text (`Individuals and interactions over processes and tools`, `Working software over comprehensive documentation`, `Customer collaboration over contract negotiation`, `Responding to change over following a plan`). |
| Scrum Guide (2020): 3 accountabilities (`Product Owner`, `Scrum Master`, `Developers` — no separate QA role), team size typically 10 or fewer | `Scrum Guide 2020 accountabilities Developers team size` | **Verified** — Scrum Guide 2020 replaced "Development Team" with `Developers` accountability; typical Scrum Team is 10 or fewer people. |
| Scrum Guide (2020): 3 artifacts (`Product Backlog`, `Sprint Backlog`, `Increment`) + `Definition of Done` as Increment's official commitment; `Definition of Ready` NOT in Scrum Guide | `Scrum Guide 2020 artifacts Definition of Done Definition of Ready` | **Verified** — DoD is the official commitment for Increment; DoR is a common complementary practice not part of the Scrum Guide. |
| Scrum Guide (2020): Sprint ≤ 1 month, fixed timebox; 1-month max event timeboxes: Planning 8h, Daily Scrum 15m, Review 4h, Retro 3h; Refinement is an ongoing activity | `Scrum Guide 2020 events timebox refinement` | **Verified** — exact official Scrum Guide 2020 timeboxes and classification of Product Backlog Refinement as ongoing activity. |
| Three Amigos is a widely used Agile/BDD team practice (PO/BA + Dev + QA), not an official Scrum Guide event | `Three Amigos Agile QA practice` | **Verified** — standard Agile practice, not a Scrum Guide event. |
