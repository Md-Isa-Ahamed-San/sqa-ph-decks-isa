# Guidelines — Video 03: Agile & Scrum, QA's Role in Modern Sprints

Read this before touching the deck, the script, or the images. Companion files in this folder:
`LOCKED_SCRIPT.md` (what is said) · `DECK_BRIEF.md` (slide-by-slide build plan) · `IMAGE_PROMPTS.md` (Banana Pro prompts).

## 1. Identity
- **Slug:** `03_agile_scrum_qa_role_in_sprints` (deck: `src/decks/03_agile_scrum_qa_role_in_sprints/`, slides: `src/components/slides/deck03/`, images: `public/slides/03_agile_scrum_qa_role_in_sprints/`)
- **Module 01, Video 03** — previous: Video 02 (SDLC models). Next video is **never mentioned** (rule 12).
- **Audience:** absolute beginners watching on mobile. **Voice:** natural spoken Bangla + English technical terms (not "Banglish" sentences).
- **Length target:** ~17.5 min slides + ~4–5 min interview Q&A by mouth ≈ 22 min.

## 2. The running story (do not break it)
One character, one story: **Mim, a junior QA, takes Login story LGN-12 through one 2-week sprint.**

| Name | Scrum accountability | Visual cue (keep identical across slides/images) |
|---|---|---|
| **Mim** | Developers (job title: QA) | bob haircut, round glasses, cyan hoodie, magnifier badge |
| **Nadia** | Product Owner | hair in a bun, purple blazer, tablet with a list |
| **Karim** | Scrum Master | short hair, beard, whistle + clipboard (coach) |
| **Sabbir** | Developer | tall, headphones, laptop with code brackets |
| **Tania** | Developer | curly hair, drawing tablet with a wireframe |

**Consistency rule (user request):** whenever a developer appears, he is **Sabbir = over-ear headphones (always on or around the neck), glasses, laptop with `</>`**. Never draw an unnamed "generic developer". Every image prompt with people must include the CHARACTER BLOCK from `IMAGE_PROMPTS.md`. Known gap: `s16-three-amigos.png` shows the developer without headphones — regenerate with the fix prompt in `IMAGE_PROMPTS.md` (or accept it as "a developer"; the script says "একজন Developer").

Fixed test data: `rahim@test.com` / `Pass@123`, lockout after **5** failed attempts, story **LGN-12** (AC1–AC4), bug **BUG-45** (lockout not triggering on the 5th wrong try — found Day 4, fixed Day 5). Never invent other IDs, numbers, or statistics.

## 3. Facts that must be said exactly this way
1. **QA is a job title; the Scrum accountability is Developers.** There is no "QA role" in the Scrum Guide.
2. **DoD is the official Scrum commitment** for the Increment. **DoR is NOT in the Scrum Guide** — always "many teams use it as their own practice".
3. **Three Amigos** is a team practice, not an official Scrum event. Don't cite an origin.
4. **Refinement** is an ongoing activity, not one of the formal events.
5. **Timeboxes** (8 h Planning / 4 h Review / 3 h Retro / 15 min Daily) are *maximums for a one-month sprint*; shorter sprints = shorter events.
6. **DoD example is "one example team's" list** — every team writes its own. Never show it as universal.
7. **Late bug (s20):** the team + PO decide openly (fix now / log and plan next sprint). Never say the QA decides, and never describe release as the PO's call.
8. **Alpha/Beta (s12):** say "many game teams"; sprint DoD ≠ user beta feedback.
9. "Working software over documentation" ≠ "no documentation"; Agile ≠ "no planning".
10. Hard sprint length: never extended; unfinished work returns to the Product Backlog and is *usually* re-planned.

## 4. Terminology (be consistent on slides)
- Slides: **Daily Scrum**, **Retrospective**, **Product Owner (PO)**, **Scrum Master (SM)**. Speech may say "Daily" / "Retro".
- Write "Product Owner (PO)" in full at first use, then "PO". Same for "Definition of Done (DoD)", "Acceptance Criteria (AC)".
- English technical terms stay English; explanations are Bangla.

## 5. Slide rules recap (from `AGENTS.md` — summary only)
- Every slide gets a **Visual** (AI image or coded animation). Text-only is the exception.
- 1920×1080, content inside x 100–1820 / y 72–940 (100 px bottom clearance), optically centered.
- Titles 38–42 px, body 20–24 px (never <18), Bangla `.bangla` 20–22 px / line-height 1.5, badges ≥14 px. CSS variables only, no hex.
- Animate only `opacity`/`transform` (or SVG stroke); respect `prefers-reduced-motion`.
- **Slide-first demo:** the sprint board (s21) is a coded mock — no Jira, no VS Code, **no switch-cue slides** in this video.
- **No wheel slides** here (nothing circular). If a sprint-cycle loop is ever added, ask Auto vs Step-by-Step first (rule 8).
- **Interview questions get no slides** — you cover them by mouth. Suggested three (for your own prep): *What is QA's role in Scrum? · AC vs DoD? · What is shift-left / Three Amigos?*
- End on the recap (s22). No "Next video…" anywhere, including `notes`.
- Script page (`script.ts`): only spoken words + markup; every instruction goes in `{...}`; register in `scriptRegistry`.

## 6. Before recording — [MISSING] / verify list
- [ ] Copy exact wording from **agilemanifesto.org** (s4) and **scrumguides.org** (Scrum, DoD, Increment on s5/s7/s9/s10) — current script is paraphrased.
- [ ] Confirm "seventeen people, Snowbird, Utah, 2001" (s4) on agilemanifesto.org.
- [ ] Ctrl+F "Definition of Ready" in the Scrum Guide to re-confirm s11.
- [ ] Verify timeboxes on scrumguides.org (s14).
- [ ] Style sample: none supplied; voice is the default friendly Bangla-English. Send 5–8 lines of your own speech if you want it matched.

## 7. Workflow from here (gated, per AGENTS.md)
1. ✅ Script locked. 2. ✅ Brief + prompts written (this folder).
3. **You** generate the 6 images in Banana Pro and drop them into `public/slides/03_agile_scrum_qa_role_in_sprints/` (see `IMAGE_PROMPTS.md`).
4. Claude presents the Step 2 design plan → **you approve** → Claude builds slides, `deck.ts`, `script.ts`, registers the deck.
5. Verify (`pnpm typecheck`, `pnpm lint`, 1920×1080 render check), then update `docs/PROJECT_BLUEPRINT.md` + `docs/VIDEO_PROGRESS.md`. No commit unless you ask.
