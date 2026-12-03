# STUDY 1 — DEEP DIVE: M02 V01 — Requirements Analysis & User Stories

> **Target reader:** Developer & instructor preparing to teach absolute beginners (Bangla-English mix, one-way recorded video).
> **Running example:** Course demo web app — **Login** (`rahim@test.com` / `Pass@123`, wrong password `Wrong@999`, 5 failed attempts → account lock). Chosen because every beginner knows Login, it continues directly from M01 V06, and Login naturally contains vague requirements, user stories, acceptance criteria, and tricky missing rules.

---

## COVERAGE TABLE

| Curriculum Bullet (from `MASTER_CURRICULUM_AND_VIDEO_PLAN.md`) | Covered by Idea(s) |
|---|---|
| 1. Introduction to requirements analysis in SQA | Idea 1, Idea 2 |
| 2. Reading requirement documents: finding unclear or missing details | Idea 2, Idea 3, Idea 7 |
| 3. Analyzing user stories and acceptance criteria (Given-When-Then) | Idea 4, Idea 5, Idea 6 |
| 4. **Walkthrough:** Read a sample user story and list 5 questions you would ask the team | Walkthrough Demo (supported by Ideas 3, 4, 5, 7) |

---

## OVERVIEW

- **TOPIC TYPE:** Concept + Process — এটা কোনো tool-এর click-by-click demo না, বরং একজন QA কীভাবে একটা requirement পড়ে প্রশ্ন বের করে তার thinking process। তাই এটা teach করতে হবে real-world analogy + annotated Login requirement দিয়ে, যাতে student চোখে দেখে বুঝতে পারে কোথায় gap লুকিয়ে আছে।
- **CORE IDEA:** Code শুরু হওয়ার আগেই requirement পড়ে unclear আর missing কথাগুলো প্রশ্ন করে clear করে নেওয়াই হলো Requirements Analysis।
- **WHY A JUNIOR QA CARES:** একটা real project-এ সবচেয়ে বেশি ঝামেলা শুরু হয় তখন, যখন Developer একটা বুঝে code করে আর QA আরেকটা বুঝে test করে। তখন bug raise করলে Developer বলে "এটা তো requirement-এ লেখা ছিল না!"। শুরুতেই requirement clear করে নিলে rework বাঁচে, ভুল bug report কমে, আর পুরো team একই page-এ থাকে।
- **ROADMAP (7 Ideas):**
  1. **Requirements Analysis in SQA & Shift-Left** — QA কখন আর কেন requirement পড়ে (Bullet 1)
  2. **Functional vs Non-Functional Requirements** — "কী করবে" বনাম "কেমনভাবে করবে" (Bullets 1, 2)
  3. **Spotting Unclear & Missing Details** — Vague words আর missing paths ধরার ৪টা প্রশ্ন (Bullet 2)
  4. **Anatomy of a User Story** — `As a ... I want ... So that ...` ভেঙে বোঝা (Bullet 3)
  5. **Acceptance Criteria (AC)** — Feature কখন "Done" হবে তার testable checklist (Bullet 3)
  6. **Given-When-Then (BDD Format)** — AC-কে clear starting state, action আর result-এ সাজানো (Bullet 3)
  7. **Asking Questions & Requirement Analysis Notes** — কাকে জিজ্ঞেস করব আর কোথায় লিখে রাখব (Bullet 2 + Walkthrough)

---

## IDEA 1: What is Requirements Analysis in SQA (and Shift-Left)?

