# STUDY 3 — SCRIPT-READY NOTES: M02 V04 — Equivalence Partitioning & Boundary Value Analysis

> **ONLY source of truth for Stage 2 (`LOCKED_SCRIPT.md`).**
> Every definition, rule, example value, and walkthrough step below is traced directly to `STUDY_1_DEEP_DIVE.md` and `STUDY_2_TEACHING_PACK.md`. Zero unverified facts. Zero next-video teasers.

---

## 1. Chosen Story & Running Example
- **Character:** **Nabila** (Junior QA engineer).
- **Hook Analogy (Theme Park Ride Height Gate):** Nabila একটা theme park-এ roller coaster-এর gate-এ দাঁড়াল: নিয়ম হলো height `120 cm` থেকে `190 cm` হলেই ride-এ ওঠা যাবে। Nabila কি `121, 122, 123... 189` প্রতিটা centimeter আলাদা করে check করবে? না! পুরো লাইনটা ৩টা group-এ ভাগ হয়ে যায়: `120`-এর নিচে (Invalid), `120–190` (Valid), আর `190`-এর ওপরে (Invalid)। আর আসল ঝামেলা হয় ঠিক গেটের দাগে—`119 cm` বনাম `120 cm`, আর `190 cm` বনাম `191 cm`! আজ Nabila একজন Junior QA; তার হাতে আছে আমাদের app-এর **Age**, **Amount**, আর **Password Length** fields।
- **Running Example Values (exact consistent spelling everywhere):**
  - **Password Length (Registration / Login):** Rule `8` to `20` characters inclusive.
    - EP (3 classes): `< 8` (`1234` = 4 chars) · `8–20` (`Pass@1234567` = 12 chars) · `> 20` (`25` chars)
    - 2-Point BVA (4 values): `7` (`Pass@12`, Invalid) · `8` (`Pass@123`, Valid) · `20` (Valid) · `21` (Invalid)
    - 3-Point BVA (6 values): `7, 8, 9` (`Pass@1234`) · `19, 20, 21` chars
    - Combined Smart Set (5 values): `7` (`Pass@12`), `8` (`Pass@123`), `12` (`Pass@1234567`), `20`, `21` chars (+ empty `""` & `8 spaces` edge note)
  - **Age (Registration / Profile):** Rule `18` to `60` years inclusive.
    - EP (3 classes): `< 18` (`10`) · `18–60` (`30`) · `> 60` (`75`)
    - 2-Point BVA (4 values): `17` (Invalid) · `18` (Valid) · `60` (Valid) · `61` (Invalid)
    - 3-Point BVA (6 values): `17, 18, 19` · `59, 60, 61`
    - Combined Smart Set (5 values): `17, 18, 30, 60, 61` (+ empty `""` & `"abc"` invalid note)
  - **Order / Promo Amount (E-Commerce Checkout):** Rule `100` to `5000` BDT inclusive *(high-risk financial field!)*.
    - EP (3 classes): `< 100` (`50`) · `100–5000` (`1500`) · `> 5000` (`7000`)
    - 2-Point BVA (4 values): `99` · `100` · `5000` · `5001`
    - 3-Point BVA (6 values): `99, 100, 101` · `4999, 5000, 5001` *(decimal note: paisa `0.01` allowed হলে `99.99` আর `5000.01`!)*
    - Combined Smart Set (High-Risk 3-Point + Nominal = 7 values): `99, 100, 101, 1500, 4999, 5000, 5001` (+ `0` / `-100` invalid note)

---

## 2. Core Definitions & Rules (Verified — ISTQB CTFL 4.0)
- **Why Black-Box Test Design Techniques?**
  - সব possible input test করা (**Exhaustive Testing**) বাস্তবে অসম্ভব (যেমন `100–5000` BDT-তেই ৪,৯০১টা valid সংখ্যা + অসীম invalid সংখ্যা)।
  - **Black-Box Test Techniques** (specification-based): Developer-এর code না দেখেই শুধু requirement / specification পড়ে smart test data বের করার systematic উপায়—কম Test Case-এ বেশি bug ধরার জন্য।
  - ISTQB-এর ৪টা core black-box technique:
    1. **Equivalence Partitioning (EP)** — আজকের ফোকাস
    2. **Boundary Value Analysis (BVA)** — আজকের ফোকাস
    3. **Decision Table Testing** — multi-condition logic (অন্য লেসনে)
    4. **State Transition Testing** — state changes (অন্য লেসনে)
- **Equivalence Partitioning (EP):**
  - একই behavior দেখাবে এমন input-গুলোকে group (**partition** বা **class**)-এ ভাগ করা, আর প্রতিটা group থেকে মাত্র **১টা representative value** test করা।
  - Closed range-এ সবসময় থাকে **৩টা basic class**: **Invalid Low (`< Min`)**, **Valid (`Min–Max`)**, আর **Invalid High (`> Max`)**।
  - *Common mistake:* শুধু `< Min` check করে `> Max` (upper invalid class) ভুলে যাওয়া।
  - EP শুধু number না, unordered option-এও (যেমন Payment Method: `bKash`, `Nagad`, `Card` vs unsupported) চলে।
