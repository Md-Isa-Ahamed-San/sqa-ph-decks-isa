# STUDY 1 — DEEP DIVE: M01 V03 — Agile & Scrum: QA's Role in Modern Sprints

## COVERAGE TABLE
| Curriculum Bullet | Covered in Idea(s) |
|---|---|
| 1. Agile principles and the Agile Manifesto for testers | Idea 1, Idea 2 |
| 2. Scrum framework: roles, artifacts and ceremonies | Idea 2, Idea 3, Idea 5 |
| 3. User stories, story points and acceptance criteria | Idea 4 |
| 4. QA activities in Sprint Planning, Refinement, Daily Standup and Retrospective | Idea 6, Idea 7 |
| 5. Walkthrough: Walk through one sample sprint and write the QA task for each ceremony | Walkthrough Demo |

---

## 1. TOPIC TYPE
**Concept + Process** — এখানে কোনো tool-এর button click শেখানো main না, বরং Modern Agile ও Scrum team-এ একটা ২-সপ্তাহের sprint কীভাবে চলে আর শুরু থেকে শেষ পর্যন্ত প্রতিটা ceremony-তে QA-এর আসল কাজ কী, সেই পুরো workflow-টা হাতে-কলমে বোঝাটাই main।

## 2. CORE IDEA
**QA কখনো sprint-এর শেষে একা বসে test করে না—Agile ও Scrum-এ QA পুরো sprint জুড়ে Developers team-এর part হয়ে শুরু থেকেই requirement clear করে, তাড়াতাড়ি bug ধরে, আর quality-র guard হিসেবে কাজ করে।**

## 3. WHY A JUNIOR QA CARES
অনেক নতুন Junior QA অফিসে ঢুকে ভাবে, *"Developer-রা আগে পুরো feature বানিয়ে দিক, তারপর আমি test করব।"* এই mindset নিয়ে কাজ করলে sprint-এর প্রথম সপ্তাহে আপনার হাতে কোনো কাজ থাকে না, আর ৯ নম্বর দিনে সব story একসাথে আপনার ঘাড়ে এসে পড়ে। তখন bug পেলেও fix আর retest করার সময় থাকে না, story `Definition of Done` pass করতে পারে না, আর পুরো team pressure-এ পড়ে যায়।

## 4. ROADMAP
1. **Idea 1:** Why Agile Exists & The Agile Manifesto for Testers *(Bullet 1)*
2. **Idea 2:** Agile vs Scrum & The 3 Scrum Accountabilities *(Bullets 1 & 2)*
3. **Idea 3:** Scrum Artifacts & Definition of Done (DoD vs DoR vs Beta) *(Bullet 2)*
4. **Idea 4:** User Stories, Story Points & Acceptance Criteria *(Bullet 3)*
5. **Idea 5:** The Sprint Timebox & The 4 Scrum Events (+ Refinement) *(Bullet 2)*
6. **Idea 6:** Shift-Left Testing & Three Amigos *(Bullet 4)*
7. **Idea 7:** QA Activities in Every Ceremony & Avoiding the Mini-Waterfall Trap *(Bullet 4)*

---

## Idea 1: Why Agile Exists & The Agile Manifesto for Testers

**a. What it is**
পুরোনো **Waterfall** way-তে কাজ চলে একটার পর একটা—আগে কয়েক মাস ধরে requirement লেখা হয়, তারপর developer-রা বানায়, আর QA একদম শেষে গিয়ে প্রথমবার app দেখে। **Agile** এই পুরো খেলাটাই উল্টে দেয়: বড় product একবারে না বানিয়ে ছোট ছোট টুকরায় বানানো, আর খুব তাড়াতাড়ি feedback নেওয়া।
- **Formal definition:** **Agile** is an iterative mindset and set of principles—captured in the **2001 Agile Manifesto** (written by 17 practitioners in Snowbird, Utah)—that prioritizes early, continuous delivery of working software, close collaboration, and rapid response to change.

**b. Why it exists**
Waterfall-এ পাঁচ মাস পর যখন QA একটা বড় design bug ধরে, তখন ওই ভুলের উপর আরও অনেক feature দাঁড়িয়ে গেছে। ফলে পুরো flow নতুন করে বানাতে সময় আর খরচ—দুটোই অনেক বেশি লাগে। Agile-এ ২ সপ্তাহের ছোট cycle-এ কাজ হয় বলে একই bug Week 1-এই ধরা পড়ে, আর ঠিক করার খরচ থাকে অনেক কম।

**c. How it works**
২০০১ সালের **Agile Manifesto**-তে ৪টা জোড়া value আছে:
1. **Individuals and interactions** over processes and tools
2. **Working software** over comprehensive documentation
3. **Customer collaboration** over contract negotiation
4. **Responding to change** over following a plan

খেয়াল করবেন, বাঁ দিকেরগুলো বেশি important, কিন্তু ডান দিকেরগুলো বাদ দেওয়ার কথা বলা হয়নি। Agile মানে documentation নেই—এটা ভুল। Mim এখনো Test Case আর Bug Report লেখে, কারণ এগুলো ছাড়া কী test হলো আর কোথায় bug আছে, তা কেউ জানবে না। Agile মানে planning নেই—এটাও ভুল; এখানে plan হয় ছোট cycle-এ, আর বারবার updated হয়।

**d. Worked example**
আমাদের demo app-এর **Login page** ধরুন (user: `rahim@test.com`, password: `Pass@123`)। Waterfall-এ Month 1-এ requirement, Month 2–4 development, আর Month 5-এ Mim প্রথমবার test করে দেখে ৫ বার ভুল password দিলে account চিরতরে lock হয়ে যায়—unlock করার কোনো way নেই! এখন ৫ মাস পর পুরো flow redesign করতে হবে। কিন্তু Agile-এ Sprint 1 মাত্র ২ সপ্তাহের। Mim Week 1-এই basic Login test করে একই lockout bug ধরে ফেলে। Product Owner Nadia বলে, *"ঠিক আছে, একটা unlock email যোগ করো।"* কাজটা চলে যায় Sprint 2-তে। Problem একই, কিন্তু feedback আগে আসায় fix-এর খরচ অনেক কম।

