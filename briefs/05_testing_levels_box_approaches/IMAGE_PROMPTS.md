# Banana Pro Image Prompts — Video 05 (Testing Levels & Box Approaches)

**5 images needed, for slides: s01, s02, s04, s06, s07** (4 restyled, 1 new: s06). The other 8 slides stay coded (code, input/output tables, the user-journey lane, the screen + database mock, the Level × Box table, rules, recap).
Save to `public/slides/05_testing_levels_box_approaches/` with the exact filenames below. The four restyled files keep their old names, so their slide code does not change. The new s06 image needs a Step 5 layout change on Slide 06.

> Restyle (2026-12-03): the old images were neon flat-vector icons (a check block, puzzle pieces, glowing cubes on a black field). Every prompt below is a detailed 2D animated-series scene with named characters, in the §10.1 style. The overlay positions in the slide code stay the same, so each prompt names the calm zones where those labels sit.

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video.
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt. Also attach `public/slides/03_agile_scrum_qa_role_in_sprints/s16-three-amigos.png` as the **character reference** (Mim, Sabbir).
3. Paste: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the **CHARACTER BLOCK** + **SHARED OBJECTS** + the slide prompt.
4. For tweaks stay in the same chat: *"keep identical style and characters, change only: …"*.
5. If the palette drifts, regenerate against `anchor.png`.

## Text-in-image decision
No readable text inside any image. Screens, test lists and papers show abstract lines, bars, ticks and crosses only. All labels (English + Bangla) are HTML overlays, listed under each prompt.

## Character decision
The script says "Developer বলল…" and talks to "you" (the QA); it names nobody. The images show **Sabbir** as that developer and **Mim** as the QA, both from Video 03, so the course keeps one running team. The **client** in UAT is a one-off character (never named on screen). No script or code change is needed for this.

## CHARACTER BLOCK (paste in every prompt that has people; Mim and Sabbir lines copied exactly from Video 03, plus look details from the Video 03 images)
```
CHARACTERS (same design in every image, match the attached Video 03 reference):
- MIM (junior QA, hero): bob haircut, round glasses, cyan hoodie, small magnifier badge on chest.
  Look: dark brown shoulder-length bob with soft bangs, big brown eyes, warm light-brown skin, curious friendly face.
- SABBIR (Developer): tall, over-ear headphones, laptop showing abstract code brackets.
  Look: ALWAYS rectangular glasses + over-ear headphones (on ears or around neck), short dark wavy hair, warm brown skin, dark purple collared shirt.
- CLIENT (one-off, this video only, unnamed): middle-aged man, short black hair greying at the temples,
  neat moustache, warm brown skin, light-blue shirt with rolled sleeves, reading glasses in his shirt pocket,
  signature prop: a dark fountain pen.
Skin tones varied, friendly expressions, no logos on clothing.
```

## SHARED OBJECTS (keep identical wherever they appear)
```
LOGIN SCREEN (the course demo app): a light lavender card with a small purple padlock at the top,
two input bars (the second shows masked dots), one cyan Login button. No readable text on it.
(The demo account is rahim@test.com / Pass@123; it is shown only as an HTML overlay, never in the image.)
LOCKED SCREEN: the same card with a large closed padlock in the middle and a soft red banner bar under it, no text.
TEST RUNNER: a dark laptop window with a list of short abstract rows, each row ending in a small green tick.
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

## s01 — `d05_s01_1.png` (hero, story: "pass" but still broken) · Status: RESTYLE
Beat: "Developer বলল, 'আমার unit test সব pass।' কিন্তু browser-এ login কাজ করছে না!" · Reveal: autoplay
```
SUBJECT: one office at night, two neighbouring desks split by a softly lit wall pillar.
LEFT: Sabbir leans back in his chair, headphones on his neck, grinning and giving a proud thumbs-up;
his laptop shows the TEST RUNNER with every row ticked green; a desk lamp, a mug, a small plant.
RIGHT: Mim at the next desk leans toward a big monitor showing the LOGIN SCREEN in a browser window with a
red error banner and a red cross under the Login button; she looks puzzled, one hand raised as if to say
"but it does not work"; sticky notes on her monitor edge.
COMPOSITION: two halves of equal width, both characters large (head to desk), action between 28% and 95%
height. CALM ZONE: the top 28% across the whole width (dark wall and ceiling) stays plain for two overlay
labels centered at 25% and 75% width.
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
HTML overlay (already in code): left (x 25%, y 15%) "Unit test pass / Developer বলল সব ঠিক" · right (x 75%, y 15%) "Login কাজ করছে না / Browser-এ দেখা গেল"

