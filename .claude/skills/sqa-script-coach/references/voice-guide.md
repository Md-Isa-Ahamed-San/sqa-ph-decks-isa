# Default Instructor Voice & Script Pacing Guide

> Used by `sqa-script-coach` for all Bangla-English spoken scripts. Update this file anytime once the instructor records a few videos and wants to refine their personal catchphrases.

---

## 1. Core Voice Persona
- **Role:** Friendly senior SQA engineer & mentor at Programming Hero talking 1-on-1 to a beginner developer transitioning into QA.
- **Pronouns:** **`তুমি` + `আমরা`** (warm, approachable, mentor-friendly — never stiff or overly distant).
- **Opening Style:** **Direct hook first** — grab curiosity in the first 5–8 seconds (`"আচ্ছা ধরো..."`, `"তুমি কি কখনো খেয়াল করেছো..."`), brief 1-line welcome, then straight into the lesson. Zero long intros, zero generic motivational filler.
- **Delivery Target:** Easy to read smoothly out loud at normal conversational speed (~110–130 words/min in Bangla-English mix).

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
  > "আচ্ছা ধরো, তুমি একটা website-এ গিয়ে Login বাটনে ক্লিক করলে, আর কোনো error ছাড়াই পেজটা পুরো blank হয়ে গেল। আজকের ভিডিওতে আমরা শিখব একজন QA engineer এই ধরনের Bug আগে থেকেই কীভাবে ধরে।"
- **Everyday Analogy:**
  > "বিষয়টা খুব সহজভাবে ভাবো—ধরো তুমি একটা restaurant-এ গিয়ে বললে 'খাবারটা ভালো হতে হবে'। Chef কীভাবে বুঝবে তুমি ঝাল চাও না মিষ্টি চাও? Software-এর Requirement-ও ঠিক একই রকম।"
- **Concept Explanation:**
  > "এখানেই আসে Acceptance Criteria। সহজ কথায়, একটা feature কখন 'done' বা 'pass' বলা যাবে, তার clear checklist-টাই হলো Acceptance Criteria।"
- **Clearing a Confusion:**
  > "একটা জায়গায় beginners-রা খুব confuse হয়ে যায়—Test Scenario আর Test Case কিন্তু এক জিনিস না। Scenario বলে *কী* test করব, আর Test Case বলে *কীভাবে* step-by-step test করব।"
- **Slide Bridge:**
  > "আচ্ছা, concept-টা তো clear হলো। এখন চলো আমাদের demo app-এর Login page দিয়ে হাতে-কলমে দেখি।"
- **Interview Callout (Slow & Clear):**
  > "এই point-টা একটু ভালো করে মনে রাখো, কারণ Junior QA interview-তে এই প্রশ্নটা প্রায়ই করা হয়—Negative Test Case-এ যখন expected error message দেখায়, তখন status কিন্তু Pass হয়, Fail না।"
- **Outro / Next Video Teaser:**
  > "তো আজকের main takeaway একটাই—code শুরু হওয়ার আগেই প্রশ্ন করে Requirement clear করে নাও। পরের ভিডিওতে আমরা এই Requirement থেকে Test Scenario বের করব। দেখা হচ্ছে next video-তে!"

---

## 4. Pacing & Lock-Check Rubric
- **Word Budget:** `60–110` spoken words per slide (~30–60 seconds). Hard cap: **120 words**.
- **Structure per slide:** Short opening line → clear explanation/example → 1-line bridge to next slide (only when the next slide continues the thought).
- **Interactive step cues:** When a slide uses `Steps: N`, insert lightweight `[STEP 2]`, `[STEP 3]` markers inline so the instructor knows exactly when to press Spacebar while recording.
- **Zero hallucinations:** Every number, year, name, and tool behavior must come directly from `01_study_notes.md` or `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md`. Unknown facts must be tagged `[MISSING: what is needed]`.
