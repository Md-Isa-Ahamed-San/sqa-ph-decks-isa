# Deck Brief: Requirements Analysis & User Stories

## 1. Deck Metadata
- **Video Number:** M02 V01 · **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Slug:** `07_requirements_analysis_user_stories` (targets `src/decks/07_requirements_analysis_user_stories/deck.ts`)
- **English Title:** Requirements Analysis & User Stories
- **Bengali Title:** Requirements Analysis ও User Stories
- **Tags:** `["requirements-analysis","user-story","acceptance-criteria","given-when-then","bdd","shift-left","test-basis"]`
- **Total Slides:** 10 (script: `LOCKED_SCRIPT.md`, 883 spoken words, ~8 min). No Switch Cue Slides (slide-first walkthrough), no wheel, no next-video teaser. 3 slides use AI images (s01, s02, s06), see `IMAGE_PROMPTS.md`; the other 7 are coded.
- **Audience:** absolute beginners, mobile viewers. Easy spoken Bangla, technical terms in English, picture first.
- **Running Story & Example:** **Tanvir** (Junior QA engineer) · Login (`rahim@test.com` / `Pass@123`, wrong password `Wrong@999`, 5 consecutive failed attempts → 15 min lock, sample ticket `US-101`).

---

## 2. Slides

### Phase 1: Why Analyze Requirements Early? (শুরুতেই Requirement Clear করা)

**Slide 01: `HeroTitle` — Hook: Requirements Analysis & User Stories**
- **Eyebrow:** Module 02 · Video 01
- **Title:** Requirements <span class="hl">Analysis</span> & User <span class="hl">Stories</span>
- **Subtitle (BN):** Code শুরু হওয়ার আগেই সব কথা clear করার কৌশল
- **Content:** Agenda chips: Requirements Analysis · User Stories · Given-When-Then
- **Steps:** 0 (autoplay)
- **Script Beats:**
  1. Tanvir দর্জিকে বলল: "একটা সুন্দর, comfortable শার্ট বানিয়ে দাও, তাড়াতাড়ি লাগবে।"
  2. ৩ দিন পর পেল ঢিলা, হলুদ, হাফ-হাতা শার্ট — vague কথার ফল।
  3. আজ Tanvir নতুন Junior QA; হাতে এসেছে Login feature-এর requirement।
  4. আজ শিখব Requirements Analysis, User Story, আর Acceptance Criteria।
- **Visual Need:** analogy scene (`d07_s01_1.png` — mismatched shirt + foggy Login card)
- **Form check:** `shape=the hook story; form=hero with image; why=opener stays simple`
- **Notes:** Tell Tanvir's tailor hook briskly with energy, then connect straight to the Login requirement.

**Slide 02: `ConceptSplit` — What is Requirements Analysis & Shift-Left?**
- **Eyebrow:** Core Concept · Shift-Left
- **Title:** Code-এর আগেই <span class="hl">Requirement Check</span>
- **Subtitle (BN):** Doc-এ bug ধরা মানে কয়েক মিনিটে fix
- **Content:**
  - Step 1 (Left): **Requirements Analysis** + **Test Basis** — Code-এর আগে doc, User Story বা design পড়ে unclear ও missing কথা বের করা।
  - Step 2 (Right): **Shift-Left** — QA-এর কাজ requirement পড়ার দিন থেকেই শুরু; doc-এ লাইন ঠিক করা সহজ, code-এর পর লাগে rework।
- **Steps:** 2
- **Script Beats:**
  1. Code শুরু হওয়ার আগেই doc/User Story পড়ে unclear ও missing কথা বের করাই Requirements Analysis।
  2. যেসব doc দেখে QA test বানায়, তাকে বলে Test Basis।
  3. QA-এর কাজ code শেষ হলে না, requirement পড়ার দিন থেকেই শুরু — এটাই Shift-Left।
  4. Doc-এ লাইন ঠিক করতে লাগে কয়েক মিনিট; code হয়ে গেলে লাগে rework।
