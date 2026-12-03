# Banana Pro Image Prompts — Video 06 (Testing Types & Manual vs Automation)

**3 images needed, for slides: s01, s06, s07** (2 restyled, 1 new: s06). The other 8 slides stay coded (the functional vs non-functional split, the four type cards, the Smoke/Sanity gate, the Retest/Regression lane, the Automate-or-Manual cards, the two practice rounds, recap).
Save to `public/slides/06_testing_types_manual_vs_automation/` with the exact filenames below. The two restyled files keep their old names, so their slide code does not change. The new s06 image needs a Step 5 layout change on Slide 06.

> Restyle (2026-12-03): the old images were neon flat-vector icons (a login card + hourglass, an eye + conveyor belt on a black field). Every prompt below is a detailed 2D animated-series scene with named characters, in the §10.1 style. The overlay positions in the slide code stay the same, so each prompt names the calm zones where those labels sit.

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video.
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt. Also attach `public/slides/03_agile_scrum_qa_role_in_sprints/s16-three-amigos.png` as the **character reference** (Mim, Sabbir).
3. Paste: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the **CHARACTER BLOCK** + **SHARED OBJECTS** + the slide prompt.
4. For tweaks stay in the same chat: *"keep identical style and characters, change only: …"*.
5. If the palette drifts, regenerate against `anchor.png`.

## Text-in-image decision
No readable text inside any image. Screens, notes and cards show abstract lines, bars, ticks and crosses only. Numbers (২৫ সেকেন্ড, ৩০ মিনিট) and all labels are HTML overlays.

## Character decision
The script says "Developer বলল…" and talks to "you" (the QA); it names nobody. The images show **Sabbir** as that developer and **Mim** as the QA, both from Video 03, so the course keeps one running team. No script or code change is needed for this.

## CHARACTER BLOCK (paste in every prompt that has people; lines copied exactly from Video 03, plus look details from the Video 03 images)
```
CHARACTERS (same design in every image, match the attached Video 03 reference):
- MIM (junior QA, hero): bob haircut, round glasses, cyan hoodie, small magnifier badge on chest.
  Look: dark brown shoulder-length bob with soft bangs, big brown eyes, warm light-brown skin, curious friendly face.
- SABBIR (Developer): tall, over-ear headphones, laptop showing abstract code brackets.
  Look: ALWAYS rectangular glasses + over-ear headphones (on ears or around neck), short dark wavy hair, warm brown skin, dark purple collared shirt.
Skin tones varied, friendly expressions, no logos on clothing.
```

## SHARED OBJECTS (keep identical wherever they appear)
```
LOGIN SCREEN (the course demo app): a light lavender card with a small purple padlock at the top,
two input bars (the second shows masked dots), one cyan Login button. No readable text on it.
(The demo account is rahim@test.com / Pass@123; it is shown only as an HTML overlay, never in the image.)
LOADING DASHBOARD: the same app window after login, mostly empty grey placeholder blocks, a spinner and a
thin progress bar filled only at its very start.
```

## STYLE + NEGATIVE block (§10.1, verbatim; already pasted into each prompt below)
```
STYLE: detailed 2D animated-series illustration, cel-shaded with clean confident
outlines and soft gradient shading, a rich lived-in scene with real props and
background detail, expressive named characters with friendly faces and clear body
language, cinematic warm practical lighting (lamps, screens, sunset glow) against a
deep indigo-purple night palette (base #0E0920, purple #A78BFA and cyan #22D3EE
accent lights, small warm amber highlights), main subject large and readable on a
phone, softer background for depth, 16:9 widescreen.
NEGATIVE: no flat icon art, no neon line-art, no abstract geometric symbols as the
main subject, no photorealism, no 3D render, no watermark, no logos, no brand names,
no garbled or misspelled text, no Bangla text, no extra fingers, no off-model characters.
```

---

