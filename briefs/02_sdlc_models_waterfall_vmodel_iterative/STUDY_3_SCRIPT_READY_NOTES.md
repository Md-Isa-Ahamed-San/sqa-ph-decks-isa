# STUDY 3 — SCRIPT-READY NOTES: M01 V02 — SDLC Models: Waterfall, V-Model & Iterative

> **Quick Notes & Cheat Sheet — locked to `src/decks/02_sdlc_models_waterfall_vmodel_iterative/script.ts`.**
> Every analogy, phase name, model pair, percentage, and comparison table cell below matches the video deck 100%. Zero unverified statistics or dates.

---

## 1. Chosen Story & Running Example

- **Hook Analogy — বাড়ি বানানোর ৩টা উপায় (Three Ways to Build a House):**
  - **Waterfall:** পুরো বাড়ির design আগে শেষ, তারপর এক ধাপ শেষ করে পরের ধাপ।
  - **V-Model:** প্রতিটা construction ধাপের সাথে একটা করে inspection।
  - **Iterative:** একটা একটা ঘর বানানো, owner-কে দেখানো, তারপর উনি যা বলেন সেটা ঠিক করা।
  - **Key Insight:** তিনটা উপায়েই বাড়ি বানাতে একই কাজগুলো লাগে—**phase একই, শুধু চলার ধরন আলাদা**।
- **Running Example — Demo E-Commerce Web App (Iterative 3-Loop Breakdown):**
  - প্রতিটা loop-এর ৪টা ধাপ: **`Plan → Build → Test → Review`**
  - **Iteration 1** → `Login` যোগ হলো → Working product **33%**
  - **Iteration 2** → `Product list` যোগ হলো → Working product **66%** (+ `Login` Regression check)
  - **Iteration 3** → `Checkout` যোগ হলো → Working product **100%** (+ `Login` ও `Product list` Regression check)

---

## 2. Core Definitions & Rules

### A. SDLC & The 7 Phases (Cycle, Not a Straight Line)
1. **Planning:** কী বানাব, কত সময় লাগবে, কী risk আছে।
2. **Requirements:** Client কী চায়, সেটা লিখে ফেলা।
3. **Design:** Architecture আর UI-এর plan।
4. **Development:** Code লেখা।
5. **Testing:** Quality check করা—এটা QA-র মূল কাজ।
6. **Deployment:** User-এর কাছে release করা।
7. **Maintenance:** Feedback দেখে fix আর improve করা।
- **Rule:** SDLC একটা **cycle**, সোজা লাইন না—একবার শেষ হলে আবার নতুন করে শুরু হয়।

### B. Developer vs QA Across All 7 Phases & Shift-Left
- QA কি শুধু Testing phase-এ কাজ করে? **একদম না।** Developer code বানায়, আর QA **শুরু থেকে শেষ পর্যন্ত** quality-র দিকে খেয়াল রাখে।
- **Shift-Left:** Planning phase থেকেই QA শুরুতেই risk খোঁজে—কারণ যত আগে problem ধরা পড়ে, ঠিক করা তত সহজ।
- **QA's Exact Role by Phase:**
  - **Planning:** Dev scope ঠিক করে; QA শুরুতেই **risk** খোঁজে।
  - **Requirements:** QA ফাঁক খোঁজে, **Acceptance Criteria** ঠিক করে।
  - **Design:** QA **Test Scenario** আর **Strategy** বানায়।
  - **Development:** QA **Test Case** আর **Test Data** লেখে।
  - **Testing:** সব চালায়, **bug report** করে, fix **verify** করে।
  - **Deployment:** **Smoke** আর **Sanity** testing।
  - **Maintenance:** **Regression** testing।

### C. Model 1 — Waterfall (`Requirements → Design → Build → Test → Deploy → Maintain`)
- **Rule:** সব এক সোজা লাইনে—**এক ধাপ শেষ না হলে পরের ধাপ শুরু হয় না**।
- **Pros:** Model-টা সহজ, তাই manage করাও সহজ; প্রতিটা phase শেষে পরিষ্কার document থাকে; Requirements আগে থেকে ঠিক থাকলে ভালো কাজ করে।
- **Cons:** Testing শুরু হয় **অনেক দেরিতে** (দেরিতে পাওয়া bug ঠিক করতে খরচ বেশি, কারণ ততদিনে তার ওপর অনেক কাজ হয়ে গেছে); মাঝপথে Requirements বদলানো কঠিন; চালু Software হাতে পাওয়া যায় একদম শেষে।
- **QA Involvement:** QA প্রায় সবসময় **Test phase**-এ এসে যোগ দেয় (Document review হয় শুধু team চাইলে)।

