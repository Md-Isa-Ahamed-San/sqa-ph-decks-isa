# Banana Pro Image Prompts — Video 04 (STLC, Test Deliverables & Basic Test Planning)

**4 images needed, for slides: s01, s03, s06, s13** (4 restyled, 0 new). The other 19 slides stay coded (definitions, lists, the phase wheel, tables, bug-report text, UI mocks, recap).
Save to `public/slides/04_stlc_test_deliverables_basic_test_planning/` with the **exact same filenames** as today; the slide code does not change.

> Restyle (2026-12-03): the old images were neon flat-vector icons (laptops with cursors, dot lines, gates on a black field). Every prompt below is a detailed 2D animated-series scene with named characters, in the §10.1 style. The overlay positions in the slide code stay the same, so each prompt names the calm zones where those labels sit.

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video (it holds style best inside a thread).
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt. Also attach `public/slides/03_agile_scrum_qa_role_in_sprints/s16-three-amigos.png` as the **character reference** (Mim, Sabbir, Nadia).
3. Paste: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the **CHARACTER BLOCK** + **SHARED OBJECTS** + the slide prompt.
4. For tweaks stay in the same chat: *"keep identical style and characters, change only: …"*.
5. If the palette drifts, regenerate against `anchor.png`.

## Text-in-image decision
No readable text inside any image. Screens, cards and checklists show abstract lines and bars only. All labels (English + Bangla) are HTML overlays, listed under each prompt.

## Character decision
The script talks to "you" (the junior QA) and names nobody. To keep the course's one running story, the images show **Mim** (the junior QA from Video 03) as that QA, with **Sabbir** and **Nadia** from the same team. Names never appear on these slides, so no script or code change is needed.

## CHARACTER BLOCK (paste in every prompt that has people; lines copied exactly from Video 03, plus look details from the Video 03 images)
```
CHARACTERS (same design in every image, match the attached Video 03 reference):
- MIM (junior QA, hero): bob haircut, round glasses, cyan hoodie, small magnifier badge on chest.
  Look: dark brown shoulder-length bob with soft bangs, big brown eyes, warm light-brown skin, curious friendly face.
- SABBIR (Developer): tall, over-ear headphones, laptop showing abstract code brackets.
  Look: ALWAYS rectangular glasses + over-ear headphones (on ears or around neck), short dark wavy hair, warm brown skin, dark purple collared shirt.
- NADIA (Product Owner): hair in a bun, purple blazer, carries a tablet showing an abstract list of bars.
  Look: dark curly hair in a high bun with a thin headband, light-brown skin, lavender t-shirt under the blazer.
Skin tones varied, friendly expressions, no logos on clothing.
```

## SHARED OBJECTS (keep identical wherever they appear)
```
LOGIN SCREEN (the course demo app): a light lavender card with a small purple padlock at the top,
two input bars (the second shows masked dots), one cyan Login button. No readable text on it.
(The demo account is rahim@test.com / Pass@123; it is shown only as an HTML overlay, never in the image.)
STLC BOARD: a wall corkboard with six columns of paper cards pinned left to right (one column per phase),
cards are blank with abstract lines only.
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

## s01 — `d04_s01_1.png` (hero, before/after) · Status: RESTYLE
Beat: "তুমি যদি শুধু app খুলে click করতে থাকো, তাহলে কী হবে? … এই সমস্যার solution হলো STLC" · Reveal: autoplay
```
SUBJECT: a before/after of the same QA desk at night, split down the middle by a wall pillar.
LEFT (before): Mim hunched at her laptop clicking around the Login screen with no plan, hair a bit messy,
worried face, one hand on the mouse and the other scratching her head; the desk is a mess of crumpled
sticky notes, an empty coffee mug and a loose pile of papers; the wall clock behind her shows it is very late.
RIGHT (after): the same desk, tidy and calm; Mim sits upright and smiling, ticking a clipboard checklist
with a pen; behind her the STLC BOARD hangs on the wall with six neat columns of pinned cards, joined by a red
string from left to right; a warm desk lamp lights her work and the Login screen glows on her laptop.
COMPOSITION: two halves of equal width, Mim large in each half (head and shoulders to desk level),
action sits in the upper 75% of the frame. CALM ZONE: the bottom 20% across the whole width (dark desk
front) stays plain for two overlay labels centered at 25% and 75% width. Keep all key art inside the
central 92%.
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
HTML overlay (already in code): left (x 25%, y 90%) "এলোমেলো click / Random clicking" · right (x 75%, y 90%) "STLC / ধাপে ধাপে process"

