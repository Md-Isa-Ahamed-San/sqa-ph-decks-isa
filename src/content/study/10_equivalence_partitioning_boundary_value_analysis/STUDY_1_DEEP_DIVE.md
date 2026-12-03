# STUDY 1 — DEEP DIVE: M02 V04 — Equivalence Partitioning & Boundary Value Analysis

> **Target reader:** Developer & instructor preparing to teach absolute beginners (Bangla-English mix, one-way recorded video).
> **Running example:** Course demo web app — **Registration, User Profile & E-Commerce Checkout Input Fields**:
> - **Password Length (Registration / Login — primary thread):** `8` to `20` characters inclusive (`rahim@test.com`-এর সেই `Pass@123` হলো ঠিক `8` characters — lower boundary! `Pass@12` = `7` chars invalid, `Pass@1234` = `9` chars, `Pass@1234567` = `12` chars, `19 / 20 / 21` chars).
> - **Age (Registration / Profile):** `18` to `60` years inclusive.
> - **Order / Promo Amount (E-Commerce Checkout):** `100` to `5000` BDT inclusive.
> - *Why chosen:* M02 V04-এর curriculum walkthrough-এ ঠিক এই ৩টা field-ই আছে (`Age`, `Amount`, `Password Length`), আর `Pass@123` (`8` chars) use করলে আগের ভিডিওগুলোর Login/Registration example-এর সাথে continuity-ও ঠিক থাকে।

---

## COVERAGE TABLE

| Curriculum Bullet (from `MASTER_CURRICULUM_AND_VIDEO_PLAN.md`) | Covered by Idea(s) |
|---|---|
| 1. Overview of black-box test design techniques | Idea 1 |
| 2. Equivalence Partitioning (EP): valid and invalid classes | Idea 2, Idea 6 |
| 3. Boundary Value Analysis (BVA): 2-point and 3-point values | Idea 3, Idea 4, Idea 6 |
| 4. Combining EP and BVA for better coverage | Idea 5, Idea 6 |
| 5. **Walkthrough:** Apply EP and BVA to Age, Amount and Password Length fields | Walkthrough Demo (supported by Ideas 1–6) |

---

## OVERVIEW

- **TOPIC TYPE:** Concept + Technique Hands-On — এখানে শুধু definition মুখস্থ না, একজন Junior QA কীভাবে input range দেখেই বুদ্ধি খাটিয়ে কম Test Data দিয়ে সবচেয়ে বেশি bug ধরবে, তা number line আর real form fields দিয়ে হাতে-কলমে দেখাতে হবে।
- **CORE IDEA:** সব হাজারটা input আলাদা করে test করা অসম্ভব; **EP** input-কে সমান আচরণের group-এ ভাগ করে, আর **BVA** ঠিক সেই group-গুলোর border-এ (edge-এ) লুকানো bug ধরে।
- **WHY A JUNIOR QA CARES:** একটা checkout amount box `100` থেকে `5000` BDT নিলে সেখানে ৪,৯০১টা valid সংখ্যা আছে—আর invalid সংখ্যা আছে অসীম! নতুন QA-রা আন্দাজে `500`, `600`, `700` দিয়ে ১০টা Test Case লিখে ফেলে, কিন্তু ঠিক `99` বা `100` বা `5001` check করে না—যেখানে developer `<` আর `<=` উল্টো লিখে সবচেয়ে বেশি bug করে।
- **ROADMAP (6 Ideas):**
  1. **Black-Box Test Design Techniques Overview** — কেন সব input test করা যায় না, আর ৪টা core black-box technique কী কী (Bullet 1)
  2. **Equivalence Partitioning (EP): Valid & Invalid Classes** — Input-কে group (class) করে প্রতিটা group থেকে ১টা smart value নেওয়া (Bullet 2)
  3. **Boundary Value Analysis (BVA): Why Bugs Hide at Edges** — Off-by-one bug (`<` বনাম `<=`) আর কেন BVA শুধু ordered range-এ চলে (Bullet 3)
  4. **2-Point vs 3-Point BVA** — প্রতিটা boundary-তে ২টা বনাম ৩টা value, কোনটা কোন bug ধরে, আর কখন কোনটা use করব (Bullet 3)
  5. **Combining EP and BVA for Smart Coverage** — আগে EP দিয়ে map বানানো, তারপর BVA দিয়ে edge lock করা, আর duplicate কমানো (Bullet 4)
  6. **Real-World Gotchas: Invalid Isolation, Step Size & Non-Numeric Traps** — দুইটা invalid একসাথে না মেশানো, decimal step (`0.01`), আর empty/text input (Bullets 2–4 + Walkthrough prep)

---

## IDEA 1: Black-Box Test Design Techniques Overview