**e. In real teams**
Modern software team-এ QA, Dev, আর PO প্রতিদিন সরাসরি কথা বলে—শুধু ৫০ পাতার document-এর উপর বসে থাকে না। Jira বা Slack-এ দ্রুত clarification নিয়ে কাজ এগোয়, আর দরকারি Test Case, Bug Report, ও AC short ও clean করে রাখা হয়।

**f. Edge cases & gotchas**
- **"Agile = No Documentation" myth:** কোনো doc না রাখলে পরের sprint-এ কেউ মনে রাখতে পারবে না Login lockout-এর rule কী ছিল। হালকা, কাজের doc (AC, Test Case, Bug Report) সবসময় লাগবে।
- **"Agile = No Planning" myth:** Plan না থাকলে team দিক হারাবে। Agile-এ বড় ১ বছরের fixed plan-এর বদলে প্রতি sprint-এ ছোট ও clear plan হয়।

**g. Dev bridge**
একজন developer হিসেবে আপনি যেমন ৫০০০ লাইন code লিখে ৩ মাস পর প্রথমবার build চালান না—বরং ছোট ছোট PR খুলে CI-তে দ্রুত feedback নেন—Agile testing-ও ঠিক একইভাবে ছোট slice-এ তাড়াতাড়ি feedback নেওয়ার game।

**h. Connects to**
Agile-এর mindset তো বুঝলাম, কিন্তু শুধু mindset দিয়ে team চলবে কীভাবে? পরের idea-তে দেখব **Scrum** কীভাবে এই mindset-কে একটা clear কাঠামো দেয় আর QA কোন accountability-তে থাকে।

**i. Quick check**
Agile Manifesto-র `"Working software over comprehensive documentation"` কথার মানে কি QA আর কোনো Test Case বা Bug Report লিখবে না?
*Answer:* না। বাঁ দিকেরটা বেশি important হলেও ডান দিকেরটাও দরকার। Mim এখনো lean ও কাজের Test Case আর Bug Report লেখে, যাতে team জানে কী test হয়েছে আর bug-টা কোথায়।

---

## Idea 2: Agile vs Scrum & The 3 Scrum Accountabilities

**a. What it is**
অনেকে ভাবে Agile আর Scrum একই জিনিস—আসলে না। **Agile হলো mindset (চিন্তার ধরন)**, আর **Scrum হলো সেই mindset মেনে চলার একটা রাস্তা বা framework**। Kanban আর XP-ও এমন framework, কিন্তু বেশিরভাগ software team-এ Scrum-ই বেশি চলে।
- **Formal definition:** **Scrum** is a lightweight Agile framework that defines three clear **accountabilities** (**Product Owner**, **Scrum Master**, and **Developers**), three artifacts, and timeboxed events to help small cross-functional teams (typically 10 or fewer people) deliver value incrementally.

**b. Why it exists**
শুধু "ছোট step-এ কাজ করব আর তাড়াতাড়ি feedback নেব"—এই কথা বললে team-এ chaos তৈরি হয়। কে ঠিক করবে কোন feature আগে হবে? কাজের পথে blocker এলে কে সরাবে? কখন কোন meeting হবে? এই structure-টাই দেয় Scrum।

**c. How it works**
Scrum team-এ মোট ৩টা accountability আছে (পুরো team usually ১০ জন বা তার কম):
1. **Product Owner (PO):** ঠিক করে কী বানানো হবে আর কোন কাজটা আগে হবে (Product Backlog-এর order)।
2. **Scrum Master (SM):** Team-কে Scrum coach করে এবং কাজের পথে কোনো blocker থাকলে তা সরায়। মনে রাখবেন, SM কখনো team-এর boss না।
3. **Developers:** যারা মিলে প্রতি sprint-এ usable Increment বানায়—এর মধ্যে coders, designers, এবং **QA** সবাই পড়ে।

এখানে সবচেয়ে জরুরি নিয়মটা খেয়াল করবেন: **Scrum Guide-এ আলাদা কোনো "QA role" নেই।** **QA হলো আপনার job title, আর Scrum accountability হলো Developers।** তাই QA team-এর পুরো member, বাইরে থেকে আসা কোনো police না।

**d. Worked example**
Mim-এর team-এ:
- **Nadia (PO)** ঠিক করল Product Backlog-এ আগে `Login` হবে, তারপর `Registration`, `Profile`, `Checkout`।
- **Karim (SM)** দেখল staging-এর email service বন্ধ থাকায় Mim আটকে আছে—সে DevOps-এর সাথে কথা বলে blocker-টা সরানোর ব্যবস্থা করল।
- **Sabbir, Tania, আর Mim** সবাই মিলে **Developers**—তারা একসাথে `LGN-12` (Login) বানিয়ে test করে শেষ করল।

**e. In real teams**
Job circular বা HR-এ আপনার title থাকবে `Junior SQA Engineer` বা `QA Engineer`, কিন্তু Scrum board-এ, Sprint Planning-এ, আর Daily Scrum-এ আপনি **Developers** accountability-র একজন সমান member হিসেবে থাকবেন।

**f. Edge cases & gotchas**
- **SM = Project Manager / Boss ভাবা:** Karim (SM) কাজ assign করে না বা কাউকে বকাঝকা করে না; সে team-কে help করে যেন কাজের পথ পরিষ্কার থাকে।
- **QA-কে আলাদা দল ভাবা:** "Dev বনাম QA" মনোভাব রাখলে communication ভেঙে যায়। QA আর coder দুজনেই একই Developers accountability-র অংশ।