- **Visual Need:** process image (`d07_s02_1.png` — early magnifying glass on clean doc vs tangled late code gears)
- **Form check:** `shape=two sides (doc fix vs post-code fix); form=split; why=contrasts early clarity against late rework`
- **Notes:** Advance Step 1 for the definition & Test Basis, Step 2 for Shift-Left and late rework contrast.

**Slide 03: `ComparisonSplit` — Functional vs Non-Functional Requirements**
- **Eyebrow:** Two Halves of a Requirement
- **Title:** <span class="hl">কী কাজ</span> করবে, আর <span class="hl">কেমনভাবে</span> করবে
- **Subtitle (BN):** Login requirement-এর দুটো আলাদা ভাগ
- **Content:**
  - Step 1 (Left — Functional): **Functional Requirement** — কী কাজ করবে? `rahim@test.com` + `Pass@123` → Dashboard · `Wrong@999` → error।
  - Step 2 (Right — Non-Functional): **Non-Functional Requirement** — কতটা ভালোভাবে? ৩ সেকেন্ডে load · password masked (`••••`) · Chrome ও mobile-এ চলে। Footer chip: Measurable সংখ্যা ছাড়া test করা যায় না।
- **Steps:** 2
- **Script Beats:**
  1. Tanvir Login requirement পড়ে প্রথমে দুটো ভাগ আলাদা করে।
  2. Functional: software কী কাজ করবে (valid login → Dashboard, wrong password → error)।
  3. Non-Functional: কাজটা কতটা ভালোভাবে করবে (৩ সেকেন্ড load, masked password, Chrome ও mobile)।
  4. Non-Functional লাইনে সবসময় measurable সংখ্যা বা clear rule দরকার।
- **Visual Need:** none (coded 2-panel comparison with Lucide `CheckCircle2` & `ShieldCheck` + target badge)
- **Form check:** `shape=two sides; form=split; why=two parallel halves of the same Login requirement`
- **Notes:** Keep it strictly on reading requirement lines — do not re-teach M01 V06 testing types.

---

### Phase 2: Hunting Gaps & Reading User Stories (Gap ধরা ও User Story)

**Slide 04: `Matrix2x2` — Finding Unclear & Missing Details**
- **Eyebrow:** Reading Docs Like a QA
- **Title:** Unclear আর Missing কথা ধরার <span class="hl">৪টা চেক</span>
- **Subtitle (BN):** Vague শব্দ দেখলেই থেমে প্রশ্ন করো
- **Content:**
  - Top quote strip (highlighted red-flag words): `"Log in quickly with a strong password. Too many wrong tries should lock the account and show a clear error."`
  - 4 cards (1 per step):
    1. **Red-Flag Words** — `quickly`, `strong`, `too many`, `clear` — সংখ্যা কই?
    2. **Error Path** — Empty field বা unregistered email হলে কী হবে?
    3. **Boundary** — Password কত অক্ষর? কতবার ভুলে lock?
    4. **After-State** — কতক্ষণ lock? Unlock কীভাবে হবে?
  - Footer chip: Requirement-এ না থাকলে সাথে সাথে bug না — আগে question।
- **Steps:** 4
- **Script Beats:**
  1. Raw Login requirement-এ লুকানো ঝামেলা ধরতে QA ৪টা চেক চালায়।
  2. Red-flag words: `quickly`, `strong`, `too many`, `clear` — কোনো সংখ্যা নেই।
  3. Error path: field ফাঁকা বা unregistered email হলে কী হবে?
  4. Boundary & After-state: limit কত, আর lock-এর পর unlock কীভাবে?
  5. না লেখা থাকলে সাথে সাথে bug না — আগে team-কে question।
- **Visual Need:** none (coded 2x2 lens cards + highlighted quote strip, Lucide `Search`, `AlertTriangle`, `SlidersHorizontal`, `RotateCcw`)
- **Form check:** `shape=equal independent items; form=cards (2x2 grid); why=four independent checks applied to the same vague requirement, no fixed order`
- **Notes:** Point at the highlighted red-flag words on top as you step through each of the 4 lenses.

