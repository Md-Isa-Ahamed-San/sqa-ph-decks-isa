# Visual Form Check (runs on EVERY slide)

Purpose: choose the visual form that matches the shape of the idea, so a beginner can remember it as a picture (a mind map, a path, a tree, a loop), not only as a row of cards.
Cards are the default. A special form is used only when it clearly fits AND passes the tests below. Too plain is bad. Too decorated is also bad. The goal is the right form, not the most impressive one.

Referenced from: `step_3_universal_deck_creation_prompt.md`, `step_4_visual_planner.md`, `step_5_slide_design_prompt.md`, `step_6_slide_review_prompt.md`, and `AGENTS.md` (§3 rule 20, §5).

## 1. When it runs
- Step 3: for every slide, before the archetype is chosen. Write one line in the slide block: `Form check: shape=<shape>; form=<form>; why=<reason>`. If the answer is cards, still write the line ("form=cards; why=equal independent items").
- Step 4: before deciding where images go. A form made in code is not an image.
- Step 5: build the chosen form. Do not swap it silently.
- Step 6: reviewer checks that the form matches the shape, is not decorative, and is not overloaded.
- Existing decks: audit slide by slide with the same four questions; change only slides where the answer clearly differs from what is built.

## 2. The four questions
1. **Shape.** What is the shape of this idea? Pick one: ordered steps · steps over time · repeat or return · breakdown or parts · A maps to B · two sides · amount or progress · one centre with parts · decision (yes/no, pass/fail) · equal independent items.
2. **Form.** Use the table in section 3.
3. **Four tests** (all must pass, otherwise use cards):
   - Shape match: the form shows the real structure, not just decoration.
   - Script match: the same order as the spoken script, and one reveal step per `[CLICK → step N]`.
   - Phone test: about 6 nodes or fewer, labels about 6 words or fewer, type sizes unchanged (title 38–42px, body 20–24px or larger).
   - Build test: possible with existing tokens, Lucide icons, SVG for real diagrams only, and GSAP/`.reveal`. No new pattern, no new icon pack, no hardcoded hex.
4. **Memory test.** Could a student redraw it on paper from memory? If not, it is decoration. Drop it.

## 3. Shape to form
| Shape of the idea | Form |
|---|---|
| Ordered steps, each with a note | Lane (up to 5) or zigzag path (5+) |
| Steps over time (days, sprint, phases) | Timeline with markers |
| Repeats or returns | Loop or wheel (only if it really repeats or loops back) |
| Breakdown or parts of one thing | Tree or branching diagram |
| A maps to B (requirement to test to bug) | Connector lines, or a table with links |
| Two sides | Split, before/after |
| Amount, size or progress (only numbers present in the script) | Bars or gauge |
| One central idea with parts around it | Hub and spokes (mind map) |
| Decision with outcomes | Branch or gate with labelled exits |
| Rules to remember | Checklist with tick/cross |
| Equal, independent items | Cards (default) |

## 4. Balance rules (neither too plain nor too busy)
- One special form per slide, never two.
- No more than 2 special-form slides in a row.
- Aim for about one third of content slides using a special form. Hero, recap, key-rules and interview slides stay simple.
- If the form adds nothing that cards would not show, use cards.
- Do not add elements only to make a slide look richer (extra glows, orbits, particles, decorative lines).
- The form must stay inside the safe area (x 100–1820, y 72–940) and fill about 80% of the free area (see AGENTS.md rule 17).

## 5. When the form changes the script
A new form can change what the instructor says ("বাঁ থেকে ডানে" becomes "ঘড়ির কাঁটার দিকে"). When that happens:
- Edit `briefs/<slug>/LOCKED_SCRIPT.md`, then `src/decks/<slug>/script.ts` (and the slide `notes`).
- Keep 60–110 spoken words per slide and the same facts. Do not add facts, names or numbers.
- Keep `[CLICK → step N]` (`{click}` in script.ts) equal to the slide's `stepCount`, and use `initialStep: 0` for stepped slides.
- Say what changed in one line in the reply.

## 6. Review checklist (Step 6, per slide)
- Does the form match the shape of the idea?
- Could a student redraw it?
- Is it more than one special form, or decorative?
- Does it keep the script order and the click count?
- Is it readable on a phone, and inside the safe area?
