# STUDY 2 — TEACHING PACK: Decision Table & State Transition Testing (M02 V05)

## 5. STORY OR ANALOGY OPTIONS

### Option 1: Sadia's Café Combo Offer & Food Order Tracker — **`CHOSEN`**
- **Story (5 lines):**
  **Sadia** একটা busy café-তে billing আর order desk সামলাচ্ছে। Counter-এ ৩টা rule একসাথে কাজ করে: customer কি Regular Member, bill কি `500 BDT`-এর বেশি, আর তার কাছে কি Promo Card আছে—এই তিনটা মিলেই ঠিক হয় কফি ফ্রি না `20%` off! আবার kitchen-এ অর্ডারটা যায় ধাপে ধাপে: `Ordered → Cooking → Ready → Served`। কফি চুলায় চলে যাওয়ার পর (`Cooking`) customer এসে "Cancel করেন!" বললে আর cancel করা যায় না—কিন্তু `Ordered` অবস্থায় বললে করা যায়!
- **Which idea it explains best:**
  Idea 1, 2, 4, এবং 5 — একটাই everyday café গল্পে **multi-condition rules** (Decision Table) এবং **state-dependent cancel rule** (State Transition + Invalid Transition) দুটোই একসাথে বসে যায়।
- **Where it breaks down:**
  Real software-এ `Cooking` অবস্থায় café owner দয়া করে cancel মেনে নিতে পারে, কিন্তু e-commerce backend-এ `Shipped` state-এ cancel hard-blocked থাকে।
- **Facts to verify:** None (everyday analogy, no real-world statistics).
- **Why CHOSEN:**
  একজন named character (**Sadia**, Junior QA) এবং একটা familiar café/order গল্প দিয়েই ভিডিওর শুরু থেকে শেষ পর্যন্ত দুটো technique-ই natural-ভাবে connect করা যায়, কোনো extra analogy বদলাতে হয় না।

### Option 2: Smart Parking Gate & Ticket Machine
- **Story (4 lines):**
  Shopping mall-এর parking gate-এ entry-র জন্য ৩টা condition: Valid Pass + Space Available + Height OK। আর গাড়ির ticket-টা যায় `Entered → Parked → Paid → Exited` state-এ; `Paid` না হয়ে `Exited` করা যায় না।
- **Which idea it explains best:** Idea 4 & 5 (Valid vs Invalid transitions).
- **Where it breaks down:** Discount বা coupon-এর মতো varied multi-outcome (`20%`, `15%`, `10%`, `0%`) বোঝানো এখানে একটু কঠিন।
- **Facts to verify:** None.

### Option 3: Bank Loan Eligibility & Application Status
- **Story (4 lines):**
  Loan পেতে গেলে Salary `>= 30k`, Credit Score Good, আর Existing Loan নেই—এই ৩টা condition লাগে। আর application চলে `Submitted → Under Review → Approved / Rejected` ধাপে।
- **Which idea it explains best:** Idea 2 (Decision Table `2^N`).
- **Where it breaks down:** Beginner students-এর কাছে bank credit score একটু formal ও দূরবর্তী মনে হতে পারে, café বা e-commerce-এর মতো relatable না।
- **Facts to verify:** None.

---

## 6. COMMON MISTAKES AND CONFUSIONS

| Confusion | Correct Understanding | One-Line Way to Say It on Video |
|---|---|---|
| **EP/BVA vs Decision Table:** "সব input-এ Decision Table বানাব?" | EP/BVA হলো single input range/list-এর জন্য (`Age 18–60`); Decision Table হলো অনেকগুলো condition একসাথে মিলে decision নিলে। | "একটা field-এর range হলে EP/BVA, আর অনেকগুলো condition মিলে decision হলে Decision Table।" |
| **Counting Rules (`2 × N` vs `2^N`):** "৩টা Yes/No condition মানে `2 × 3 = 6` rule!" | প্রতিটা condition ২টা option দেয়, তাই মোট combination `2^N` (`2 × 2 × 2 = 8`), `2 × N` না! | "খেয়াল করবেন—৩টা condition মানে `2 × 3 = 6` না, `2^3 = 8`টা combination!" |
| **Testing Only Valid Transitions:** "Diagram-এর সব arrow pass করলে testing শেষ!" | Diagram-এ শুধু Valid transition থাকে; আসল bug লুকায় **Invalid Transition**-এ (যেমন `Shipped` order cancel করা)। | "শুধু তীর ধরে happy path চালালে হবে না—যেসব তীর আঁকা নেই, সেই Invalid Transition-ও আটকাতে পারছে কি না check করতে হবে।" |
| **Confusing `-` (Don't-Care) with `No`:** "Decision Table-এ `-` মানে False/No।" | `N` মানে condition False; `-` (Don't-Care) মানে condition `Y` হোক বা `N`, action একই থাকে। | "`N` মানে condition মিথ্যা, আর `-` মানে এখানে এই condition-টা কোনো factor-ই না।" |
| **Thinking State Transition is only for UI:** "Button disabled থাকলে আর কী test করব?" | UI-তে button hide বা disable থাকলেও backend/API বা browser back button দিয়ে invalid transition trigger হতে পারে। | "UI-তে button গায়েব থাকলেই safe না—state rule backend আর refresh-এও টিকে থাকতে হয়।" |

