# Visual Spec: V04 STLC, Test Deliverables & Basic Test Planning (Step 4)

Decision: **4 images needed (s01, s03, s06, s13)**, prompts in `IMAGE_PROMPTS.md`. The other 20 slides need none (coded). Build starts after the images exist.

Each block can be pasted under VISUAL SPEC in the Step 5 prompt.

---
SLIDE 01: STLC
NEEDS IMAGE: yes (a before/after of random clicking vs a process)
CORE IDEA: testing without a process is guesswork
VISUAL SPEC: d04_s01_1.png full-width (>=1280px), overlay labels inside the empty zones; HeroTitle chips fade in over it. Autoplay.

SLIDE 02: STLC-র মূল কথা
NEEDS IMAGE: no (3 definitions, a list)
CORE IDEA: every phase has Entry, Exit and a Deliverable
VISUAL SPEC: coded. Three columns with Lucide icons (door-in / door-out / file). Step 1, 2, 3 reveal one column each. A thin line links the columns left to right.

SLIDE 03: SDLC vs STLC
NEEDS IMAGE: yes (two lanes running at the same time)
CORE IDEA: STLC sits inside SDLC
VISUAL SPEC: d04_s03_1.png in the right panel, appears at Step 2 next to the STLC lane; overlay labels per IMAGE_PROMPTS.md.

SLIDE 04: প্রতিটা phase কীভাবে চলে
NEEDS IMAGE: no (a process the lane card already draws)
CORE IDEA: Entry → work → Exit → Deliverable
VISUAL SPEC: coded. 4 cards, arrows draw between them (stroke animation) as each step reveals. Chip under card 4: Test Case Development → test case + test data.

SLIDE 05: ছয়টা phase
NEEDS IMAGE: no (a process the wheel draws in code)
CORE IDEA: the 6 phases in order
VISUAL SPEC: coded. 6-node Step-by-Step Wheel, one phase per click clockwise, a glowing arc follows the ring. Names and what each phase does, no deliverables.

SLIDE 06: STLC কঠোর linear নয়
NEEDS IMAGE: yes (a process that loops back)
CORE IDEA: STLC loops, starts early, and names vary
VISUAL SPEC: d04_s06_1.png >=1280px wide with the two overlay labels; text cards stay compact beside or below it. Autoplay.

SLIDE 07: Phase 1: Requirement Analysis
NEEDS IMAGE: no (demo-app/UI-style requirement text)
CORE IDEA: ask questions before writing tests
VISUAL SPEC: coded. Left: requirement quote box (monospace values). Right: 3 question cards with "?" icon. Step 1 box, Steps 2-4 one card each.

SLIDE 08: Phase 2: Test Planning
NEEDS IMAGE: no (a list of decisions)
CORE IDEA: planning fixes scope, approach, resources and criteria
VISUAL SPEC: coded. 4 lane cards; card 1 shows in/out chips (green in, muted out). Steps 1-4.

SLIDE 09: Phase 3: Test Case Development
NEEDS IMAGE: no (test-case rows are text)
CORE IDEA: scenario to test case to review
VISUAL SPEC: coded. Col 1: mini test-case card with TC_LOGIN_01 fields; col 2: TC_LOGIN_05 card; col 3: reviewer icon. Steps 1-3.

SLIDE 10: Phase 4: Test Environment Setup
NEEDS IMAGE: no (a checklist)
CORE IDEA: ready the build, account and a separate lock account
VISUAL SPEC: coded. 3 columns with server / user / user-lock icons; the lock-account column gets an accent border. Steps 1-3.

SLIDE 11: Phase 5: Test Execution
NEEDS IMAGE: no (a status list)
CORE IDEA: run, mark Pass/Fail/Blocked, log bugs
VISUAL SPEC: coded. 4 lane cards; card 2 shows three status badges (Pass green, Fail red, Blocked amber, theme vars only). Card 3 shows TC_LOGIN_01 Pass and TC_LOGIN_05 Fail. Steps 1-4.

