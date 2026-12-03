# SQA Presentation Decks (`ph-decks`) — Unified Agent Rules

> Single source of truth for **both Claude Code and Antigravity**. Keep this file concise; detailed deck boilerplates live in `sqa-deck-workflow` and topic learning/scripting lives in `sqa-script-coach`.

---

## 1. Project Identity & Layout

This repository (`sqa-ph-decks-isa/`, package name `ph-decks`) builds animated 1920×1080 React presentation decks and spoken Bangla-English scripts for Programming Hero's **54-video SQA & Agile Testing course** (recorded for mobile viewers).

```text
sqa-ph-decks-isa/
├── AGENTS.md                 ← Unified rules (Antigravity + Claude Code)
├── CLAUDE.md                 ← Imports @AGENTS.md for Claude Code
├── .claude/skills/           ← 12 project skills (shared with Antigravity via .agents/skills.json)
├── docs/                     ← MASTER_CURRICULUM_AND_VIDEO_PLAN.md (54-video source of truth), PROJECT_BLUEPRINT.md, DESIGN_AND_TECH_GUIDE.md, PPTX_CONVERSION_PLAN.md
├── prompts/                  ← step_1..step_6 production prompts
├── briefs/<slug>/            ← Per-video study notes, locked scripts, and DECK_BRIEF.md
├── tools/                    ← Utility scripts (e.g. export_pptx.py)
├── scripts/                  ← export-pdf.ts (Playwright 1920×1080 PDF exporter)
├── exports/                  ← Exported deck PDFs
├── public/                   ← Official PH SVG logos & per-deck slide images
└── src/                      ← Next.js 15 + TypeScript + Tailwind v4 + GSAP + Motion app
```

---

## 2. Mandatory Gated Workflow (For All Non-Trivial Tasks)

For any **new deck, multi-slide edit, feature, refactor, or ambiguous request**, BOTH Claude Code and Antigravity MUST execute in strict gated stages — **never jump straight into editing code**:

### Step 1 — Understand, Plan & Ask Clarifying Questions
1. Read only the relevant files first (existing slides, `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md`, `briefs/<slug>/DECK_BRIEF.md`, `src/decks/<slug>/deck.ts`).
2. Summarize your understanding of the goal and scope in 3–5 concise bullets.
3. Ask only **high-leverage clarifying questions** (missing requirements, interactive step-reveal vs autoplay, wheel mode, animation depth, scope boundaries). Use the `grill-me` skill when a requirement is vague.
4. **STOP and wait for the user's answers.**

### Step 2 — Analyze & Present Concrete Design Plan
1. Analyze technical trade-offs, existing patterns, edge cases, and risks.
2. Present the concrete plan:
   - Exact files to create/modify
   - Slide-by-slide plan (Archetype, Title + Bangla line, step count, visual/animation approach)
   - Verification steps
3. Ask any remaining design or approval questions.
4. **STOP and wait for explicit user approval before writing code.**

### Step 3 — Execute Approved Plan
1. Implement strictly what was approved — no unapproved scope creep, extra files, or unsolicited refactors.
2. Follow all design, animation, and TypeScript rules in Section 3.

### Step 4 — Verify, Sync & Smart Nudge
1. **Tier 1 — Fast Mandatory Gate (every code edit):** Run `pnpm typecheck` and `pnpm lint`, confirm `~/` path aliases (no deep `../../../`), and leave zero debug `console.log` or unused imports.
2. **Visual Verification (UI/slide edits):** Inspect rendered slides at 1920×1080 (`agent-browser` or `npx tsx scripts/export-pdf.ts`) to confirm zero overflow, 100px nav clearance, and crisp Bangla rendering.
3. **Tier 2 — Milestone Sync (new deck or structural change):**
   - Update `docs/PROJECT_BLUEPRINT.md` ("Built Decks & Next Steps") and `docs/VIDEO_PROGRESS.md`.
   - If `graphify-out/` exists, run an incremental Graphify update (`/graphify . --update`), or remind the user to run `/graphify .` if not initialized.