## s01 — `d06_s01_1.png` (hook: works, but slow) · Status: RESTYLE
Beat: "Login তো কাজ করছে, কিন্তু খুলতে লাগল পঁচিশ সেকেন্ড! … user কি এতক্ষণ বসে থাকবে?" · Reveal: autoplay
```
SUBJECT: the QA corner of the office at night. In the left half, Sabbir sits at his desk in the background
with headphones on, turning round with a confident thumbs-up ("Login works"); his laptop shows abstract code
brackets and a green tick. In the center-right, large in the foreground, Mim sits at her laptop which shows
the LOADING DASHBOARD just after logging in; she rests her chin on her hand, bored and waiting, drumming
her fingers; her tea has gone cold (no steam). On the wall at the right, a big round office clock with a
long red second hand, slightly motion-blurred to show time passing.
COMPOSITION: Mim and her laptop are the focal subject (center-right, head to desk), Sabbir smaller at left
around 30% width, the clock at about 73% width; main action between 16% and 100% height.
CALM ZONE: the top 16% across the whole width (dark wall and ceiling), for two short labels at about 30% and
73% width.
STYLE: detailed 2D animated-series illustration, cel-shaded with clean confident
outlines and soft gradient shading, a rich lived-in scene with real props and
background detail, expressive named characters with friendly faces and clear body
language, cinematic warm practical lighting (lamps, screens, sunset glow) against a
deep indigo-purple night palette (base #0E0920, purple #A78BFA and cyan #22D3EE
accent lights, small warm amber highlights), main subject large and readable on a
phone, softer background for depth, 16:9 widescreen.
NEGATIVE: no flat icon art, no neon line-art, no abstract geometric symbols as the
main subject, no photorealism, no 3D render, no watermark, no logos, no brand names,
no garbled or misspelled text, no Bangla text, no extra fingers, no off-model characters.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
+ CHARACTER BLOCK (Mim, Sabbir) + SHARED OBJECTS.
HTML overlay (already in code): x 30%, y 7% "কাজ করে" · x 73%, y 5% "২৫ সেকেন্ড লাগে"

## s06 — `d06_s06_1.png` (exploratory = planned exploring) · Status: NEW
Beat: "এটা যা খুশি click করা না। এটা plan করে ঘুরে দেখা। … Charter … Time box … Notes" · Reveal: Step 1 (Charter), Step 2 (Time box), Step 3 (Notes + example chips)
```
SUBJECT: Mim at her desk on an exploring session with the Login page, focused and curious, a pen tucked
behind her ear, typing into the email field of the LOGIN SCREEN on her monitor. Three props make the plan
visible: (1) one index card taped to the top edge of her monitor, with a single short abstract line on it
(her one-line goal); (2) a sand timer standing on the desk at her right, sand running, about half done;
(3) an open notebook in front of her keyboard filled with handwritten abstract lines, small arrows and
little sketches of the login box, a few lines circled. A desk lamp, a plant and a mug complete the desk.
COMPOSITION: Mim large at left-center; the taped card high on the monitor at about 40% width; the sand timer
at about 78% width; the notebook low at about 55% width; main action between 18% and 82% height.
CALM ZONES: the top 18% across the whole width (dark wall, above the card), a dark wall patch at the right
above the sand timer (about 70–100% width, 18–45% height), and the bottom 18% across the whole width
(dark desk front, under the notebook).
STYLE: detailed 2D animated-series illustration, cel-shaded with clean confident
outlines and soft gradient shading, a rich lived-in scene with real props and
background detail, expressive named characters with friendly faces and clear body
language, cinematic warm practical lighting (lamps, screens, sunset glow) against a
deep indigo-purple night palette (base #0E0920, purple #A78BFA and cyan #22D3EE
accent lights, small warm amber highlights), main subject large and readable on a
phone, softer background for depth, 16:9 widescreen.
NEGATIVE: no flat icon art, no neon line-art, no abstract geometric symbols as the
main subject, no photorealism, no 3D render, no watermark, no logos, no brand names,
no garbled or misspelled text, no Bangla text, no extra fingers, no off-model characters.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
+ CHARACTER BLOCK (Mim) + SHARED OBJECTS.
HTML overlay (new, for Step 5): top, over the taped card "Charter / এক লাইনে goal: অদ্ভুত input দিয়ে Login দেখব" (Step 1) · right, above the sand timer "Time box / ধরো ৩০ মিনিট" (Step 2) · bottom, under the notebook "Notes / কী করলাম, কী দেখলাম" + chips "email-এর শেষে space?" · "Uppercase email?" · "Requirement-এ না থাকলে bug না, BA/PO-কে question" (Step 3)

