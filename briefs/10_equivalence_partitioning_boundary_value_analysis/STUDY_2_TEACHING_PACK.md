# STUDY 2 — TEACHING PACK: M02 V04 — Equivalence Partitioning & Boundary Value Analysis

---

## 1. STORY OR ANALOGY OPTIONS

### Option A — **CHOSEN**: Nabila's Amusement Park Ride Height Gate (৩টা Zone আর গেটের Exact দাগ)
- **Named Character:** **Nabila** (Junior QA engineer)
- **The Story (5 lines):** ধরো **Nabila** একটা theme park-এ roller coaster-এর gate-এ দাঁড়াল। বোর্ডে লেখা: height `120 cm` থেকে `190 cm` হলেই কেবল ride-এ ওঠা যাবে। Nabila কি `121, 122, 123... 189`—প্রতিটা centimeter আলাদা করে check করবে? একদমই না! পুরো লাইনটা তিনটা group-এ (partition) ভাগ হয়ে যায়: `120`-এর নিচে (ঢুকতে পারবে না), `120–190` (ঢুকতে পারবে), আর `190`-এর ওপরে (ঢুকতে পারবে না)। আর আসল তর্ক বা ঝামেলা কোথায় হয়? ঠিক গেটের দাগটার কাছে—`119 cm` বনাম `120 cm`, আর `190 cm` বনাম `191 cm`! আজ Nabila একজন Junior QA; তার হাতে আছে আমাদের demo app-এর **Age**, **Amount**, আর **Password Length** fields—যেখানে হাজারটা input থেকে smartভাবে কম Test Data দিয়েই সবচেয়ে বেশি bug ধরতে হবে।
- **Which idea it explains best:** Both **Equivalence Partitioning** (3 clear height zones: Too Short / Allowed / Too Tall) AND **Boundary Value Analysis** (the exact gate bar lines at `120 cm` and `190 cm` where `119 vs 120` disputes happen).
- **Where it breaks down:** Park-এর height gate-এ শুধু number/length থাকে; software-এ এর বাইরেও unordered partition (যেমন Payment Method dropdown), decimal precision (`99.99`), বা text/empty input থাকে—যেটা আমরা আলাদা করে দেখাব।
- **Facts to verify:** None (everyday park gate analogy, zero external stats).
- **Why CHOSEN:** Visually unbeatable! One single height-gate image explains both EP zones and BVA edges instantly to 15–16+ beginners, uses zero unverified claims, and carries **Nabila** smoothly across Password Length, Age, and Checkout Amount.

### Option B — Exam Pass / Fail Grading Scale
- **The Story (4 lines):** ধরো পরীক্ষায় `0–32` Fail, `33–79` Pass, `80–100` A+। একটা খাতা `45` পেলেও Pass, `60` পেলেও Pass—দুটো একই group! কিন্তু সবচেয়ে বেশি tension থাকে ঠিক `32` বনাম `33` আর `79` বনাম `80`-এর border-এ।
- **Which idea it explains best:** Multi-partition EP + multiple adjacent boundaries (`32/33`, `79/80`).
- **Where it breaks down:** এখানে একটার বেশি valid partition আছে, তাই একদম beginner-দের শুরুতেই `Valid vs Invalid` simple range (`18–60`) বোঝাতে একটু জটিল লাগতে পারে।
- **Facts to verify:** None.

### Option C — Bridge Weight Limit Sign
- **The Story (4 lines):** একটা ব্রিজের সামনে সাইনবোর্ড: max load `10 ton`। `2 ton` আর `5 ton`-এর গাড়ি নিরাপদ (Valid group), কিন্তু ইঞ্জিনিয়াররা সবচেয়ে বেশি check করে ঠিক `10 ton` আর `11 ton`-এর limit-টা।
- **Which idea it explains best:** Upper boundary limit testing.
- **Where it breaks down:** শুধু upper limit আছে, lower limit (`Min`) স্পষ্ট না—তাই Age `18–60` বা Password `8–20`-এর মতো দুই-পাশের range (`Min` ও `Max`) বোঝাতে Option A অনেক শক্তিশালী।
- **Facts to verify:** None.

