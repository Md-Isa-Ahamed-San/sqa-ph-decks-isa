# Deck Brief: From Requirements to Test Design

## 1. Deck Metadata
- **Video Number:** 02
- **Module:** 02 (From Requirements to Test Design)
- **Slug:** `02_requirements_to_test_design`
- **English Title:** From Requirements to Test Cases: The QA Blueprint
- **Bengali Title:** রিকোয়ারমেন্ট থেকে টেস্ট কেস: QA-এর মূল নকশা
- **Tags:** `["requirements", "user-story", "acceptance-criteria", "test-scenario", "test-case"]`
- **Total Slides:** 12

---

## 2. Phased Slide Outline

### Phase 1: Hook & Core Problem (Slides 1–3)

- **Slide 01: `HeroTitle` — From Requirements to Test Cases**
  - **Eyebrow:** Module 02 • From Requirements to Test Design
  - **Title:** From Requirements to <span class="hl">Test Cases</span>
  - **Subtitle (EN):** How QA engineers turn vague business ideas into rock-solid, executable test blueprints.
  - **Subtitle (BN):** কীভাবে একজন QA ইঞ্জিনিয়ার সাধারণ বিজনেস আইডিয়া থেকে নিখুঁত টেস্ট কেস তৈরি করেন।
  - **Agenda Chips:**
    1. Testable Requirements & User Stories (টেস্টেবল রিকোয়ারমেন্ট ও ইউজার স্টোরি)
    2. Acceptance Criteria as a QA Checklist (Acceptance Criteria-এর ব্যবহার)
    3. Test Scenario vs. Detailed Test Case (সিনারিও বনাম বিস্তারিত টেস্ট কেস)
  - **Notes:** Welcome to Module 02! Today we bridge the gap between what the client wants and how we actually test it using a real Login feature.

- **Slide 02: `StoryHook` — The High Cost of Vague Requirements**
  - **Topic:** Ambiguous requirements are the #1 root cause of software defects.
  - **Shock Metric:** 56% OF BUGS START IN REQUIREMENTS
  - **Metric Subtitle (BN):** কোড লেখার আগেই অস্পষ্ট রিকোয়ারমেন্টের কারণে অর্ধেকের বেশি বাগ তৈরি হয়।
  - **Left Panel:** Client says: "Make the Login page fast and password very strong." → Developers guess, QA gets confused. (অস্পষ্ট কথা মানেই ভুল বোঝাবুঝি)
  - **Right Panel:** QA asks questions early: "Fast = under 2 seconds? Strong = 8–20 chars with 1 uppercase & 1 digit?" (টেস্ট চালানোর আগে প্রশ্ন করে নিয়ম স্পষ্ট করাই আসল QA-এর কাজ)
  - **Notes:** QA work does not start after coding finishes. It starts by questioning vague words like "fast" or "user-friendly" in the requirement document.

- **Slide 03: `ThreeColumn` — The 3 Pillars of Software Requirements**
  - **Eyebrow:** Requirement Types • Foundations
  - **Title:** Know What You Are <span class="hl">Reading First</span>
  - **Steps (`data-steps="3"`):**
    - **Column 1 (Business Requirement):** The "Why" — High-level business goal. Example: "Increase new user signups by 30%." (ব্যবসায়িক লক্ষ্য কী?)
    - **Column 2 (Functional Requirement):** The "What" — System behavior. Example: "Users can log in using registered email and password." (সিস্টেম কী কাজ করবে?)
    - **Column 3 (Non-Functional Requirement):** The "How Well" — Speed & Security. Example: "Login API responds within 2 seconds for 95% of users." (কতটা দ্রুত ও নিরাপদে কাজ করবে?)
  - **Notes:** Step through each column. Show students how our Login screen has business goals, functional rules, and non-functional performance limits.

---

### Phase 2: The Core Framework & Lifecycle (Slides 4–6)

