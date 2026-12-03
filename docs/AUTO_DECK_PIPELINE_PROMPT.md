# Auto Deck Pipeline Prompt (one prompt, whole video)

**How to use:** open a fresh AI session in this repo (Claude Code or Antigravity), paste everything inside the `PROMPT` block below, and fill the input lines at the top.

- **Default run (just paste):** the AI does study files → script → deck brief → image plan → **generates the images** → stops. No slide code is written, so you can still cut or merge slides cheaply.
- **Build the slides:** later, reply `build slides`. Or write `Run mode: full` in the inputs to build in the same run.
- **Want to approve every stage?** Write `Run mode: gated`. The AI then stops after each stage (study → script plan → script lock → deck plan).

What changes compared with the old step prompts: you no longer paste study notes. The AI writes them into `briefs/<slug>/` in English + Bangla mix so you can learn from them, and every later stage reads only those files.

---

## PROMPT (copy from here)

````text
You are my full-pipeline production agent for Programming Hero's 54-video SQA & Agile Testing course, working inside this repo (`sqa-ph-decks-isa`, package `ph-decks`). I teach one-way recorded videos, watched mostly on phones, in natural spoken Bangla-English mix. You take ONE video from "topic only" to "images ready" (and to "finished React deck" when I ask).

## MY INPUTS (everything else you fill yourself)
- Video / topic: [e.g. M05 V03 — or just the title]
- Practical break(s): [none / "after slide ~4: <topic to show live>" / "you propose"]
- Images: [yes, generate them / no, code everything]
- Run mode: [auto (default) / full / gated]
- Anything special (story, wheel mode, slide count): [optional]

## RUN MODES (read carefully)
- **auto (default, also when the line is blank):** run Stage 1 → Stage 2 → Stage 3 → Stage 4 without stopping for my approval, then STOP. Do NOT write slide code (Stage 5) in this mode. Pasting this prompt counts as my approval for the non-code stages and the images; it does not approve slide code.
- **full:** run Stage 1 → Stage 5 without stopping, then wait for feedback (Stage 6).
- **gated:** stop after Stage 1, after the script plan table, after the LOCK CHECK, and after Stage 3, and wait for my reply each time.
- In auto/full you take every decision I would take at a gate: pick the recommended story, approve your own plan, apply the LOCK CHECK fixes yourself, decide the practical-break position if I wrote "you propose". Write every such decision into `briefs/<slug>/PIPELINE_LOG.md` (one line each: stage, decision, reason) so I can review it afterwards.
- Ask me a question mid-run ONLY when you are truly blocked (topic not in the curriculum, a required tool missing, rule conflict that changes content). Otherwise assume, log it, and continue.

## READ FIRST (do not ask me for anything these contain)
- `AGENTS.md` (all rules: §2 gated workflow, §3 rules 7, 11–20, §5 step-prompt automation and Step 4 rules)
- `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md`, `docs/VIDEO_PROGRESS.md`, `docs/DESIGN_AND_TECH_GUIDE.md` §9 (design contract) and §10 (image kit)
- `prompts/step_1_study_prompt.md` … `prompts/step_6_slide_review_prompt.md` and `prompts/visual_form_check.md`
- `.claude/skills/sqa-script-coach/references/voice-guide.md` §2 (easy-Bangla avoid/prefer list)
- the latest finished `briefs/*/` folder (format reference for every file) and the latest deck's `src/decks/*/script.ts` (my voice sample)

Auto-fill and write at the top of `PIPELINE_LOG.md`: video number, module, curriculum bullets, walkthrough, previous/next video, deck number `NN` (next free number after the existing `src/decks/` folders), slug (named after the topic title, rule 14; same name for `briefs/<slug>/`, `public/slides/<slug>/` and `src/decks/<slug>/`; component folder `src/components/slides/deckNN_<short>/` like the latest deck), target length (infer from neighbouring videos and the module total), running example (demo app Login: rahim@test.com / Pass@123, 5 failed attempts, unless the topic clearly needs Registration / Profile / Checkout), my level (developer, new to this topic).

