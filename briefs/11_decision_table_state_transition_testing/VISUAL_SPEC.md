# Visual Spec: M02 V05 — Decision Table & State Transition Testing (Stage 3)

Decision: **2 images needed (`s01`, `s05`)**, prompts in `IMAGE_PROMPTS.md` (§10.1 detailed 2D animated-series style). **`s02` dropped → convert to coded 2-card split** (no café story beat). The other 7 slides stay coded. Build/restyle sync in `public/slides/11_decision_table_state_transition_testing/`.
Colour code (theme tokens only): Primary accent (`var(--accent)`) for Valid Rules / Active States / Primary Actions; Secondary cyan (`var(--qc-accent)` / `var(--blue)`) for Conditions / Transitions / Technical Tags; Warm amber (`var(--test-accent)` / `var(--orange)`) for Don't-Care (`-`) / Caution / `2^N` Warning; Alert red (`var(--red)`) for Invalid Transitions / Blocked Actions.
Mobile-fill: all content blocks ≥ 80% of the free area (`y: 195–940`, AGENTS rule 17); all 3 images ≥ 1280px wide (rule 18) with % positioned HTML overlay chips (≥ 20px).

---

SLIDE 01: Hook — Decision Table & State Transition Testing
NEEDS IMAGE: yes (detailed 2D animated-series night café scene: Sadia checking Member + Bill + Promo cards on left; barista at stove raising stop-hand to block cancel on right; prompt in `IMAGE_PROMPTS.md#s01`, §10.1 style)
CORE IDEA: multi-condition rules (Decision Table) and state-dependent actions (State Transition) catch business-logic bugs
VISUAL SPEC: `d11_s01_1.png` ≥ 1280px wide (2D animated scene, calm dark top 25%); overlay chips `"3 Combo Rules · কফি ফ্রি না 20% Off?"` (left) and `"Order State Flow · Cooking-এ Cancel Blocked!"` (right); 3 HeroTitle agenda chips. Autoplay.

SLIDE 02: Why Single-Field Testing Isn't Enough
NEEDS IMAGE: no (DROP `d11_s02_1.png` → convert `Slide02.tsx` to coded 2-card ComparisonSplit: Multi-Condition Decision Table vs State-History State Transition)
CORE IDEA: single-field EP/BVA miss multi-condition combinations (Decision Table) and state-history behavior (State Transition)
VISUAL SPEC: coded 2-card split (no image, avoids repeating café scene 3 times).

SLIDE 03: Decision Table Anatomy (`2^N`)
NEEDS IMAGE: no (coded 3-card anatomy + `2^3 = 8` formula + `Y/N` pattern)
CORE IDEA: a Decision Table maps Conditions (`Y/N`) and Actions into `2^N` Rule columns using a zero-miss `Y/N` fill pattern
VISUAL SPEC: coded `ConceptSplit`: Step 1 left card shows Conditions (`C1–C3`), Actions (`A1–A2`), Rules (`1 col = 1 TC`); Step 2 right-top amber card shows `2^N = 2^3 = 8` (warning: not `2 × 3 = 6`); Step 3 right-bottom card shows `4Y/4N`, `Y,Y,N,N`, `Y,N,Y,N`.

