# STUDY 1 — DEEP DIVE: M01 V01 — SQA Foundations: Mindset, Career & Junior QA Daily Life

## COVERAGE TABLE

| Curriculum Bullet | Covered in Idea(s) |
|---|---|
| 1. What is Quality Assurance, Quality Control and Testing (QA vs QC vs Testing) | Idea 1, Idea 2 |
| 2. The SQA mindset: critical thinking, curiosity and attention to detail | Idea 3 |
| 3. Career path in SQA: Junior QA to Lead & Architect | Idea 4, Idea 5 |
| 4. A day in the life of a Junior QA Engineer | Idea 6 |
| 5. Walkthrough: Look at a sample web page and list 5 things that could go wrong | Walkthrough Demo |

---

## 1. TOPIC TYPE
**Concept + Career Orientation + Practical Walkthrough** — এই প্রথম video-তে কোনো code বা tool-এর জটিল setup নেই; বরং beginner-দের মাথায় SQA-র আসল কাজ, QA mindset, career roadmap, এবং একজন Junior QA-র রোজকার ৫টা step-এর clear ছবি বসিয়ে দেওয়াটাই main goal।

## 2. CORE IDEA
**SQA মানে শুধু Software-এ bug খোঁজা না—বরং process ঠিক রেখে আগে থেকেই bug আটকানো, আর "How can it break?" mindset নিয়ে প্রতিটা release-এ team ও user-এর confidence তৈরি করা।**

## 3. WHY A JUNIOR QA CARES
অনেক beginner ভাবে QA মানে হলো app খুলে এলোমেলো click করে bug বের করা, আর career মানে শুধু Manual clicking। এই ভুল ভাবনা নিয়ে job-এ ঢুকলে তারা requirement না বুঝেই test শুরু করে, clear না এমন bug report লিখে developer-এর সাথে ঝামেলা বাঁধায়, আর বুঝতে পারে না Manual QA থেকে Automation, Performance, Security, SDET বা Lead-এ কীভাবে grow করতে হয়। শুরুতেই foundation পরিষ্কার থাকলে প্রথম দিন থেকেই একজন Junior QA professional-এর মতো কাজ করতে পারে।

## 4. ROADMAP
1. **Idea 1:** What Is SQA — Preventing Bugs, Not Just Finding Them *(Bullet 1)*
2. **Idea 2:** QA vs QC vs Testing — The Kitchen Analogy & Real-World Naming *(Bullet 1)*
3. **Idea 3:** The SQA Mindset — Critical Thinking, Curiosity & Attention to Detail *(Bullet 2)*
4. **Idea 4:** SQA Career Paths — From Manual QA to Specialization *(Bullet 3)*
5. **Idea 5:** Growing to QA Lead & QA Architect — The T-Shaped QA Model *(Bullet 3)*
6. **Idea 6:** A Day in the Life of a Junior QA Engineer — The 5-Step Daily Loop *(Bullet 4)*

---

## Idea 1: What Is SQA — Preventing Bugs, Not Just Finding Them

**a. What it is**
সহজ কথায়, আমরা প্রতিদিন যেসব Software বা app use করি, সেগুলো ঠিকঠাক কাজ করছে কি না এবং ভুল ছাড়াই user-এর হাতে যাচ্ছে কি না, তা নিশ্চিত করার পুরো কাজটাই হলো **Software Quality Assurance (SQA)**। অনেকে ভাবেন QA-র কাজ শুধু app বানানোর পর bug খুঁজে বের করা। আসলে SQA এর চেয়ে অনেক বড়—SQA-র আসল কাজ হলো ভুলটা তৈরি হওয়ার আগেই **bug আটকানো**।
- **Formal definition:** **Software Quality Assurance (SQA)** is a planned, systematic, process-oriented set of activities across the software lifecycle designed to **prevent defects**, enforce quality standards, and ensure the delivered software is reliable and fit for use.

**b. Why it exists**
একটা ছোট্ট ভুল যদি সময়মতো ধরা না পড়ে, তা বিশাল ক্ষতির কারণ হতে পারে। ১৯৯৯ সালে NASA-র **Mars Climate Orbiter** spacecraft-এর কথা ভাবুন। এক team হিসেব করেছিল **Pound-force seconds**-এ, আরেক team করেছিল **Newton-seconds**-এ। শুধু unit আলাদা ছিল, কিন্তু দুটোর gap ছিল প্রায় **৪.৪৫ গুণ**। Result? Spacecraft ভুল path-এ চলে গেল, পুরো mission শেষ, **৩২৭ মিলিয়ন ডলার** নষ্ট! কেউ যদি শুরুতেই দুই team-এর unit মিলিয়ে দেখত, এত বড় loss হতো না। তাছাড়া user-এর হাতে গিয়ে bug ধরা পড়লে product-এর নাম খারাপ হয়, আর তখন fix করাও অনেক ঝামেলার।

