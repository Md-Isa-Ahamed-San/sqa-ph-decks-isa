# Deck Brief: Testing Types & Manual vs Automation

## 1. Deck Metadata
- **Video Number:** M01 V06 · **Module:** Module 01
- **Slug:** `06_testing_types_manual_vs_automation` (targets `src/decks/06_testing_types_manual_vs_automation/deck.ts`)
- **English Title:** Testing Types & Manual vs Automation
- **Bengali Title:** Testing Type ও Manual vs Automation
- **Tags:** `["testing-types","functional","non-functional","smoke","sanity","regression","retesting","exploratory","manual","automation"]`
- **Total Slides:** 11 (script: `LOCKED_SCRIPT.md`). No cue slides, no wheel, no next-video line. 2 slides use AI images (s01, s07), see IMAGE_PROMPTS.md; the other 9 are coded.
- **Audience:** absolute beginners, mobile viewers. Easy Bangla, short lines, picture first.
- **Running example:** Login (rahim@test.com / Pass@123, wrong `Wrong@999`, 5 wrong attempts → locked, hypothetical BUG-101). Demo assumptions, match the seeded app.

## 2. Cut decisions
- Dropped: healthcare.gov story (unverified), restaurant-kitchen analogy, Google Sheet/demo-app walkthrough (rule 11), Module 02 hook (rule 12), tool names (JMeter, ZAP, Selenium, Cypress, Playwright, TestRail), SDET, BVT, session-based testing and the Bach names, ISO 25010, ad-hoc vs exploratory, dev-bridge lines.
- Walkthrough follows the master curriculum ("match 10 sample features to the right type"), as 10 Login checks on s09–s10.
- Repeats check: Idea 7 automate/manual table lives only on s08; the mental-model diagram is the s11 recap; the smoke/sanity and retest/regression diagrams appear once each (s04, s05) and are not redrawn in the walkthrough.
- Interview Q&A: by mouth only.

## 3. Slides

### Phase 1: Functional vs Non-functional (কাজ আর মান)
**Slide 01: `HeroTitle` — Hook**
- **Eyebrow:** Module 01 · Video 06
- **Title:** Testing <span class="hl">Type</span> আর Manual vs <span class="hl">Automation</span>
- **Subtitle (BN):** Software-কে আমরা কী কী প্রশ্ন করি
- **Content:** Chips: কাজ করে? · কত ভালো? · কে চালাবে?
- **Visual:** image d06_s01_1 (login card ✔ + big hourglass)
- **Form check:** shape=the hook story; form=hero with image; why=opener stays simple
- **Steps:** 0 (autoplay)

**Slide 02: `ComparisonSplit` — Functional vs Non-functional**
- **Title:** <span class="hl">কাজ</span> করে কি না, আর <span class="hl">কেমন</span> করে
- **Subtitle (BN):** Level বলে কোথায়, Type বলে কী ধরনের
- **Content:** Left: Functional, "কী কাজ করছে?", Login → Dashboard / ভুল password → error. Right: Non-functional, "কেমন ভাবে?", ৩ সেকেন্ডের মধ্যে load (measurable target)
- **Visual:** coded; two panels, Lucide check-circle / gauge, GSAP reveal
- **Form check:** shape=two sides; form=split; why=two questions about the same Login
- **Steps:** 2

### Phase 2: ৪টা Non-functional প্রশ্ন
**Slide 03: `RecapGrid`-style cards — Four non-functional types**
- **Title:** <span class="hl">কত ভালো</span> করে, ৪টা প্রশ্ন
- **Subtitle (BN):** প্রতিটা type-এর একটাই কাজ
- **Content:** 4 cards: Performance (gauge) · Usability (mouse-pointer-click) · Security (shield-check) · Compatibility (monitor-smartphone), each with one Login line. Chip under Performance: Load = যত user expect করি, Stress = তার চেয়ে অনেক বেশি. Footer chip: ৫টা tab ≠ load test
- **Visual:** coded
- **Form check:** shape=equal independent items; form=cards; why=four parallel questions, no order or hierarchy to draw
- **Steps:** 4

### Phase 3: Build আর Fix-এর test
**Slide 04: `ComparisonSplit` (gate) — Smoke vs Sanity**
- **Closest fit:** `ComparisonSplit`. Missing: labelled pass/fail exits drawn as a gate (built with SVG arrows).
- **Title:** <span class="hl">Smoke</span> আর <span class="hl">Sanity</span>
- **Subtitle (BN):** Build টেস্টযোগ্য কি না, আর fix ঠিক কি না
- **Content:** Row 1: নতুন build → Smoke (app খোলে · login · logout) → pass: Full testing / fail: Build reject. Row 2: fix build → Sanity (শুধু ওই fix) → pass: এগোই / fail: Developer-এ ফেরত. Chip: সংজ্ঞা দলভেদে একটু আলাদা হতে পারে
- **Visual:** coded
- **Form check:** shape=decision with outcomes; form=gate with labelled exits; why=each check has a real pass/fail exit
- **Steps:** 2