### D. Model 2 — V-Model (Verification & Validation)
- **Rule:** **বাঁ দিকে বানানো, ডান দিকে check**, মাঝখানে নিচে `Coding`—বাঁ দিকের প্রতিটা ধাপ ডান দিকের একটা ধাপের সাথে জোড়া।
- **Two Must-Know Terms:**
  - **Verification:** "ঠিকভাবে বানাচ্ছি তো?" (বাঁ দিক—design/document check)
  - **Validation:** "ঠিক জিনিসটাই বানালাম তো?" (ডান দিক—চালু software test)
- **4 Exact Pairs:**
  - `Requirements` ↔ `Acceptance Testing (UAT)`
  - `System Design` ↔ `System Testing`
  - `Architecture Design` ↔ `Integration Testing`
  - `Module Design` ↔ `Unit Testing`
  - *(Bottom tip of the V: `Coding`)*
- **QA Involvement:** প্রতিটা design ধাপ চলার সময়ই QA ওই ধাপের test level-এর plan করে ফেলে, coding শেষ হওয়ার পরে না। এতে testing-এর সময় এলে plan আগেই ready থাকে, শেষ মুহূর্তে তাড়াহুড়া করতে হয় না।

### E. Model 3 — Iterative & Incremental (Small Loops, Growing Product)
- **Rule:** পুরো product একবারে বানানো হয় না—প্রতি loop-এ (`Plan → Build → Test → Review`) একটু একটু করে বানানো হয়, test করা হয়, feedback নেওয়া হয়।
- **QA Involvement:** QA **প্রতিটা iteration-এর ভেতরেই** test করে। প্রতিবার পুরোনো feature-ও আবার check করে, কারণ নতুন feature যোগ করতে গিয়ে পুরোনো কিছু ভেঙে যেতে পারে—এটাই **Regression**।
- **Benefit:** **Early feedback** পাওয়া যায়, তাই কিছু বদলাতে হলে খরচ কম।

### F. Closing Rule
- **Model বদলায়, QA-র responsibility বদলায় না।** আপনাকে শুধু বুঝতে হবে কোন model-এ QA কখন ঢোকে—তাহলে যে team-এই যান, বুঝবেন আপনার কাজ কখন শুরু।

---

## 3. Walkthrough Comparison Sheet (Waterfall vs V-Model vs Iterative)

| Criteria | Waterfall | V-Model | Iterative |
|---|---|---|---|
| **Flow** | সোজা এক লাইনে — এক phase শেষ হলে পরের phase | লাইনটা V আকারে — প্রতি build ধাপের সাথে একটা test ধাপ | ছোট ছোট loop, প্রতিবার product একটু বড় হয় |
| **Pros** | সহজ, document পরিষ্কার | শুরু থেকেই test plan, check পরিষ্কার | Early feedback, বদল সামলানো সহজ |
| **Cons** | Testing দেরিতে, বদলানো কঠিন | Rigid, বদলাতে খরচ বেশি | কাছ থেকে manage করতে হয় |
| **QA involvement** | প্রায় শুধু Test phase-এ | Design phase থেকেই test plan | প্রতিটা loop-এর ভেতরেই testing |
| **Best for** | Requirements পরিষ্কার ও fixed | Requirements পরিষ্কার, high-risk system | Requirements বারবার বদলায় |

---

## 4. Common Mistakes & Junior Interview Callouts

- **Mistake 1:** SDLC-কে সোজা লাইন ভাবা → মনে রাখবেন, এটা একটা **cycle**।
- **Mistake 2:** QA-র কাজ শুধু Testing phase-এ ভাবা → Planning থেকেই **Shift-Left** করে risk ধরতে হয়।
- **Mistake 3:** V-Model-কে flexible ভাবা → Test plan শুরুতেই হয় ঠিকই, কিন্তু V-Model-ও **rigid**, বদলাতে খরচ বেশি।
- **Mistake 4:** Iterative-এ শুধু নতুন feature test করা → নতুন code-এ পুরোনো feature ভাঙতে পারে, তাই প্রতি loop-এ **Regression** বাধ্যতামূলক।
- **Junior Interview Callout 1 (Shift-Left):** "QA কি শুধু Testing phase-এ কাজ করে?" — না, Planning থেকে Maintenance পর্যন্ত সব ৭টা phase-এই QA-র কাজ আছে।
- **Junior Interview Callout 2 (V-Model Classic):** **Verification** ("Are we building the product right?" — ঠিকভাবে বানাচ্ছি তো?) বনাম **Validation** ("Are we building the right product?" — ঠিক জিনিসটাই বানালাম তো?) এবং ৪টা exact জোড়া মুখস্থ রাখবেন।
- **Junior Interview Callout 3 (Model Pick):** Fixed clear req → **Waterfall**; Clear req + high-risk system → **V-Model**; Changing req + early feedback → **Iterative**।
