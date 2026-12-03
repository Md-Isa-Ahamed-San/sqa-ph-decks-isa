# STUDY 3 — SCRIPT-READY NOTES: M02 V01 — Requirements Analysis & User Stories

> **ONLY source of truth for Stage 2 (`LOCKED_SCRIPT.md`).** Every fact below is verified and traced to `STUDY_1_DEEP_DIVE.md` and `STUDY_2_TEACHING_PACK.md`. Zero unverified stats or claims.

---

## 1. CHOSEN STORY & RUNNING EXAMPLE
- **Named character:** **Tanvir** (Junior QA engineer).
- **Hook analogy:** ঈদের আগে Tanvir দর্জিকে শুধু বলল: *"একটা সুন্দর, comfortable শার্ট বানিয়ে দাও, তাড়াতাড়ি লাগবে।"* Size, color, হাতা, date—কিছুই বলেনি। ৩ দিন পর পেল ঢিলা, হলুদ, হাফ-হাতা শার্ট। দর্জি ভাবে কাজ ঠিক; Tanvir-এর মাথায় হাত। Software team-এও ঠিক এটাই হয়।
- **Running example:** Course demo web app — **Login** (`rahim@test.com` / `Pass@123`, wrong password `Wrong@999`, 5 consecutive failed attempts → 15 minutes account lock).
- **Story arc:** Tanvir এখন তার নতুন QA job-এ Login feature-এর vague requirement পেয়েছে। দর্জির মতো ভুল এড়াতে সে code শুরু হওয়ার আগেই requirement-টা analyze করে, vague কথা ধরে, User Story আর Acceptance Criteria (Given-When-Then) check করে, আর team-কে ৫টা sharp প্রশ্ন করে।

---

## 2. VERIFIED DEFINITIONS, RULES & KEY LINES
1. **Requirements Analysis (Idea 1):**
   - Code শুরু হওয়ার আগেই requirement পড়ে বুঝে, unclear আর missing কথাগুলো বের করে clear করাই হলো Requirements Analysis।
   - Requirement doc, User Story, বা design—যেগুলো দেখে QA test বানায়, তাকে বলে **Test Basis**।
   - Code-এর আগে doc-এ ভুল ধরাকে বলে **Shift-Left**। Doc-এ একটা লাইন ঠিক করতে লাগে কয়েক মিনিট; code শেষ হলে fix করতে লাগে অনেক বেশি সময় আর rework।
   - **Rule:** QA-এর কাজ code শেষ হলে শুরু হয় না—requirement পড়ার দিন থেকেই শুরু হয়।

2. **Functional vs Non-Functional Requirements (Idea 2):**
   - **Functional Requirement:** Software **কী কাজ করবে**। Login example: `rahim@test.com` আর `Pass@123` দিলে Dashboard খুলবে; `Wrong@999` দিলে error দেখাবে।
   - **Non-Functional Requirement:** কাজটা **কতটা ভালোভাবে করবে**। Login example: ৩ সেকেন্ডের ভেতরে Dashboard load হবে (speed), password masked (`••••`) থাকবে (security), আর Chrome ও mobile-এ ঠিক চলবে (compatibility)।
   - Non-Functional লাইনে measurable সংখ্যা বা clear rule থাকা জরুরি।

3. **Finding Unclear & Missing Details — The 4-Question Lens (Idea 3):**
   - Raw vague Login requirement: *"User should log in quickly with a strong password. Too many wrong tries should lock the account and show a clear error."*
   - **4 checks QA runs on any requirement:**
     1. **Red-flag words (সংখ্যা আছে?):** `quickly`, `strong`, `too many`, `clear`, `proper`, `etc.` দেখলেই থেমে exact সংখ্যা বা rule চাও।
     2. **Error path (ভুল হলে কী হবে?):** Empty field, wrong password, unregistered email—সব বলা আছে?
     3. **Boundary / Limit:** Password কত অক্ষর? কতবার ভুল করলে lock?
     4. **After-state (পরে কী হবে?):** Lock হলে কতক্ষণ থাকবে, আর unlock কীভাবে হবে?
   - **Mistake to clear:** Requirement-এ কিছু লেখা না থাকলে সেটা সাথে সাথে bug না—আগে team-কে একটা question।

4. **User Story Anatomy (Idea 4):**
   - Agile team-এ লম্বা doc-এর বদলে ছোট করে user-এর চোখ দিয়ে requirement লেখা হয়—এটাই **User Story**।
   - **3 parts:**
     - **`As a [Role]`** → কে ব্যবহার করবে? (যেমন: registered user — guest বা admin না)
     - **`I want [Action]`** → কী কাজ করবে? (email আর password দিয়ে log in)
     - **`So that [Value]`** → কেন করবে? (safely নিজের dashboard-এ ঢোকার জন্য — এখান থেকেই বোঝা যায় security জরুরি)
   - Login User Story: *"As a registered user, I want to log in with my email and password, so that I can safely access my dashboard."*

