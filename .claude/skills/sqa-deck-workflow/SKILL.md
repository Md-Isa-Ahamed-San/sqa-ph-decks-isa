---
name: sqa-deck-workflow
description: >
  End-to-end React presentation deck workflow for Programming Hero's 90-video SQA course
  (sqa-ph-decks-isa). Provides the 6-step video-to-slide pipeline, 10 approved slide archetypes,
  React + GSAP slide boilerplates, CSS tokens, bilingual conventions, and verification commands.
  Use whenever creating, planning, redesigning, or reviewing any SQA course slide or deck.
---

# SQA Deck Workflow — Project Skill Reference

## Workspace Paths
- **Repo Root:** `c:\Users\User\Desktop\sqa\sqa-ph-decks-isa\` (package name: `ph-decks`)
- **Curriculum (Source of Truth):** `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md` (54 videos: 10 Core Modules + Bonus Module 11)
- **Full Blueprint:** `docs/PROJECT_BLUEPRINT.md`
- **Design Reference:** `docs/DESIGN_AND_TECH_GUIDE.md`
- **Production Prompts:** `prompts/step_1_study_prompt.md` → `prompts/step_6_slide_review_prompt.md`
- **Per-Deck Briefs:** `briefs/<slug>/DECK_BRIEF.md`

---

## The 6-Step Content-to-Slide Pipeline

1. **Step 1 — Study (`prompts/step_1_study_prompt.md`):** Deeply learn the topic from `docs/MASTER_CURRICULUM_AND_VIDEO_PLAN.md` (Bangla-English mix, one running example, zero invented facts). *(Tip: use the `sqa-script-coach` skill to run Steps 1–3 together.)*
2. **Step 2 — Script (`prompts/step_2_script_generate_prompt.md`):** Produce a locked spoken script (`s1`, `s2`, …; 60–110 words per slide, max 120).
3. **Step 3 — Deck Brief (`prompts/step_3_universal_deck_creation_prompt.md`):** Convert the locked script into `briefs/<NN_slug>/DECK_BRIEF.md` using the 10 approved archetypes.
4. **Step 4 — Visual Plan (`prompts/step_4_visual_planner.md`):** Decide which slides truly need vector illustrations (dark `#0E0920` bg, `#A78BFA` accent, zero text inside images; HTML overlays for labels). Save generated assets to `public/slides/<NN_slug>/`.
5. **Step 5 — Slide Code (`prompts/step_5_slide_design_prompt.md`):** Implement dedicated React components in `src/components/slides/deckNN/SlideXX.tsx` and wire `src/decks/NN_slug/deck.ts` + `meta.ts` + `src/decks/index.ts`.
6. **Step 6 — Visual Review (`prompts/step_6_slide_review_prompt.md`):** Capture screenshots via `agent-browser` or Playwright, audit spacing/type/overlays/reveal order, and apply targeted TSX fixes.

---

## Design System Contract (MANDATORY — read before coding any slide)

Every slide across all 54 videos must look like ONE product. The authoritative rules live in `docs/DESIGN_AND_TECH_GUIDE.md` **§9 (React Design System Contract)** and **§10 (Image Prompt Kit)**. Non-negotiables:

- **Tokens only** — CSS vars for all color/font/easing (`var(--accent)`, `rgba(var(--accent-rgb),…)`, `--font-*`). Zero hardcoded hex. This is what keeps the **theme switcher (`T`)** working — never bypass it.
- **One layout spine** — build on `SlideShell` (`~/components/ui/SlideShell`); `titleHighlight` always renders with the accent gradient.
- **One icon system** — Lucide via `<Icon>` / `<IconBadge>` from `~/components/ui/Icon`. **No emoji, no inline `<svg>`, no second icon pack.** Fixed sizes `sm20/md24/lg32/xl48`, stroke `1.75`, semantic `tone` (theme-tinted). `<IconBadge>` replaces the old emoji-in-circle pattern.
- **One motion system** — import easing/duration/stagger from `~/lib/motion` (`EASE_OUT_EXPO`, `EASE_SPRING`, `DUR`, `STAGGER`, `GSAP_DEFAULTS`). Non-stepped entrance = CSS `reveal dN`; stepped = `<StepReveal>`; choreography = GSAP + `GSAP_DEFAULTS`. Never hardcode a cubic-bezier/duration. Only animate `opacity`/`transform`/SVG-stroke; honor `prefers-reduced-motion`.
- **Type scale** — content title 38–42px, card title 24–28px, body 20–24px, `.bangla` 20–22px/lh1.5, pills 14–16px (Slide-01 hero 104–120px is the sole exception).
- **Min font floor (§9.6)** — any student-facing text ≥ **18px** (pills ≥14px). Never shrink teaching text to 11–15px to fit — cut words or split the slide. Only the corner page-number may go smaller.
- **Images** — Claude writes prompts only; the user generates in **Google Banana Pro** (§10). Reserve for hero/story moments; dark `#0E0920` + accent `#A78BFA`/cyan `#22D3EE`, **zero baked-in text** (labels are HTML overlays); save to `public/slides/<NN_slug>/`; reuse the `_style/anchor.png` reference image to lock style across the course.

