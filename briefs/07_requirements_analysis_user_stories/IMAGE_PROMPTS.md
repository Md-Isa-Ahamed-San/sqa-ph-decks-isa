# Banana Pro Image Prompts — M02 V01 (Requirements Analysis & User Stories) · Tanvir's Login Requirement

**3 images needed, for slides: s01, s02, s06** (3 restyled, 0 new, 0 dropped).
- `d07_s01_1.png` and `d07_s02_1.png` exist but are old neon icon art → **regenerate in the new style, same filenames**.
- `d07_s06_1.png` was planned but never generated (Slide 06 shows a filename placeholder) → **generate it now**, same filename.
- The other 7 slides stay coded: s03 Functional vs Non-Functional split (exact values), s04 highlighted requirement quote + 4 lens cards, s05 User Story tree, s07 Given-When-Then lane, s08 US-101 ticket mock, s09 5 question rows, s10 recap.

Save to `public/slides/07_requirements_analysis_user_stories/` with the exact filenames below. Slide code does not change: overlays (Pins) are already placed in `%` inside each image frame.

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video (it holds style and faces best inside one thread).
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt. For images with Sabbir, also attach `public/slides/03_agile_scrum_qa_role_in_sprints/s16-three-amigos.png` as a **character reference**.
3. Paste: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the **CHARACTER BLOCK** + the slide prompt (SUBJECT, COMPOSITION, STYLE/NEGATIVE, ASPECT).
4. Generate `d07_s01_1.png` first. Once Tanvir looks right, attach it as a second reference for s02 and s06 so his face stays identical.
5. Tweaks: stay in the same chat, *"keep identical style and characters, change only: …"*. If the palette drifts, regenerate against `anchor.png`.

## Text-in-image decision
No readable text inside any image. Screens, papers and slips show only soft placeholder lines, dots and doodles. All words, numbers and Bangla are HTML overlays (Pins) that the slide already renders.

## CHARACTER BLOCK (paste into every prompt that has people)
```
CHARACTERS (same design in every image):
- TANVIR (new Junior QA, hero of this video): early-20s Bangladeshi young man, warm medium-brown skin, short neat black hair with a side part, clean-shaven friendly oval face, thick dark eyebrows, no glasses. Wears a slim navy-blue full-sleeve shirt with rolled cuffs, grey trousers, a cyan office lanyard with an ID card. Signature prop: a yellow pencil tucked behind his right ear and a small spiral notepad in his hand.
- SABBIR (Developer): tall, over-ear headphones, laptop showing abstract code brackets.
  Sabbir rule: always over-ear headphones + glasses + laptop with code brackets; never an unnamed developer.
- THE TAILOR (one-off, s01 and s06 only): kind middle-aged Bangladeshi tailor, light grey beard, white prayer cap, half-moon reading glasses on his nose, cream kurta, yellow measuring tape draped around his neck.
Skin tones varied, friendly expressive faces, no logos on clothing.
```

## SHARED OBJECTS (reuse word for word)
- **Login screen:** `a dark Login page on a monitor: a centered card with a small padlock icon on top, an email field and a password field showing only round dots, and one purple Login button; no readable text`
- **The wrong shirt:** `a loose, oversized, bright yellow half-sleeve shirt, clearly too big`
- **Requirement doc:** `a printed one-page requirement sheet with soft grey placeholder lines, no readable text`

## STYLE + NEGATIVE block (§10.1, verbatim in every prompt)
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