## s03 — `d04_s03_1.png` (process: two lanes at the same time) · Status: RESTYLE
Beat: "Developer-রা যখন Login feature বানায়, QA তখন একই সময়ে STLC চালায়" · Reveal: Step 1 (SDLC label), Step 2 (STLC + CI/CD labels)
```
SUBJECT: a cutaway of a small two-floor office at night, like a doll-house view.
UPPER FLOOR: Sabbir at his desk building the Login feature: laptop with abstract code brackets, a second
monitor showing the Login screen half-built (wireframe boxes being filled in), sticky notes on the wall.
LOWER FLOOR: at the same moment Mim runs her own testing work: she pins a new card onto the STLC BOARD
while her laptop shows the same Login screen next to an open notebook of test cases.
A round wall clock on each floor shows exactly the same time, so it is clear both happen together.
COMPOSITION: two floors stacked, each floor a wide horizontal band with the character large on the left
half and their screens and props on the right half. CALM ZONES: the top 17% (dark roof and night sky),
a thick dark floor slab between the floors from about 43% to 57% height, and the bottom 15% (dark ground).
These three bands stay plain for full-width overlay labels.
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
HTML overlay (already in code): top band (y 9%) "SDLC: Requirement → Design → Code → Test → Release / software বানানোর পুরো process" (Step 1) · middle slab (y 50%) "STLC: testing-এর ভেতরের process / একই সময়ে চলে" (Step 2) · bottom band (y 91%) "CI/CD-র মতো: stage + gate + output / STLC-তে: phase + Entry/Exit gate + Deliverable" (Step 2)

## s06 — `d04_s06_1.png` (process that loops back) · Status: RESTYLE
Beat: "Requirement বদলালে QA আগের phase-এ ফিরে যায় … প্রথম তিনটা phase code লেখার আগেই শুরু হতে পারে" · Reveal: autoplay
```
SUBJECT: A clean wide view of a calm QA team room at night in front of a large horizontal 6-column wall corkboard (the STLC BOARD, columns 1 to 6 left to right, filled with neat blank lined sticky cards). Columns 1, 2, and 3 on the left already have colorful cards pinned, while a bold glowing cyan yarn/string arrow arches cleanly over the top of the board from Column 5 back to Column 1 (showing a loop back to an earlier phase). LEFT-CENTER: MIM stands naturally in a simple three-quarter view facing the board; her right hand gently pins a fresh bright-cyan card onto Column 1, while her left hand rests naturally by her side holding a pen. RIGHT: NADIA (Product Owner) stands relaxed in a simple three-quarter view facing left toward the board, smiling kindly while holding her tablet comfortably with both hands against her chest. FAR LEFT corner: a small unoccupied developer desk with an open laptop showing only a blank dark screen with a single faint `{ }` cursor (showing coding has not started yet). Warm hanging ceiling lamps and a potted plant complete the room.
COMPOSITION: The wide 6-column corkboard spans the middle band (22% to 66% height) with the glowing cyan curved return-arrow clearly visible along its upper edge. Mim stands cleanly at left-center and Nadia stands cleanly at right-center in relaxed upright poses with clear, natural anatomy. CALM ZONES: keep the TOP 18% (dark ceiling) and BOTTOM 30% (dark floor) completely plain across the full width with NO text, NO numbers, NO percentage pills, and NO drawn label boxes anywhere.
STYLE: detailed 2D animated-series illustration, cel-shaded with clean confident outlines and soft gradient shading, a rich lived-in scene with real props and background detail, expressive named characters with friendly faces and clear body language, cinematic warm practical lighting (lamps, screens, sunset glow) against a deep indigo-purple night palette (base #0E0920, purple #A78BFA and cyan #22D3EE accent lights, small warm amber highlights), main subject large and readable on a phone, softer background for depth, 16:9 widescreen.
NEGATIVE: no extra arms, no extra hands, no twisted neck, no backwards head, no awkward overlapping limbs, no text, no letters, no numbers, no percentage pills, no header bars, no label boxes, no flat icon art, no neon line-art, no photorealism, no 3D render, no watermark, no logos, no brand names, no garbled text, no Bangla text, no extra fingers, no off-model characters.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
+ CHARACTER BLOCK (Mim, Nadia) + SHARED OBJECTS.
HTML overlay (already in code): top (y 9%) "Requirement বদলালে আগের phase-এ ফেরা / Loop back" · bottom-left (x 25%, y 80%) "Phase 1–3 code-এর আগেই শুরু / Early start" · bottom-right (x 75%, y 80%) "নাম আর সংখ্যা আলাদা / কেউ ৬টা, কেউ ৭টা; আমরা common ৬টা" · bottom (y 94%) "Agile-এ প্রতি sprint-এ ছোট আকারে ঘুরে আসে"

## s13 — `d04_s13_1.png` (analogy: gate before, gate after) · Status: RESTYLE
Beats: "Entry criteria … না মিললে phase বা testing শুরু করা ঠিক না" (Step 1) · "Exit criteria … মিললে phase শেষ ধরা যায়" (Step 2)
```
SUBJECT: a cutaway of an office corridor with a glass-walled test room in the middle.
LEFT: the entry door of the test room is closed, a small red lamp glows above it, and a clipboard checklist
hangs on the door with four boxes, only some ticked. Mim stands in front of it, reading the checklist with
one finger on it before she goes in.
MIDDLE: through the glass wall, the test room: a desk with a laptop showing the Login screen, a chair,
a lamp, a mug (the work happens here).
RIGHT: the exit door stands open, a small green lamp glows above it, its clipboard has all four boxes
ticked, and beside it a small table holds a neat finished report folder.
COMPOSITION: wide symmetric view, left door at about 25% width, test room centered, right door at about
75% width, Mim large at the left door. Main action between 24% and 76% height.
CALM ZONES: the top 22% (dark ceiling) above each door, the bottom 22% (dark floor) under each door, and a
small plain patch in the center at about 66–78% height (the dark desk front) for a short "Work" tag.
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
HTML overlay (already in code): left top (x 25%, y 14%) "Entry criteria / শুরুর আগের gate" (Step 1) · left bottom (x 25%, y 84%) "না মিললে শুরু করা ঠিক না / না থাকলে ভাঙা build, unclear requirement" (Step 1) · right top (x 75%, y 14%) "Exit criteria / শেষ ধরার gate" (Step 2) · right bottom (x 75%, y 84%) "মিললে phase শেষ ধরা যায় / না থাকলে উত্তর হয় opinion, proof না" (Step 2) · center (x 50%, y 72%) "কাজ / Work"

---

## Summary
| Slide | Title | File | Status | Characters |
|---|---|---|---|---|
| s01 | STLC (hero) | d04_s01_1.png | RESTYLE | Mim |
| s03 | SDLC vs STLC | d04_s03_1.png | RESTYLE | Mim, Sabbir |
| s06 | STLC কঠোর linear নয় | d04_s06_1.png | RESTYLE | Mim, Nadia, Sabbir |
| s13 | Entry আর Exit criteria | d04_s13_1.png | RESTYLE | Mim |
| Other 19 slides | — | none | coded | — |

## Hand-back checklist
- [ ] 4 files saved with the exact names above (overwrite the old neon versions)
- [ ] Mim looks the same as in Video 03 (bob, round glasses, cyan hoodie, magnifier badge); Sabbir has glasses + headphones
- [ ] No readable text inside any image; calm zones are plain where the labels sit