---

## 2. COMMON MISTAKES AND CONFUSIONS

| Confusion (Beginners Mix Up) | Correct Understanding | One Line to Say on Video |
|---|---|---|
| **"2-Point BVA মানে শুধু `Min` আর `Max` (২টা value)"** | 2-Point মানে **প্রতিটা boundary-তে** ২টা value (`Min-1, Min` এবং `Max, Max+1`)—তাই পুরো range-এ হয় মোট **৪টা** value! | "মনে রাখো—2-Point BVA মানে মোট ২টা না, প্রতিটা border-এ ২টা করে মোট ৪টা value!" |
| **"শুধু একটা Invalid partition test করলেই চলে (`< Min`)"** | Closed range-এ সবসময় **২টা Invalid partition** থাকে: নিচে (`< Min`) আর ওপরে (`> Max`)। দুটোই check করতে হবে। | "শুধু কমটা না—বেশিটা (`> Max`) check না করলে upper-limit bug production-এ চলে যাবে!" |
| **"যে কোনো field-এই BVA লাগানো যায় (যেমন Country dropdown)"** | BVA চলে **শুধুমাত্র ordered partitions**-এ (number, length, amount, date); unordered list-এ শুধু EP চলে। | "Dropdown বা unordered list-এ BVA চলে না—BVA চলে শুধু ছোট থেকে বড় সাজানো ordered range-এ!" |
| **"এক Test Case-এ দুইটা Invalid field একসাথে test করলে সময় বাঁচে"** | একসাথে দিলে **Error Masking** হয়—একটা field-এর error অন্য field-এর bug ঢেকে দেয়। Invalid সবসময় আলাদা টেস্টে! | "Valid একসাথে দাও, কিন্তু Invalid সবসময় একা একা test করো—নাহলে একটা error আরেকটা bug ঢেকে দেবে!" |
| **"EP করলে আর BVA লাগে না (বা BVA করলে EP লাগে না)"** | EP পুরো domain-কে map করে (মাঝের আচরণ + non-ordered class), আর BVA ঠিক border-এর off-by-one bug (`<` vs `<=`) ধরে। দুটো একসাথে সেরা! | "EP দেয় পুরো field-এর map, আর BVA ধরে ঠিক border-এর `<` বনাম `<=` bug—দুটো একসাথে চালালেই smart coverage!" |
| **"Decimal field-এও neighbor মানে `-1` আর `+1`"** | Neighbor নির্ভর করে **step size**-এর ওপর: whole number হলে `±1` (`99 / 100`), কিন্তু 2-decimal paisa হলে `±0.01` (`99.99 / 100.00`)! | "Decimal amount হলে `100.00`-এর ঠিক আগের neighbor `99` না—`99.99`!" |

---

## 3. LIKELY STUDENT QUESTIONS (For Instructor Prep — Not On-Video Interaction)

1. **Q: সব field-এ কি 3-Point BVA চালাব, নাকি 2-Point-ই যথেষ্ট?**
   - **A:** বেশিরভাগ সাধারণ form field-এ (যেমন Age বা সাধারণ text length) **2-Point BVA** (+ ১টা middle valid value) একদম যথেষ্ট—কম সময়ে off-by-one (`<` vs `<=`) bug ধরে ফেলে। কিন্তু Payment Amount, Discount, বা Security-critical field হলে extra safety-র জন্য **3-Point BVA** চালাও।
2. **Q: 2-Point BVA-এর `17, 18, 60, 61` তো অলরেডি EP-এর ৩টা partition cover করে—তাহলে কি `30` (middle valid) বাদ দেব?**
   - **A:** তত্ত্বগতভাবে `17, 18, 60, 61` ৩টা partition cover করে ফেলে। তবে বাস্তব project-এ QA-রা সাথে মাঝের ১টা স্বাভাবিক valid value (`30`) রাখে—যাতে typical happy-path user flow-ও check হয় এবং মাত্র ৫টা value-তে পূর্ণ আত্মবিশ্বাস পাওয়া যায়।
