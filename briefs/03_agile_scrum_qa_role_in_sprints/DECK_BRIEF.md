# Deck Brief: Mim's First Sprint — Agile & Scrum, QA's Role in Modern Sprints

## 1. Deck Metadata
- **Video Number:** 03 · **Module:** 01
- **Slug:** `03_agile_scrum_qa_role_in_sprints`
- **English Title:** Agile & Scrum: QA's Role in Modern Sprints
- **Bengali Title:** Agile ও Scrum: আধুনিক Sprint-এ QA-এর ভূমিকা
- **Tags:** `["agile","scrum","sprint","definition-of-done","shift-left","three-amigos"]`
- **Total Slides:** 22 (all `type: "custom"`, one file each: `src/components/slides/deck03/Slide01.tsx … Slide22.tsx`)
- **Script:** `LOCKED_SCRIPT.md` → `src/decks/03_agile_scrum_qa_role_in_sprints/script.ts` (register in `scriptRegistry`)
- **Interview Q&A:** by mouth, **no slides**. **No cue slides, no wheel, no next-video line.**

> `stepCount` below = number of visual states, derived from the script's `{click}` markers (a `{click each}` list of >4 items may stagger inside one step). These are **proposals for the Step 2 approval gate**, not final.

## 2. Slide Plan

Legend — **Visual:** 🖼 = AI image from `IMAGE_PROMPTS.md` (file in `public/slides/03_agile_scrum_qa_role_in_sprints/`) · 🎞 = coded animation (React `.reveal` / GSAP).

### Phase 1 — Why Agile exists (s1–s5)
| # | Title (EN) · Bangla line | Visual | Steps | Notes |
|---|---|---|---|---|
| 1 | **Mim's First Sprint** · Mim-এর প্রথম Sprint | 🖼 `s01-mim-first-day.png` as whole-slide + HTML title | 1 (autoplay) | Hook: QA who tests only at the end sits idle in week 1, drowns on the last day |
| 2 | **The old way: Waterfall** · পুরোনো পদ্ধতি | 🎞 5-month calendar bar fills Month 1→5; at Month 5 a bomb/red flag lands on "Login lockout" | 2 | Month 1 requirements, 2–4 dev, Month 5 QA sees lockout bug with no unlock path |
| 3 | **The Agile way** · একই গল্প, নতুন পদ্ধতি | 🎞 two 1-week loops; BUG found Week 1 → small "unlock email" card slides into Sprint 2 | 2 | Same bug, cheap fix because feedback was early |
| 4 | **The Manifesto, simply** · চারটা জোড়া value | 🎞 4 Left-vs-Right weighted rows (`VALUE MORE` > `STILL NEEDED`, animated 70/30 bar) + Step 5 myth-buster callout. `Form check: shape=two sides (weighted priority pairs); form=4 Left-vs-Right weighted rows; why=matches "বাম পাশ বেশি important, ডান পাশও দরকার"` | 5 | Each click explains the English pair in plain Bangla + Mim/Login example; click 5: Docs ≠ none, Agile ≠ no planning. Verify wording (GUIDELINES §6) |
| 5 | **Agile = idea, Scrum = road** · চিন্তা বনাম রাস্তা | 🎞 map with a road drawing itself (SVG stroke) from "Agile" pin to "Scrum" milestones; Kanban/XP as faint side roads | 2 | Agile is mindset; Scrum is one framework |

### Phase 2 — Team, artifacts, "done" (s6–s12)
| # | Title · Bangla line | Visual | Steps | Notes |
|---|---|---|---|---|
| 6 | **Meet the team** · তিনটা accountability | 🖼 `s06-three-hats-team.png` + HTML name/role tags revealed per step | 4 | PO Nadia → SM Karim → Developers (Sabbir, Tania, Mim) → "QA = job title, Developers = Scrum accountability" |
| 7 | **Three artifacts** · তিনটা artifact | 🎞 Product Backlog cards (Login, Registration, Profile, Checkout) → Login moves to Sprint Backlog → Increment | 3 | Registration stays in backlog |
| 8 | **Mim's story card LGN-12** · Sprint Goal আর AC | 🎞 story-card mock: Sprint Goal line, then AC1–AC4 tick in; test user chip `rahim@test.com / Pass@123` | 2 | AC = per story |
| 9 | **What does "done" mean?** · "Done" মানে কী? | 🖼 `s09-three-meanings-of-done.png` + HTML bubble text overlays per step | 3 | Sabbir / Nadia / Mim each mean something different → DoD |
| 10 | **Definition of Done** · DoD checklist | 🎞 checklist ticks in; last item ✘ red (open High bug) → story drops back to backlog; closing line "AC = per story · DoD = all stories" | 3 | "One example team's DoD" label mandatory |
| 11 | **Door in, door out** · ঢোকার দরজা, বেরোনোর দরজা | 🎞 two gates drawn in SVG: DoR (entry, dashed "team practice" badge) → sprint → DoD (exit, solid "Scrum" badge) | 2 | DoR is not in the Scrum Guide |
| 12 | **DoD vs Beta** · Sprint-এর শেষ বনাম user-এর মতামত | 🖼 `s12-game-build-stages.png` + HTML stage tags | 3 | "Many game teams…"; Daily login reward story |