**c. How it works**
SQA মূলত তিনটা pillar-এর ওপর দাঁড়ায়:
1. **Prevent defects:** ভুলটা user-এর কাছে পৌঁছানোর আগেই, এমনকি code লেখার আগেই, requirement আর process check করে আটকে দেওয়া।
2. **Follow quality standards:** প্রতিটা step-এ clear rule আর checklist follow করা, যাতে কেউ শুধু মনে রাখার ওপর ভরসা করে কোনো জরুরি step বাদ না দেয়।
3. **Deliver reliable software:** এমন Software release করা, যেটা মানুষ ভয় ছাড়া নিশ্চিন্তে use করতে পারে।

**d. Worked example**
আমাদের demo web app-এর **Sign Up & Login** feature-টা ধরুন। যদি কোনো quality checklist না থাকে, developer হয়তো শুধু happy path বানিয়ে deploy করে দেবে—আর live-এ গিয়ে দেখা যাবে empty email দিয়েই account তৈরি হয়ে যাচ্ছে। SQA শুরুতেই checklist দিয়ে নিশ্চিত করে: validation rule লেখা হয়েছে কি না, review হয়েছে কি না, আর release-এর আগে test pass করেছে কি না।

**e. In real teams**
Software company-তে SQA শুধু QA team-এর একা দায়িত্ব না, পুরো engineering team-এর shared culture। তবে QA Engineer এবং QA Lead-রা process checklist, definition of done, এবং release readiness gate-গুলো manage করে (Jira, Confluence, বা Test Management tool-এ)।

**f. Edge cases & gotchas**
- **"QA শেষের ধাপ" ভাবনা:** অনেক team release-এর আগের দিন QA-কে app দেয়। এতে bug আটকানো যায় না, শুধু তাড়াহুড়ো করে কিছু bug ধরা যায়।
- **100% Bug-Free Myth:** কোনো বড় Software-ই ১০০% bug-free হয় না। SQA-র লক্ষ্য হলো high-impact bug আটকানো এবং release-এ confidence দেওয়া।

**g. Dev bridge**
Developer হিসেবে আপনি যেমন production-এ crash হওয়ার পর debug করার চেয়ে আগে থেকেই TypeScript type check, ESLint rule, আর PR template বসিয়ে ভুল আটকান—SQA হলো পুরো product team-এর জন্য ঠিক সেই preventative safety net।

**h. Connects to**
আমরা জানলাম SQA মানে শুধু bug খোঁজা না, bug আটকানো। কিন্তু industry-তে QA, QC, আর Testing—এই তিনটা শব্দ একসাথে শোনা যায়। পরের idea-তে এই তিনটার পার্থক্য পরিষ্কার করব।

**i. Quick check**
NASA-র Mars Climate Orbiter (১৯৯৯) mission-টা কেন ব্যর্থ হয়েছিল, আর এখান থেকে SQA-র কোন main lesson-টা আমরা শিখি?
*Answer:* এক team Pound-force seconds আর আরেক team Newton-seconds use করায় প্রায় ৪.৪৫ গুণ unit mismatch হয়েছিল, ফলে ৩২৭ মিলিয়ন ডলারের mission নষ্ট হয়। Main lesson: ছোট ভুলও অনেক বড় loss তৈরি করে, তাই শুরুতেই process আর alignment check করে bug আটকাতে হয়।

---

## Idea 2: QA vs QC vs Testing — The Kitchen Analogy & Real-World Naming

**a. What it is**
Beginner-রা প্রায়ই **QA**, **QC**, আর **Testing**—এই তিনটা শব্দ গুলিয়ে ফেলে। চলুন একটা রান্নাঘরের গল্প দিয়ে বুঝি:
- **QA (Quality Assurance) = Prevent:** রান্নার সময়ই নিয়মগুলো ঠিক রাখা (পরিষ্কার kitchen, সঠিক recipe, ঠিক মাপ), যাতে ভুলটা তৈরিই না হয়।
- **QC (Quality Control) = Inspect:** রান্না শেষে খাবারটা menu-র সাথে মিলিয়ে দেখা—রং, পরিমাণ, আর presentation ঠিক আছে কি না।
- **Testing = Find:** খাবারটা সত্যি সত্যি চেখে দেখা—`"লবণ বেশি"` নাকি `"ঠান্ডা"` হয়ে গেছে, সেই defect-টা খুঁজে বের করা।
- **Formal definition:** **Quality Assurance (QA)** is process-oriented and proactive (preventing defects); **Quality Control (QC)** is product-oriented and reactive (inspecting the final product against standards); and **Testing** is a subset of QC that executes the software to find defects.

**b. Why it exists**
এই তিনটার পার্থক্য না জানলে team-এ কাজ ভাগ করতে ঝামেলা হয়, আর interview-তেও আটকে যেতে হয়। যদি কেউ শুধু Testing-কে পুরো QA ভেবে বসে থাকে, সে কখনোই requirement gap বা process-এর ভুল ধরবে না—খালি bug fix হওয়ার পর আবার নতুন bug খুঁজতেই থাকবে।

