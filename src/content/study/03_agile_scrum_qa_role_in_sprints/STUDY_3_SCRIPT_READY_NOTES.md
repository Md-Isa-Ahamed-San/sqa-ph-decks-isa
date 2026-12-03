# STUDY 3 — SCRIPT-READY NOTES: M01 V03 — Agile & Scrum: QA's Role in Modern Sprints

> **Quick Notes & Cheat Sheet — 100% aligned with `src/decks/03_agile_scrum_qa_role_in_sprints/script.ts`.**
> Every character, story beat, example value, ID, rule, and timebox below is fact-checked and matches the locked 22-slide script.

---

## 1. Chosen Story, Characters & Running Example Values

- **Running Story:** **Mim's First Sprint** — **Mim** (Junior QA, প্রথম দিন, প্রথম ২-সপ্তাহের sprint) আর তার team বানাচ্ছে course demo app-এর **Login page**।
- **Scrum Team Characters (exact names everywhere):**
  - **Nadia** — Product Owner (**PO**)
  - **Karim** — Scrum Master (**SM**)
  - **Sabbir**, **Tania**, **Mim** — **Developers** *(QA = job title, Developers = Scrum accountability; team usually 10 people or fewer)*
- **Running Example Values (exact consistent spelling):**
  - **Product Backlog:** `Login`, `Registration`, `Profile`, `Checkout`
  - **Sprint 1 Backlog Item:** Story **`LGN-12`** (`Login`) — `Registration`, `Profile`, `Checkout` stays in Product Backlog
  - **Sprint Goal:** `Secure login with 5-attempt lockout`
  - **Acceptance Criteria (AC) for `LGN-12`:**
    - `AC1`: valid login
    - `AC2`: ভুল password দিলে error
    - `AC3`: 5th ভুল চেষ্টায় account lock
    - `AC4`: lock message দেখানো
  - **Test Data:** `rahim@test.com` · password `Pass@123` · plus 1 locked user account
  - **Sample Bug:** **`BUG-45`** (linked to `LGN-12`)
    - Steps: `rahim@test.com` দিয়ে পরপর ভুল password চেষ্টা
    - Expected Result: `"5th চেষ্টায় lock"`
    - Actual Result: `"6th চেষ্টাও চলছে"`
  - **Sample Blocker:** staging-এর email service বন্ধ
  - **DoD Failure Example:** lockout কাজ করল, কিন্তু একটা High bug খোলা ছিল — lock message-এ ভুল text → DoD pass করেনি → Product Backlog-এ ফেরত
  - **DoD vs Beta Game Example:** Story **`Daily login reward`** (sprint-এ DoD check; অনেক মাস পর closed alpha/beta-তে real player ও streamer-দের feedback যায় Product Backlog-এ)
  - **Shift-Left Analogy:** **House Inspector** — পুরো বাড়ি শেষ করে শেষ দিনে inspector ডাকার বদলে প্রতিটা ঘর শেষেই wiring আর plumbing দেখানো *(limit: software-এ design বদলানো বাড়ির চেয়ে সহজ, তাই Agile মানে "কোনো plan নেই" না)*

---

## 2. Core Definitions, Rules & Comparisons (Fact-Checked)

### Waterfall vs Agile & The 2001 Manifesto (Slides 2–4)
- **Waterfall (old way):** একটার পর একটা ধাপ — Month 1 requirement, Month 2–4 dev, Month 5 QA প্রথমবার Login দেখে। Mim ধরে 5 ভুল password-এ `rahim@test.com` চিরতরে lock হয়, unlock-এর কোনো way নেই → ৫ মাস পর ঠিক করা অনেক খরচের।
- **Agile (new way):** Sprint 1 মাত্র ২ সপ্তাহের → Mim Week 1-এই একই lockout bug ধরে → PO Nadia বলে *"একটা unlock email যোগ করো"* → কাজ যায় Sprint 2-তে। **Core Agile idea:** ছোট ছোট টুকরায় বানানো, তাড়াতাড়ি feedback নেওয়া।
- **Agile Manifesto (2001, Snowbird, Utah — 17 people):**
  1. `Individuals and interactions` over `processes and tools`
  2. `Working software` over `comprehensive documentation`
  3. `Customer collaboration` over `contract negotiation`
  4. `Responding to change` over `following a plan`
