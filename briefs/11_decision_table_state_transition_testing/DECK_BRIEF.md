# Deck Brief: Decision Table & State Transition Testing

## 1. Deck Metadata
- **Video Number:** M02 V05 · **Module:** Module 02 — Test Analysis & Test Case Design Techniques
- **Slug:** `11_decision_table_state_transition_testing` (targeting `src/decks/11_decision_table_state_transition_testing/deck.ts`)
- **English Title:** Decision Table & State Transition Testing
- **Bengali Title:** Decision Table ও State Transition Testing
- **Tags:** `["black-box","decision-table","state-transition","dont-care","invalid-transition","test-design"]`
- **Total Slides:** 10 (script: `LOCKED_SCRIPT.md`, 984 spoken words, ~9.5 min). No Switch Cue Slides (slide-first tables & state diagrams), no wheel, no next-video teaser. 3 slides use AI images (`s01`, `s02`, `s05`), see `IMAGE_PROMPTS.md`; the other 7 are coded.
- **Audience:** absolute beginners, mobile viewers. Easy spoken Bangla, technical terms in English, picture first.
- **Running Story & Example:** **Sadia** (Junior QA) at a café counter (3-condition combo discount + `Ordered → Cooking → Ready → Served` with `Cancel` blocked at `Cooking`) → **Course Demo Web App E-Commerce Checkout** (`rahim@test.com`): Discount Logic (`Member`, `Cart >= 1000 BDT`, `Valid Coupon`) and Order Status (`Pending`, `Confirmed`, `Shipped`, `Delivered`, `Cancelled`).

---

## 2. Slides

### Phase 1: Why Multi-Condition & State Testing? (কেন একটার বেশি Condition আর State?)

**Slide 01: `HeroTitle` — Hook: Decision Table & State Transition Testing**
- **Eyebrow:** Module 02 · Video 05
- **Title:** <span class="hl">Decision Table</span> & <span class="hl">State Transition</span>
- **Subtitle (BN):** অনেকগুলো condition আর আগের state দেখে smart test design
- **Content:** Agenda chips: `Decision Table (2^N)` · `Don't-Care (-)` · `State Diagram & Invalid Traps`
- **Steps:** 0 (autoplay)
- **Script Beats:**
  1. Sadia café-র billing আর order desk সামলাচ্ছে: Member + Bill `>= 500` BDT + Promo Card মিলে ঠিক হয় discount!
  2. Kitchen-এ কফি যায় `Ordered → Cooking → Ready → Served` ধাপে।
  3. `Cooking` অবস্থায় "Cancel!" বললে করা যায় না, কিন্তু `Ordered` অবস্থায় করা যায়।
  4. আজ Sadia-র সাথে শিখব Decision Table আর State Transition Testing।
- **Visual Need:** analogy scene (`d11_s01_1.png` — café combo counter rules card on left + 4-node coffee order flow with blocked cancel on right)
- **Form check:** `shape=the hook story; form=hero with image; why=opener stays simple`
- **Notes:** Deliver Sadia's café hook warmly, then pivot straight into why single-field EP/BVA aren't enough.

**Slide 02: `ComparisonSplit` — Why Single-Field Testing Isn't Enough**
- **Eyebrow:** Beyond EP & BVA · When Simple Tests Fail
- **Title:** When Single-Field Tests <span class="hl">Aren't Enough</span>
- **Subtitle (BN):** শুধু একটা field না—কখনো অনেক condition, কখনো আগের state!
- **Content:**
  - Step 1 (Left): **Multiple Conditions Together** — Checkout-এ `Member + Cart Amount + Coupon` একসাথে মিলে discount দেয়; আলাদা check করলে combination bug মিস হয় → **Decision Table Testing**।
  - Step 2 (Right): **History / State Dependent** — Login-এ `5 failed attempts`-এর পর account `Locked`; একই button আগের state দেখে আলাদা কাজ করে → **State Transition Testing**।