SLIDE 04: Collapsing Rules with Don't-Care (`-`)
NEEDS IMAGE: no (coded Collapsible Decision Table Grid)
CORE IDEA: merge identical-action columns that differ on one condition using `-` (Don't-Care), while keeping `N` (False) distinct
VISUAL SPEC: coded special form (**Collapsible Decision Table Grid**): Step 1 highlights two `Cart < 1000 + No Coupon` columns (`Member: Y` & `N` → `0%`); Step 2 merges them into 1 column (`Member: -`, `0%`); Step 3 shows Guardrail strip (`N = False` vs `- = কোনো factor না`, never merge if Actions differ).

SLIDE 05: State Transition Basics (4 Building Blocks)
NEEDS IMAGE: yes (detailed 2D animated-series café kitchen pass: 4 left-to-right stages showing Sadia tearing ticket OK at Ordered vs barista stop-hand blocking Cancel at Cooking; prompt in `IMAGE_PROMPTS.md#s05`, §10.1 style)
CORE IDEA: every State Transition has 4 parts (State, Input, Transition, Output) and same input behaves differently by state
VISUAL SPEC: `d11_s05_1.png` ≥ 1280px wide; Step 1 reveals 4-part overlay chips (`State`, `Input / Event`, `Transition`, `Output`) + node labels (`Ordered → Cooking → Ready → Served`, `Cancel OK` vs `Cancel Blocked!`); Step 2 reveals bottom Login tie-in banner (`Active → 5th Failed Attempt → Locked`).

SLIDE 06: State Diagram vs State Table
NEEDS IMAGE: no (coded ComparisonSplit)
CORE IDEA: State Diagrams show only valid arrows, while State Tables (`States × Inputs`) expose hidden Invalid Transitions
VISUAL SPEC: coded `ComparisonSplit`: Step 1 left panel shows mini Valid Diagram (`Pending → Confirmed → Shipped`); Step 2 right panel shows `States × Inputs` mini grid highlighting red empty/blocked cells (`Shipped + Cancel = Blocked`) + warning note (UI-hidden button can still fail in backend/refresh).

SLIDE 07: Walkthrough 1 — Checkout Discount Decision Table
NEEDS IMAGE: no (coded 6-Rule Collapsed Decision Table Matrix)
CORE IDEA: collapse 8 raw `rahim@test.com` Checkout combinations (`Member`, `Cart >= 1000`, `Coupon`) into 6 clean Test Cases
VISUAL SPEC: coded special form (**Discount Decision Table Matrix**, font ≥ 18px, `TC-DT-01`–`06`): Step 1 reveals `R1 (Y,Y,Y → 20%)` & `R2 (Y,Y,N → 15%)`; Step 2 reveals `R3 (-,N,Y → 10%)` & `R4 (N,Y,Y → 10%)`; Step 3 reveals `R5 (N,Y,N → 0%)` & `R6 (-,N,N → 0%)`, highlighting the two `-` Don't-Care cells.

SLIDE 08: Walkthrough 2 — Order Status State Diagram
NEEDS IMAGE: no (coded 5-State Transition Diagram + 4 Blocked Invalid chips)
CORE IDEA: trace 5 valid Order Status transitions (`Pending → Confirmed → Shipped → Delivered` + `Cancelled`) and block 4 invalid ones
VISUAL SPEC: coded special form (**State Transition Diagram**): Step 1 lights forward chain (`Pending → Confirmed → Shipped → Delivered`); Step 2 lights valid cancel branches (`Pending/Confirmed → Cancelled`); Step 3 reveals 4 red **Blocked Invalid Transition** chips (`Shipped+Cancel`, `Delivered+Cancel`, `Cancelled+Payment`, `Pending+Deliver`).

SLIDE 09: Choosing the Right Black-Box Technique
NEEDS IMAGE: no (coded ThreeColumn cards)
CORE IDEA: match Single Field → EP/BVA, Multi-Condition → Decision Table, Status Flow → State Transition
VISUAL SPEC: coded `ThreeColumn` (1 card per step) with Lucide `SlidersHorizontal`, `Table2`, `GitBranch`: Step 1 **EP + BVA** (`Password 8–20`, `Age 18–60`), Step 2 **Decision Table** (`Member + Cart + Coupon → Discount`), Step 3 **State Transition** (`Order Status` / `Login Lock`).

SLIDE 10: ঝালাই (Recap)
NEEDS IMAGE: no (coded RecapGrid 4 cards + punchline)
CORE IDEA: remember When to Use, `2^N` + `-`, 4 State parts + Invalid Traps, and Right Tool picker
VISUAL SPEC: coded `RecapGrid` with 4 equal cards + closing punchline (`"সব case মুখস্থ না—rule ছক আর state map করলেই business-logic bug ধরা পড়ে।"`). Autoplay. No next-video teaser.
