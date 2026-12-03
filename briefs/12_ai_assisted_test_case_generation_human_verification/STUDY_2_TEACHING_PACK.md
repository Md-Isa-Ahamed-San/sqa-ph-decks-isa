# M02 V06 — AI-Assisted Test Case Generation & Human Verification: Teaching Pack

## 1. STORY OR ANALOGY OPTIONS

### Option A (`CHOSEN`): Tariq এবং তার Super-Fast Intern
- **Story (4–6 lines):** নতুন Junior QA **Tariq**-কে sprint-এ ৩০ মিনিটের মধ্যে Login page-এর Test Case রেডি করতে হবে। তার সাথে আছে এক super-fast intern (AI), যে মাত্র ১০ সেকেন্ডে ঝকঝকে ১০টা Test Case লিখে ফেলে! কিন্তু Tariq যখন line বাই line পড়ে, দেখে intern নিজের মন থেকে `"Forgot Password"`-এর test লিখে দিয়েছে (যা app-এ নেই!), আর `5 failed attempts`-এর জায়গায় `3 failed attempts` বসিয়েছে। শুধু তাই না, 4th failed attempt-এর boundary check-টাও সে ভুলে গেছে। Tariq বুঝল: intern খুব fast draft বানায়, কিন্তু final sign-off দেওয়ার আগে **Tariq-কেই** প্রতিটা line verify করতে হবে।
- **Which idea it explains best:** Idea 1 (Assistant vs Oracle), Idea 4 (Hallucinations), Idea 5 (Blind Spots), এবং Idea 6 (HITL 4-Step Gate)।
- **Where it breaks down:** Real human intern অভিজ্ঞ হলে ভুল কমে, কিন্তু LLM সবসময় probabilistic—তাই প্রতিবারই check করতে হবে।
- **Facts to verify:** None (everyday workplace analogy with fictional character Tariq).

### Option B: Airplane Autopilot vs Pilot
- **Story (4–6 lines):** একজন pilot যখন আকাশে plane চালায়, Autopilot পুরো route smooth-ভাবে সামলে নেয়। কিন্তু খারাপ আবহাওয়া বা ঠিক runway-তে landing-এর সময় pilot কখনোই চোখ বন্ধ করে বসে থাকে না—নিজেই control হাতে নেয়। AI-ও ঠিক তেমন: regular draft কাজ সে করে দেবে, কিন্তু tricky edge আর final landing (sign-off) human QA-র হাতে।
- **Which idea it explains best:** Idea 1 ও Idea 6 (Human-in-the-Loop)।
- **Where it breaks down:** Autopilot hallucinate করে নতুন runway বানিয়ে ফেলে না, কিন্তু GenAI বানিয়ে ফেলে।
- **Facts to verify:** None.

### Option C: Restaurant Menu Auto-Translator
- **Story (4–6 lines):** একটি নতুন restaurant-এর owner তাড়াহুড়ো করে পুরো বাংলা menu English-এ auto-translate করে ছাপিয়ে ফেলল। দেখতে সুন্দর লাগলেও, কিছু খাবারের নাম এমন অদ্ভুত হয়ে গেল যা kitchen-এ বানানোই হয় না! কোনো মানুষ একবার পড়ে দেখলে এই ভুলগুলো ৫ মিনিটেই ধরা পড়ত।
- **Which idea it explains best:** Idea 4 (Confident-looking Hallucinations)।
- **Where it breaks down:** Translation-এ শুধু ভাষা ভুল হয়, কিন্তু Test Case-এ boundary আর business logic দুটোই miss হয়।
- **Facts to verify:** None.

> **Why Option A is CHOSEN:** Tariq-এর super-fast intern analogy-টা একাই পুরো video-র arc—speed (drafting), hallucination (বানিয়ে লেখা), blind spot (edge বাদ দেওয়া), এবং HITL review—সবগুলো একসাথে cover করে।

---

## 2. COMMON MISTAKES AND CONFUSIONS

