# Visual Spec: V05 Testing Levels & Box Approaches (Step 4)

Decision: **5 images needed (s01, s02, s04, s06, s07)**, prompts in `IMAGE_PROMPTS.md`. The other 8 slides need none (coded). Build starts after the images exist.
Colour code for Levels (use theme tokens only): Unit, Integration, System, Acceptance each get one fixed accent, reused on s02, s11.

---
SLIDE 01: Hook
NEEDS IMAGE: yes (unit pass vs browser broken)
CORE IDEA: one "pass" does not mean the whole app works
VISUAL SPEC: d05_s01_1.png full-width (>=1280px), overlay labels in the empty top zones; HeroTitle chips fade in over it. Autoplay.

SLIDE 02: ৪টা Level
NEEDS IMAGE: yes (four growing sizes)
CORE IDEA: Level = how big a part we test
VISUAL SPEC: d05_s02_1.png >=1280px wide; Step 1–4 each light one block and show its label. Short BN line under each label ("একটা function", "part জোড়া", "পুরো app", "client দেখে").

SLIDE 03: Unit
NEEDS IMAGE: no (code and a table)
CORE IDEA: test one small function alone
VISUAL SPEC: coded. Left monospace function card with rule list; right 4-row table, Lucide check (green) / x (red) per row. Step 1 card, Step 2 rows appear one by one, Step 3 chip "Unit pass ≠ app ঠিক".

SLIDE 04: Integration
NEEDS IMAGE: yes (two parts that do not fit)
CORE IDEA: parts fine alone, wrong together
VISUAL SPEC: d05_s04_1.png >=1280px; Step 1 flow chips Form → API → DB across the top; Step 2 mismatch labels + red spark pulse in the gap; Step 3 stub chip.

SLIDE 05: System
NEEDS IMAGE: no (a user journey the lane draws)
CORE IDEA: whole app, like a real user
VISUAL SPEC: coded. 4 lane cards inside a browser-frame outline; arrows draw (stroke animation) per step; card 4 ends with a lock icon.

SLIDE 06: Acceptance
NEEDS IMAGE: yes (a story beat: the client tests it himself and asks for a change)
CORE IDEA: "built right?" vs "the right thing?"
VISUAL SPEC: d05_s06_1.png >=1280px. Step 1 label over Mim (top-left) "System test: ঠিকমতো বানানো হয়েছে?"; Step 2 label over the client (top-right) "UAT: এটাই কি চেয়েছিলাম?"; Step 3 bug vs change request vs sign-off chips in the bottom calm band, different colours.

SLIDE 07: ৩টা Box
NEEDS IMAGE: yes (three cubes)
CORE IDEA: Box = how much inside we see
VISUAL SPEC: d05_s07_1.png >=1280px; label per step above each cube; a thin scale line under them "কিছুই না ← → সব".

SLIDE 08: Black box
NEEDS IMAGE: no (input→output rows)
CORE IDEA: only input and output
VISUAL SPEC: coded. Dark box panel in the middle, input arrow in, output arrow out; 3 rows appear per step. Chips at the end.

SLIDE 09: White box
NEEDS IMAGE: no (code and tests)
CORE IDEA: tests built from the code
VISUAL SPEC: coded. Left code card (2 ifs); right 3 test rows. Step 2: each test row, when revealed, highlights its matching code line. Step 3: all lines glow, chip about coverage.

SLIDE 10: Grey box
NEEDS IMAGE: no (screen + database mock)
CORE IDEA: UI action, then check inside
VISUAL SPEC: coded. Three columns: screen icon, database icon, match tick; DB column shows a tiny `failed_attempts | 5` row. Steps 1–3.

SLIDE 11: Level × Box
NEEDS IMAGE: no (a small table)
CORE IDEA: small scope sees inside, big scope sees like a user
VISUAL SPEC: coded. 4 aligned rows (Level | Who | Box), one row per step, Level colour on the left edge, arrow "ছোট → বড়" along the side.

SLIDE 12: ৪টা Key Rule
NEEDS IMAGE: no (rules, text)
CORE IDEA: four habits
VISUAL SPEC: coded. RecapGrid, 4 cards with Lucide icons (layers / puzzle / git-pull-request / tag), one per step.

SLIDE 13: ঝালাই
NEEDS IMAGE: no (summary)
CORE IDEA: 4 Levels, 3 Boxes, one Login
VISUAL SPEC: coded. RecapGrid, cards fade in on autoplay. No next-video line.

---
TABLE: slide to images
s01, s02, s04, s06, s07: 1 image each (d05_s01_1.png, d05_s02_1.png, d05_s04_1.png, d05_s06_1.png, d05_s07_1.png). Other 8 slides: 0.

CONSISTENCY NOTE: attach public/slides/_style/anchor.png as the style reference for all four.