## s01 — `d07_s01_1.png` · Status: RESTYLE (whole-image hero, right of the title column)
- **Beat (script s1):** "দর্জি তাকে দিল ঢিলা, হলুদ, হাফ-হাতা শার্ট! … আজ Tanvir একজন নতুন Junior QA, আর তার হাতে এসেছে আমাদের Login feature-এর requirement।"
- **Reveal:** autoplay (Step 0), both Pins visible from the start.
- **Overlay zones in code:** Pin at x 26% / y 14% (left half) and x 74% / y 14% (right half), each ~35–40% of the image width. Image frame sits at left 540px, top 176px, 1280px wide.
```
SUBJECT: A two-part story scene that reads left to right like one continuous room, softly divided by a doorway frame in the middle. LEFT HALF: a small busy Bangladeshi tailor shop at evening before Eid, fabric rolls stacked on shelves, an old sewing machine under a warm hanging bulb, paper patterns pinned to the wall. TANVIR stands in front of a mirror wearing the wrong shirt (a loose, oversized, bright yellow half-sleeve shirt, clearly too big), arms out, hand slapping his forehead in shock. THE TAILOR stands beside him smiling proudly, holding up his measuring tape, sure the job is perfect. RIGHT HALF: the next scene, a calm modern office desk at night; TANVIR in his navy shirt and lanyard sits at a monitor showing a dark Login page on a monitor: a centered card with a small padlock icon on top, an email field and a password field showing only round dots, and one purple Login button; no readable text. Beside the keyboard lies a printed one-page requirement sheet with soft grey placeholder lines, no readable text, with a few lines faded and blurry as if unclear. Tanvir scratches his head, pencil behind his ear, looking puzzled at the sheet.
COMPOSITION: Tanvir is the focal figure in both halves, large and readable, standing/sitting in the lower 75% of each half. Keep the TOP 22% of the image calm and dark across the full width (dim shop ceiling on the left, dark office wall on the right) for two HTML label pins centered at 26% and 74% width. Faces must not sit in that top band. Detailed props everywhere else.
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
+ CHARACTER BLOCK (Tanvir, The Tailor).
- **HTML overlay labels (already in `Slide01.tsx`):** left `"Vague Order → ভুল শার্ট"` · right `"Unclear Requirement → ভুল Login"`.

---

## s02 — `d07_s02_1.png` · Status: RESTYLE (before/after)
- **Beat (script s2):** Step 1 "Code শুরু হওয়ার আগেই requirement doc … পড়ে বোঝা, আর কোথায় কী clear না বা বাদ পড়েছে তা বের করা" · Step 2 "Doc-এ একটা লাইন ঠিক করতে লাগে কয়েক মিনিট, কিন্তু code হয়ে গেলে fix করতে লাগে অনেক সময় আর rework।"
- **Reveal:** Step 1 shows the left Pin, Step 2 the right Pin (the image itself is visible from the start).
- **Overlay zones in code:** Pin at x 25% / y 15% (left) and x 75% / y 15% (right), each ~540px of a 1280px frame (about 42% wide).
```
SUBJECT: A before/after split scene in the same office, divided by a pillar or window frame in the exact center. LEFT HALF "early, in the morning": bright calm morning light from a window, a fresh cup of tea steaming. TANVIR sits relaxed at a tidy desk with a printed one-page requirement sheet with soft grey placeholder lines, no readable text; with his yellow pencil he circles one line and writes a small question mark beside it, a small wall clock showing only a few minutes passed. He looks confident and calm. RIGHT HALF "late, after the code is done": the same office at midnight, a messy desk lit by two monitors full of abstract tangled code lines and red error marks, crumpled paper balls, three empty coffee cups, a wall clock near midnight. SABBIR (tall, over-ear headphones, glasses, laptop showing abstract code brackets) slumps in his chair rubbing his temples, while TANVIR stands behind him holding the same requirement sheet, pointing at the circled line, both looking tired.
COMPOSITION: Tanvir large and clear in the left half; Sabbir and Tanvir large and clear in the right half; figures fill the lower 75% of each half. Keep the TOP 25% calm and dark across the full width (plain wall, dim ceiling) for two wide HTML label pins centered at 25% and 75% width. Strong mood contrast: warm calm morning left, cold stressed night right.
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
+ CHARACTER BLOCK (Tanvir, Sabbir) + attach `s16-three-amigos.png` for Sabbir's face.
- **HTML overlay labels (already in `Slide02.tsx`):** Step 1 `"Requirements Analysis · Test Basis"` / `"Doc পড়ে unclear আর missing কথা বের করা"` · Step 2 `"Shift-Left: Late Fix = Rework"` / `"Doc-এ fix কয়েক মিনিট · Code-এর পর অনেক সময়"`.