---

## 7. LIKELY STUDENT QUESTIONS (For Instructor Prep — Not in Video)

1. **Q: যদি ৫টা বা ৬টা condition থাকে (`2^6 = 64` rules), তখন কি সবগুলো column খাতায় লিখব?**
   **A:** না, ৫-৬টা condition হলে আগে logic-গুলো ছোট sub-table-এ ভাগ করে নেন বা `Don't-Care (-)` দিয়ে collapse করে ফেলেন। Real project-এ বেশিরভাগ সময় ৩–৪টা key condition-ই থাকে।
2. **Q: Decision Table-এ Condition যদি Yes/No না হয়ে ৩টা option হয় (যেমন User Type: `Guest`, `Regular`, `VIP`)?**
   **A:** তখন ওটাকে **Extended-Entry Decision Table** বলে। তখন মোট combination হবে গুণ করে (যেমন ৩টা User Type × ২টা Coupon `Y/N` = `3 × 2 = 6` rules)।
3. **Q: State Diagram আর Flowchart-এর মধ্যে difference কী?**
   **A:** Flowchart দেখায় process-এর step/action কীভাবে এগোয়; আর State Diagram দেখায় object-টা কোন কোন **অবস্থায় (State)** থাকতে পারে এবং কোন **event**-এ অবস্থা বদলায়।
4. **Q: Login-এর `5 failed attempts → Locked` কীভাবে State Transition-এ দেখাব?**
   **A:** `Active` state-এ 1–4 বার ভুল password দিলে self-loop হয়ে `Active`-এই থাকে (count বাড়ে), আর `5th wrong password` event-এ transition হয় `Locked` state-এ।
5. **Q: একটা feature-এ কি Decision Table আর State Transition দুটোই একসাথে লাগতে পারে?**
   **A:** হ্যাঁ! যেমন আমাদের Demo App Checkout-এ: Discount % ঠিক করতে Decision Table, আর Order place হওয়ার পর status track করতে State Transition।

---

## 8. INTERVIEW QUESTIONS

1. **What is Decision Table Testing, and when do you use it? (`Junior QA`)**
   - **Model Answer:** Decision Table Testing হলো একটা black-box technique যেখানে একটার বেশি condition-এর সব combination আর তাদের corresponding action একটি table-এ সাজানো হয়। যখন কোনো feature-এর output ২ বা তার বেশি condition-এর ওপর depend করে (যেমন Discount বা Loan eligibility), তখন আমি এটি use করি যাতে কোনো combination miss না হয়।
   - **What interviewer is checking:** আপনি single-field EP/BVA থেকে multi-condition business logic আলাদা করতে পারেন কি না।