**c. How it works**
```text
QA (Process — Prevent defects before they happen)
 └── QC (Product — Inspect output against standards)
      └── Testing (Execute software — Find actual bugs)
```
১. **QA** কাজ করে পুরো process নিয়ে: coding standard, review checklist, test process।
২. **QC** কাজ করে তৈরি হওয়া product নিয়ে: build inspection, UI review, এবং testing।
৩. **Testing** হলো **QC-রই একটা অংশ**: app চালিয়ে দেখা, input দেওয়া, আর Expected vs Actual মিলিয়ে bug বের করা।

**d. Worked example**
আমাদের **Sign Up & Login** feature-এ দেখুন তিনটা কীভাবে কাজ করে:
- **QA:** Feature বানানোর আগেই team-এ rule ঠিক করা যে প্রতিটা form-এ required-field validation আর password masking থাকতেই হবে।
- **QC:** Build রেডি হলে Sign Up page-টা design ও requirement doc-এর সাথে মিলিয়ে inspect করা।
- **Testing:** Sign Up page-এ খালি Email দিয়ে button click করে দেখা এবং double-click করে ২টা account তৈরি হয় কি না তা হাতে-কলমে ধরা।

**e. In real teams**
একটা practical সত্য জেনে রাখুন: অনেক company job title-এ **"QA Engineer"** লেখে, কিন্তু দৈনন্দিন কাজে আসলে **Testing (QC)**-এর কাজই বেশি করায়। তাই শুধু job title দেখে confuse হবেন না—job description-এ আসল কাজটা কী লেখা আছে, সেটাই দেখবেন।

**f. Edge cases & gotchas**
- **"Testing আর QC কি পুরোপুরি এক?"** না। Testing হলো QC-র একটা অংশ। QC-তে Testing ছাড়াও code review, UI walkthrough, বা document inspection-ও থাকতে পারে।
- **Interview Trap:** Interviewer যখন `"QA vs QC"` জিজ্ঞেস করে, শুধু `"QA ভালো, QC খারাপ"` বলবেন না—দুটোই লাগে: QA ভুল আটকায়, QC তৈরি হওয়া product check করে।

**g. Dev bridge**
Software development-এ আপনার CI pipeline-এর linting rules, branching policy, আর PR checklist হলো **QA**; PR review ও build verification হলো **QC**; আর `npm test` চালিয়ে unit/integration test fail করানো হলো **Testing**।

**h. Connects to**
QA, QC, আর Testing-এর পার্থক্য তো clear হলো। কিন্তু একজন Junior QA যখন app-এর সামনে বসে, তার মাথায় ঠিক কী চিন্তা চলতে হবে? পরের idea-তে আমরা **QA Mindset** দেখব।

**i. Quick check**
QA, QC, আর Testing-এর মধ্যে Testing আসলে কার অংশ, এবং তিনটাকে এক কথায় (একটা করে verb দিয়ে) কীভাবে মনে রাখবেন?
*Answer:* Testing হলো **QC-রই একটা অংশ**। এক কথায়: **QA = Prevent**, **QC = Inspect**, **Testing = Find**।

---

## Idea 3: The SQA Mindset — Critical Thinking, Curiosity & Attention to Detail

**a. What it is**
Developer আর QA-র কাজের মূল পার্থক্য আসলে ভাবনার ধরনে। Developer যখন একটা feature বানায়, সে জিজ্ঞেস করে: **"Does it work?"** (জিনিসটা কি কাজ করছে?)। আর একজন QA জিজ্ঞেস করে: **"How can it break?"** (জিনিসটা কীভাবে ভাঙতে পারে?)। এই break করার চোখ বা মানসিকতাটাই হলো **QA Mindset**।
- **Formal definition:** The **SQA Mindset** is a constructive, investigative attitude combining **critical thinking, curiosity, and attention to detail** to uncover hidden assumptions, edge cases, and defects before users encounter them.

**b. Why it exists**
একজন developer যে code নিজে লিখেছে, সে স্বাভাবিকভাবেই ভাবে code-টা ঠিক কাজ করবে (confirmation bias)। তাই সে শুধু normal বা happy path-টাই বেশি check করে। কিন্তু বাস্তবে user-রা কখনোই শুধু সোজা পথে হাঁটে না—কেউ ভুল input দেয়, কেউ double-click করে, কারো internet মাঝপথে চলে যায়। QA Mindset না থাকলে এই বাস্তব bug-গুলো production-এ চলে যাবে।

**c. How it works**
QA Mindset-এর তিনটা বড় strength আছে:
1. **Critical Thinking:** যা বলা হয়েছে, চোখ বন্ধ করে মেনে না নিয়ে প্রশ্ন করা। Requirement-এর ফাঁকফোকর আর hidden risk খুঁজে বের করা।
2. **Curiosity:** সবসময় `"এটা করলে কী হবে?"` প্রশ্ন মাথায় রাখা। এই প্রশ্নগুলো কেউ আপনাকে বলে দেবে না—নিজে থেকেই মাথায় আসতে হবে।
3. **Attention to Detail:** ছোট ছোট জিনিসও চোখে পড়া, যেগুলো অন্যরা খেয়াল করে না, কিন্তু user ঠিকই ধরে ফেলে।

