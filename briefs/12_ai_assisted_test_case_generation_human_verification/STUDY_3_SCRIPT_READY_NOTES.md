# M02 V06 — Script-Ready Notes (Single Source of Truth for Stage 2)

> **Rule:** Stage 2 (`SCRIPT_PLAN.md` & `LOCKED_SCRIPT.md`) may ONLY use facts, definitions, values, and examples present in this file. Everything here is verified against `STUDY_1_DEEP_DIVE.md`, `STUDY_2_TEACHING_PACK.md`, and web search.

---

## 1. Chosen Story & Running Example
- **Character:** **Tariq** (একজন Junior QA) এবং তার **Super-Fast Intern (AI)**।
  - Tariq-কে ৩০ মিনিটে Login-এর Test Case রেডি করতে হবে। তার super-fast intern ১০ সেকেন্ডে ১০টা ঝকঝকে Test Case লিখে দেয়। কিন্তু Tariq পড়ে দেখে intern নিজের মন থেকে `"Forgot Password"`-এর test লিখেছে (app-এ নেই), `5 failed attempts`-কে `3` লিখেছে, আর 4th failed attempt-এর boundary মিস করেছে। তাই intern fast draft দেয়, কিন্তু final sign-off দেওয়ার আগে Tariq-কেই প্রতিটা line verify করতে হয়।
- **Running Example:** Course Demo Web App — **Login Flow**
  - Fields on page: Email field, Password field, Login button only (Out of scope: Forgot Password, Social Login).
  - Valid credentials: `rahim@test.com` / `Pass@123`
  - Acceptance Criteria:
    - **AC-1:** Valid email (`rahim@test.com`) + valid password (`Pass@123`) → redirect to Dashboard.
    - **AC-2:** Invalid email or wrong password → show `"Invalid email or password"`.
    - **AC-3:** **5 consecutive failed attempts** → lock account for **15 minutes** and show `"Account locked for 15 minutes"`.

---

## 2. Core Definitions & Rules (Verified)
- **Generative AI in SQA:** একটি **fast drafting assistant / force multiplier**, কোনো **Test Oracle** বা final judge না। AI শুধু draft বানায়; human QA verify করে final suite বানায় (ISTQB CT-GenAI)।
- **4-Part QA Prompt Formula (R-C-C-F):**
  1. **Role:** যেমন `"Act as a Senior QA Engineer"`।
  2. **Context:** কোন app/page, কী কী field আছে, আর কী **out of scope** (যেমন Forgot Password নেই)।
  3. **Criteria & Techniques:** Exact User Story ও Acceptance Criteria + কোন technique apply করবে (Positive, Negative, BVA)।
  4. **Format:** Exact column list (`TC ID | Title | Priority | Test Data | Expected Result`)।
- **Data Privacy (Shadow AI Rule):** Public AI tool-এ কখনোই company-র confidential spec, API key, বা real customer email/password (PII) দেওয়া যাবে না। সবসময় dummy data (`rahim@test.com` / `Pass@123`) use করতে হবে, অথবা company-approved enterprise AI use করতে হবে।
- **3 Types of AI Hallucinations:**
  1. **Phantom UI / Workflows:** App-এ যে button বা feature নেই (যেমন `"Forgot Password"` বা `"Login with Google"`), AI তা নিয়ে Test Case বানিয়ে দেয়।
  2. **Invented / Altered Rules:** AC-র নিয়ম বা সংখ্যা বদলে দেয় (যেমন `5 failed attempts`-এর বদলে `3 failed attempts`)।
  3. **Flawed Test Oracles:** Wrong Expected Result লিখে দেয় (যেমন invalid email-এ error না দেখিয়ে `"Page reloads silently"`)।
- **AI Blind Spots (যা AI প্রায়ই বাদ দেয়):**
  1. **Exact BVA Edges:** 4th failed attempt (lock হওয়ার ঠিক আগে—lock হবে না) বনাম 5th failed attempt (lock হবে)।
  2. **State Interactions:** Lock অবস্থায় valid password (`Pass@123`) দিলেও ঢুকতে দেওয়া যাবে না।
  3. **Invalid Isolation (Error Masking):** AI `invalid email + wrong password` একসাথে মিশিয়ে দেয়; আলাদা করতে হবে।
  4. **Input Trimming / Spaces:** Leading/trailing space (`" rahim@test.com "`) বা empty input `""`।
- **Human-in-the-Loop (HITL) — 4-Step QA Gate:**
  1. **Align with AC:** প্রতিটা case AC-র সাথে মেলান; Phantom UI বা invented rule (hallucination) delete করুন।
  2. **Verify Data & Oracles:** Generic placeholder সরিয়ে real dummy data (`rahim@test.com` / `Pass@123`) ও exact Expected Result বসান।
  3. **Fill Blind Spots & Deduplicate:** Duplicate বাদ দিন, mixed invalid আলাদা করুন, আর missing BVA/state case যোগ করুন।
  4. **Standardize & Trace:** `TC-LOG-01..06` ID, Priority (`High/Medium`), এবং `AC-1..AC-3` tag দিয়ে finalize করুন।

---

## 3. Slide-First Walkthrough Demo Steps
1. **Step 1 — Feed Sanitized R-C-C-F Prompt:** Login-এর Role, Context (no Forgot Password), AC-1..AC-3 (`rahim@test.com` / `Pass@123`, 5 failed attempts = 15-min lock), এবং Table Format।
2. **Step 2 — Spot 3 Flaws in Raw AI Draft:**
   - `AI-TC-03` (`Forgot Password`) → Phantom UI → **DELETE**
   - `AI-TC-04` (`3 failed attempts`) → Wrong Rule (`3` vs `5`) → **FIX to 5**
   - Missing `4th failed attempt` + `Valid login while locked` → Blind Spot → **ADD**
3. **Step 3 — Production-Ready 6-Case Login Suite:**
   - `TC-LOG-01` (High, AC-1): Valid Login (`rahim@test.com` / `Pass@123`) → Dashboard
   - `TC-LOG-02` (High, AC-2): Invalid Password (`Wrong@123`) → `"Invalid email or password"`
   - `TC-LOG-03` (Medium, AC-2): Unregistered Email (`unknown@test.com`) → `"Invalid email or password"`
   - `TC-LOG-04` (High, AC-3): 4th Failed Attempt (BVA) → Error shown, NOT locked
   - `TC-LOG-05` (High, AC-3): 5th Failed Attempt Lockout → Locked for 15 minutes
   - `TC-LOG-06` (High, AC-3): Valid Login While Locked (`Pass@123`) → Blocked until 15 min ends

---

## 4. Chosen Common Mistakes & Junior Interview Rules (Spoken Only, Not Slide-ified)
- **Mistake 1:** AI-এর output একবারও না পড়ে সরাসরি Google Sheets বা Jira-তে copy-paste করা (Shortcut trap)।
- **Mistake 2:** AI ২০টা case দিলেই 100% coverage ভাবা—সংখ্যা বেশি মানেই BVA বা edge case cover হয়েছে তা না।
- **Mistake 3:** Public AI-তে real user data বা company spec paste করা (Shadow AI risk)।
- **Junior Interview Takeaways (cover by mouth):**
  - Interviewer জানতে চায় আপনি AI-কে **drafting assistant** হিসেবে দেখেন কি না, এবং **Hallucination** (যেমন `3` vs `5` attempts) ও **Blind Spots** (যেমন 4th attempt BVA) ধরার জন্য নিজের **Human-in-the-Loop** check কীভাবে চালান।