## s02 — `d05_s02_1.png` (four levels, small to big) · Status: RESTYLE
Beat: "ছোট অংশ থেকে শুরু করে ধীরে ধীরে বড় হই … Unit, Integration, System, Acceptance" · Reveal: Steps 1–4 (one label per step), bottom line at Step 4
```
SUBJECT: A sleek dark QA studio seen from the front, showing four clearly ascending platforms rising left to right like four steps from SMALLEST to LARGEST, connected by a glowing cyan floor track underneath.
STEP 1 (far left, smallest platform): One tiny isolated glowing purple puzzle-piece block resting on a small lighted pad under a hovering magnifying glass (representing one single unit/function tested alone).
STEP 2 (mid-left, medium platform): Two glowing blocks side by side — a small Login form screen and a glowing cyan database cylinder — joined together by a thick bright glowing connector cable (two parts talking together).
STEP 3 (mid-right, large platform): A tall glowing monitor showing a complete web-app flow (Login card leading to a Dashboard page) with MIM standing calmly beside it in a natural upright pose, one hand tapping the screen like a real user.
STEP 4 (far right, biggest platform): A warm-lit meeting corner with the largest wall screen showing the finished app; the CLIENT sits comfortably in a chair facing the screen, holding his dark fountain pen over a sign-off clipboard with a green approval stamp resting beside him.
COMPOSITION: Strong, unmistakable left-to-right size progression (tiny → medium → large → biggest) across the middle band so a beginner understands small-to-big in one glance. Only two characters total (Mim at step 3, Client at step 4) in relaxed, natural upright poses with clear anatomy. CALM ZONES: keep plain dark wall space directly above each of the four ascending steps (upper-left above Step 1, above Step 2, above Step 3, top-right above Step 4) and a plain dark bottom 12% floor band — NO text, NO numbers, NO percentage pills, and NO drawn label boxes anywhere.
STYLE: detailed 2D animated-series illustration, cel-shaded with clean confident outlines and soft gradient shading, a rich lived-in scene with real props and background detail, expressive named characters with friendly faces and clear body language, cinematic warm practical lighting (lamps, screens, sunset glow) against a deep indigo-purple night palette (base #0E0920, purple #A78BFA and cyan #22D3EE accent lights, small warm amber highlights), main subject large and readable on a phone, softer background for depth, 16:9 widescreen.
NEGATIVE: no extra arms, no extra hands, no twisted neck, no duplicate characters, no text, no letters, no numbers, no percentage pills, no header bars, no label boxes, no flat icon art, no neon line-art, no photorealism, no 3D render, no watermark, no logos, no brand names, no garbled text, no Bangla text, no extra fingers, no off-model characters.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
+ CHARACTER BLOCK (Mim, Client) + SHARED OBJECTS.
HTML overlay (already in code): "Unit / একটা function" (x 11%, y 37%, Step 1) · "Integration / part জোড়া" (x 27%, y 22%, Step 2) · "System / পুরো app" (x 49%, y 29%, Step 3) · "Acceptance / client নিজে দেখে" (x 77%, y 10%, Step 4) · bottom (y 93%) "ছোট level-এ bug ধরলে কারণ খোঁজা সহজ" (Step 4)

## s04 — `d05_s04_1.png` (two parts that do not fit) · Status: RESTYLE
Beat: "Form পাঠাচ্ছে pass, কিন্তু API চাইছে password। Form একা ঠিক, API একা ঠিক … তবু login fail!" · Reveal: Step 1 (flow label), Step 2 (mismatch labels), Step 3 (stub line)
```
SUBJECT: A clear, bold visual comparison in a dark QA office at night showing two healthy components failing to connect in the middle.
LEFT SIDE: A large desktop monitor showing the LOGIN SCREEN (padlock, two input bars, cyan button, no text) with a bright glowing GREEN CHECKMARK badge floating right beside its top corner (proving the Login form works fine alone). Behind the left desk, SABBIR stands upright in a relaxed waist-up pose, one hand scratching his head in puzzlement and the other resting on the desk.
RIGHT SIDE: A sleek API server rack and glowing database cylinder stack with its own bright glowing GREEN CHECKMARK badge floating beside its top corner (proving the API & database work fine alone). Behind the right rack, MIM stands upright in a relaxed waist-up pose, holding a clipboard in one hand and calmly pointing toward the center mismatch with the other hand.
DEAD CENTER (large hero focal point): A thick purple cable from the left monitor ends in an oversized, unmistakably ROUND glowing connector plug; facing it from the right server is an oversized, unmistakably SQUARE glowing socket port. Where the round plug bumps into the square socket, bright orange-red warning sparks and a crisp glowing red X pop right between them — instantly showing "each part works alone, but the connection fails!".
COMPOSITION: Symmetrical left-to-right framing; monitor left, server right, oversized round-plug-vs-square-socket spark dead center between 24% and 66% height. Both characters stand simply waist-up behind the equipment with zero awkward crouching or overlapping limbs. CALM ZONES: keep the TOP 18% (dark ceiling) and BOTTOM 30% (dark desk/floor front) completely plain across the full width with NO text, NO numbers, NO percentage pills, and NO drawn label boxes anywhere.
STYLE: detailed 2D animated-series illustration, cel-shaded with clean confident outlines and soft gradient shading, a rich lived-in scene with real props and background detail, expressive named characters with friendly faces and clear body language, cinematic warm practical lighting (lamps, screens, sunset glow) against a deep indigo-purple night palette (base #0E0920, purple #A78BFA and cyan #22D3EE accent lights, small warm amber highlights), main subject large and readable on a phone, softer background for depth, 16:9 widescreen.
NEGATIVE: no extra arms, no extra hands, no twisted neck, no crouching tangle, no text, no letters, no numbers, no percentage pills, no header bars, no label boxes, no flat icon art, no neon line-art, no photorealism, no 3D render, no watermark, no logos, no brand names, no garbled text, no Bangla text, no extra fingers, no off-model characters.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
+ CHARACTER BLOCK (Mim, Sabbir) + SHARED OBJECTS.
HTML overlay (already in code): top (y 9%) "Login form → API → Database / part জোড়া লাগার পর কথা বলছে কি না" (Step 1) · bottom-left (x 27%, y 78%) "Login form / পাঠায় pass" · bottom-center (x 50%, y 78%) "মিলছে না" · bottom-right (x 73%, y 78%) "API / চায় password" (all Step 2) · bottom (y 92%) "Backend ready না? নকল response = stub" (Step 3)

## s06 — `d05_s06_1.png` (UAT: the client tests it himself) · Status: NEW
Beat: "Client নিজে test করে। … 'Lock message আমার customer-এর কাছে বেশি কঠিন লাগছে।' এটা bug না … change request … sign-off" · Reveal: Step 1 (left label), Step 2 (right label), Step 3 (bottom chips)
```
SUBJECT: a small meeting room with a glass wall and city lights behind. The CLIENT sits at the table in front
of a laptop showing the LOCKED SCREEN; he points at the message with his fountain pen, his face a little
unhappy, as if saying "this feels too harsh for my customers". Mim sits beside him on the left, listening
and writing a new card on her clipboard (a change request, not a bug report). On the table, a printed
sign-off sheet with a signature line waits next to a cup of tea.
COMPOSITION: Mim large at left-center, the client large at right-center, the laptop between them;
main action between 22% and 80% height.
CALM ZONES: the top 22% across the whole width (dark wall above the glass), split into a left area over Mim
and a right area over the client, and the bottom 20% across the whole width (dark table front).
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
+ CHARACTER BLOCK (Mim, Client) + SHARED OBJECTS.
HTML overlay (new, for Step 5): top-left over Mim "System test (QA) / ঠিকমতো বানানো হয়েছে?" (Step 1) · top-right over the client "UAT (Client) / আমরা যা চেয়েছিলাম, এটাই কি?" (Step 2) · bottom-left "Requirement-এ ছিল, ভুল কাজ করছে = bug" · bottom-center "নতুন চাওয়া = change request" · bottom-right "Client লিখে approval দিল = sign-off" (Step 3)

## s07 — `d05_s07_1.png` (three boxes: black, white, grey) · Status: RESTYLE
Beats: "Black box: ভেতর কিছুই দেখি না" (Step 1) · "White box: ভেতরের code পুরো দেখি" (Step 2) · "Grey box: ভেতরের কিছুটা জানি, যেমন database" (Step 3)
```
SUBJECT: A dramatic, crystal-clear visual comparison of THREE large waist-high cube machines sitting side by side on a long dark lab bench at night, designed so a student immediately sees the difference in visibility from left to right.
LEFT MACHINE (BLACK BOX — 100% Solid Opaque): A heavy matte-black solid steel cube with a purple edge rim and a small LOGIN SCREEN mounted only on the outside front; completely sealed so zero interior is visible. MIM stands calmly to the left of it, resting one hand on the small keyboard and watching ONLY the outside screen.
CENTER MACHINE (WHITE BOX — 100% Crystal-Clear Glass): A completely transparent crystal-glass cube glowing softly in bright cyan, revealing intricate glowing circuit boards, glowing branching logic pipes, and floating abstract code panels completely visible inside from every angle. SABBIR stands calmly beside it, leaning slightly forward with curious eyes peering straight into the glowing inner machinery.
RIGHT MACHINE (GREY BOX — Semi-Frosted Partial Visibility): A smoky frosted-grey translucent cube where most of the upper interior is misty and hidden, EXCEPT one crisp glowing clear peek-window cut into the lower front showing a glowing purple-cyan DATABASE cylinder stack inside, with a small LOGIN SCREEN on its front edge and a sleek magnifying glass mounted in front of the database window.
COMPOSITION: Three equal-sized large cubes cleanly spaced at left (19%), center (51%), and right (81%) along the middle band (26% to 84% height). Only two characters total (Mim cleanly at the left box, Sabbir cleanly at the middle box; no duplicate characters) in simple relaxed upright poses so the three cubes remain huge and instantly readable on a phone. CALM ZONES: keep the TOP 24% (dark ceiling) and BOTTOM 14% (dark bench front) completely plain across the full width with NO text, NO numbers, NO percentage pills, and NO drawn label boxes anywhere.
STYLE: detailed 2D animated-series illustration, cel-shaded with clean confident outlines and soft gradient shading, a rich lived-in scene with real props and background detail, expressive named characters with friendly faces and clear body language, cinematic warm practical lighting (lamps, screens, sunset glow) against a deep indigo-purple night palette (base #0E0920, purple #A78BFA and cyan #22D3EE accent lights, small warm amber highlights), main subject large and readable on a phone, softer background for depth, 16:9 widescreen.
NEGATIVE: no extra arms, no extra hands, no duplicate characters, no twisted neck, no text, no letters, no numbers, no percentage pills, no header bars, no label boxes, no flat icon art, no neon line-art, no photorealism, no 3D render, no watermark, no logos, no brand names, no garbled text, no Bangla text, no extra fingers, no off-model characters.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
+ CHARACTER BLOCK (Mim, Sabbir) + SHARED OBJECTS.
HTML overlay (already in code): left (x 19%, y 13%) "Black box / ভেতর দেখি না" (Step 1) · middle (x 51%, y 13%) "White box / পুরো code দেখি" (Step 2) · right (x 81%, y 13%) "Grey box / কিছুটা জানি" (Step 3) · bottom (y 92%) "Box মানে ভেতর কতটুকু দেখছি" (Step 3)

---

## Summary
| Slide | Title | File | Status | Characters |
|---|---|---|---|---|
| s01 | Testing Level আর Box (hero) | d05_s01_1.png | RESTYLE | Mim, Sabbir |
| s02 | ছোট থেকে বড়, ৪টা Level | d05_s02_1.png | RESTYLE | Mim, Sabbir, Client |
| s04 | Integration: জোড়ায় সমস্যা | d05_s04_1.png | RESTYLE | Mim, Sabbir |
| s06 | Acceptance: এটাই কি চেয়েছিলাম? | d05_s06_1.png | NEW | Mim, Client |
| s07 | ভেতর কতটুকু দেখি? ৩টা Box | d05_s07_1.png | RESTYLE | Mim, Sabbir |
| Other 8 slides | — | none | coded | — |

## Hand-back checklist
- [ ] 5 files saved with the exact names above (overwrite the 4 old neon versions)
- [ ] Mim and Sabbir match Video 03; Sabbir has glasses + headphones; the client looks the same in s02 and s06
- [ ] No readable text inside any image; calm zones are plain where the labels sit
- [ ] Slide 06 needs a Step 5 layout change to show `d05_s06_1.png` (today it is a coded comparison)
