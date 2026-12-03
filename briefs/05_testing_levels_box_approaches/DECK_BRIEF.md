# Deck Brief: Testing Levels & Box Approaches

## 1. Deck Metadata
- **Video Number:** M01 V05 · **Module:** Module 01
- **Slug:** `05_testing_levels_box_approaches` (targets `src/decks/05_testing_levels_box_approaches/deck.ts`)
- **English Title:** Testing Levels & Box Approaches
- **Bengali Title:** Testing Level ও Box Approach
- **Tags:** `["test-levels","unit","integration","system","uat","black-box","white-box","grey-box"]`
- **Total Slides:** 13 (script: `LOCKED_SCRIPT.md`). No cue slides, no wheel, no next-video line. 4 slides use AI images (s01, s02, s04, s07), see IMAGE_PROMPTS.md; the other 9 are coded.
- **Audience:** absolute beginners, mobile viewers. Easy Bangla, short lines, picture first.
- **Running example:** Login (rahim@test.com / Pass@123, min 8 chars, 5 wrong attempts → locked). Demo assumptions, match the seeded app.

## 2. Cut decisions (kept small for beginners)
- Dropped: Big Bang / Top-down / Bottom-up / driver, sandwich, statement vs branch coverage split, system integration testing, alpha/beta/operational acceptance, Mars Orbiter story, ISTQB formal wording (unverified), 100% coverage maths.
- Kept as one-line mentions: stub (s04), coverage (s09), Level vs Type (s12).
- Interview Q&A, stub/driver detail, coverage maths: by mouth only if asked.
- Repeats check: the Level×Box table lives only on s11; s02 is the shape of levels, s13 is a text recap. No two slides carry the same table.

## 3. Slides

### Phase 1: Testing Level (ছোট থেকে বড়)
**Slide 01: `HeroTitle` — Hook**
- **Eyebrow:** Module 01 · Video 05
- **Title:** Testing <span class="hl">Level</span> আর <span class="hl">Box</span>
- **Subtitle (BN):** কত বড় অংশ test করছি, আর ভেতর কতটুকু দেখছি
- **Content:** Chips: Level (৪টা) · Box (৩টা) · একটাই Login দিয়ে
- **Visual:** image d05_s01_1 (dev says "unit pass", browser login still broken)
- **Form check:** story image, hook; no special form.
- **Steps:** 0 (autoplay)

**Slide 02: `ProcessLane` — ৪টা Level**
- **Title:** ছোট থেকে বড়, <span class="hl">৪টা Level</span>
- **Subtitle (BN):** Level মানে কত বড় অংশ
- **Content:** 4 cards: Unit (একটা function) · Integration (part জোড়া) · System (পুরো app) · Acceptance (client দেখে)
- **Visual:** image d05_s02_1 (four blocks growing in size) behind/above the cards; labels as overlay
- **Form check:** growing size = a left-to-right ladder; passes (order and growth matter).
- **Steps:** 4

**Slide 03: `ConceptSplit` — Unit**
- **Title:** Unit: <span class="hl">একটা function</span> আলাদা করে
- **Subtitle (BN):** বাকি app লাগে না
- **Content:** Left: `validatePassword(password)` + rule (৮ char, বড় হাতের, number, special). Right: 4-row table Input → Result → কেন: `Pass@123` true · `pass@123` false (বড় হাতের নেই) · `Pass@12` false (৭ char) · খালি false. Chip: Unit pass ≠ পুরো app ঠিক
- **Visual:** coded; rows tick/cross icons (Lucide check/x), green/red tokens
- **Form check:** table of input/output; cards are fine.
- **Steps:** 3 (1 function+rule, 2 table rows, 3 chip)

**Slide 04: `ConceptSplit` — Integration**
- **Title:** Integration: <span class="hl">জোড়ায়</span> সমস্যা
- **Subtitle (BN):** একা একা ঠিক, একসাথে ভুল
- **Content:** Flow chips Login form → API → Database. Mismatch: form পাঠায় `pass`, API চায় `password` → login fail. Chip: Backend ready না? নকল response = **stub**
- **Visual:** image d05_s04_1 (two puzzle pieces that do not fit) + flow chips over it
- **Form check:** path of 3 nodes with one broken link; passes.
- **Steps:** 3

**Slide 05: `ProcessLane` — System**
- **Title:** System: <span class="hl">পুরো app</span>, user-এর মতো
- **Subtitle (BN):** QA-র মূল কাজ
- **Content:** 4 cards: Register · Login (rahim@test.com / Pass@123) · Profile page আসে · ৫ বার ভুল → locked. Footer: Requirement মেলে কি না দেখি
- **Visual:** coded; arrows draw between cards, browser-like frame icon
- **Form check:** user journey = path; passes.
- **Steps:** 4

**Slide 06: `ComparisonSplit` — Acceptance (UAT)**
- **Title:** Acceptance: <span class="hl">এটাই কি চেয়েছিলাম?</span>
- **Subtitle (BN):** Client নিজে দেখে, তারপর sign-off
- **Content:** Left: System test → "ঠিকমতো বানানো হয়েছে?" (QA). Right: UAT → "এটাই কি চাই?" (Client). Chip row: Requirement-এ ছিল আর ভাঙা = **bug** · Requirement-এ ছিল না, নতুন চাওয়া = **change request**
- **Visual:** image d05_s06_1 (the client at the laptop pointing at the lock message, Mim noting a change request, sign-off sheet waiting); System test / UAT labels and bug vs change request chips as overlays
- **Form check:** two-sided comparison; passes.
- **Steps:** 3 (1 left, 2 right, 3 chips)

