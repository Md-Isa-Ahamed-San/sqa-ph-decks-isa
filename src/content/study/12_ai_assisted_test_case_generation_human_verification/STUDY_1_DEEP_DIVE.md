# M02 V06 — AI-Assisted Test Case Generation & Human Verification: Deep Dive

## COVERAGE TABLE
| Curriculum Bullet | Covered in Idea(s) |
|---|---|
| 1. Role of generative AI in modern SQA workflows | Idea 1 |
| 2. Prompt engineering for QA: feeding user stories and acceptance criteria | Idea 2, Idea 3 |
| 3. Spotting AI hallucinations, edge cases and blind spots | Idea 4, Idea 5 |
| 4. Human-in-the-loop verification steps | Idea 6 |
| 5. Walkthrough: Generate a test suite with AI and refine it to a production-ready standard | Walkthrough Demo |

---

## 1. TOPIC TYPE
**Concept + Process** — শুধু AI tool-এ একটা prompt লিখে copy-paste করা না, বরং AI-কে junior assistant হিসেবে use করে কীভাবে clean draft বানাতে হয় আর human QA হিসেবে কীভাবে verify করে production-ready করতে হয়, সেই process-টাই এখানে main।

## 2. CORE IDEA
**AI হলো আপনার fast drafting assistant, কিন্তু final judge বা test oracle না—AI-এর বানানো প্রতিটা Test Case আপনাকে requirement আর domain knowledge দিয়ে verify করেই accept করতে হবে।**

## 3. WHY A JUNIOR QA CARES
Real project-এ অনেক Junior QA তাড়াহুড়ো করে ChatGPT বা অন্য LLM-এ ছোট একটা prompt দিয়ে Test Case বানায় এবং কোনো check ছাড়াই Jira বা Google Sheets-এ paste করে দেয়। এতে দুইটা বড় problem হয়: এক নম্বর, AI অনেক সময় এমন feature-এর Test Case বানিয়ে দেয় যা app-এ নেই (hallucination); দুই নম্বর, exact boundary value বা tricky negative case বাদ পড়ে যায়। তখন team lead review-তে পুরো suite reject হয়, আর production-এ critical bug থেকে যায়।

## 4. ROADMAP
1. **Idea 1:** Role of Generative AI in Modern SQA Workflows *(Bullet 1)*
2. **Idea 2:** Prompt Engineering for QA — The 4-Part Prompt Formula *(Bullet 2)*
3. **Idea 3:** Feeding User Stories, Acceptance Criteria & Privacy Rules *(Bullet 2)*
4. **Idea 4:** Spotting AI Hallucinations (Invented Rules, Phantom UI, Wrong Oracles) *(Bullet 3)*
5. **Idea 5:** Catching AI Blind Spots & Missing Edge Cases *(Bullet 3)*
6. **Idea 6:** Human-in-the-Loop (HITL) Verification — The 4-Step QA Gate *(Bullet 4)*

---

## Idea 1: Role of Generative AI in Modern SQA Workflows