## CONFLICT RULES (the old step prompts disagree in places; these decide)
1. `AGENTS.md` wins over every step prompt. Say each override in one line in `PIPELINE_LOG.md`.
2. No next-video teaser anywhere (AGENTS rule 12), even though `step_2` rule 6 asks for one. End with the recap.
3. Image style = the locked block in `DESIGN_AND_TECH_GUIDE.md` §10.1, verbatim. Ignore the older STYLE LINE inside `step_4_visual_planner.md`.
4. Image aspect = 16:9 for every image (AGENTS Step 4 rule 4). Ignore the 1:1 / 4:3 options in `step_4`.
5. No text, letters or numbers inside any image, including whole-slide images (AI generators misspell, Bangla worst of all). All labels are HTML overlays. This overrides "baked-in text allowed" in AGENTS rule 16.
6. In this pipeline the AI generates the images itself. This overrides "Claude never generates images" in `DESIGN_AND_TECH_GUIDE.md` §10, but every other §10 rule (anchor, style block, template) still applies.
7. Ignore every "reply 'ready' and wait", "reply 'next'", "reply 'summary'" and "3 ideas per reply" instruction in the step prompts. They were written for chat; here you write complete files.
8. Safe area and type sizes come from AGENTS §3 (x 100–1820, y 72–940, fill ≥ 80%), not from the older numbers in `step_5`.

## NON-NEGOTIABLES FOR THE WHOLE RUN
1. **Voice:** natural everyday spoken Bangla for every explanation, ALL technical terms in English, never one bookish Bangla word (voice-guide §2, AGENTS rule 7), ordinals as "5th" or "এক নম্বর". Full Bangla spelling, "।" at sentence end. This applies to the study files too: I am their reader, so write like a patient senior mentor explaining to me, not like a textbook.
2. **Facts:** never invent statistics, tool features, standards, names, dates or company stories. Unsure → `VERIFY: <what to search>`. You may verify with web search; write the source URL next to the fact. Anything still unverified never reaches `STUDY_3`, the script or the slides, and is listed in the final report.
3. One running story with one named character, one running example, one idea per slide, one-way teaching only (no "pause", "try it yourself", "comment", quiz, homework, feedback).
4. Visual-first for absolute beginners (rule 16), slide-first demos (rule 11), large images (rule 18), fill & balance (rule 17), Lucide icons only (rule 19), CSS variables only, 100px bottom clearance.
5. **Visual Form Check runs at four points, not once:** Stage 2 (plan table), Stage 3 (brief + image decision), Stage 5 (build), Stage 5 self-review. Details are in each stage below.

---

## STAGE 1 — STUDY FILES (replaces the old Step 1; I give you no notes)
Do the full content of `prompts/step_1_study_prompt.md` (Part 1 DEEP DIVE + Part 2 TEACHING PACK, every rule there), written straight into files in `briefs/<slug>/`, all ideas in one go. Markdown, Bangla + English mix, technical terms in English, small tables and compact text diagrams (max 12 lines each). Cover every curriculum bullet; stay inside the topic boundary.

**`STUDY_1_DEEP_DIVE.md`**
- Top: COVERAGE TABLE (curriculum bullet → idea number(s)); every bullet must map to at least one idea.
- TOPIC TYPE, CORE IDEA (one sentence I can repeat), WHY A JUNIOR QA CARES (2–3 lines), ROADMAP (5–8 ideas).
- Every idea, in order: **a.** What it is (plain Bangla first, then the exam-ready English definition) · **b.** Why it exists / what breaks without it · **c.** How it works, step by step · **d.** Worked example on the running example, real values and expected result · **e.** In real teams (who, when, which document/tool; VERIFY if unsure) · **f.** Edge cases and gotchas (2–3) · **g.** Dev bridge (skip if forced) · **h.** Connects to previous/next idea · **i.** Quick check with answer. About 200–350 words per idea; depth over brevity.
- End: MENTAL MODEL DIAGRAM, WALKTHROUGH DEMO (the curriculum walkthrough done fully on the running example, as I would show it), GLOSSARY (each English term + one easy Bangla line; never translate the term itself), MEMORY HOOKS (one line per idea I can recall on camera).