- **Fill & Balance (AGENTS.md rule 17)** — content centered in the area under the header AND ≥ ~80% of it (≈600–700px tall); top gap ≈ bottom gap. Short content → enlarge type/cards/icons, don't leave a bottom void. Mobile viewers: body/Bangla ≥ 24px where space allows.
- **Large images (rule 18)** — framed image ≥ 1280px wide or full-bleed; text beside it ≤ ~500px; labels overlaid inside the image's empty zones, never in strips that shrink it.
- **Icons (rule 19)** — Lucide `<Icon>` only. **No emoji.**

Run the **Per-Slide Consistency Gate** (§9.5) before marking any slide done.

## Icon & Motion Quick Reference

```tsx
import { ShieldCheck, Bug } from "lucide-react";
import { Icon, IconBadge } from "~/components/ui/Icon";
import { EASE_OUT_EXPO, DUR, GSAP_DEFAULTS } from "~/lib/motion";

<Icon icon={ShieldCheck} size="md" tone="accent" />
<IconBadge icon={Bug} size="lg" tone="red" />
```

## Approved Slide Archetypes (Menu — Use Only What Fits)

| Archetype | Layout Class | Best For |
|---|---|---|
| `HeroTitle` | `slide-split` | Video opener: large hero title (`104–120px`) + 3 agenda chips |
| `StoryHook` | `slide-split` | Big shock stat or disaster story + 2 narrative panels |
| `ConceptSplit` | `slide-split` | Core definition/quote on left + detail cards on right |
| `ComparisonSplit` | `slide-split` | Left vs Right contrast (Good vs Bad, Scenario vs Case) |
| `ThreeColumn` | `slide-pad` | 3 equal pillars (QA vs QC vs Testing, 3 Requirement types) |
| `ProcessLane` | `slide-pad` | 4–5 sequential workflow cards |
| `CircularWheel` | `slide-pad` | 5–7 phase lifecycle using **Symmetrical Flanking Wheel** (ask: Auto vs Step-by-Step) |
| `Matrix2x2` | `slide-pad` | 4-quadrant matrix (Severity vs Priority) |
| `BugReportMonospace` | `slide-split` | Monospace ticket / test case / code blueprint |
| `RecapGrid` | `slide-pad` | 4 takeaway cards + closing Bangla punchline |

---

## Semantic CSS Variables (Never Hardcode Hex)

```css
var(--accent)          /* Primary highlight (#A78BFA default) */
var(--accent-rgb)      /* RGB triple for rgba() */
var(--bg-deep)         /* Deepest background */
var(--bg-card)         /* Card surface */
var(--cream)           /* Primary text */
var(--cream-muted)     /* Secondary text */
var(--cream-dim)       /* Tertiary text */
var(--green) / var(--red) / var(--blue) / var(--orange) / var(--purple)
var(--gray-line)       /* Borders / dividers */
var(--font-display)    /* Outfit */
var(--font-mono)       /* DM Mono */
var(--font-bangla)     /* Noto Sans Bengali */
```

---

## React Slide Boilerplates

### 1. Standard Content Slide with Step Reveals (`SlideXX.tsx`)
```tsx
"use client";

import React from "react";

export function Slide04({
  step = 1,
  isExport = false,
}: {
  step?: number;
  isExport?: boolean;
}) {
  const activeStep = isExport ? 4 : step;

  return (
    <div className="slide-pad" style={{ position: "relative", display: "flex", flexDirection: "column" }}>
      <div className="slide-header-area">
        <div className="slide-eyebrow reveal d1">Section · Eyebrow</div>
        <h2 className="slide-title reveal d2" style={{ fontSize: "40px", marginBottom: "6px" }}>
          Concise Slide <span className="hl">Title</span>
        </h2>
        <div className="bangla reveal d3" style={{ fontSize: "20px", color: "var(--cream-muted)", lineHeight: 1.5 }}>
          সহজ ও স্পষ্ট বাংলা সাবটাইটেল।
        </div>
      </div>

      {/* Optically centered main content with 100px bottom clearance */}
      <div style={{ margin: "auto 0", paddingBottom: "80px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
        {[1, 2, 3, 4].map((s) => {
          const isActive = !isExport && activeStep === s;
          const isPast = isExport || activeStep >= s;
          return (
            <div
              key={s}
              style={{
                background: "var(--bg-card)",
                border: isActive ? "1px solid rgba(var(--accent-rgb), 0.85)" : "1px solid var(--gray-line)",
                boxShadow: isActive ? "0 10px 30px rgba(0,0,0,0.6), 0 0 25px rgba(var(--accent-rgb), 0.25)" : "none",
                transform: isActive ? "translateY(-6px)" : "none",
                opacity: isPast ? 1 : 0.35,
                transition: "opacity 0.35s ease, transform 0.35s ease, border-color 0.35s ease",
                padding: "26px",
                borderRadius: "14px",
              }}
            >
              Step {s}
            </div>
          );
        })}
      </div>

      <div className="bottom-bar reveal d7" />
      <span className="page-num">04 / NN</span>
    </div>
  );
}
```

