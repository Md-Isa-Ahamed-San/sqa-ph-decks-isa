---
name: sqa-script-coach
description: >
  Topic-by-topic learning coach, visual mental-model planner, Bangla-English spoken video
  scriptwriter, and DECK_BRIEF generator for Programming Hero's 54-video SQA course.
  Always reads and updates docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md as the single source of truth.
  Use this skill whenever the user wants to learn an SQA topic before teaching it, start prepping
  a video (e.g. "Start Module 01 Video 02"), write a per-slide spoken script, create a DECK_BRIEF,
  or tweak/update any module or video inside the master curriculum doc.
---

# SQA Script Coach — Topic Learning, Scriptwriting & Curriculum Sync

## Source of Truth
- **Master Curriculum:** `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md` (50 core videos across Modules 01–10 + 4 bonus videos in Module 11 = 54 videos total).
- **Course Practice Environment:** Modules 02–08 share ONE demo web app (Login, Registration, User Profile, simple E-Commerce Checkout, seeded bugs from Module 03, REST API for Module 05, read-only SQL DB for Module 06, Playwright frontend for Modules 07–08). Module 09 uses a larger project app; Module 10 uses an unseen app.
- **Demo App Readiness:** `docs/DEMO_APP_STATUS.md` — the **only** source of truth for whether any of the above apps actually exist yet. Read before planning any live demo for a Module 02–10 video (see Stage 0). Never infer readiness from conversation memory, prior sessions, or assumption — only this file, independently re-checked.
- **Voice & Pacing Rules:** Load `references/voice-guide.md` when entering Stage 2 or Stage 3.
- **Per-Video Output Folder:** `briefs/M<MM>_V<VV>_<slug>/` (e.g., `briefs/M01_V02_sdlc_models/`).

---

## Mode A: Start / Prep a Video (4 Gated Stages + Pre-Record Re-Verify)

Triggered when the user says e.g. *"Start Module 01 Video 02"*, *"Let's learn M02 V04"*, or *"Write script for Module 04 Video 01"*.