**d. Worked example**
আমাদের demo app-এর **Payment** ও **Auth (Login / Sign Up)** flow-এ তিনটা skill কীভাবে কাজ করে দেখুন:
- **Critical Thinking:** Payment feature হাতে এলে আপনি শুধু `"Payment success হচ্ছে কি না"` দেখবেন না, প্রশ্ন করবেন: **`"Payment fail হলে কি টাকা কাটবে?"`**
- **Curiosity:** Login/Sign Up বা Checkout-এ আপনি নিজে থেকেই ভাববেন: **`"Email field-এ শুধু space দিলে কী হবে?"`** অথবা **`"Pay button দুইবার click করলে কী হবে?"`**
- **Attention to Detail:** পুরো flow কাজ করলেও আপনার চোখে পড়বে—**button ২px সরে আছে**, **price-এ `৳` sign নেই**, অথবা **heading-এ typo** আছে।

**e. In real teams**
Sprint Refinement, Feature Walkthrough, এবং Exploratory Testing-এর সময় QA-র এই mindset সবচেয়ে বেশি কাজে লাগে। তবে মনে রাখবেন, QA-র কাজ developer-কে ছোট করা না—লক্ষ্য হলো product-টাকে শক্ত করা। তাই bug report বা প্রশ্ন সবসময় polite ও fact-based হতে হবে।

**f. Edge cases & gotchas**
- **Destructive Attitude vs Constructive Mindset:** `"How can it break?"` মানে developer-এর সাথে ঝগড়া করা না। আপনি product-এর পক্ষে, developer-এর বিপক্ষে না।
- **Over-focusing on Tiny UI Only:** Attention to Detail ভালো, কিন্তু `2px` alignment খুঁজতে গিয়ে যদি payment double-charge bug মিস হয়ে যায়, তাহলে priority ভুল হয়ে যাবে।

**g. Dev bridge**
Developer হিসেবে আপনি যখন একটা function লিখে শুধু valid input দেন, সেটা `"Does it work?"`। কিন্তু যখন আপনি `null`, empty string, বা race condition নিয়ে ভাবেন, তখন আপনি ঠিক QA-র `"How can it break?"` mindset-টাই use করছেন।

**h. Connects to**
এই mindset-টা একজন beginner-কে প্রথম দিন থেকেই আলাদা করে তোলে। এখন স্বাভাবিক প্রশ্ন হলো—এই mindset নিয়ে QA-তে ঢুকলে **career-টা আসলে কোন কোন দিকে যায়?** পরের idea-তে পুরো career map দেখব।

**i. Quick check**
Developer-এর মূল প্রশ্ন বনাম QA-র মূল প্রশ্ন কী, এবং `"Email field-এ শুধু space দিলে কী হবে?"`—এটা QA Mindset-এর কোন strength-এর মধ্যে পড়ে?
*Answer:* Developer জিজ্ঞেস করে **"Does it work?"**, আর QA জিজ্ঞেস করে **"How can it break?"**। `"Email field-এ শুধু space দিলে কী হবে?"`—এটা **Curiosity**-র মধ্যে পড়ে।

---

## Idea 4: SQA Career Paths — From Manual QA to Specialization

**a. What it is**
অনেকের ভুল ভাবনা আছে যে QA মানেই শুধু সারা জীবন manual click করে যাওয়া। আসলে SQA-তে প্রায় সবাই শুরু করে **Manual QA** দিয়ে—এটাই আপনার foundation বা base। Base শক্ত হয়ে গেলে আপনার interest আর coding-এ আপনি কতটা comfortable, তা দেখে ৪টা main specialization-এর যেকোনো একটা বেছে নিতে পারবেন: **Automation QA**, **Performance Tester**, **Security Tester**, অথবা **SDET**।
- **Formal definition:** An **SQA Career Path** typically begins with **Manual QA** to build core testing fundamentals and branches into specialized technical tracks—**Automation QA, Performance Engineering, Security Testing, or SDET (Software Development Engineer in Test)**—based on coding depth and domain interest.

**b. Why it exists**
আধুনিক Software শুধু button click-এর মধ্যে আটকে নেই। কোনো app-এ হাজার হাজার test প্রতিদিন বারবার চালাতে হয় (Automation), কোনো app-এ একসাথে লাখ user ঢুকলে slow হয়ে যায় (Performance), আবার কোনো app-এ hacker ঢুকে data চুরি করতে পারে (Security)। একজনের পক্ষে প্রথম দিনেই সব করা সম্ভব না—তাই Manual QA দিয়ে base বানিয়ে specialization-এ যাওয়ার path তৈরি হয়েছে।