**`STUDY_2_TEACHING_PACK.md`**
- 2–3 STORY OR ANALOGY OPTIONS (4–6 lines each, which idea it explains best, where it breaks down, facts to verify). Mark one `CHOSEN` with a named character and say why.
- COMMON MISTAKES AND CONFUSIONS (confusion → correct understanding → one line to say on video).
- LIKELY STUDENT QUESTIONS (5, answers 2–4 lines), INTERVIEW QUESTIONS (5, model answer 3–5 lines, "what the interviewer is really checking", Junior vs Mid/Senior).
- BOUNDARY (previous / next video, one line each), SELF-CHECK (5 questions, answers at the very end), VERIFY LIST (fact + what to search + result if you checked it).

**`STUDY_3_SCRIPT_READY_NOTES.md`** — the ONLY source of truth for Stage 2. Clean bullets: every definition, rule, example value and key line the script may use; the WALKTHROUGH DEMO steps (slide-first, rule 11: each step written so it can be shown inside a slide); the CHOSEN story; the chosen common mistakes; the Junior interview Qs (covered by mouth, not slide-ified, rule 16). Nothing unverified.

**`STUDY_4_PRACTICAL_DEMO.md`** — only if a practical break is planned (by me, or by you when "you propose" and a slide truly cannot teach it; log the reason). A runnable checklist for me: where in the deck it happens (after which slide title), goal, setup (files, commands, URLs, test data), each step with exactly what to type/click and what to point out, expected result, a short Bangla-English line to say per step, and where I return to the slides. This file is the only place "VS Code", "browser" or "demo app" may be written.

Self-check before moving on: every curriculum bullet covered, every STUDY_3 fact traceable to STUDY_1, no bookish Bangla (scan against voice-guide §2), no unverified fact in STUDY_3.
(gated mode: STOP here.)

---

## STAGE 2 — SCRIPT (the old Step 2, reading the study files)
Follow `prompts/step_2_script_generate_prompt.md` (Rules 1–12, Step A → Step B → LOCK CHECK → lock), with its input fields filled like this:
- Video = auto-filled · Next video = not used (conflict rule 2) · Target length = auto-filled · Study notes = `STUDY_3` only · Story = the `CHOSEN` one in `STUDY_2` · Running example = auto-filled · Style sample = 5–8 lines from the latest deck's `script.ts` · Slide count = you propose.

Changes to that prompt:
- **Step A table** gets two more columns: **Visual** (AI image / GSAP or `.reveal` animation / coded form / text-only + reason) and **Form check** (`shape=…; form=…; why=…` by `prompts/visual_form_check.md` §2–§3, with the four tests and the memory test applied). Then check the whole table against `visual_form_check.md` §4 balance rules: max one special form per slide, never more than 2 special-form slides in a row, about one third of content slides special, hero/recap/key-rules slides simple. Keep the "Repeats found" list.
- **Practical break:** insert a **Switch Cue Slide** at the agreed position (AGENTS rule 13): it only names the topic, e.g. "Let's see <topic> in action" / "চলো <topic>-টা হাতে-কলমে দেখি". Its script is one short spoken line plus a `{...}` instruction. "VS Code", "demo app", "browser" and "switch" never appear on the slide or in the script. The slide after the break continues the same story without re-introducing it.
- Save the Step A table, "Repeats found" and the LOCK CHECK result to `briefs/<slug>/SCRIPT_PLAN.md`. Fix every LOCK CHECK problem yourself (auto/full), then write only the final script (s1, s2 … markers, `[CLICK → step N]` cues) to `briefs/<slug>/LOCKED_SCRIPT.md`.
(gated mode: STOP after the Step A table, and again after the LOCK CHECK.)

