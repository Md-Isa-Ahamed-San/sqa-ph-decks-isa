# Banana Pro Image Prompts — Video 03 (Mim's First Sprint)

Six images: **s01, s06, s09, s12, s15, s16.** Everything else in this deck is a coded animation.
Save to `public/slides/03_agile_scrum_qa_role_in_sprints/` using the exact filenames below.

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video (it holds style best inside a thread).
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt.
3. Paste: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the **CHARACTER BLOCK** (below) + the slide prompt.
4. For tweaks stay in the same chat: *"keep identical style and characters, change only: …"*.
5. If the palette drifts, regenerate against `anchor.png`.

## Text-in-image decision
Your preference allows baked-in text, but this video uses **no text inside any image**: Bangla glyphs are unreliable in image models, and names/labels as HTML overlays stay crisp and editable. Symbols (check ✓, cross ✘, lock, clock, dots) are fine. The slide code overlays names, roles and Bangla lines. If you want a whole-slide image with English-only words baked in, tell me which slide and I'll rewrite that prompt.

## CHARACTER BLOCK (paste in every prompt that has people — keeps Mim & team identical)
```
CHARACTERS (flat vector, simple rounded faces, same design in every image):
- MIM (junior QA, hero): bob haircut, round glasses, cyan hoodie, small magnifier badge on chest.
- NADIA (Product Owner): hair in a bun, purple blazer, carries a tablet showing an abstract list of bars.
- KARIM (Scrum Master): short hair, short beard, whistle on a lanyard, holds a clipboard (coach feel).
- SABBIR (Developer): tall, over-ear headphones, laptop showing abstract code brackets.
- TANIA (Developer): curly hair, drawing tablet showing an abstract wireframe of boxes.
Skin tones varied, friendly expressions, no logos on clothing.
```

## STYLE + NEGATIVE block (append to EVERY prompt, verbatim — §10.1)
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

## s01 — `s01-mim-first-day.png` (whole-slide hero)
Story beat: Mim's first day; the team builds a Login page; "when does Mim test?"
```
SUBJECT: Mim (junior QA) sitting at a laptop on her first day, looking curious and slightly nervous. On the laptop screen, an abstract Login form: two empty input bars, one button and a small padlock icon. Behind her, Sabbir and Tania work at a long table, Nadia stands at a board with an abstract list. A small glowing sun/clock icon above hints at the start of a new day.
COMPOSITION: Mim left of center as the single focal point, the glowing Login form large and clear to her right, team softly in the background at reduced opacity. Empty dark band across the top third for the HTML title and a clear bottom strip for the subtitle. Safe area: keep all key art inside the central 90%.
```
+ CHARACTER BLOCK + STYLE/NEGATIVE block.
Overlay in code: title "Mim's First Sprint", Bangla subtitle, name chip "Mim · Junior QA".

## s06 — `s06-three-hats-team.png`
Story beat: the Scrum Team — three accountabilities.
```
SUBJECT: The five team members arranged in three clear groups, left to right. Group 1: Nadia holding her tablet, a purple flag/compass icon floating above her (what to build). Group 2: Karim with whistle and clipboard, a small shield/broom icon above him (removes blockers, coach not boss). Group 3: Sabbir, Tania and Mim standing together, all wearing the same cyan band or a shared floating "gear + code bracket" icon above them (builds the product); Mim is clearly in this group, magnifier badge visible.
COMPOSITION: three evenly spaced groups on one horizontal line in the lower-middle, thin glowing divider lines between groups, a clean empty strip above each group for HTML role tags (Product Owner / Scrum Master / Developers). Mim must visibly belong to group 3.
```
+ CHARACTER BLOCK + STYLE/NEGATIVE.
Overlay: role names, "Nadia / Karim / Sabbir / Tania / Mim", and on the last step "QA = job title, Developers = Scrum accountability".

