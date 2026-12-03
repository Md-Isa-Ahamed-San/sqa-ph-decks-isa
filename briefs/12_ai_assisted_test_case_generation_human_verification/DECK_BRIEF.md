# Deck Brief: AI-Assisted Test Case Generation & Human Verification

## 1. Deck Metadata
- **Video Number:** M02 V06 (Week 1)
- **Module:** Module 02: Test Analysis & Test Case Design Techniques
- **Slug:** `12_ai_assisted_test_case_generation_human_verification` (targeting `src/decks/12_ai_assisted_test_case_generation_human_verification/deck.ts` & `src/components/slides/deck12_ai_test_cases/`)
- **English Title:** AI-Assisted Test Case Generation & Human Verification
- **Bengali Title:** AI দিয়ে Test Case তৈরি ও Human Verification
- **Tags:** `AI Testing`, `Prompt Engineering`, `Hallucination`, `HITL`, `M02 V06`
- **Total Slides:** 10

---

## 2. Slides

### Phase 1: AI Role & Prompt Engineering
**Slide 01: `HeroTitle` — Hook: AI-Assisted Test Case Generation & Human Verification**
- **Eyebrow:** MODULE 02 · VIDEO 06
- **Title:** AI-Assisted Test Cases & <span class="hl">Human Verification</span>
- **Subtitle (BN):** AI আপনার Super-Fast Intern—কিন্তু Sign-Off দেওয়ার আগে Human Check বাধ্যতামূলক
- **Content:**
  - Hero visual (`d12_s01_1.png`) showing fast AI draft cards meeting a QA verification lens
  - 3 agenda chips: `R-C-C-F Prompt` · `Hallucination & Blind Spots` · `4-Step HITL Gate`
- **Steps:** 0 (Autoplay)
- **Script Beats:**
  - Tariq-এর হাতে মাত্র ৩০ মিনিট—Login page-এর Test Case রেডি করতে হবে।
  - Super-fast intern (AI) ১০ সেকেন্ডে ১০টা ঝকঝকে Test Case লিখে দেয়।
  - কিন্তু app-এ না থাকা "Forgot Password" আর ভুল rule (`3` vs `5` attempts) ঢুকে পড়ে।
  - আজ শিখব AI দিয়ে fast draft বানানো এবং Human Verification দিয়ে production-ready করা।
- **Visual Need:** story image (tariq-intern-vs-qa-lens)
- **Form check:** `shape=one centre with parts; form=cards (HeroTitle + 3 agenda chips); why=hero opener stays simple per visual_form_check §4`
- **Notes:** Open with Tariq's super-fast intern hook; keep pacing energetic (~45s).

**Slide 02: `ComparisonSplit` — Generative AI in SQA: Assistant, Not Oracle**
- **Eyebrow:** ROLE OF GENAI IN SQA
- **Title:** Fast Drafting Assistant, <span class="hl">Not a Test Oracle</span>
- **Subtitle (BN):** AI শুধু Draft বানায়—Final Decision নেয় Human QA
- **Content:**
  - Left Panel (Step 1): **Fast Drafting Assistant** — `সেকেন্ডে ৩০+ draft Test Case ও brainstorming idea দেয়`
  - Right Panel (Step 2): **Not a Test Oracle** — `LLM probability দিয়ে guess করে; verify ছাড়া copy-paste করলে fake test ঢোকে`
- **Steps:** 2
- **Script Beats:**
  - Modern SQA-তে AI-এর প্রথম কাজ: fast drafting ও brainstorming।
  - দ্বিতীয় ও সবচেয়ে জরুরি rule: AI কোনো Test Oracle বা final judge না।
  - Verify না করে copy-paste করলে team review-তে পুরো suite reject হয়।
- **Visual Need:** analogy scene (fast-draft-engine-vs-human-judge-scale)
- **Form check:** `shape=two sides; form=Split (ComparisonSplit + image); why=contrasts AI drafting speed vs human oracle responsibility`
- **Notes:** Step 1 reveals Left side; Step 2 reveals Right side.