3. **Q: Requirement-এ শুধু `"at least 8 characters"` লেখা, কোনো upper limit নেই—তখন কী করব?**
   - **A:** আগে BA বা developer-কে জিজ্ঞেস করো database বা UI-তে কোনো max limit আছে কি না (যেমন `64` বা `128` chars)। যদি সত্যিই max না থাকে, তবুও একটা বড় value (যেমন `256` chars) দিয়ে check করো app crash বা UI break করে কি না।
4. **Q: Password-এ `8` characters মানে কি `"        "` (৮টা space)-ও valid?**
   - **A:** একদম না! এটা একটা classic real-world edge case—length ঠিক `8` হলেও শুধু space-কে app reject করা উচিত। তাই Password field-এ EP/BVA-এর সাথে empty আর space-only invalid class আলাদা করে check করা ভালো।
5. **Q: Decision Table আর State Transition কি আজকের topic-এর সাথে সম্পর্কিত?**
   - **A:** হ্যাঁ, ওগুলোও Black-Box test design techniques—তবে যখন একটার বেশি condition মিলে আলাদা outcome হয় (যেমন coupon + membership + amount), তখন শুধু EP/BVA যথেষ্ট না; সেগুলো আমরা পরের ভিডিও M02 V05-এ শিখব।

---

## 4. INTERVIEW QUESTIONS (Covered by Mouth — Never Slide-ified per AGENTS Rule 16)

1. **Q1 [Junior QA]: What is the difference between Equivalence Partitioning (EP) and Boundary Value Analysis (BVA)?**
   - **Model Answer:** EP divides inputs into valid and invalid groups where the system behaves the same way, and we pick one representative value from each group to avoid duplicate tests. BVA extends EP by focusing specifically on the exact edges (`Min`, `Max`, and their immediate neighbors) of ordered partitions, because off-by-one bugs (`<` vs `<=`) happen most often at boundaries.
   - **What the interviewer is really checking:** Can the candidate explain *why* we need both instead of treating them as unrelated buzzwords?

2. **Q2 [Junior QA]: An Age field accepts 18 to 60. Give me the EP and 2-Point / 3-Point BVA test values.**
   - **Model Answer:** For EP, there are 3 partitions: Invalid Low `< 18` (e.g. `10`), Valid `18–60` (e.g. `30`), and Invalid High `> 60` (e.g. `75`). For 2-Point BVA, we test `17, 18, 60, 61` (4 values). For 3-Point BVA, we test `17, 18, 19` and `59, 60, 61` (6 values). Combining them cleanly gives `17, 18, 30, 60, 61` (plus empty and non-numeric `"abc"`).
   - **What the interviewer is really checking:** Instant, error-free calculation without forgetting the upper invalid class (`61`) or confusing 2-Point with only `18, 60`.

3. **Q3 [Junior QA]: Why do we use 3-Point BVA when 2-Point BVA already tests the boundary?**
   - **Model Answer:** 2-Point BVA (`Min-1, Min` and `Max, Max+1`) catches standard off-by-one operator typos like `>` instead of `>=`. 3-Point BVA adds the immediate inside neighbor (`Min+1` and `Max-1`), which is more thorough for high-risk fields like payments and catches rarer bugs such as accidentally coding `==` instead of `>=` or shifting a range by one.
   - **What the interviewer is really checking:** Understanding of ISTQB CTFL 4.0 2-value vs 3-value BVA beyond rote formula memorization.

4. **Q4 [Junior QA]: Can you apply Boundary Value Analysis to a Country dropdown or Payment Method list?**
   - **Model Answer:** No. BVA only applies to **ordered** partitions where values have a sequential order (numbers, amounts, character lengths, dates). For unordered lists like `bKash`, `Nagad`, `Card`, we use Equivalence Partitioning (testing valid options and an unsupported/empty invalid option), not BVA.
   - **What the interviewer is really checking:** Whether the candidate knows the strict precondition of BVA (ordered domain).