**c. How it works**
প্রতিটা track-এ কাজের ধরন, coding level (১ থেকে ৫ scale-এ), আর popular tool-গুলো নিচে দেখুন:

| Role / Track | কাজ কী? | Coding লাগে | Common Tools / Tech |
|---|---|---|---|
| **Manual QA** *(শুরু / Base)* | Requirement বুঝে test case লেখা, হাতে test চালানো, bug report করা | **Low (1/5)** | `Jira` |
| **Automation QA** | Code লিখে test নিজে নিজে চালানো | **Medium (3/5)** | `Selenium`, `Playwright` |
| **Performance Tester** | App কত দ্রুত চলে, একসাথে কত user সামলাতে পারে তা দেখা | **Medium (3/5)** | `JMeter`, `k6` |
| **Security Tester** | Hacker-এর আগেই app-এর vulnerability খুঁজে বের করা | **Medium (3/5)** | `OWASP ZAP` |
| **SDET** *(Software Development Engineer in Test)* | Test + development দুটোই করা (test framework ও tool বানানো) | **High (5/5)** | `Java`, `Python`, `JS` |

**d. Worked example**
ধরুন একজন fresher আমাদের demo app-এর **Sign Up & Login** feature-এ Manual QA হিসেবে কাজ শুরু করলেন। ৬–১২ মাস পর তিনি requirement, test case, আর bug tracking (`Jira`) ভালো করে বুঝে গেলেন। এখন:
- কোড লিখে Login flow-টা প্রতি রাতে auto-run করাতে ভালো লাগলে তিনি যাবেন **Automation QA** (`Playwright` / `Selenium`)-তে।
- ১,০০০ user একসাথে Sign Up করলে server কী করে তা দেখতে ভালো লাগলে যাবেন **Performance Tester** (`JMeter` / `k6`)-এ।
- Password leak বা login bypass খুঁজতে ভালো লাগলে যাবেন **Security Tester** (`OWASP ZAP`)-এ।
- আর পুরোদমে coding + test architecture বানাতে ভালো লাগলে **Automation থেকে grow করে SDET** (`Java` / `Python` / `JS`) হবেন।

**e. In real teams**
ছোট startup-এ একজন QA-কেই Manual + হালকা Automation করতে হয়। বড় company-তে আলাদা Manual QA, Automation Engineer, Performance Engineer, Security Analyst, আর SDET থাকে। একটা কথা খেয়াল করবেন: এখানে কোনো fixed salary-র সংখ্যা ধরে path বাছবেন না—নিজের interest আর coding comfort দেখে path বাছলে তবেই long-term-এ ভালো করা যায়।

**f. Edge cases & gotchas**
- **Manual QA skip করে সরাসরি Automation-এ ঝাঁপ দেওয়া:** কী test করতে হবে সেটাই যদি না জানেন, তাহলে ভুল জিনিস automate করে সময় নষ্ট করবেন। Base হিসেবে Manual QA-র mindset সবার আগে লাগে।
- **অন্যের দেখাদেখি path নেওয়া:** শুধু বন্ধুরা SDET বা Security-তে যাচ্ছে বলে আপনিও গেলে, coding বা topic-এ আগ্রহ না থাকায় কাজে মন বসানো কঠিন হয়।

**g. Dev bridge**
Software development-এ যেমন সবাই programming basics দিয়ে শুরু করে তারপর Frontend, Backend, DevOps, বা Mobile বেছে নেয়—SQA-তেও Manual QA হলো সেই common foundation, আর Automation / Performance / Security / SDET হলো তার specialization tracks।

**h. Connects to**
Individual contributor হিসেবে specialization-গুলো তো দেখলাম। কিন্তু আরও কয়েক বছর অভিজ্ঞতা হলে যখন আপনি পুরো QA team বা company-র quality strategy সামলাবেন—সেই **QA Lead ও QA Architect** ধাপটা কেমন? পরের idea-তে সেটাই দেখব।

**i. Quick check**
**SDET**-এর full form কী, এবং Manual QA বনাম SDET-এ coding-এর চাহিদা ৫-এর মধ্যে কত?
*Answer:* **SDET** = **Software Development Engineer in Test**। Manual QA-তে coding লাগে সবচেয়ে কম (**১/৫**), আর SDET-এ লাগে সবচেয়ে বেশি (**৫/৫**)।

---

## Idea 5: Growing to QA Lead & QA Architect — The T-Shaped QA Model

**a. What it is**
Career-এ আরেকটু উপরে উঠলে আসে **QA Lead**, এবং আরও সিনিয়র লেভেলে **QA Architect** (বা Quality Engineering Manager)। একজন QA Lead হওয়ার formula-টা একদম পরিষ্কার:
**QA Lead = Strong in one area + Wide knowledge + Leadership**।
এই skill structure-টাকে industry-তে বলে **T-shaped QA**।
- **Formal definition:** A **T-shaped QA** combines deep expertise in one core area (the vertical stem, such as Manual or Automation QA) with broad working knowledge across adjacent domains (the horizontal bar: API, Performance, Security, Database), enabling progression to **QA Lead** (team & test decision ownership) and **QA Architect** (org-wide quality strategy and test architecture).

