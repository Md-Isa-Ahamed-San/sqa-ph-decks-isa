# SQA Presentation Deck Project — Complete AI Blueprint

> **Purpose of this document:** A 100% accurate, self-contained summary of this project so any AI agent (Claude Code or Antigravity) can understand the architecture, rules, skills, workflow, and conventions, and continue building new decks seamlessly.

---

## 1. What This Project Is

This project builds **animated 1920×1080 presentation slide decks** for Programming Hero's **90-video Software Quality Assurance (SQA) & Agile Testing course**.

- **Delivery:** Recorded video lectures spoken in **Bangla-English mix** (technical terms in English, explanations in natural spoken Bangla).
- **Primary Viewing Device:** Mobile phones — all text must be large, crisp, and high-contrast.
- **Engine:** Next.js 15 App Router + TypeScript + Tailwind CSS v4 + **GSAP 3 (`@gsap/react`)** + `motion/react` inside `sqa-ph-decks-isa/` (package name: `ph-decks`).

---

## 2. The Course Structure

| Field | Value |
|---|---|
| **Course** | Professional Software Quality Assurance (SQA) & Agile Testing |
| **Audience** | Beginners who know HTML, CSS, JavaScript, and React.js |
| **Scope** | 5 Weeks · 10 Core Modules (50 Videos) + Bonus Module 11 (4 Videos) = **54 Videos** + 10 Practicals & Final Project |
| **Curriculum File** | `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md` *(Single Source of Truth)* |

| Week | Module | Title | Videos |
|:---:|:---:|---|:---:|
| 1 | 01 | SQA Fundamentals & Agile Testing | 6 |
| 1 | 02 | Test Analysis & Test Case Design Techniques | 6 |
| 2 | 03 | Manual Testing for Web Applications | 6 |
| 2 | 04 | Bug Reporting, Test Documentation & Jira | 5 |
| 3 | 05 | API Testing with Postman | 5 |
| 3 | 06 | SQL Basics & Browser DevTools | 5 |
| 4 | 07 | Test Automation Fundamentals with Playwright | 4 |
| 4 | 08 | GitHub, CI/CD Overview & AI-Assisted QA | 4 |
| 5 | 09 | End-to-End QA Project Preparation & Execution | 5 |
| 5 | 10 | SQA Capstone & Final Assessment | 4 |
| Bonus | 11 | Database Integrity & Deeper Automation *(Optional)* | 4 |

> **Shared Practice Environment:** Modules 02–08 use ONE shared demo web app (Login, Registration, User Profile, E-Commerce Checkout, seeded bugs from M03, REST API for M05, read-only SQL DB for M06, Playwright frontend for M07–08). Module 09 uses a larger project app; Module 10 uses an unseen app.

---

## 3. Clean Single-Repo Architecture (`sqa-ph-decks-isa/`)