**Slide 05: `ConceptSplit` — Anatomy of a User Story**
- **Closest fit:** `ConceptSplit`. Missing: SVG branching curves connecting the single left User Story root card to the 3 right-hand part cards (`As a`, `I want`, `So that`).
- **Eyebrow:** Agile Requirement Format
- **Title:** User Story-র <span class="hl">৩টা সহজ ভাগ</span>
- **Subtitle (BN):** User-এর চোখ দিয়ে লেখা ছোট requirement
- **Content:**
  - Root card (left): **Login User Story** (`As a ... I want ... So that ...`)
  - 3 connected branches (right, 1 per step):
    1. **`As a` (কে?)** — `registered user` (guest বা admin না)
    2. **`I want` (কী?)** — `log in with email & password`
    3. **`So that` (কেন?)** — `safely access my dashboard` (safety জরুরি!)
- **Steps:** 3
- **Script Beats:**
  1. Agile team-এ লম্বা ৫০ পেজের doc-এর বদলে আসে ছোট্ট User Story।
  2. `As a` বলে কে use করবে: registered user (guest বা admin না)।
  3. `I want` বলে কী কাজ করবে: email আর password দিয়ে log in।
  4. `So that` বলে কেন করবে: safely dashboard-এ ঢোকা — এখান থেকেই বোঝা যায় safety জরুরি।
- **Visual Need:** none (coded SVG branching tree — 1 root card + 3 cubic-Bézier branches)
- **Form check:** `shape=breakdown or parts of one thing; form=tree or branching diagram; why=one Login User Story splits cleanly into Role, Action, and Value`
- **Notes:** Emphasize `So that` — beginners often skip it, but it tells QA what matters most (safety).

**Slide 06: `ComparisonSplit` — User Story vs Acceptance Criteria (AC)**
- **Eyebrow:** Big Picture vs Exact Checklist
- **Title:** User Story বনাম <span class="hl">Acceptance Criteria</span>
- **Subtitle (BN):** Feature কখন "Done" বলা যাবে তার exact checklist
- **Content:**
  - Step 1 (Left): **User Story** — শুধু বড় ছবি (কে, কী, কেন); exact rule থাকে না।
  - Step 2 (Right): **Acceptance Criteria (AC)** — কখন "Done" বা "Pass" হবে তার testable checklist। 3 QA checks chips: Pass/Fail বলা যায়? · Negative case আছে? · Exact সংখ্যা আছে?
- **Steps:** 2
- **Script Beats:**
  1. শুধু User Story পড়ে test করা যায় না — ওটা শুধু বড় ছবি।
  2. নিচে থাকে Acceptance Criteria (AC) — feature কখন Done/Pass হবে তার testable checklist।
  3. *(Slow, by mouth — Junior interview callout)* User Story বলে কে, কী, কেন; AC বলে কখন Done বলা যাবে।
  4. QA-এর ৩ চেক: Pass/Fail বলা যায়? Negative case আছে? Exact সংখ্যা আছে?
- **Visual Need:** analogy scene (`d07_s06_1.png` — wide horizon telescope view vs crisp Login checklist shield)
- **Form check:** `shape=two sides; form=split; why=contrasts high-level User Story against testable Acceptance Criteria`
- **Notes:** Slow down slightly on the Junior QA interview distinction (spoken by mouth, not turned into a separate Q&A slide).

**Slide 07: `ProcessLane` — Given-When-Then (BDD Format)**
- **Eyebrow:** Clean AC Format
- **Title:** <span class="hl">Given – When – Then</span> দিয়ে Clear AC
- **Subtitle (BN):** শুরুর অবস্থা → কাজ → চোখে দেখা result
- **Content:**
  - 3 sequential lane cards with drawn arrows (1 per step):
    1. **`Given` (শুরুর অবস্থা)** — `rahim@test.com` আগেই ৪ বার ভুল password দিয়েছে
    2. **`When` (User-এর কাজ)** — 5th বার `Wrong@999` দিয়ে Login click করে
    3. **`Then` (চোখে দেখা Result)** — Account ১৫ মিনিট lock হয় + `And` `"Account locked. Try again in 15 minutes."` দেখায়
  - Footer chip: শুধু automation না — manual QA-র সেরা checklist (`Then` কখনো vague না)