**b. Why it exists**
একটা real project-এ সময় আর budget সবসময় limited থাকে। প্রতিটা release-এ সব ধরনের testing একসাথে করা যায় না। Team-এ এমন একজন মানুষ দরকার যে পুরো ছবিটা বোঝে—কখন API test আগে দরকার, কখন Performance check না করলে release ভেঙে যাবে, আর কোন QA-কে কোন কাজে লাগালে সবচেয়ে ভালো result আসবে। ঠিক এই decision নেওয়ার জন্যই QA Lead ও Architect role-টা তৈরি হয়েছে।

**c. How it works**
```text
+-----------------------------------------------------+
|  WIDE KNOWLEDGE (Basic idea across all areas)       |
|  API  ·  Performance  ·  Security  ·  Database      |
+--------------------+-----------+--------------------+
                     |   DEEP    |
                     |   BASE    |  + LEADERSHIP
                     | Manual or |  (Team, Decisions,
                     | Automation|   Communication)
                     +-----------+
```
১. **Strong Base (Vertical Stem):** যেকোনো একটা জায়গায় ভালো depth থাকতে হবে—Manual বা Automation।
২. **Wide Knowledge (Horizontal Bar):** সব বিষয়ে basic idea থাকতে হবে—যেমন **API, Performance, Security, Database**।
৩. **Leadership:** Team চালানো, decision নেওয়া, আর developer, PM ও client-এর সাথে পরিষ্কারভাবে কথা বলা।
৪. **Beyond Lead → QA Architect:** Lead usually একটা বা দুটো team-এর daily quality ও release decision সামলায়; আর **QA Architect** একটার বেশি team-এর জন্য test framework, CI/CD quality gate, আর long-term quality roadmap design করে।

**d. Worked example**
আমাদের demo app-এ নতুন **Payment & Checkout** release আসছে। একজন **QA Lead** নিজে বসে প্রতিটা Playwright script লিখবে না। বরং তার T-shaped জ্ঞান দিয়ে সে decision নেবে: `"এখানে Payment API আর Database transaction check করাটা সবচেয়ে জরুরি, সাথে sale-এর সময় traffic বাড়বে বলে হালকা Performance test লাগবে, আর Login-এ শুধু quick Regression চালালেই চলবে।"`—এই ঠিক সময়ে ঠিক testing বেছে নেওয়াটাই Lead-এর আসল কাজ।

**e. In real teams**
QA Lead-রা Sprint Planning, Release Sign-off meeting, এবং Risk Assessment-এ অংশ নেয়। তারা Junior QA-দের test case ও bug report review করে, blocker দূর করে, এবং Product Manager-কে release-এর আসল quality status জানায়।

**f. Edge cases & gotchas**
- **"Lead হতে হলে সব কিছুতে Expert হতে হবে" ভুল ভাবনা:** না! প্রতিটা topic-এ expert হওয়া বা প্রতিটা script নিজে লেখা লাগে না—কিন্তু **কখন কোন testing দরকার**, সেটা অবশ্যই জানতে হয়।
- **শুধু Technical, Zero Communication:** অনেক strong Automation engineer Lead হয়ে গিয়ে আটকে যায় কারণ তারা developer বা PM-এর সাথে calm ও clear-ভাবে risk explain করতে পারে না।

**g. Dev bridge**
Engineering-এ যেমন একজন **Tech Lead** বা **Software Architect** নিজে সব CSS বা backend endpoint কোড করে না, কিন্তু জানে কখন caching লাগবে, কখন database index লাগবে, আর কীভাবে team-কে unblock করতে হয়—QA Lead ও QA Architect-ও quality-র দিক থেকে ঠিক একই ভূমিকা রাখে।

**h. Connects to**
আমরা পুরো career-এর বড় ছবিটা (Manual QA → Specialization → QA Lead & Architect) দেখে ফেললাম। কিন্তু কালকেই যদি আপনি **Junior QA** হিসেবে job-এ জয়েন করেন, আপনার একটা সাধারণ দিন ঠিক কীভাবে কাটবে? পরের idea-তে সেই ৫টা daily step হাতে-কলমে দেখব।

**i. Quick check**
**T-shaped QA**-এর horizontal bar (চওড়া অংশ) আর vertical stem (গভীর অংশ)-এ কী কী থাকে, আর একজন QA Lead-এর সবচেয়ে জরুরি decision-টা কী?
*Answer:* Vertical stem-এ থাকে যেকোনো একটায় গভীর depth (**Manual বা Automation**), আর horizontal bar-এ থাকে সব বিষয়ে basic idea (**API, Performance, Security, Database**)। Lead-এর সবচেয়ে জরুরি কাজ হলো জানা—**কখন কোন testing দরকার** এবং team কোন দিকে সময় দেবে।