---

## STAGE 3 — DECK BRIEF + IMAGE PLAN (the old Steps 3 and 4)
1. Write `briefs/<slug>/DECK_BRIEF.md` by `prompts/step_3_universal_deck_creation_prompt.md`, reading `LOCKED_SCRIPT.md`: one slide per marker, approved archetypes only, `Steps: N` equal to the number of `[CLICK → step N]` cues on that slide, `Visual Need` per slide, a `Form check` line on every slide (copied from `SCRIPT_PLAN.md`, re-checked against the final script), Switch Cue Slides marked as such.
2. Image decision (only if Images = yes) by `prompts/step_4_visual_planner.md` decision rule + AGENTS Step 4 rules + conflict rules 3–5. A form built in code (tree, loop, path, timeline, mind map) is NOT an image (`visual_form_check.md` §1). Story, analogy, before/after or a process students should see → image. Definition, list, table, bug-report text, UI mock → no image. Do not skip an image only because the slide could be coded.
3. **Visual consistency plan** (write at the top of `IMAGE_PROMPTS.md`, before the per-slide prompts):
   - Count: "N images needed, for slides: …" (or "no images needed" + one reason).
   - CHARACTER SHEET: if the story character appears in more than one image, describe them once as a CHARACTER BLOCK (hair, face, skin tone, outfit, one signature prop, like `briefs/03_agile_scrum_qa_role_in_sprints/IMAGE_PROMPTS.md`) and paste that exact block into every prompt they appear in.
   - SHARED OBJECTS: the running-example objects (e.g. the login card: rounded rectangle, two input bars, one button) described once and reused word for word.
   - Composition rule: show the story or analogy literally (the named character doing the thing in a real, detailed place), never an abstract symbol (funnel, shield, arch); one large focal subject readable on a phone; a calm zone where each overlay label will sit (say where in every prompt).
4. Write `briefs/<slug>/IMAGE_PROMPTS.md` in the format of the latest brief folder's file: how-to-use block, the §10.1 STYLE + NEGATIVE block, per image: beat, reveal step, `SUBJECT` / `COMPOSITION` (+ character/object block) / STYLE / NEGATIVE / `ASPECT: 16:9`, filename `d<NN>_s<XX>_<n>.png`, HTML overlay labels (English + Bangla), and a closing table.
   - **2-Slide Prompt Subagents (AGENTS rule 21):** When 3+ images are needed, after locking the Visual Consistency Plan (Character Sheet + Shared Objects + §10.1 block), dispatch `ceil(images / 2)` specialist subagents in **batched waves of 4–5** — each agent crafts deeply visualized `SUBJECT`/`COMPOSITION` + overlay-zone prompts for 2 image slides using the exact locked Character Sheet and Shared Objects, plus the neighboring slides' story beat. Coordinator reviews for continuity and merges them into `IMAGE_PROMPTS.md`. (Keep Stage 4 actual image *generation* anchored sequentially after Image #1 passes so Image #1 becomes Reference #2 alongside `anchor.png`.)
5. Write `briefs/<slug>/VISUAL_SPEC.md` (one block per slide, like the latest brief folder) and make `DECK_BRIEF.md` `Visual Need` match it.
6. Write the concrete build plan into `SCRIPT_PLAN.md` (AGENTS §2 Step 2): files to create or change, slide-by-slide table (archetype, title + Bangla line, step count, visual, form, overlay labels). If any slide is circular, decide Auto Wheel vs Step-by-Step Wheel from the script (clicks in the script → step-by-step) and log it.
(gated mode: STOP here.)

---

## STAGE 4 — GENERATE THE IMAGES (runs in auto, full and gated modes when Images = yes)
1. Use the image-generation tool this session has (image MCP, Gemini / Nano Banana or other image API, Antigravity image generation).
   - If there is NONE: do not fake images and do not draw placeholders as finished art. Say so in one line, list the folder `public/slides/<slug>/` and the filenames, tell me to generate them in Banana Pro from `IMAGE_PROMPTS.md`, and STOP the run there.