### Phase 3 — The sprint & QA's job (s13–s17)
| # | Title · Bangla line | Visual | Steps | Notes |
|---|---|---|---|---|
| 13 | **The Sprint = a time box** · সময়ের box | 🎞 calendar of 10 day-cells filling; box never grows; one card drops back to Product Backlog | 3 | Fixed length, usually re-planned |
| 14 | **The events** · Sprint-এর event | 🎞 timeline with 4 event icons; timebox chips; Refinement as a thin continuous bar underneath | 5 | Timeboxes = max for a 1-month sprint |
| 15 | **Shift-left** · যত আগে test, তত সস্তা | 🖼 `s15-house-inspector.png` + HTML labels ("shift-left" arrow animates left) | 2 | House analogy only here |
| 16 | **Three Amigos** · তিন বন্ধুর কথা | 🖼 `s16-three-amigos.png` + HTML 3 questions revealed per step, then "→ AC" | 3 | Team practice, not an official event |
| 17 | **Mim in every event** · প্রতিটা event-এ Mim | 🎞 five icon rows (Refinement, Planning, Daily, Review, Retro) with Mim's contribution; Daily shows the sample update card (BUG-45 + blocker) | 5 | |

### Phase 4 — Inside the sprint, board & recap (s18–s22)
| # | Title · Bangla line | Visual | Steps | Notes |
|---|---|---|---|---|
| 18 | **The mini-waterfall trap** · Day 9-এর ফাঁদ | 🎞 10-day bar: dev fills Day 1–8, test squeezed into Day 9 (compressing animation) → fix = Daily Scrum warning on Day 3/4 | 2 | Mim speaks up early |
| 19 | **Mim's 10 days** · ১০ দিনের timeline | 🎞 Day 1→10 timeline: tests drawn Day 1–2, build Day 3, BUG-45 Day 4, fix/retest Day 5, AC Day 6–7, regression Day 8, DoD Day 9, Review/Retro Day 10 | 5 | Mirror of s2: bug caught early |
| 20 | **If BUG-45 appears on Day 9** · যদি দেরিতে ধরা পড়ে | 🎞 fork: "fix now" / "log, plan next sprint"; tag "team + PO decide openly" | 2 | Mim's job: steps to reproduce, impact, DoD reminder |
| 21 | **The sprint board** · Board-এ LGN-12 | 🎞 mock board To Do → In Progress → In Testing → Done; card moves Day 3/Day 9; BUG-45 card linked on Day 4 (steps, expected, actual) | 4 | **Slide-first demo — nothing live** |
| 22 | **The whole picture** · পুরো ছবি | 🎞 builds up: Agile → Scrum → 3 accountabilities → 3 artifacts (+DoD) → 4 events (+Refinement) → Mim in each. Final line: "QA শেষে একা না, পুরো sprint জুড়ে team-এর সাথে" | 5 | Recap only |

## 3. Images needed (6)
`s01`, `s06`, `s09`, `s12`, `s15`, `s16` — prompts in `IMAGE_PROMPTS.md`. Everything else is coded (no image needed).

## 4. Files Claude will create/modify *after approval* (Step 3)
- `src/components/slides/deck03/Slide01.tsx … Slide22.tsx` + `index.ts`
- `src/decks/03_agile_scrum_qa_role_in_sprints/deck.ts` (<150 lines) + `script.ts`
- `src/decks/index.ts` — register meta, lazy deck import, `scriptRegistry` entry
- `docs/PROJECT_BLUEPRINT.md`, `docs/VIDEO_PROGRESS.md` (Tier 2 sync)

## 5. Verification
`pnpm typecheck` · `pnpm lint` · render each slide at 1920×1080 (`agent-browser` or `npx tsx scripts/export-pdf.ts`): zero overflow, 100 px bottom clearance, crisp Bangla, no hardcoded hex, every `{click}` in the script maps to a step. Preview: `http://localhost:3000/deck/03_agile_scrum_qa_role_in_sprints`.