---

## Idea 6: A Day in the Life of a Junior QA Engineer — The 5-Step Daily Loop

**a. What it is**
একজন Junior QA-র রোজকার কাজ এলোমেলো কোনো জাদু না—এটা একটা পরিষ্কার **৫-step daily loop**:
1. **Understand requirements**
2. **Prepare test cases**
3. **Run test cases**
4. **Report bugs**
5. **Verify fixes** (আর ঠিক না হলে আবার Step 4-এ ফিরে গিয়ে report!)
- **Formal definition:** The **Junior QA Daily Workflow** is an iterative five-step quality loop—**requirement analysis, test case preparation, test execution, defect reporting, and fix verification (retesting + regression)**—that turns unclear features into verified, release-ready software.

**b. Why it exists**
কোনো নিয়ম ছাড়া app খুলে test করতে বসলে আপনি ভুলে যাবেন কী check করেছেন আর কী বাদ পড়েছে। আবার developer-কে শুধু `"Login কাজ করছে না"` বললে সে bug-টা reproduce-ই করতে পারবে না। এই ৫-step loop কাজটাকে repeatable, transparent, এবং team-friendly করে তোলে।

**c. How it works**
- **Step 1 — Understand requirements:** Feature doc বা ticket পড়ে কোনো কিছু clear না হলে সাথে সাথে প্রশ্ন করবেন। না বুঝে test শুরু করলে আপনি ভুল জিনিস check করবেন।
- **Step 2 — Prepare test cases:** Requirement দেখে positive, negative, আর empty-field case-গুলো checklist আকারে লিখে ফেলবেন।
- **Step 3 — Run test cases:** App-এ গিয়ে প্রতিটা case চালাবেন এবং **Expected** (যা হওয়া উচিত) বনাম **Actual** (যা আসলে হলো) মেলাবেন।
- **Step 4 — Report bugs:** মিল না হলে clear details (`Steps`, `Expected`, `Actual`, `Severity`) দিয়ে bug ticket লিখবেন, যাতে developer বারবার প্রশ্ন না করেই bug-টা নিজে দেখতে পারে।
- **Step 5 — Verify fixes:** Developer fix দিলে দুটো check করবেন—**Retest** (ওই bug-টা সত্যি ঠিক হয়েছে কি না) আর **Regression** (fix করতে গিয়ে পুরোনো কিছু ভেঙে গেল কি না)। ঠিক না হলে আবার Step 4-এ report!

**d. Worked example**
আমাদের demo app-এর **Login feature**-এ একজন Junior QA-র পুরো দিনটা দেখুন:
- **Step 1:** PM/Dev-কে প্রশ্ন: `"একই Email দিয়ে Password ও Google Login করলে কী হবে?"`
- **Step 2:** ৩টা core test case লেখা: `Valid email + password`, `Wrong password`, `Empty field`।
- **Step 3:** Valid email + password দিয়ে run করলেন। **Expected:** `Login success`। **Actual:** `Error 500`!
- **Step 4:** Bug ticket (`Bug #12`) লিখলেন: Title `"Valid email-এও login fail"`, সাথে `Steps`, `Expected: Login success`, `Actual: Error 500`, `Severity: High`।
- **Step 5:** Developer `Bug #12` fix করল। আপনি **Bug #12 retest** করে দেখলেন এখন **PASS**, তারপর **Regression** check করলেন (যেমন Sign Up বা Wrong password আগের মতো কাজ করছে কি না)—তাও **PASS**! যদি fail করত, আবার reopen করে report করতেন।

**e. In real teams**
Agile sprint-এ সকালে Daily Standup-এর পর Junior QA-রা Jira-তে assigned story দেখে Step 1 ও 2 করে, staging environment-এ build এলে Step 3 ও 4 চালায়, আর developer fix push করলে Step 5 করে ticket close করে।

**f. Edge cases & gotchas**
- **Step 1 স্কিপ করা:** প্রশ্ন করতে লজ্জা পেয়ে নিজের মতো ধরে নিলে পুরো test suite ভুল হতে পারে—সন্দেহ থাকলেই প্রশ্ন করুন।
- **Retest করেই Regression ভুলে যাওয়া:** `Bug #12` fix হলো মানেই সব ঠিক না! নতুন code-এর কারণে অনেক সময় পাশের working feature ভেঙে যায়, তাই Regression check বাদ দেওয়া যাবে না।
- **অসম্পূর্ণ Bug Report:** শুধু screenshot দিয়ে `"Broken"` লিখলে developer আপনার ticket ফেরত পাঠাবে।

**g. Dev bridge**
Developer-এর দৈনন্দিন loop যেমন `Read ticket → Design/Code → Local test → Open PR → Fix review comments`, Junior QA-র ৫-step loop-টা হলো তার ঠিক mirror counterpart—যা নিশ্চিত করে আপনার লেখা code user-এর হাতে গিয়ে ভাঙবে না।