- **Steps:** 3
- **Script Beats:**
  1. Acceptance Criteria লেখার সবচেয়ে clean format হলো Given-When-Then।
  2. `Given`: শুরুর অবস্থা (`rahim@test.com` আগেই ৪ বার ভুল দিয়েছে)।
  3. `When`: user-এর কাজ (5th বার `Wrong@999` দিয়ে Login click)।
  4. `Then` (+ `And`): চোখে দেখা result (১৫ মিনিট lock + exact message)।
  5. Manual QA-র জন্যও সেরা, আর interview-তে এই Login example-টাই দিও।
- **Visual Need:** none (coded ProcessLane of 3 cards with SVG arrows + `And` pill)
- **Form check:** `shape=ordered steps, each with a note; form=lane of 3; why=Given -> When -> Then is strictly sequential (state -> action -> outcome)`
- **Notes:** Point out how `And` adds a second observable check cleanly under `Then`.

---

### Phase 3: Walkthrough & Recap (হাতে-কলমে Analysis ও ঝালাই)

**Slide 08: `BugReportMonospace` — Walkthrough 1: Sample User Story US-101**
- **Closest fit:** `BugReportMonospace`. Missing: renders a Jira User Story + Draft AC card with glowing right-side gap callout markers linked to each draft AC line (instead of a Bug Expected-vs-Actual report).
- **Eyebrow:** Walkthrough · Part 1
- **Title:** Sample Story <span class="hl">US-101</span>-এ কোথায় Gap?
- **Subtitle (BN):** PO-র দেওয়া ৩টা Draft AC পড়ে vague জায়গাগুলো ধরি
- **Content:**
  - Ticket header: `US-101` · *"As a registered user, I want to log in with my email and password, so that I can access my account safely."*
  - 3 Draft AC lines with step-revealed gap markers:
    1. `AC 1:` Valid email & password → Dashboard → Gap: Empty field / uppercase email বলা নেই!
    2. `AC 2:` Wrong password → shows an error message → Gap: Exact text কী দেখাবে?
    3. `AC 3:` Too many failed tries → locks the account → Gap: কতবার, কতক্ষণ, unlock কীভাবে?
- **Steps:** 3
- **Script Beats:**
  1. চলো Tanvir-এর সাথে sample User Story `US-101` হাতে-কলমে analyze করি।
  2. AC 1 ঠিক আছে, কিন্তু empty field বা uppercase email নিয়ে কিছু বলা নেই।
  3. AC 2 বলছে error message দেখাবে — কিন্তু exact text কী, বলা নেই!
  4. AC 3 বলছে too many failed tries → lock — কতবার, কতক্ষণ, unlock কীভাবে, কিছুই নেই!
- **Visual Need:** none (coded Jira User Story ticket mock with glowing annotated gap callouts)
- **Form check:** `shape=A maps to B (draft AC lines map to hidden gaps); form=annotated ticket card with markers; why=students need to read the exact sample story and see where the gaps hide`
- **Notes:** Walk line-by-line on the slide itself (slide-first demo — no external browser or app).