```text
sqa-ph-decks-isa/                     ← Single Unified Git Repo (Next.js 15 + Docs + Skills + Prompts)
├── AGENTS.md                         ← Single source of truth (rules + gated workflow for Antigravity & Claude Code)
├── CLAUDE.md                         ← Thin wrapper importing @AGENTS.md for Claude Code
├── GEMINI.md                         ← Antigravity-only Ponytail-lite code minimalism addendum (ignored by Claude Code)
├── .gitignore                        ← Ignores graphify-out/, .next/, node_modules/, .env
├── .agents/skills.json               ← Shares .claude/skills/ directly with Antigravity (zero duplication)
├── .claude/skills/                   ← All 15 project skills
├── docs/
│   ├── MASTER_CURRICULUM_AND_VIDEO_PLAN.md ← 54-video curriculum & video plan (Source of Truth)
│   ├── VIDEO_PROGRESS.md             ← 54-video production status tracker (Studied → Recorded)
│   ├── PROJECT_BLUEPRINT.md          ← This file
│   ├── DESIGN_AND_TECH_GUIDE.md      ← Detailed design system & archetype visual reference
│   └── PPTX_CONVERSION_PLAN.md       ← PPTX export planning notes
├── prompts/
│   ├── step_1_study_prompt.md        ← Step 1: Study the topic
│   ├── step_2_script_generate_prompt.md ← Step 2: Generate spoken script
│   ├── step_3_universal_deck_creation_prompt.md ← Step 3: Script → DECK_BRIEF.md
│   ├── step_4_visual_planner.md      ← Step 4: Visual planning & vector image prompts
│   ├── step_5_slide_design_prompt.md ← Step 5: Code React slide components
│   └── step_6_slide_review_prompt.md ← Step 6: Screenshot review & TSX fixes
├── briefs/
│   └── 02_sdlc_models_waterfall_vmodel_iterative/
│       └── DECK_BRIEF.md             ← Per-video briefs, study notes, and locked scripts
├── tools/
│   └── export_pptx.py                ← PPTX conversion helper script
├── public/
│   ├── ph-logo-svg/                  ← Official Programming Hero SVG logos
│   └── slides/<NN_slug>/             ← Generated vector illustrations per deck
├── scripts/
│   └── export-pdf.ts                 ← Playwright 1920×1080 PDF export + overflow audit
├── exports/                          ← Exported deck PDFs
└── src/
    ├── app/
    │   ├── page.tsx                  ← Home dashboard with search & module grouping
    │   ├── deck/[slug]/page.tsx      ← Deck viewer (?slide=N, ?export=true)
    │   └── globals.css               ← Theme tokens, animations, stage styles
    ├── components/
    │   ├── slides/
    │   │   ├── deck01/               ← Deck 01 slides (Slide01..15.tsx + index.ts)
    │   │   └── deck02/               ← Deck 02 slides (Slide01..14.tsx + index.ts)
    │   ├── stage/DeckStage.tsx       ← Fixed 1920×1080 scaled canvas
    │   ├── ui/                       ← SlideChrome, SlideShell, DeckSearchList
    │   └── viewer/                   ← DeckViewer, SlideRenderer, StepContext, ThemeContext
    ├── decks/
    │   ├── index.ts                  ← Registry (eager meta, lazy deck code)
    │   ├── 01_sqa_foundations_mindset_career/  (meta.ts + deck.ts)
    │   └── 02_sdlc_models_waterfall_vmodel_iterative/ (meta.ts + deck.ts)
    └── lib/
        ├── types.ts                  ← DeckMeta, SlideDefinition, archetype types
        ├── defineDeck.ts             ← Type-safe deck helper
        └── renderTitle.tsx
```

---

## 4. Tech Stack & Skills Installed

### Application Stack (`sqa-ph-decks-isa/`)
- **Framework:** Next.js 15 (App Router, Turbopack), React 19, TypeScript 5.8
- **Styling:** Tailwind CSS v4 + CSS custom properties (no hardcoded hex)
- **Animations:** CSS `.reveal` transitions + **GSAP 3 & `@gsap/react`** (choreographed timelines, SVG path draws, orbital loops, count-ups) + `motion/react` (used by `StepContext`)
- **Export & QA:** Playwright (`scripts/export-pdf.ts`) + `agent-browser` headless Chrome + `pptx` skill

### Shared Project Skills (15 Skills — Available to BOTH Claude Code & Antigravity)
- **`sqa-script-coach`** — Topic-by-topic learning coach, visual diagrams, per-slide Bangla-English scripts, `DECK_BRIEF.md` generation & curriculum updates
- **`sqa-deck-workflow`** — Project-specific slide pipeline, archetypes, boilerplates, rules
- **`gsap-core`, `gsap-timeline`, `gsap-react`, `gsap-plugins`, `gsap-performance`** — Official GreenSock skills
- **`frontend-design`** — Visual design quality & layout craft for slides & deck hub
- **`design-taste-frontend`** — **GUARDED:** Strictly ONLY for the Course Practice Demo E-Commerce Web App (M02–M08 / M09 / M10); NEVER for slides
- **`excalidraw-diagram-generator`** — Hand-drawn SQA concept & workflow diagrams
- **`vercel-react-best-practices`** — Next.js 15 / React 19 component best practices
- **`grill-me`** — Interactive design interview for ambiguous specs
- **`agent-browser`** — Headless browser inspection & screenshots
- **`pptx`** — PowerPoint `.pptx` generation & conversion
- **`skill-creator`** — Authoring new skills cleanly
- **`graphify`** *(global)* — Knowledge graph navigation (`graphify-out/` gitignored)

---

## 5. Agent Execution Standard (Gated Workflow)

Both Claude Code and Antigravity read `AGENTS.md` (via `CLAUDE.md` `@AGENTS.md` for Claude, and native `AGENTS.md` for Antigravity) and follow the **4-Step Gated Workflow** on all non-trivial tasks:

