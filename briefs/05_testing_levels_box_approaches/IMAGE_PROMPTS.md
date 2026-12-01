# Banana Pro Image Prompts — Video 05 (Testing Levels & Box Approaches)

**Four images needed: s01, s02, s04, s07.** The other 9 slides need no image (tables, code, journey cards, recap, all coded).
Save to `public/slides/05_testing_levels_box_approaches/` using the exact filenames below.
Build (Step 5) starts only after these four files are in that folder.

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video.
2. Attach `public/slides/_style/anchor.png` (already exists) as the **style reference** to every prompt.
3. Paste: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the slide prompt below.
4. For tweaks stay in the same chat: *"keep identical style, change only: …"*.
5. If the palette drifts, regenerate against `anchor.png`.

## Text-in-image decision
No text inside any image. Labels (English and Bangla) are HTML overlays, listed under each prompt. No characters in this deck.

## STYLE + NEGATIVE block (already included in each prompt, verbatim from §10.1)
```
STYLE: flat minimal vector illustration, modern tech-editorial look,
dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE,
thin consistent line weight, soft outer glow, generous negative space,
clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark,
no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```

---

## s01 — `d05_s01_1.png` (hero, story: "pass" but still broken)
Beat: "Developer বলল unit test pass, কিন্তু browser-এ login কাজ করছে না" · Reveal: autoplay
```
SUBJECT: a split scene on one dark field. Left half: a single small glowing square block with a check-mark shape on it, floating alone. Right half: a simple browser window shape with a padlock shape and a small cross shape on it, slightly dimmed.
COMPOSITION: two halves of equal size, a thin vertical divider in the middle, the small block on the left and the browser window on the right at the same height, wide empty space above both halves for HTML labels.
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE, thin consistent line weight, soft outer glow, generous negative space, clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark, no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
HTML overlay: left "Unit test pass ✔" · right "Browser-এ login কাজ করছে না ✘"

## s02 — `d05_s02_1.png` (four sizes, small to big)
Beat: "ছোট অংশ থেকে ধীরে ধীরে বড়" · Reveal: Steps 1–4 (one block lights up per step)
```
SUBJECT: four shapes in a row from left to right, each larger than the one before: a tiny square, then two small squares joined by a line, then a medium rounded rectangle containing several small squares, then a large rounded rectangle containing a medium rounded rectangle and a small person-shaped figure outside it looking in.
COMPOSITION: the four shapes sit on one shared baseline, evenly spaced, equal left and right margins, a thin arrow running along the bottom from left to right, wide empty space above each shape for HTML labels.
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE, thin consistent line weight, soft outer glow, generous negative space, clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark, no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
HTML overlay: "Unit" · "Integration" · "System" · "Acceptance" · bottom arrow "ছোট → বড়"

## s04 — `d05_s04_1.png` (two parts that do not fit)
Beat: "Form একা ঠিক, API একা ঠিক, জোড়ায় ভুল" · Reveal: Step 2 (the mismatch)
```
SUBJECT: two jigsaw-style pieces facing each other with a small visible gap, the left piece with a round tab and the right piece with a square notch so they cannot connect, a small spark shape in the gap. A thin line runs from the left piece far to the left and from the right piece far to the right, like a path through them.
COMPOSITION: the two pieces centered with equal margins, the connecting path across the full width, wide empty space above each piece for HTML labels.
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE, thin consistent line weight, soft outer glow, generous negative space, clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark, no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
HTML overlay: left piece "Login form: পাঠায় pass" · right piece "API: চায় password" · gap "মিলছে না ✘"

## s07 — `d05_s07_1.png` (three boxes: black, white, grey)
Beats: "Black box: কিছুই দেখি না" (Step 1) · "White box: পুরো code দেখি" (Step 2) · "Grey box: কিছুটা দেখি" (Step 3)
```
SUBJECT: three cubes in a row. The left cube is solid and opaque, completely dark. The middle cube is fully transparent, drawn as clear outlines with a few small code-like line shapes visible inside. The right cube is half transparent, with only the lower half showing a small database cylinder shape inside.
COMPOSITION: three cubes equal size, evenly spaced, centered, equal margins, on one baseline, wide empty space above each cube for HTML labels.
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE, thin consistent line weight, soft outer glow, generous negative space, clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark, no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
HTML overlay: left "Black box: ভেতর দেখি না" (Step 1) · middle "White box: পুরো code দেখি" (Step 2) · right "Grey box: কিছুটা জানি" (Step 3)

---

| Slide | Images | File |
|---|---|---|
| s01 | 1 | d05_s01_1.png |
| s02 | 1 | d05_s02_1.png |
| s04 | 1 | d05_s04_1.png |
| s07 | 1 | d05_s07_1.png |
| Other 9 slides | 0 | none (coded) |