## s09 — `s09-three-meanings-of-done.png`
Story beat: three people, three meanings of "done".
```
SUBJECT: Three characters in a friendly disagreement, each with a speech bubble containing only symbols. Left: Sabbir with a bubble showing a code-bracket icon and a check mark. Center: Nadia with a bubble showing an eye icon with a diagonal slash (has not seen it). Right: Mim with a bubble showing a magnifier and an empty checklist with no ticks. Between and above them, a faint glowing empty clipboard checklist hovering, waiting to settle the argument.
COMPOSITION: three characters in a shallow arc, bubbles at equal height, the empty clipboard centered above them as the visual "answer", dark empty space around bubbles so HTML text can replace/overlay the bubbles per step.
```
+ CHARACTER BLOCK + STYLE/NEGATIVE.
Overlay: the three spoken lines (Bangla) appear as bubble text, then the words "Definition of Done" over the clipboard.

## s12 — `s12-game-build-stages.png`
Story beat: sprint DoD vs closed alpha/beta with real players (Daily login reward game story).
```
SUBJECT: A left-to-right path for a mobile game feature. Far left: a small repeating loop of three tiny circles (sprints) next to a phone showing a calendar with a gift box icon (a "daily login reward"). Middle: a gate where a small group of real players and one streamer with a camera/headset try the phone (closed alpha). Right: a larger crowd of players around bigger phones (beta). From the player groups, thin cyan arrows curve back to a stack of cards (the product backlog) at the bottom-left, showing feedback returning.
COMPOSITION: one wide horizontal path across the middle, three clear zones (sprint loop / alpha / beta), the return arrows forming a gentle arc below, ample empty top band for HTML stage labels. No characters from the main cast needed.
```
+ STYLE/NEGATIVE (no CHARACTER BLOCK needed).
Overlay: "Sprint DoD", "Closed alpha", "Beta", "Product Backlog", and the step-3 line "DoD = sprint work done; Beta = how users feel".

## s15 — `s15-house-inspector.png`
Story beat: shift-left — inspect each room as it's finished, not the whole house at the end.
```
SUBJECT: A cutaway of a small house built room by room in a row. The first room on the left is finished: wiring lines and plumbing pipes visible in the walls, a cyan check mark beside it, and an inspector with a clipboard (wearing a hard hat, simple friendly design) examining it. The next rooms are partly built, drawn as outlines with small construction cranes. On the far right, a very faint ghosted full house with a small red warning triangle, representing the old "inspect everything at the end" way.
COMPOSITION: houses/rooms across the middle in one horizontal row, the inspector clearly at the leftmost room, empty space above for an HTML "shift-left" arrow that animates leftward, and below for labels. Keep the ghosted old-way house low contrast.
```
+ STYLE/NEGATIVE (inspector is a one-off character; no CHARACTER BLOCK).
Overlay: "shift-left" arrow, "Inspect early" / "Inspect only at the end".

## s16 — `s16-three-amigos.png`
Story beat: Three Amigos — PO/BA + Developer + QA question the story before any code.
```
SUBJECT: Three people sitting around a small round table with an abstract story card in the center: Nadia (PO side), Sabbir (Developer) and Mim (QA, asking). Above Mim, three small question bubbles containing only symbols: (1) a padlock with five small dots, (2) a clock, (3) a key. Nadia is nodding, Sabbir is taking notes on his laptop. No code is on screen yet — only the story card glows.
COMPOSITION: triangular seating around the table, the glowing story card exactly centered, Mim's three bubbles fanned above her at the right, plenty of empty dark space on the left/top for HTML question text revealed per step.
```
+ CHARACTER BLOCK + STYLE/NEGATIVE.
Overlay: three questions (Bangla, from `LOCKED_SCRIPT.md` s16), then arrow "→ Acceptance Criteria".

---

## Review result (6/6 generated, all accepted, renamed into this folder)
One optional fix — **s16** developer lacks Sabbir's headphones. Attach the current `s16-three-amigos.png` in the same chat and send:
```
Keep identical style, composition, bubbles and story card. Change only: the developer in the middle must be SABBIR — add over-ear headphones around his neck, keep his glasses and laptop.
```
**Sabbir rule for all future images:** headphones + glasses + laptop with `</>`, always; never an unnamed developer.

## Hand-back checklist
- [ ] 6 files saved with the exact names above in `public/slides/03_agile_scrum_qa_role_in_sprints/`
- [ ] Mim looks the same in s01 / s06 / s09 / s16 (glasses, cyan hoodie, magnifier badge)
- [ ] No text/letters/numbers inside any image
- [ ] Told Claude "images ready" → then Claude presents the Step 2 design plan for approval