### Phase 2: Box Approach (ভেতর কতটুকু দেখি)
**Slide 07: `ThreeColumn` — ৩টা Box**
- **Title:** ভেতর কতটুকু দেখি? <span class="hl">৩টা Box</span>
- **Subtitle (BN):** Manual বা automation, সেটা বিষয় না
- **Content:** Black box (কিছুই দেখি না, input → output) · White box (পুরো code দেখি) · Grey box (কিছুটা জানি, যেমন database)
- **Visual:** image d05_s07_1 (three boxes: solid dark, transparent, half-transparent) with overlay labels
- **Form check:** 3 parallel items on one scale (see nothing → see all); passes.
- **Steps:** 3

**Slide 08: `ConceptSplit` — Black box**
- **Title:** Black box: <span class="hl">শুধু screen</span> দেখি
- **Subtitle (BN):** User-ও code দেখে না
- **Content:** 3 rows Input → Output: সঠিক email+password → Profile · ভুল password → error message · ৫ বার ভুল → locked. Chip: System আর Acceptance-এ বেশিরভাগ black box · Programming না জানলেও চলে
- **Visual:** coded; dark "box" panel with in-arrow and out-arrow
- **Form check:** input→output rows; cards.
- **Steps:** 3

**Slide 09: `ConceptSplit` — White box**
- **Title:** White box: <span class="hl">code পড়ে</span> test
- **Subtitle (BN):** মূলত developer করে
- **Content:** Left: code block (`login(creds, failedAttempts)` with 2 `if`s, assumed demo code). Right: 3 tests T1 failedAttempts=5 → LOCKED · T2 ভুল password → INVALID · T3 সঠিক password → SUCCESS. Chip: Coverage = কত code চলল · 100% মানে bug নেই, এমন না
- **Visual:** coded; BugReportMonospace-style code card, lines highlight per test
- **Form check:** code + matching tests; passes.
- **Steps:** 3

**Slide 10: `ThreeColumn` — Grey box**
- **Title:** Grey box: <span class="hl">UI + ভেতরের একটু</span>
- **Subtitle (BN):** Screen আর database মেলাই
- **Content:** UI-তে ৫ বার ভুল password · Database-এ `failed_attempts = 5` (column name assumed) · মিলল কি না দেখি. Chip: Tool না, কতটুকু ভেতর জানি সেটাই আসল
- **Visual:** coded; screen icon → database icon with a match tick
- **Form check:** two views of same action; passes.
- **Steps:** 3

### Phase 3: জোড়া লাগাও ও ঝালাই
**Slide 11: `Matrix2x2` — Level × Box**
- **Title:** Level আর Box <span class="hl">একসাথে</span>
- **Subtitle (BN):** সাধারণ প্রবণতা, কড়া নিয়ম না
- **Content:** 4 rows (one per step): Unit · Dev · White · Integration · Dev+QA · Grey · System · QA · Black · Acceptance · Client · Black. Footer: ছোট scope → ভেতরের দিকে, বড় scope → user-এর চোখে
- **Visual:** coded; the 4 Level colors reused; a horizontal arrow "ছোট → বড়"
- **Form check:** small table (level × who × box); rendered as 4 aligned rows, not a decorative matrix.
- **Steps:** 4

**Slide 12: `RecapGrid` — ৪টা Key Rule**
- **Title:** চারটা rule <span class="hl">মনে রাখো</span>
- **Subtitle (BN):** কাজের সময় কাজে লাগবে
- **Content:** Level = কত বড় অংশ, Box = ভেতর কতটুকু · Unit pass ≠ app ঠিক · Requirement-এ ছিল আর ভাঙা = bug, ছিল না = change request · Performance/security/regression = Type, Level না
- **Visual:** coded; Lucide icons (layers / puzzle / git-pull-request / tag)
- **Steps:** 4

**Slide 13: `RecapGrid` — ঝালাই**
- **Title:** আজ যা <span class="hl">দেখলাম</span>
- **Subtitle (BN):** একটাই Login দিয়ে পুরোটা
- **Content:** ৪ Level: Unit, Integration, System, Acceptance · ৩ Box: Black, White, Grey · Login: function → API+DB → browser → client sign-off
- **Visual:** coded; autoplay fade-in, ends on recap only
- **Steps:** 0 (autoplay)

## 4. Assumptions
- Curriculum bullets not given; used the pasted list: 4 Levels, 3 Boxes, Login walkthrough. Real walkthrough (the 8-row classify sheet) is replaced by the s11 slide-based table per rule 11 (no live Google Sheet).
- 13 slides is a first proposal for a short beginner video; merge s08/s10 into s07 if you want 11.
- No named character (matches V04); Login is the running thread.
- s09 code and s10 column names are demo assumptions.
- Matrix2x2 is used as a 4-row aligned table; if the archetype cannot do rows, use ThreeColumn/ConceptSplit.