**Slide 09: `ThreeColumn` — Walkthrough 2: 5 Questions Tanvir Asks the Team**
- **Closest fit:** `ThreeColumn`. Missing: renders 5 clean horizontal rows (`Q1`–`Q5`) paired with stakeholder pills (`PO` / `Designer` / `Dev`) and a bottom Golden Rule banner rather than 3 vertical columns.
- **Eyebrow:** Walkthrough · Part 2
- **Title:** Team-কে করার <span class="hl">৫টা Sharp প্রশ্ন</span>
- **Subtitle (BN):** সঠিক মানুষকে জিজ্ঞেস করো, উত্তর ticket-এ লিখে রাখো
- **Content:**
  - 5 rows (1 per step):
    1. **Q1:** `"Too many"` = ঠিক কতবার (৩ না ৫), আর পরপর? · Tag: `PO`
    2. **Q2:** কতক্ষণ lock থাকবে, আর unlock কীভাবে? · Tag: `PO`
    3. **Q3:** Wrong password-এ exact error text কী? · Tag: `PO · Designer`
    4. **Q4:** Empty field, `RAHIM@TEST.COM`, বা শেষে space দিলে কী হবে? · Tag: `PO · Dev`
    5. **Q5:** Lock অবস্থায় সঠিক `Pass@123` দিলে কি lock-ই থাকবে? · Tag: `PO · Dev`
  - Footer Golden Rule chip: Guess না — **Requirement Analysis Notes** ও Jira ticket-এ উত্তর লিখে রাখো।
- **Steps:** 5
- **Script Beats:**
  1. Q1 (PO): "Too many" মানে ঠিক কতবার—৩ না ৫, আর পরপর?
  2. Q2 (PO): কতক্ষণ lock থাকবে, আর unlock কীভাবে হবে?
  3. Q3 (PO/Designer): Wrong password-এ exact error text কী দেখাবে?
  4. Q4 (PO/Dev): Field ফাঁকা, uppercase email, বা শেষে space দিলে কী হবে?
  5. Q5 (PO/Dev): Lock অবস্থায় সঠিক `Pass@123` দিলে কী হবে? + Golden Rule (ticket-এ লিখে রাখো)।
- **Visual Need:** none (coded 5-row numbered checklist with Lucide `HelpCircle` / stakeholder pills)
- **Form check:** `shape=equal independent items; form=cards (5 numbered question rows); why=five parallel team questions, each paired with who to ask`
- **Notes:** Say the golden rule slowly at the end — it directly answers the Junior QA interview question on unclear requirements.

**Slide 10: `RecapGrid` — ঝালাই (Recap)**
- **Eyebrow:** Recap · Key Takeaways
- **Title:** ৪টা কথা <span class="hl">মনে রাখো</span>
- **Subtitle (BN):** Tanvir-এর Login journey থেকে আজকের ঝালাই
- **Content:**
  - 4 cards (autoplay):
    1. **Read Early** — Shift-Left: code-এর আগেই doc চেক করো
    2. **Hunt Gaps** — Vague words, error path, boundary, after-state
    3. **Story + AC** — `As a / I want / So that` + `Given / When / Then`
    4. **Ask & Write Down** — সঠিক মানুষকে প্রশ্ন, উত্তর ticket-এ লেখো
  - Punchline: "Requirement clear হলে অর্ধেক bug code-এর আগেই আটকানো যায়।" *(No next-video teaser per AGENTS rule 12.)*
- **Steps:** 0 (autoplay)
- **Script Beats:**
  1. এক: Read Early — Shift-Left mindset নিয়ে code-এর আগেই doc চেক।
  2. দুই: Hunt Gaps — vague words, error path, boundary, after-state।
  3. তিন: User Story + Given-When-Then AC।
  4. চার: Ask & Write Down — confirmed উত্তর ticket-এ লিখে রাখা।
- **Visual Need:** none (coded RecapGrid with 4 cards + punchline)
- **Form check:** `shape=equal independent items; form=cards; why=recap stays simple`
- **Notes:** End crisply on the punchline — do not tease M02 V02.

---

## 3. Assumptions
- Running example values (`rahim@test.com`, `Pass@123`, `Wrong@999`, 5 consecutive failed attempts → 15 minutes lock, `"Account locked. Try again in 15 minutes."`, 3 seconds load target) are teaching demo values consistent with M01 V06 and the course demo app.
- Sample ticket ID `US-101` is a hypothetical demo ID for the walkthrough.
- Practical break is `none` (all walkthrough steps are presented directly inside Slides 08–09 per AGENTS rule 11).
- No unverified percentages (such as "56% of bugs") are included anywhere in the script or slides.