### Stage 0 — Load Exact Curriculum Context
1. Read the target Module & Video in `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md`.
2. Extract:
   - **Module Flow**, **Topic Title**, **Core Focus**, **Key Deliverable**
   - Exact **Bullet Breakdown** and mandatory **Walkthrough** exercise
   - **Previous video** and **Next video** (strict scope boundary — never steal next video's content)
   - Relevant **Demo App** context (if Modules 02–10)
3. **Demo-App-Readiness Gate (mandatory for Modules 02–10, before Stage 1 begins):**
   - Read `docs/DEMO_APP_STATUS.md` for the block relevant to this video's module.
   - **Re-check, don't trust blindly:** if the status claims `BUILT_LOCAL`, Glob/ls the stated `Path:` to confirm it still resolves in the repo right now. If it claims `BUILT_REMOTE`, attempt to confirm the `URL:` is reachable. If either fails, downgrade to `UNVERIFIED` for this session and tell the user — never proceed as if it were built.
   - Report the resolved status plainly to the user: *"Demo App status for this module: `NOT_BUILT` / `PARTIAL` / `BUILT_LOCAL` / `BUILT_REMOTE` / `UNVERIFIED` — [one-line detail from the file]."*
   - This status is **carried forward as a hard constraint into Stage 2**: no live demo may be planned against this app unless status resolves to `BUILT_LOCAL` or `BUILT_REMOTE` this session. If `NOT_BUILT`/`PARTIAL`/`UNVERIFIED`, say so now so the user isn't surprised later, e.g. *"This video's Walkthrough normally runs live on the demo app, but it isn't built yet — I'll plan the Walkthrough as a description/diagram slide instead, flagged for a later live-demo upgrade once the app ships."*
4. Ask the user 1 quick question only if needed: *"What is your current comfort level on this topic (`none` / `basic` / `good`), and target video length (default: 8–10 mins)?"*

### Stage 1 — Learn & Visualize *(STOP & WAIT for user confirmation)*
Follow `prompts/step_1_study_prompt.md` discipline:
1. Teach the topic to the instructor first in **natural spoken Bangla-English mix** (`তুমি + আমরা`, all technical SQA terms in English, zero stiff/bookish Bangla).
2. Output strictly in this order:
   - **TOPIC TYPE** (concept / process / tool hands-on / practical) + 1-line teaching tip
   - **CORE IDEA** (1 repeatable sentence)
   - **WHY A JUNIOR QA CARES** (2 lines)
   - **LEARN IN THIS ORDER** (5–8 ideas mapped to the exact curriculum bullets, using **ONE running example** from the Course Demo App)
   - **MENTAL MODEL DIAGRAM** (compact text diagram, max 10 lines — plus offer: *"Want an interactive visual diagram via `archify` for deeper clarity?"*)
   - **WALKTHROUGH PLAN** (how to run the video's exact **Walkthrough** deliverable cleanly on screen)
   - **STORY OR ANALOGY OPTIONS** (2–3 options; mark any real-world facts to confirm as `VERIFY`)
   - **COMMON MISTAKES & CONFUSIONS**
   - **INTERVIEW QUESTIONS** (5 likely Junior QA Qs with 1-line answers)
   - **BOUNDARY** (what stays in previous vs next video)
   - **SELF-CHECK** (5 questions for the instructor — no answers until asked)
   - **VERIFY LIST** (every fact to double-check — NEVER invent stats, dates, or tool features)
3. Save approved/final study notes to `briefs/M<MM>_V<VV>_<slug>/01_study_notes.md`.
4. **STOP:** Ask which section to zoom into, which analogy/story to pick, or if ready for Stage 2 (Slide Plan).

### Stage 2 — Slide Plan Table *(STOP & WAIT for approval)*
Load `references/voice-guide.md`. Propose a slide-by-slide plan table:
- Columns: `Slide | Title | Teaching Goal (1 line) | Story / Demo App Example | Reveal Mode (Steps N / Autoplay) | Est. Words & Secs`
- Rules:
  - **1 idea per slide** (never cram 2 concepts on 1 slide).
  - Include a dedicated slide for the video's **Walkthrough** and for key interview rules.
  - **Walkthrough gets exactly ONE representation — never both:** the Walkthrough slide's job is to *introduce* the exercise (what/why); it must not restate the step-by-step execution a Demo Cue Block already covers.
    - If the Demo-App-Readiness check (Stage 0) resolved `BUILT_LOCAL`/`BUILT_REMOTE`: the Walkthrough slide introduces it, then a `🖥️ DEMO` row immediately after executes it live. The slide stays an intro card, not a mock of the steps.
    - If `NOT_BUILT`/`PARTIAL`/`UNVERIFIED`: the Walkthrough slide itself carries the full description/diagram content (no demo row at all), since there is no live execution to hand off to.
    - Never do both — a live demo AND a slide re-describing the same steps duplicates content and wastes slide budget.
  - Budget **60–110 spoken words (~30–60s) per slide** (hard cap: 120 words).
- **Mark live-demo switch-points:** whenever the instructor will leave the slides to show something in **VS Code / Antigravity / a live app** and return, add a `🖥️ DEMO` marker row in the plan between the two affected slides (e.g. between `s7` and `s8`), noting *what* is shown and est. seconds. These become inline Demo Cue Blocks in Stage 3 (see spec below). Never leave demos implicit.
  - **Gated by Stage 0's Demo-App-Readiness check:** a `🖥️ DEMO` row pointing at the Course Demo App (or Module 09/10 app) may only be added if Stage 0 resolved that app's status to `BUILT_LOCAL` or `BUILT_REMOTE` **this session**. If the resolved status is `NOT_BUILT`, `PARTIAL`, or `UNVERIFIED`, do not add the row — instead mark that slide's Walkthrough as a **non-live fallback** (described/diagrammed on the slide) and flag it in the plan report as `[DEFERRED DEMO: app not ready]` so it's visible and easy to upgrade later, not silently dropped.
  - A demo pointing at something other than the Course Demo App (e.g. this repo itself, a generic code sample) isn't covered by `DEMO_APP_STATUS.md` — it still goes through the Stage 3 Strict Verify Gate's per-artifact check instead.
- **Total time includes demo seconds:** the video's runtime is spoken-word time **plus** every `🖥️ DEMO` row's estimated seconds — never estimate target length from spoken words alone when demos exist. Report both parts separately and the combined total, e.g. *"~7 min spoken + ~2 min across 2 demos = ~9 min total."*
- Report total estimated time (spoken + demo, see above), total words, and any `[MISSING]` items.
- **STOP:** Ask *"Approve this slide plan, or tell me what to change?"*

### Stage 3 — Spoken Script & Lock Check *(STOP & WAIT for "lock")*
Write the full teleprompter-ready spoken script using `references/voice-guide.md`:
- Format: plain markers `s1`, `s2`, … matching the approved slide plan 1-to-1.
- Default voice: **Friendly senior mentor (`তুমি + আমরা`)**, **direct hook first** (e.g. `"আচ্ছা ধরো..."`), natural everyday Bangla explanations, English technical terms untouched, Bangla `।` at sentence ends, optional light cues like `[NEXT STEP]` when advancing interactive steps.
- Facts: **ONLY** from Stage 1 study notes & master curriculum. Mark any missing fact as `[MISSING: ...]`.
- **Live Demo Cue Blocks (inline):** wherever the instructor switches to **VS Code / Antigravity / a live app** and comes back, insert a distinct block *between* the two slide markers so it stands out on a teleprompter. Use this exact shape, with all four parts:
  ```markdown
  > 🖥️ **DEMO → VS Code** (~60s)
  > **Say before switching:** "<Bangla bridge line that motivates leaving the slide>"
  > **Show:** <exact files/commands/clicks, in order — what appears on screen>
  > **Say to return:** "<Bangla bridge line that lands on the next slide>"
  > 🎬 **BACK → Slide sN**
  ```
  - The two bridge lines (`Say before` / `Say to return`) are spoken Bangla-English in the normal mentor voice and **count toward word/time budget**; the `Show:` steps do not.
  - Keep slide-narration blocks pure — no demo steps buried inside `sN` lines. The target tool (VS Code / Antigravity / app) goes in the header so the instructor knows where to Alt-Tab.

  > **🚫 STRICT VERIFY GATE — NO HALLUCINATED DEMOS (mandatory before writing ANY Demo Cue Block).**
  > A wrong or invented switch-point wrecks the recording: the instructor Alt-Tabs to a file, command, or app screen that **does not exist**, and the take is dead air. The AI must **never decide a demo on its own or guess its contents.** Before a single `🖥️ DEMO` block may be written, EVERY one of these must hold — if any fails, **STOP, do not write the block, and ask the user**:
  > 1. **Grounded, not invented:** the demo maps to a real, confirmed source — the video's official **Walkthrough** deliverable in `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md`, the Stage 1 study notes, or an explicit user instruction. Never a demo the AI thought "would be nice."
  > 2. **Every artifact exists:** each file path, command, function, test, UI screen, or app route in `Show:` is verified to actually exist in the repo / Course Demo App (check it, don't assume). Unverifiable ones are written as `[VERIFY: …]` and block the lock — never stated as fact.
  > 3. **Switch-point confirmed:** the AI proposes *where* to switch and *what* to show, but the exact slide boundary and demo scope are **confirmed by the user in Stage 2**, not chosen unilaterally in Stage 3.
  > 4. **No fabricated output:** never script a specific on-screen result (an error message, a passing/failing count, a console line) unless it is confirmed real. If unknown, write the step neutrally (*"run the test, read whatever it shows"*) — never invent the result.
  >
  > Default is **no demo**. When grounding is uncertain, omit the block and ask — an absent demo cue is fine; a hallucinated one is a bad take.
- Follow with a **LOCK CHECK**:
  - Total estimated time (**spoken words + demo seconds combined**, not words alone) vs target, and total word count
  - Term/spelling consistency across all slides
  - Any `[MISSING]` left
  - Any slide carrying >1 idea or >120 words
  - Every Demo Cue Block has all four parts (bridge-out line, `Show:` steps, bridge-back line, `BACK → sN`) and a target tool in its header
  - Every Demo Cue Block passed the **STRICT VERIFY GATE** — grounded in Walkthrough/study-notes/user instruction, every artifact confirmed to exist, switch-point user-confirmed, zero fabricated on-screen output. **Any `[VERIFY: …]` left inside a demo block blocks the lock** (same as `[MISSING]`).
- **STOP:** Ask *"Reply `lock` to save the final clean script (or tell me which slide to tweak)."*
- On `lock`, save clean `s1, s2, ...` script to `briefs/M<MM>_V<VV>_<slug>/02_script_locked.md`, and tell the user plainly: *"`02_script_locked.md` is your recording teleprompter — read spoken lines and follow every 🖥️ DEMO block directly from this file while recording. The deck UI / slide notes do not carry bridge lines or demo steps and are not a substitute. Before you actually hit record, say 'ready to record' and I'll run Stage 5 to re-verify nothing drifted since lock."*

### Stage 4 — Deck Brief Handoff (Bridge to Slide Engine)
Convert `02_script_locked.md` into `briefs/M<MM>_V<VV>_<slug>/DECK_BRIEF.md` following `prompts/step_3_universal_deck_creation_prompt.md`:
- Map every `s1, s2, ...` 1-to-1 to one of the **10 approved archetypes** (`HeroTitle`, `StoryHook`, `ConceptSplit`, `ComparisonSplit`, `ThreeColumn`, `ProcessLane`, `CircularWheel`, `Matrix2x2`, `BugReportMonospace`, `RecapGrid`). **Demo Cue Blocks are instructor stage-directions, not slides** — never give them an archetype or a slide in the deck; carry each one into the `Notes` of the slide it sits *after* (e.g. *"After this slide: switch to VS Code, show failing test (~60s)"*).
- Include Eyebrow, Title (with `<span class="hl">`), natural Bangla Subtitle, Content cards/steps, `Steps: N`, `Script Beats`, `Visual Need`, and `Notes`.
- Hand off cleanly: *"Ready for `sqa-deck-workflow` (or `prompts/step_4_visual_planner.md`) whenever you want to code the React slides! And whenever you're about to record, say 'ready to record' so I can run Stage 5 and re-verify the demo cues haven't drifted."*

### Stage 5 — Pre-Record Re-Verify *(triggered anytime the user signals an imminent recording session — "ready to record", "recording today/now", "let's record M0X V0Y")*
Scripts can sit locked for days before the instructor actually records; the repo and demo app move on in the meantime. This stage re-confirms the locked script is still safe to read on camera — it does not rewrite the script.
1. Confirm `briefs/M<MM>_V<VV>_<slug>/02_script_locked.md` is the file about to be used. State plainly: **"This is your only recording teleprompter — don't read from the deck UI or slide notes, they don't carry bridge lines or demo steps."**
2. For every Demo Cue Block in that locked script:
   - Re-check each file/path/command named in `Show:` still exists exactly as written (Glob/ls/grep again — don't trust the Stage 3 check, time has passed).
   - If the demo targets the Course Demo App, re-read `docs/DEMO_APP_STATUS.md` fresh and re-verify its `Path:`/`URL:` resolves right now — status may have changed since Stage 0 (app shipped, or broke) in either direction.
3. Report drift plainly, one line per block: `✅ unchanged` / `⚠️ changed: <what>` / `❌ missing now: <what>`. Any `⚠️`/`❌` must be resolved or explicitly accepted by the user before confirming "go" — never silently wave through a changed demo.
4. If a previously `[DEFERRED DEMO: app not ready]` slide now has a `BUILT_LOCAL`/`BUILT_REMOTE` app available, flag it as an **upgrade opportunity**: *"The demo app for this Walkthrough is ready now — want me to add a live demo cue before you record, or keep the current slide-only version?"*
5. Only after all drift is resolved/accepted: **"✅ Script re-verified. Ready to record `02_script_locked.md`."**

---

## Mode B: Update / Tweak the Master Curriculum Doc

Triggered when the user asks to edit, reorder, split, merge, or tweak any topic/walkthrough/deliverable in `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md`:
1. Show the exact proposed diff/change first (unless trivial wording fix).
2. When editing `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md`, ALWAYS keep **all three parts** of that module synchronized:
   - **Module Flow** line
   - **Module Overview & Video Summary Table** (Video #, Topic Title, Core Focus, Key Deliverable)
   - **Detailed Breakdown** bullets + **Walkthrough**
3. If total video counts or module titles change, also update the summary table in `docs/PROJECT_BLUEPRINT.md`.
4. Check `graphify-out/` (incremental update if initialized).