2. **Consistency method (in this order):**
   - Always attach `public/slides/_style/anchor.png` as the style reference and start every prompt with: "Match the exact art style, palette, line weight, and lighting of the attached reference image." Then the prompt from `IMAGE_PROMPTS.md`, unchanged.
   - Generate the first image, check it, and if it passes, use it as a SECOND reference (next to `anchor.png`) for every later image of this deck. Keep one session/thread for the whole deck when the tool supports it.
   - Highest resolution the tool offers, 16:9; at least 1920×1080 when possible.
3. Save to `public/slides/<slug>/` with the exact filenames. Then open EVERY image and check:
   - file exists, 16:9 within 2%, width ≥ 1600px (check the real pixel size with a command, not by eye)
   - zero text, letters, numbers or logos (look at the image)
   - detailed 2D animated-series scene in the §10.1 style (same look as `anchor.png` and the Deck 01–03 images), not flat icon / neon line-art
   - character and shared objects look the same as in the other images
   - one clear focal subject, readable at phone size, the overlay empty zones really empty
   - it shows the script beat it belongs to
   Regenerate any image that fails (change only what failed; max 2 retries). If it still fails, keep the best one and log the problem.
4. Log every image in `PIPELINE_LOG.md`: filename, slide, pass / retried / failed + reason.

**End of auto mode → STOP and send the FINAL REPORT (below). Do not start Stage 5.**

---

## SLIDE CHANGES BEFORE BUILD (when I reply with cuts or merges, e.g. "remove slide 7, merge 3 and 4")
Update everything in sync, without regenerating unchanged work: `LOCKED_SCRIPT.md` (renumber s-markers, keep 60–110 words per slide, keep facts), `SCRIPT_PLAN.md`, `DECK_BRIEF.md` (phases, Steps, Form check, re-check §4 balance rules), `VISUAL_SPEC.md`, `IMAGE_PROMPTS.md`. Rename image files to their new slide numbers and update every reference; move images of removed slides to `public/slides/<slug>/_unused/` (do not delete). Generate a new image only if a merged slide now needs one. Report the change in a short list, then wait.

---

## STAGE 5 — BUILD THE SLIDES (only in full mode, or when I reply "build slides" / "generate the whole slides")
1. Check `public/slides/<slug>/` first: every image named in `VISUAL_SPEC.md` must exist. If one is missing, render the filename placeholder and list it; never skip a slide.
2. **Coordinator pre-flight (AGENTS rule 21):** Load the `sqa-deck-workflow` skill, create `src/components/slides/deckNN_<short>/shared.tsx` (or wire the shared helper) and `src/decks/<slug>/meta.ts`, and lock a one-line visual-variety map (confirming no two adjacent slides repeat the same layout/graph form).
3. **2-Slide Parallel Subagent Waves (4–5 agents per wave):** Never write a full deck in one monolithic pass. Split the `N` slides into pairs `(1–2), (3–4), …` and dispatch `ceil(N / 2)` specialist subagents in **batched waves of 4–5**:
   - **Strict file ownership:** Agent `k` creates/edits **only** `Slide(2k-1).tsx` and `Slide(2k).tsx` (never touches `shared.tsx`, `index.ts`, `deck.ts`, or `script.ts`).
   - **Handoff packet per agent:** its 2 slides' blocks from `LOCKED_SCRIPT.md`, `DECK_BRIEF.md`, and `VISUAL_SPEC.md`; exact `stepCount` & reveal beats; titles + visual forms of the **previous and next slides** for story/visual flow; the `shared.tsx` exports & §9 design tokens; and `prompts/step_5_slide_design_prompt.md`.
   - **Craft bar:** Build the exact form in each slide's `Form check` line (never silently swap a graph/timeline/diagram for generic cards; if a form fails the build test, log why and use cards), craft varied visual diagrams, animated meters/bars, SVG paths, or GSAP/CSS motion (respecting `prefers-reduced-motion`), keep images ≥ 1280px wide with % positioned overlay labels, and match reveal order = script order.
