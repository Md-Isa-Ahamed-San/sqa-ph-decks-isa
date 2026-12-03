# Banana Pro Image Prompts — M02 V06 (Tariq and the Super-Fast Intern)

**3 images needed, for slides: s01, s02, s05 (all 3 RESTYLE, same filenames; 0 new).**
The old images (glowing cube, funnel, balance scale, laser over cards) are rejected: they show symbols, not the story. The new ones show **Tariq, a Junior QA, and his super-fast intern (the script's picture of Generative AI)** as detailed animated-series scenes.
The other 7 slides stay coded: `s03` R-C-C-F prompt lane, `s04` AC + privacy split, `s06` blind-spot 2×2, `s07` 4-step HITL lane, `s08` prompt vs raw draft, `s09` 6-case test sheet, `s10` recap. These are formulas, lists, prompt text and tables, and code shows exact text better than a picture.

Save to `public/slides/12_ai_assisted_test_case_generation_human_verification/` with the **same filenames** below. The slides being built now (`src/components/slides/deck12_ai_test_cases/`) already point at these names and place the chips where the calm zones below say. Do not move the calm zones.

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video.
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt. After `d12_s01_1.png` is accepted, attach it too, so Tariq and the intern stay identical.
3. Paste, in this order: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the **CHARACTER BLOCK** + **SHARED OBJECTS** + the slide prompt (it already contains the §10.1 block).
4. For tweaks stay in the same chat: *"keep identical style and characters, change only: …"*.
5. If the palette drifts, regenerate against `anchor.png`. Do not accept a flat icon / neon line-art frame.

## Text-in-image decision
No text inside any image. `rahim@test.com` / `Pass@123`, `5` vs `3` attempts, "Forgot Password", TC IDs and all Bangla are HTML chips. Simple symbols (red sticky flag, red circle, check, stopwatch) are fine.

## CHARACTER BLOCK (paste in every prompt with Tariq or the intern)
```
CHARACTERS (same design in every image):
- TARIQ (Junior QA, hero): mid-20s Bangladeshi man, medium-brown skin, short curly
  black hair, neat short beard, calm focused eyes, navy overshirt open over a grey
  tee, dark trousers, a plain blue lanyard ID card (blank, no text). Signature prop:
  a large magnifying glass with a cyan rim, in his hand or on his desk.
- THE INTERN (Generative AI, drawn as a character): a small friendly rounded robot
  about chest-height to Tariq, glossy white body with cyan trim, a screen face with
  two dot eyes and a happy curved smile, two quick arms, wearing a blank purple
  "intern" lanyard card (no text). Signature: speed-blur lines around its hands and
  a growing stack of paper sheets it has just written. Eager, a little over-confident.
```

## SHARED OBJECTS (paste word-for-word wherever they appear)
```
- LOGIN SCREEN (the demo app): a laptop or monitor showing a simple login page with
  only an email box, a password box and one Login button — no "Forgot Password"
  link, no readable text.
- DRAFT SHEETS: white paper test-case sheets covered in neat unreadable grey lines
  (no real letters), some with a red sticky flag when a mistake is found.
- WALL CLOCK: a round clock on the wall showing the half-hour deadline.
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

## s01 — `d12_s01_1.png` (Hook: the intern writes fast, Tariq checks) — Status: RESTYLE
- **Beat (script s1):** "Tariq একজন Junior QA, আর আজ তার হাতে মাত্র ৩০ মিনিট … এক super-fast intern, যে মাত্র ১০ সেকেন্ডে ঝকঝকে ১০টা Test Case লিখে দেয়! কিন্তু Tariq পড়ে দেখে, intern নিজের মন থেকে 'Forgot Password'-এর test লিখেছে—যা app-এ নেই!"
- **Reveal:** autoplay (step 0), both chips visible from the start.
- **Slide code calm zones (`Slide01.tsx`):** chip at (26%, 14%) ~460px over the **intern side (left)** and chip at (74%, 14%) ~460px over the **Tariq side (right)** → **top ~25% calm** full width.
```text
SUBJECT: A small QA office at night. LEFT: THE INTERN types at blazing speed on a keyboard, its arms a blur, a fan of DRAFT SHEETS shooting out of a printer and piling into a tall neat stack beside it; it beams proudly. RIGHT: Tariq stands at his desk holding one of those sheets in one hand and his cyan-rimmed magnifying glass in the other, eyebrows raised in a "wait a minute…" look; on his monitor the LOGIN SCREEN shows only email, password and Login — clearly no Forgot Password link — and the sheet he holds has a red sticky flag on it. The WALL CLOCK above the monitor shows the half-hour deadline. A warm desk lamp lights Tariq, cyan screen glow lights the intern.
COMPOSITION: Intern large in the left third, Tariq large in the right third, the paper stream linking them across the middle. The top 25% of the frame, full width, is a calm dark office wall (only the small clock may sit low in the right part of that band, not under the chip). Faces and the flagged sheet readable on a phone.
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
- **HTML overlay labels (in `Slide01.tsx`):**
  - Left chip: `AI Intern · ১০ সেকেন্ডে ১০টা Draft` / `দ্রুত লিখে দেয়, কিন্তু ভুল থাকতে পারে`
  - Right chip: `Human QA · Production-Ready` / `ভুল ধরে Login Suite ফাইনাল করা`

---

## s02 — `d12_s02_1.png` (Assistant, not Oracle: the intern drafts, Tariq decides) — Status: RESTYLE
- **Beat (script s2):** Step 1 "AI হলো আপনার fast drafting assistant … কয়েক সেকেন্ডে draft করে দেয়।" Step 2 "AI কোনো Test Oracle বা final judge না! … verify না করে সরাসরি copy-paste করলে fake test ঢুকে যাবে।"
- **Reveal:** image at step 0; left chip on step 1; right chip on step 2.
- **Slide code calm zones (`Slide02.tsx`):** chips at (25%, 9%) and (75%, 9%) → **top ~20% calm** full width.
```text
SUBJECT: One office scene in two halves split by a soft lamp-light edge. LEFT (the assistant): THE INTERN at a whiteboard-side desk, a small stopwatch floating beside it showing a tiny sliver of time, cheerfully handing over a tall fresh stack of DRAFT SHEETS with both arms, speed lines everywhere — fast and helpful. RIGHT (the judge): Tariq seated at a review desk like the person in charge, the acceptance-criteria page pinned on a board behind him, laying one draft sheet beside the LOGIN SCREEN on his monitor to compare them; in his hand an approval stamp held back, not yet pressed; a small "rejected" tray holds two sheets with red sticky flags. The intern on the left waits, hopeful, for his decision.
COMPOSITION: Two balanced halves, the intern large on the left, Tariq large on the right, the hand-over of the stack crossing the middle. The top 20% of the frame, full width, is a calm dark office wall for two HTML chips. Faces, the stamp and the flagged tray readable on a phone.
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
- **HTML overlay labels (in `Slide02.tsx`, per `VISUAL_SPEC.md`):**
  - Left chip (step 1): `Fast Drafting Assistant · ৩০টা Draft সেকেন্ডে`
  - Right chip (step 2): `Human QA = Final Judge · AI Oracle না`

---

## s05 — `d12_s05_1.png` (3 hallucinations flagged on the corkboard) — Status: RESTYLE
- **Beat (script s5):** Step 1 "Phantom UI—Login page-এ Forgot Password নেই, তবুও AI 'Click Forgot Password' লিখে দেবে।" Step 2 "Invented Rule—AC-তে `5 failed attempts`, AI লিখে দিতে পারে `3`।" Step 3 "Flawed Oracle—invalid email-এ error না দেখিয়ে AI লিখে দিল 'Page reloads silently'।"
- **Reveal:** image at step 0; one chip per step (1, 2, 3).
- **Slide code calm zones (`Slide05.tsx`, current build):** chip 1 at (27%, 15%) ~370px → **top-left calm**; chip 2 at (54%, 85%) ~410px → **bottom-center calm**; chip 3 at (80%, 15%) ~390px → **top-right calm**. (`VISUAL_SPEC.md` says "over each card"; the build staggers them. If the build agent moves the chips, re-check these zones before generating.)
```text
SUBJECT: Tariq's review corner at night. Three DRAFT SHEETS are pinned on a big corkboard in a row at mid-height: the left sheet sits next to a small printout of the LOGIN SCREEN pinned beside it (email, password, Login only, no extra link) with a red string connecting a highlighted line on the sheet to the empty spot on the screen printout where a link does not exist; the middle sheet has one line circled in red next to a pinned acceptance-criteria card with a highlighted line (the number on the sheet does not match the card, both unreadable); the right sheet has a red sticky flag beside a pinned sketch of a login form with an empty, missing error message area. Tariq stands in the left foreground holding his cyan-rimmed magnifying glass up to the left sheet, focused; THE INTERN peeks in from the right edge, looking sheepish, rubbing the back of its head.
COMPOSITION: Corkboard filling the middle band, three sheets evenly spaced and large. Calm dark wall above the left sheet and above the right sheet (top ~25% at left and right), and a calm dark band below the middle sheet (bottom ~20%, center) — keep Tariq to the far left and the intern to the far right so the bottom-center stays empty. Sheets and faces readable on a phone.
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
- **HTML overlay labels (in `Slide05.tsx`):**
  - Chip 1 (step 1): `1. Phantom UI` / `App-এ নেই ("Forgot Password")`
  - Chip 2 (step 2): `2. Invented Rule` / `AC-র সংখ্যা বদলে ফেলা (5 → 3 attempts)`
  - Chip 3 (step 3): `3. Flawed Oracle` / `ভুল Expected ("Page reloads silently")`

---

## Summary table

| Slide | Title | Filename | Status | Reveal | Calm zones |
|---|---|---|---|---|---|
| s01 | Hook: AI-Assisted Test Cases & Human Verification | `d12_s01_1.png` | RESTYLE | autoplay | top 25% full width |
| s02 | GenAI in SQA: Assistant, Not Oracle | `d12_s02_1.png` | RESTYLE | chip step 1, chip step 2 | top 20% full width |
| s05 | Spotting AI Hallucinations (3 Red Flags) | `d12_s05_1.png` | RESTYLE | chips steps 1–3 | top-left, top-right 25%; bottom-center 20% |
| s03, s04, s06–s10 | (prompt lane, rules, 2×2, HITL lane, walkthroughs, recap) | — | coded | — | — |

## Hand-back checklist
- [ ] 3 files saved with the exact names above (overwrite the old neon ones)
- [ ] Tariq identical in all 3 (curly hair, short beard, navy overshirt, cyan-rim magnifier)
- [ ] The intern identical in all 3 (white/cyan rounded robot, screen face, purple lanyard)
- [ ] The Login screen never shows a Forgot Password link
- [ ] No text, letters or numbers inside any image; calm zones empty where chips sit