### 2. GSAP Choreographed Slide (`useGSAP` Pattern)
Activate the `gsap-react` and `gsap-timeline` skills before authoring complex animations. Always scope selectors to a `containerRef`, clean up automatically via `useGSAP`, and respect `prefers-reduced-motion` via `gsap.matchMedia()`.

```tsx
"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function SlideAnimated({ step = 0, isExport = false }: { step?: number; isExport?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (isExport) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gsap-item", {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
        });
      });
    },
    { scope: containerRef, dependencies: [step, isExport] },
  );

  return <div ref={containerRef} className="slide-pad">{/* ... */}</div>;
}
```

### 3. Lean Deck Manifest (`src/decks/NN_slug/deck.ts`)
```ts
import { defineDeck } from "~/lib/defineDeck";
import { meta } from "./meta";
import { Slide01, Slide02 } from "~/components/slides/deckNN";

export default defineDeck({
  meta,
  slides: [
    { type: "custom", component: Slide01, id: "slide-1", stepCount: 0, notes: "..." },
    { type: "custom", component: Slide02, id: "slide-2", stepCount: 4, initialStep: 1, notes: "..." },
  ],
});
```

---

## Parallel 2-Slide Subagent Build Protocol (Default for New Decks)

To avoid context dilution and generic card repetition on full decks (10–25 slides), use **1 Coordinator + `ceil(N / 2)` specialist subagents in batched waves of 4–5**:

1. **Coordinator Pre-Flight:** Lock `LOCKED_SCRIPT.md`, `DECK_BRIEF.md`, `VISUAL_SPEC.md` (with Character Sheet, Shared Objects, and varied per-slide `Form check`), and create `shared.tsx` + `meta.ts` before spawning subagents.
2. **Image Prompt Writing (Step 4, when 3+ images):** Dispatch `ceil(images / 2)` subagents (waves of 4–5), 2 image slides each, using the locked Character Sheet, Shared Objects, and §10.1 style block; Coordinator merges into `IMAGE_PROMPTS.md`. Keep actual **image generation** sequential after Image #1 passes (Image #1 becomes Reference #2 alongside `anchor.png`).
3. **Slide Building (Step 5):** Dispatch `ceil(N / 2)` subagents in **batched waves of 4–5**:
   - **Strict ownership:** Agent `k` writes **only** `Slide(2k-1).tsx` and `Slide(2k).tsx` (never edits `shared.tsx`, `index.ts`, `deck.ts`, or `script.ts`).
   - **Subagent handoff packet:** its 2 slides' brief/script/visual-spec blocks, exact `stepCount` + reveal order, previous/next slide titles & visual forms (for story transitions and layout variety), `shared.tsx` exports, and the §9 design contract.
   - **Visual craft goal:** Focus full attention on bespoke visuals — animated meters/bars, custom SVG paths/diagrams, timelines, flows, or GSAP/CSS choreography — while obeying CSS vars only, Lucide-only icons, ≥80% mobile fill, 100px bottom clearance, and `prefers-reduced-motion`.
4. **Coordinator Assembly & Continuity Gate:** Write `index.ts`, `deck.ts`, `script.ts`, register in `src/decks/index.ts`, verify `pnpm typecheck`, `pnpm lint`, `{click}`-to-`stepCount` sync, and review the full deck end-to-end so typography, spacing, and story pacing feel like one unified presentation.

---

## Verification Checklist (Before Reporting Done)

Run from repo root:
```powershell
pnpm typecheck
pnpm lint
```
For visual verification:
- Start `pnpm dev` and inspect slides at `1920×1080` via `agent-browser` or `npx tsx scripts/export-pdf.ts`.
- Confirm: zero horizontal/vertical overflow, **top gap ≈ bottom gap (rule 17)**, image slides use the large-image rule (18), no emoji (19), 100px bottom clearance above nav pill, legible mobile typography (`≥20px` body, `line-height: 1.5` Bangla), zero debug badges.

Post-task sync:
- Update `docs/PROJECT_BLUEPRINT.md` ("Built Decks & Next Steps") when a new deck is added.
- If `graphify-out/` exists and a new deck or structural files were added, run an incremental Graphify update (`/graphify . --update`), or remind the user to run `/graphify .` if not yet initialized.