4. **Tier 3 — Compact Orange Reminder Footer (every response after completing a task, ~30 tokens):**
   - Never auto-run heavy reviews; instead end the reply with this exact compact `> [!WARNING]` orange/amber callout (HTML background styles are stripped in chat UIs, so `> [!WARNING]` gives the native orange/amber highlight in Antigravity and stays clean in Claude Code):
     ```markdown
     > [!WARNING]
     > **Optional checks:** `/ponytail-review` (diff) · `react-doctor` (React) · `npx tsx scripts/export-pdf.ts` (PDF) · `/ponytail-audit` (module) · `/graphify . --update` (graph)
     ```
5. Report exact changes, verification results, and preview URL (`http://localhost:3000/deck/<slug>`).
6. **Never commit** unless the user explicitly asks.

> **Small-Task Fast Path:** Only skip Steps 1–2 for trivial, unambiguous, single-file edits (e.g., fixing a typo, tweaking one text color or padding). Still run Tier 1 verification before reporting done.

---

## 3. Non-Negotiable Technical & Design Rules

1. **React-Only Engine:** Build and edit slides exclusively in `src/components/slides/deckNN/SlideXX.tsx`. Do not create standalone HTML slide files.
2. **Fixed Stage & Safe Area:** Locked 1920×1080 canvas scaled via `transform: scale()`. Switch slides with `opacity`/`visibility`/`pointer-events` — NEVER `display: none`. Every slide root uses `className="slide"` (managed by viewer) and keeps content inside safe area `x: 100–1820`, `y: 72–940` (**100px bottom clearance** above floating nav). Always **optically center content vertically** (`margin: auto 0` or flex-centered); never let content sag to the bottom.
3. **Mobile-First Video Typography:**
   - Content slide titles: `38px–42px` (compact, tight margin `4px–8px`)
   - Hero Slide 01 split titles (`104px–120px`): deliberate — **keep unchanged**
   - Card titles: `24px–28px` | Body & bullets: `20px–24px` (never `<18px`)
   - Bengali text (`.bangla`): `20px–22px`, `line-height: 1.5`, zero clipping
   - Badges/pills: `14px–16px` minimum
4. **Tokens & Brand Identity:** Use CSS variables only (`var(--accent)`, `var(--bg-card)`, `var(--cream)`, etc.) — **no hardcoded hex colors**. Use official Programming Hero logos (`/ph-logo-svg/Main-White.svg` or `Secondary-White.svg`). Zero debug/harness labels (`LIVE STAGE`, `16:9 FIXED`, etc.).
5. **Dedicated Slide Files & Lean `deck.ts`:**
   - One component file per slide: `src/components/slides/deckNN/SlideXX.tsx` (`"use client"`), exported via `deckNN/index.ts`.
   - `src/decks/NN_slug/deck.ts` stays **<150 lines** using `{ type: "custom", component: SlideXX, id: "slide-X", stepCount: N, notes: "..." }`. Never dump inline archetype JSON dictionaries into `deck.ts`.
   - Register every new deck in `src/decks/index.ts` (eager meta, lazy deck import).
6. **Animations (Versatile Stack):**
   - Standard entrances: `.reveal`, `.reveal-left`, `.reveal-scale` + `.d1`–`.d10` delays.
   - Complex choreography, SVG path draws, orbital motion, morphing, count-ups: **GSAP 3 + `@gsap/react` (`useGSAP`)** — load the `gsap-*` skills when writing GSAP code.
   - Existing `StepContext` uses `motion/react` — preserve compatibility.
   - Only animate `opacity` and `transform` (or SVG stroke/attributes); always respect `prefers-reduced-motion`.
7. **Bilingual Content:** Keep all technical SQA terms in English; write explanations in natural spoken Bangla (no stiff/bookish translations). Never invent statistics or facts outside the user's brief/script.
   **Easy-Bangla rule (scripts, `LOCKED_SCRIPT.md`, `script.ts` and on-screen slide text):** write for 15–16 year old beginners. (a) Keep technical words in English (`expect`, `pressure`, `risk`, `decision`, `valid`, `uppercase letter`, `high-level`, `mindset`, `check`, `approval`), never translate them into formal Bangla. (b) Never use a single bookish Bangla word; use 2–3 easy words or the English term instead. Example: not "Load মানে প্রত্যাশিত user, stress মানে সীমার বেশি চাপ", but "load মানে একসাথে এত user আসবে বলে আমরা expect করছি; stress মানে expect-এর চেয়ে অনেক বেশি user এলে app কতটা pressure নিতে পারে"। (c) Say ordinals as "5th/6th" or "এক/দুই/তিন নম্বর", not পঞ্চম/ষষ্ঠ/দ্বিতীয়/তৃতীয়. Full avoid/prefer list: `.claude/skills/sqa-script-coach/references/voice-guide.md` §2. Run this check before locking any script and when auditing old ones.
   **Teacher-voice rule (scripts):** write as a teacher explaining in class, calling students `আপনি / আপনারা` (never `তুমি`); never a bare command, always say what to do **and why**; keep every concrete example. Details and ❌/✅ examples: `voice-guide.md` §1.
