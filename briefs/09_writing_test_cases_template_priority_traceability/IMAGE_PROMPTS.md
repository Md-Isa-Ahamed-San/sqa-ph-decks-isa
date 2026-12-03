# Banana Pro Image Prompts — M02 V03 (Writing Test Cases: Template, Priority & Traceability) · Farhan's Recipe Card

**2 images needed, for slides: s01, s02** (2 restyled, 0 new, 0 dropped).
- `d09_s01_1.png` and `d09_s02_1.png` exist but are old neon icon art → **regenerate in the new style, same filenames**.
- `d09_s04_1.png` is no longer needed: s04 was already converted to a coded Positive/Negative Login comparison (see `PIPELINE_LOG.md`); its exact values (`Pass@123`, `Wrong@123`, messages) are the lesson. `_unused/Neon Shield Validation Interface.png` stays archived.
- The other 9 slides stay coded: s03 annotated `TC-LOG-03` blueprint, s04 Positive vs Negative split, s05 best-practice cards, s06 Priority matrix, s07 maintenance cards, s08 RTM mapping, s09/s10 Google Sheets tables, s11 recap.

Save to `public/slides/09_writing_test_cases_template_priority_traceability/` with the exact filenames below. Slide code does not change: overlays are already placed in `%` inside each 1280px image frame.

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video.
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt (its kitchen is a good match for the biryani scene).
3. Paste: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the **CHARACTER BLOCK** + the slide prompt.
4. Generate `d09_s01_1.png` first, then attach it as an extra reference for s02 so Farhan stays identical.
5. Tweaks: same chat, *"keep identical style and characters, change only: …"*. If the palette drifts, regenerate against `anchor.png`.

## Text-in-image decision
No readable text inside any image. Notes, cards and screens show only scribbles, tick boxes and soft placeholder lines. All words, IDs and Bangla are HTML overlays.

## CHARACTER BLOCK (paste into every prompt with people)
```
CHARACTERS (same design in every image):
- FARHAN (new Junior QA, hero of this video): early-20s Bangladeshi young man, deep warm brown skin, short curly black hair, round friendly face with a neat short beard, no glasses. Wears a maroon hoodie over a white t-shirt, dark jeans, a cyan office lanyard with an ID card. Signature prop: a cream index card (his "recipe card") with a blue pen clipped to it, kept in his hoodie pocket or in his hand.
- LITTLE BROTHER (Farhan's, unnamed) (one-off, s01 left half only): about 12 years old, messy black hair, orange t-shirt, a kitchen apron that is far too big for him.
- THE NEXT-DAY QA TEAMMATE (one-off, s02 only, same person in both halves): young woman, shoulder-length straight black hair, olive-green cardigan, a mug in hand.
Friendly expressive faces, no logos on clothing.
```

## SHARED OBJECTS (reuse word for word)
- **Vague note:** `a small yellow sticky note with only one short scribbled line on it`
- **Recipe-style test case card:** `a clean printed test-case card split into three clear horizontal zones (a header strip with a small tag, a middle block of numbered step lines, and a bottom strip with a single check box), placeholder lines only, no readable text`
- **Login screen:** `a dark Login page on a monitor: a centered card with a small padlock icon on top, an email field and a password field showing only round dots, and one purple Login button; no readable text`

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