5. **Acceptance Criteria (AC) (Idea 5):**
   - User Story হলো বড় ছবি, আর **Acceptance Criteria (AC)** হলো তার নিচে লেখা exact testable checklist—যেগুলো মিললে feature-টা "Done" বা "Pass" বলা যাবে।
   - **Mistake to clear:** User Story আর Acceptance Criteria এক জিনিস না। শুধু User Story পড়ে test করা যায় না—AC না থাকলে Dev একরকম বানাবে, QA আরেকভাবে test করবে।
   - **QA checks on AC:** প্রতিটা লাইন কি Pass/Fail বলা যায় (testable)? Negative cases আছে? Exact সংখ্যা আর error text লেখা আছে?

6. **Given-When-Then (BDD Format) (Idea 6):**
   - Acceptance Criteria লেখার সবচেয়ে clean format হলো **Given-When-Then**:
     - **`Given`** → শুরুর অবস্থা (precondition)
     - **`When`** → user-এর কাজ (action / trigger)
     - **`Then`** → চোখে দেখা ফলাফল (expected observable result)
     - (`And` → একই অংশে আরেকটা লাইন যোগ করতে)
   - **Login example 1 (Valid Login):**
     - `Given` `rahim@test.com` registered user আর Login page-এ আছে
     - `When` `rahim@test.com` আর `Pass@123` দিয়ে Login click করে
     - `Then` user Dashboard-এ যায়
   - **Login example 2 (5th Wrong Try Lock):**
     - `Given` `rahim@test.com` আগেই ৪ বার ভুল password দিয়েছে
     - `When` 5th বার `Wrong@999` দিয়ে Login click করে
     - `Then` account ১৫ মিনিটের জন্য lock হয়
     - `And` `"Account locked. Try again in 15 minutes."` message দেখায়
   - **Mistake to clear:** Given-When-Then শুধু automation-এর জন্য না—এটা manual QA-র সবচেয়ে clean checklist format। আর `Then` কখনো vague হবে না (`works well` না, চোখে দেখা result)।

7. **Asking the Team & Requirement Analysis Notes (Idea 7):**
   - কাকে কী জিজ্ঞেস করব:
     - **PO / BA:** Business rules (কতবার ভুল, কতক্ষণ lock, কোন user)
     - **Designer:** Error message-এর জায়গা, UI state
     - **Developer:** Technical limits (case-sensitivity, session, API limit)
   - **Golden rule:** PO বা team মুখে উত্তর দিলে সেটা সাথে সাথে **Requirement Analysis Notes** আর Jira ticket-এর AC-তে লিখে confirm করো—ticket-এ লেখা না থাকলে দুই সপ্তাহ পর কেউ মনে রাখবে না।

---

## 3. WALKTHROUGH DEMO (Slide-First — Shown Inside Slides)
**Sample User Story (US-101 — Demo App Login):**
- **Story:** *"As a registered user, I want to log in with my email and password, so that I can access my account safely."*
- **Draft AC:**
  1. Valid email and password logs the user into the Dashboard.
  2. Wrong password shows an error message.
  3. Too many failed tries locks the account.

**5 Questions Tanvir Asks the Team (each maps to a gap in US-101):**
1. **Q1 (PO):** `"Too many failed tries"` মানে ঠিক কতবার—৩ বার না ৫ বার? আর পরপর হতে হবে?
2. **Q2 (PO):** Account কতক্ষণ lock থাকবে (যেমন ১৫ মিনিট), আর unlock কীভাবে হবে?
3. **Q3 (PO / Designer):** Wrong password (`Wrong@999`) দিলে exact error text কী দেখাবে? Unregistered email-এও কি একই message?
4. **Q4 (PO / Dev):** Field ফাঁকা রাখলে কী হবে? আর `RAHIM@TEST.COM` বা email-এর শেষে extra space দিলে কি login হবে?
5. **Q5 (PO / Dev):** Account lock থাকা অবস্থায় সঠিক password (`Pass@123`) দিলে কি lock-ই থাকবে, নাকি খুলে যাবে?

---

## 4. JUNIOR INTERVIEW CALLOUTS (By Mouth Only — Do NOT Make a Separate Interview Slide)
- Naturally weave into spoken delivery (slowly & clearly) on the relevant concept slides:
  1. **User Story vs Acceptance Criteria** (on the AC slide): "Junior QA interview-তে প্রায়ই জিজ্ঞেস করে—User Story আর Acceptance Criteria-এর তফাৎ কী? সহজ উত্তর: User Story বলে *কে, কী, কেন*, আর Acceptance Criteria বলে *কখন Done বলা যাবে*।"
  2. **Unclear requirement হলে কী করবে?** (on the 5-questions / notes slide): "Interview-তে এটাও জিজ্ঞেস করে—requirement clear না হলে তুমি কী করবে? উত্তর হলো: guess করব না, option দিয়ে PO-কে প্রশ্ন করব, আর উত্তরটা ticket-এ লিখে রাখব।"
  3. **Given-When-Then example** (on the GWT slide): "Interview-তে Given-When-Then চাইলে এই Login example-টাই দিয়ে দিও—`Given` শুরুর অবস্থা, `When` কাজ, `Then` চোখে দেখা result।"

---

## 5. BOUNDARY REMINDER
- **Do NOT include:** Test Scenario Matrix (belongs to M02 V02), Test Case template / Priority / RTM (belongs to M02 V03), Next-video teaser (AGENTS rule 12), any viewer interaction ("pause", "try it yourself", "comment", quiz, homework).