- **Steps:** 2
- **Script Beats:**
  1. EP/BVA একটা field test করে—কিন্তু real app-এ শুধু একটা field দেখে সব bug ধরা যায় না।
  2. Step 1: ২+ condition একসাথে মিলে result দিলে combination bug ধরতে **Decision Table** লাগে।
  3. Step 2: একই button আগের state-এর ওপর depend করলে **State Transition** লাগে।
- **Visual Need:** analogy scene (`d11_s02_1.png` — split: 3 converging condition inputs into 1 discount node on left vs sequential state chain with lock node on right)
- **Form check:** `shape=two sides (multi-condition vs state history); form=split; why=contrasts the two situations where EP/BVA fall short`
- **Notes:** Connect briefly to M02 V04 (`EP/BVA`) and `5 failed attempts` Login without dwelling on V04.

---

### Phase 2: Decision Table Testing (অনেক Condition-এর ছক)

**Slide 03: `ConceptSplit` — Decision Table Anatomy & `2^N` Rule**
- **Eyebrow:** Technique 01 · Structure & Formula
- **Title:** <span class="hl">Decision Table</span> Anatomy (`2^N`)
- **Subtitle (BN):** Conditions + Actions + Rules—একটা combination-ও যেন বাদ না পড়ে
- **Content:**
  - Step 1 (Left): **3 Parts of the Table** — Top: **Conditions** (`C1, C2, C3` — `Y/N`), Bottom: **Actions** (`A1, A2`), Columns: **Rules** (`1 column = 1 Test Case`).
  - Step 2 (Right Top): **`2^N` Formula (Not `2 × N`!)** — `3` Yes/No conditions = `2^3 = 8` rules (interview-তে অনেকেই `2 × 3 = 6` বলে ভুল করে!).
  - Step 3 (Right Bottom): **Zero-Miss `Y/N` Pattern** — Row 1: `4Y, 4N` · Row 2: `Y,Y,N,N` · Row 3: `Y,N,Y,N`.
- **Steps:** 3
- **Script Beats:**
  1. Step 1: ওপরে Conditions, নিচে Actions, আর প্রতিটা column হলো ১টা Rule (Test Case)।
  2. Step 2: ৩টা condition মানে `2 × 3 = 6` না, `2^3 = 8`টা rule!
  3. Step 3: `4Y/4N`, `Y,Y,N,N`, `Y,N,Y,N` pattern-এ লিখলে কোনো combination মিস হয় না।
- **Visual Need:** none (coded anatomy card + `2^3 = 8` formula + `Y/N` pattern block)
- **Form check:** `shape=breakdown of a decision table; form=cards; why=three clean conceptual blocks (parts, 2^N rule, Y/N pattern)`
- **Notes:** Pause slightly on `2^3 = 8` vs `6` — highlight that beginners often say 6 in interviews.