- **Important nuance:** বাঁ দিকেরগুলো বেশি important, কিন্তু ডান দিকেরগুলোও দরকার।
  - Agile ≠ no documentation (Mim এখনো Test Case ও Bug Report লেখে)।
  - Agile ≠ no planning (plan হয় ছোট cycle-এ, বারবার নতুন করে)।

### Agile vs Scrum & Accountabilities (Slides 5–6)
- **Agile = mindset (idea)** · **Scrum = framework (road/structure)** *(Kanban ও XP-ও অন্য framework)*।
- **3 Scrum Accountabilities:**
  1. **Product Owner (PO — Nadia):** ঠিক করে কী বানানো হবে আর কোনটা আগে হবে।
  2. **Scrum Master (SM — Karim):** team-কে coach করে, blocker সরায় — **team-এর boss না**।
  3. **Developers (Sabbir, Tania, Mim):** যারা Increment বানায়।
- **Key QA Rule:** Scrum-এ আলাদা কোনো "QA role" নেই। **QA = job title, Developers = Scrum accountability।**

### Artifacts, Story Card, DoD, DoR & Beta (Slides 7–12)
- **3 Scrum Artifacts:** `Product Backlog` (সব কাজের সাজানো list) · `Sprint Backlog` (এই sprint-এর বাছা কাজ, e.g. `LGN-12`) · `Increment` (sprint শেষে যা সত্যিই DoD মেনে তৈরি হলো)।
- **Story Card (`LGN-12`):** Sprint Goal + User Story + Story Points (dev + QA effort) + Acceptance Criteria (`AC1–AC4`) + Test Data (`rahim@test.com` / `Pass@123`)।
- **Why DoD exists:** Sabbir (*"code শেষ, তাই done"*), Nadia (*"আমি দেখিনি, তাই done না"*), Mim (*"আমি test-ই করিনি"*) — ৩ জনের ৩ মানে থামাতে shared checklist।
- **One Example Team's DoD:** Code reviewed · Unit tests pass · সব AC QA দিয়ে tested · কোনো open Critical বা High bug নেই · Login regression passed · Staging-এ deployed। *(প্রতিটা team নিজের DoD নিজে লেখে।)*
- **AC vs DoD:** **AC প্রতিটা story-র নিজের, DoD সব story-র জন্য এক।**
- **DoR vs DoD (Door in, door out):**
  - **DoR (entry door):** ঢোকার আগে ready কি না (AC, test data, estimate) — **team practice, Scrum Guide-এ নেই**।
  - **DoD (exit door):** বেরোনোর আগে done কি না — **Scrum-এর official commitment**।
- **DoD vs Beta:** **DoD বলে এই sprint-এর কাজ শেষ। Beta বলে সেই কাজ user-এর কাছে কেমন লাগছে।**

### Sprint Timebox, Events, Shift-Left & Three Amigos (Slides 13–16)
- **Sprint Timebox:** Fixed box, 1 month বা তার কম (Mim-এর sprint = 2 weeks / 10 days)। কাজ বাকি থাকলেও সময় বাড়ে না; বাকি story Product Backlog-এ ফিরে যায় ও usually নতুন করে plan হয়।
- **4 Official Events (+ Refinement):**
  1. **Sprint Planning** *(1-month max 8h):* কেন, কী, কীভাবে + Sprint Goal।
  2. **Daily Scrum** *(15 min):* Developers-দের daily sync (Sprint Goal progress + পরের ২৪ ঘণ্টা)।
  3. **Sprint Review** *(1-month max 4h):* stakeholder-দের সাথে working product দেখা।
  4. **Sprint Retrospective** *(1-month max 3h):* নিজেদের কাজের ধরন ফিরে দেখা (কী ভালো, কী ঠিক করব)।
  - **Product Backlog Refinement:** ongoing activity (official event না), backlog পরিষ্কার রাখা।