8. **Wheel Protocol:** Any circular/lifecycle slide must use the **Symmetrical Flanking Wheel** layout, and you must ask in Step 1 whether it should be **Auto Wheel** (continuous loop) or **Step-by-Step Wheel** (interactive `stepCount`).
9. **Import & Bug Discipline:**
   - Verify exports exist in the target file before importing; always use `~/` path aliases instead of deep `../../../` paths.
   - **Bug Root-Cause Gate:** Before fixing any layout, animation, or runtime bug, state the exact root-cause hypothesis with file/line evidence. If a fix fails, re-trace why — never stack a second guess on an unvalidated hypothesis; after 2 failed tries, **STOP and ask the user**.
10. **Context7 Live Docs (Lean Usage):** Query Context7 *(once per library per task)* when writing unfamiliar **Next.js 15** (async `params`/`searchParams`), **React 19**, **GSAP 3 / `@gsap/react`**, or **Tailwind v4** APIs. Skip Context7 when the pattern is already clear in local files.

11. **Slide-First Demos (minimize VS Code / website / demo-app switching):** Instructor demos and walkthroughs must be shown **inside the slide** (JSX/CSS mocks, images, tables, sheet-style layouts, annotated markers) instead of opening VS Code, the demo app, or a website. Only plan a live tool/app/site demo when a slide cannot teach it, and say why in the Step 2 plan. Scripts must match: narrate what is on the slide, never say "চলো VS Code / browser খুলি" unless approved.
12. **No Next-Video Teasers:** Do not put "Next video → …" lines on recap/closing slides, in `notes`, or in scripts. End decks and scripts with the recap only.
13. **Switch Cue Slides (for live demos):** When a recording genuinely needs a live switch to VS Code or the demo app/website (rule 11 exception), insert a short cue slide at that point in the deck, e.g. "Let's see <topic> in action" / "চলো <topic>-টা হাতে-কলমে দেখি". It must name the topic only. **Never** write "VS Code", "demo app", "browser" or "switch" on the slide or in the script. The slide exists only so the instructor knows a switch is coming. The Step 2 plan must list every cue slide and its position.
15. **Script Page Markup (`src/decks/<slug>/script.ts`):** `text` must contain only words the instructor says aloud, plus markup: `**important**` (amber). English terms and numbers auto-color. Every instruction to the instructor (pause, "click", "show image", "read the chips", "slow down") goes inside `{...}` — rendered as a rose `▶` pill — and is never written as plain text. Register each locked script in `scriptRegistry` (`src/decks/index.ts`) so the card shows "Open Script".
16. **Beginner Visual-First Storytelling:** Course videos are for absolute beginners. Every Step 2 plan must give each slide a **Visual** (AI-generated image, whole-slide image with baked-in text allowed, or GSAP/`.reveal` animation) so students can *see* what the instructor says; text-only slides are the exception and need a reason. Plans and scripts follow **one running story with one named character** (a flowing narrative, not a list of definitions). For AI images, hand the user an on-theme Banana Pro prompt (see `image-first-slide-preference` memory and `docs/DESIGN_AND_TECH_GUIDE.md` §10). Interview Q&A is **not** slide-ified; the instructor covers it by mouth.
17. **Fill & Balance (Mobile Fill Rule):** After the header, the content block must be **vertically centered in the free area AND fill ≥ ~80% of it** (free area ≈ 745px: y≈195 → 940; target content height 600–700px). Gap above the content must ≈ gap below it (within ~30px) in the 1920×1080 render — a big empty bottom band is a bug. If content is short, **enlarge it** (body/Bangla ≥ 24px, card titles ≥ 30px, icons `xl`, bigger cards/padding) or add a purposeful visual — never leave air. Students watch on phones: bigger is always safer than smaller. Verify by measuring/inspecting the render, not by eye on code.
18. **Large Images for Mobile:** Image slides show the picture **as large as the safe area allows**: ≥ 1280px wide (≈ 2/3 of the canvas) when framed, or full-bleed. If text must sit beside it, keep the text column ≤ ~500px instead of shrinking the image. Put labels/banners **inside the image's empty zones** (overlays ≥ 24px title / ≥ 20px sub) rather than in extra strips that force the image smaller. Never leave dead space beside a small image.
19. **Icons = Lucide only:** use `<Icon>` / `<IconBadge>` from `~/components/ui/Icon` (lucide-react). **No emoji**, no second icon pack. Inline `<svg>` is only for real diagrams (road/path draws, arcs), never for icons.
20. **Visual Form Check (every slide):** before picking a layout, run `prompts/visual_form_check.md`. Cards are the default; use a tree, loop, path, timeline, mind map, bars or branch only when the idea's shape clearly matches and it passes the four tests. One special form per slide, never decorative. Write a one-line `Form check` for every slide in the brief. This also applies when auditing old decks.
21. **2-Slide Parallel Subagent Protocol (New Decks):** Never build an entire deck in one monolithic pass (context dilution causes repetitive generic cards). Use **1 Coordinator + parallel 2-slide specialist subagents in batched waves of 4–5**:
   - **Coordinator (Art Director):** Runs Steps 1–3 (`STUDY_1..3`, `LOCKED_SCRIPT.md`, `DECK_BRIEF.md`, `VISUAL_SPEC.md`, Character Sheet + Shared Objects, and per-slide `Form check` so adjacent slides never repeat the same visual form), and creates `shared.tsx` + `meta.ts` before launching builders.
   - **Image prompt writing (Step 4):** After the Coordinator locks the Character Sheet, Shared Objects, and §10.1 style block, dispatch `ceil(images / 2)` subagents (waves of 4–5) to craft rich, filmic `SUBJECT`/`COMPOSITION` prompts for 2 image slides each; Coordinator merges them into `IMAGE_PROMPTS.md`. Keep **image generation** anchored sequentially after Image #1 passes (so Image #1 serves as Reference #2 alongside `anchor.png`).
   - **Slide building (Step 5):** Dispatch `ceil(slides / 2)` subagents in **batched waves of 4–5**. Each subagent strictly owns **only 2 files** (`Slide(2k-1).tsx` and `Slide(2k).tsx`; zero edits to shared files), receives its 2 slides' locked script/brief/spec + neighboring slides' title & visual form for flow continuity, and focuses deeply on bespoke visuals (animated meters/bars, custom SVG diagrams, flows, timelines, GSAP/CSS motion) within §9 tokens and 1920×1080 safe area.
   - **Coordinator assembly & QA:** Writes `index.ts`, `deck.ts`, `script.ts`, registers in `src/decks/index.ts`, verifies `pnpm typecheck`, `pnpm lint`, `{click}`-to-`stepCount` sync, and runs a cross-deck visual continuity check.