SLIDE 12: Phase 6: Test Closure
NEEDS IMAGE: no (a report outline)
CORE IDEA: close with a report, metrics and lessons
VISUAL SPEC: coded. 3 columns; column 1 is a mini report outline. Chip: Test Lead builds, Junior QA gives data. Steps 1-3.

SLIDE 13: Entry vs Exit criteria
NEEDS IMAGE: yes (a gate before and a gate after)
CORE IDEA: gate before and gate after
VISUAL SPEC: d04_s13_1.png >=1280px wide; Step 1 reveals the left gate label, Step 2 the right gate label; text panels stay compact below.

SLIDE 14: Login-এর Entry / Exit
NEEDS IMAGE: no (two checklists)
CORE IDEA: measurable conditions for the Login Execution phase
VISUAL SPEC: coded. Two checklists with tick icons; ticks appear row by row inside each step.

SLIDE 15: Test Strategy vs Test Plan
NEEDS IMAGE: no (comparison)
CORE IDEA: company-level rules vs one project's plan
VISUAL SPEC: coded. Two panels with scope labels (Company / Product vs One project). Step 3 shows a "rarely vs when project changes" row; step 4 shows the Chrome + Firefox chip pointing to Plan.

SLIDE 16: Test Deliverables
NEEDS IMAGE: no (phase to output table)
CORE IDEA: each phase gives an output
VISUAL SPEC: coded. Same 6 boxes as Slide 05, a deliverable chip slides up under each. Steps 1-6.

SLIDE 17: Bug Report example
NEEDS IMAGE: no (bug-report text)
CORE IDEA: Title, Steps, Expected, Actual
VISUAL SPEC: coded. BugReportMonospace card; one field types in per step. Chip: steps missing → "cannot reproduce".

SLIDE 18: RTM
NEEDS IMAGE: no (a table)
CORE IDEA: every requirement links to a test and a result
VISUAL SPEC: coded. Right panel: sheet table (Req ID | Requirement | Test Cases | Status | Bug); rows appear per step; Fail status red. Step 4 shows a dashed empty row labelled "gap".

SLIDE 19: Test Estimation
NEEDS IMAGE: no (formulas and numbers)
CORE IDEA: three ways to estimate
VISUAL SPEC: coded. 3 columns; column 1 shows the 12 × 15 and 12 × 5 arithmetic; column 3 shows the formula, then the O/M/P numbers at step 4. Numbers tagged "উদাহরণ".

SLIDE 20: Demo: Basic Test Plan
NEEDS IMAGE: no (a sheet/doc mock, rendered in JSX)
CORE IDEA: how a basic plan is filled, section by section
VISUAL SPEC: coded. Doc-style two-column table (Section | Login plan); rows fill in per step in the script order. Estimate row tagged "উদাহরণ".

SLIDE 21: Junior QA Interview Questions
NEEDS IMAGE: no (Q&A text)
CORE IDEA: four questions and their short answers
VISUAL SPEC: coded. Left: fixed question box; right: answer card swaps per step, Q1 to Q4 numbered chips.

SLIDE 22: চারটা Key Rule
NEEDS IMAGE: no (rules, text)
CORE IDEA: four habits to keep
VISUAL SPEC: coded. RecapGrid, 4 cards with Lucide icons (ban / alert / refresh / shield-check), one per step.

SLIDE 23: ঝালাই
NEEDS IMAGE: no (summary)
CORE IDEA: the whole video in four cards
VISUAL SPEC: coded. RecapGrid, 4 cards fade in on autoplay.

---
TABLE: slide to images
s01, s03, s06, s13: 1 image each (d04_s01_1.png, d04_s03_1.png, d04_s06_1.png, d04_s13_1.png). Other 20 slides: 0.

CONSISTENCY NOTE: attach public/slides/_style/anchor.png as the style reference for all four.