1. **Step 1 — Plan & Clarify:** Inspect relevant files → summarize scope → ask necessary clarifying questions → **STOP & WAIT.**
2. **Step 2 — Analyze & Design:** Present exact file changes, slide-by-slide plan, animations, edge cases → ask final design questions → **STOP & WAIT for approval.**
3. **Step 3 — Execute:** Implement strictly what was approved.
4. **Step 4 — Verify:** Run `pnpm typecheck`, `pnpm lint`, and visual inspection (`agent-browser` or Playwright) → report results.

---

## 6. The 6-Step Content-to-Slide Production Pipeline

1. **Study (`prompts/step_1_study_prompt.md`)** → Deep mentor notes on the topic
2. **Script (`prompts/step_2_script_generate_prompt.md`)** → Locked spoken Bangla-English script (`s1`, `s2`, …; 60–110 words/slide)
3. **Deck Brief (`prompts/step_3_universal_deck_creation_prompt.md`)** → Structured `briefs/<NN_slug>/DECK_BRIEF.md`
4. **Visual Plan (`prompts/step_4_visual_planner.md`)** → Vector illustration prompts (dark `#0E0920`, `#A78BFA` accent, zero text in images; HTML overlays)
5. **Slide Code (`prompts/step_5_slide_design_prompt.md`)** → React components in `src/components/slides/deckNN/SlideXX.tsx` + lean `deck.ts`
6. **Slide Review (`prompts/step_6_slide_review_prompt.md`)** → Screenshot review and targeted TSX/image fixes

---

## 7. Non-Negotiable Design Rules

- **Stage:** Fixed `1920×1080`, scaled uniformly via `transform: scale()`, never `display: none` for slide switching.
- **Safe Area:** `x: 100–1820`, `y: 72–940` (**100px bottom clearance** above nav pill), optically vertically centered (`margin: auto 0`).
- **Mobile-First Typography:** Content titles `38–42px` (Slide 01 Hero `104–120px` untouched), body `20–24px`, Bangla `.bangla` `20–22px` (`line-height: 1.5`), cards `24–28px`, badges `14–16px`.
- **Colors:** CSS variables only (`var(--accent)`, `var(--bg-card)`, `var(--cream)`, etc.).
- **Clean Manifests:** `deck.ts` < 150 lines, importing `SlideXX` components (`type: "custom"`).
- **Zero Clutter:** No debug badges (`LIVE STAGE`, `16:9 FIXED`, etc.). Official Programming Hero SVG logo in header.

---

## 8. Built Decks & Next Steps