| Confusion (Beginner যা ভাবে) | Correct Understanding (আসল নিয়ম) | One Line to Say on Video |
|---|---|---|
| "AI যা লিখেছে তা-ই final Test Case, copy-paste করলেই হলো।" | AI শুধু draft বানায়, oracle না; requirement দেখে verify না করলে fake test ঢুকে যায়। | "AI হলো আপনার fast assistant, final judge না—verify ছাড়া copy-paste করবেন না।" |
| "ছোট prompt দিলেই AI সব বুঝে নেবে।" | Vague prompt দিলে AI নিজের মনমতো features যোগ করে দেয়। | "ভাসা-ভাসা prompt দিলে AI নিজের মনমতো feature বানিয়ে নেবে, তাই R-C-C-F format দিন।" |
| "AI ২০টা Test Case দিলে মানে 100% coverage হয়ে গেছে।" | অনেক সময় একই happy path ঘুরিয়ে-ফিরিয়ে লেখা থাকে, আসল BVA edge বাদ পড়ে। | "সংখ্যা বেশি মানেই coverage ভালো না—আগে দেখুন BVA আর negative edge আছে কি না।" |
| "Client-এর real requirement ও user data সরাসরি ChatGPT-তে দিলেই হলো।" | Public LLM-এ confidential doc বা real PII দেওয়া security ও privacy risk (Shadow AI)। | "Public AI-তে কখনোই real user data দেবেন না, সবসময় `rahim@test.com`-এর মতো dummy data দেবেন।" |

---

## 3. LIKELY STUDENT QUESTIONS

1. **প্রশ্ন:** কোন AI tool use করব—ChatGPT, Claude, নাকি Gemini?
   **উত্তর:** মূল নিয়ম সব LLM-এই এক—ভালো 4-part prompt (Role, Context, Criteria, Format) আর strict Human-in-the-Loop check। আপনার company যে enterprise tool approve করবে, সেটাই use করবেন।
2. **প্রশ্ন:** AI যদি ভবিষ্যতে অনেক ভালো হয়ে যায়, তাহলে কি Manual QA বা Test Case লেখা বন্ধ হয়ে যাবে?
   **উত্তর:** একদম না—typing-এর সময় কমবে, কিন্তু requirement-এর ফাঁকফোকর ধরা, business risk বোঝা, আর AI-এর ভুল catch করার জন্য human QA-র চাহিদা আরও বাড়বে।
3. **প্রশ্ন:** Prompt একদম perfect হলে কি আর hallucination হবে?
   **উত্তর:** ভালো prompt hallucination অনেক কমিয়ে দেয়, কিন্তু 0% গ্যারান্টি কোনো LLM দেয় না। তাই prompt ভালো হলেও HITL verification বাধ্যতামূলক।
4. **প্রশ্ন:** Company যদি public AI use করতে না দেয়, তখন কী করব?
   **উত্তর:** Company-র internal approved AI use করবেন, অথবা confidential নাম/data সরিয়ে anonymized dummy example (`rahim@test.com`) দিয়ে structure বানিয়ে নেবেন।
5. **প্রশ্ন:** Walkthrough-এ AI ভুল করলে সেটা কি আবার prompt দিয়ে ঠিক করব নাকি নিজে edit করব?
   **উত্তর:** বড় structural ভুল হলে prompt-এ constraint দিয়ে regenerate করতে পারেন, কিন্তু ছোট ২–৩টা ভুল বা boundary যোগ করা নিজে Google Sheets-এ edit করে নিলেই সবচেয়ে দ্রুত হয়।

---

## 4. INTERVIEW QUESTIONS

1. **Question:** How do you use Generative AI in your daily QA workflow without hurting quality? *(Junior QA)*
   - **Model Answer:** I use GenAI as a drafting assistant to speed up test scenario brainstorming and initial test case tables from sanitized User Stories and Acceptance Criteria. I structure prompts with Role, Context, Criteria, and Output Format. Then I strictly apply Human-in-the-Loop review to remove hallucinations, fix test data/oracles, and add missing EP/BVA edge cases before adding them to the test suite.
   - **What the interviewer is really checking:** আপনি কি অন্ধভাবে AI copy-paste করেন, নাকি AI-কে control করে requirement-এর সাথে মিলিয়ে কাজ করেন।