2. **How many test cases are needed for 3 Yes/No conditions, and how can you reduce them? (`Junior QA`)**
   - **Model Answer:** ৩টা Yes/No condition-এ মোট `2^3 = 8`টি raw combination থাকে। তবে যেসব rule-এ কোনো একটি condition `Yes` বা `No` যাই হোক result বদলায় না, সেখানে `-` (Don't-Care) বসিয়ে column-গুলো merge বা collapse করে test case সংখ্যা কমানো যায়, coverage না কমিয়েই।
   - **What interviewer is checking:** `2^N` formula আর Don't-Care (`-`) collapsing concept clear আছে কি না।

3. **What is State Transition Testing? Give a real example. (`Junior QA`)**
   - **Model Answer:** যখন কোনো system-এর behavior শুধু বর্তমান input না, বরং তার আগের অবস্থা (state)-এর ওপর depend করে, তখন State Transition Testing use হয়। যেমন E-Commerce Order: `Pending` অবস্থায় `Cancel` করলে cancel হয়, কিন্তু `Shipped` অবস্থায় `Cancel` করলে block হওয়া উচিত।
   - **What interviewer is checking:** আপনি State, Input, Transition আর Valid vs Invalid transition বাস্তব example দিয়ে বোঝাতে পারেন কি না।

4. **Why do we create a State Table in addition to a State Transition Diagram? (`Mid/Senior QA`)**
   - **Model Answer:** State Diagram-এ শুধু valid transition-গুলোই আঁকা থাকে, তাই invalid transition চোখে পড়ে না। State Table-এ সব State × সব Input-এর matrix থাকে, ফলে ফাঁকা বা invalid cell-গুলো স্পষ্ট দেখা যায় এবং আমরা সেই negative test cases-গুলোও লিখতে পারি।
   - **What interviewer is checking:** Negative testing mindset—আপনি শুধু happy path দেখেন নাকি invalid state transitions-ও ধরেন।

5. **What is the difference between 0-switch and 1-switch coverage in State Transition Testing? (`Mid/Senior QA`)**
   - **Model Answer:** 0-switch coverage মানে প্রতিটি single valid transition অন্তত একবার করে test করা। আর 1-switch coverage মানে পরপর দুটি valid transition-এর pair (sequence) test করা, যাতে state-to-state flow-এ কোনো side-effect bug না থাকে।
   - **What interviewer is checking:** ISTQB-level coverage depth বোঝেন কি না।

---

## 9. BOUNDARY

- **Previous Video (M02 V04):** EP ও BVA দিয়ে single input field (`Age`, `Amount`, `Password Length`) test করা হয়ে গেছে — এখানে শুধু ১ লাইনে recall করে দেখাব কেন সেগুলো এখানে যথেষ্ট না।
- **Next Video (M02 V06):** AI দিয়ে test case বানানো ও human verification — এখানে কোনো AI prompt বা M02 V06-এর teaser থাকবে না।

---

## 10. SCRIPT-READY NOTES
*(Written in `STUDY_3_SCRIPT_READY_NOTES.md` as the single source of truth for Stage 2.)*

---

## 11. SELF-CHECK (Instructor Prep)
1. কখন EP/BVA ছেড়ে Decision Table ব্যবহার করবেন, আর কখন State Transition?
2. `2^N` formula দিয়ে ৩টা Yes/No condition-এর table-এ `Y/N` pattern কীভাবে সহজে ভরবেন?
3. Decision Table collapse করার সময় কোন দুটো column merge করা যায়, আর কখন merge করা যাবে না?
4. State Transition-এর ৪টা অংশ (State, Input, Transition, Output) Order Status example দিয়ে বলুন।
5. State Diagram থাকা সত্ত্বেও State Table কেন জরুরি?

### SELF-CHECK ANSWERS
1. Multi-condition business rules → Decision Table; status/history-dependent behavior → State Transition।
2. এক নম্বর row: ৪টা `Y`, ৪টা `N`; দুই নম্বর row: `Y,Y,N,N,Y,Y,N,N`; তিন নম্বর row: `Y,N,Y,N,Y,N,Y,N`।
3. যখন Actions একদম এক এবং বাকি সব condition এক, শুধু ১টা condition-এ `Y` ও `N` আলাদা → সেখানে `-` বসিয়ে merge। Actions একটুও আলাদা হলে merge করা যাবে না।
4. State = `Pending`, Input = `Payment Success`, Transition = `Pending → Confirmed`, Output = `"Order Confirmed"`।
5. কারণ State Table-এর ফাঁকা ঘরগুলো Invalid Transitions (`Shipped + Cancel`) দেখিয়ে দেয়, যা Diagram-এ আঁকা থাকে না।

---

## 12. VERIFY LIST

| Item | What to Search | Result |
|---|---|---|
| ISTQB CTFL v4.0 definition of Decision Table Testing (DTT) | `ISTQB CTFL v4.0 Decision Table Testing definition` | **Verified** via `istqb.org` search: "A black-box test technique in which the test conditions are the combinations of conditions and the resulting actions shown in a decision table." |
| ISTQB CTFL v4.0 definition of State Transition Testing | `ISTQB CTFL v4.0 State Transition Testing definition` | **Verified** via `istqb.org` search: "A black-box test technique in which test conditions are state transitions or sequences of them." |
| 0-switch vs 1-switch terminology | ISTQB CTFL v4.0 / standard syllabus | Kept out of `STUDY_3` (marked Mid/Senior prep only in `STUDY_2`), focusing Junior QA script on Valid + Invalid Transitions. |