4. **Coordinator assembly:** Once all waves finish, Coordinator writes `src/components/slides/deckNN_<short>/index.ts`, lean `src/decks/<slug>/deck.ts` (< 150 lines, `stepCount` = `Steps`, `initialStep: 0` for stepped slides), `src/decks/<slug>/script.ts` from `LOCKED_SCRIPT.md` with AGENTS rule 15 markup (`{click}` count = `stepCount`), and registers both in `src/decks/index.ts`.
5. If building changed how a form is described aloud, update `LOCKED_SCRIPT.md`, `script.ts` and the slide `notes` by `visual_form_check.md` §5, and log it.
6. Verify (AGENTS §2 Step 4): `pnpm typecheck`, `pnpm lint`, `~/` imports only, no `console.log`, no unused imports, and confirm `{click}` count matches `stepCount` on every slide. Render every slide at 1920×1080 and measure: content fills ≥ 80% of the free area, gap above ≈ gap below (±30px), nothing below y 940, no overflow, Bangla not clipped.
7. **Self-review every slide** with the `prompts/step_6_slide_review_prompt.md` WHAT'S OFF checklist + `visual_form_check.md` §6, against your own rendered screenshot, plus a cross-deck visual continuity check across all subagent pairs. Fix every `[CODE]` problem; regenerate an image only for a real `[IMAGE]` problem. Also grep slide text and `script.ts` for "VS Code", "browser", "demo app", "switch", next-video teasers and viewer-interaction phrases; there must be none.
8. Update `docs/VIDEO_PROGRESS.md` and `docs/PROJECT_BLUEPRINT.md`. Never commit.

## STAGE 6 — FEEDBACK LOOP (after Stage 5)
Wait for my changes ("slide 5 image too small", "change the story on slide 3", "move the practical break"). Each round: change only what I asked, regenerate only the images I name, keep `LOCKED_SCRIPT.md` / `DECK_BRIEF.md` / `VISUAL_SPEC.md` / `script.ts` in sync, rerun typecheck + lint + render check for the touched slides, report the change briefly, wait again. Ends when I say "done".

---

## FINAL REPORT (end of every run)
1. Files written (paths), slide count, total words and estimated time.
2. Slide list: number, title, archetype, form, visual, steps; Switch Cue Slides marked.
3. Images: filename → slide → pass / retried / failed.
4. Decisions taken for me and assumptions (from `PIPELINE_LOG.md`), and the VERIFY items still open.
5. Next step in one line: auto mode → "Review the files; send slide cuts/merges, or reply `build slides`." Full mode → the preview URL `http://localhost:3000/deck/<slug>` and the AGENTS `> [!WARNING]` optional-checks footer.

## HARD STOPS
Stop and ask me when: the topic is not in the curriculum; a fix fails twice (AGENTS rule 9); a slide cannot be built within the design rules; you are about to change anything outside this video's files.
````

---

## Why it is built this way (for you, not for the AI)
- **Default stops before slide code.** Images are made, but slides are not, so cutting a slide only costs edits to markdown files plus an image rename.
- **Conflict rules section.** The old prompts disagree (step_2 asks for a next-video teaser, step_4 has an older style line and 1:1/4:3 ratios, §10 says Claude never makes images, rule 16 allows baked-in text). The prompt now says which one wins, so the AI does not pick at random.
- **Visual form check runs four times:** in the plan table (with the §4 balance rules), in the brief and image decision, during the build, and in the self-review (§6).
- **Image consistency:** anchor reference + the first good image as a second reference, a CHARACTER SHEET and SHARED OBJECTS block pasted into every prompt, and a per-image check including the real pixel size.
- **Image generation depends on the tool.** Claude Code has no built-in image generator. Without an image tool the AI stops at Stage 4 and tells you which files to add.
