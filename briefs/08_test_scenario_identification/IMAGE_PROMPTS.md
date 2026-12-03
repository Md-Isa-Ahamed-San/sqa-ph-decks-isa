# Banana Pro Image Prompts — M02 V02 (Test Scenario Identification) · Nadia's Checkout Trip

**3 images needed, for slides: s01, s02, s03** (3 restyled, 0 new, 0 dropped).
- All three files exist but are old neon icon art (and `d08_s02_1.png` / `d08_s03_1.png` did not even match their old prompts) → **regenerate in the new style, same filenames**.
- The other 7 slides stay coded: s04 1-to-Many coupon tree (exact values), s05 4-step process lane, s06 4 lens cards, s07 granularity 3 columns (scenario wording is the lesson), s08 US-201 requirement → scenario mapping, s09 Scenario Matrix table, s10 recap.

Save to `public/slides/08_test_scenario_identification/` with the exact filenames below. Slide code does not change: overlays (Pins + bottom pills) are already placed in `%` inside each image frame (1280px wide).

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video.
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt. *(Do NOT attach Deck 03's `s16-three-amigos.png` — Deck 08's Nadia is a distinct Junior QA character with her own look so viewers don't confuse her with Deck 03's Product Owner.)*
3. Paste: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the **CHARACTER BLOCK** + the slide prompt.
4. Generate `d08_s01_1.png` first, then attach it as an extra reference for s02 and s03 so Nadia stays identical.
5. Tweaks: same chat, *"keep identical style and characters, change only: …"*. If the palette drifts, regenerate against `anchor.png`.

## Text-in-image decision
No readable text inside any image. Notebooks, sticky notes, screens and printouts show only doodles, tick boxes and soft placeholder lines. All words, IDs, prices and Bangla are HTML overlays.

## CHARACTER BLOCK (paste into every prompt with Nadia)
```
CHARACTERS (same design in every image):
- NADIA (Junior QA, hero of this video — distinct look from Deck 03 PO): early-20s
  Bangladeshi woman, warm medium-brown skin, shoulder-length straight black hair worn
  loose with one side tucked behind her ear with a small silver clip, bright curious eyes,
  no glasses. Wears a cozy teal knit cardigan over a white t-shirt, dark jeans, white
  sneakers, and a cyan QA lanyard ID card (blank, no text). Signature prop: a small open
  spiral notebook with a pen.
- NADIA'S FRIENDS (s01/s03 background only): two or three college-age friends, varied skin tones, casual travel clothes, softer and smaller than Nadia.
Friendly expressive faces, no logos on clothing.
```

## SHARED OBJECTS (reuse word for word)
- **Trip Checklist notebook:** `a small open spiral notebook with a short list of four tick-box lines, each with a tiny doodle instead of words: a bus ticket, a hotel bed, a beach umbrella with waves, a bus heading home`
- **Checkout screen:** `a dark e-commerce Checkout page: a cart row with a wireless computer mouse thumbnail, a small quantity stepper, a coupon input box with a small Apply button, an order-total row, and one big purple Place Order button; no readable text`
- **Paper trip map:** `a folded paper road map of a coastline with a dotted route and four round pins (bus stand, hotel, sea beach, bus stand again)`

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