**Slide 04: `ConceptSplit` — Collapsing Rules with Don't-Care (`-`)**
- **Closest fit:** `ConceptSplit`. Missing: renders a coded **Collapsible Decision Table Grid** showing two identical-action columns (`Cart < 1000 + No Coupon` with `Member Y` vs `N` → `0%`) merging into one clean `-` (Don't-Care) column.
- **Eyebrow:** Technique 01 · Smart Reduction
- **Title:** Collapsing with <span class="hl">Don't-Care (`-`)</span>
- **Subtitle (BN):** যেই condition-এ result বদলায় না, সেখানে `-` বসিয়ে Test Case কমান
- **Content:**
  - Step 1: Two raw columns (`Member: Y, Cart < 1000, Coupon: N` → `0%` and `Member: N, Cart < 1000, Coupon: N` → `0%`) highlighted.
  - Step 2: Columns merge smoothly into 1 Rule (`Member: -`, `Cart < 1000: N`, `Coupon: N` → `0%`) with `"Coverage same, কম Test Case!"` badge.
  - Step 3: **Guardrail Card:** `N` = False, `-` = Don't-Care (কোনো factor না)। Action একটুও আলাদা হলে merge করা যাবে না!
- **Steps:** 3
- **Script Beats:**
  1. Step 1: Cart `< 1000` আর Coupon না থাকলে Member `Y` বা `N` দুটোতেই `0%`!
  2. Step 2: Actions ও বাকি condition এক হলে `-` (Don't-Care) বসিয়ে column merge করুন।
  3. Step 3: `N` মানে মিথ্যা, `-` মানে কোনো factor না—Action আলাদা হলে merge করবেন না।
- **Visual Need:** none (coded Collapsible Decision Table Grid)
- **Form check:** `shape=A maps to B (table with merging columns); form=decision table grid; why=visually shows two Y/N columns collapsing into one '-' column so students can redraw it`
- **Notes:** Keep the table minimal (2 merging columns → 1 collapsed column) so it doesn't duplicate Slide 07's full 6-rule table.

---

### Phase 3: State Transition Testing (আগের State ও Hidden Traps)

**Slide 05: `ConceptSplit` — State Transition Basics (4 Building Blocks)**
- **Eyebrow:** Technique 02 · History & Behavior
- **Title:** <span class="hl">State Transition</span> Basics
- **Subtitle (BN):** একই কাজ আগের state দেখে আলাদা ফল দেয়—৪টা মূল অংশ
- **Content:**
  - Full-bleed/large visual `d11_s05_1.png` showing `Ordered → Cooking → Ready → Served` with `Cancel` blocked at `Cooking`.
  - Step 1 (4 Building Blocks overlay/side): **State** (বর্তমান অবস্থা) · **Input / Event** (trigger) · **Transition** (তীর/path) · **Output** (result)।
  - Step 2 (Login Tie-In chip): `Active` → 1–4 wrong attempts (stays `Active`) → **`5th failed attempt` → `Locked`** (`6th` valid password-ও ঢুকতে দেয় না!)।
- **Steps:** 2
- **Script Beats:**
  1. Sadia-র কফি `Ordered` অবস্থায় Cancel হয়, `Cooking` অবস্থায় হয় না—আগের state-এর ওপর depend করে।
  2. Step 1: ৪টা অংশ—State, Input/Event, Transition, আর Output।
  3. Step 2: Login-এ `5th failed attempt`-এ `Active → Locked` হয়; তারপর `6th` ঠিক password-ও কাজ করে না!
- **Visual Need:** process image (`d11_s05_1.png` — 4-node coffee order flow with green valid forward arrows and red blocked cancel barrier at Cooking)
- **Form check:** `shape=steps over time (4 building blocks); form=image with overlay chips; why=students need to see state flow and blocked transition visually`
- **Notes:** Emphasize that `1–4` failed attempts stay in `Active` (self-transition), and only the `5th` triggers `Locked`.

**Slide 06: `ComparisonSplit` — State Diagram vs State Table**
- **Eyebrow:** Technique 02 · Catching Hidden Bugs
- **Title:** State Diagram vs <span class="hl">State Table</span>
- **Subtitle (BN):** Diagram-এ শুধু Valid path—আসল bug ধরে State Table-এর ফাঁকা ঘর!
- **Content:**
  - Step 1 (Left — **State Diagram**): Node + arrow শুধু **Valid Transitions** দেখায় (`Pending → Confirmed → Shipped`)। শুধু এগুলো চালালে happy path-ই pass দেখাবে।
  - Step 2 (Right — **State Table**): `States (rows) × Inputs (cols)` grid-এ ফাঁকা ঘরগুলো **Invalid Transitions** ধরে (`Shipped + Cancel = Blocked`)। UI-তে button hide থাকলেও backend/refresh-এ কাজ করে যেতে পারে!
- **Steps:** 2
- **Script Beats:**
  1. Step 1: State Diagram-এ শুধু Valid Transitions আঁকা থাকে—happy path চালালে সব pass মনে হয়।
  2. Step 2: State Table-এ সব State × Input বসালেই ফাঁকা ঘরগুলো Invalid Transition ধরে দেয় (`Shipped + Cancel`), যা UI hide করলেও backend-এ থাকতে পারে!
- **Visual Need:** none (coded ComparisonSplit contrasting mini diagram vs mini State × Input grid with red blocked cells)
- **Form check:** `shape=two sides (valid diagram vs full state table); form=split; why=contrasts what diagram shows against what state table exposes`
- **Notes:** Call out the interview point by mouth: "State Diagram থাকতেও State Table কেন? Invalid Transitions ধরতে!"

---

### Phase 4: Walkthroughs & Recap (হাতে-কলমে Demo ও ঝালাই)

**Slide 07: `ProcessLane` — Walkthrough 1: Checkout Discount Decision Table**
- **Closest fit:** `ProcessLane`. Missing: renders a coded **6-Rule Collapsed Decision Table Matrix** (`TC-DT-01` to `TC-DT-06`) for `rahim@test.com` Checkout Discount (`Is Member?`, `Cart >= 1000 BDT?`, `Valid Coupon?` → `20%`, `15%`, `10%`, `0%`).
- **Eyebrow:** Walkthrough 01 · `rahim@test.com` Checkout
- **Title:** Discount Logic <span class="hl">Decision Table</span>
- **Subtitle (BN):** ৮টা combination থেকে collapse করে মাত্র ৬টা clean Test Case
- **Content:**
  - Step 1: **R1 (`Y,Y,Y`) → `20%`** (`TC-DT-01`) & **R2 (`Y,Y,N`) → `15%`** (`TC-DT-02`)
  - Step 2: **R3 (`-,N,Y`) → `10%`** (`TC-DT-03` — Member `-`) & **R4 (`N,Y,Y`) → `10%`** (`TC-DT-04`)
  - Step 3: **R5 (`N,Y,N`) → `0%`** (`TC-DT-05`) & **R6 (`-,N,N`) → `0%`** (`TC-DT-06` — Member `-`)
- **Steps:** 3
- **Script Beats:**
  1. `rahim@test.com`-এর Checkout-এ ৩টা condition (`2^3 = 8` raw combinations)।
  2. Step 1: `Y,Y,Y` দেয় `20%` (`TC-DT-01`), `Y,Y,N` দেয় `15%` (`TC-DT-02`)।
  3. Step 2: `-,N,Y` দেয় `10%` (`TC-DT-03`), `N,Y,Y` দেয় `10%` (`TC-DT-04`)।
  4. Step 3: `N,Y,N` ও `-,N,N` দেয় `0%` (`TC-DT-05`, `TC-DT-06`) — মোট ৬টা clean Test Case!
- **Visual Need:** none (coded Decision Table Matrix)
- **Form check:** `shape=A maps to B (conditions to discount actions); form=decision table matrix; why=walkthrough builds the exact 6-rule table step by step`
- **Notes:** Point out the two `-` (Don't-Care) columns (`TC-DT-03` and `TC-DT-06`) that shrank 8 rules down to 6.

**Slide 08: `ProcessLane` — Walkthrough 2: Order Status State Diagram**
- **Closest fit:** `ProcessLane`. Missing: renders a coded **5-State Transition Diagram** (`Pending → Confirmed → Shipped → Delivered` + `Cancelled` branch) with **4 red Blocked Invalid Transition** callout chips below.
- **Eyebrow:** Walkthrough 02 · `rahim@test.com` Order Flow
- **Title:** Order Status <span class="hl">State Diagram</span>
- **Subtitle (BN):** ৫টা State, ৫টা Valid path—আর ৪টা Invalid Transition অবশ্যই Block!
- **Content:**
  - Step 1 (Valid Forward Path): `Pending` —(`Payment Success`)→ `Confirmed` —(`Dispatch`)→ `Shipped` —(`Confirm Delivery`)→ `Delivered`
  - Step 2 (Valid Cancel Paths): `Pending` —(`Cancel`)→ `Cancelled` & `Confirmed` —(`Cancel`)→ `Cancelled` *(Refund)*
  - Step 3 (4 Invalid Transitions — **Blocked**): `Shipped + Cancel` · `Delivered + Cancel` · `Cancelled + Payment` · `Pending + Deliver`
- **Steps:** 3
- **Script Beats:**
  1. Order Status-এ ৫টা State: `Pending`, `Confirmed`, `Shipped`, `Delivered`, `Cancelled`।
  2. Step 1: Forward path (`Pay → Confirmed → Ship → Shipped → Deliver → Delivered`)।
  3. Step 2: `Pending` বা `Confirmed` থেকে `Cancel → Cancelled` (Refund)।
  4. Step 3: ৪টা Invalid Transition (`Shipped+Cancel`, `Delivered+Cancel`, `Cancelled+Pay`, `Pending+Deliver`) অবশ্যই Block!
- **Visual Need:** none (coded State Transition Diagram + 4 Blocked Invalid chips)
- **Form check:** `shape=ordered states with branches & blocks; form=state transition diagram; why=node-and-arrow diagram lets beginners trace valid paths and blocked exits from memory`
- **Notes:** Remind students that `Delivered` and `Cancelled` are terminal states.

**Slide 09: `ThreeColumn` — Choosing the Right Black-Box Technique**
- **Eyebrow:** Technique Picker · Complete Map
- **Title:** Which <span class="hl">Black-Box Technique</span>?
- **Subtitle (BN):** Feature-এর ধরন দেখলেই বুঝবেন কোন technique কখন লাগবে
- **Content:**
  - Step 1 (Col 1): **EP + BVA** — Single input field (range/list), যেমন `Password 8–20` বা `Age 18–60`।
  - Step 2 (Col 2): **Decision Table** — ২+ condition মিলে decision, যেমন `Member + Cart + Coupon → Discount %`।
  - Step 3 (Col 3): **State Transition** — আগের state / flow, যেমন `Order Status` বা `5 failed attempts` Login Lock।
- **Steps:** 3
- **Script Beats:**
  1. Step 1: Single field range/list হলে **EP + BVA**।
  2. Step 2: ২+ condition মিলে decision হলে **Decision Table**।
  3. Step 3: Status flow বা history থাকলে **State Transition** — একই Checkout-এ তিনটাই কাজে লাগে!
- **Visual Need:** none (coded 3-column technique picker cards)
- **Form check:** `shape=equal independent items (3 techniques); form=cards; why=three parallel technique cards map cleanly to feature types`
- **Notes:** Tie all three back to the single Checkout page of the demo app.

**Slide 10: `RecapGrid` — ঝালাই (Recap)**
- **Eyebrow:** Recap · M02 V05
- **Title:** আজকের <span class="hl">ঝালাই</span> (Recap)
- **Subtitle (BN):** Sadia-র café আর Checkout থেকে ৪টা মূল কথা
- **Content:**
  - Card 1: **When to Use** — Multi-condition = Decision Table · History/state = State Transition।
  - Card 2: **Decision Table (`2^N`)** — `N` conditions = `2^N` rules · `-` (Don't-Care) দিয়ে collapse করুন।
  - Card 3: **State Transition (4 Parts)** — State, Input, Transition, Output · **Invalid Transition** block check করুন।
  - Card 4: **Right Tool** — Range = EP/BVA · Rules = Decision Table · Flow = State Transition।
  - Punchline: **"সব case মুখস্থ না—rule ছক আর state map করলেই business-logic bug ধরা পড়ে।"**
- **Steps:** 0 (autoplay)
- **Script Beats:**
  1. এক: কখন Decision Table আর কখন State Transition।
  2. দুই: `2^N` rules ও `-` (Don't-Care) দিয়ে collapse।
  3. তিন: State Transition-এর ৪ অংশ ও Invalid Transition block check।
  4. চার: Range vs Multi-Condition vs Status Flow — right technique picker।
- **Visual Need:** none (coded 4-card RecapGrid + punchline; no next-video teaser per AGENTS rule 12)
- **Form check:** `shape=recap summary; form=cards; why=recap slides stay simple per balance rules`
- **Notes:** End cleanly with the recap only. Zero next-video teaser.

---

## 3. Assumptions
- **Practical break:** `none` (decided per AGENTS rule 11 Slide-First Demos; Decision Tables and State Diagrams teach more clearly inside slides than switching live to a browser).
- **Wheel mode:** `none` (Order Status has terminal states `Delivered` and `Cancelled` rather than a repeating cycle, so a directed State Transition Diagram fits better than a circular wheel).