**Slide 03: `ProcessLane` — The 4-Part QA Prompt Formula (R-C-C-F)**
- **Eyebrow:** PROMPT ENGINEERING FOR QA
- **Title:** The 4-Part Prompt: <span class="hl">R-C-C-F Formula</span>
- **Subtitle (BN):** ভাসা-ভাসা prompt না—এই ৪টা অংশ দিলে clean draft আসবে
- **Content:**
  - Step 1: **1. Role** — `"Act as a Senior QA Engineer"` *(QA-র মতো চিন্তা করানো)*
  - Step 2: **2. Context** — `Page, Fields & Out-of-Scope` *(কী নেই তা না বললে AI নিজে বানাবে)*
  - Step 3: **3. Criteria** — `Exact ACs + EP / BVA` *(কোন technique apply করবে তা বলা)*
  - Step 4: **4. Format** — `Table Columns (TC ID, Steps, Expected)` *(সরাসরি Google Sheets-এ তোলার জন্য)*
- **Steps:** 4
- **Script Beats:**
  - ভাসা-ভাসা prompt দিলে AI-ও ভাসা-ভাসা উত্তর দেয়, তাই R-C-C-F use করুন।
  - Role -> Context (+ out of scope) -> Criteria (AC + EP/BVA) -> Table Format।
- **Visual Need:** none
- **Form check:** `shape=ordered steps; form=Lane (ProcessLane); why=4 sequential building blocks of a structured QA prompt`
- **Notes:** Reveal steps 1 to 4 left-to-right matching each letter of R-C-C-F.

**Slide 04: `ConceptSplit` — Feeding User Stories, AC & Data Privacy**
- **Eyebrow:** GROUNDING & PRIVACY
- **Title:** User Stories, AC & <span class="hl">Shadow AI Rules</span>
- **Subtitle (BN):** Exact AC দিন, কিন্তু Public AI-তে Real Data কখনোই না
- **Content:**
  - Left Card (Step 1): **Sanitized Login Story & AC-1..AC-3** — `rahim@test.com / Pass@123 · AC-1 Dashboard · AC-2 Error · AC-3 5 failed attempts = 15-min lock`
  - Right Card 1 (Step 2): **No Confidential / Real PII** — `Real spec, API key বা customer data দিলে Shadow AI data leak হয়`
  - Right Card 2 (Step 3): **Dummy Data + Strict Constraint** — `সবসময় dummy data + "Strictly follow ACs, do not invent features"`
- **Steps:** 3
- **Script Beats:**
  - Login-এর AC-1..AC-3 পরিষ্কারভাবে prompt-এ দিন।
  - Public AI-তে real user data বা API key দেবেন না (Shadow AI risk)।
  - Dummy data (`rahim@test.com`) + strict "do not invent" constraint দিন।
- **Visual Need:** none
- **Form check:** `shape=equal independent items; form=cards (ConceptSplit); why=sanitized AC card paired with independent privacy guardrails`
- **Notes:** Emphasize the Shadow AI privacy rule clearly for beginners.

---

### Phase 2: Spotting AI Flaws & Human Verification
**Slide 05: `ThreeColumn` — Spotting AI Hallucinations (3 Red Flags)**
- **Eyebrow:** HALLUCINATION CONTROL
- **Title:** 3 Types of <span class="hl">AI Hallucinations</span>
- **Subtitle (BN):** দেখতে professional, কিন্তু বাস্তবে App বা AC-তে নেই
- **Content:**
  - Visual (`d12_s05_1.png`) showing scanner beam exposing 3 flawed cards
  - Card 1 (Step 1): **Phantom UI** — `App-এ নেই এমন button বা flow (যেমন "Forgot Password")`
  - Card 2 (Step 2): **Invented Rule** — `AC-র সংখ্যা বদলে ফেলা (5 attempts → 3 attempts)`
  - Card 3 (Step 3): **Flawed Oracle** — `ভুল Expected Result ("Page reloads silently")`
- **Steps:** 3
- **Script Beats:**
  - AI Hallucination দেখতে confident লাগে, কিন্তু বাস্তবে app-এ নেই।
  - এক: Phantom UI ("Forgot Password"); দুই: Invented Rule (`3` vs `5`); তিন: Flawed Oracle।