5. **Q5 [Mid/Senior QA]: Why should invalid equivalence partitions be tested separately instead of combining them in one Test Case?**
   - **Model Answer:** Combining multiple invalid inputs (e.g. invalid Age `17` and invalid 7-char Password in one form submit) causes **error masking**—the system may fail on the first validation check and stop, hiding a broken validation rule on the second field. Valid values can be combined, while each invalid partition should be isolated in its own test case.
   - **What the interviewer is really checking:** Practical multi-field form testing discipline and awareness of error masking.

---

## 5. BOUNDARY (Scope Fence)

- **Previous Video (`M02 V03` — Writing Test Cases: Standard Template, Priority & Traceability):** We already know the 6-attribute Test Case template, Positive vs Negative, Priority (`P0`–`P3`), and RTM; today we focus purely on designing smart `Test Data` for input ranges.
- **Next Video (`M02 V05` — Decision Table & State Transition Testing):** Multi-condition business rules (Decision Tables) and status lifecycles (State Transition) are only named in the 1-line overview of black-box techniques—left completely for M02 V05 *(zero teaser in script or slides per AGENTS rule 12)*.

---

## 6. SELF-CHECK (5 Questions Before Writing Script)

1. Why is Exhaustive Testing impossible even on a simple `100–5000 BDT` Checkout Amount field?
2. For Password Length `8–20` chars, what are the 3 EP classes, the 4 values of 2-Point BVA, and the 6 values of 3-Point BVA?
3. What exact developer bug does BVA catch that middle-value EP (`30` for Age `18–60`) completely misses?
4. Why can't we apply BVA to a Payment Method dropdown (`bKash`, `Nagad`, `Card`)?
5. Why must we isolate invalid values one per Test Case instead of putting invalid Age `17` + invalid Password `Pass@12` together?

---

## 7. VERIFY LIST

| Fact / Claim | What to Search | Verification Result & Source |
|---|---|---|
| ISTQB definition of Black-Box Test Techniques, EP, and BVA | `ISTQB glossary equivalence partitioning boundary value analysis black-box test technique` | **Verified** — specification-based techniques without code inspection; EP exercises each partition by one representative value; BVA tests boundary values of ordered partitions (`https://www.istqb.org`, `https://www.astqb.org`). |
| ISTQB CTFL 4.0 distinction between 2-Value (2-Point) and 3-Value (3-Point) BVA | `ISTQB CTFL 4.0 equivalence partitioning boundary value analysis 2-value 3-value definition` | **Verified** — 2-value = boundary + immediate outside neighbor (`Min-1, Min`, `Max, Max+1`); 3-value = outside neighbor + boundary + inside neighbor (`Min-1, Min, Min+1`, `Max-1, Max, Max+1`); BVA applies only to ordered partitions (`https://www.istqb.org`). |
| ISTQB invalid equivalence partition isolation rule (prevent error masking) | `ISTQB glossary equivalence partitioning invalid partitions separate test cases` | **Verified** — valid partitions may be combined, invalid partitions should be tested separately so one error does not mask another (`https://www.istqb.org`). |

*(Zero unverified items remain open.)*

---

## SELF-CHECK ANSWERS

1. Because even whole numbers from `100` to `5000` give 4,901 valid inputs, plus infinite invalid numbers (`< 100`, `> 5000`), decimals, empty values, and text—testing every single value wastes days without adding extra bug-finding value.
2. EP: `< 8` (e.g. `1234` = 4 chars), `8–20` (e.g. `Pass@1234567` = 12 chars), `> 20` (e.g. 25 chars). 2-Point BVA: `7` (`Pass@12`), `8` (`Pass@123`), `20`, `21` chars. 3-Point BVA: `7, 8, 9` (`Pass@1234`) and `19, 20, 21` chars.
3. Off-by-one operator typos—such as writing `age > 18 && age < 60` instead of `>= 18 && <= 60`. `30` still passes, while `18` and `60` fail!
4. Because BVA requires an **ordered** partition with sequential values; unordered options have no "previous" or "next" neighbor value.
5. Because of **Error Masking**: the app may trigger the Age error and stop before checking Password, hiding a broken Password validation bug.