- **Boundary Value Analysis (BVA):**
  - EP-এর extension—partition-এর মাঝখানে না, ঠিক **border-এ (edge-এ)** এবং তার গা-ঘেঁষা neighbor-এ test করা।
  - **কেন bug border-এ লুকায়?** Developer-এর **off-by-one error**: `>= 8 && <= 20`-এর বদলে ভুলে `> 8 && < 20` লিখে ফেলা! তখন মাঝখানের value (`12` chars) Pass করে, কিন্তু `Pass@123` (`8` chars) ভেঙে যায়!
  - **Strict Rule (Junior Interview Favorite!):** BVA চলে **শুধুমাত্র ordered partitions**-এ (number, amount, length, date)। Unordered list-এ (যেমন Country বা Payment Method dropdown) BVA চলে না—ওখানে শুধু EP!
- **2-Point vs 3-Point BVA (ISTQB CTFL 4.0):**
  - **2-Point (2-Value) BVA:** প্রতিটা boundary-তে ২টা value = boundary নিজে + ঠিক বাইরের neighbor (`Min-1, Min` এবং `Max, Max+1` → মোট **৪টা** value)। সাধারণ field-এ দ্রুত off-by-one (`<` vs `<=`) bug ধরে।
  - **3-Point (3-Value) BVA:** প্রতিটা boundary-তে ৩টা value = বাইরের neighbor + boundary নিজে + ভেতরের neighbor (`Min-1, Min, Min+1` এবং `Max-1, Max, Max+1` → মোট **৬টা** value)। High-risk field-এ (যেমন Checkout Amount) আরও deep check করে (যেমন ভুলে `==` লিখলেও ধরে)।
  - *Common mistake:* 2-Point মানে মোট ২টা (`Min, Max`) না—প্রতিটা border-এ ২টা করে মোট ৪টা value!
- **Combining EP + BVA (3-Step Smart Workflow):**
  1. আগে **EP** দিয়ে পুরো field-এর Valid ও Invalid partition map আঁকো।
  2. তারপর ordered border-গুলোতে **BVA** বসাও (2-Point বা high-risk হলে 3-Point)—দেখবে BVA-এর value-গুলো নিজেই সব ৩টা EP partition cover করে ফেলে!
  3. সাথে মাঝের **১টা স্বাভাবিক Valid value** যোগ করে duplicate বাদ দাও → মাত্র **৫ থেকে ৭টা** smart value-তেই পূর্ণ coverage!
- **3 Practical Rules for Real Forms:**
  1. **Invalid Isolation (One Invalid at a Time):** Valid value একসাথে মেশানো যায়, কিন্তু **Invalid value সবসময় আলাদা আলাদা Test Case-এ** test করো—নাহলে **Error Masking** হয় (Age `17` error দেখিয়ে Password `Pass@12`-এর bug ঢেকে দেবে)।
  2. **Step Size / Precision:** Whole number হলে neighbor `±1` (`99 / 100`), কিন্তু 2-decimal paisa হলে neighbor `±0.01` (`99.99 / 100.00` আর `5000.01`)!
  3. **Extra Invalid Classes:** Numeric range-এর বাইরেও **Empty (`""`)**, **Non-numeric (`"abc"`)**, **Zero/Negative (`0`, `-100`)**, আর Password-এ **only spaces (`8 spaces`)** আলাদা invalid class হিসেবে check করো।

---

## 3. Walkthrough Demo (Slide-First Steps — Age, Amount, Password Length)
- **Field 1 — Age (`18–60` years, Registration / Profile):**
  - EP: `< 18` (`10`) · `18–60` (`30`) · `> 60` (`75`)
  - 2-Point BVA: `17, 18, 60, 61` (3-Point: `+19, +59`)
  - Combined Smart Set (5 values): `17, 18, 30, 60, 61` (+ `""`, `"abc"`)
- **Field 2 — Checkout Amount (`100–5000` BDT, High-Risk):**
  - EP: `< 100` (`50`) · `100–5000` (`1500`) · `> 5000` (`7000`)
  - 3-Point BVA (high-risk financial field): `99, 100, 101` ও `4999, 5000, 5001` *(decimal হলে `99.99 / 5000.01`)*
  - Combined Smart Set (7 values): `99, 100, 101, 1500, 4999, 5000, 5001` (+ `0`, `-100`)
- **Field 3 — Password Length (`8–20` chars, Registration / Login):**
  - EP: `< 8` (`1234` = 4) · `8–20` (`Pass@1234567` = 12) · `> 20` (`25` chars)
  - 2-Point BVA: `7` (`Pass@12`), `8` (`Pass@123`), `20`, `21` chars (3-Point: `+9` `Pass@1234`, `+19`)
  - Combined Smart Set (5 values): `7, 8, 12, 20, 21` chars (+ `""`, `8 spaces`)

---

## 4. Chosen Common Mistakes & Junior Interview Qs (By Mouth Only — Not Slide-ified)
- **Mistake 1:** 2-Point BVA মানে শুধু `Min, Max` (২টা) না—প্রতি border-এ ২টা করে মোট ৪টা!
- **Mistake 2:** শুধু `< Min` check করে `> Max` ভুলে যাওয়া।
- **Mistake 3:** এক Test Case-এ দুইটা Invalid মিশিয়ে **Error Masking** তৈরি করা।
- **Junior Interview Callout 1 (on BVA slide):** BVA চলে **শুধুমাত্র ordered partitions**-এ—Country বা Payment dropdown-এ BVA না, শুধু EP!
- **Junior Interview Callout 2 (on 2-Point vs 3-Point slide):** Interview-তে প্রায়ই `Age 18–60` দিয়ে EP, 2-Point (`17, 18, 60, 61`), আর 3-Point (`17, 18, 19, 59, 60, 61`) বের করতে বলে!
