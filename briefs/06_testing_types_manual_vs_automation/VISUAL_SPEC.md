# Visual Spec: V06 Testing Types & Manual vs Automation (Step 4)

Decision: **3 images needed (s01, s06, s07)**, prompts in `IMAGE_PROMPTS.md`. The other 8 slides need none (coded). Build starts after the images exist in `public/slides/06_testing_types_manual_vs_automation/`.
Colour code (theme tokens only): Functional = one accent, Non-functional = a second, reused on s02, s03, s11. Automate and Manual tags on s08 use two fixed accents.
Mobile-fill: all content blocks ≥ 80% of the free area (AGENTS rule 17); the images are ≥ 1280px wide (rule 18).

---
SLIDE 01: Hook
NEEDS IMAGE: yes (works but slow)
CORE IDEA: correct is not enough, how it works matters
VISUAL SPEC: d06_s01_1.png ≥1280px; overlay "কাজ করে ✔" over the card, "২৫ সেকেন্ড লাগে ✘" over the hourglass; HeroTitle chips fade in. Autoplay.

SLIDE 02: Functional vs Non-functional
NEEDS IMAGE: no (comparison)
CORE IDEA: what it does vs how well
VISUAL SPEC: coded. Two big panels, step 1 left, step 2 right; right panel shows a "৩ সেকেন্ড" target chip. Footer line "Level = কোথায়, Type = কী ধরনের".

SLIDE 03: Four non-functional types
NEEDS IMAGE: no (four cards)
CORE IDEA: four separate "how well" questions
VISUAL SPEC: coded. 2×2 or 4-in-a-row large cards, Lucide icon xl + one Login line each; one card per step; load/stress chip joins at step 1; "৫ tab ≠ load test" chip at step 1.

SLIDE 04: Smoke vs Sanity
NEEDS IMAGE: no (gate drawn in SVG)
CORE IDEA: two gates, each with a pass and a fail exit
VISUAL SPEC: coded. Two stacked rows, each: input chip → gate box → two labelled exits (green pass, red fail). Step 1 draws row 1, step 2 draws row 2. Bottom chip about definitions varying.

SLIDE 05: Retest vs Regression
NEEDS IMAGE: no (lane)
CORE IDEA: bug → fix → retest → regression, in that order
VISUAL SPEC: coded. 4 lane cards with arrows that draw (stroke animation); card 3 and 4 use two different accents; one card per step.

SLIDE 06: Exploratory
NEEDS IMAGE: yes (students should see "planned exploring", not random clicking)
CORE IDEA: charter + time box + notes
VISUAL SPEC: d06_s06_1.png >=1280px. Step 1 "Charter" label over the card taped on the monitor (top); Step 2 "Time box" label beside the sand timer (right); Step 3 "Notes" label under the notebook (bottom) + the two example chips (trailing space, uppercase).

SLIDE 07: Manual vs Automation
NEEDS IMAGE: yes (eye on screen vs conveyor)
CORE IDEA: human judgment vs fast repetition
VISUAL SPEC: d06_s07_1.png ≥1280px wide; step 1 reveals the left half with its overlay, step 2 the right half. Short BN strength/weakness line under each overlay label (≥ 24px).

SLIDE 08: Automate or Manual
NEEDS IMAGE: no (six rows)
CORE IDEA: repeatable + stable → automate
VISUAL SPEC: coded. 6 rows, one per step; Lucide bot (Automate) / hand (Manual) tag, one-line reason. Footer chip "Flaky test ফেলে রেখো না".

SLIDE 09: Match (1/2)
NEEDS IMAGE: no (check list)
CORE IDEA: the question decides the type
VISUAL SPEC: coded. 5 rows; each step reveals the answer chip at the right of its row (type colour).

SLIDE 10: Match (2/2)
NEEDS IMAGE: no (check list)
CORE IDEA: same Login, different question, different type
VISUAL SPEC: coded. Same layout as s09 (reuse the component).

SLIDE 11: ঝালাই
NEEDS IMAGE: no (summary)
CORE IDEA: type = the question we ask
VISUAL SPEC: coded. RecapGrid, 4 cards fade in on autoplay, punchline "Level বলে কোথায়, Type বলে কী ধরনের।" No next-video line.

---
TABLE: slide to images
s01, s06, s07: 1 image each (d06_s01_1.png, d06_s06_1.png, d06_s07_1.png). Other 8 slides: 0.

CONSISTENCY NOTE: attach public/slides/_style/anchor.png as the style reference for both.