**a. What it is**
আগের ভিডিওতে (M02 V03) আমরা Test Case লেখার template শিখেছি। কিন্তু একটা বড় প্রশ্ন ছিল: **Test Data ঘরে ঠিক কোন কোন value বসাব?** সব possible value test করাকে বলে **Exhaustive Testing**—যেটা real project-এ অসম্ভব। তাই QA-রা আন্দাজে data না বসিয়ে কিছু proven **Black-Box Test Design Techniques** use করে, যেগুলো code না দেখেই শুধু **requirement / specification** পড়ে smart test data বের করে।
- **Formal English definition (ISTQB Glossary):** **Black-box test techniques** (also called *specification-based test techniques*) are *"test techniques based on an analysis of the appropriate test basis (e.g., formal requirements documents, specifications, use cases, user stories) without reference to the internal structure of the component or system."* *(Verified: https://www.istqb.org · https://www.astqb.org)*

**b. Why it exists**
ধরো আমাদের demo app-এর Checkout Amount field `100` থেকে `5000` BDT accept করে। তুমি যদি `100, 101, 102... 5000` সব test করতে যাও, একটা field test করতেই পুরো সপ্তাহ শেষ হয়ে যাবে! আবার যদি আন্দাজে শুধু `500` আর `1000` check করো, তাহলে invalid range বা border-এর bug একদমই ধরা পড়বে না। Black-box techniques আমাদের দুটো জিনিস একসাথে দেয়: **কম Test Case** + **বেশি bug ধরার chance**।

**c. How it works (step by step)**
ISTQB Foundation Level (CTFL 4.0) syllabus-এ ৪টা main black-box test design technique শেখানো হয়: *(Verified: https://www.istqb.org)*
1. **Equivalence Partitioning (EP):** Input বা output-কে একই আচরণের group-এ (partition) ভাগ করে প্রতিটা group থেকে ১টা value নেওয়া।
2. **Boundary Value Analysis (BVA):** সেই ordered group-গুলোর ঠিক border-এর (min, max ও পাশের) value-গুলো test করা।
3. **Decision Table Testing:** যখন একটার বেশি condition মিলে আলাদা আলাদা result ঠিক করে (এটা পরের ভিডিও M02 V05-এ দেখব)।
4. **State Transition Testing:** যখন system এক state থেকে আরেক state-এ যায়—যেমন Order Placed → Paid → Shipped (এটাও M02 V05-এ দেখব)।
আজকের ভিডিওতে আমাদের পুরো focus হলো এক নম্বর (**EP**) আর দুই নম্বর (**BVA**)—কারণ Junior QA-এর প্রতিদিনের form আর input field testing-এ এই দুটোই সবচেয়ে বেশি কাজে লাগে।

**d. Worked example (Demo App — Password Length)**
Registration-এর Password field-এর rule: `8` থেকে `20` characters। আন্দাজে ৫টা random password (`abcd1234`, `efgh5678`, `ijkl9012`, `mnop3456`, `qrst7890`) test করলে সবগুলোই `8` chars—মানে তুমি একই জিনিস ৫ বার check করলে! Black-box technique apply করলে আমরা আগে rule-টা ভাঙি: `< 8` (invalid), `8–20` (valid), `> 20` (invalid), আর ঠিক `7, 8, 9` এবং `19, 20, 21` chars check করি।

**e. In real teams**
Sprint-এর **Test Design** phase-এ Junior ও Mid QA engineers User Story আর Acceptance Criteria (যেমন `"Password must be 8–20 characters"`) পড়ে Google Sheets বা TestRail-এ Test Data ঠিক করার সময় এই technique-গুলো apply করে—developer-এর code দেখার দরকারই হয় না।

**f. Edge cases & gotchas**
- **Gotcha 1 (Guessing instead of designing):** শুধু `"12345678"` আর `"abc"` দিয়ে কাজ শেষ ভাবা। Technique না মানলে upper limit (`> 20` chars) প্রায়ই মিস হয়।
- **Gotcha 2 (Trying to use code logic):** Black-box technique চলে requirement থেকে; code-এ কী `if` লেখা আছে সেটা পরে developer fix করবে, QA check করবে requirement মিলছে কি না।

**g. Dev bridge**
Developer হিসেবে তুমি যখন parameterized unit test (`test.each([...])`) লেখো, তখন ১ থেকে ৫০০০ পর্যন্ত loop চালিয়ে unit test লেখো না—তুমি কয়েকটা representative case আর edge case array-তে দাও। Black-box test design ঠিক সেই কাজটাই requirement level-এ systematicভাবে করে।

**h. Connects to**
আগের ভিডিও M02 V03-এর Test Case template-এ যে `Test Data` ঘরটা ছিল, আজকের Idea 1 বলে সেই ঘরে আন্দাজে না বসিয়ে systematic technique use করতে হবে। আর এর এক নম্বর technique-ই হলো **Idea 2: Equivalence Partitioning (EP)**।

**i. Quick check**
**Q:** Black-box test design technique apply করার জন্য কি QA-কে developer-এর source code দেখতে হয়?
**Answer:** না। Black-box technique পুরোপুরি requirement বা specification (input-output rule) দেখে Test Data আর Test Case design করে।

---

## IDEA 2: Equivalence Partitioning (EP): Valid & Invalid Classes

**a. What it is**
**Equivalence Partitioning (EP)** মানে হলো—একটা input field-এর সব possible value-কে এমন কয়েকটা **group (partition বা class)**-এ ভাগ করা, যেখানে একটা group-এর ভেতরের যেকোনো value দিলে app **ঠিক একই রকম behavior** দেখাবে বলে আমরা expect করি। তাই পুরো group-এর হাজারটা value না চালিয়ে, প্রতিটা group থেকে **মাত্র ১টা representative value** test করলেই সেই পুরো group check হয়ে যায়!
- **Formal English definition (ISTQB Glossary):** **Equivalence Partitioning** is *"a black-box test technique in which test conditions are equivalence partitions exercised by one representative member."* *(Verified: https://www.istqb.org)*

**b. Why it exists**
ধরো Registration form-এ **Age** field-এর নিয়ম `18` থেকে `60`। কেউ যদি `25`, `26`, `27`, `28`, `29`—এই ৫টা value দিয়ে ৫টা Test Case চালায়, তাহলে সে আসলে একই valid partition ৫ বার check করে সময় নষ্ট করছে! অথচ `18`-এর নিচে (`10`) বা `60`-এর ওপরে (`75`) চেকই করেনি। EP আমাদের duplicate test বন্ধ করে আর **Valid + Invalid দুটো দিকেই** সমান coverage নিশ্চিত করে।

**c. How it works (step by step)**
1. **Rule-টা পড়ো:** Requirement থেকে exact valid range বা valid set বের করো (যেমন Age `18` থেকে `60` inclusive)।
2. **Partitions বানাও (Valid + Invalid):**
   - **Valid Partition (Valid Class):** যেসব value app accept করবে (`18` থেকে `60`)।
   - **Invalid Partitions (Invalid Classes):** যেসব value app reject করে error দেখাবে—এখানে ২টা আলাদা invalid class আছে: **Invalid Low** (`< 18`, যেমন `0–17` বা negative) এবং **Invalid High** (`> 60`, যেমন `61+`)।
3. **প্রতিটা Partition থেকে ১টা representative value নাও:**
   - Invalid Low → `10` → Expect: Error (`"Age must be between 18 and 60"`)
   - Valid → `30` → Expect: Accepted
   - Invalid High → `75` → Expect: Error (`"Age must be between 18 and 60"`)
4. **Coverage goal (100% EP coverage):** প্রতিটা valid আর invalid partition থেকে অন্তত ১টা value test করলেই 100% EP coverage হয়ে যায়। *(Verified: https://www.istqb.org)*
   - মজার বিষয়: EP শুধু number-এ না, **non-ordered** group-এও চলে! যেমন Payment Method যদি `bKash`, `Nagad`, `Card` accept করে, তাহলে প্রতিটা valid option একটা class, আর unsupported option (`Crypto` বা `Empty`) হলো invalid class।

**d. Worked example (Demo App — Password Length `8–20` chars)**
- **Invalid Partition 1 (`< 8` chars):** `1234` (`4` chars) → Blocked: `"Password must be 8–20 characters"`.
- **Valid Partition (`8–20` chars):** `Pass@1234567` (`12` chars) → Accepted.
- **Invalid Partition 2 (`> 20` chars):** `25` characters string → Blocked: `"Password must be 8–20 characters"`.
মাত্র **৩টা Test Value** দিয়েই পুরো Password Length domain cover হয়ে গেল!

**e. In real teams**
QA-রা User Story-এর Acceptance Criteria দেখেই সবার আগে খাতায় বা Google Sheets-এ partition list বানায় (`Invalid Low | Valid | Invalid High`)। এই ৩টা partition থেকে ১টা করে value বসালেই basic positive + negative Test Cases রেডি হয়ে যায়।

**f. Edge cases & gotchas**
- **Gotcha 1 (Forgetting the second invalid partition):** নতুন QA-রা প্রায়ই শুধু `< 18` check করে, কিন্তু `> 60` (upper invalid class) ভুলে যায়! একটা closed range-এ সবসময় **অন্তত ২টা invalid partition** (নিচে আর ওপরে) থাকে।
- **Gotcha 2 (Overlapping or missing gaps):** Partition কখনো overlap করবে না, আর মাঝে কোনো সংখ্যা বাদ পড়বে না। যেমন `<= 18` আর `>= 18` দুটোতে `18` ঢুকলে ভুল; ঠিক হবে `< 18` (`≤ 17`), `18–60`, আর `> 60` (`≥ 61`)।
- **Gotcha 3 (EP misses edge typos):** তুমি Age `30` দিয়ে check করে Pass পেলে, কিন্তু developer যদি ভুলে `age > 18` লেখে (`age >= 18`-এর বদলে), তাহলে `30` Pass করবে—কিন্তু `18` ভেঙে যাবে! ঠিক এখানেই আসে **Idea 3: BVA**।

**g. Dev bridge**
একটা `if (age >= 18 && age <= 60)` কন্ডিশন পুরো number line-কে ৩টা branch-এ ভাগ করে: `age < 18`, `18 <= age <= 60`, আর `age > 60`। EP হলো সেই ৩টা branch-এর প্রতিটার জন্য ১টা করে clean input বেছে নেওয়া।

**h. Connects to**
EP পুরো range-কে ৩টা বড় ঘরে ভাগ করে মধ্যের value (`10`, `30`, `75`) দিয়ে check করল। কিন্তু developer-দের সবচেয়ে বড় ভুলটা মাঝখানে হয় না—হয় ঠিক **ঘরের দরজায় (boundary-তে)**! সেটাই **Idea 3: BVA**।

**i. Quick check**
**Q:** Age যদি `18` থেকে `60` হয়, তাহলে কয়টা basic Equivalence Partition তৈরি হবে?
**Answer:** ৩টা — ১টা Valid (`18–60`) এবং ২টা Invalid (`< 18` আর `> 60`)।

---

## IDEA 3: Boundary Value Analysis (BVA): Why Bugs Hide at Edges

**a. What it is**
**Boundary Value Analysis (BVA)** হলো Equivalence Partitioning-এর পরের ধাপ, যেখানে আমরা group-এর মাঝখানের value না দেখে ঠিক **partition-গুলোর border (edge / boundary)** আর তার গা-ঘেঁষা পাশের value-গুলো test করি।
- **Formal English definition (ISTQB Glossary):** **Boundary Value Analysis** is *"a black-box test technique in which test cases are designed based on boundary values"* of **ordered** equivalence partitions. *(Verified: https://www.istqb.org)*

**b. Why it exists**
Real software-এ bug-গুলো র‍্যান্ডমলি মাঝখানে কম থাকে—সবচেয়ে বেশি লুকিয়ে থাকে **boundary-তে**! কেন? কারণ developers code লেখার সময় প্রায়ই **off-by-one error** করে ফেলে:
- Requirement বলে: `passwordLength >= 8 && passwordLength <= 20` (inclusive)।
- Developer তাড়াহুড়োয় লিখে ফেলল: `passwordLength > 8 && passwordLength < 20` (`=` চিহ্ন বাদ!)।
এখন দেখো কী হয়: তুমি যদি শুধু EP-এর middle value `12` chars test করো, `12 > 8 && 12 < 20` সত্যি হবে—test **PASS** করবে, কিন্তু `Pass@123` (`8` chars) আর `20` chars দিলে real user ঢুকতেই পারবে না! BVA ঠিক এই off-by-one bug-টাকে এক সেকেন্ডে ধরে ফেলে।

**c. How it works (step by step)**
1. **আগে চেক করো partition-টা Ordered কি না:** BVA **শুধুমাত্র ordered partitions**-এ apply করা যায়—অর্থাৎ যেখানে value-গুলোর ছোট থেকে বড় ক্রম (sequence) আছে। যেমন: Age (number), Amount (taka/money), Password Length (character count), Date, File Size।
   - *কখন BVA চলে না?* Unordered set-এ—যেমন Country dropdown (`Bangladesh`, `India`, `USA`) বা Payment Method (`bKash`, `Nagad`, `Card`)। এখানে `bKash`-এর আগে বা পরের সংখ্যা বলে কিছু নেই!
2. **Boundary চিহ্নিত করো:** Valid partition-এর সবচেয়ে ছোট মান হলো **Lower Boundary (Min)**, আর সবচেয়ে বড় মান হলো **Upper Boundary (Max)**।
3. **Edge-এ আঘাত করো:** Lower Boundary আর Upper Boundary-তে ঠিক border-এর value আর তার immediate neighbor value নিয়ে Test Case বানাও।

**d. Worked example (Demo App — Password Length `8–20` chars)**
- Lower Boundary = `8` chars (`Pass@123`), immediate outside neighbor = `7` chars (`Pass@12`)।
- Upper Boundary = `20` chars, immediate outside neighbor = `21` chars।
যদি developer `len > 8` লিখে ফেলে, `Pass@123` (`8` chars) দিলেই সাথে সাথে bug ধরা পড়বে! আর যদি `len <= 21` লিখে ফেলে, `21` chars দিলে সেটা reject না হয়ে accept হয়ে যাবে—তখনো bug ধরা পড়বে!

**e. In real teams**
Form validation (Registration, Profile, Payment, Promo Code, Quantity box) আর API payload limit testing-এ Junior QA-দের main weapon হলো BVA। Bug report-এ প্রায়ই দেখা যায় `"Min amount 100 BDT rejected due to > 100 check"`—এগুলো সব BVA দিয়ে ধরা।

**f. Edge cases & gotchas**
- **Gotcha 1 (Applying BVA to unordered lists):** Interview-তে trick question আসে: *"Can you apply BVA to a Country dropdown?"* উত্তর: না, কারণ ওটা ordered range না—ওখানে শুধু EP চলে।
- **Gotcha 2 (Not checking if boundary is inclusive or exclusive):** Requirement-এ `"greater than 18"` (`> 18` → min valid `19`) আর `"at least 18"` (`>= 18` → min valid `18`) এক না! Boundary বসানোর আগে `"inclusive"` না `"exclusive"` সেটা BA/PM-কে জিজ্ঞেস করে clear করে নিতে হবে।

**g. Dev bridge**
Developer হিসেবে তুমি নিশ্চয়ই কখনো `for (i = 0; i <= arr.length; i++)` অথবা `age > 18` লিখে off-by-one bug করেছ। BVA হলো QA-এর সেই microscope, যেটা ঠিক `>`, `>=`, `<`, `<=`-এর ভুলটা ধরে।

**h. Connects to**
BVA যে border-এ bug ধরে তা clear হলো। কিন্তু একটা boundary-তে আমরা কি **২টা** value test করব নাকি **৩টা**? সেটাই **Idea 4: 2-Point vs 3-Point BVA**।

**i. Quick check**
**Q:** Payment Method (`bKash`, `Nagad`, `Card`)-এ কি BVA apply করা যাবে?
**Answer:** না। BVA শুধু ordered partition-এ (যেমন number, length, amount, date) apply করা যায়; unordered list-এ শুধু EP চলে।

---

## IDEA 4: 2-Point vs 3-Point BVA

**a. What it is**
ISTQB CTFL 4.0 syllabus অনুযায়ী, BVA করার **২টা standard way** আছে: **2-Point (2-Value) BVA** এবং **3-Point (3-Value) BVA**। দুটোই boundary check করে, কিন্তু প্রতিটা boundary-তে কয়টা value নিচ্ছি তাতে পার্থক্য আছে। *(Verified: https://www.istqb.org)*
- **2-Point (2-Value) BVA:** প্রতিটা boundary-তে **২টা value** = **boundary নিজে** + **পাশের partition-এর ঠিক বাইরের neighbor** (`Min - 1, Min` এবং `Max, Max + 1`)।
- **3-Point (3-Value) BVA:** প্রতিটা boundary-তে **৩টা value** = **বাইরের neighbor** + **boundary নিজে** + **ভেতরের neighbor** (`Min - 1, Min, Min + 1` এবং `Max - 1, Max, Max + 1`)।

**b. Why it exists**
2-Point BVA কম Test Case-এ (একটা closed range-এ মাত্র **৪টা value**) বেশিরভাগ off-by-one bug (`<` বনাম `<=`) ধরে ফেলে। কিন্তু কিছু high-risk field-এ (যেমন Payment Amount বা Security limit) developer যদি ভুলে `==` লিখে ফেলে (যেমন `if (age == 18)` বা `if (amount == 100)`), তাহলে `17` fail আর `18` pass হবে—2-Point BVA ওটা ধরতে পারবে না! কিন্তু **3-Point BVA** যখন `19` (`Min + 1` — ভেতরের neighbor) check করবে, তখনই সেই bug ধরা পড়বে! *(Verified: ISTQB CTFL 4.0 rationale for 3-value BVA being more rigorous than 2-value BVA)*

**c. How it works (step by step)**
একটা closed integer range `[Min, Max]`-এর জন্য formula দুটো মুখস্থ না, ছবি দেখে বোঝা সহজ:
1. **2-Point BVA (মোট ৪টা value):**
   - Lower Boundary: `Min - 1` (Invalid), `Min` (Valid)
   - Upper Boundary: `Max` (Valid), `Max + 1` (Invalid)
2. **3-Point BVA (মোট ৬টা value):**
   - Lower Boundary: `Min - 1` (Invalid), `Min` (Valid), `Min + 1` (Valid)
   - Upper Boundary: `Max - 1` (Valid), `Max` (Valid), `Max + 1` (Invalid)
3. **কখন কোনটা বেছে নেব?**
   - **2-Point BVA:** সাধারণ form fields, সময় কম থাকলে, বা standard validation-এ (দ্রুত, কম Test Case, `>=` vs `>` bug ধরে)।
   - **3-Point BVA:** High-risk বা critical fields (Payment/Checkout Amount, Banking/Security rules, বা যেখানে খুব strict testing দরকার)।

**d. Worked example (Demo App — Age `18–60` years)**
- **2-Point BVA (4 values):**
  - Lower: `17` (Invalid), `18` (Valid)
  - Upper: `60` (Valid), `61` (Invalid)
- **3-Point BVA (6 values):**
  - Lower: `17` (Invalid), `18` (Valid), `19` (Valid)
  - Upper: `59` (Valid), `60` (Valid), `61` (Invalid)

**e. In real teams**
ISTQB Foundation Level exam এবং Junior QA interview—দুটোতেই 2-Point বনাম 3-Point BVA খুব প্রিয় প্রশ্ন। Real project-এ বেশিরভাগ regular field-এ team **2-Point BVA** চালায়, আর financial বা high-risk field-এ (যেমন Checkout Amount) **3-Point BVA** যোগ করে।

**f. Edge cases & gotchas**
- **Gotcha 1 (Mixing up the 2nd point of 2-Point BVA):** নতুন QA-রা প্রায়ই ভাবে 2-Point মানে `Min` আর `Max`! না—প্রতিটা boundary-র ২টা point (`Min-1, Min` এবং `Max, Max+1`), তাই পুরো range-এ হয় মোট **৪টা** value, ২টা না!
- **Gotcha 2 (Double-counting when range is tiny):** ধরো range হলো মাত্র `1` থেকে `2`। তখন `Min + 1` (`2`) আর `Max` (`2`) একই সংখ্যা! Duplicate value দুবার চালানোর দরকার নেই—unique value list বানালেই হয় (`0, 1, 2, 3`)।
- **Gotcha 3 (Decimal / Step size):** Amount যদি paisa নেয় (`0.01` step), তাহলে `100.00`-এর আগের neighbor `99` না, **`99.99`**! (এটা Idea 6-এ আরও clear করব।)

**g. Dev bridge**
Think of 2-Point vs 3-Point like unit test assertions on a range guard: 2-Point tests the exact `if` cliff (`17` false, `18` true), while 3-Point adds a sanity step one tick inside (`19` true) to prove the code didn't hardcode `=== 18` or shift the range by 1.

**h. Connects to**
আমরা EP আলাদা শিখলাম (Idea 2), আর 2-Point ও 3-Point BVA আলাদা শিখলাম (Idea 4)। এখন real project-এ দুটো কি আলাদা করে চালাব, নাকি একসাথে মিলিয়ে smart suite বানাব? সেটাই **Idea 5: Combining EP and BVA**।

**i. Quick check**
**Q:** Checkout Amount `100` থেকে `5000` (whole numbers)-এর জন্য 2-Point BVA-তে মোট কয়টা আর কী কী value আসবে?
**Answer:** মোট ৪টা value: `99`, `100`, `5000`, `5001`।

---

## IDEA 5: Combining EP and BVA for Smart Coverage

**a. What it is**
Real project-এ EP আর BVA দুটো আলাদা দুনিয়া না—বরং এরা **একসাথে কাজ করে (complement each other)**। আগে **EP** দিয়ে পুরো input domain-কে valid ও invalid group-এ ভাগ করে নিই, তারপর সেই partition-গুলোর **border-এ BVA** বসাই—আর সাথে চাইলে মাঝের একটা typical valid value রাখি। এতে **কম Test Case-এ** মাঝের behavior + দুই border-এর off-by-one bug—দুটোই একসাথে ধরা পড়ে!

**b. Why it exists**
শুধু EP চালালে (`10, 30, 75`) তুমি মাঝের behavior check করলে, কিন্তু `17/18` বা `60/61`-এর off-by-one bug মিস হয়ে যাবে। আবার শুধু BVA চালালে তুমি সবসময় border-এই থাকছ—কোনো non-ordered invalid class (যেমন empty বা letters `"abc"`), অথবা খুব স্বাভাবিক মাঝের একটা real user input (যেমন `30` বছর বা `12` char password) দেখা হচ্ছে না। দুটো combine করলে তৈরি হয় একটা **compact, high-confidence test set**।

**c. How it works (step by step)**
এই ৩-step workflow-টা প্রতিটা input field-এ চোখ বন্ধ করে apply করা যায়:
1. **Step 1 — Partition Map (EP):** Requirement পড়ে সব Valid ও Invalid partition আঁকো (`Invalid Low | Valid | Invalid High` + non-numeric/empty যদি লাগে)।
2. **Step 2 — Pick BVA Edge Values:** প্রতিটি ordered boundary-তে 2-Point (অথবা high-risk হলে 3-Point) BVA value নাও।
   - মজার observation দেখো: 2-Point BVA-এর `17` কিন্তু অলরেডি **Invalid Low** partition-এর একটা member! `18` ও `60` **Valid** partition-এর member! আর `61` **Invalid High** partition-এর member!
   - তার মানে 2-Point BVA-এর ৪টা value একাই ৩টা EP partition cover করে ফেলে!
3. **Step 3 — Add 1 Nominal (Middle) Valid Value + Deduplicate:** Real-world QA-রা BVA-এর ৪টা (`17, 18, 60, 61`) বা ৬টা value-এর সাথে মাঝের **১টা স্বাভাবিক Valid value** (যেমন `30`) যোগ করে—যাতে typical happy path-ও check হয়—আর কোনো duplicate থাকলে বাদ দেয়। ব্যস, মাত্র **৫টা smart value** (`17, 18, 30, 60, 61`) দিয়েই পুরো `Age` field (অসীম সংখ্যা থেকে কমে ৫টায়!) দারুণভাবে test হয়ে গেল!

**d. Worked example (Demo App — Password Length `8–20` chars)**
- **EP partitions:** `< 8` (Invalid Low), `8–20` (Valid), `> 20` (Invalid High).
- **2-Point BVA:** `7` chars (`Pass@12`), `8` chars (`Pass@123`), `20` chars, `21` chars.
- **Combined Smart Set (5 values):** `7` chars (Invalid), `8` chars (`Pass@123`, Valid Lower), `12` chars (`Pass@1234567`, Nominal Valid), `20` chars (Valid Upper), `21` chars (Invalid).
- **High-risk 3-Point Combined Set (7 values):** `7, 8, 9, 12, 19, 20, 21` chars.

**e. In real teams**
Google Sheets বা TestRail-এ একজন QA একটা field-এর জন্য ৫০টা random test case লেখে না—এই **Combined EP + BVA** table-টা বসিয়ে ৫ থেকে ৭টা Test Case লেখে, আর Priority দেয় `P0`/`P1` (যেটা M02 V03-এ শিখেছি)।

**f. Edge cases & gotchas**
- **Gotcha 1 (Keeping redundant EP + BVA tests blindly):** `10` (EP invalid low) আর `17` (BVA invalid low)—দুটোই `< 18` partition-এ। সময় কম থাকলে `17` একাই invalid low + lower edge দুটো কাজ করে; শুধু আলাদা behavior থাকলে (যেমন `0` বা negative `-5`) আলাদা invalid class হিসেবে রাখো।
- **Gotcha 2 (Forgetting output partitions):** EP + BVA শুধু input-এ না, **output range**-এও চলে! যেমন Order Amount `100–999` হলে 0% discount, `1000–5000` হলে 10% discount—তখন `999` আর `1000` হবে আরেকটা critical boundary!

**g. Dev bridge**
Data-driven tests (Playwright বা Jest-এ) লেখার সময় যে compact test-case array-টা আমরা বানাই (`[17, 18, 30, 60, 61]`), সেটা আসলে এই Combined EP + BVA set-টাই!

**h. Connects to**
Combined EP + BVA দিয়ে আমরা clean numeric range test করা শিখলাম। কিন্তু real web form-এ আরও ৩টা tricky বাস্তব trap আছে—সেগুলো পরিষ্কার করে নেওয়া দরকার Walkthrough-এ যাওয়ার আগে। সেটাই **Idea 6**।

**i. Quick check**
**Q:** 2-Point BVA (`17, 18, 60, 61`) কি Age `18–60`-এর ৩টা EP partition (`<18`, `18–60`, `>60`) cover করে ফেলে?
**Answer:** হ্যাঁ! `17` (<18), `18` ও `60` (18–60), আর `61` (>60)—সব ৩টা partition-ই cover হয়ে যায়; সাথে মাঝের একটা normal value (`30`) রাখলে typical happy path-ও check হয়।

---

## IDEA 6: Real-World Input Traps (Invalid Isolation, Step Size & Non-Numeric Classes)

**a. What it is**
Bookish example-এ শুধু একটা integer field থাকে (`18–60`), কিন্তু real web form-এ (যেমন Registration বা Checkout) একসাথে অনেকগুলো field থাকে, decimal number থাকে, আর user ইচ্ছে করে বা ভুলে empty বা text ঢুকিয়ে দেয়। এই ৩টা practical rule না মানলে EP আর BVA ঠিকমতো কাজ করে না।

**b. Why it exists**
ধরো Registration form-এ Age আর Password দুটোই আছে। তুমি এক Test Case-এই দিলে Age = `17` (invalid) **এবং** Password = `Pass@12` (`7` chars, invalid)! Form-টা error দেখাল `"Age must be 18–60"`—কিন্তু Password validation-টা আদৌ কাজ করছে কি না, তুমি বুঝতেই পারলে না! কারণ 1st error-টা পরেরটাকে ঢেকে দিল (**Error Masking**)।

**c. How it works (step by step)**
এই ৩টা practical rule সবসময় মনে রাখো:
1. **Invalid Partition Isolation (One Invalid at a Time — ISTQB rule):**
   - Valid values এক Test Case-এ একসাথে মেশানো যায় (যেমন valid Age `30` + valid Password `Pass@1234567`)।
   - কিন্তু **Invalid values সবসময় আলাদা আলাদা Test Case-এ test করবে**—বাকি সব field valid রেখে শুধু ১টা field invalid দেবে, যাতে একটা error আরেকটা bug-কে ঢেকে (mask করে) না ফেলে! *(Verified: https://www.istqb.org)*
2. **Step Size / Precision (Decimal হলে neighbor বদলায়!):**
   - Whole number (Age, Password Length)-এ step size হলো `1`, তাই `18`-এর neighbor `17` ও `19`।
   - কিন্তু Checkout Amount যদি ২ ঘর decimal (`0.01` paisa) accept করে, তাহলে `100.00`-এর ঠিক আগের neighbor `99` না—**`99.99`**! আর `5000.00`-এর ঠিক পরের neighbor **`5000.01`**! Requirement-এ whole BDT না decimal allowed, সেটা আগে check করে নিতে হয়।
3. **Extra Invalid Classes (Empty, Zero/Negative, Non-Numeric, Spaces):**
   - Numeric range-এর বাইরেও real form-এ সবসময় আরও invalid class থাকে: **Empty / Blank** (`""`), **Zero / Negative** (`0`, `-10`), **Non-numeric text** (`"abc"`), আর Password-এ **only spaces** (`"        "` — ৮টা space!)। এগুলোকে আলাদা invalid partition হিসেবে ধরতে হয়।

**d. Worked example (Demo App — Registration Form: Age + Password)**
- **Wrong way (Error Masking):** Age = `17` + Password = `Pass@12` (`7` chars) → শুধু Age error দেখাল, Password bug লুকিয়ে থাকল!
- **Right way (Isolated Invalids):**
  - Case A: Age = `17` (Invalid) + Password = `Pass@1234567` (Valid `12` chars) → ঠিক Age error দেখায় কি না check।
  - Case B: Age = `30` (Valid) + Password = `Pass@12` (Invalid `7` chars) → ঠিক Password error দেখায় কি না check।

**e. In real teams**
Code review বা Test Case review-এ Senior QA-রা সবার আগে যে জিনিসটা দেখে তা হলো: *"তুমি কি এক Test Case-এ দুইটা invalid input মিশিয়েছ?"* আর Payment/Checkout feature-এ decimal boundary (`99.99`, `5000.01`) ও `0` / `-100` check করা mandatory।

**f. Edge cases & gotchas**
- **Gotcha 1 (8 spaces as a valid 8-char password):** Length check `str.length >= 8` করলে `"        "` (৮টা space) pass করে যেতে পারে যদি `trim()` না থাকে!
- **Gotcha 2 (Boundary at 0 or negative):** `Age = 0` বা `Amount = -50` অনেক সময় server-side crash বা weird discount bug তৈরি করে—তাই `< Min` invalid class-এর সাথে `0`/negative check করা দারুণ habit।

**g. Dev bridge**
Frontend-এ `if (!validAge) return setError(...)` early return করলে পরের `if (!validPassword)` run-ই হয় না—এটাই Error Masking! তাই প্রতিটা invalid branch আলাদা টেস্টে exercise করতে হয়।

**h. Connects to**
আমাদের ৬টা core idea কমপ্লিট! এবার চলো পুরো concept-টা এক নজরে **Mental Model Diagram**-এ দেখি, তারপর আমাদের curriculum-এর ৩টা field (`Age`, `Amount`, `Password Length`) দিয়ে **Walkthrough Demo** করি।

**i. Quick check**
**Q:** একই Test Case-এ invalid Age (`17`) আর invalid Password (`7` chars) একসাথে দিলে কী সমস্যা হয়?
**Answer:** Error Masking হয়—একটা field-এর error অন্য field-এর validation bug-কে ঢেকে ফেলতে পারে, তাই প্রতিটা invalid partition আলাদা Test Case-এ test করতে হয়।

---

## MENTAL MODEL DIAGRAM (Max 12 Lines)

```text
Requirement Rule: e.g. Min .. Max (Inclusive)
      │
      ├──► 1. EP (Group by same behavior)
      │       [ Invalid Low (<Min) ] │ [ Valid (Min..Max) ] │ [ Invalid High (>Max) ]
      │             (1 value)                  (1 value)                 (1 value)
      │
      ├──► 2. BVA (Hit the exact edges — ordered fields only!)
      │       2-Point: (Min-1, Min) ───────────────────────── (Max, Max+1)
      │       3-Point: (Min-1, Min, Min+1) ──────────── (Max-1, Max, Max+1)
      │
      └──► 3. Combine + Isolate Invalids (1 invalid per Test Case + 1 middle valid)
              => Smallest Test Suite, Highest Off-by-One Bug Catch!
```

---

## WALKTHROUGH DEMO (Slide-First — Age, Amount & Password Length)

*(Curriculum Walkthrough: Apply EP and BVA to **Age**, **Amount**, and **Password Length** fields on our Course Demo Web App.)*

### Field 1: Age Field (Registration / User Profile)
- **Rule:** Whole number, **`18` to `60` years** (inclusive).
- **Step 1 — EP Partitions (3 classes):**
  - Invalid Low (`< 18`): rep `10` → Error (`"Age must be between 18 and 60"`)
  - Valid (`18–60`): rep `30` → Accepted
  - Invalid High (`> 60`): rep `75` → Error (`"Age must be between 18 and 60"`)
- **Step 2 — BVA Values:**
  - **2-Point BVA (4 values):** `17` (Invalid), `18` (Valid), `60` (Valid), `61` (Invalid)
  - **3-Point BVA (6 values):** `17, 18, 19` and `59, 60, 61`
- **Step 3 — Final Combined Smart Set (2-Point + Nominal):** `17`, `18`, `30`, `60`, `61` (+ extra invalid checks: `""` empty, `"abc"`).

### Field 2: Order / Promo Amount Field (E-Commerce Checkout)
- **Rule:** Whole BDT, **`100` to `5000` BDT** (inclusive) — *High-risk financial field!*
- **Step 1 — EP Partitions (3 classes):**
  - Invalid Low (`< 100`): rep `50` → Error (`"Amount must be 100–5000 BDT"`)
  - Valid (`100–5000`): rep `1500` → Accepted
  - Invalid High (`> 5000`): rep `7000` → Error (`"Amount must be 100–5000 BDT"`)
- **Step 2 — BVA Values (High-Risk → 3-Point BVA recommended!):**
  - **2-Point BVA (4 values):** `99`, `100`, `5000`, `5001`
  - **3-Point BVA (6 values):** `99` (Invalid), `100` (Valid), `101` (Valid) and `4999` (Valid), `5000` (Valid), `5001` (Invalid)
  - *(Precision note: if paisa `0.01` is allowed, outside boundaries shift to `99.99` and `5000.01`.)*
- **Step 3 — Final Combined Smart Set (3-Point + Nominal):** `99, 100, 101, 1500, 4999, 5000, 5001` (+ `0` / `-100` invalid isolation).

### Field 3: Password Length Field (Registration / Login)
- **Rule:** **`8` to `20` characters** (inclusive).
- **Step 1 — EP Partitions (3 classes):**
  - Invalid Low (`< 8` chars): rep `1234` (`4` chars) → Error (`"Password must be 8–20 characters"`)
  - Valid (`8–20` chars): rep `Pass@1234567` (`12` chars) → Accepted
  - Invalid High (`> 20` chars): rep `25` chars → Error (`"Password must be 8–20 characters"`)
- **Step 2 — BVA Values:**
  - **2-Point BVA (4 values):** `7` chars (`Pass@12`, Invalid), `8` chars (`Pass@123`, Valid!), `20` chars (Valid), `21` chars (Invalid)
  - **3-Point BVA (6 values):** `7, 8, 9` (`Pass@1234`) and `19, 20, 21` chars
- **Step 3 — Final Combined Smart Set (2-Point + Nominal):** `7` (`Pass@12`), `8` (`Pass@123`), `12` (`Pass@1234567`), `20`, `21` chars (+ empty `""` & `8 spaces` trap).

---

## GLOSSARY

| English Term | One Easy Bangla Line |
|---|---|
| **Exhaustive Testing** | সব possible input আলাদা আলাদা করে test করার চেষ্টা—যা বাস্তবে অসম্ভব। |
| **Black-Box Test Technique** | Code না দেখেই শুধু requirement পড়ে smart test data বের করার উপায়। |
| **Equivalence Partitioning (EP)** | একই আচরণের input-গুলোকে group (class) করে প্রতিটা group থেকে ১টা value নেওয়া। |
| **Valid / Invalid Partition** | যেসব value app accept করবে (Valid) আর যেসব value reject করে error দেবে (Invalid)। |
| **Boundary Value Analysis (BVA)** | Ordered partition-এর ঠিক border-এর (Min, Max ও পাশের) value-গুলো test করা। |
| **Off-by-One Error** | Code-এ `>=`-এর বদলে `>` বা `<=`-এর বদলে `<` লিখে ফেলার কারণে হওয়া ১ সংখ্যার bug। |
| **2-Point (2-Value) BVA** | প্রতিটা boundary-তে ২টা value: boundary নিজে আর ঠিক বাইরের neighbor (`Min-1, Min` ও `Max, Max+1`)। |
| **3-Point (3-Value) BVA** | প্রতিটা boundary-তে ৩টা value: বাইরের neighbor, boundary নিজে, আর ভেতরের neighbor (`Min-1, Min, Min+1` ও `Max-1, Max, Max+1`)। |
| **Ordered Partition** | যে group-এর value-গুলো ছোট থেকে বড় ক্রমে সাজানো যায় (number, length, amount, date)—শুধু এখানেই BVA চলে। |
| **Error Masking** | এক Test Case-এ দুইটা invalid value একসাথে দিলে 1st error-টা পরের bug-কে ঢেকে ফেলা। |

---

## MEMORY HOOKS (One Line per Idea to Recall on Camera)

1. **Black-Box Techniques:** "সব input test করা অসম্ভব—তাই আন্দাজে না মেরে requirement দেখে smart technique use করি।"
2. **Equivalence Partitioning:** "একই আচরণের হাজারটা value = ১টা group, আর প্রতিটা group থেকে মাত্র ১টা representative value!"
3. **Why BVA:** "Developer-এর `<` আর `<=` ভুলটা মাঝখানে না, ঠিক border-এ (edge-এ) লুকিয়ে থাকে—আর BVA চলে শুধু ordered range-এ।"
4. **2-Point vs 3-Point BVA:** "2-Point মানে প্রতি border-এ ২টা (`Min-1, Min` ও `Max, Max+1` = মোট ৪টা); high-risk হলে 3-Point-এ ভেতরের neighbor-ও (`Min+1, Max-1` = মোট ৬টা)।"
5. **Combining EP + BVA:** "আগে EP দিয়ে ৩টা ঘর আঁকো, তারপর BVA দিয়ে border lock করো, আর মাঝের ১টা valid value রাখো—মাত্র ৫–৭টা value-তেই full coverage!"
6. **Invalid Isolation & Precision:** "Valid একসাথে মেশানো যায়, কিন্তু Invalid সবসময় একা একা test করো—নাহলে একটা error আরেকটা bug ঢেকে দেবে!"
