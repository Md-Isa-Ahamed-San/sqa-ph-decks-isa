# Banana Pro Image Prompts — M02 V04 (Nabila at the Roller-Coaster Gate)

**3 images needed, for slides: s01, s02, s04 (all 3 RESTYLE, same filenames; 0 new).**
The old images (neon arch, funnel, range bar) are rejected: they show symbols, not the story. The new ones show **Nabila at the theme-park roller-coaster height gate** (the script's running analogy) as detailed animated-series scenes.
The other 7 slides stay coded: `s03` 3-zone number-line bar, `s05` dual 2-Point/3-Point track, `s06` 3-step flow lane, `s07` 3 trap cards, `s08` EP+BVA matrix, `s09` test case sheet, `s10` recap grid. These are number lines, lists and tables, and code shows exact numbers better than a picture.

> Note: this deck has **no biryani analogy**. Biryani is Farhan's hook in Deck 09 (`09_writing_test_cases_...`). Deck 10's only story is Nabila's roller-coaster height gate.

Save to `public/slides/10_equivalence_partitioning_boundary_value_analysis/` with the exact filenames below (the slide code already points at them).

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video (style holds best inside one thread).
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt. After `d10_s01_1.png` is accepted, attach it too, so Nabila and the gate stay identical.
3. Paste, in this order: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the **CHARACTER BLOCK** + **SHARED OBJECTS** + the slide prompt (it already contains the §10.1 block).
4. For tweaks stay in the same chat: *"keep identical style and characters, change only: …"*.
5. If the palette drifts, regenerate against `anchor.png`. Do not accept a flat icon / neon line-art frame.

## Text-in-image decision
No text inside any image. Heights (120 cm / 190 cm), Password/Age/Amount values and all Bangla are HTML overlays in the slide code. Simple symbols (green light, red light, check, cross) are fine.

## CHARACTER BLOCK (paste in every prompt with Nabila)
```
CHARACTER (same design in every image):
- NABILA (Junior QA, hero): early-20s Bangladeshi woman, warm light-brown skin,
  shoulder-length wavy black hair in a high ponytail, round friendly face with a
  confident small smile, mustard-yellow cardigan over a white tee, dark jeans,
  white sneakers, a plain blue lanyard ID card (blank, no text). Signature prop:
  a yellow retractable measuring tape clipped to her belt. No glasses.
```
Background riders (one-off, not named): mixed ages and heights, varied skin tones, friendly faces, casual clothes, no logos.

## SHARED OBJECTS (paste word-for-word wherever they appear)
```
- HEIGHT GATE: a roller-coaster queue entrance gate made of painted steel and wood,
  with a tall measuring post beside the turnstile. The post is painted in three
  colour bands: a lower dim red band, a wide middle bright cyan band, and an upper
  dim red band, with two bold white marker lines where the bands meet. A small
  traffic light (green / red) sits on top of the turnstile. No numbers, no words.
- THEME PARK AT NIGHT: a looping roller-coaster track with string lights behind the
  gate, a Ferris wheel glowing purple in the far distance, food stalls and lamp posts.
- SIGN-UP TABLET: a tablet showing a simple sign-up form with three empty input
  boxes and one button, no readable text.
```

## STYLE + NEGATIVE block (verbatim from `DESIGN_AND_TECH_GUIDE.md` §10.1, already inside every prompt below)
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

## s01 — `d10_s01_1.png` (Hook: Nabila at the roller-coaster height gate) — Status: RESTYLE
- **Beat (script s1):** "ধরো, Nabila একটা theme park-এ roller coaster-এর gate-এ দাঁড়াল। বোর্ডে লেখা: height 120 cm থেকে 190 cm … পুরো লাইনটা ৩টা group-এ ভাগ হয়ে যায় … আসল ঝামেলা হয় ঠিক গেটের দাগে।"
- **Reveal:** autoplay (step 0), both chips visible from the start.
- **Slide code calm zones:** chip at (28%, 10%) and chip at (75%, 10%), each ~470px wide, so the **top ~22% of the frame must be calm sky** across the full width.
```text
SUBJECT: Nabila stands beside the HEIGHT GATE at a roller-coaster entrance at night, one hand resting on the measuring post and the other holding a SIGN-UP TABLET against her hip, smiling at the camera like a host. A short queue of riders waits to her left and right, clearly showing three height groups: a small child who reaches only the lower dim red band (looking disappointed, holding a balloon), two teenagers whose heads sit inside the bright cyan middle band (excited, giving a thumbs up), and one very tall man whose head goes above the upper dim red band (ducking with a sheepish grin). One child stands exactly on the lower white marker line, tiptoeing, with Nabila glancing down at the line with a "hmm, right at the edge" look. The THEME PARK AT NIGHT fills the background: coaster loops with string lights, a distant purple Ferris wheel, warm food-stall lamps.
COMPOSITION: Nabila and the gate large in the center-left, the measuring post tall and readable, the queue spread left-to-right in the middle and lower band. The top 22% of the frame is a calm dark night sky with only soft stars and faint distant lights, across the full width, for two HTML chips (left and right). Keep faces and the marker lines inside the central 90%.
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
+ CHARACTER BLOCK + SHARED OBJECTS.
- **HTML overlay labels (already in `Slide01.tsx`):**
  - Left chip: `Height Gate (120–190 cm)` / `৩টা Zone + ২টা Exact Edge`
  - Right chip: `Smart Form Testing` / `Age · Amount · Password Length`

---

## s02 — `d10_s02_1.png` (Before/After: test every value vs read the requirement) — Status: RESTYLE
- **Beat (script s2):** Step 1 "Checkout Amount 100 থেকে 5000 BDT … শুধু valid সংখ্যাই ৪,৯০১টা … Exhaustive Testing বাস্তবে অসম্ভব।" Step 2 "QA-রা code না দেখেই শুধু requirement পড়ে ৪টা Black-Box Test Design Technique use করে।"
- **Reveal:** image at step 0; left chip on step 1; bottom technique bar on step 2.
- **Slide code calm zones:** chip at (26%, 10%) ~560px wide → **top-left calm**; technique bar along the **bottom ~13%** full width → **bottom band calm**.
```text
SUBJECT: One office at night split into two halves by a soft vertical lamp-light edge, the same Nabila in both. LEFT (before): Nabila slumped at a cluttered desk late at night, an endless paper printout spilling from her laptop, over the desk and onto the floor in long curling strips covered in tiny unreadable scribbles, coffee cups piled up, a wall clock spinning, her ponytail messy, eyes tired — trying to test every single value by hand. RIGHT (after): the same Nabila fresh and calm at a tidy desk, reading one single requirement sheet with a pen, a closed sealed black box sitting on the desk beside her that she does not open (she tests from outside, without seeing the code), and a small tidy toolbox with four neat drawers next to it. A warm desk lamp lights the right side; cyan monitor glow lights the left side.
COMPOSITION: Two balanced halves, Nabila large in each, faces readable. The top-left 22% of the frame (above the left desk) is a calm dark wall for an HTML chip. The bottom 13% of the frame, full width, is a calm dark floor band for an HTML bar. Keep the paper flood and the black box in the middle band.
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
- **HTML overlay labels (already in `Slide02.tsx`):**
  - Left chip (step 1): `Exhaustive Testing = Impossible` / `Amount 100–5000 BDT: ৪,৯০১ Valid + অসীম Invalid!`
  - Bottom bar (step 2): `1. EP` · `2. BVA` (bright) · `3. Decision Table` · `4. State Transition` (dim)

---

## s04 — `d10_s04_1.png` (BVA: the bug sits right on the gate line) — Status: RESTYLE
- **Beat (script s4):** Step 1 "মাঝের 12 chars Pass করবে, কিন্তু ঠিক border-এর 8 chars—Pass@123—ভেঙে যাবে! BVA ঠিক এই edge-এ লুকানো bug ধরে।" Step 2 "BVA চলে শুধুমাত্র ordered partitions-এ।"
- **Reveal:** image at step 0; both chips on step 1; bottom rule banner on step 2.
- **Slide code calm zones:** chips at (28%, 11%) ~540px and (73%, 11%) ~520px → **top 23% calm** full width; banner along the **bottom ~13%** → **bottom band calm**.
- **Why the gate, not the password form:** the slide's chips carry the Password numbers; the picture shows the same idea in the story students already know (the edge is where the machine breaks).
```text
SUBJECT: Close-up at the HEIGHT GATE at night. On the right, a mid-height teenager stands well inside the bright cyan middle band and walks through the turnstile under a green light, happy. On the left, a boy stands exactly on the lower white marker line — he is just tall enough and should be allowed — but the turnstile wrongly stays locked and the light shows red; he looks confused. Nabila kneels beside him, pulling out her yellow measuring tape against the post with one hand and pointing at the exact white line with the other, a sharp "found it!" expression, a small cyan spotlight on the line where the mistake is. A worried ride operator behind the gate scratches his head at the control box.
COMPOSITION: The measuring post and the lower white line in the center-left, large; Nabila and the boy left of center; the happy teenager on the right. The top 23% of the frame, full width, is a calm dark night sky with faint coaster lights; the bottom 13%, full width, is a calm dark ground band. Keep all faces and the line inside the middle band.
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
+ CHARACTER BLOCK + SHARED OBJECTS.
- **HTML overlay labels (already in `Slide04.tsx`):**
  - Left chip (step 1): `Edge Bug: > 8 && < 20` / `Pass@123 (8 chars) ঠিক border-এ ভেঙে যায়!`
  - Right chip (step 1): `Middle Passes (12 chars)` / `EP pass করলেও edge-এ bug লুকিয়ে থাকে`
  - Bottom banner (step 2): `Interview Rule: BVA চলে শুধু Ordered Partitions-এ (Number, Amount, Length, Date) — Dropdown-এ শুধু EP!`
- **After the image lands:** update the `alt` text in `Slide04.tsx` (and `Slide01/02`) to describe the new scene; it still describes the old neon art.

---

## Summary table

| Slide | Title | Filename | Status | Reveal | Calm zones |
|---|---|---|---|---|---|
| s01 | Hook: EP & BVA | `d10_s01_1.png` | RESTYLE | autoplay | top 22% full width |
| s02 | Why Black-Box Test Design? | `d10_s02_1.png` | RESTYLE | chip step 1, bar step 2 | top-left 22%, bottom 13% |
| s04 | BVA: Why Bugs Hide at Edges | `d10_s04_1.png` | RESTYLE | chips step 1, banner step 2 | top 23%, bottom 13% |
| s03, s05–s10 | (number lines, flow lane, cards, tables, recap) | — | coded | — | — |

## Hand-back checklist
- [ ] 3 files saved with the exact names above (overwrite the old neon ones)
- [ ] Nabila identical in all 3 (high ponytail, mustard cardigan, yellow tape on belt, no glasses)
- [ ] The gate post shows the same three colour bands and two white lines in s01 and s04
- [ ] No text, letters or numbers inside any image
- [ ] Calm zones are empty where the chips/bars sit