14. **Slug Naming:** Deck slugs and brief folders are named after the topic title (e.g. `03_test_scenario_identification`, `M02_V02_test_scenario_identification`).

---

## 4. App Commands & On-Demand Skills

**Commands:**
- `pnpm dev` — Start Next.js dev server (`http://localhost:3000`)
- `pnpm typecheck` — TypeScript check (`tsc --noEmit`)
- `pnpm lint` — ESLint
- `npx tsx scripts/export-pdf.ts` — Export 1920×1080 PDFs via Playwright

**On-Demand Project Skills (`.claude/skills/`, shared via `.agents/skills.json`):**
- **`sqa-script-coach`** — Learning an SQA topic before teaching, writing per-slide Bangla-English spoken scripts, generating `DECK_BRIEF.md`, or tweaking `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md`.
- **`sqa-deck-workflow`** — Building/editing any SQA React slide or deck (10 archetypes, React + GSAP boilerplates, verification).
- **`archify`** & **`excalidraw-diagram-generator`** — Generating clean visual or hand-drawn diagrams (workflows, lifecycles, sequences, data flows) for instructor understanding before scripting/slides.
- **`vercel-react-best-practices`** — React 19 / Next.js 15 component & rendering best practices when building interactive slides or the practice web app.
- **`gsap-core`, `gsap-timeline`, `gsap-react`, `gsap-plugins`, `gsap-performance`** — Any custom GSAP animation or timeline.
- **`frontend-design`** — Visual polish, layout craft, bespoke diagrams for slides & deck hub.
- **`design-taste-frontend`** — **STRICTLY ONLY** when building or styling the **Course Practice Demo E-Commerce Web App** (Modules 02–08 / M09 / M10 practice web apps or course marketing pages). **NEVER activate for presentation slides or `ph-decks` slide components** (always use `sqa-deck-workflow` + `frontend-design` for slides).
- **`grill-me`** — Interviewing the user when requirements or deck scope are ambiguous.
- **`agent-browser`** — Visually inspecting rendered slides in headless Chrome.
- **`pptx`** — Converting decks or generating PowerPoint `.pptx` deliverables.
- **`graphify`** — Navigating codebase & curriculum knowledge graph (`graphify-out/`).

