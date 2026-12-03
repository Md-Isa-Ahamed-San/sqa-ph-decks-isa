# STUDY 3 — SCRIPT-READY NOTES (Single Source of Truth for Stage 2)

> **Rule:** Stage 2 (`SCRIPT_PLAN.md` & `LOCKED_SCRIPT.md`) may ONLY use facts, numbers, definitions, examples, and stories present in this file. All facts verified against `STUDY_1` and `STUDY_2`. Zero unverified items.

---

## 1. Metadata & Running Story / Example
- **Video:** M02 V05 — Decision Table & State Transition Testing (Module 02, Week 1)
- **Chosen Story & Character:** **Sadia** (Junior QA) at a café counter:
  - *Part 1 (Multi-condition):* Regular Member + Bill `>= 500 BDT` + Promo Card — এই ৩টা condition একসাথে মিলে ঠিক করে customer কত discount পাবে (`20%` না `0%`)।
  - *Part 2 (State history):* Kitchen-এ কফি order `Ordered → Cooking → Ready → Served` ধাপে যায়। `Ordered` অবস্থায় customer "Cancel" বললে cancel করা যায়; কিন্তু কফি চুলায় চলে যাওয়ার পর (`Cooking`) একই "Cancel" বললে আর cancel করা যায় না!
- **Running Example (Course Demo Web App — E-Commerce Checkout for `rahim@test.com`):**
  - **Discount Logic (Decision Table):**
    - Conditions (`3` Yes/No → `2^3 = 8` raw combinations):
      - `C1`: Is Member? (`Y / N`)
      - `C2`: Cart `>= 1000` BDT? (`Y / N`)
      - `C3`: Valid Coupon? (`Y / N`)
    - Collapsed Rules (`6` clean Test Cases):
      - **R1 (`Y, Y, Y`)** → `20%` Discount (`TC-DT-01`)
      - **R2 (`Y, Y, N`)** → `15%` Discount (`TC-DT-02`)
      - **R3 (`-, N, Y`)** → `10%` Discount (`TC-DT-03` — Member `Y/N` Don't-Care `-`)
      - **R4 (`N, Y, Y`)** → `10%` Discount (`TC-DT-04`)
      - **R5 (`N, Y, N`)** → `0%` Discount (`TC-DT-05`)
      - **R6 (`-, N, N`)** → `0%` Discount (`TC-DT-06` — Member `Y/N` Don't-Care `-`)
  - **Order Status (State Transition):**
    - States (`5`): `Pending` (Initial), `Confirmed`, `Shipped`, `Delivered` (Terminal), `Cancelled` (Terminal).
    - Valid Transitions (`5`):
      1. `Pending` + `Payment Success` → `Confirmed` (Output: `"Order Confirmed"`)
      2. `Pending` + `Click Cancel` → `Cancelled` (Output: `"Order Cancelled"`)
      3. `Confirmed` + `Dispatch / Ship` → `Shipped` (Output: Tracking ID shown)
      4. `Confirmed` + `Click Cancel` → `Cancelled` (Output: Refund initiated)
      5. `Shipped` + `Confirm Delivery` → `Delivered` (Output: `"Delivered"`)
    - Key Invalid Transitions (must be blocked):
      - `Shipped` + `Click Cancel` → **Blocked** (`"Cannot cancel shipped order"`)
      - `Delivered` + `Click Cancel` → **Blocked**
      - `Cancelled` + `Payment Success` → **Blocked**
      - `Pending` + `Confirm Delivery` → **Blocked**
    - *(Secondary brief tie-in to Demo App Login):* `5 failed attempts` → `Active` state থেকে `Locked` state-এ যায় (`6th` বার ঠিক password দিলেও ঢুকতে দেয় না)।

---

## 2. Core Definitions & Rules (Fact-Checked)
1. **Why EP & BVA Are Not Enough:**
   - EP আর BVA single field-এর range বা list test করে (`Age 18–60`, `Password 8–20` chars)।
   - যখন **অনেকগুলো condition** একসাথে মিলে result ঠিক করে → **Decision Table Testing**।
   - যখন system-এর behavior **আগের অবস্থা (state) ও history**-র ওপর depend করে → **State Transition Testing**।
2. **Decision Table Testing (ISTQB CTFL v4.0):**
   - Black-box technique where test conditions are combinations of conditions and resulting actions shown in a decision table.
   - **Structure:** Top = **Conditions** (`C1, C2, ...`), Bottom = **Actions** (`A1, A2, ...`), Columns = **Rules** (each column = 1 Test Case).
   - **Rule Count Formula:** `N`টি Yes/No condition থাকলে total raw combinations = **`2^N`** (যেমন 3 conditions = `2^3 = 8` rules, **`2 × 3 = 6` না!**).
   - **Y/N Filling Pattern (for 3 conditions / 8 rules):** Row 1: `4 Y, 4 N`; Row 2: `Y,Y,N,N,Y,Y,N,N`; Row 3: `Y,N,Y,N,Y,N,Y,N` — এতে কোনো combination miss হয় না।
3. **Collapsing with Don't-Care (`-`):**
   - দুটো column-এর Actions একদম এক এবং বাকি সব condition এক, শুধু একটা condition-এ `Y` ও `N` আলাদা → সেখানে **`-` (Don't-Care)** বসিয়ে merge করুন।
   - **Warning:** `N` মানে False, আর `-` মানে এখানে ওই condition-টা কোনো factor-ই না। Actions আলাদা হলে merge করা যাবে না। Impossible combination (যেমন `Guest = Y` ও `Gold Member = Y` একসাথে) থাকলে `N/A` করে বাদ দিতে হয়।
4. **State Transition Testing (ISTQB CTFL v4.0):**
   - Black-box technique where test conditions are state transitions or sequences of them.
   - **4 Building Blocks:** **State** (বর্তমান অবস্থা), **Input / Event** (যা trigger করে), **Transition** (এক state থেকে আরেক state-এ যাওয়া), **Output / Action** (user যা দেখে)।
5. **State Diagram vs State Table:**
   - **State Diagram:** গোল node + arrow দিয়ে **Valid Transitions** দেখায়।
   - **State Table:** সব State (rows) × সব Input (columns) matrix — এর ফাঁকা ঘরগুলো **Invalid Transitions** ধরে দেয়!
   - **Key Rule:** UI-তে button hide/disable থাকলেও backend/API বা browser back button-এ invalid transition হয়ে যেতে পারে — তাই Invalid Transitions আলাদা করে test করতে হয়।
6. **Quick Technique Picker:**
   - Single field (range/list) → **EP + BVA**
   - Multiple conditions → **Decision Table**
   - Status flow / history → **State Transition**

---

## 3. Junior QA Interview Takeaways (Cover by Mouth — Do Not Slide-ify)
- **Q1:** `3`টা Yes/No condition থাকলে কয়টা rule হবে? (`2^3 = 8`, `6` না; আর `-` Don't-Care দিয়ে collapse করা যায়)।
- **Q2:** State Diagram থাকতেও State Table কেন লাগে? (Valid path-এর বাইরে **Invalid Transitions** খুঁজে বের করে negative test লিখতে)।

---

## 4. Walkthrough Demo Steps (Slide-First — No Live App/Browser Switch)
1. **Walkthrough 1 — Discount Logic Decision Table (`rahim@test.com` Checkout):**
   - Step 1: 3 conditions (`Is Member?`, `Cart >= 1000?`, `Valid Coupon?`) → `2^3 = 8` columns।
   - Step 2: Action map করে duplicate columns খুঁজি (`Cart < 1000 + Coupon = Y` হলে Member `Y/N` দুটোই `10%`, আর `Cart < 1000 + No Coupon` দুটোই `0%`)।
   - Step 3: `-` (Don't-Care) বসিয়ে collapse করে পাই **6 clean rules (`TC-DT-01` to `TC-DT-06`)**।
2. **Walkthrough 2 — Order Status State Diagram & Table (`rahim@test.com` Order):**
   - Step 1: 5 States (`Pending`, `Confirmed`, `Shipped`, `Delivered`, `Cancelled`) + 5 Valid Transitions (`Pay`, `Ship`, `Deliver`, `Cancel` from `Pending`/`Confirmed`)।
   - Step 2: State Table-এ চোখ বুলিয়ে 4টি **Invalid Transitions** ধরা (`Shipped + Cancel`, `Delivered + Cancel`, `Cancelled + Pay`, `Pending + Deliver`) — সবগুলোই **Blocked** থাকতে হবে।