## s01 — `d09_s01_1.png` · Status: RESTYLE (hero, right of the title column)
- **Beat (script s1):** "বিকেলে এসে দেখে লবণ বেশি, চাল আধাসিদ্ধ! … আজ Farhan একজন Junior QA; তার Senior ছুটিতে যাচ্ছে, আর Farhan-কে দিয়ে গেছে Login আর Registration test করতে।"
- **Reveal:** autoplay (Step 0).
- **Overlay zones in code:** Pin at x 26% / y 11% (left, ~470px) and x 74% / y 11% (right, ~470px). Image frame at left 540px, top 176px.
```
SUBJECT: A two-part story scene softly divided by a kitchen doorway in the middle. LEFT HALF: a small Bangladeshi home kitchen in the late afternoon, a gas stove with a big open biryani pot, the rice clearly half-cooked and lumpy, a salt jar tipped over with salt spilled on the counter, spice tins open everywhere. FARHAN has just come home (backpack still on one shoulder) and tastes a spoonful, face scrunched at the salty taste. Farhan's LITTLE BROTHER in an oversized apron, holds up a small yellow sticky note with only one short scribbled line on it, shrugging with a confused, guilty grin. RIGHT HALF: the next scene, Farhan's office desk at night; FARHAN sits at a monitor showing a dark Login page on a monitor: a centered card with a small padlock icon on top, an email field and a password field showing only round dots, and one purple Login button; no readable text. In his hand he holds a clean printed test-case card split into three clear horizontal zones (a header strip with a small tag, a middle block of numbered step lines, and a bottom strip with a single check box), placeholder lines only, no readable text. Behind him, his Senior's empty chair with a small rolling suitcase and a travel neck pillow beside it, showing the Senior has left on holiday.
COMPOSITION: Farhan is the large focal figure in both halves, in the lower 75% of each half. Keep the TOP 20% calm and dark across the full width (kitchen ceiling with a single hanging bulb at the very edge, plain office wall) for two HTML label pins centered at 26% and 74% width; no faces in that band.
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
+ CHARACTER BLOCK (Farhan, Little Brother).
- **HTML overlay labels (already in `Slide01.tsx`):** left `"Exact Recipe Card · কতটুকু মশলা, কোন ধাপ"` · right `"Test Case Blueprint · Login ও Registration"`.

---

## s02 — `d09_s02_1.png` · Status: RESTYLE (before/after: 1-line note vs 3-zone test case)
- **Beat (script s2):** Step 1 "Farhan যদি শুধু এক লাইনে লেখে 'Login ঠিক আছে', তাহলে পরদিন অন্য কোনো QA বুঝতেই পারবে না কোন email দেবে বা কী দেখলে Pass বলবে।" · Step 2 "একটা standard Test Case-এ থাকে তিনটা clear zone: Identity, Setup ও Execution, Verification।"
- **Reveal:** Step 1 left Pin, Step 2 right Pin; two pills along the bottom (one per half).
- **Overlay zones in code:** Pins at x 25% / y 8% and x 75% / y 8% (~45% wide each); bottom pills at bottom 16px, centered in each half.
```
SUBJECT: A before/after split of the same desk the next morning, divided by a monitor stand / pillar in the exact center. LEFT HALF "one-line note": THE NEXT-DAY QA TEAMMATE sits at Farhan's desk, holding a small yellow sticky note with only one short scribbled line on it up to her face, the other hand frozen over the mouse, a big confused frown; the monitor in front of her shows a dark Login page on a monitor: a centered card with a small padlock icon on top, an email field and a password field showing only round dots, and one purple Login button; no readable text. Floating faint question marks drawn as small chalky doodles around her head. RIGHT HALF "three-zone test case": the same teammate, now relaxed and smiling, follows a clean printed test-case card split into three clear horizontal zones (a header strip with a small tag, a middle block of numbered step lines, and a bottom strip with a single check box), placeholder lines only, no readable text, propped on a small stand, her finger on the middle step block, ticking the bottom check box with a pen; FARHAN leans in from the side giving a proud thumbs up.
COMPOSITION: The teammate is large and readable in both halves, figures between 20% and 86% of the image height; the sticky note (left) and the three-zone card (right) are the two clear focal props, big enough to read on a phone. Keep the TOP 18% calm and dark across the full width for two wide HTML label pins at 25% and 75%, and the BOTTOM 13% calm (dark desk front) for two HTML pills.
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
+ CHARACTER BLOCK (Farhan, teammate) + attach `d09_s01_1.png`.
- **HTML overlay labels (already in `Slide02.tsx`):** Step 1 `"Vague 1-Line Note · Avoid"` / `"Login ঠিক আছে" — অন্য QA চালাতে পারে না` · Step 2 `"3-Zone Standard Blueprint"` / `"Identity · Setup & Execution · Verification"` + the two bottom pills from the slide.

---

## Summary

| Slide | Title | Image | Status | Reveal |
|---|---|---|---|---|
| s01 | Hook — Writing Test Cases | `d09_s01_1.png` | RESTYLE | Autoplay |
| s02 | What's inside a Test Case | `d09_s02_1.png` | RESTYLE | Steps 1–2 |
| s04 | Positive vs Negative | none (`d09_s04_1.png` retired earlier) | KEEP-CODED | — |
| s03, s05–s11 | — | none (coded) | KEEP-CODED | — |

## Hand-back checklist
- [ ] 2 files saved with the exact names above in `public/slides/09_writing_test_cases_template_priority_traceability/`
- [ ] Farhan identical in both (curly hair, short beard, maroon hoodie, cyan lanyard, cream index card)
- [ ] Top band and bottom strip calm in s02; no readable text, no Bangla inside images