---

## 5. Step-Prompt Automation (`prompts/`)

The user gives only the **step number and the minimal input** (topic, pasted notes or script, or a choice). The agent fills every other field of the matching `prompts/step_N_*.md` itself, then runs it.

- **Auto-fill sources:** `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md` (video number, module, title, bullets, walkthrough, previous/next video), `docs/VIDEO_PROGRESS.md`, the latest `briefs/<slug>/` files, and the previous decks' `script.ts` (voice and style sample).
- **Defaults:** running example = Login of the demo app (rahim@test.com / Pass@123, 5 failed attempts) unless the user says otherwise; slug = topic title (rule 14); target length = infer from neighbouring videos and the module total, and state the assumption; slide count = "you propose".
- **Step 2 (script):** follow the prompt's gated A (plan table, stop) → B (script) → lock flow; the output goes to `briefs/<slug>/LOCKED_SCRIPT.md`. Where the prompt and this file conflict (for example the closing teaser, rule 12), follow this file and say so in one line.
- **Step 2 duplicate check:** before showing the Step A table, find content that appears in more than one place in the notes (a table drawn again in the walkthrough, a phase list repeated in overview and detail, a recap) and list it under "Repeats found" with a decision for each (keep one, merge, or keep both only if the second adds something new). Never plan two slides with the same information.
- **Step 3 (DECK_BRIEF):** read `briefs/<slug>/LOCKED_SCRIPT.md` as the script. Write `briefs/<slug>/DECK_BRIEF.md`.
- **Step 4 (visual planner):** run only if the user wants images; otherwise mark every slide `none` (coded visuals).
- **Step 5 (slide build):** follow Rule 21 (Coordinator preps `shared.tsx` + `meta.ts`, dispatches 2-slide specialist subagents in batched waves of 4–5 with each slide's `DECK_BRIEF.md` block + neighbor context, then assembles `index.ts` / `deck.ts` / `script.ts`).
- **Step 6 (review):** reply "ready" and wait for the screenshot.
- **Ask only when blocked:** do not re-ask for fields that can be filled from the sources above. Mark anything unfillable `[MISSING: ...]`.
- **Visual Form Check:** run `prompts/visual_form_check.md` on every slide in Steps 3, 4, 5 and 6, and when auditing old decks.
- Still obey Section 2 (stop for approval before writing code).

### Step 4 rules (image prompts)
1. **Always write `briefs/<slug>/IMAGE_PROMPTS.md`**, in the format of `briefs/03_agile_scrum_qa_role_in_sprints/IMAGE_PROMPTS.md`: how-to-use block, the locked style block from `docs/DESIGN_AND_TECH_GUIDE.md` §10.1 (verbatim, in every prompt), the `SUBJECT` / `COMPOSITION` template, a filename, the HTML overlay labels, the reveal step, and a closing table.
2. **Say plainly in the reply and at the top of the file** how many images are needed and for which slides. If none are needed, say "no images needed" with the one-line reason. Never leave it implied.
3. Apply the Step 4 decision rule honestly: a story, analogy, before/after, or a process students should see needs an image; definitions, lists, tables, bug-report text and UI mocks do not. Do not skip images just because the slide could be coded.
4. Use `public/slides/_style/anchor.png` as the style reference. All images are 16:9 with no text inside; labels are HTML overlays. Update `DECK_BRIEF.md` (`Visual Need`) and `VISUAL_SPEC.md` to match.
5. **Stop after Step 4 and wait for the user to add the images** to `public/slides/<slug>/`. Do not start Step 5 until the files exist; check the folder first.
