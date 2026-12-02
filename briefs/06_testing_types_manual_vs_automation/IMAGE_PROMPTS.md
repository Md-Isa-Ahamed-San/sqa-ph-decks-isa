# Banana Pro Image Prompts — Video 06 (Testing Types & Manual vs Automation)

**DRAFT: based on the proposed 11-slide plan, not yet approved. Two images needed: s01, s07.** The other 9 slides need no image (split, gate, lane, cards and recap are all coded).
Save to `public/slides/06_testing_types_manual_vs_automation/` using the exact filenames below.
Build (Step 5) starts only after these two files are in that folder.

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video.
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt.
3. Paste: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the slide prompt below.
4. For tweaks stay in the same chat: *"keep identical style, change only: …"*.
5. If the palette drifts, regenerate against `anchor.png`.

## Text-in-image decision
No text inside any image. Labels (English and Bangla) are HTML overlays, listed under each prompt. No real people; shapes only.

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

## s01 — `d06_s01_1.png` (hook: works, but slow)
Beat: "Login কাজ করে, কিন্তু খুলতে ২৫ সেকেন্ড লাগে" · Reveal: autoplay
```
SUBJECT: one simple login-card shape (a rounded rectangle with two input-bar shapes and a button shape) on the left, a small glowing check-mark shape on its top corner. On the right, a very large hourglass shape, most of the sand still in the top half. Under the card, a long thin progress bar that is filled only at its very start.
COMPOSITION: card and hourglass at the same height, the progress bar running under both, equal left and right margins, wide empty space above both objects for HTML labels.
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE, thin consistent line weight, soft outer glow, generous negative space, clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark, no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
HTML overlay: card "কাজ করে ✔" · hourglass "২৫ সেকেন্ড লাগে ✘" · title chips (3 agenda chips) fade in over it

## s07 — `d06_s07_1.png` (manual judgment vs automation repetition)
Beats: "Manual: মানুষ দেখে, বোঝে" (Step 1) · "Automation: একই check বারবার, দ্রুত" (Step 2) · Reveal: Steps 1–2 (left half, then right half)
```
SUBJECT: a scene split into two halves by a thin vertical divider. Left half: a simple screen shape with a large eye shape in front of it and a small spark shape near the screen edge, calm and singular. Right half: a horizontal conveyor belt carrying five identical small boxes in a row, passing through a small gate-shaped scanner that projects a thin beam, a tiny check-mark shape above the last box.
COMPOSITION: two halves of equal size, the screen and eye on the left and the conveyor on the right at the same height, wide empty space above both halves for HTML labels.
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background #0E0920, primary accent purple #A78BFA, secondary cyan #22D3EE, thin consistent line weight, soft outer glow, generous negative space, clean geometric shapes, centered composition, 16:9 widescreen.
NEGATIVE: no text, no letters, no numbers, no labels, no logos, no watermark, no photorealism, no 3D render, no clutter, no busy background, no gradients banding.
ASPECT: 16:9 widescreen (1920×1080 framing)
```
HTML overlay: left "Manual: দেখে আর বোঝে" (Step 1) · right "Automation: একই check বারবার" (Step 2)

---

| Slide | Images | File |
|---|---|---|
| s01 | 1 | d06_s01_1.png |
| s07 | 1 | d06_s07_1.png |
| Other 9 slides | 0 | none (coded) |