## s01 — `d08_s01_1.png` · Status: RESTYLE (hero, right of the title column)
- **Beat (script s1):** "বের হওয়ার আগেই … আগে একটা ছোট্ট Trip Checklist বানিয়েছে: Bus ticket, Hotel check-in, Sea beach, Return bus। … আজ Nadia একজন Junior QA, আর তার হাতে এসেছে E-Commerce Checkout feature।"
- **Reveal:** autoplay (Step 0).
- **Overlay zones in code:** Pin at x 26% / y 11% (left, ~460px) and x 74% / y 11% (right, ~480px). Image frame at left 540px, top 176px.
```
SUBJECT: A two-part story scene softly divided by a doorway in the middle. LEFT HALF: Nadia's bedroom the night before the Cox's Bazar trip, a half-packed backpack, sunglasses, a sun hat and a water bottle on the bed, a framed beach-and-palm-tree poster on the wall, a warm desk lamp. NADIA sits cross-legged on the bed writing in a small open spiral notebook with a short list of four tick-box lines, each with a tiny doodle instead of words: a bus ticket, a hotel bed, a beach umbrella with waves, a bus heading home. Two friends lean over her shoulder, excited, one holding a phone. RIGHT HALF: the next scene, a calm modern office desk at night, NADIA in her teal knit cardigan and cyan QA lanyard at a monitor showing a dark e-commerce Checkout page: a cart row with a wireless computer mouse thumbnail, a small quantity stepper, a coupon input box with a small Apply button, an order-total row, and one big purple Place Order button; no readable text. Next to the keyboard, the same kind of small notebook lies open with a short tick-box list, and Nadia taps her pen on it, thinking "what do I check first?".
COMPOSITION: Nadia is the large focal figure in both halves, in the lower 75% of each half. Keep the TOP 20% calm and dark across the full width (dim bedroom ceiling left, plain office wall right) for two HTML label pins centered at 26% and 74% width; no faces in that band.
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
+ CHARACTER BLOCK.
- **HTML overlay labels (already in `Slide01.tsx`):** left `"Trip Checklist · কী কী জায়গায় যাব"` · right `"Checkout · কী কী test করব"`.

---

## s02 — `d08_s02_1.png` · Status: RESTYLE (before/after: map first vs 50 cases first)
- **Beat (script s2):** Step 1 "একটা feature-এ user কী কী কাজ করতে পারে, তার প্রতিটা high-level আইডিয়া এক লাইনে লিখে রাখাই হলো Test Scenario।" · Step 2 "সোজা ৫০টা Test Case লিখতে বসলে বড় ছবি হারায় আর জরুরি flow বাদ পড়ে। আগে ১০ মিনিটে Scenario map বানালে PO আর QA Lead এক নজরে পুরো coverage দেখে নিতে পারে।"
- **Reveal:** Step 1 left Pin, Step 2 right Pin; two summary pills sit along the bottom (one per half).
- **Overlay zones in code:** Pins at x 25% / y 10% and x 75% / y 10% (~45% wide each); bottom pills at bottom 16px, centered in each half.
```
SUBJECT: A before/after split scene in the same QA office, divided by a glass partition in the exact center. LEFT HALF "map first": NADIA stands at a whiteboard, marker in hand, smiling. The board has four small drawn zones with doodles (a shopping cart, a coupon ticket, a delivery van, a credit card), and under each zone a short neat column of one-line sticky notes. Two teammates (a Product Owner and a QA Lead, unnamed, softer and smaller in the background) look at the board and give a thumbs up; a wall clock shows only ten minutes passed. RIGHT HALF "fifty cases first": the same office at night, NADIA slumps at a desk buried behind a tall wobbly stack of printed pages and scattered sheets, eyes tired, pen in mouth. Unnoticed on the floor under her chair lies one page with a small credit-card doodle, a whole payment flow that slipped away; a soft amber desk lamp spotlights that forgotten page.
COMPOSITION: Nadia large and readable in both halves, figures between 22% and 85% of the image height. Keep the TOP 20% calm and dark across the full width (plain wall / ceiling) for two wide HTML label pins at 25% and 75%, and the BOTTOM 13% calm (dark floor / desk front) for two HTML pills, but keep the fallen credit-card page clearly visible just above that strip on the right.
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
+ CHARACTER BLOCK + attach `d08_s01_1.png`.
- **HTML overlay labels (already in `Slide02.tsx`):** Step 1 `"Test Scenario · What to test"` / `"১ লাইনের high-level map (ISTQB: Test Condition)"` · Step 2 `"Why Map First? Catch Missed Flows"` / `"সোজা ৫০ Case লিখলে বড় ছবি হারায় ও bug বাদ পড়ে"` + the two bottom pills from the slide.

---

## s03 — `d08_s03_1.png` · Status: RESTYLE (analogy: trip map vs turn-by-turn GPS)
- **Beat (script s3):** Step 1 "Test Scenario হলো Trip-এর map—এটা বলে What to test।" · Step 2 "Test Case হলো turn-by-turn GPS—এটা বলে How to test।"
- **Reveal:** Step 1 left Pin, Step 2 right Pin; two contrast pills along the bottom.
- **Overlay zones in code:** Pins at x 25% / y 10% and x 75% / y 10%; bottom pills at bottom 16px, one per half.
```
SUBJECT: Two moments of Nadia's Cox's Bazar trip, split by a bus window frame in the exact center. LEFT HALF "the map": at a roadside tea stall at dusk, NADIA and two friends lean over a wooden table with a folded paper road map of a coastline with a dotted route and four round pins (bus stand, hotel, sea beach, bus stand again); Nadia's finger rests on the beach pin, steaming tea cups and a kettle on a small stove nearby. They see the whole trip at a glance. RIGHT HALF "the GPS": inside a moving bus at night, NADIA in a window seat holds her phone up close; the phone screen shows a big turn arrow and a short stack of step rows (turn-by-turn directions, no readable text), a road and street lamps passing outside the window. She follows each step with focused eyes.
COMPOSITION: Nadia large and readable in both halves, the paper map and the phone screen are the two clear focal props, between 22% and 85% of the image height. Keep the TOP 20% calm and dark across the full width (dusk sky left, dark bus ceiling right) for two HTML label pins at 25% and 75%, and the BOTTOM 13% calm (table edge / bus seat shadow) for two HTML pills.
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
+ CHARACTER BLOCK + attach `d08_s01_1.png`.
- **HTML overlay labels (already in `Slide03.tsx`):** Step 1 `"Test Scenario · What to test"` / `"Trip-এর Map · ১ লাইন · Requirement থেকে · Fast"` · Step 2 `"Test Case · How to test"` / `"Turn-by-Turn GPS · Steps, Data, Expected Result"` + the two bottom pills from the slide.

---

## Summary

| Slide | Title | Image | Status | Reveal |
|---|---|---|---|---|
| s01 | Hook — Test Scenario Identification | `d08_s01_1.png` | RESTYLE | Autoplay |
| s02 | What is a Test Scenario & why map first | `d08_s02_1.png` | RESTYLE | Steps 1–2 |
| s03 | Test Scenario vs Test Case | `d08_s03_1.png` | RESTYLE | Steps 1–2 |
| s04–s10 | — | none (coded) | KEEP-CODED | — |

## Hand-back checklist
- [ ] 3 files saved with the exact names above in `public/slides/08_test_scenario_identification/`
- [ ] Nadia identical in all three (bun + purple headband, purple blazer over lavender tee) and matches Deck 03
- [ ] Top band and bottom strip calm in s02/s03; no readable text, no Bangla inside images
