# Default Instructor Voice & Script Pacing Guide

> Used by `sqa-script-coach` for all Bangla-English spoken scripts. Update this file anytime once the instructor records a few videos and wants to refine their personal catchphrases.

---

## 1. Core Voice Persona — Teacher's Speaking Style
- **Role:** An experienced SQA instructor standing in a classroom, explaining to students face to face. You are **not** writing documentation, a textbook translation, or a list of instructions.
- **Pronouns:** **`আপনি / আপনারা`** for the students, **`আমরা`** when teacher and students learn or do something together. Never `তুমি`.
- **Explain, don't command (most important rule):** Never write a bare order like "নতুন Test Case যোগ করো"। Explain what to do **and why** — the reason or what goes wrong if you skip it.
  - ❌ `Add: নতুন feature এলে বা production-এ নতুন bug ধরা পড়লে নতুন Test Case যোগ করো।`
  - ✅ `দুই নম্বর হলো Add। App-এ নতুন কোনো Feature এলে, সেটা check করার জন্য নতুন Test Case লাগবে। আবার ধরুন, production-এ একটা bug ধরা পড়ল—email-এর শেষে একটা space থাকলে login হচ্ছে না। এই bug-এর জন্যও একটা নতুন Test Case লিখে রাখতে হবে, যাতে পরের release-এ একই bug আবার ফিরে না আসে।`
  - ❌ Documentation style: `Regression Testing: নতুন পরিবর্তনের কারণে পুরোনো Functionality নষ্ট হয়েছে কি না পরীক্ষা করা।`
  - ✅ Teaching style: `ধরুন, আপনাদের app-এ নতুন একটা Feature যোগ করা হলো। এখন এই নতুন Feature-এর কারণে আগের কোনো Functionality ভেঙে গেল কি না, সেটাও check করতে হবে। এই ধরনের Testing-কে আমরা Regression Testing বলি।`
- **Teacher phrases (use naturally, max 1–2 per slide, never the same opener twice in a row):** `ধরুন` (practical example), `খেয়াল করবেন` (highlight), `মনে রাখবেন` / `আপনাদের মনে রাখতে হবে` (key rule), `এবার বিষয়টা একটু বুঝে নেওয়া যাক` (new idea), `কেন?` / `না করলে কী হবে?` (lead into the reason).
- **Keep the concrete details:** every example, name, value, ID and the running story/character from the notes stays. Teaching tone adds the *why*; it never replaces a concrete example with a vague one ("নতুন কোনো Bug").
- **Don't pad:** a definition that is already clear stays short. Add the "why" where the script tells students to *do* something.
- **Opening Style:** **Direct hook first** — grab curiosity in the first 5–8 seconds (`"আচ্ছা ধরুন..."`, `"আপনারা কি কখনো খেয়াল করেছেন..."`), then straight into the lesson. Zero long intros, zero generic motivational filler.
- **Delivery Target:** Easy to read smoothly out loud at normal conversational speed (~110–130 words/min in Bangla-English mix).
- **Easy words still win:** the teacher tone never brings back bookish words. If a teacher phrase and §2 conflict, §2 wins (say `check`, not `পরীক্ষা করা`; `Software`, not `সফটওয়্যার`).

---

## 2. Language Rules (Strict)
1. **Technical SQA terms ALWAYS stay in English** — never translate terms like `Requirement`, `Acceptance Criteria`, `Test Scenario`, `Test Case`, `Bug`, `Defect`, `Regression`, `Retesting`, `Severity`, `Priority`, `DevTools`, `Endpoint`, `Payload`, `Status Code`, `Locator`, `Assertion`, `CI/CD`.
2. **Everyday conversational Bangla only** for explanations — write how people actually talk in Dhaka/Bangladesh, not newspaper/textbook Bangla.
3. **Avoid heavy/bookish Bangla words:**
   - Avoid: `উন্নত সংস্করণ`, `ব্যবহৃত`, `সর্বোচ্চ`, `একাধিক`, `নির্দিষ্ট`, `অসুবিধা`, `সমাধান`, `পরিবর্তে`, `পরিমার্জনযোগ্য`, `অনিবন্ধিত`, `প্রত্যাশিত ফলাফল` (in spoken script).
   - Prefer: `updated version`, `use হয়`, `max / সবচেয়ে বেশি`, `একটার বেশি / অনেকগুলো`, `exact / fixed`, `problem / ঝামেলা`, `solution / fix`, `বদলে`, `Expected Result`.
   - **Also avoid (added after the V06 review):** `প্রত্যাশিত`, `সিদ্ধান্ত`, `ঝুঁকি`, `যাচাই`, `সাধারণত`, `সংক্ষেপে`, `গুরুত্বপূর্ণ`, `পরিবর্তন`, `উদাহরণ`, `পদ্ধতি`, `ধারণা`, `অস্পষ্ট`, `পূরণ হওয়া`, `শর্ত`, `সীমা`, `সংজ্ঞা`, `বিচারবুদ্ধি`, `একঘেয়ে`, `হুবহু`, `পরিকল্পিত কৌতূহল`, `উঁচু স্তরের`, `নকল`, `দুর্বলতা`.
   - **Prefer:** `expect`, `decision`, `risk`, `check`, `usually`, `short-এ`, `important`, `change`, `example`, `way / idea`, `clear না`, `মেলে / মিললে`, `condition`, `limit`, `meaning`, `judgment`, `বোরিং`, `একই steps, একই data`, `plan করে ঘুরে দেখা`, `high-level`, `fake`, `vulnerability`.
   - **Ordinals:** say `5th / 6th` or `এক নম্বর / দুই নম্বর`, not `পঞ্চম / ষষ্ঠ / দ্বিতীয় / তৃতীয়`.
   - **2–3 easy words beat 1 bookish word.** Example: not "stress মানে সীমার বেশি চাপ", but "stress মানে expect-এর চেয়ে অনেক বেশি user এলে app কতটা pressure নিতে পারে"।
   - **Final check before locking a script:** read it aloud as if talking to a 15–16 year old. If a Bangla word would not be said in normal conversation, replace it.