- **Slide 04: `ProcessLane` — The QA Translation Pipeline**
  - **Eyebrow:** End-to-End Flow • The Golden Thread
  - **Title:** How Rules Become <span class="hl">Actual Tests</span>
  - **Steps (`data-steps="4"`):**
    - Step 1: Requirement / User Story → "User wants to log in securely." (ক্লায়েন্ট বা ইউজারের মূল চাহিদা)
    - Step 2: Acceptance Criteria (AC) → "Lock account for 15 mins after 5 failed tries." (স্টোরি সম্পন্ন হওয়ার নির্দিষ্ট শর্ত)
    - Step 3: Test Scenario → "Verify account lockout on invalid login attempts." (কী টেস্ট করব — এক লাইনে পরিকল্পনা)
    - Step 4: Test Case → "TC_LOGIN_05: Enter wrong password 5 times & check error." (কীভাবে টেস্ট করব — ধাপ, ডেটা ও ফলাফল)
  - **Notes:** This is your bridge slide! Emphasize this 4-step pipeline—every single test case you write in your career follows this exact path.

- **Slide 05: `CircularWheel` — Anatomy of a Great User Story (INVEST)**
  - **Eyebrow:** Agile Standards • INVEST Model
  - **Title:** Is Your User Story <span class="hl">Ready to Test?</span>
  - **Subtitle (BN):** একটি ভালো User Story লেখার ৬টি আন্তর্জাতিক নিয়ম (INVEST)
  - **Type:** Symmetrical Flanking Wheel (6 Spokes + Center Hub: `As a [Role], I want [Action], so that [Benefit]`)
  - **Steps (`data-steps="6"`):**
    - Step 1: **I**ndependent — Can be built & tested alone (অন্য স্টোরির ওপর নির্ভরশীল নয়)
    - Step 2: **N**egotiable — Open to team discussion (আলোচনার মাধ্যমে পরিমার্জনযোগ্য)
    - Step 3: **V**aluable — Delivers clear value to the user (ইউজারের জন্য কার্যকর সুবিধা দেয়)
    - Step 4: **E**stimable — Effort & time can be measured (কাজের সময় অনুমান করা যায়)
    - Step 5: **S**mall — Fits neatly inside a single sprint (ছোট এবং দ্রুত শেষ করার মতো)
    - Step 6: **T**estable — Has clear Pass/Fail criteria (যা পরীক্ষা করে Pass বা Fail বলা যায়)
  - **Notes:** Point to the center hub first: "As a registered user, I want to log in with email & password, so that I can access my account." Then click through INVEST, highlighting 'T' (Testable) as QA's favorite letter.

- **Slide 06: `ConceptSplit` — Acceptance Criteria (AC): The QA Checklist**
  - **Eyebrow:** Practical Login Screen • User Story Breakdown
  - **Title:** Turning Stories into a <span class="hl">Pass/Fail Checklist</span>
  - **Quote:** "Acceptance Criteria are the exact conditions a software feature must satisfy to be accepted by the user."
  - **Steps (`data-steps="3"`):**
    - **Card 1 (AC 01 — Happy Path):** Valid email & password redirects user to the Dashboard. (সঠিক তথ্যে ড্যাশবোর্ড খুলবে)
    - **Card 2 (AC 02 — Error Handling):** Wrong credentials show `"Invalid email or password"`. (ভুল তথ্যে নির্দিষ্ট এরর মেসেজ দেখাবে)
    - **Card 3 (AC 03 — Security Rule):** 5 consecutive failed attempts lock the account for 15 minutes. (৫ বার ভুল চেষ্টায় অ্যাকাউন্ট ১৫ মিনিট লক হবে)
  - **Notes:** Now we transition from theory to our live Login feature! Show how QA reads these 3 ACs as their ultimate testing boundary.

---

### Phase 3: Applied Comparisons & Practical Demo (Slides 7–10)