## s07 — `d06_s07_1.png` (manual judgment vs automation repetition) · Status: RESTYLE
Beats: "Manual: মানুষ নিজের হাতে চালায় … চোখে দেখে বুঝতে হয়" (Step 1) · "Automation: tool বা script নিজে নিজে test চালায় … UI বদলালে script ভেঙে যায়" (Step 2)
```
SUBJECT: two halves of the same QA room, split by a softly lit wall pillar.
LEFT (manual): Mim leans close to her monitor showing the LOGIN SCREEN with a red error banner under the
password field, one finger touching the screen and the other hand on her chin, thinking hard whether the
message is clear; a sticky note and a pencil beside her.
RIGHT (automation): a big monitor shows a grid of six small browser windows, each running the same LOGIN
SCREEN check by itself; five windows show a green tick and one shows a red cross where its button has moved
(the UI changed and the script broke). A laptop below it shows scrolling abstract script lines. Mim sits back
relaxed in front of it with a cup of tea, watching, not clicking.
COMPOSITION: two halves of equal width, Mim large in each half; main action between 24% and 78% height.
CALM ZONES: the top 24% across the whole width (dark wall), and the bottom 22% across the whole width
(dark desk front), each split into a left and a right area.
STYLE: detailed 2D animated-series illustration, cel-shaded with clean confident
outlines and soft gradient shading, a rich lived-in scene with real props and
background detail, expressive named characters with friendly faces and clear body
language, cinematic warm practical lighting (lamps, screens, sunset glow) against a
deep indigo-purple night palette (base #0E0920, purple #A78BFA and cyan #22D3EE
accent lights, small warm amber highlights), main subject large and readable on a
phone, softer background for depth, 16:9 widescreen.
NEGATIVE: no flat icon art, no neon line-art, no abstract geometric symbols as the
main subject, no photorealism, no 3D render, no watermark, no logos, no brand names,
no garbled or misspelled text, no Bangla text, no extra fingers, no off-model characters.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
+ CHARACTER BLOCK (Mim) + SHARED OBJECTS.
HTML overlay (already in code): left top (x 25%, y 13%) "Manual / দেখে আর বোঝে" (Step 1) · left bottom (x 25%, y 88%) "বারবার করা ধীর / নতুন feature, usability-তে সেরা" (Step 1) · right top (x 75%, y 13%) "Automation / একই check বারবার" (Step 2) · right bottom (x 75%, y 88%) "UI বদলালে script ভাঙে / maintenance খরচ আছে" (Step 2)

---

## Summary
| Slide | Title | File | Status | Characters |
|---|---|---|---|---|
| s01 | Hook: কাজ করে, কিন্তু slow | d06_s01_1.png | RESTYLE | Mim, Sabbir |
| s06 | Exploratory = plan করে ঘুরে দেখা | d06_s06_1.png | NEW | Mim |
| s07 | মানুষ না tool? | d06_s07_1.png | RESTYLE | Mim |
| Other 8 slides | — | none | coded | — |

## Hand-back checklist
- [ ] 3 files saved with the exact names above (overwrite the 2 old neon versions)
- [ ] Mim and Sabbir match Video 03; Sabbir has glasses + headphones
- [ ] No readable text or numbers inside any image; calm zones are plain where the labels sit
- [ ] Slide 06 needs a Step 5 layout change to show `d06_s06_1.png` (today it is three coded cards)