**Slide 05: `ProcessLane` — Retesting vs Regression**
- **Title:** <span class="hl">Retest</span> bug দেখে, <span class="hl">Regression</span> বাকি সব
- **Subtitle (BN):** BUG-101, ৫ বার ভুলেও lock হয়নি
- **Content:** 4 cards: Bug পাওয়া গেল (steps + data) · Fix + নতুন build · Retest (হুবহু সেই steps, `Wrong@999` ×৫) · Regression (valid login, logout, Forgot password, অন্য user)
- **Visual:** coded; arrows draw between cards
- **Form check:** shape=ordered steps, each with a note; form=lane of 4; why=the order bug → fix → retest → regression is the lesson
- **Steps:** 4

### Phase 4: অজানা bug, আর কে চালাবে
**Slide 06: `ThreeColumn` — Exploratory**
- **Title:** Exploratory = <span class="hl">plan করে ঘুরে দেখা</span>
- **Subtitle (BN):** এলোমেলো click না
- **Content:** 3 cards: Charter (এক লাইনের লক্ষ্য) · Time box (৩০ মিনিট) · Notes (কী করলাম, কী দেখলাম). Chips: email-এ শেষে space · বড় হাতের email → requirement-এ না থাকলে question
- **Visual:** image d06_s06_1 (Mim exploring the Login with a charter card on her monitor, a sand timer and an open notes notebook); Charter / Time box / Notes labels and example chips as overlays
- **Form check:** shape=equal independent items; form=cards; why=three required parts, no order
- **Steps:** 3

**Slide 07: `ComparisonSplit` — Manual vs Automation**
- **Title:** <span class="hl">মানুষ</span> না <span class="hl">tool</span>?
- **Subtitle (BN):** Automation একঘেয়ে কাজ নেয়, বিচার নয়
- **Content:** Left Manual: ভালো, usability · visual · নতুন feature; দুর্বল, বারবার করা ধীর. Right Automation: ভালো, বারবারের stable কাজ; খরচ, maintenance, UI বদলালে script ভাঙে
- **Visual:** image d06_s07_1 (eye on a screen vs conveyor belt), labels as overlay
- **Form check:** shape=two sides; form=split; why=the two ways have opposite strengths
- **Steps:** 2

**Slide 08: `ThreeColumn`-style cards — Automate or Manual?**
- **Title:** Login-এর <span class="hl">৬টা test</span>, কোনটা কোথায়
- **Subtitle (BN):** বারবার আর stable হলে automate
- **Content:** 6 rows with tag and one reason: সঠিক login Automate · ভুল password error Automate · ৫ বার ভুলে lock Automate (account reset লাগবে) · error message পরিষ্কার? Manual · unusual input Manual · Login with Google (তৈরি হচ্ছে) Manual আপাতত. Footer chip: Flaky test ফেলে রেখো না
- **Visual:** coded; Lucide bot (Automate) / hand (Manual)
- **Form check:** shape=equal independent items; form=cards; why=6 independent verdicts, a table of links would add nothing
- **Steps:** 6

### Phase 5: চর্চা ও ঝালাই
**Slide 09: cards — Match the check to a type (1/2)**
- **Title:** কোন check, কোন <span class="hl">type</span>? (১)
- **Subtitle (BN):** Login app-এর ৫টা check
- **Content:** 5 rows; each reveals its answer chip on click: নতুন build, app খোলে/login/logout → Smoke · `Wrong@999` → error → Functional · খুলতে ২৫ সেকেন্ড → Performance · Safari mobile-এ login → Compatibility · Forgot password link খুঁজে পাওয়া → Usability
- **Visual:** coded
- **Form check:** shape=equal independent items (check → answer); form=cards with answer chip; why=10 rows in one slide fails the phone test, split into 5+5
- **Steps:** 5

**Slide 10: cards — Match the check to a type (2/2)**
- **Title:** কোন check, কোন <span class="hl">type</span>? (২)
- **Subtitle (BN):** আরও ৫টা
- **Content:** ৫ বার ভুলে lock, password masked → Security · lock-এর fix, শুধু ওই fix → Sanity · BUG-101-এর হুবহু steps → Retesting · valid login, logout, Forgot password → Regression · email-এ space ও বড় হাতের অক্ষর নিয়ে ঘোরা → Exploratory
- **Visual:** coded
- **Form check:** same as slide 09
- **Steps:** 5

**Slide 11: `RecapGrid` — ঝালাই**
- **Title:** Testing Type = <span class="hl">প্রশ্ন</span>
- **Subtitle (BN):** একটাই Login, অনেক প্রশ্ন
- **Content:** 4 cards: কাজ করে? কত ভালো? (Functional · Non-functional ×৪) · Build আর fix ঠিক? (Smoke · Sanity · Retesting · Regression) · অজানা bug? (Exploratory) · কে চালাবে? (Manual ↔ Automation). Punchline: "Level বলে কোথায়, Type বলে কী ধরনের।"
- **Visual:** coded; cards fade in on autoplay. No next-video line
- **Form check:** shape=equal independent items; form=cards; why=recap stays simple
- **Steps:** 0 (autoplay)

## 4. Assumptions
- Hook number is 25 seconds (your notes had both 40 and 25); the "৩ সেকেন্ড", "৩০ মিনিট" and "২৫ সেকেন্ড" figures are examples, not standards.
- Login demo values (5 wrong attempts → lock, error text) match the seeded app; BUG-101 is hypothetical.
- "Security" is the type used for the lock check on s10, as in the source notes.
- Smoke/Sanity wording is simplified; ISTQB definitions are not verified.