- **Deck 01:** `01_sqa_foundations_mindset_career` (15 slides, `src/components/slides/deck01/`, status: `ready`)
- **Deck 02:** `02_sdlc_models_waterfall_vmodel_iterative` (14 slides, `src/components/slides/deck02/`, status: `ready`)
- **Deck 03:** `03_agile_scrum_qa_role_in_sprints` (22 slides, `src/components/slides/deck03_agile/`, status: `draft`, locked script in `script.ts`, brief + image prompts in `briefs/03_agile_scrum_qa_role_in_sprints/`, images in `public/slides/03_agile_scrum_qa_role_in_sprints/`). Story-driven ("Mim's First Sprint"). Introduced AGENTS.md rules 17–19 (fill & balance, large images, Lucide icons only) and a step-dot indicator in the viewer nav (`DeckViewer.tsx`).
- **Deck 04:** `04_stlc_test_deliverables_basic_test_planning` (23 slides, `src/components/slides/deck04_stlc/` with a shared `shared.tsx` of Grid/Lane/Sheet building blocks, status: `draft`, locked script in `script.ts`, brief + image prompts + visual spec in `briefs/04_stlc_test_deliverables_basic_test_planning/`, 4 images in `public/slides/04_stlc_test_deliverables_basic_test_planning/`). Every stepped slide uses `initialStep: 0` so each `[CLICK → step N]` cue is one click.
- **Deck 07 (M02 V01):** `07_requirements_analysis_user_stories` (10 slides, `src/components/slides/deck07_requirements/`, status: `draft`, locked script in `script.ts`, study files + brief + image prompts + visual spec in `briefs/07_requirements_analysis_user_stories/`, 2/3 images in `public/slides/07_requirements_analysis_user_stories/` — `d07_s06_1.png` pending quota/manual drop). Story-driven ("Tanvir's Tailor-to-Login Story") with 3 special visual forms (SVG branching tree on s05, sequential ProcessLane on s07, annotated Jira ticket US-101 on s08).
- **Deck 08 (M02 V02):** `08_test_scenario_identification` (10 slides, `src/components/slides/deck08_scenarios/`, status: `draft`, locked script in `script.ts`, study files + brief + image prompts + visual spec in `briefs/08_test_scenario_identification/`, 3/3 images verified in `public/slides/08_test_scenario_identification/`). Story-driven ("Nadia's Cox's Bazar Trip Checklist → E-Commerce Checkout Scenarios") with 3 special visual forms (SVG 1-to-Many tree on s04, 4-step ProcessLane on s05, US-201 Requirement-to-Scenario connector mapping on s08) plus the 6-column Checkout Test Scenario Matrix on s09.
- **Deck 09 (M02 V03):** `09_writing_test_cases_template_priority_traceability` (11 slides, `src/components/slides/deck09_test_cases/`, status: `draft`, locked script in `script.ts`, study files + brief + image prompts + visual spec in `briefs/09_writing_test_cases_template_priority_traceability/`, 2/2 images verified in `public/slides/09_writing_test_cases_template_priority_traceability/`). Story-driven ("Farhan's Biryani Recipe Card → Login & Registration Test Cases") with 3 special visual forms (Annotated Test Case Blueprint breakdown on s03, 2×2 Business Impact × Likelihood Risk Matrix on s06, Bidirectional RTM connector mapping on s08) plus coded Positive/Negative Login ComparisonSplit on s04 and Google Sheets Registration & Login tables on s09–s10.
- **Deck 10 (M02 V04):** `10_equivalence_partitioning_boundary_value_analysis` (10 slides, `src/components/slides/deck10_ep_bva/`, status: `draft`, locked script in `script.ts`, study files + brief + image prompts + visual spec in `briefs/10_equivalence_partitioning_boundary_value_analysis/`, 3/3 images verified in `public/slides/10_equivalence_partitioning_boundary_value_analysis/`). Story-driven ("Nabila's Theme Park Height Gate → Age, Amount & Password Length EP/BVA") with 3 special visual forms (3-Zone Number-Line Partition Bar on s03, Dual Number-Line 2-Point vs 3-Point BVA Track on s05, 3-Step Combined EP+BVA Horizontal Flow Lane on s06) plus Age/Amount Matrix on s08 and Password Length Executable Test Cases (`TC-PWD-01`–`06`) on s09.
- **Deck 11 (M02 V05):** `11_decision_table_state_transition_testing` (10 slides, `src/components/slides/deck11_dt_stt/`, status: `draft`, locked script in `script.ts`, study files + brief + image prompts + visual spec in `briefs/11_decision_table_state_transition_testing/`, images in `public/slides/11_decision_table_state_transition_testing/`). Story-driven ("Sadia's Café Counter → Checkout Discount Decision Table & Order Status State Diagram") with coded Decision Table anatomy (`2^N`), Don't-Care (`-`) collapsing, State Diagram vs State Table invalid-transition traps, and Checkout Walkthroughs.
- **Deck 12 (M02 V06):** `12_ai_assisted_test_case_generation_human_verification` (10 slides, `src/components/slides/deck12_ai_test_cases/`, status: `draft`, locked script in `script.ts`, study files + brief + image prompts + visual spec in `briefs/12_ai_assisted_test_case_generation_human_verification/`, 3/3 images verified in `public/slides/12_ai_assisted_test_case_generation_human_verification/`). Story-driven ("Tariq & His Super-Fast Intern → AI-Assisted Login Test Suite") with 3 special visual forms (4-Part R-C-C-F Prompt Lane on s03, 4-Step HITL Verification Gate Lane on s07, Production-Ready 6-Case Login Sheet `TC-LOG-01`–`06` on s09) plus Sanitized AC/Shadow AI split on s04, 4 Blind Spots Matrix2x2 on s06, and Raw AI Flaw Diagnostics on s08.
- **Course Demo Practice App — Phase 1 (2026-11-30):** `src/app/practice` ("Northwood Goods") — mocked storefront with Login, Registration, Profile, Cart, and a 3-step Checkout, linked from the deck hub nav (`/` → "Practice App"). Status tracked in `docs/DEMO_APP_STATUS.md`; seeded bugs (M03), REST API (M05), SQL DB (M06), and Playwright-hardening (M07–08) are deliberately deferred to later phases.
- **Next:** Use `sqa-script-coach` (e.g., *"Start Module 01 Video 02"*) to study, script, and generate `briefs/M<MM>_V<VV>_<slug>/DECK_BRIEF.md` from `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md`, then implement React slides under `sqa-ph-decks-isa/src/components/slides/deckNN/`.