- **Shift-Left:** Testing যত আগে পারা যায় শুরু করা (House Inspector analogy)।
- **Three Amigos** *(team practice, official Scrum event না)*: Code লেখার আগে **PO/BA + Developer + QA** একসাথে বসে।
  - `LGN-12`-এ Mim-এর ৩টা প্রশ্ন:
    1. 5th ভুল password-এ lock হবে, নাকি 6th-এ?
    2. Lock কি কিছুক্ষণ পর খুলবে, নাকি admin বা email লাগবে?
    3. Lock থাকা অবস্থায় সঠিক `Pass@123` দিলে কি কাজ করবে?
  - PO-র উত্তর AC-তে লেখা হয় → **১ লাইন code লেখার আগেই ৩টা possible bug শেষ!**

---

## 3. Walkthrough Demo Cheat Sheet (Slides 17–21)

### Mim in Every Event (Slide 17)
- **Refinement:** Testability প্রশ্ন + AC লিখতে সাহায্য।
- **Planning:** Testing effort ঠিক করা + QA task যোগ করা (`Design test cases`, `Prepare test data: rahim@test.com + locked user`)।
- **Daily Scrum:** `"গতকাল AC1 থেকে AC3 test করেছি। BUG-45 পেয়েছি, 5th ভুল চেষ্টায় lock হচ্ছে না। আজ retest করব। Blocker: staging-এর email service বন্ধ।"`
- **Sprint Review:** কী কী verify হয়েছে তা জানানো।
- **Sprint Retrospective:** Quality-র তথ্য আনা (যেমন কোন story দেরিতে এল)।

### Mini-Waterfall Trap & Day 9 Bug Handling (Slides 18 & 20)
- **Mini-Waterfall Trap:** Dev সব story Day 9-এ দিলে QA পায় মাত্র ১ দিন → fix/retest-এর সময় নেই → story DoD fail করে।
- **Fix:** Dev ছোট slice-এ build দেবে + Mim **Day 3 বা Day 4-এ Daily Scrum-এ বলবে**, *"এখনো test করার মতো কিছু নেই, sprint-এ risk আছে।"*
- **If `BUG-45` appears on Day 9:** চুপচাপ skip কখনোই না! Team + PO খোলাখুলি ভেবে-চিন্তে decision নেবে (এখনই fix নাকি পরের sprint-এ plan)। Mim-এর কাজ: **steps to reproduce**, **impact**, এবং **DoD-র কথা** পরিষ্কার করে বলা।

### Mim's 10 Days & Sprint Board Flow (Slides 19 & 21)
- **Board Columns:** `To Do` → `In Progress` → `In Testing` → `Done`
- **Day 1:** Planning + test task যোগ (`LGN-12` in `To Do`)
- **Days 1–2:** Test case লেখা (valid login, wrong password, lockout) + test data prep (`LGN-12` in `In Progress`)
- **Day 3:** প্রথম build এল (`LGN-12` → `In Testing`); `rahim@test.com` + `Pass@123` login Pass (AC1)
- **Day 4:** Lockout test করে `BUG-45` পেল → bug তৈরি (Steps, Expected `"5th চেষ্টায় lock"`, Actual `"6th চেষ্টাও চলছে"`, linked to `LGN-12`)
- **Day 5:** Fix এল, retest Pass, `BUG-45` Close
- **Days 6–7:** বাকি AC test
- **Day 8:** Regression (Login ও Registration আগের মতো ঠিক আছে কি না)
- **Day 9:** DoD checklist-এর প্রতিটা item মিলিয়ে `LGN-12` → `Done`
- **Day 10:** Sprint Review (working Login demo) + Retrospective

---

## 4. Key Takeaways & Spoken Callouts (By Mouth — No Extra Slides)
- **Main Closing Line (Slide 22):** *"QA শেষে একা না, পুরো sprint জুড়ে team-এর সাথে।"*
- **Must-Hit Spoken Distinctions:**
  - `Agile = mindset, Scrum = road`
  - `QA = job title, Developers = Scrum accountability`
  - `AC = per story · DoD = all stories`
  - `DoR = entry door (team practice) · DoD = exit door (official Scrum commitment)`
  - `DoD = sprint কাজ শেষ · Beta = user-এর কাছে কেমন লাগছে`
- **Interview Q&A (by mouth per `DECK_BRIEF.md`):** Agile vs Scrum · AC vs DoD · QA's role across a 2-week sprint · Mini-Waterfall trap & Day 9 bug handling.