**g. Dev bridge**
Git repo-তে যেমন frontend dev, backend dev, আর QA automation engineer—সবাই একই `Contributors` group-এ থেকে একই release build করে, Scrum-এও সবাই মিলে `Developers` accountability।

**h. Connects to**
Team-এ কে কোন দায়িত্ব নেবে তা জানলাম। এবার পরের idea-তে দেখব এই team ঠিক কোন ৩টা জিনিস (Artifacts) নিয়ে কাজ করে, আর কখন একটা কাজকে সত্যিই **"Done"** বলা যায়।

**i. Quick check**
Scrum team-এ QA-এর official Scrum accountability কী?
*Answer:* **Developers**। Scrum-এ আলাদা কোনো "QA role" নেই—QA হলো job title, আর Scrum accountability হলো Developers।

---

## Idea 3: Scrum Artifacts & Definition of Done (DoD vs DoR vs Beta)

**a. What it is**
Scrum team যে ৩টা আসল কাজের জিনিস নিয়ে চলে, তাদের **Artifacts** বলে: **Product Backlog**, **Sprint Backlog**, এবং **Increment**। আর একটা কাজ সত্যিই শেষ হয়েছে কি না, তা মাপার shared checklist-টাই হলো **Definition of Done (DoD)**।
- **Formal definition:** Scrum defines three **Artifacts**: the **Product Backlog** (ordered list of all product work), the **Sprint Backlog** (selected work and plan for the current sprint), and the **Increment** (usable product output meeting the **Definition of Done**, Scrum's official quality commitment).

**b. Why it exists**
একটা shared checklist না থাকলে একই story নিয়ে team-এ ঝগড়া লাগে। যেমন Mim-এর team-এ:
- Sabbir বলল, *"আমার code লেখা শেষ, তাই done।"*
- PO Nadia বলল, *"আমি তো এখনো দেখিনি, তাই done না।"*
- Mim বলল, *"আমি তো test-ই করিনি!"*
তিনজন মানুষ, `"done"` কথার তিনটা আলাদা মানে! এই ভুল বোঝাবুঝি থামিয়ে অর্ধেক কাজ user-এর কাছে যাওয়া আটকাতেই DoD আছে।

**c. How it works**
1. **Product Backlog:** সব কাজের সাজানো list—PO value দেখে ঠিক করে কোনটা উপরে থাকবে।
2. **Sprint Backlog:** এই sprint-এর জন্য বাছা কাজগুলো + সেগুলো শেষ করার plan।
3. **Increment:** Sprint শেষে যা সত্যিই তৈরি হয়ে **DoD** pass করল।
4. **Definition of Done (DoD):** প্রতিটা team নিজের DoD নিজে লেখে। একটা example team-এর DoD: *Code reviewed · Unit tests pass · সব AC QA দিয়ে tested · কোনো open Critical বা High bug নেই · Login regression passed · Staging-এ deployed।* একটা item বাদ পড়লেও story Increment-এ ঢোকে না, Product Backlog-এ ফিরে যায়।
5. **Door in, door out (DoR vs DoD):** **Definition of Ready (DoR)** হলো ঢোকার দরজা—story sprint-এ ঢোকার আগে ready কি না (AC লেখা আছে, test data আছে, estimate আছে)। **DoD** হলো বেরোনোর দরজা। মনে রাখবেন, **DoD Scrum-এর official commitment, কিন্তু DoR Scrum Guide-এ নেই**—অনেক team নিজের সুবিধার জন্য use করে।
6. **DoD vs Beta:** Game team-এর **Daily login reward** story-র কথা ভাবুন। প্রতি sprint-এ কাজটা DoD মিলিয়ে শেষ হয়। অনেক মাস পর closed alpha বা beta-তে real player ও streamer-রা build চালায়; তাদের bug আর feedback Product Backlog-এ গিয়ে পরের sprint-এ ঢোকে। **DoD বলে এই sprint-এর কাজ শেষ; Beta বলে কাজটা user-এর কাছে কেমন লাগছে।**

**d. Worked example**
Product Backlog-এ আছে `Login`, `Registration`, `Profile`, `Checkout`। Sprint 1-এর Sprint Backlog-এ গেল `Login` (`LGN-12`), আর `Registration` থেকে গেল backlog-এ। Testing-এর সময় দেখা গেল lockout কাজ করছে, কিন্তু একটা **High bug** খোলা আছে—lock message-এ ভুল text। ফলে `LGN-12` DoD pass করল না! তাই ওটা Increment-এ ঢুকবে না, Product Backlog-এ ফিরে যাবে।

**e. In real teams**
DoD usually Jira project wiki বা Confluence-এ লেখা থাকে এবং team-এর সবাই মেনে চলে। Sprint-এর Day 9-এ QA ও Dev একসাথে DoD checklist মিলিয়ে তবেই card-টা `Done` column-এ নেয়।

**f. Edge cases & gotchas**
- **"একটা ছোট item বাদ দিই" চাপ:** একটা checklist item skip করলে DoD-এর আর কোনো value থাকে না; বাকি team-ও তখন shortcut নিতে শুরু করবে।
- **DoR-কে Scrum-এর rule ভাবা:** Interview-তে অনেকে বলে DoR official Scrum commitment—এটা ভুল। Official commitment শুধু DoD।

**g. Dev bridge**
DoD অনেকটা আপনার CI/CD **PR Merge Gate**-এর মতো—lint, unit test, আর reviewer approval সব green না হলে যেমন `main`-এ merge button enable হয় না, তেমনি DoD-এর সব item pass না হলে story `Done` হয় না।

**h. Connects to**
Artifact আর DoD-এর দরজা তো চিনলাম। এবার পরের idea-তে ঢুকব Sprint Backlog-এর ভেতরে থাকা আসল card-টাতে: **User Story, Story Points, এবং Acceptance Criteria (`LGN-12`)**।

**i. Quick check**
DoD এবং Beta testing-এর মধ্যে আসল পার্থক্য কী?
*Answer:* **DoD** বলে এই sprint-এর কাজ quality checklist মেনে শেষ হয়েছে কি না; আর **Beta** বলে real user-এর কাছে সেই কাজটা কেমন লাগছে। দুটো আলাদা প্রশ্ন।

---

## Idea 4: User Stories, Story Points & Acceptance Criteria

**a. What it is**
Sprint-এ কাজগুলো বড় কোনো technical spec আকারে না লিখে ছোট **User Story** হিসেবে লেখা হয়, যাতে বোঝা যায় কোনো user কী চায় আর কেন চায়। Story-টা কত বড় বা জটিল, তা মাপা হয় **Story Points** দিয়ে। আর ঠিক কোন condition-গুলো মিললে story-টা ঠিকমতো কাজ করছে বলা যাবে, সেগুলোই হলো **Acceptance Criteria (AC)**।
- **Formal definition:** A **User Story** describes a feature from the end-user's perspective (*As a [role], I want [goal], so that [benefit]*); **Story Points** estimate relative effort, complexity, and uncertainty (not hours); and **Acceptance Criteria (AC)** are the story-specific pass/fail conditions that define when that individual story behaves correctly.

**b. Why it exists**
শুধু `"Build Login"` লিখলে Developer আর QA কেউ জানবে না—কতবার ভুল password দিলে lock হবে? Error message কী দেখাবে? আবার QA-এর testing effort বাদ দিয়ে শুধু coding দেখে estimate করলে sprint-এ testing-এর সময়ই থাকবে না। তাই Story + Points + AC একসাথে দরকার।

**c. How it works**
1. **User Story format:** *"As a registered user, I want to log in securely with my email and password, so that only I can access my account."*
2. **Sprint Goal:** Sprint Planning-এ পুরো sprint কেন important, তা এক লাইনে ঠিক হয়—যেমন: **`Secure login with 5-attempt lockout`**।
3. **Story Points:** ঘণ্টা না গুনে তুলনামূলক কাজ ও জটিলতা দেখে point দেওয়া হয় (অনেক team Fibonacci scale use করে: `1, 2, 3, 5, 8`)। এখানে মনে রাখবেন, একটা story-র point-এর ভেতর **coding + testing + bug fixing**—সব effort থাকতে হবে, শুধু coding না!
4. **Acceptance Criteria (AC):** প্রতিটা story-র নিজের testable condition। একটা rule সবসময় মনে রাখবেন: **AC প্রতিটা story-র নিজের, আর DoD সব story-র জন্য এক।**

**d. Worked example**
Mim-এর Sprint 1-এর story card **`LGN-12`**:
- **Sprint Goal:** `Secure login with 5-attempt lockout`
- **Story:** `LGN-12` — User Login with Lockout (say estimated at `5` Story Points, including dev + QA testing)
- **Acceptance Criteria (AC):**
  - **AC1:** Valid email ও password দিলে login হবে।
  - **AC2:** ভুল password দিলে error দেখাবে।
  - **AC3:** 5th ভুল চেষ্টায় account lock হয়ে যাবে।
  - **AC4:** Account lock হলে clear lock message দেখাবে।
- **Test Data:** `rahim@test.com` / `Pass@123`

এই ৪টা AC সরাসরি Mim-এর Test Case-এর foundation হয়ে যায়!

**e. In real teams**
PO Nadia story-টা লিখে Backlog-এ রাখে। **Refinement** ও **Sprint Planning**-এ Developers (Sabbir, Tania, Mim) মিলে AC clear করে এবং Planning Poker বা discussion-এর মাধ্যমে Story Points ঠিক করে। Jira-তে প্রতিটি story card-এ Description, AC, Story Points, আর QA sub-tasks থাকে।

**f. Edge cases & gotchas**
- **Story Points = Hours ভাবা:** `1 point = 4 hours` ধরলে senior আর junior-এর হিসাব গণ্ডগোল হয়ে যায়। Points মাপে relative size ও complexity, ঘড়ির কাঁটা না।
- **QA effort ছাড়া point দেওয়া:** Dev শুধু নিজের coding দেখে `2 points` দিল, কিন্তু regression ও lockout test-এ আরও ২ দিন লাগবে! QA হিসেবে আপনাকে তখনই মুখ খুলে testing effort যোগ করাতে হবে।
- **AC বনাম DoD গুলিয়ে ফেলা:** `"5th ভুল চেষ্টায় lock হবে"` হলো `LGN-12`-এর AC; `"কোনো open Critical/High bug নেই"` হলো পুরো team-এর DoD।

**g. Dev bridge**
AC হলো আপনার feature-এর **unit/integration test assertions**, আর DoD হলো পুরো repository-র **global CI lint + build + coverage rules**—প্রথমটা প্রতি feature-এ বদলায়, পরেরটা সব feature-এর জন্য same থাকে।

**h. Connects to**
Story card (`LGN-12`), Story Points, আর AC পরিষ্কার হলো। এখন এই story-টা কোন সময়ের ভেতর আর কোন কোন meeting-এর মধ্য দিয়ে যাবে, তা দেখব পরের idea-তে।

**i. Quick check**
`AC` আর `DoD`-এর মধ্যে এক লাইনের মূল পার্থক্য কী?
*Answer:* **AC প্রতিটা story-র নিজের condition** (যেমন LGN-12-এ 5th ভুল চেষ্টায় lock), আর **DoD পুরো team-এর সব story-র জন্য এক checklist**।

---

## Idea 5: The Sprint Timebox & The 4 Scrum Events (+ Refinement)

**a. What it is**
**Sprint** হলো একটা fixed সময়ের box—এক মাস বা তার কম। Mim-এর team-এ sprint হলো **২ সপ্তাহের (১০ working days)**। একবার length ঠিক হলে কাজ বাকি থাকলেও sprint-এর সময় কখনো বাড়ানো হয় না। এই sprint-এর ভেতর ৪টা official event চলে, আর সাথে চলে একটা ongoing activity: **Refinement**।
- **Formal definition:** A **Sprint** is a fixed-length timebox of one month or less containing four formal **Scrum Events**—**Sprint Planning**, **Daily Scrum**, **Sprint Review**, and **Sprint Retrospective**—supported by ongoing **Product Backlog Refinement**.

**b. Why it exists**
কাজ বাকি আছে বলে বারবার sprint-এর সময় বাড়ালে team কখনো realistic plan করতে শিখবে না, আর feedback-ও দেরি হতে থাকবে। Fixed timebox আর ৪টা regular event team-কে rhythm-এ রাখে: শুরুতে plan, প্রতিদিন sync, শেষে product দেখানো, আর শেষে নিজেদের কাজের process ঠিক করা।

**c. How it works**
১ মাসের sprint-এর max timebox নিচে দেওয়া হলো (Mim-এর মতো ২ সপ্তাহের ছোট sprint-এ সময় আরও কম হয়):
1. **Sprint Planning** *(max 8 hours for 1-month sprint):* ৩টা প্রশ্নের উত্তর ঠিক হয়—**কেন** (Sprint Goal), **কী** (কোন story নেব), আর **কীভাবে** (task breakdown)।
2. **Daily Scrum** *(15 minutes daily):* Developers-দের ছোট sync—Sprint Goal-এর দিকে কতটা এগোলাম আর পরের ২৪ ঘণ্টায় কী করব।
3. **Sprint Review** *(max 4 hours for 1-month sprint):* Stakeholder-দের সাথে বসে working product দেখা ও feedback নেওয়া।
4. **Sprint Retrospective** *(max 3 hours for 1-month sprint):* Team নিজেরা বসে ফিরে দেখে—কী ভালো হলো, কী ঠিক করতে হবে।
5. **Product Backlog Refinement** *(ongoing activity, official event না):* পরের sprint-এর story-গুলো আগে থেকেই ভেঙে ও পরিষ্কার করে রাখা।

আর যদি ১০ দিন শেষে কোনো story বাকি থেকে যায়? Timebox বাড়বে না—বাকি story **Product Backlog-এ ফিরে যাবে**, আর usually পরের sprint-এর জন্য নতুন করে plan হবে।

**d. Worked example**
Mim-এর ১০ দিনের Sprint 1-এ: Day 1 সকালে **Sprint Planning** (Sprint Goal: `Secure login with 5-attempt lockout`, story: `LGN-12`)। Day 1 থেকে Day 10 প্রতিদিন সকালে ১৫ মিনিটের **Daily Scrum**। Sprint-এর মাঝে মাঝে পরের sprint-এর `Registration` story নিয়ে **Refinement**। আর Day 10-এ stakeholder-দের সাথে **Sprint Review** (working Login demo) এবং শেষে team-এর **Retrospective**।

**e. In real teams**
Calendar-এ এই ৪টা event recurring invite হিসেবে set থাকে। Daily Scrum হয় প্রতিদিন একই সময়ে একই জায়গায় (বা Zoom/Huddle-এ), আর Review-তে PO, Dev, QA, ও business stakeholder-রা মিলে real staging build দেখে।

**f. Edge cases & gotchas**
- **Daily Scrum-কে boss-কে status report বানানো:** Daily Scrum হলো Developers-দের নিজেদের daily plan ঠিক করার জন্য, SM বা manager-কে হাজিরা দেওয়ার জন্য না।
- **Refinement-কে ৫ নম্বর official event বলা:** Scrum Guide অনুযায়ী official event ৪টা (Sprint নিজে container সহ ৫টা বলা হয়), আর Refinement হলো ongoing activity।
- **Unfinished story-র জন্য Sprint ২ দিন বাড়ানো:** এতে sprint-এর discipline ভেঙে যায়; না হওয়া কাজ backlog-এ ফেরত যাবে।

**g. Dev bridge**
Sprint timebox অনেকটা fixed **release train**-এর মতো—যে feature train ছাড়ার আগে ready ও tested, সেটাই উঠবে; যেটা বাকি থাকবে, তার জন্য train দাঁড়াবে না, সেটা পরের train-এ যাবে।

**h. Connects to**
Scrum-এর পুরো timeline আর events জানলাম। এবার আসল QA প্রশ্নে আসি—এই events-গুলোর ভেতরে বসে Mim কীভাবে coding শুরুর আগেই bug আটকাবে? পরের idea: **Shift-Left ও Three Amigos**।

**i. Quick check**
Sprint-এর ১০ নম্বর দিনে একটা story শেষ না হলে কী করা উচিত—sprint-এর সময় ২ দিন বাড়ানো, নাকি story-টা backlog-এ ফেরত পাঠানো?
*Answer:* Sprint-এর সময় কখনো বাড়ানো হয় না। অসম্পূর্ণ story **Product Backlog-এ ফিরে যায়**, আর usually পরে নতুন করে plan হয়।

---

## Idea 6: Shift-Left Testing & Three Amigos

**a. What it is**
**Shift-Left Testing** মানে হলো testing-এর কাজ project বা sprint-এর ডান দিক (শেষ দিন) থেকে বাম দিকে (একদম শুরুতে) নিয়ে আসা—অর্থাৎ যত আগে পারা যায় testing mindset নিয়ে ঢুকে পড়া। আর Shift-Left করার সবচেয়ে সহজ ও কাজের team practice হলো **Three Amigos**।
- **Formal definition:** **Shift-Left Testing** is the practice of moving testing and quality checks as early as possible in the development lifecycle to prevent defects before code is written; **Three Amigos** is a collaborative team practice (not an official Scrum event) where Product (PO/BA), Development, and QA align on a story's behavior and Acceptance Criteria before implementation begins.

**b. Why it exists**
একটা বাড়ি বানানোর কথা ভাবুন। পুরো বাড়ি শেষ করে শেষ দিনে inspector ডাকলে সব ভুল একসাথে ধরা পড়ে, আর দেয়াল ভেঙে ঠিক করাও খুব কঠিন। কিন্তু একটা ঘর শেষ হলেই wiring আর plumbing দেখিয়ে নিলে সমস্যা ছোট থাকে, ঠিক করাও সহজ। *(এই example-এর একটা limit আছে: software-এ design বদলানো বাড়ির চেয়ে সহজ, তাই Agile মানে "কোনো plan নেই" না।)* একইভাবে code লেখার আগে প্রশ্ন না করলে developer নিজের মতো ধরে নিয়ে code লিখে ফেলবে, আর পরে সেটা bug হয়ে ফিরবে।

**c. How it works**
**Three Amigos**-এ coding শুরু হওয়ার আগেই তিনজন একসাথে বসে (usually Refinement-এ বা story শুরুর আগে ১০–১৫ মিনিট):
1. **PO বা BA** (business কী চায়)
2. **Developer** (কীভাবে বানাবে)
3. **QA** (কী কী ভাঙতে পারে / edge case কী)

QA এখানে ভাসা-ভাসা requirement দেখে sharp প্রশ্ন করে। PO উত্তর দেয়, আর সেই উত্তরগুলো সরাসরি **AC-তে লিখে ফেলা হয়**।

**d. Worked example**
`LGN-12` শুরু হওয়ার আগেই Nadia (PO), Sabbir (Dev), আর Mim (QA) বসল। Mim ৩টা প্রশ্ন করল:
1. *"5th ভুল password-এ lock হবে, নাকি 6th-এ?"*
2. *"Lock কি কিছুক্ষণ পর খুলবে, নাকি admin বা email লাগবে?"*
3. *"Lock থাকা অবস্থায় সঠিক `Pass@123` দিলে কি কাজ করবে?"*

Nadia উত্তর দিল, আর সেগুলো AC-তে লেখা হয়ে গেল। ভেবে দেখুন—এখনো **একটা লাইন code-ও লেখা হয়নি**, কিন্তু **৩টা possible bug আগেই শেষ!**

**e. In real teams**
Three Amigos usually Backlog Refinement session-এ বা Sprint Planning-এর ঠিক পর story kick-off huddle হিসেবে হয়। এর output হিসেবে Jira story-র AC update হয়, যা Dev আর QA দুজনেরই single source of truth।

**f. Edge cases & gotchas**
- **Three Amigos-কে official Scrum event ভাবা:** এটি একটা দারুণ team practice, কিন্তু Scrum Guide-এর official event না।
- **QA-এর চুপ করে বসে থাকা:** জুনিয়র QA-রা অনেক সময় ভাবে "বড়রা কথা বলুক, আমি পরে test করব।" আপনি প্রশ্ন না করলে developer নিজের মতো assumption নিয়ে code লিখবে, আর পরে আপনারই extra bug report ও retest-এর বোঝা বাড়বে।

**g. Dev bridge**
Shift-Left অনেকটা IDE-তে **TypeScript type-check বা ESLint** চালানোর মতো—production-এ crash হওয়ার বদলে code টাইপ করার সময়ই লাল দাগ দেখিয়ে ভুল আটকে দেয়।

**h. Connects to**
কোড শুরুর আগেই কীভাবে bug আটকাতে হয় তা দেখলাম। এবার পরের (শেষ) idea-তে দেখব প্রতিটা Scrum event-এ Mim-এর exact কাজ কী, আর **Mini-Waterfall Trap** ও **Day 9 bug** কীভাবে সামলাতে হয়।

**i. Quick check**
Three Amigos-এ কোন তিনজন একসাথে বসে, এবং এটি কি official Scrum event?
*Answer:* **PO/BA**, একজন **Developer**, এবং একজন **QA** একসাথে বসে। এটি official Scrum event না—একটা কার্যকর team practice।

---

## Idea 7: QA Activities in Every Ceremony & Avoiding the Mini-Waterfall Trap

**a. What it is**
Agile sprint-এ QA-এর কাজ শুধু build এলে click করা না—প্রতিটা ceremony-তে QA-এর আলাদা ও clear contribution আছে। আর QA-এর সবচেয়ে বড় শত্রু হলো **Mini-Waterfall Trap**, যেখানে ২ সপ্তাহের sprint-এর ভেতরেই ছোট একটা Waterfall তৈরি হয়ে যায়।
- **Formal definition:** In Scrum, QA participates continuously across every ceremony—clarifying testability in **Refinement**, sizing test tasks in **Planning**, surfacing progress and blockers in **Daily Scrum**, confirming verification in **Review**, and sharing quality data in **Retrospective**—while actively preventing the **Mini-Waterfall Trap** (late code handoff compressing testing into the final day).

**b. Why it exists**
ধরুন Developers সব story শেষ করে দিল sprint-এর **9th দিনে**। তখন Mim-এর হাতে থাকে মাত্র একদিন! Bug পেলে fix আর retest করার সময় নেই, ফলে story DoD pass করতে পারে না। এটাই **Mini-Waterfall Trap**। আবার যদি Day 9-এ সত্যিই কোনো বড় bug (`BUG-45`) ধরা পড়ে আর কেউ চুপচাপ skip করে দেয়, তাহলে সেই bug সোজা user-এর কাছে চলে যাবে।

**c. How it works**
প্রতিটা ceremony-তে QA-এর কাজ:
- **Refinement:** Testability-র প্রশ্ন করা (এটা test করা যাবে কি না) + AC পরিষ্কার করতে সাহায্য করা।
- **Sprint Planning:** Testing effort হিসাবে ধরা + নিজের QA task যোগ করা (যেমন `Design test cases`, `Prepare test data`)। এগুলো plan-এ না থাকলে testing-এর সময় কেউ হিসাবেই ধরবে না।
- **Daily Scrum:** Short ও clear update দেওয়া—কী test হলো, কোন bug পাওয়া গেল, আজ কী retest হবে, আর কোনো blocker আছে কি না।
- **Sprint Review:** Stakeholder-দের সামনে কী কী verify হয়েছে তা clear করে বলা।
- **Sprint Retrospective:** Quality-র বাস্তব data আনা (যেমন কোন story দেরিতে এল, কোন area-তে bug বেশি হলো)।

**Mini-Waterfall Trap এড়ানোর ২টা উপায়:**
1. Developers ছোট ছোট টুকরায় কাজ দেবে যেন testing শুরু থেকেই চলে।
2. QA **Day 3 বা Day 4-এই Daily Scrum-এ মুখ খুলবে:** *"এখনো test করার মতো কিছু নেই, sprint-এ risk আছে।"*

**Day 9-এ bug ধরা পড়লে কী করবেন?**
চুপচাপ skip কখনোই না! Team আর PO খোলাখুলি বসে ভেবে-চিন্তে decision নেবে: এখনই fix করব, নাকি bug log করে পরের sprint-এ plan করব। QA-এর কাজ: **steps to reproduce**, **impact**, এবং **DoD-র কথা** পরিষ্কার করে সামনে রাখা। Decision team-এর, কিন্তু risk সবার চোখের সামনে থাকবে।

**d. Worked example**
Mim-এর real **Daily Scrum update**:
> *"গতকাল AC1 থেকে AC3 test করেছি। `BUG-45` পেয়েছি, 5th ভুল চেষ্টায় lock হচ্ছে না। আজ retest করব। Blocker: staging-এর email service বন্ধ।"*

আর `BUG-45` যদি Day 4-এর বদলে Day 9-এ আসত, Mim steps to reproduce (`rahim@test.com`, 5 wrong attempts, 6th attempt still works), impact (brute-force security risk), আর DoD reminder দিয়ে Nadia ও Sabbir-এর সামনে রাখত—যাতে সবাই মিলে open decision নিতে পারে।

**e. In real teams**
Sprint Board-এ সাধারণ column থাকে `To Do`, `In Progress`, `In Testing`, `Done`। QA প্রতিটা bug-কে story-র সাথে link করে (যেমন `BUG-45` linked to `LGN-12`), যাতে পুরো team দেখতে পায় কোন story-র কতটা কাজ বাকি।

**f. Edge cases & gotchas**
- **চুপচাপ বসে থাকা (Silent QA):** Day 1 থেকে Day 7 পর্যন্ত build না এলেও QA কিছু না বললে Day 9-এ দোষটা পুরো team-এর ওপর পড়ে। Day 3–4-এই risk flag করুন।
- **Testing task board-এ না রাখা:** শুধু dev task থাকলে sprint burn-down chart দেখে মনে হবে কাজ শেষ, কিন্তু testing-ই শুরু হয়নি!
- **চুপচাপ bug skip করা:** PO-কে না জানিয়ে "ছোট bug, বাদ দিই" করলে DoD ভেঙে যায়।

**g. Dev bridge**
Day 3–4-এ QA-এর early warning অনেকটা production server-এর **early CPU 80% alert**-এর মতো—server crash হওয়ার পর জানলে কিছু করার থাকে না, কিন্তু আগে alert এলে team সময় থাকতেই ঠিক করতে পারে।

**h. Connects to**
আমরা পুরো Agile + Scrum ছবিটা আর প্রতিটা ceremony-তে QA-এর কাজ শেষ করলাম। নিচে পুরো mental model-টা এক নজরে দেখি, আর তারপর এক পুরো ২-সপ্তাহের sprint হাতে-কলমে walkthrough করব!

**i. Quick check**
Day 4 হয়ে গেল, এখনো QA-এর হাতে test করার মতো কোনো build আসেনি। একজন ভালো Junior QA তখন কী করবে?
*Answer:* চুপ করে বসে থাকবে না—Day 3 বা Day 4-এর **Daily Scrum**-এ পরিষ্কার বলবে, *"এখনো test করার মতো কিছু নেই, sprint-এ risk আছে,"* যাতে team কাজ ছোট slice-এ ভাগ করে তাড়াতাড়ি build দেয়।

---

## MENTAL MODEL DIAGRAM

```text
              [ AGILE (Mindset: small steps, early feedback) ]
                                     |
                [ SCRUM (Framework: fixed 10-day Sprint) ]
   +---------------------------------+---------------------------------+
   |                                 |                                 |
3 Accountabilities             3 Artifacts                      4 Events (+Refinement)
- PO (Nadia)                   - Product Backlog                - Planning  (QA tasks)
- SM (Karim)                   - Sprint Backlog (LGN-12 + AC)   - Daily     (BUG-45/risk)
- Developers (Sabbir,Tania,Mim)- Increment <-- [ DoD Gate ]     - Review/Retro (QA data)
   +---------------------------------+---------------------------------+
        >> QA SHIFT-LEFT (Three Amigos) + WHOLE SPRINT (No Mini-Waterfall) <<
```

---

## WALKTHROUGH DEMO

**Scenario:** আমরা Junior QA **Mim**-এর সাথে তার প্রথম ২-সপ্তাহের (**10 working days**) Sprint 1-এর শুরু থেকে শেষ পর্যন্ত হাঁটব।
**Running Example:** Course Demo Web App — Story **`LGN-12`** (`Secure login with 5-attempt lockout`), Test User: `rahim@test.com` / `Pass@123`, Sprint Board columns: `To Do` → `In Progress` → `In Testing` → `Done`।

### Part A — Ceremony-by-Ceremony QA Task Sheet (যেটা Mim প্রতিটা event-এ লিখে ও করে)

| Ceremony / Activity | When | Mim's Concrete QA Tasks for `LGN-12` |
|---|---|---|
| **1. Backlog Refinement (Three Amigos)** | Before Sprint 1 starts | • Testability প্রশ্ন করা: *(1) 5th নাকি 6th ভুল password-এ lock? (2) Lock খুলবে কীভাবে—time, admin, নাকি email? (3) Lock অবস্থায় সঠিক `Pass@123` দিলে কী হবে?*<br>• PO Nadia-র উত্তরগুলো সরাসরি **AC1–AC4**-এ লেখা নিশ্চিত করা।<br>• DoR check করা: AC clear আছে কি না, test data ready কি না। |
| **2. Sprint Planning** | Day 1 (Morning) | • Sprint Goal confirm করা: **`Secure login with 5-attempt lockout`**।<br>• Story estimate-এ QA testing effort আছে কি না check করা।<br>• `LGN-12`-এর নিচে নিজের QA tasks যোগ করা:<br>&nbsp;&nbsp;1. `Design test cases (AC1–AC4: valid login, wrong password, 5th attempt lockout, lock message)`<br>&nbsp;&nbsp;2. `Prepare test data: rahim@test.com / Pass@123 + 1 locked user account` |
| **3. Daily Scrum (15 min)** | Days 1–10 (Every morning) | • Day 3–4 build না এলে early risk flag করা (Mini-Waterfall এড়াতে)।<br>• Day 4-এর actual update দেওয়া:<br>&nbsp;&nbsp;*"গতকাল AC1 থেকে AC3 test করেছি। `BUG-45` পেয়েছি, 5th ভুল চেষ্টায় lock হচ্ছে না। আজ retest করব। Blocker: staging-এর email service বন্ধ।"* |
| **4. Sprint Review** | Day 10 (Afternoon) | • Stakeholder-দের সামনে working Login demo চলাকালে clear করে জানানো: AC1–AC4 verified, `BUG-45` fixed & retested, Login + Registration regression passed। |
| **5. Sprint Retrospective** | Day 10 (End of day) | • Quality data share করা: কোন story দেরিতে এল, staging email service blocker-এ কত সময় নষ্ট হলো, আর পরের sprint-এ (`Registration`) কীভাবে আরও আগে test build পাওয়া যাবে। |

---

### Part B — Mim's 10-Day Timeline & Sprint Board Movement (Step-by-Step)

1. **Day 1 — Planning & Setup (`LGN-12` in `To Do`):**
   - Team `LGN-12` নেয়, Sprint Goal ঠিক হয়, Mim নিজের QA tasks যোগ করে।
2. **Days 1–2 — Test Design (`LGN-12` in `In Progress`):**
   - Sabbir ও Tania code লিখতে থাকে; Mim বসে না থেকে Shift-Left করে **Test Cases** লিখে ফেলে (valid login, wrong password, 5-attempt lockout, lock message) এবং test data (`rahim@test.com` / `Pass@123` + locked user) রেডি করে।
3. **Day 3 — First Build Arrives (`LGN-12` moves to `In Testing`):**
   - প্রথম build staging-এ এল। Mim `rahim@test.com` আর `Pass@123` দিয়ে **AC1 (valid login)** test করে—**Pass**!
4. **Day 4 — Bug Caught Early (`BUG-45` Logged & Linked):**
   - Mim lockout (AC3) test করতে গিয়ে পেল **`BUG-45`**!
   - Sprint Board-এ `BUG-45` তৈরি করে `LGN-12`-এর সাথে **link** করল:
     - **Steps:** `rahim@test.com` দিয়ে পরপর ৫ বার ভুল password দিয়ে 6th বার চেষ্টা করা।
     - **Expected Result:** `5th চেষ্টায় lock`
     - **Actual Result:** `6th চেষ্টাও চলছে`
   - Daily Scrum-এ `BUG-45` ও staging email service blocker-এর কথা জানাল।
5. **Day 5 — Fix & Retest (`BUG-45` Closed):**
   - যেহেতু bug Day 4-এই ধরা পড়েছে, Sabbir সাথে সাথে fix দিল। Mim retest করল—5th ভুল চেষ্টায় account lock হচ্ছে! **`BUG-45` Close**।
6. **Days 6–7 — Remaining ACs:**
   - বাকি AC (wrong password error AC2, lock message AC4, এবং locked user নিয়ে valid password edge check) test করে Pass করল।
7. **Day 8 — Regression Testing:**
   - Login-এর change-এর কারণে পুরোনো Login ও Registration flow ভেঙে গেল কি না, সেই **regression** check করল—সব ঠিক আছে।
8. **Day 9 — Definition of Done (DoD) Gate (`LGN-12` moves to `Done`):**
   - Team-এর DoD checklist প্রতিটা item মিলিয়ে দেখল: Code reviewed ✓ · Unit tests pass ✓ · সব AC QA দিয়ে tested ✓ · কোনো open Critical/High bug নেই ✓ · Login regression passed ✓ · Staging-এ deployed ✓।
   - সব Pass করায় `LGN-12` গেল **`Done`** column-এ!
   - *(What-if check: যদি `BUG-45` Day 9-এ ধরা পড়ত, fix ও retest-এর সময় থাকত না এবং story DoD pass করত না। তখন Mim চুপচাপ skip না করে steps, impact, আর DoD-র কথা সামনে রাখত, আর team + PO Nadia খোলাখুলি decide করত—এখনই fix করবে নাকি পরের sprint-এ plan করবে।)*
9. **Day 10 — Review & Retrospective:**
   - **Review:** Working Login stakeholder-দের দেখানো হলো, Mim verified তথ্য share করল।
   - **Retrospective:** Mim quality-র data আনল যাতে Sprint 2 আরও smooth হয়।

**Key Takeaway:** Bug ধরা পড়েছে তাড়াতাড়ি (Day 4), তাই fix আর retest-এর সময় ছিল—**QA শেষে একা না, পুরো sprint জুড়ে team-এর সাথে।**