4. **Punctuation:** Use complete Bangla spelling and `।` at the end of Bangla sentences. Use `—` or `,` to mark natural breathing pauses for mic recording.

---

## 3. Spoken Calibration Examples (Reference Tone)

- **Direct Hook Opening:**
  > "আচ্ছা ধরুন, আপনি একটা website-এ গিয়ে Login বাটনে click করলেন, আর কোনো error ছাড়াই page-টা পুরো blank হয়ে গেল। আজকের video-তে আমরা দেখব, একজন QA engineer এই ধরনের Bug আগে থেকেই কীভাবে ধরে।"
- **Everyday Analogy:**
  > "বিষয়টা খুব সহজভাবে ভাবুন—ধরুন আপনি একটা restaurant-এ গিয়ে বললেন 'খাবারটা ভালো হতে হবে'। Chef কীভাবে বুঝবে আপনি ঝাল চান না মিষ্টি চান? Software-এর Requirement-ও ঠিক একই রকম।"
- **Concept Explanation:**
  > "এখানেই আসে Acceptance Criteria। সহজ কথায়, একটা feature কখন 'done' বা 'pass' বলা যাবে, তার clear checklist-টাই হলো Acceptance Criteria।"
- **Clearing a Confusion:**
  > "এখানে একটা বিষয় খেয়াল করবেন—beginners-রা প্রায়ই Test Scenario আর Test Case গুলিয়ে ফেলে। Scenario বলে *কী* test করব, আর Test Case বলে *কীভাবে* step-by-step test করব।"
- **Telling students what to do (with the why):**
  > "কোনো Feature যদি app থেকে বাদ দেওয়া হয়, তার Test Case-গুলো একেবারে delete করবেন না, `Archived` mark করে রেখে দিন। কারণ পরে কেউ জানতে চাইলে, আগে কী test করা হয়েছিল সেই history-টা আপনার কাছে থাকবে।"
- **Slide Bridge:**
  > "আচ্ছা, concept-টা তো clear হলো। এবার আমাদের demo app-এর Login page দিয়ে হাতে-কলমে দেখা যাক।"
- **Interview Callout (Slow & Clear):**
  > "এই point-টা ভালো করে মনে রাখবেন, কারণ Junior QA interview-তে এই প্রশ্নটা প্রায়ই আসে—Negative Test Case-এ যখন expected error message দেখায়, তখন status কিন্তু Pass হয়, Fail না।"
- **Closing (recap only, no next-video teaser — AGENTS.md rule 12):**
  > "তাহলে আজকের main takeaway একটাই—code শুরু হওয়ার আগেই প্রশ্ন করে Requirement clear করে নিতে হবে, কারণ পরে বদলাতে গেলে সময় আর খরচ দুটোই বেশি লাগে।"

---

## 4. Pacing & Lock-Check Rubric
- **Word Budget:** `80–160` spoken words per slide (~40–80 seconds); explaining the "why" is worth the extra time. Hard cap: **180 words**.
- **Structure per slide:** Short opening line → clear explanation/example → 1-line bridge to next slide (only when the next slide continues the thought).
- **Interactive step cues:** When a slide uses `Steps: N`, insert lightweight `[STEP 2]`, `[STEP 3]` markers inline so the instructor knows exactly when to press Spacebar while recording.
- **Zero hallucinations:** Every number, year, name, and tool behavior must come directly from `01_study_notes.md` or `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md`. Unknown facts must be tagged `[MISSING: what is needed]`.