- **Slide 07: `ComparisonSplit` — Two Ways to Write Acceptance Criteria**
  - **Eyebrow:** Agile Documentation • Format Contrast
  - **Title:** Checklist Style vs. <span class="hl">Given-When-Then</span>
  - **Left Panel (Rule / Checklist Format):**
    - Simple bullet points for quick reading.
    - Example: `"5 wrong password attempts = 15-min account lock."`
    - (সহজ চেকলিস্ট, যা দ্রুত পড়ার জন্য দারুণ কার্যকর)
  - **Right Panel (BDD / Scenario Format):**
    - **Given** user is on the Login page
    - **When** user enters valid email & password and clicks Login
    - **Then** the user Dashboard opens
    - (ধাপে ধাপে আচরণ বোঝার জন্য অত্যন্ত স্পষ্ট পদ্ধতি)
  - **Notes:** Explain that both formats are valid in the industry. Whether a company uses bullets or Given-When-Then, QA uses them to derive Test Scenarios.

- **Slide 08: `ComparisonSplit` — Test Scenario vs. Test Case**
  - **Eyebrow:** Core Interview Topic • High-Level vs. Detailed
  - **Title:** **WHAT** to Test vs. <span class="hl">**HOW** to Test</span>
  - **Left Panel (Test Scenario — "WHAT"):**
    - One-line high-level idea of what to verify.
    - Fast to write; great for quick coverage planning in Agile.
    - Example: `"Verify Login functionality with valid and invalid inputs."`
    - (এক লাইনে কী টেস্ট করব তার সামগ্রিক ধারণা)
  - **Right Panel (Test Case — "HOW"):**
    - Step-by-step instructions with exact Test Data & Expected Result.
    - Built for repeatable execution by any tester.
    - Example: `"TC_LOGIN_01: Enter rahim@test.com & Test@1234 -> Dashboard opens."`
    - (ধাপ, নির্দিষ্ট ডেটা এবং প্রত্যাশিত ফলাফলসহ বিস্তারিত নির্দেশনা)
  - **Notes:** Use the bridge question here: "Now that we have our Login ACs, why do we need both Scenarios and Test Cases?" Contrast the high-level "What" against the granular "How".

- **Slide 09: `ConceptSplit` — Practical Breakdown: 1 Scenario = Many Test Cases**
  - **Eyebrow:** Hands-On Demo • Coverage Expansion
  - **Title:** Unpacking One Scenario into <span class="hl">5 Test Cases</span>
  - **Quote:** "Scenario: Verify Login Functionality (লগইন ফিচার যাচাই করা)"
  - **Steps (`data-steps="5"`):**
    - **Card 1 (`TC_LOGIN_01` — Positive):** Valid email + Valid password → Dashboard opens. (সঠিক ইমেইল ও পাসওয়ার্ড)
    - **Card 2 (`TC_LOGIN_02` — Negative):** Valid email + Wrong password → Generic error message. (ভুল পাসওয়ার্ড দিয়ে চেষ্টা)
    - **Card 3 (`TC_LOGIN_03` — Negative):** Unregistered email → Same generic error for security. (অনিবন্ধিত ইমেইল দিয়ে চেষ্টা)
    - **Card 4 (`TC_LOGIN_04` — Negative):** Blank email & password fields → `"Required"` field validation. (খালি ফিল্ড রেখে সাবমিট)
    - **Card 5 (`TC_LOGIN_05` — Boundary):** 5 consecutive wrong passwords → Account locked for 15 mins. (পরপর ৫ বার ভুল পাসওয়ার্ড)
  - **Notes:** Walk through each card one by one. Show students how a single 3-word scenario explodes into 5 distinct positive and negative test cases!