**a. What it is**
সহজ কথায়, Generative AI (যেমন ChatGPT, Claude, বা Gemini) একজন Junior QA-এর কাজের speed অনেক বাড়িয়ে দেয়। Requirement পড়ে প্রথম যে draft Test Case list-টা বানাতে আগে ২ ঘণ্টা লাগত, AI সেটা কয়েক সেকেন্ডে দাঁড় করিয়ে দেয়। কিন্তু AI নিজে কোনো product-এর মালিক না—সে শুধু একটা **draft** বানায়, final decision নেয় human QA।
- **Formal definition:** In modern SQA workflows, Generative AI acts as a **force multiplier and drafting assistant** that accelerates test analysis and test case drafting from requirements, while remaining a **non-oracle** whose output must be verified by a human tester (aligned with ISTQB CT-GenAI: [istqb.org](https://www.istqb.org/)).

**b. Why it exists**
Sprint-এ সময় খুব কম থাকে। Developer-রা যখন feature বানায়, QA-কে দ্রুত Test Scenarios, Test Cases, এবং Test Data রেডি করতে হয়। হাত দিয়ে ৩০–৪০টা boilerplate Test Case লিখতে গেলে সময় নষ্ট হয়, আবার তাড়াহুড়োতে কিছু basic positive/negative idea মাথায় আসেও না। AI এখানে দুইটা কাজে লাগে: এক নম্বর brainstorming partner হিসেবে নতুন test idea দেয়, দুই নম্বর standard table বা template format-এ দ্রুত draft লিখে দেয়।

**c. How it works**
```text
[User Story + AC] ──► [Structured QA Prompt] ──► [AI Draft Test Cases]
                                                        │
[Production-Ready Suite] ◄── [Human QA Review & Fix] ◄──┘
```
১. QA আগে User Story এবং Acceptance Criteria (AC) ভালো করে পড়ে।
২. Clear context সহ AI-কে prompt দেয় যাতে একটা initial draft তৈরি হয়।
৩. AI-এর output-টাকে final truth না ধরে rough draft হিসেবে নেয়।
৪. QA নিজের EP, BVA, Decision Table জ্ঞান দিয়ে ভুল বাদ দেয়, missing edge case যোগ করে, আর format ঠিক করে।

**d. Worked example**
আমাদের demo app-এর **Login Flow** ধরুন (`rahim@test.com` / `Pass@123`, 5 failed attempts-এ 15 minutes lockout)। আপনার হাতে মাত্র ৩০ মিনিট সময় আছে sprint-এর Login Test Cases রেডি করার। আপনি AI-কে বললেন Login-এর AC অনুযায়ী draft Test Case বানাতে। AI ১০ সেকেন্ডে ১০টা draft case দিল। এখন আপনি zero থেকে টাইপ না করে, এই ১০টা draft-এর ভেতর থেকে ভুলগুলো ঠিক করে আর missing boundary (`4` vs `5` failed attempts) যোগ করে ১৫ মিনিটেই clean suite রেডি করে ফেললেন।

**e. In real teams**
Agile team-এ Sprint Planning বা Test Design phase-এ QA Engineer-রা AI use করে। তবে mature team-গুলোতে company-approved enterprise AI tool (যেমন internal Copilot বা enterprise ChatGPT/Claude) use করা হয়, এবং Jira বা TestRail/Google Sheets-এ upload করার আগে peer QA বা QA Lead review করে।

**f. Edge cases & gotchas**
- **Shortcut Trap:** অনেকে AI-এর output একবারও না পড়ে সরাসরি TestRail বা Google Sheets-এ তুলে দেয়। এতে fake feature-এর test ঢুকে যায়।
- **Over-reliance:** Junior QA নিজে Test Design (EP, BVA) না শিখে শুধু AI-এর ওপর নির্ভর করলে, AI কখন ভুল করছে সেটা ধরতেই পারবে না।
- **Context Loss:** AI আপনার পুরোনো bug history বা real database structure জানে না, তাই সে শুধু general guess করে।

**g. Dev bridge**
একজন developer হিসেবে আপনি যেমন GitHub Copilot বা AI দিয়ে boilerplate code লেখেন কিন্তু code review আর logic check না করে সরাসরি `main` branch-এ merge করেন না—QA-র ক্ষেত্রেও AI-generated Test Case হলো ঠিক সেই unreviewed PR, যেটা human review ছাড়া merge করা যায় না।

**h. Connects to**
এখন আমরা বুঝলাম AI হলো assistant, oracle না। পরের idea-তে দেখব এই assistant-কে ঠিক কীভাবে clear instruction বা **Prompt** দিতে হয় যাতে ভালো draft আসে।

**i. Quick check**
AI-generated Test Case-কে কেন "Oracle" বা final truth বলা যায় না?
*Answer:* কারণ LLM probability দিয়ে শব্দ guess করে—সে requirement না বুঝেই নিয়ম বানিয়ে ফেলতে পারে (hallucination) বা important edge case মিস করতে পারে। তাই human verification ছাড়া এটা final না।

---

## Idea 2: Prompt Engineering for QA — The 4-Part Prompt Formula

**a. What it is**
Prompt Engineering মানে হলো AI-কে এমন clear এবং structured way-তে প্রশ্ন বা কাজ দেওয়া, যাতে সে এলোমেলো উত্তর না দিয়ে ঠিক আপনার দরকারি format আর rules মেনে Test Case বানায়। ভাসা-ভাসা prompt দিলে AI-ও ভাসা-ভাসা উত্তর দেয়।
- **Formal definition:** **Prompt Engineering for QA** is the practice of structuring instructions with explicit **Role, System Context, Acceptance Criteria/Constraints, and Output Format** so a Large Language Model produces accurate, traceable, and template-compliant draft test cases.

**b. Why it exists**
একজন beginner যদি AI-কে লেখে `"Write test cases for login"`, তাহলে AI নিজের মনমতো Google login, Forgot Password, OTP, Biometric—সব কিছু নিয়ে ২০টা অপ্রয়োজনীয় Test Case বানিয়ে দেবে, যেগুলো আপনার demo app-এ হয়তো নেই-ই! আর format-ও হবে plain paragraph, যা Google Sheets বা Jira-তে তোলা যায় না।

**c. How it works**
ভালো QA prompt-এ ৪টা fixed অংশ থাকে (**R-C-C-F**):
1. **Role (ভূমিকা):** AI-কে বলুন সে কে—যেমন `"Act as a Senior QA Engineer"`।
2. **Context (App-এর তথ্য):** কোন app, কোন page, কী কী field আছে, আর কী নেই (out of scope)।
3. **Criteria & Techniques (নিয়ম ও technique):** Exact Acceptance Criteria দিন এবং বলে দিন EP, BVA, বা Positive/Negative কোন technique use করবে।
4. **Format (Output কেমন হবে):** Exact column নাম বলে দিন—যেমন `TC ID, Title, Preconditions, Test Data, Steps, Expected Result, Priority`।

**d. Worked example**
- **Bad Prompt:** `"Give me login test cases."` → AI অপ্রয়োজনীয় OTP ও Social Login-এর test case বানিয়ে ফেলবে।
- **Good 4-Part Prompt (Login):**
  - **Role:** Act as a Senior SQA Engineer.
  - **Context:** Demo E-Commerce Web App Login page (Email field, Password field, Login button only). Valid user: `rahim@test.com` / `Pass@123`. Out of scope: Social Login, Forgot Password.
  - **Criteria:** Lock account for 15 minutes after **5 consecutive failed attempts**. Apply Positive, Negative, and BVA (4th vs 5th attempt).
  - **Format:** Output as a Markdown table with columns: `TC ID | Title | Priority | Preconditions | Test Data | Steps | Expected Result`.

**e. In real teams**
ভালো QA team-গুলো নিজেদের Confluence বা Notion-এ shared **Prompt Templates** বানিয়ে রাখে। এতে সব QA একই standard format-এ AI থেকে draft পায় এবং পরে Google Sheets বা Jira Xray/Zephyr-এ import করা সহজ হয়।

**f. Edge cases & gotchas**
- **Missing "Out of Scope":** Prompt-এ কী নেই সেটা না বললে AI default হিসেবে "Remember Me" বা "CAPTCHA"-এর test case ঢুকিয়ে দেয়।
- **No Technique Mentioned:** শুধু "edge cases দাও" বললে AI generic জিনিস দেয়; explicit-ভাবে `EP / BVA` লিখলে অনেক sharp case আসে।
- **Too Many Features in One Prompt:** পুরো app-এর ১০টা page এক prompt-এ দিলে AI মাঝের details ভুলে যায়। এক feature-এ এক prompt দিন।

**g. Dev bridge**
Prompt লেখাটা অনেকটা **API Request Payload** পাঠানোর মতো—আপনি যেমন API-তে exact JSON schema আর required fields না পাঠালে `400 Bad Request` বা ভুল response পান, তেমনি AI-কেও exact schema (Format + Context + Constraints) না দিলে garbage output আসে।

**h. Connects to**
৪-part formula তো জানলাম। এবার পরের idea-তে দেখব User Story আর Acceptance Criteria কীভাবে safe-ভাবে AI-কে feed করতে হয় এবং কোন data কখনোই দেওয়া উচিত না।

**i. Quick check**
`"Write test cases for login"`—এই prompt-এ ৪-part formula-র কোন কোন জিনিস missing আছে?
*Answer:* Role, App Context (কী কী field আছে / out of scope), exact Acceptance Criteria (যেমন 5 failed attempts rule), এবং Output Table Format—সবগুলোই missing।

---

## Idea 3: Feeding User Stories, Acceptance Criteria & Privacy Rules

**a. What it is**
User Story আর Acceptance Criteria (AC) হলো QA-র মূল reference। AI-কে শুধু feature-এর নাম না দিয়ে, পুরো User Story এবং `Given-When-Then` AC-টা পরিষ্কারভাবে দিলে AI প্রতিটা condition ধরে আলাদা Test Case বানাতে পারে। সাথে একটা জরুরি নিয়ম আছে: company-র secret বা real customer data কখনোই public AI-তে paste করা যাবে না।
- **Formal definition:** Grounding prompts in **User Stories and Acceptance Criteria** constrains the model to specified business rules, while **AI Data Privacy Governance** prohibits sharing PII, credentials, or confidential company assets with unapproved public LLMs (avoiding "Shadow AI").

**b. Why it exists**
আপনি যদি শুধু নিজের ভাষায় ছোট করে summarize করে AI-কে দেন, তাহলে AC-র ছোট ছোট condition (যেমন `"lockout lasts 15 minutes"` বা `"case-insensitive email"`) বাদ পড়ে যাবে। আবার অনেকেই তাড়াহুড়ো করে real database dump, real user-এর email/password, বা client-এর confidential doc public ChatGPT-তে paste করে দেন—যা company-র security policy ভেঙে ফেলে।

**c. How it works**
১. Jira বা requirement doc থেকে User Story ও `Given-When-Then` AC কপি করুন।
২. **Sanitize করুন (Privacy Check):** Real API key, real customer email/phone, বা client-এর নাম থাকলে সেগুলো dummy data (যেমন `rahim@test.com`, `Pass@123`) দিয়ে replace করুন।
৩. AC-র প্রতিটা bullet-কে numbered list হিসেবে prompt-এ দিন।
৪. AI-কে বলুন: `"Generate test cases strictly from the Acceptance Criteria below. Do not invent features not listed here."`

**d. Worked example**
আমাদের demo app Login-এর জন্য sanitized User Story ও AC:
- **Story:** As a registered user, I want to log in with my email and password so that I can access my dashboard.
- **AC-1:** Valid email (`rahim@test.com`) + valid password (`Pass@123`) → redirect to Dashboard.
- **AC-2:** Invalid password → show `"Invalid email or password"`.
- **AC-3:** **5 consecutive failed attempts** → lock account for 15 minutes and show `"Account locked for 15 minutes"`.
এখানে আমরা real production password না দিয়ে dummy test data `rahim@test.com` / `Pass@123` দিলাম এবং AI-কে strictly AC-1, AC-2, AC-3 ফলো করতে বললাম।

**e. In real teams**
অনেক IT company-তে public ChatGPT/Gemini-তে internal requirement paste করা নিষিদ্ধ (NDA ও data privacy-র কারণে)। তারা private enterprise LLM use করে, অথবা QA-রা dummy/anonymized requirement দিয়ে prompt করে ([astqb.org](https://www.astqb.org/) / Shadow AI risk)।

**f. Edge cases & gotchas**
- **Ambiguous AC:** AC নিজেই যদি clear না হয় (যেমন "Password must be strong" কিন্তু rule লেখা নেই), তাহলে AI নিজের মনমতো rule বানিয়ে নেবে। আগে AC clear করতে হবে (M02 V01-এর নিয়ম)।
- **Shadow AI Risk:** Real bug screenshot বা customer PII public tool-এ দিলে data leak হতে পারে।
- **Hidden Rules:** অনেক সময় error message-এর exact text UX doc-এ থাকে, AC-তে থাকে না—সেটা prompt-এ যোগ না করলে AI ভুল message লিখে দেবে।

**g. Dev bridge**
Developer-রা যেমন `.env` file বা production DB password কখনোই GitHub public repo বা public AI chat-এ paste করে না, QA-রাও তেমনি production data বা secret spec কখনো public LLM-এ দেয় না।

**h. Connects to**
ভালো prompt আর AC দেওয়ার পরও AI কিন্তু মানুষ না—সে মাঝে মাঝে এমন সব জিনিস বানিয়ে ফেলে যা requirement-এ নেই। পরের idea-তে দেখব কীভাবে এই **AI Hallucinations** ধরতে হয়।

**i. Quick check**
একজন QA যদি Jira থেকে client-এর real user email ও API token কপি করে public ChatGPT-তে দেয়, এটা কী ধরনের problem?
*Answer:* এটা data privacy ও security violation (Shadow AI risk)। সবসময় dummy test data (যেমন `rahim@test.com`) use করতে হবে।

---

## Idea 4: Spotting AI Hallucinations (Invented Rules, Phantom UI, Wrong Oracles)

**a. What it is**
**AI Hallucination** মানে হলো AI এমন তথ্য বা Test Case বানিয়ে দেয় যা দেখতে খুব confident ও professional লাগে, কিন্তু বাস্তবে আপনার requirement বা app-এ তা নেই। LLM যেহেতু probability দিয়ে শব্দ জোড়া লাগায়, তাই সে অনেক সময় "usually login page-এ থাকে" ভেবে এমন জিনিসও লিখে দেয় যা আপনার app-এ বানানোই হয়নি।
- **Formal definition:** An **AI Hallucination** in test case generation is a fabricated output that sounds plausible but contradicts or goes beyond the provided requirements—such as **invented business rules, phantom UI elements/APIs, or flawed test oracles** ([isqi.org](https://www.isqi.org/)).

**b. Why it exists**
AI internet-এর হাজার হাজার e-commerce ও SaaS app-এর data পড়ে trained। তাই আপনি "Login page" বললেই তার মাথায় চলে আসে: `"Forgot Password"`, `"Login with Google"`, `"CAPTCHA after 3 tries"`, `"2FA OTP"`। যদি আপনার demo app-এ এসব না থাকে, তবুও AI এগুলো Test Case হিসেবে ঢুকিয়ে দেবে। আপনি না দেখে চালালে সব Fail হবে বা অযথা সময় নষ্ট হবে।

**c. How it works**
QA হিসেবে AI-এর প্রতিটা Test Case-এ ৩ ধরনের hallucination খুঁজবেন:
1. **Invented Business Rules:** Requirement-এ লেখা ছিল **5 failed attempts**-এ lock হবে, কিন্তু AI লিখে দিল `"Lock after 3 failed attempts"` বা `"Lock permanently until admin unlocks"`।
2. **Phantom UI Elements / Workflows:** App-এ শুধু Email, Password আর Login button আছে, কিন্তু AI লিখে দিল `"Click 'Login with Google' button"` বা `"Verify Wishlist icon"` (ISTQB CT-GenAI-এর classic example: order email চাইলে AI wishlist test বানিয়ে দেয়)।
3. **Flawed Test Oracles (ভুল Expected Result):** Negative test-এ AI লিখে দিল `"Expected: Login succeeds with warning"` অথবা error message-এর text নিজের মনমতো বানিয়ে দিল।

**d. Worked example**
আমরা Login AC (`rahim@test.com` / `Pass@123`, 5 failed attempts) দিয়ে AI-কে generate করতে দিলাম। AI-এর output-এ এমন ৩টা hallucination ধরা পড়ল:
- `AI-TC-04`: *"Click 'Forgot Password' link and verify reset email."* → **Phantom UI** (আমাদের Login story-তে Forgot Password নেই)।
- `AI-TC-05`: *"Enter wrong password 3 times and verify account is locked."* → **Invented Rule** (AC-তে **5** times বলা আছে, 3 times না)।
- `AI-TC-06`: *"Enter invalid email format → Expected: Page reloads silently."* → **Flawed Oracle** (AC-তে error message দেখানোর কথা)।

**e. In real teams**
Test Review-র সময় QA-রা প্রতিটা AI-generated Test Case-কে Requirement Traceability Matrix (RTM) বা AC ID-র সাথে মেলায়। যে Test Case-এর বিপরীতে কোনো AC ID পাওয়া যায় না, সেটাই হয় hallucination, নয়তো out-of-scope—সাথে সাথে বাদ দেওয়া হয়।

**f. Edge cases & gotchas**
- **Confident Tone Trap:** AI ভুল কথাও খুব সুন্দর ইংরেজিতে এবং `TC-01` format-এ লেখে, তাই প্রথম দেখায় ঠিক মনে হয়।
- **Subtle Number Drift:** বড় prompt-এ `5 attempts` বা `15 minutes`-এর জায়গায় AI `3 attempts` বা `30 minutes` লিখে দিতে পারে—সংখ্যাগুলো অবশ্যই double-check করতে হবে।

**g. Dev bridge**
এটা অনেকটা AI coding assistant-এর মতো—যেমন ChatGPT মাঝে মাঝে এমন একটা npm package বা JavaScript method-এর নাম বলে দেয় যা বাস্তবে exist-ই করে না। Developer যেমন run বা docs check করে ধরে, QA-ও তেমনি AC দেখে hallucination ধরে।

**h. Connects to**
AI শুধু বাড়তি বা ভুল জিনিস বানায় না (Hallucination), সে অনেক জরুরি জিনিস **বাদও দিয়ে দেয়**। পরের idea-তে দেখব AI-এর **Blind Spots ও Missing Edge Cases**।

**i. Quick check**
AI যদি Login AC-তে থাকা `"5 failed attempts"`-এর বদলে `"3 failed attempts"` লিখে দেয়, এটা কোন ধরনের hallucination?
*Answer:* **Invented / Altered Business Rule** hallucination—কারণ এটা দেওয়া requirement-এর সংখ্যাকে ভুলভাবে বদলে দিয়েছে।

---

## Idea 5: Catching AI Blind Spots & Missing Edge Cases

**a. What it is**
Hallucination হলো AI যা *বেশি বা ভুল* বানিয়েছে, আর **Blind Spot** হলো AI যা *বানানো উচিত ছিল কিন্তু বাদ দিয়ে দিয়েছে*। AI usually obvious "happy path" আর সহজ negative case-গুলো লিখে ফেলে, কিন্তু subtle boundary value, error masking, বা real-world input trap-গুলো মিস করে যায়।
- **Formal definition:** **AI Blind Spots** are critical test conditions, boundary values, state interactions, and non-obvious negative inputs omitted by a generative model because it defaults to common, surface-level patterns.

**b. Why it exists**
AI কোনো real user-এর মতো app ব্যবহার করে না, আর সে আপনার আগের module-এর **EP, BVA, বা Invalid Isolation** rules নিজে থেকে apply করে না যদি না আপনি বারবার মনে করিয়ে দেন। তাই AI `"Invalid password"` নামে একটা generic case লিখেই থেমে যায়—কিন্তু **4th failed attempt vs 5th failed attempt** বা **spaces inside email** চেক করে না।

**c. How it works**
AI-এর draft হাতে পেয়ে QA ৫টা common blind spot চেক করে:
1. **Exact Boundaries (BVA):** Count বা limit-এর ঠিক আগের আর ঠিক পরের value আছে কি না (যেমন 4th failed attempt = still allowed, 5th failed attempt = locked)।
2. **State Recovery / Reset:** Lock হওয়ার পর ১৫ মিনিট শেষ হলে বা মাঝে valid login করলে counter reset হয় কি না।
3. **Invalid Isolation (Error Masking):** AI একসাথে `"Invalid email AND invalid password"` দিয়ে একটা case বানায়—এতে কোন error-টা কাজ করছে বোঝা যায় না।
4. **Input Trimming & Spaces:** `" rahim@test.com "` (leading/trailing space) বা empty string `""` বা case sensitivity (`RAHIM@TEST.COM`)।
5. **Security / UI Basics:** Password field masked (`••••`) আছে কি না, বা error message থেকে user account exist করে কি না তা leak হচ্ছে কি না।

**d. Worked example**
Login (`rahim@test.com` / `Pass@123`, 5 failed attempts)-এর AI draft-এ:
- AI দিয়েছে: `TC-01 Valid Login`, `TC-02 Wrong Password`, `TC-03 Empty Fields`।
- **AI কী মিস করেছে (Blind Spots)?**
  1. **4th failed attempt** (4th বার ভুল করলে lock *হওয়া উচিত না*, warning দেবে—BVA edge!)
  2. **5th failed attempt** (ঠিক 5th বার ভুল করলে 15-min lock হবে)
  3. **Valid password on 6th attempt while locked** (lock অবস্থায় সঠিক `Pass@123` দিলেও ঢুকতে দেওয়া যাবে না!)
  4. **Mixed invalid input** (AI `invalid email + wrong pass` একসাথে দিয়েছে → আলাদা করতে হবে)।

**e. In real teams**
Senior QA-রা AI-কে শুধু "একটা draft" বানাতে বলে, আর নিজেরা **Edge-Case Checklist** (BVA, State Transition, Empty/Space, Error Masking) চালিয়ে missing case-গুলো যোগ করে।

**f. Edge cases & gotchas**
- **False Sense of Coverage:** AI ২০টা Test Case দিলে মনে হয় "সব cover হয়ে গেছে!"—আসলে হয়তো ২০টার মধ্যে ১৫টাই একই happy path-এর ভিন্ন রূপ, আর আসল boundary-টা বাদ।
- **Copy-Paste Trap:** AI অনেক সময় `TC-02` আর `TC-03`-এ একই step একটু ঘুরিয়ে দুবার লেখে (duplicate test cases)।

**g. Dev bridge**
Developer-রা যেমন AI দিয়ে unit test বানালে AI `null`, `empty array`, বা `off-by-one` (`<` vs `<=`) case-গুলো মিস করে এবং developer-কে নিজে যোগ করতে হয়, QA-তেও BVA আর state-reset case-গুলো human QA-কেই যোগ করতে হয়।

**h. Connects to**
তাহলে আমরা জানলাম AI কী ভুল করে (Idea 4) আর কী বাদ দেয় (Idea 5)। এবার শেষ idea-তে দেখব এই সব কিছু মিলিয়ে **Human-in-the-Loop (HITL) Verification**-এর exact ৪-step process কী।

**i. Quick check**
Login-এ 5 failed attempts-এ account lock হয়। AI শুধু `1 failed attempt` আর `5 failed attempts` লিখেছে—এখানে কোন critical BVA blind spot-টা মিস হয়েছে?
*Answer:* **4th failed attempt** (lock হওয়ার ঠিক আগের boundary—এখানে lock হওয়া যাবে না) এবং **lock অবস্থায় valid password** দিয়ে login করার চেষ্টা।

---

## Idea 6: Human-in-the-Loop (HITL) Verification — The 4-Step QA Gate

**a. What it is**
**Human-in-the-Loop (HITL)** মানে হলো AI-এর কাজ কখনোই সরাসরি final হিসেবে যাবে না—মাঝখানে human QA একটা strict verification gate হিসেবে দাঁড়াবে। এই gate-এ QA ৪টা কাজ করে AI-এর rough draft-কে production-ready Test Suite-এ রূপান্তর করে।
- **Formal definition:** **Human-in-the-Loop (HITL) Verification** is a mandatory governance step where a human QA engineer reviews, filters, refines, and enriches AI-generated test artifacts against actual requirements, test design techniques, and project standards before execution or sign-off ([istqb.org](https://www.istqb.org/)).

**b. Why it exists**
Human verification ছাড়া AI-এর output team-এ দিলে ভুল bug report হবে, invalid test fail হবে, আর আসল bug miss হবে। HITL নিশ্চিত করে যে AI-এর **speed** আর human-এর **domain judgment**—দুটোই একসাথে কাজ করছে।

**c. How it works (The 4-Step QA Gate)**
1. **Step 1 — Align with AC (Requirement & Scope Check):** প্রতিটা AI Test Case-কে User Story / AC-র সাথে মেলান। Phantom UI বা invented rule (hallucination) থাকলে delete করুন।
2. **Step 2 — Verify Oracles & Test Data (Real Values Check):** Generic placeholder (`"valid user"`) বদলে exact test data বসান (`rahim@test.com` / `Pass@123`) এবং Expected Result AC-র সাথে মিলিয়ে ঠিক করুন।
3. **Step 3 — Fill Blind Spots & Deduplicate (EP/BVA Check):** Duplicate case বাদ দিন, mixed invalid input আলাদা করুন, আর missing BVA/edge case (যেমন 4th vs 5th attempt, locked state) যোগ করুন।
4. **Step 4 — Standardize & Trace (Production-Ready Polish):** Proper `TC ID`, `Priority` (High/Medium/Low), আর `Requirement/AC ID` (Traceability) বসিয়ে Google Sheets বা Jira-তে finalize করুন।

**d. Worked example**
Login (`rahim@test.com` / `Pass@123`, 5 failed attempts):
- **Step 1 (Align):** AI-এর `Forgot Password` ও `3 failed attempts` case-গুলো delete করলাম।
- **Step 2 (Data/Oracle):** `"test@example.com"` বদলে `rahim@test.com` / `Pass@123` বসালাম, আর exact error `"Invalid email or password"` ঠিক করলাম।
- **Step 3 (Fill Gaps):** Duplicate case সরালাম এবং `4th failed attempt` (No Lock) ও `Valid login while locked` (Blocked) যোগ করলাম।
- **Step 4 (Standardize):** `TC-LOG-01` থেকে `TC-LOG-06` পর্যন্ত ID, Priority (`P1 High`), এবং `AC-1..AC-3` tag দিয়ে production-ready করে দিলাম।

**e. In real teams**
High-risk feature (যেমন Payment বা Auth/Login) হলে AI-generated suite-এ strict peer review হয় (ISTQB: **Risk-Proportional Evaluation** — [surikoo.ai](https://surikoo.ai/)). Low-risk static page-এ review দ্রুত হয়, কিন্তু critical flow-এ প্রতিটা line verify করা বাধ্যতামূলক।

**f. Edge cases & gotchas**
- **Rubber-Stamping:** শুধু ২ সেকেন্ড চোখ বুলিয়ে "Looks good" বলে দেওয়া HITL না—প্রতিটা AC আর boundary হাতে ধরে মেলানোই HITL।
- **Forgetting Priority:** AI প্রায়ই সব Test Case-কে `High` priority দিয়ে দেয়। QA-কে business impact বুঝে `High / Medium / Low` ঠিক করতে হয়।

**g. Dev bridge**
Code review-তে যেমন linter + human reviewer মিলে unused code সরায়ে, edge case ধরে, আর naming convention ঠিক করে PR approve করে—HITL-ও ঠিক তেমনি AI Test Suite-এর জন্য QA-র code review।

**h. Connects to**
এই ৬টা idea মিলেই তৈরি হয় complete AI-Assisted QA workflow। এবার পুরো জিনিসটা **Walkthrough Demo**-তে আমাদের Login flow-এর ওপর একসাথে করে দেখব।

**i. Quick check**
HITL Verification-এর ৪টা step কী কী?
*Answer:* (1) Align with AC (hallucination বাদ), (2) Verify Oracles & Test Data, (3) Fill Blind Spots & Deduplicate (EP/BVA), (4) Standardize & Trace (ID, Priority, AC tag)।

---

## MENTAL MODEL DIAGRAM
```text
  [User Story + AC (Sanitized)]
               │
               ▼
  [4-Part Prompt: Role + Context + Criteria + Format]
               │
               ▼
  [AI Draft Suite] ──► Watch out for:
                       • Hallucinations (Phantom UI / Wrong Rules)
                       • Blind Spots (Missing BVA / Error Masking)
               │
               ▼
  [HITL 4-Step Gate]: 1. Align AC → 2. Fix Data/Oracle → 3. Add BVA/Gaps → 4. ID/Priority
               │
               ▼
  [Production-Ready Test Suite (Verified & Traceable)]
```

---

## WALKTHROUGH DEMO: AI-Assisted Login Test Suite (Generate → Spot Flaws → Refine)

**Goal:** আমাদের demo app-এর **Login Flow** (`rahim@test.com` / `Pass@123`, 5 failed attempts = 15-min lock)-এর জন্য AI দিয়ে draft বানিয়ে HITL 4-Step Gate দিয়ে production-ready 6-case suite বানানো।

- **Step 1 — Feed Sanitized 4-Part Prompt:**
  - **Role:** Senior QA Engineer
  - **Context:** Demo app Login page (Email, Password, Login button only). Valid: `rahim@test.com` / `Pass@123`. Out of scope: Forgot Password, Social Login.
  - **Criteria:** AC-1 Valid login → Dashboard; AC-2 Wrong credentials → `"Invalid email or password"`; AC-3 5 consecutive failed attempts → 15-min lockout.
  - **Format:** Table (`TC ID | Title | Priority | Test Data | Expected Result`).

- **Step 2 — Inspect Raw AI Draft (Spot 3 Flaws):**
  1. `AI-TC-03`: *"Click Forgot Password link"* → **Hallucination (Phantom UI)** → **DELETE**
  2. `AI-TC-04`: *"3 failed attempts locks account"* → **Hallucination (Wrong Rule: 3 vs 5)** → **FIX to 5**
  3. *Missing:* 4th failed attempt (BVA before lock) & valid login attempt *while locked* → **Blind Spot** → **ADD**

- **Step 3 — Production-Ready Refined Suite (6 Verified Cases):**

| TC ID | Title | Priority | Test Data | Expected Result | AC |
|---|---|---|---|---|---|
| `TC-LOG-01` | Valid Login | High | `rahim@test.com` / `Pass@123` | Redirects to Dashboard | AC-1 |
| `TC-LOG-02` | Invalid Password (Single) | High | `rahim@test.com` / `Wrong@123` | `"Invalid email or password"` | AC-2 |
| `TC-LOG-03` | Unregistered Email | Medium | `unknown@test.com` / `Pass@123` | `"Invalid email or password"` | AC-2 |
| `TC-LOG-04` | 4th Failed Attempt (BVA) | High | `rahim@test.com` / `Wrong@1` (×4) | Error shown, NOT locked | AC-3 |
| `TC-LOG-05` | 5th Failed Attempt Lockout | High | `rahim@test.com` / `Wrong@1` (×5) | Locked for 15 minutes | AC-3 |
| `TC-LOG-06` | Valid Login While Locked | High | `rahim@test.com` / `Pass@123` | Blocked until 15 min ends | AC-3 |

---

## GLOSSARY
- **Generative AI (GenAI):** যে AI text বা Test Case-এর মতো নতুন content তৈরি করতে পারে।
- **Prompt Engineering:** AI-কে clear structure ও rules দিয়ে exact output বের করে আনার technique।
- **AI Hallucination:** AI-এর বানানো এমন ভুল তথ্য বা feature যা বাস্তবে app বা requirement-এ নেই।
- **Blind Spot:** AI-এর বাদ দিয়ে যাওয়া জরুরি edge case বা boundary condition।
- **Human-in-the-Loop (HITL):** AI-এর কাজ final করার আগে human QA-র mandatory review ও verification ধাপ।
- **Test Oracle:** কোনো test-এর output ঠিক না ভুল, তা বোঝার আসল reference (যেমন Acceptance Criteria)।
- **Shadow AI:** Company-র approval ছাড়া public AI tool-এ sensitive বা confidential data দিয়ে কাজ করা।

---

## MEMORY HOOKS
1. **AI = Assistant, Not Oracle:** AI draft বানায়, final judge আপনি।
2. **R-C-C-F Prompt:** Role + Context + Criteria + Format না দিলে garbage আসবে।
3. **Dummy Data Only:** Public AI-তে কখনোই real user data না, শুধু `rahim@test.com`-এর মতো dummy data।
4. **3 Hallucinations:** Phantom UI, Invented Rule, Flawed Oracle—AC দেখে সাথে সাথে কাটুন।
5. **BVA + State = Human Job:** 4th vs 5th attempt আর locked state AI প্রায়ই মিস করে, আপনি যোগ করবেন।
6. **4-Step HITL Gate:** Align AC → Fix Data/Oracle → Fill BVA/Gaps → ID/Priority।
