# Banana Pro Image Prompts — Video 04 (STLC, Test Deliverables & Basic Test Planning)

**Four images needed: s01, s03, s06, s13.** The other 20 slides need no image (definitions, lists, tables, bug-report text, UI mocks, all coded).
Save to `public/slides/04_stlc_test_deliverables_basic_test_planning/` using the exact filenames below.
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

## s01 — `d04_s01_1.png` (hero, before/after)
Beat: "তুমি যদি শুধু app খুলে click করতে থাকো, তাহলে কী হবে?" · Reveal: autoplay
```
SUBJECT: a split scene on one dark field. Left half: a simple laptop surrounded by scattered cursor arrows pointing in random directions, with one small question-mark shape floating above it. Right half: the same laptop with one clean, connected path of six dots running through it from left to right.
COMPOSITION: two laptops side by side, equal size, a thin vertical divider in the middle, wide empty space above both halves for HTML labels.
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE, thin consistent line weight, soft outer glow, generous negative space, clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark, no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
HTML overlay: left "এলোমেলো click / Random clicking" · right "STLC / ধাপে ধাপে process"

## s03 — `d04_s03_1.png` (process: two lanes at the same time)
Beat: "Developer-রা যখন Login feature বানায়, QA তখন একই সময়ে STLC চালায়" · Reveal: Step 2
```
SUBJECT: two parallel horizontal tracks one above the other. The top track is a long line of five connected blocks. The bottom track is a line of six small connected dots running alongside it and starting and ending within the same width.
COMPOSITION: both tracks centered, equal left and right margins, a faint vertical dotted line crossing both to suggest "at the same time", wide empty space above each track for HTML labels.
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE, thin consistent line weight, soft outer glow, generous negative space, clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark, no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
HTML overlay: top "SDLC: Requirement → Design → Code → Test → Release" · bottom "STLC (testing-এর ভেতরের process)" · "একই সময়ে / At the same time"

## s06 — `d04_s06_1.png` (process that loops back)
Beat: "Requirement বদলালে QA আগের phase-এ ফিরে যায়" · Reveal: autoplay
```
SUBJECT: a line of six small dots from left to right, with one curved arrow looping from a later dot back to an earlier dot, and a small flag on each of the first three dots to show an early start.
COMPOSITION: the dot line centered, the loop arrow arching above it, wide empty space above and below for HTML labels.
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE, thin consistent line weight, soft outer glow, generous negative space, clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark, no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
HTML overlay: arrow "Requirement বদলালে আগের phase-এ ফেরা / Loop back" · flags "Phase 1–3 code-এর আগেই শুরু / Early start"

## s13 — `d04_s13_1.png` (analogy: gate before, gate after)
Beats: "Entry criteria পূরণ না হলে শুরু করা উচিত না" (Step 1) · "Exit criteria পূরণ হলে শেষ ধরা যায়" (Step 2)
```
SUBJECT: one wide path running left to right through two plain gates. The left gate is closed with a small checklist shape beside it. The right gate is open with a small checklist shape beside it. A short work block sits on the path between the two gates.
COMPOSITION: path centered, left gate at about one-third, right gate at about two-thirds, equal margins, wide empty space above each gate for HTML labels.
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE, thin consistent line weight, soft outer glow, generous negative space, clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark, no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
HTML overlay: left gate "Entry criteria: শুরুর আগের gate" (Step 1) · right gate "Exit criteria: শেষ ধরার gate" (Step 2) · middle "কাজ / Work"

---

| Slide | Images | File |
|---|---|---|
| s01 | 1 | d04_s01_1.png |
| s03 | 1 | d04_s03_1.png |
| s06 | 1 | d04_s06_1.png |
| s13 | 1 | d04_s13_1.png |
| Other 20 slides | 0 | none (coded) |