**h. Connects to**
৫টা daily step আর QA Mindset—সবই আমরা থিওরিতে বুঝে ফেলেছি। এখন চলুন কোনো code ছাড়াই সরাসরি একটা **sample Sign Up page**-এ আমাদের QA Mindset apply করে **৫টা জিনিস যা ভুল হতে পারে**, হাতে-কলমে খুঁজে বের করি!

**i. Quick check**
Step 5 (**Verify fixes**)-এ Junior QA-কে কোন দুটো check করতে হয়, আর যদি fix কাজ না করে তাহলে কী করতে হয়?
*Answer:* (১) **Retest** (যেমন Bug #12 আসলেই fix হয়েছে কি না), এবং (২) **Regression** (fix-এর কারণে পুরোনো কোনো feature ভেঙে গেল কি না)। আর ঠিক না হলে আবার Step 4-এ ফিরে গিয়ে report (reopen) করতে হয়।

---

## MENTAL MODEL DIAGRAM

```text
  [WHY SQA?] Small unit mix-up -> $327M Mars Orbiter lost -> Prevent bugs early!
       │
  [QA vs QC vs TESTING]  QA (Prevent) > QC (Inspect) > Testing (Find)
       │
  [QA MINDSET]  "How can it break?" = Critical Thinking + Curiosity + Detail
       │
  [JUNIOR QA 5-STEP DAY]
  1.Understand -> 2.Test Cases -> 3.Run (Exp vs Act) -> 4.Report -> 5.Verify
                                                           ▲   (if fail) │
                                                           └─────────────┘
  [CAREER GROWTH]  Manual QA (1/5) -> Automation/Perf/Sec (3/5) or SDET (5/5)
                                   -> T-Shaped QA Lead -> QA Architect
```

---

## WALKTHROUGH DEMO: Look at a Sample Web Page ("Create account" Sign Up Page) & List 5 Things That Could Go Wrong

> **Instructor Demo Note:** এটি একমুখী screen walkthrough—instructor স্ক্রিনে mock `"Create account"` Sign Up page-টা দেখাবেন এবং এক এক করে ৫টা লাল marker reveal করে QA-র চোখে ভুলগুলো ব্যাখ্যা করবেন।

### Sample Page Layout (যা স্ক্রিনে দেখা যাচ্ছে)
- **Heading:** `Create account`
- **Field 1:** `Email` (খালি রাখা আছে)
- **Field 2:** `Password:` `MyPass123` (সরাসরি পড়া যাচ্ছে!)
- **Link:** `Forgot Password?`
- **Button:** `Sign Up`
- **Error Text (নিচে লাল রঙে):** `Error 0x0045`

### Step-by-Step 5 Findings (QA Mindset in Action)

| # | Finding (যা ভুল দেখা যাচ্ছে) | Technical Reason (আসল সমস্যা কী?) | User-এর কী ক্ষতি হবে? |
|---|---|---|---|
| **1** | **Empty email accepted** | `Required-field validation` নেই — Email খালি রেখেও form submit হয়ে যাচ্ছে। | Email ছাড়া ভাঙা বা unusable account তৈরি হয়ে যাবে, login বা notification কাজ করবে না। |
| **2** | **Password shown as plain text (`MyPass123`)** | Password field **mask** করা হয়নি (`••••••` দেখানোর কথা ছিল)। | Public place বা office-এ পাশের যেকোনো মানুষ screen দেখে password জেনে ফেলতে পারবে (Security risk)। |
| **3** | **“Forgot Password?” gives `404`** | Link-টা ভাঙা (broken link), তাছাড়া Sign Up page-এ গিয়ে click করলে user dead `404` page-এ আটকে যায়। | User বিভ্রান্ত হয় এবং site-এর ওপর ভরসা হারিয়ে ফেলে। |
| **4** | **“Error 0x0045” message** | মানুষের বোঝার মতো user-friendly error message নেই, raw technical code দেখিয়ে দিয়েছে। | সাধারণ user বুঝতেই পারবে না ভুলটা কোথায় হয়েছে আর এখন কী ঠিক করতে হবে। |
| **5** | **Double-click creates 2 accounts** | `Sign Up` button-এ duplicate submit protection নেই — পরপর দুইবার click করলে ২টা account তৈরি হয়ে যাচ্ছে। | Database-এ duplicate data ঢুকে পড়ে, পরবর্তীতে login বা billing-এ বড় bug তৈরি হয়। |

### Walkthrough Takeaway
খেয়াল করবেন—এই ৫টা bug-এর **একটাও খুঁজতে কোনো code লেখা লাগেনি**! শুধু চোখ খোলা রেখে `"এখানে কী ভাঙতে পারে?"` এই প্রশ্নটা করলেই ভুলগুলো ধরা পড়ে। **এটাই QA mindset**: যেকোনো page দেখলেই আপনার মাথায় প্রশ্ন আসবে—*কোথায় ভাঙতে পারে?*