**a. What it is**
সহজ কথায়, software বানানো শুরু হওয়ার আগেই client বা team কী চাইছে সেটা মন দিয়ে পড়া, বোঝা, আর কোথায় কী clear না বা বাদ পড়েছে তা বের করাকেই Requirements Analysis বলে।
- **Formal English definition:** Requirements Analysis in SQA is the early activity of reviewing and examining requirement documents, user stories, and specifications (the *test basis*) to understand what the system must do, check whether each requirement is clear and testable, and identify gaps or ambiguities before development and test execution begin. *(Verified against ISTQB CTFL v4.0 Test Analysis / Test Basis concepts — source: https://www.istqb.org)*

**b. Why it exists**
Developer আর QA যদি একই requirement পড়ে দুজন দুই রকম মানে বোঝে, তাহলে code শেষ হওয়ার পর ঝগড়া আর rework নিশ্চিত। Requirements Analysis না করলে QA শুধু guess করে test করে, important edge case মিস হয়, আর production-এ বড় bug চলে যায়। শুরুতেই requirement-এ bug ধরলে fix করতে লাগে কয়েক মিনিট—শুধু doc-এ একটা লাইন ঠিক করতে হয়, code ভাঙতে হয় না। এটাই **Shift-Left Testing**-এর মূল কথা।

**c. How it works (step by step)**
1. **Read the Test Basis:** Requirement doc, Jira ticket, বা User Story পুরোটা একবার মন দিয়ে পড়ো।
2. **Understand the Goal:** User আসলে কী কাজটা করতে চাইছে আর কেন চাইছে, সেটা নিজের ভাষায় বোঝো।
3. **Check Testability:** প্রতিটা লাইন পড়ে নিজেকে জিজ্ঞেস করো—"এটা Pass না Fail, আমি কি চোখে দেখে বা মেপে বলতে পারব?"
4. **Spot Gaps & Ambiguities:** যে কথাগুলো clear না, বা যেসব error/edge case লেখা নেই, সেগুলো mark করো।
5. **Clarify & Record:** Team-কে প্রশ্ন করে উত্তর বের করো এবং doc বা ticket-এ update করে রাখো।

**d. Worked example (Demo App — Login)**
ধরো ticket-এ শুধু এক লাইন লেখা আছে: *"User can log in to the app."*
QA শুরুতেই এটা পড়ে থামবে না। QA চেক করবে: Login কি email দিয়ে হবে না username দিয়ে? `rahim@test.com` আর `Pass@123` দিলে কোন page-এ যাবে (Dashboard)? ভুল password (`Wrong@999`) দিলে কী দেখাবে? এই প্রশ্নগুলো code লেখার আগেই clear করা হলো Requirements Analysis।

**e. In real teams**
Agile team-এ QA, Developer, আর Product Owner (PO) বা Business Analyst (BA) একসাথে **Backlog Refinement** (grooming) আর **Sprint Planning**-এ এই কাজটা করে। Doc গুলো usually Jira, Confluence, বা Google Docs-এ থাকে। *(Standard Agile/Scrum practice)*

**f. Edge cases & gotchas**
- **Gotcha 1: "কোনো doc-ই নেই, শুধু Figma design বা মুখে বলা কথা আছে।"** — Experienced QA তখন Figma screen আর verbal notes-কেই starting point ধরে, নিজের understanding-টা ৩–৫টা bullet-এ লিখে Jira ticket-এ comment করে PO-র confirmation নেয়।
- **Gotcha 2: "আমি তো Junior, প্রশ্ন করলে কি মনে করবে আমি কিছু বুঝি না?"** — উল্টোটা সত্যি। যে QA requirement-এ ভালো প্রশ্ন করে, team তাকে বেশি value দেয়, কারণ সে later rework বাঁচিয়ে দিচ্ছে।
- **Gotcha 3: Requirement analysis মানেই test case লেখা না।** — এখন আমরা শুধু "কী বানাতে হবে আর কী clear না" বুঝছি; test scenario আর test case আসবে পরের ধাপে।

**g. Dev bridge**
Developer হিসেবে তুমি যেমন কোনো API build করার আগে request payload, response status code, আর error schema clear না হলে code শুরু করো না—QA-এর Requirements Analysis ঠিক সেই API contract review-এর মতোই।

**h. Connects to**
M01-এ আমরা জেনেছি QA-এর কাজ শুধু bug খোঁজা না, bug আটকানো। Idea 1 দেখাল সেই আটকানোটা শুরু হয় এখান থেকেই। এখন Idea 2-এ দেখব একটা requirement doc-এর ভেতরে কী কী ধরনের কথা থাকে।

**i. Quick check**
QA কখন Requirements Analysis করে—code শেষ হওয়ার পর, নাকি code শুরু হওয়ার আগেই?
- **Answer:** Code শুরু হওয়ার আগেই (Backlog Refinement / Sprint Planning-এ), যাতে ভুল বোঝাবুঝি আর rework আগেই আটকানো যায়।

---

## IDEA 2: Functional vs Non-Functional Requirements

**a. What it is**
Requirement doc পড়ার সময় QA-কে দুটো আলাদা জিনিস চিনতে হয়: একটা হলো system **কী কাজ করবে** (Functional), আরেকটা হলো কাজটা **কতটা ভালোভাবে করবে** (Non-Functional)।
- **Formal English definition:** **Functional Requirements** define the specific behaviors, actions, and rules a system must perform (the *what*). **Non-Functional Requirements (NFRs)** define quality attributes and constraints such as speed, security, usability, and compatibility (the *how well*).

**b. Why it exists**
Beginners-রা অনেক সময় শুধু Functional লাইনগুলো পড়েই খুশি হয়ে যায় ("Login কাজ করবে")। কিন্তু Non-Functional requirement না পড়লে বা না চাইলে, Login ঠিকই কাজ করবে—কিন্তু খুলতে লাগবে ২৫ সেকেন্ড, বা password plain text-এ দেখা যাবে! দুটো আলাদা করে দেখতে জানলে QA কোনো দিক মিস করে না।

**c. How it works (step by step)**
1. Requirement-এর প্রতিটা লাইন পড়ো।
2. জিজ্ঞেস করো: এটা কি কোনো feature বা business rule বলছে (যেমন: button click করলে কী হবে)? তাহলে **Functional**।
3. নাকি এটা speed, security, capacity, browser support, বা ease-of-use বলছে? তাহলে **Non-Functional**।
4. Non-Functional লাইনের পাশে সবসময় একটা **measurable number বা exact rule** আছে কি না দেখো (যেমন: "fast" না, "under 3 seconds")।

**d. Worked example (Demo App — Login)**
| Requirement Type | Login Example | Clear & Testable? |
|---|---|---|
| **Functional** | `rahim@test.com` + `Pass@123` দিলে Dashboard খুলবে। | Yes — clear expected result |
| **Functional** | ভুল password (`Wrong@999`) দিলে error message দেখাবে। | Partially — exact message জিজ্ঞেস করতে হবে |
| **Non-Functional (Security)** | Password input field masked (`••••`) থাকবে, আর ৫ বার ভুল করলে account lock হবে। | Partially — কতক্ষণ lock থাকবে? |
| **Non-Functional (Performance)** | Login submit করার পর ৩ সেকেন্ডের মধ্যে Dashboard load হবে। | Yes — measurable target আছে |

**e. In real teams**
PO/BA usually Functional rules লেখে Jira story-তে, আর অনেক সময় Non-Functional rules (যেমন performance বা browser support) আলাদা Confluence page বা team-wide **Definition of Done (DoD)**-এ লেখা থাকে। QA দুটোই check করে।

**f. Edge cases & gotchas**
- **Gotcha 1: NFR একদমই লেখা নেই।** — অনেক ছোট team-এ story-তে security বা mobile view-এর কথা লেখা থাকে না। QA তখন জিজ্ঞেস করে: "এটা কি mobile browser-এও চলবে? Password কি masked থাকবে?"
- **Gotcha 2: Functional আর Non-Functional গুলিয়ে ফেলা।** — "৫ বার ভুল password দিলে account lock হবে" এখানে একটা rule-ও আছে (Functional behavior) আবার security protection-ও আছে (Security NFR)। বাস্তবে দুটো overlap করতে পারে—তর্কে না গিয়ে rule-টা clear কি না সেটাই আসল।

**g. Dev bridge**
Dev-এর ভাষায় Functional হলো তোমার endpoint-এর business logic (`POST /login` returns `200` + token), আর Non-Functional হলো latency SLA (`p95 < 500ms`), rate limiting, আর bcrypt hashing।

**h. Connects to**
Idea 1-এ জানলাম requirement আগে পড়তে হয়, Idea 2-এ চিনলাম এর ভেতরে Functional আর Non-Functional দুই ভাগ থাকে। এবার Idea 3-এ দেখব পড়তে গিয়ে কীভাবে **unclear আর missing details** ধরতে হয়।

**i. Quick check**
"Login page-টা Chrome আর mobile Safari দুটোতেই ঠিকমতো খুলবে"—এটা Functional নাকি Non-Functional requirement?
- **Answer:** Non-Functional requirement (Compatibility), কারণ এটা বলছে feature-টা কোন কোন environment-এ কতটা ভালো চলবে।

---

## IDEA 3: Reading Requirement Docs — Finding Unclear & Missing Details

**a. What it is**
Requirement doc পড়ার সময় সবচেয়ে দরকারি QA skill হলো clear না এমন (vague) কথা আর না-বলা (missing) rules খুঁজে বের করা—যেমন: "fast", "strong", "clear error", বা error হলে কী হবে তা একদম না বলা।
- **Formal English definition:** **Ambiguity and Gap Analysis** is the process of scanning requirements for vague, subjective, contradictory, or incomplete statements—and turning them into concrete, measurable, testable rules before implementation.

**b. Why it exists**
একটা vague শব্দ মানেই দুটো মানুষ দুই রকম জিনিস ভাববে। "Fast" মানে Developer ভাববে ৫ সেকেন্ড, Client ভাববে ১ সেকেন্ড। আর missing detail মানে Developer নিজের মতো guess করে code করবে—যেটা পরে user-এর জন্য bug হয়ে দাঁড়াবে।

**c. How it works (step by step — The 4-Question Lens)**
যেকোনো requirement পড়ে QA ৪টা lens দিয়ে check করে:
1. **Red-Flag Words (Numbers আছে?):** `fast`, `easy`, `strong`, `soon`, `valid`, `too many`, `properly`, `user-friendly`, `etc.` দেখলেই থামো। Exact সংখ্যা বা rule চাও।
2. **Error / Negative Path (ভুল হলে কী হবে?):** শুধু happy path লেখা আছে কি না দেখো। Empty field, wrong input, বা network fail হলে কী হবে?
3. **Boundary / Limit (শুরু আর শেষ কোথায়?):** Password-এর min/max length কত? কতবার ভুল করলে lock?
4. **After-State (পরে কী হবে?):** Account lock হওয়ার পর unlock কীভাবে হবে? Login-এর পর Back button চাপলে কী হবে?

**d. Worked example (Demo App — Login)**
ধরো PM একটা raw requirement দিল:
> *"User should be able to log in quickly with a valid email and strong password. Too many wrong tries should lock the account and show a clear error."*

QA-এর ৪টা lens চালালে সাথে সাথে ৫টা problem বের হয়:
- `"quickly"` → কত সেকেন্ড? (যেমন: under 3 seconds?)
- `"strong password"` → exact rule কী? (যেমন: min 8 chars, 1 uppercase, 1 number, 1 symbol—যেমন `Pass@123`?)
- `"Too many wrong tries"` → কতবার? ৩ বার না ৫ বার?
- `"lock the account"` → কতক্ষণের জন্য? ১৫ মিনিট পর নিজেই খুলবে, নাকি support লাগবে?
- `"clear error"` → exact text কী দেখাবে? (যেমন: `"Invalid email or password"`?)

**e. In real teams**
QA এই red-flag গুলো Jira ticket-এর comments-এ, Confluence doc-এর inline comments-এ, অথবা Refinement meeting-এর আগে একটা ছোট Google Doc / Requirement Analysis Notes-এ list করে।

**f. Edge cases & gotchas**
- **Gotcha 1: Contradiction (দুই জায়গায় দুই কথা)।** — যেমন doc-এর উপরে লেখা "Lock after 5 tries", নিচে Figma design-এ লেখা "3 attempts left"। QA সাথে সাথে দুটো screenshot নিয়ে PO-কে জিজ্ঞেস করে কোনটা final।
- **Gotcha 2: "Etc." বা "and so on" শব্দটা।** — Requirement-এ `"Supports Chrome, Firefox, etc."` লেখা থাকলে `"etc."` test করা যায় না! Exact list চাইতে হয়।
- **Gotcha 3: Over-questioning trivial things।** — Button-এর border radius 4px না 6px এটা নিয়ে PO-কে না আটকে আগে business-critical logic আর security rules clear করো।

**g. Dev bridge**
তুমি যেমন TypeScript-এ `any` টাইপ দেখলে সতর্ক হও কারণ runtime-এ কী আসবে বোঝা যায় না—requirement-এ `"fast"`, `"strong"`, `"etc."` হলো ইংরেজির `any` type!

**h. Connects to**
Idea 3-এ আমরা raw requirement-এর vague অংশ ধরতে শিখলাম। কিন্তু আধুনিক Agile team-এ বেশিরভাগ requirement লম্বা Word doc-এ আসে না—আসে **User Story** আকারে। চলো Idea 4-এ User Story ভাঙি।

**i. Quick check**
"User should get a proper error message on invalid login"—এই লাইনে কোন শব্দটা red-flag, আর কী প্রশ্ন করবে?
- **Answer:** `"proper"` (এবং `"invalid login"`) হলো red-flag। প্রশ্ন করব: exact error message text কী হবে, আর empty email, wrong email, আর wrong password—সবগুলোর জন্য কি একই message দেখাবে নাকি আলাদা?

---

## IDEA 4: Anatomy of a User Story (`As a … I want … So that …`)

**a. What it is**
Agile team-এ লম্বা ৫০ পেজের document-এর বদলে ছোট্ট, user-এর চোখ দিয়ে লেখা একটা description ব্যবহার হয়—এটাই **User Story**। এটা ৩টা ছোট অংশে লেখা হয়: কে চাইছে (`As a`), কী চাইছে (`I want`), আর কেন চাইছে (`So that`)।
- **Formal English definition:** A **User Story** is a short, simple description of a software feature told from the perspective of the person who desires the new capability, commonly written in the Connextra format: *"As a [role], I want [action/feature], so that [benefit/value]."* *(Verified: Connextra format popularized in Agile/XP — source: https://dannorth.net)*

**b. Why it exists**
লম্বা technical document পড়লে অনেক সময় আসল user-এর সমস্যাটাই হারিয়ে যায়। User Story পুরো team-কে (PO, Dev, QA) মনে করিয়ে দেয়—"আমরা feature-টা কোন user-এর জন্য বানাচ্ছি আর এতে তার কী উপকার হবে।"

**c. How it works (step by step — Reading the 3 Parts as a QA)**
1. **`As a [Role]` (কে?):** QA সাথে সাথে ভাবে—এই role-টা কে? Registered user, Guest, নাকি Admin? অন্য role-এর মানুষ কি এই page-এ ঢুকতে পারবে?
2. **`I want [Action]` (কী?):** Exact কোন কাজটা করবে? এখান থেকেই core feature-এর scope বোঝা যায়।
3. **`So that [Value]` (কেন?):** User-এর আসল goal কী? যদি goal হয় "safely access my dashboard", তাহলে QA বুঝে যায় security (password masking, account lock) এখানে খুব important।

**d. Worked example (Demo App — Login)**
> **As a** registered user (`rahim@test.com`),
> **I want** to log in using my email and password,
> **So that** I can safely access my personal dashboard.

এখানে QA ৩টা জিনিস পেল:
- **Role:** শুধু *registered* user → unregistered email দিলে ঢুকতে পারবে না।
- **Action:** email + password দিয়ে login → phone number না, email।
- **Value:** *safely* access personal dashboard → security matter করে, আর login-এর পর অন্য কারো না, নিজের dashboard দেখাবে।

**e. In real teams**
Product Owner (PO) Jira-তে User Story লেখে। মনে রাখবে, Agile-এ একটা User Story হলো **"a promise for a conversation"**—মানে এটা পড়ে শেষ না, বরং এটা নিয়ে PO, Dev, আর QA (যাকে অনেক team-এ **Three Amigos** বলে) কথা বলে detail বের করে।

**f. Edge cases & gotchas**
- **Gotcha 1: `So that` অংশটা missing।** — অনেক সময় ticket-এ শুধু লেখা থাকে "As a user, I want a Remember Me checkbox"। কেন চাইছে না জানলে QA বুঝতে পারবে না কত দিন login থাকবে (৭ দিন না ৩০ দিন)।
- **Gotcha 2: Role-টা খুব generic ("As a user")।** — Logged-in user, guest, blocked user, নাকি admin? Role clear না হলে permission bug হয়।
- **Gotcha 3: এক story-তে অনেকগুলো feature গুঁজে দেওয়া।** — যেমন একই story-তে Login + Registration + Forgot Password। তখন QA বলে story-টা ছোট করে ভাগ করতে।

**g. Dev bridge**
User Story হলো GitHub Issue বা Feature PR-এর top summary—এটা বলে user কী problem solve করতে চায়, কিন্তু পুরো implementation spec এখানে থাকে না।

**h. Connects to**
User Story আমাদের দিল "কে, কী, কেন"—কিন্তু এটা এখনো high-level। এটা পড়ে সরাসরি Pass বা Fail বলা যায় না। ঠিক এই কারণেই User Story-র নিচে থাকে **Acceptance Criteria** (Idea 5)।

**i. Quick check**
User Story-র `So that` অংশটা QA-এর জন্য কেন দরকারি?
- **Answer:** `So that` থেকে feature-টার আসল business goal/value বোঝা যায়, যা দেখে QA বুঝতে পারে কী কী edge case বা quality (যেমন safety, speed) সবচেয়ে জরুরি।

---

## IDEA 5: Acceptance Criteria (AC) — The Clear "Done" Checklist

**a. What it is**
User Story হলো ১–২ লাইনের বড় ছবি, আর **Acceptance Criteria (AC)** হলো তার নিচে লেখা সেই exact rules বা checklist, যেগুলো মিললে বলা যাবে—"হ্যাঁ, এই feature-টা ঠিকমতো তৈরি হয়েছে এবং Done!"
- **Formal English definition:** **Acceptance Criteria (AC)** are the predefined, testable conditions and boundaries that a software feature must satisfy to be accepted by the Product Owner and considered complete.

**b. Why it exists**
শুধু User Story পড়ে code করলে Developer একরকম বানাবে, QA আরেকভাবে test করবে, আর শেষে PO বলবে "আমি তো এটা চাইনি!"। Acceptance Criteria সবার জন্য একটা shared contract হিসেবে কাজ করে—Dev জানে কী build করতে হবে, QA জানে কী check করতে হবে, আর PO জানে কী পেলে approve করবে।

**c. How it works (step by step — Two Common Styles + QA's 3 Checks)**
Real project-এ AC usually ২ ভাবে লেখা হয়:
1. **Rule-oriented (Bullet Checklist):** সহজ list আকারে rules লেখা। যেমন: *"Account locks for 15 minutes after 5 consecutive wrong password attempts."*
2. **Scenario-oriented (Given-When-Then):** Concrete behavior example আকারে লেখা (এটা আমরা Idea 6-এ দেখব)।

QA যখন AC পড়ে, ৩টা check করে:
- **Check 1 (Testable?):** প্রতিটা AC পড়ে কি স্পষ্টভাবে Pass/Fail বলা যাচ্ছে?
- **Check 2 (Negative cases আছে?):** শুধু valid login আছে, নাকি wrong password, empty field, আর account lock-ও আছে?
- **Check 3 (Exact values আছে?):** সংখ্যা (5 attempts, 15 minutes) আর exact error message লেখা আছে কি না?

**d. Worked example (Demo App — Login)**
আমাদের Login User Story-র নিচে clear Acceptance Criteria (Rule-oriented):
- AC 1: Registered email (`rahim@test.com`) আর সঠিক password (`Pass@123`) দিলে user Dashboard-এ যাবে।
- AC 2: ভুল password (`Wrong@999`) দিলে `"Invalid email or password"` error দেখাবে এবং user Login page-এই থাকবে।
- AC 3: পরপর ৫ বার ভুল password দিলে account ১৫ মিনিটের জন্য lock হবে এবং `"Account locked. Try again in 15 minutes."` দেখাবে।
- AC 4: Email বা password field ফাঁকা রেখে Submit করলে `"Email and password are required"` দেখাবে।

**e. In real teams**
PO usually initial AC লেখে Jira ticket-এ, আর **Backlog Refinement** বা **Three Amigos** session-এ QA ও Developer মিলে missing AC যোগ করে। Sprint শুরু হওয়ার আগে AC lock হয়।

**f. Edge cases & gotchas**
- **Gotcha 1: AC-তে UI implementation ঢুকিয়ে দেওয়া।** — AC-তে "Use React Hook Form with red hex #FF0000" লেখা উচিত না; AC-তে থাকবে behavior ("Show error message below the password field")।
- **Gotcha 2: AC একদমই লেখা নেই!** — এটা junior QA-দের সবচেয়ে কমন real-life problem। তখন QA চুপ না থেকে ৩–৪টা draft AC লিখে PO-কে জিজ্ঞেস করে: "আমি কি এগুলো ধরে এগোব?"
- **Gotcha 3: AC vs Test Case গুলিয়ে ফেলা।** — AC হলো *rules/conditions* (কী হতে হবে), যেটা PO/team মিলে ঠিক করে; Test Case হলো QA-এর লেখা *step-by-step execution plan* (এটা M02 V03-এ আসবে)।

**g. Dev bridge**
Acceptance Criteria অনেকটা তোমার unit/integration test-এর specification বা PR checklist-এর মতো—সবগুলো tick না হওয়া পর্যন্ত ticket-টা "Done" column-এ যেতে পারে না।

**h. Connects to**
Idea 5-এ দেখলাম AC কী এবং rule-list আকারে কেমন হয়। কিন্তু যখন behavior-এ condition, action, আর result একটু জটিল হয়, তখন bullet list-এর চেয়েও পরিষ্কার একটা format আছে—সেটাই **Given-When-Then** (Idea 6)।

**i. Quick check**
User Story আর Acceptance Criteria-এর মধ্যে এক লাইনে মূল পার্থক্য কী?
- **Answer:** User Story বলে user **কী চায় এবং কেন চায়** (high-level goal), আর Acceptance Criteria বলে feature-টা **কখন Done/Pass বলা যাবে** তার exact testable conditions।

---

## IDEA 6: Given-When-Then (BDD Format)

**a. What it is**
Acceptance Criteria লেখার সবচেয়ে popular আর পরিষ্কার format হলো **Given-When-Then**। এখানে প্রতিটা behavior-কে ৩টা সহজ ভাগে সাজানো হয়: শুরুতে অবস্থাটা কী (`Given`), user কী করল (`When`), আর শেষে কী ঘটল (`Then`)।
- **Formal English definition:** **Given-When-Then** is a structured format from Behavior-Driven Development (BDD)—popularized by Dan North and Chris Matts—used to write concrete, testable acceptance criteria by separating the initial context (**Given**), the triggering action (**When**), and the expected observable outcome (**Then**). *(Verified: https://dannorth.net and https://martinfowler.com)*

**b. Why it exists**
লম্বা প্যারাগ্রাফে AC লিখলে অনেক সময় starting condition বা expected result হারিয়ে যায়। Given-When-Then সবাইকে (PO, Dev, QA—এমনকি non-technical stakeholder-কেও) বাধ্য করে exact starting state, exact trigger, আর exact measurable result লিখতে। এতে ভুল বোঝাবুঝির সুযোগ প্রায় শূন্যে নেমে আসে।

**c. How it works (step by step)**
- **`Given` (Starting State / Precondition):** Action শুরু হওয়ার আগে কী অবস্থা থাকতে হবে? (যেমন: user registered আছে এবং Login page-এ আছে।)
- **`When` (Action / Trigger):** User বা system exact কোন কাজটা করল? (চেষ্টা করবে একটা scenario-তে একটা মূল action রাখতে।)
- **`Then` (Expected Outcome):** Action-এর পর চোখে দেখা বা চেক করা যায় এমন কী result এলো?
- **`And` (Extra Line):** একই অংশে একটার বেশি condition বা result থাকলে `Given`/`When`/`Then` বারবার না লিখে `And` লেখা হয়।

**d. Worked example (Demo App — Login)**

*Scenario 1 — Valid Login:*
```text
Given the user "rahim@test.com" is registered and on the Login page
When  the user enters "rahim@test.com" and "Pass@123" and clicks "Login"
Then  the user is redirected to the Dashboard
And   the user's name is shown in the top bar
```

*Scenario 2 — Account Lock on 5th Failed Attempt:*
```text
Given "rahim@test.com" has already entered a wrong password 4 times
When  the user enters "Wrong@999" a 5th time and clicks "Login"
Then  the account is locked for 15 minutes
And   the message "Account locked. Try again in 15 minutes." is shown
```

**e. In real teams**
Agile team-এ PO, Dev, আর QA মিলে Jira story-তে Given-When-Then আকারে AC লেখে। পরে automation engineer-রা চাইলে এই একই structure (Gherkin syntax) Cucumber-এর মতো BDD tool-এও ব্যবহার করতে পারে—যদিও manual QA-র জন্য এটা মূলত requirement clear করার সেরা format।

**f. Edge cases & gotchas**
- **Gotcha 1: `Then`-এ vague কথা লেখা।** — `Then the login works well` কোনো ভালো `Then` না! `Then` সবসময় observable হতে হবে (যেমন: redirected to `/dashboard`, বা exact error text দেখানো)।
- **Gotcha 2: একটার মধ্যে অনেক `When` → `Then` → `When` → `Then` চেইন বানানো।** — এতে বুঝতে আর test করতে কষ্ট হয়। একটা behavior = একটা ছোট Given-When-Then।
- **Gotcha 3: `Given` আর `When` গুলিয়ে ফেলা।** — "User is on the Login page" হলো `Given` (অবস্থা), আর "User clicks Login" হলো `When` (কাজ)। আগে থেকে যা সত্যি তা `Given`, এখন যেটা করছি তা `When`।

**g. Dev bridge**
Developer হিসেবে তুমি unit test-এ যে **Arrange – Act – Assert (AAA)** pattern লেখো, `Given – When – Then` ঠিক সেই একই জিনিস: `Given = Arrange`, `When = Act`, `Then = Assert`!

**h. Connects to**
Idea 4–6-এ আমরা User Story, Acceptance Criteria, আর Given-When-Then শিখে ফেললাম। এখন শেষ ধাপ: প্রশ্নগুলো বের করার পর কাকে বলব, আর উত্তরগুলো কীভাবে save করব (Idea 7)?

**i. Quick check**
`"User enters Wrong@999 and clicks Login"`—এটা Given, When, নাকি Then?
- **Answer:** **When**, কারণ এটা user-এর action বা trigger।

---

## IDEA 7: Asking the Right Questions & Writing Requirement Analysis Notes

**a. What it is**
Gap আর unclear কথা খুঁজে বের করে শুধু মাথায় রাখলে কাজ হয় না। সঠিক মানুষকে প্রশ্ন করা, উত্তর নেওয়া, আর সেই উত্তরগুলো **Requirement Analysis Notes** ও Jira ticket-এ লিখে রাখাই এই পুরো process-টা complete করে।
- **Formal English definition:** **Requirement Clarification & Analysis Notes** is the QA practice of routing open questions to the right stakeholder (PO/BA, Developer, or Designer) and documenting every confirmed decision directly in the requirement source of truth (e.g., Jira ticket / Confluence) to prevent verbal misunderstandings.

**b. Why it exists**
অনেক সময় QA Slack-এ বা meeting-এ PO-কে জিজ্ঞেস করে নেয় ("হ্যাঁ, ৫ বার ভুল দিলে ১৫ মিনিট lock হবে"), কিন্তু কোথাও লেখে না। দুই সপ্তাহ পর PO ভুলে গিয়ে বলে "আমি তো ৩ বার বলেছিলাম!"। লিখিত না থাকলে verbal কথা প্রমাণ করা যায় না।

**c. How it works (step by step)**
1. **Group Questions by Owner:**
   - **PO / BA:** Business rules (কতবার ভুল করলে lock, কতক্ষণ lock, কোন user ঢুকতে পারবে)।
   - **Designer (UX/UI):** Exact error message placement, button disabled state, mobile layout।
   - **Developer:** Technical limits (API timeout, case-sensitivity, session expiry, existing backend rule)।
2. **Ask Clearly (With Options):** "Login কীভাবে কাজ করবে?"—এমন বড় প্রশ্ন না করে বলো: *"5th wrong attempt-এর পর account কি ১৫ মিনিট পর নিজেই unlock হবে, নাকি Forgot Password লাগবে?"*
3. **Log in Requirement Analysis Notes:** প্রতিটা প্রশ্নের পাশে Status (`Open` / `Answered`), Owner, আর Confirmed Answer লিখে রাখো।
4. **Update the Ticket:** Answer পেলেই Jira story-র AC-তে update করে (বা comment-এ tag করে) সবার জন্য visible করে দাও।

**d. Worked example (Demo App — Login Requirement Analysis Notes)**
| # | Question | Ask Who | Confirmed Answer (Decision) |
|---|---|---|---|
| Q1 | "Too many tries" = কতবার? | PO | 5 consecutive failed attempts |
| Q2 | Lock কতক্ষণ থাকবে? | PO | 15 minutes auto-unlock |
| Q3 | Wrong password error text কী? | PO / Designer | `"Invalid email or password"` |

**e. In real teams**
Junior QA প্রতিটা story-র জন্য ছোট একটা **Requirement Analysis Notes** table (Google Sheet / Notion / Jira comment-এ) রাখে। Backlog Refinement-এ ৩–৫ মিনিটে এই প্রশ্নগুলো solve হয়ে যায়, আর তারপর story-টা "Ready for Dev" হয়।

**f. Edge cases & gotchas**
- **Gotcha 1: Developer-এর কাছে business rule জিজ্ঞেস করে থেমে যাওয়া।** — Developer অনেক সময় নিজের guess বলে দেয়। Business rule সবসময় PO/BA-এর কাছ থেকে confirm করতে হয়।
- **Gotcha 2: Meeting শেষ হওয়ার পর answer write down না করা।** — Golden rule: *"If it's not written on the ticket, it didn't happen."*
- **Gotcha 3: প্রশ্নগুলো জমে থাকা আর coding শুরু হয়ে যাওয়া।** — যদি কোনো blocking question-এর উত্তর না মেলে, ticket-এ `@PO` tag করে flag করো যেন team জানে এটা এখনো clear না।

**g. Dev bridge**
তুমি যেমন Architecture Decision Record (ADR) বা PR comment-এ design decision লিখে রাখো যাতে ৬ মাস পর কেউ প্রশ্ন না করে "এটা এভাবে কেন করা হলো"—Requirement Analysis Notes ঠিক সেটাই।

**h. Connects to**
এই ৭টা idea মিলেই আমাদের পুরো Requirements Analysis workflow তৈরি হলো। এখন চলো একটা real-style Login User Story নিয়ে পুরো **Walkthrough Demo** করি!

**i. Quick check**
PO যদি মুখে বলে দেয় "হ্যাঁ, ৫ বার ভুল দিলে ১৫ মিনিট lock হবে", এরপর QA-এর সবচেয়ে important কাজ কী?
- **Answer:** সেই confirmed answer-টা Jira ticket-এর Acceptance Criteria বা comment-এ লিখে PO-কে tag করে confirm করা, যাতে পুরো team (Dev + QA + PO) একই লিখিত rule দেখে কাজ করে।

---

## MENTAL MODEL DIAGRAM

```text
  Raw Requirement / User Story ("As a... I want... So that...")
               │
               ▼
  [ QA Reads with 4-Question Lens ]
    1. Red-flag words?   2. Error paths?
    3. Boundaries?       4. After-state?
               │
               ▼
  Ask Team (PO / Dev / Designer) ──► Requirement Analysis Notes
               │
               ▼
  Clear Acceptance Criteria (Given → When → Then)
               │
               ▼
  Ready for Dev & Test Design (Next: Test Scenarios)
```

---

## WALKTHROUGH DEMO (Curriculum Walkthrough — Slide-First)

> **Curriculum Walkthrough:** *Read a sample user story and list 5 questions you would ask the team.*
> **Note:** Designed to be shown **directly inside the slides** (no external app switch needed).

### Step 1: Read the Sample User Story (US-101 — Demo App Login)
> **User Story (US-101):**
> **As a** registered user,
> **I want** to log in with my email and password,
> **So that** I can access my account safely.
>
> **Draft Acceptance Criteria (given by PO):**
> 1. Valid email and password logs the user into the Dashboard.
> 2. Wrong password shows an error message.
> 3. Too many failed tries locks the account.

### Step 2: Spot the Unclear & Missing Spots (Highlight on Slide)
- `"Too many failed tries"` → কোনো সংখ্যা নেই!
- `"locks the account"` → কতক্ষণ, আর unlock কীভাবে?
- `"an error message"` → exact text কী? Wrong email vs wrong password আলাদা না এক?
- Empty fields / spaces / uppercase email (`RAHIM@TEST.COM`) → কিছুই বলা নেই!
- Locked অবস্থায় সঠিক password (`Pass@123`) দিলে কী হবে? → After-state বলা নেই!

### Step 3: List the 5 Questions to Ask the Team
1. **Q1 (Count — Ask PO):** "Too many failed tries" মানে ঠিক কতবার—৩ বার, ৫ বার, নাকি ১০ বার? আর ভুলগুলো কি পরপর হতে হবে, নাকি সারাদিনের মোট?
2. **Q2 (Unlock — Ask PO):** Account lock হলে কতক্ষণ lock থাকবে (যেমন ১৫ মিনিট), আর user কীভাবে আবার ঢুকবে—সময়ের পর auto-unlock, নাকি Forgot Password / support লাগবে?
3. **Q3 (Error Message — Ask PO / Designer):** Wrong password (`Wrong@999`) দিলে exact কোন error text দেখাবে? আর unregistered email দিলেও কি একই message দেখাবে (security-র জন্য) নাকি আলাদা?
4. **Q4 (Input Rules — Ask PO / Dev):** Email বা password ফাঁকা রাখলে কী হবে? আর `rahim@test.com`-এর বদলে `RAHIM@TEST.COM` বা শেষে extra space দিলে কি login হবে?
5. **Q5 (After-State — Ask PO / Dev):** Account lock থাকা অবস্থায় user যদি সঠিক password (`Pass@123`) দেয়, তখন কি account lock-ই থাকবে নাকি unlock হয়ে Dashboard-এ ঢুকবে?

### Step 4: Turn Confirmed Answers into Clear AC (Given-When-Then Preview)
যখন team এই ৫টা প্রশ্নের উত্তর দেয় (যেমন: ৫ বার পরপর ভুল → ১৫ মিনিট lock, generic error `"Invalid email or password"`, locked অবস্থায় সঠিক password দিলেও lock থাকবে), তখন এই draft story-টা হয়ে যায় ১০০% testable Acceptance Criteria!

---

## GLOSSARY

| English Term | Easy Bangla Meaning |
|---|---|
| **Requirements Analysis** | Code শুরু হওয়ার আগেই requirement পড়ে বুঝে, unclear আর missing কথাগুলো বের করা |
| **Test Basis** | যেসব doc বা source (requirement, user story, design) দেখে QA test বানায় |
| **Shift-Left Testing** | Development-এর শেষে না, একদম শুরুতেই (requirement stage-এ) bug আটকানো |
| **Functional Requirement** | Software **কী কাজ করবে** (যেমন: valid login → Dashboard) |
| **Non-Functional Requirement (NFR)** | Software কাজটা **কতটা ভালোভাবে করবে** (speed, security, compatibility) |
| **Ambiguity** | এমন vague কথা যেটা পড়লে দুজন মানুষ দুই রকম মানে বোঝে (যেমন: "fast", "strong") |
| **User Story** | User-এর চোখ দিয়ে লেখা ছোট requirement (`As a ... I want ... So that ...`) |
| **Acceptance Criteria (AC)** | একটা feature কখন "Done" বা "Pass" বলা যাবে, তার clear ও testable checklist |
| **Given-When-Then** | AC লেখার ৩-লাইন format: শুরুর অবস্থা (`Given`), কাজ (`When`), আর ফলাফল (`Then`) |
| **Requirement Analysis Notes** | Requirement পড়ে QA যেসব প্রশ্ন, owner, আর confirmed উত্তর লিখে রাখে তার ছোট log |

---

## MEMORY HOOKS (One-Liners to Recall on Camera)

1. **Idea 1:** Bug শুধু code-এ না, vague requirement-এও জন্মায়—আর doc-এ bug fix করতে লাগে কয়েক মিনিট।
2. **Idea 2:** Functional বলে **কী** করবে, Non-Functional বলে **কেমনভাবে** করবে।
3. **Idea 3:** `"fast"`, `"strong"`, `"too many"`, `"proper"`—এই red-flag শব্দগুলো দেখলেই থেমে সংখ্যা চাও।
4. **Idea 4:** User Story-র ৩টা ভাগ: **কে** (`As a`), **কী** (`I want`), **কেন** (`So that`)।
5. **Idea 5:** User Story হলো বড় ছবি, আর Acceptance Criteria হলো "Done"-এর exact checklist।
6. **Idea 6:** `Given` = শুরুর অবস্থা, `When` = user-এর কাজ, `Then` = চোখে দেখা result।
7. **Idea 7:** Ticket-এ লেখা না থাকলে, মুখে বলা উত্তর ধরে নিও কেউ মনে রাখবে না।