- **Slide 10: `BugReportMonospace` — Anatomy of an Effective Test Case**
  - **Eyebrow:** Live Blueprint • Google Sheets / Excel Ready
  - **Title:** Inside a Production-Grade <span class="hl">Test Case</span>
  - **Steps (`data-steps="4"`):**
    - **Ticket Header:** `ID: TC_LOGIN_02 | Module: Auth | Req ID: US_AUTH_01 | Priority: High`
    - **Precondition:** `User is registered (rahim@test.com) and is on the Login page.` (টেস্ট শুরুর পূর্বশর্ত)
    - **Test Steps & Specific Data:**
      `1. Enter Email: "rahim@test.com"`
      `2. Enter Password: "Wrong@123"`
      `3. Click the "Login" button`
    - **Expected vs. Actual Result:**
      `Expected: Red alert "Invalid email or password" appears; user stays on Login page.`
      `Status: PASS (Because the system properly rejected invalid input!)`
  - **Notes:** Highlight two crucial lessons here: 1) Always use exact test data (`rahim@test.com`), never write "enter valid email". 2) In a Negative Test, when the error appears as expected, the Test Case status is **PASS**, not Fail!

---

### Phase 4: Synthesis & Takeaways (Slides 11–12)

- **Slide 11: `ComparisonSplit` — Amateur vs. Professional Test Case Writing**
  - **Eyebrow:** Peer Review Checklist • Quality Check
  - **Title:** Writing Tests That <span class="hl">Anyone Can Execute</span>
  - **Left Panel (Amateur / Bad Test Case ❌):**
    - **Title:** `"Login test"` (অস্পষ্ট শিরোনাম)
    - **Steps:** `"Try to login with wrong info."` (নির্দিষ্ট কোনো টেস্ট ডেটা নেই)
    - **Expected:** `"Error should show and work properly."` (কী এরর আসবে তা বলা নেই)
  - **Right Panel (Professional / Atomic Test Case ✅):**
    - **Title:** `"Verify login fails with valid email and wrong password"` (একটি নির্দিষ্ট উদ্দেশ্য)
    - **Steps:** `"1. Open Login 2. Enter a@x.com 3. Enter Wrong@123 4. Click Login"` (সুনির্দিষ্ট ডেটা ও ধাপ)
    - **Expected:** `"Displays 'Invalid email or password' in red text"` (মাপা যায় এমন ফলাফল)
  - **Notes:** Before wrapping up, show this side-by-side contrast. Remind students of the Atomic rule: 1 Test Case = 1 clear objective.

- **Slide 12: `RecapGrid` — 4 Golden Rules from Requirements to Test Cases**
  - **Eyebrow:** Summary & Practical Next Steps
  - **Title:** 4 Takeaways to <span class="hl">Master Test Design</span>
  - **Steps (`data-steps="4"`):**
    - **Card 1 (Question Early):** QA starts by finding vague words in Requirements before coding begins. (কোডিংয়ের আগেই রিকোয়ারমেন্টে প্রশ্ন করা)
    - **Card 2 (AC is the Anchor):** Acceptance Criteria define the exact Pass/Fail boundary of a User Story. (AC হলো টেস্টের মূল ভিত্তি)
    - **Card 3 (What vs. How):** Scenarios plan *what* to cover fast; Test Cases detail *how* to execute with exact data. (সিনারিও মানে কী, টেস্ট কেস মানে কীভাবে)
    - **Card 4 (Be Specific & Atomic):** Never write `"works fine"` — always specify exact test inputs and expected UI behavior. (সুনির্দিষ্ট ডেটা ও ফলাফল লেখা বাধ্যতামূলক)
  - **Closing Punchline (BN):** রিকোয়ারমেন্ট থেকে সঠিক প্রশ্ন করাই একজন সাধারণ টেস্টারকে প্রফেশনাল QA ইঞ্জিনিয়ারে পরিণত করে।
  - **Notes:** Wrap up in 15 seconds connecting the chain: Requirements → AC → Scenarios → Test Cases. Invite students to open Google Sheets for the 25-Test-Case practical!