- **Visual Need:** process image (scanner-exposing-three-hallucinations)
- **Form check:** `shape=breakdown or parts; form=cards (ThreeColumn) + process image; why=3 distinct hallucination types exposed by scanning`
- **Notes:** Point to each flagged card in sync with Steps 1–3.

**Slide 06: `Matrix2x2` — AI Blind Spots & Missing Edge Cases**
- **Eyebrow:** WHAT AI FORGETS
- **Title:** 4 Common <span class="hl">AI Blind Spots</span>
- **Subtitle (BN):** AI যে ৪টা জরুরি Edge Case প্রায়ই বাদ দিয়ে দেয়
- **Content:**
  - Q1 (Step 1): **Exact BVA Edges** — `5th attempt লেখে, কিন্তু 4th attempt (No Lock) মিস করে`
  - Q2 (Step 2): **Locked State Interaction** — `Lock অবস্থায় valid Pass@123 দিলেও blocked থাকা চাই`
  - Q3 (Step 3): **Error Masking** — `Invalid email + wrong pass একসাথে দিয়ে bug ঢেকে ফেলে`
  - Q4 (Step 4): **Spaces & Empty Inputs** — `" rahim@test.com "` বা `""` (empty) প্রায়ই ভুলে যায়`
- **Steps:** 4
- **Script Beats:**
  - AI শুধু ভুল বানায় না, দরকারি edge case বাদও দেয়।
  - 4th failed attempt BVA, locked state login, Error Masking, আর spaces/empty।
- **Visual Need:** none
- **Form check:** `shape=equal independent items; form=cards (Matrix2x2); why=4 independent blind-spot categories AI routinely omits`
- **Notes:** Link back to EP/BVA & Error Masking from M02 V04.

**Slide 07: `ProcessLane` — Human-in-the-Loop (HITL): 4-Step QA Gate**
- **Eyebrow:** HUMAN-IN-THE-LOOP (HITL)
- **Title:** The 4-Step <span class="hl">HITL Verification Gate</span>
- **Subtitle (BN):** AI Draft থেকে Production-Ready Suite বানানোর ৪ ধাপ
- **Content:**
  - Step 1: **1. Align with AC** — `Phantom UI ও wrong rule (hallucination) delete করুন`
  - Step 2: **2. Fix Data & Oracles** — `Dummy data (rahim@test.com) ও exact error বসান`
  - Step 3: **3. Add BVA & Gaps** — `Duplicate বাদ, mixed invalid আলাদা, 4th attempt যোগ`
  - Step 4: **4. Standardize & Trace** — `TC ID, Priority (High/Med) ও AC tag বসান`
- **Steps:** 4
- **Script Beats:**
  - Tariq intern-এর draft ঠিক করে ৪ ধাপের HITL Gate দিয়ে।
  - Align AC → Fix Data & Oracles → Add BVA & Gaps → Standardize & Trace।
- **Visual Need:** none
- **Form check:** `shape=ordered steps; form=Lane (ProcessLane); why=4 sequential verification gates before test suite sign-off`
- **Notes:** Emphasize that Step 3 is where QA domain skill shines.

---

### Phase 3: Walkthrough & Recap
**Slide 08: `ConceptSplit` — Walkthrough 1: Prompt & Raw AI Draft Flaws**
- **Eyebrow:** WALKTHROUGH · STEP 1 & 2
- **Title:** Login Prompt → <span class="hl">Spotting 3 Raw Flaws</span>
- **Subtitle (BN):** Sanitized R-C-C-F Prompt আর Raw AI Draft-এ ধরা পড়া ৩টা ভুল
- **Content:**
  - Left Card (Step 1): **Sanitized R-C-C-F Prompt** — `Login (Email, Pass, Login btn) · No Forgot Password · AC-1..3 (5 attempts = 15m lock)`
  - Right Diagnostic List (Steps 2–3):
    - Step 2: `AI-TC-03` ("Click Forgot Password") → **Phantom UI [DELETE]**
    - Step 3: `AI-TC-04` ("3 failed attempts") → **Wrong Rule [FIX → 5]** · *Missing 4th attempt & locked-state login* → **Blind Spot [ADD]**
- **Steps:** 3
- **Script Beats:**
  - বাঁ দিকে sanitized R-C-C-F prompt; ডান দিকে AI-এর raw draft।
  - Step 2: `AI-TC-03` Forgot Password = Phantom UI, DELETE।
  - Step 3: `AI-TC-04` `3 vs 5` = FIX, আর missing 4th attempt + locked login = ADD।
- **Visual Need:** none
- **Form check:** `shape=two sides; form=cards (ConceptSplit); why=compares structured prompt input against flagged raw AI draft items`
- **Notes:** Slide-first walkthrough — no external browser or app switch.

**Slide 09: `BugReportMonospace` — Walkthrough 2: Production-Ready Login Suite**
- **Eyebrow:** WALKTHROUGH · STEP 3
- **Title:** Refined & Verified <span class="hl">6-Case Login Suite</span>
- **Subtitle (BN):** HITL Gate পার হয়ে Production-Ready Test Cases (`rahim@test.com`)
- **Content:**
  - Full-width Google-Sheets-style table (`TC ID | Title | Priority | Test Data | Expected Result | AC`):
    - Step 1: `TC-LOG-01` (Valid Login, High, AC-1), `TC-LOG-02` (Wrong Pass, High, AC-2), `TC-LOG-03` (Unregistered Email, Med, AC-2)
    - Step 2: `TC-LOG-04` (4th Failed Attempt BVA, High, AC-3 → Error, NOT locked), `TC-LOG-05` (5th Attempt Lockout, High, AC-3 → Locked 15m)
    - Step 3: `TC-LOG-06` (Valid Login While Locked, High, AC-3 → Blocked)
- **Steps:** 3
- **Script Beats:**
  - Step 1: Core `TC-LOG-01`..`03` (AC-1 ও AC-2)।
  - Step 2: আমাদের যোগ করা BVA edge `TC-LOG-04` (4th = No Lock) ও `TC-LOG-05` (5th = Lock)।
  - Step 3: `TC-LOG-06`—lock অবস্থায় valid `Pass@123` দিলেও blocked থাকবে।
- **Visual Need:** none
- **Closest fit:** `BugReportMonospace` — used as a full-width traceable Test Case Sheet table (same monospace/sheet aesthetic, 6 rows × 6 cols).
- **Form check:** `shape=A maps to B; form=table with links (AC traceability); why=6 production-ready test cases mapped to AC-1..AC-3`
- **Notes:** Ensure all table cells are ≥ 18px and fit cleanly inside `y: 195–940`.

**Slide 10: `RecapGrid` — ঝালাই (Recap)**
- **Eyebrow:** SUMMARY
- **Title:** আজকের <span class="hl">ঝালাই (Recap)</span>
- **Subtitle (BN):** Tariq-এর Super-Fast Intern থেকে ৪টা মূল কথা
- **Content:**
  - Card 1: **Assistant, Not Oracle** — `AI শুধু fast draft দেয়; verify ছাড়া copy-paste নয়`
  - Card 2: **R-C-C-F + Privacy** — `Role, Context, Criteria, Format দিন; শুধু dummy data`
  - Card 3: **Hallucinations & Blind Spots** — `Phantom UI, 3 vs 5 rule, আর BVA edge নিজে ধরুন`
  - Card 4: **4-Step HITL Gate** — `Align AC → Fix Data → Add BVA → ID & Priority`
  - Punchline: `"AI দেয় speed, কিন্তু Test Suite-এর quality-র মালিক আপনি।"`
- **Steps:** 0 (Autoplay)
- **Script Beats:**
  - 4 takeaways recapped cleanly; zero next-video teaser.
- **Visual Need:** none
- **Form check:** `shape=equal independent items; form=cards (RecapGrid); why=recap slide stays simple per visual_form_check §4`
- **Notes:** End cleanly with the recap punchline (AGENTS rule 12).

---

## 3. Assumptions
- Running example anchored to Login (`rahim@test.com` / `Pass@123`, 5 failed attempts = 15-min lockout) per prompt defaults.
- Practical break = `none` (slide-first demos per AGENTS rule 11).
- Zero next-video teaser per AGENTS rule 12.