2. **Question:** What is an AI hallucination in test case generation? Give an example. *(Junior QA)*
   - **Model Answer:** An AI hallucination happens when an LLM generates plausible-looking test cases that are not in the requirements—such as inventing UI elements like "Forgot Password", altering business rules like changing "5 failed attempts" to "3", or writing wrong expected results. That is why every AI-generated test case must be traced back to an actual Acceptance Criterion.
   - **What the interviewer is really checking:** আপনি real project-এ AI-এর বানানো ভুল ধরতে পারেন কি না।

3. **Question:** What kind of test cases do AI tools usually miss (blind spots)? *(Junior QA)*
   - **Model Answer:** AI often covers happy paths and basic negative cases well, but misses exact boundary values (like 4th vs 5th failed login attempt), state-transition interactions (trying valid login while locked), error masking from combined invalid inputs, and domain-specific edge cases like leading/trailing spaces.
   - **What the interviewer is really checking:** আপনার নিজের EP, BVA, ও Test Design-এর core জ্ঞান শক্ত আছে কি না।

4. **Question:** What data privacy risks should QA keep in mind when using AI tools? *(Mid/Senior QA)*
   - **Model Answer:** Pasting proprietary specs, production credentials, API keys, or customer PII into unvetted public LLMs creates "Shadow AI" data-leakage risks and violates NDAs. QA teams must use company-approved enterprise AI instances or strictly sanitize/anonymize inputs using dummy test data.
   - **What the interviewer is really checking:** Security ও compliance awareness।

5. **Question:** How do you decide how deeply to review AI-generated test cases? *(Mid/Senior QA)*
   - **Model Answer:** By using risk-proportional evaluation (ISTQB CT-GenAI). High-risk flows like authentication, payments, or data integrity require line-by-line human verification against every AC and boundary, whereas low-risk static UI checks need lighter review.
   - **What the interviewer is really checking:** Time management ও risk-based testing maturity।

---

## 5. BOUNDARY
- **Previous Video (M02 V05):** Decision Table & State Transition Testing — multi-condition logic ও state transitions হাতে কীভাবে design করে, তা ওখানে শেষ হয়েছে; এখানে আমরা শুধু AI draft check করার সময় সেগুলো apply করব।
- **Next Video (M03 V01):** Manual Testing Basics: How to Execute a Test Case — আজকে বানানো ও verify করা Test Case-গুলো কীভাবে demo app-এ run করে Pass/Fail/Blocked লিখতে হয়, তা M03 V01-এ যাবে।

---

## 6. SELF-CHECK
1. Generative AI কি Test Oracle হিসেবে কাজ করতে পারে? কেন?
2. QA Prompt-এর ৪টা অংশ (R-C-C-F) কী কী?
3. AI Hallucination-এর ৩টা ধরন কী কী?
4. AI-এর ২টা common Blind Spot কী যা human QA-কে যোগ করতে হয়?
5. HITL Verification-এর ৪টা step কী কী?

### SELF-CHECK ANSWERS
1. না, কারণ LLM probability দিয়ে শব্দ guess করে—requirement না বুঝেই rule বা UI বানিয়ে ফেলতে পারে (non-oracle)।
2. Role, Context (plus out-of-scope), Criteria/Techniques, এবং Output Format।
3. Invented Business Rules, Phantom UI Elements/Workflows, এবং Flawed Test Oracles।
4. Exact Boundary Values (যেমন 4th vs 5th failed attempt) এবং State/Isolation edge cases (যেমন lock অবস্থায় valid login বা Error Masking)।
5. (1) Align with AC, (2) Verify Oracles & Test Data, (3) Fill Blind Spots & Deduplicate, (4) Standardize & Trace (ID, Priority, AC tag)।

---

## 7. VERIFY LIST
| Fact / Claim | What to Search | Result (Checked) |
|---|---|---|
| ISTQB CT-GenAI stance: GenAI output = draft/starting point (non-oracle), HITL mandatory, Risk-Proportional Evaluation, Shadow AI privacy risk | `ISTQB CT-GenAI hallucination human-in-the-loop` | **Verified** via `istqb.org`, `astqb.org`, `surikoo.ai`, `isqi.org` (2026-12-02 web search). |
| ISTQB CT-GenAI example: LLM inventing unrequested "wishlist" workflow when prompted for order-confirmation email tests | `ISTQB CT-GenAI wishlist hallucination` | **Verified** via `isqi.org` summary in search output (used only as background; script uses Login `rahim@test.com` example). |