---

## s06 — `d07_s06_1.png` · Status: RESTYLE (slot exists in code; file never generated)
- **Beat (script s6):** Step 1 "User Story হলো শুধু বড় ছবি—কে, কী, কেন। এখানে exact rule থাকে না।" · Step 2 "Feature-টা কখন Done বা Pass বলা যাবে, তার exact testable checklist-টাই হলো AC।"
- **Why the tailor again:** it closes the s1 story. The shirt went wrong because Tanvir gave only the big picture; the measurement slip is the exact checklist. The overlays name the software terms.
- **Reveal:** Step 1 left Pin, Step 2 right Pin + 3 check pills along the bottom.
- **Overlay zones in code:** Pins at x 25% / y 15% and x 75% / y 15% (~540–560px wide); a row of 3 pills centered at the bottom (bottom 24px, ~70% of the width); a thin vertical divider line is drawn by code at 50%.
```
SUBJECT: The same Bangladeshi tailor shop as before, split into two moments by a wooden shelf post in the exact center. LEFT HALF "big picture only": TANVIR leans on the shop counter and shows THE TAILOR a phone with a photo of a smart Eid shirt, waving his hand in a broad "make it nice" gesture; the tailor nods vaguely, his measuring tape still hanging around his neck, nothing written down. RIGHT HALF "exact checklist": the tailor now measures Tanvir properly, measuring tape across Tanvir's shoulders, while Tanvir holds a small paper measurement slip on a clipboard with a neat column of tick boxes and little doodles (a shirt collar, a sleeve, a fabric colour swatch, a calendar page), ticking one box with his yellow pencil. A fabric swatch in calm navy blue is pinned to the slip.
COMPOSITION: Tanvir is large and readable in both halves, figures in the middle 60% of the height. Keep the TOP 25% calm and dark across the full width (dim shop ceiling, shadowed shelves) for two HTML label pins at 25% and 75% width, and keep the BOTTOM 15% calm (dark wooden counter edge / floor) for a row of three HTML pills. Leave the exact vertical center line free of important detail (a code-drawn divider sits there).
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
+ CHARACTER BLOCK (Tanvir, The Tailor) + attach `d07_s01_1.png` for both faces.
- **HTML overlay labels (already in `Slide06.tsx`):** Step 1 `"User Story · বড় ছবি"` / `"কে, কী, কেন — এখানে exact rule থাকে না"` · Step 2 `"Acceptance Criteria (AC)"` / `'কখন "Done" বা "Pass" হবে তার testable checklist'` + pills `Pass/Fail বলা যায়?` · `Negative case আছে?` · `Exact সংখ্যা আছে?`.

---

## Summary

| Slide | Title | Image | Status | Reveal |
|---|---|---|---|---|
| s01 | Hook — Requirements Analysis & User Stories | `d07_s01_1.png` | RESTYLE | Autoplay |
| s02 | Requirements Analysis & Shift-Left | `d07_s02_1.png` | RESTYLE | Steps 1–2 (left → right Pin) |
| s06 | User Story vs Acceptance Criteria | `d07_s06_1.png` | RESTYLE (first generation) | Steps 1–2 |
| s03, s04, s05, s07, s08, s09, s10 | — | none (coded) | KEEP-CODED | — |

## Hand-back checklist
- [ ] 3 files saved with the exact names above in `public/slides/07_requirements_analysis_user_stories/`
- [ ] Tanvir identical in all three (side-part hair, navy shirt, cyan lanyard, pencil behind ear)
- [ ] Sabbir in s02 has over-ear headphones + glasses + laptop
- [ ] Top band calm (and bottom strip calm in s06); no readable text, no Bangla inside images
