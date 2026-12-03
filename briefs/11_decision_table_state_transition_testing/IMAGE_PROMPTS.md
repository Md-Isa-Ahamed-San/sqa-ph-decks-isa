# Banana Pro Image Prompts — M02 V05 (Sadia's Café Counter)

**2 images needed, for slides: s01, s05 (both RESTYLE, same filenames; 0 new). 1 image dropped: s02 (`d11_s02_1.png`).**
The old images (neon rule card with diamonds, circles and shields) are rejected: they show symbols, not the café. The new ones show **Sadia at the café counter and kitchen** (the script's running analogy) as detailed animated-series scenes.

- **Dropped — s02 `d11_s02_1.png`:** the slide names two app cases (Checkout `Member + Cart + Coupon`, Login `5 failed attempts → Locked`). There is no story, analogy or before/after to picture; the café is already shown in s01 and s05, and a third café scene would repeat them. A coded two-card split (Decision Table vs State Transition) teaches it better. `Slide02.tsx` must be rebuilt as coded cards before the old file is removed (not done here).
- **Stay coded:** `s03` table anatomy + `2^3 = 8`, `s04` collapsing table grid, `s06` diagram vs state table, `s07` discount decision table, `s08` order-status state diagram, `s09` technique picker cards, `s10` recap. These are tables, diagrams and lists.

Save to `public/slides/11_decision_table_state_transition_testing/` with the exact filenames below (the slide code already points at them).

## How to use (per `docs/DESIGN_AND_TECH_GUIDE.md` §10.3)
1. Open **one** Banana Pro chat for this whole video.
2. Attach `public/slides/_style/anchor.png` as the **style reference** to every prompt. After `d11_s01_1.png` is accepted, attach it too, so Sadia and the café stay identical.
3. Paste, in this order: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* + the **CHARACTER BLOCK** + **SHARED OBJECTS** + the slide prompt (it already contains the §10.1 block).
4. For tweaks stay in the same chat: *"keep identical style and characters, change only: …"*.
5. If the palette drifts, regenerate against `anchor.png`. Do not accept a flat icon / neon line-art frame.

## Text-in-image decision
No text inside any image. `500 BDT`, `20%`, state names (`Ordered → Cooking → Ready → Served`), the 4 building blocks and all Bangla are HTML (chips in s01, the right-hand column in s05). Simple symbols (a raised "stop" hand, a check, a cross) are fine.

## CHARACTER BLOCK (paste in every prompt with Sadia)
```
CHARACTER (same design in every image):
- SADIA (Junior QA, running the café billing and order desk in the story):
  early-20s Bangladeshi woman, medium-brown skin, soft lavender hijab, round face
  with bright eyes and a warm smile, teal long-sleeve shirt under a dark plum café
  apron with one front pocket. Signature prop: a small order-ticket pad with a
  pencil, always in her hand or apron pocket.
```
Customers and the barista are one-off extras (varied ages and skin tones, friendly faces, casual clothes, no logos). The barista: young man, black cap, white apron.

## SHARED OBJECTS (paste word-for-word wherever they appear)
```
- CAFÉ COUNTER: a cozy night-time café, wooden counter with a cash register,
  a glass pastry case, hanging warm pendant lamps, a chalkboard menu with only
  drawn coffee-cup doodles (no words), shelves of jars and plants behind.
- THREE COUNTER ITEMS: a purple membership card, a long paper bill/receipt, and a
  small cyan promo card — all blank, no text or numbers.
- ORDER STAGES (left to right along the kitchen pass): (1) a fresh paper order
  ticket clipped to a rail, (2) a coffee pot on a flame at the stove, (3) a
  finished cup on the pick-up shelf, (4) the cup on a customer's table.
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

## s01 — `d11_s01_1.png` (Hook: Sadia's counter rules + the coffee order that can't be cancelled) — Status: RESTYLE
- **Beat (script s1):** "Counter-এ ৩টা rule একসাথে কাজ করে: Regular Member, bill `500 BDT`-এর বেশি, Promo Card … kitchen-এ কফিটা যায় ধাপে ধাপে: `Ordered → Cooking → Ready → Served` … চুলায় চলে যাওয়ার পর … আর cancel করা যায় না।"
- **Reveal:** autoplay (step 0), both chips visible from the start.
- **Slide code calm zones:** chip at (23%, 14%) ~420px and chip at (70%, 14%) ~460px → **top ~25% calm** full width.
```text
SUBJECT: Inside the CAFÉ COUNTER at night, seen as one wide scene. LEFT half: Sadia behind the register, leaning in with a curious smile, checking the THREE COUNTER ITEMS a customer has laid out in a neat row on the counter (purple membership card, long bill, cyan promo card), her pencil hovering over her order-ticket pad as she decides the discount; a fresh coffee cup steams beside the register. RIGHT half, through an open kitchen hatch: the ORDER STAGES run left to right — a ticket on the rail, a coffee pot already on the flame with the barista stirring it, a finished cup on the pick-up shelf, and a cup on a small table. A second customer leans over the hatch at the stove stage, hand raised as if saying "cancel!", and the barista answers with a friendly but firm raised stop-hand, a small red cross glowing over the pot.
COMPOSITION: Sadia large on the left third, the order stages as a clear left-to-right line on the right two-thirds at mid height. The top 25% of the frame, full width, is a calm dark wall with only soft pendant-lamp glow, for two HTML chips. Keep the counter items and the stove stage large and readable on a phone.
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
  - Left chip: `3 Combo Rules` / `কফি ফ্রি না 20% Off?`
  - Right chip: `Order State Flow` / `Cooking-এ Cancel Blocked!`

---

## s05 — `d11_s05_1.png` (State Transition: same "Cancel", different result) — Status: RESTYLE
- **Beat (script s5):** "একই 'Cancel' কথাটা `Ordered` অবস্থায় কাজ করে, কিন্তু `Cooking` অবস্থায় কাজ করে না—কারণ system-এর behavior আগের অবস্থার ওপর depend করছে।"
- **Reveal:** image at step 0; the right-hand column (4 building blocks, then Login lock) reveals on steps 1–2 **outside** the image.
- **Slide code calm zones:** none on the image today (the 4 parts and the Login tie-in sit in a separate right column). Still keep the **top ~15% calm** so stage labels can be added later (VISUAL_SPEC lists them). The old bottom Login-lock strip is **not** in the new image — it lives in the coded right column.
```text
SUBJECT: The café kitchen pass at night, shown as a clear left-to-right journey of one coffee order through the four ORDER STAGES: (1) at the register Sadia tears up a fresh paper ticket with a smile while a customer nods — the cancel works here, a small green check glows beside the torn ticket; (2) at the stove the coffee pot is already on the flame, the same customer asks again, and the barista shows a friendly raised stop-hand, a small red cross glowing above the pot — cancel blocked; (3) the finished cup waits on the pick-up shelf under a warm lamp; (4) a happy customer at a small table lifts the cup. Thin warm floor-light strips and a cyan rail on the wall connect the four stages so students read it as one path from left to right.
COMPOSITION: Four stages spaced evenly across the middle band, each large and readable on a phone, Sadia and the ticket large at stage 1, the stove and stop-hand clearly the second focal point. The top 15% of the frame is a calm dark wall with soft lamp glow. Leave generous dark floor at the bottom.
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
- **HTML overlay labels (coded right column in `Slide05.tsx`; optional stage labels later):**
  - Step 1 card: `4 Building Blocks` — `State` · `Input / Event` · `Transition` · `Output`
  - Step 2 card: `Login Lock Tie-In` — `১–৪ বার ভুল password → Active থাকে। 5th failed attempt → Locked (6th ঠিক password-ও ঢুকতে দেয় না!)`
  - Optional stage labels (top band): `Ordered · Cancel OK` · `Cooking · Cancel Blocked!` · `Ready` · `Served`

---

## Summary table

| Slide | Title | Filename | Status | Reveal | Calm zones |
|---|---|---|---|---|---|
| s01 | Hook: Decision Table & State Transition | `d11_s01_1.png` | RESTYLE | autoplay | top 25% full width |
| s02 | Why Single-Field Testing Isn't Enough | `d11_s02_1.png` | DROP → coded 2 cards | — | — |
| s05 | State Transition Basics | `d11_s05_1.png` | RESTYLE | image step 0, right column steps 1–2 | top 15% |
| s03, s04, s06–s10 | (tables, diagrams, cards, recap) | — | coded | — | — |

## Hand-back checklist
- [ ] 2 files saved with the exact names above (overwrite the old neon ones)
- [ ] Sadia identical in both (lavender hijab, plum apron, teal shirt, ticket pad)
- [ ] Order stages appear in the same order and look in s01 and s05
- [ ] No text, letters or numbers inside any image
- [ ] Before deleting `d11_s02_1.png`, `Slide02.tsx` is rebuilt as coded cards
