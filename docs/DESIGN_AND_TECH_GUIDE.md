# Presentation Design & Technical Implementation Guide
**Project:** *Programming Hero — SQA Foundations & Advanced Presentation Deck*  
**Master Presentation File:** [`start-your-qa-career.html`](file:///c:/Users/User/Desktop/sqa/start-your-qa-career.html)  
**Standard Stage Resolution:** `1920 × 1080` (Locked 16:9 Widescreen Matrix Scaling)  
**Target Deck Capacity:** 90+ Slides  

---

## Table of Contents
1. [Core Architecture & Philosophy](#1-core-architecture--philosophy)
2. [Dynamic Theme Engine (Zero-Dependency & Live Switcher)](#2-dynamic-theme-engine-zero-dependency--live-switcher)
3. [Slide Archetypes & HTML Skeletons (For 90+ Slides)](#3-slide-archetypes--html-skeletons-for-90-slides)
   - [Archetype 1: Hero / Course Title](#archetype-1-hero--course-title)
   - [Archetype 2: Story Hook / Big Shock Stat](#archetype-2-story-hook--big-shock-stat)
   - [Archetype 3: Definition & Split Concept](#archetype-3-definition--split-concept)
   - [Archetype 4: 3-Column / 4-Column Comparison Grid](#archetype-4-3-column--4-column-comparison-grid)
   - [Archetype 5: Interactive Tree / Career Roadmap](#archetype-5-interactive-tree--career-roadmap)
   - [Archetype 6: Skill Equation & T-Shape Profile](#archetype-6-skill-equation--t-shape-profile)
   - [Archetype 7: Circular Multi-Phase Lifecycle Wheel](#archetype-7-circular-multi-phase-lifecycle-wheel)
   - [Archetype 8: Step-by-Step Progressive Reveal Stage](#archetype-8-step-by-step-progressive-reveal-stage)
   - [Archetype 9: Bug Report Blueprint & Expected vs Actual](#archetype-9-bug-report-blueprint--expected-vs-actual)
   - [Archetype 10: Summary & Takeaway Matrix](#archetype-10-summary--takeaway-matrix)
4. [Component & Micro-UI Design System](#4-component--micro-ui-design-system)
5. [Animation Engine & Motion Lifecycle](#5-animation-engine--motion-lifecycle)
6. [Scaling to 90+ Slides: Navigation, Jump Dialog & Performance](#6-scaling-to-90-slides-navigation-jump-dialog--performance)
7. [Step-by-Step Checklist for Adding New Slides](#7-step-by-step-checklist-for-adding-new-slides)
8. [Modular Slide Architecture & Build System (`build.py`)](#8-modular-slide-architecture--build-system-buildpy)

---

## 1. Core Architecture & Philosophy

The presentation is built as a **zero-dependency, single-file HTML/CSS/JS engine** engineered specifically for high-stakes video recordings, live workshops, and classroom lectures:

- **Zero Build Tools & Zero NPM Dependencies:** Runs anywhere — instantly opens in Chrome, Edge, Firefox, or Safari from disk or a local file server.
- **Fixed 16:9 Canvas (1920×1080):** Uses dynamic uniform matrix scaling (`Math.min(window.innerWidth/1920, window.innerHeight/1080)`) so typography, SVGs, and absolute layouts are **100% pixel-identical** on any screen, projector, or recording resolution.
- **Bilingual Bengali & English Pairing:** Integrates Google Fonts (`Outfit` for crisp geometric English headings, `DM Mono` for code/tools/metrics, and `Noto Sans Bengali` for natural Bengali prose).
- **GPU-Accelerated Transitions:** All animations leverage hardware-accelerated transforms (`translate`, `scale`, `stroke-dashoffset`) with zero CPU paint thrashing.

---

## 2. Dynamic Theme Engine (Zero-Dependency & Live Switcher)

All theme palettes are embedded directly inline inside [`start-your-qa-career.html`](file:///c:/Users/User/Desktop/sqa/start-your-qa-career.html). This guarantees the file remains a **100% self-contained standalone deck** that opens flawlessly in Google Chrome via double-click (`file://` protocol), where external CSS `<link>` tags are blocked by browser security.

Pre-configured standalone reference files are also preserved in the [`./themes/`](file:///c:/Users/User/Desktop/sqa/themes/) directory.

### 2.1 How to Switch Themes

#### Method A: Live In-Deck Theme Switcher (Instant & Persisted — Recommended)
1. **Keyboard Shortcut:** Press **`T`** anywhere in the presentation to open the **Theme Palette Modal**.
2. Click any theme (**PH Royal Purple**, **PH Neon Violet**, **PH Brand Faithful**, **Cyber Cyan**, **Sunset Amber**) — all 15+ slides, glows, SVGs, and cards update immediately with **zero page reload**.
3. **Persistence:** Your choice is automatically saved to `localStorage` (`qa-deck-theme`), so refreshing or reopening keeps your chosen theme.
4. **Top-Left Hotzone:** You can also hover in the top-left corner and click the **`🎨`** button to open the modal.

#### Method B: Hardcode Active Theme via HTML Attribute
If you want to lock the deck to a specific theme without relying on `localStorage`:
In [`start-your-qa-career.html`](file:///c:/Users/User/Desktop/sqa/start-your-qa-career.html#L2), simply set `data-theme` on the opening `<html>` tag:

```html
<!-- Default is PH Royal Purple -->
<html lang="en" data-theme="ph-neon-violet">
<!-- OR: data-theme="ph-brand" -->
<!-- OR: data-theme="cyber-cyan" -->
<!-- OR: data-theme="sunset-amber" -->
```

#### Method C: Swap the Base `:root` CSS
If you want to change the permanent fallback values, copy any theme block from [`./themes/*.css`](file:///c:/Users/User/Desktop/sqa/themes/) and paste it directly into the `:root { ... }` block at line 31 in `start-your-qa-career.html`.

---

### 2.2 Built-In Themes
| Theme ID | Display Name | Accent | Background | Aesthetic Character | Reference File |
|---|---|---|---|---|---|
| `ph-royal-purple` | **PH Royal Purple** *(Default)* | `#A78BFA` | `#0E0920` | Sophisticated regal violet, deep twilight cards, crisp lavender text | [`themes/ph-royal-purple.css`](file:///c:/Users/User/Desktop/sqa/themes/ph-royal-purple.css) |
| `ph-neon-violet` | **PH Neon Violet** | `#B07CFF` | `#0D0A1A` | Programming Hero website neon aesthetic with vibrant magenta/violet bloom | [`themes/ph-neon-violet.css`](file:///c:/Users/User/Desktop/sqa/themes/ph-neon-violet.css) |
| `ph-brand` | **PH Brand Faithful** | `#7E2CC2` | `#0E0122` | Exact Programming Hero extracted button purple `#7E2CC2` and `#5056E5` | [`themes/ph-brand.css`](file:///c:/Users/User/Desktop/sqa/themes/ph-brand.css) |
| `cyber-cyan` | **Cyber Cyan** | `#00F0FF` | `#080C14` | Linear / Vercel modern DevOps vibe, electric azure and arctic white | [`themes/cyber-cyan.css`](file:///c:/Users/User/Desktop/sqa/themes/cyber-cyan.css) |
| `sunset-amber` | **Sunset Amber** | `#F59E0B` | `#131215` | Sublime Text / Monokai warm gold, warm basalt cards, and high energy | [`themes/sunset-amber.css`](file:///c:/Users/User/Desktop/sqa/themes/sunset-amber.css) |

---

### 2.3 Adding a New Custom Theme
To add a new custom theme (e.g. `emerald-mint`):
1. In `start-your-qa-career.html` under `<style>`, add a new block:
```css
[data-theme="emerald-mint"] {
    --theme-name: 'Emerald Mint';
    --accent: #10B981;
    --accent-dim: #059669;
    --accent-rgb: 16, 185, 129;
    --accent-contrast-text: #042014;
    --circle-bg: #0B1C14;
    --bg-deep: #07150E;
    --bg-card: #0E2218;
    --bg-card-2: #142E20;
    --bg-card-hover: #1B3B2A;
    --stage-bg: #040D09;
    --slide-bg: #07150E;
    --cream: #F0FDF4;
    --cream-muted: #86EFAC;
    --cream-dim: #4ADE80;
    --qc-accent: #38BDF8;
    --qc-accent-rgb: 56, 189, 248;
    --test-accent: #FBBF24;
    --test-accent-rgb: 251, 191, 36;
    --green: var(--accent);
    --green-dim: var(--accent-dim);
    --green-glow: rgba(var(--accent-rgb), 0.16);
    --green-bg: rgba(var(--accent-rgb), 0.08);
    --red: #EF4444;
    --red-bg: rgba(239, 68, 68, 0.1);
    --red-border: rgba(239, 68, 68, 0.25);
    --blue: #38BDF8;
    --blue-bg: rgba(56, 189, 248, 0.1);
    --blue-border: rgba(56, 189, 248, 0.25);
    --orange: #F59E0B;
    --orange-bg: rgba(245, 158, 11, 0.1);
    --orange-border: rgba(245, 158, 11, 0.25);
    --purple: #A78BFA;
    --purple-bg: rgba(167, 139, 250, 0.1);
    --purple-border: rgba(167, 139, 250, 0.25);
    --yellow: #FBBF24;
    --gray-line: rgba(255, 255, 255, 0.08);
}
```
2. Add an option card inside the `#themeModalBackdrop` modal markup:
```html
<div class="theme-option" data-set-theme="emerald-mint">
    <div class="theme-swatch" style="background: linear-gradient(135deg, #10B981, #07150E);"></div>
    <div class="theme-meta">
        <div class="theme-name">Emerald Mint</div>
        <div class="theme-desc">Fresh mint & deep emerald forest</div>
    </div>
</div>
```

---

### 2.4 How Semantic Variables Work in CSS
When designing any slide or component, **never use hardcoded colors**. Always use semantic CSS variables:

```css
/* Card Surface */
background: var(--bg-card);
border: 1px solid rgba(var(--accent-rgb), 0.25);

/* Headings & Text */
color: var(--cream);        /* 100% white/cream primary */
color: var(--cream-muted);  /* Secondary description text */
color: var(--accent);       /* Highlighted accent words */

/* Soft Glows & Ambient Highlights */
box-shadow: 0 0 25px rgba(var(--accent-rgb), 0.15);
background: rgba(var(--accent-rgb), 0.08);

/* Solid Accent Elements (like Badges, Active Nodes) */
background: var(--accent);
color: var(--accent-contrast-text); /* Auto-contrasting dark text */
```

---

## 3. Slide Archetypes & HTML Skeletons (For 90+ Slides)

When scaling to 90+ slides, you do not invent layouts from scratch. Every technical lesson fits into one of these **10 battle-tested archetypes**. Copy and paste these skeletons directly into your deck.

---

### Archetype 1: Hero / Course Title
Use for module openers, chapter starts, and introduction slides.

```html
<section class="slide" data-notes="Welcome to the module. State the 3 learning objectives clearly.">
    <div class="slide-pad" style="display: flex; flex-direction: column; justify-content: center; align-items: flex-start;">
        <div class="slide-eyebrow reveal d1">MODULE 01 • SQA FOUNDATIONS</div>
        <h1 class="slide-title reveal d2" style="font-size: 72px; line-height: 1.1; margin-bottom: 24px;">
            Software Quality Assurance <br><span class="hl">(SQA) তে ক্যারিয়ার</span>
        </h1>
        <p class="reveal d3" style="font-family: var(--font-bangla); font-size: 26px; color: var(--cream-muted); margin-bottom: 48px; max-width: 900px;">
            কীভাবে শুরু করবেন, কী কী শিখবেন, এবং কোন ক্যারিয়ার ট্র্যাকটি আপনার জন্য সঠিক
        </p>
        <div class="reveal d4" style="display: flex; gap: 16px;">
            <div class="tool-tag" style="padding: 10px 20px; font-size: 16px;">🎯 Roadmap</div>
            <div class="tool-tag" style="padding: 10px 20px; font-size: 16px;">⚙️ Automation</div>
            <div class="tool-tag" style="padding: 10px 20px; font-size: 16px;">💼 Job Ready</div>
        </div>
        <div class="bottom-bar"></div>
        <span class="page-num">01 / 90</span>
    </div>
</section>
```

---

### Archetype 2: Story Hook / Big Shock Stat
Use to establish urgency, real-world case studies, or financial impact of software failure.

```html
<section class="slide" data-notes="Tell the story in 60 seconds. Mention how small units caused millions in loss.">
    <div class="slide-pad">
        <div class="slide-eyebrow reveal d1">CASE STUDY • REAL WORLD IMPACT</div>
        <h2 class="slide-title reveal d2">The Cost of a <span class="hl" style="color: var(--red);">Single Bug</span></h2>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 50px; align-items: center;">
            <!-- Left: Shock Stat -->
            <div class="reveal d3" style="background: var(--bg-card); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 16px; padding: 48px; text-align: center;">
                <div style="font-family: var(--font-display); font-size: 110px; font-weight: 900; color: var(--red); line-height: 1;">
                    $125M
                </div>
                <div style="font-family: var(--font-mono); font-size: 20px; color: var(--cream-muted); margin-top: 16px;">
                    Mars Climate Orbiter Disintegration
                </div>
            </div>

            <!-- Right: Explanatory Breakdown -->
            <div class="reveal d4" style="display: flex; flex-direction: column; gap: 20px;">
                <div style="background: var(--bg-card); border-left: 4px solid var(--red); border-radius: 0 12px 12px 0; padding: 24px;">
                    <div style="font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--cream);">Unit Mismatch</div>
                    <div style="font-family: var(--font-bangla); font-size: 18px; color: var(--cream-muted); margin-top: 6px;">
                        এক টিম ব্যবহার করেছিল Metric unit (Newton-seconds), অন্য টিম Imperial unit (Pound-seconds)।
                    </div>
                </div>
                <div style="background: var(--bg-card); border-left: 4px solid var(--accent); border-radius: 0 12px 12px 0; padding: 24px;">
                    <div style="font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--accent);">QA Lesson</div>
                    <div style="font-family: var(--font-bangla); font-size: 18px; color: var(--cream-muted); margin-top: 6px;">
                        কোডিং ঠিক থাকা সত্ত্বেও Integration ও System verification না থাকলে পুরো প্রজেক্ট ধসে পড়তে পারে।
                    </div>
                </div>
            </div>
        </div>

        <div class="bottom-bar"></div>
        <span class="page-num">02 / 90</span>
    </div>
</section>
```

---

### Archetype 3: Definition & Split Concept
Use for core principles (e.g. What is QA, Shift-Left Testing, Agile vs Waterfall).

```html
<section class="slide" data-notes="Explain the core purpose in the left box, then give day-to-day responsibilities on the right.">
    <div class="slide-pad">
        <div class="slide-eyebrow reveal d1">CORE CONCEPT</div>
        <h2 class="slide-title reveal d2">What is <span class="hl">Software QA?</span></h2>

        <div style="display: grid; grid-template-columns: 1fr 1.15fr; gap: 40px; margin-top: 40px; align-items: stretch;">
            <!-- Left: Hero Definition Card -->
            <div class="reveal d3" style="background: var(--bg-card); border: 1px solid rgba(var(--accent-rgb), 0.35); border-radius: 16px; padding: 44px; display: flex; flex-direction: column; justify-content: center;">
                <span class="tool-tag" style="align-self: flex-start; margin-bottom: 20px;">Primary Purpose</span>
                <div style="font-family: var(--font-display); font-size: 34px; font-weight: 800; color: var(--cream); line-height: 1.3;">
                    Ensure software works as intended and users never get blocked.
                </div>
                <div style="font-family: var(--font-bangla); font-size: 24px; color: var(--accent); margin-top: 16px; font-weight: 600;">
                    Software যেন ঠিকঠাক কাজ করে এবং ইউজার যেন কোনো কারণে আটকে না যায়।
                </div>
            </div>

            <!-- Right: 3 Key Pillars -->
            <div class="reveal d4" style="display: flex; flex-direction: column; gap: 16px;">
                <div style="background: var(--bg-card); border-radius: 12px; padding: 22px 28px; border: 1px solid rgba(255,255,255,0.08);">
                    <div style="font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--accent);">1. Prevent Bugs Early</div>
                    <div style="font-family: var(--font-bangla); font-size: 18px; color: var(--cream-muted); margin-top: 4px;">Requirements ধাপ থেকেই ভুল ধরা যাতে ডেভেলপমেন্ট সময় অপচয় না হয়।</div>
                </div>
                <div style="background: var(--bg-card); border-radius: 12px; padding: 22px 28px; border: 1px solid rgba(255,255,255,0.08);">
                    <div style="font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--cream);">2. Verify Functionality</div>
                    <div style="font-family: var(--font-bangla); font-size: 18px; color: var(--cream-muted); margin-top: 4px;">সব বাটন, ফর্ম এবং এপিআই কাঙ্ক্ষিতভাবে কাজ করছে কিনা যাচাই করা।</div>
                </div>
                <div style="background: var(--bg-card); border-radius: 12px; padding: 22px 28px; border: 1px solid rgba(255,255,255,0.08);">
                    <div style="font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--cream);">3. Protect User Experience</div>
                    <div style="font-family: var(--font-bangla); font-size: 18px; color: var(--cream-muted); margin-top: 4px;">স্পিড, সিকিউরিটি এবং ইন্টারফেস ব্যবহারবান্ধব রাখা।</div>
                </div>
            </div>
        </div>

        <div class="bottom-bar"></div>
        <span class="page-num">03 / 90</span>
    </div>
</section>
```

---

### Archetype 4: 3-Column / 4-Column Comparison Grid
Use for direct multi-entity comparisons (e.g. QA vs QC vs Testing, Smoke vs Sanity vs Regression, Manual vs Automation).

```html
<section class="slide" data-notes="Read columns left to right. Contrast prevention vs detection.">
    <div class="slide-pad">
        <div class="slide-eyebrow reveal d1">COMPARISON</div>
        <h2 class="slide-title reveal d2">QA vs QC vs <span class="hl">Testing</span></h2>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 36px;">
            <!-- Column 1 -->
            <div class="reveal d3" style="background: var(--bg-card); border: 1px solid rgba(var(--accent-rgb), 0.35); border-radius: 14px; padding: 32px 26px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                    <span style="font-family: var(--font-display); font-size: 32px; font-weight: 800; color: var(--accent);">QA</span>
                    <span style="font-family: var(--font-mono); font-size: 12px; background: rgba(var(--accent-rgb),0.15); color: var(--accent); padding: 4px 10px; border-radius: 10px;">PREVENT</span>
                </div>
                <div style="font-family: var(--font-bangla); font-size: 20px; font-weight: 600; color: var(--cream); margin-bottom: 20px;">
                    ভুল যেন না হয় তার পুরো প্রক্রিয়া ঠিক করা
                </div>
                <div style="background: rgba(0,0,0,0.3); border-radius: 8px; padding: 14px; font-size: 15px; color: var(--cream-muted);">
                    Focus: Process improvement, requirements analysis, risk detection.
                </div>
            </div>

            <!-- Column 2 -->
            <div class="reveal d4" style="background: var(--bg-card); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 32px 26px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                    <span style="font-family: var(--font-display); font-size: 32px; font-weight: 800; color: var(--qc-accent);">QC</span>
                    <span style="font-family: var(--font-mono); font-size: 12px; background: rgba(var(--qc-accent-rgb),0.15); color: var(--qc-accent); padding: 4px 10px; border-radius: 10px;">INSPECT</span>
                </div>
                <div style="font-family: var(--font-bangla); font-size: 20px; font-weight: 600; color: var(--cream); margin-bottom: 20px;">
                    বানানো প্রোডাক্ট ঠিক আছে কিনা চেক করা
                </div>
                <div style="background: rgba(0,0,0,0.3); border-radius: 8px; padding: 14px; font-size: 15px; color: var(--cream-muted);">
                    Focus: Product verification, quality gates, release criteria.
                </div>
            </div>

            <!-- Column 3 -->
            <div class="reveal d5" style="background: var(--bg-card); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 32px 26px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                    <span style="font-family: var(--font-display); font-size: 32px; font-weight: 800; color: var(--test-accent);">Testing</span>
                    <span style="font-family: var(--font-mono); font-size: 12px; background: rgba(var(--test-accent-rgb),0.15); color: var(--test-accent); padding: 4px 10px; border-radius: 10px;">EXECUTE</span>
                </div>
                <div style="font-family: var(--font-bangla); font-size: 20px; font-weight: 600; color: var(--cream); margin-bottom: 20px;">
                    সফটওয়্যার সরাসরি চালিয়ে বাগ খুঁজে বের করা
                </div>
                <div style="background: rgba(0,0,0,0.3); border-radius: 8px; padding: 14px; font-size: 15px; color: var(--cream-muted);">
                    Focus: Test execution, bug reporting, manual & automated suites.
                </div>
            </div>
        </div>

        <div class="bottom-bar"></div>
        <span class="page-num">04 / 90</span>
    </div>
</section>
```

---

### Archetype 5: Interactive Tree / Career Roadmap
Use when showing hierarchical branches, career progressions, or modular tech stacks.

**Key Architecture Rules:**
- Use an SVG layer `<svg class="roadmap-svg" viewBox="0 0 1400 550">` behind card elements.
- The root card sits on the left (`X: 350, Y: 270`).
- Branch curves use cubic Béziers: `d="M 350 270 C 720 270, 720 [Y_target], 1090 [Y_target]"`.
- CSS keyframe `drawPath` draws `stroke-dashoffset` to 0.
- Replayable on slide enter via `.anim-active` trigger in JavaScript.

---

### Archetype 6: Skill Equation & T-Shape Profile
Use when explaining role expectations, seniority formulas (e.g. Junior + Mid + Senior = Lead), or skill depth vs breadth.

**Layout Formula:**
- Row 1: `Card 1` + `Card 2` + `Card 3` = `RESULT BLOCK` (1.3x size, solid accent fill with `color: var(--accent-contrast-text)`).
- Row 2: SVG T-Shape visual showing Horizontal Bar ("Broad General Knowledge") and Vertical Stem ("Deep Specialized Mastery").

---

### Archetype 7: Circular Multi-Phase Lifecycle Wheel
Use for cycles that repeat indefinitely (e.g. SDLC 7 phases, CI/CD pipeline, Test Automation cycle).

> [!IMPORTANT]
> **MANDATORY RULE FOR ANY WHEEL / CIRCULAR SLIDE:**  
> Whenever creating or updating a wheel or circular flow slide, **ALWAYS** use the **Symmetrical Flanking Wheel Pattern** (Archetype 7B below) and **ASK THE USER** before building:
> 1. **Auto Wheel:** Continuous animated loop (hub scales in, ring draws clockwise, traveling glowing dot orbits continuously, all nodes animate on slide enter).
> 2. **Step-by-Step Wheel:** Interactive progressive reveal (`data-steps="7"`, advancing phase-by-phase on Spacebar / Arrow key presses, lighting up the active card, spoke, and node).

#### Archetype 7A: Auto-Animated Single-Ring Wheel (Pure Overview)
Used when the entire wheel is shown at once with automated motion (Slide 7):
**The Coordinate Math Formula (Radius = 270px, Center = 50%, 50%):**
```css
#slide-7 .wheel-node-anchor.node-idx-0 { transform: translate(0px, -270px); }      /* 12 o'clock (Top) */
#slide-7 .wheel-node-anchor.node-idx-1 { transform: translate(211.1px, -168.3px); }/* ~1:45 */
#slide-7 .wheel-node-anchor.node-idx-2 { transform: translate(263.2px, 60.1px); }  /* ~3:30 */
#slide-7 .wheel-node-anchor.node-idx-3 { transform: translate(117.1px, 243.3px); } /* ~5:15 */
#slide-7 .wheel-node-anchor.node-idx-4 { transform: translate(-117.1px, 243.3px); }/* ~6:45 (Testing / Core) */
#slide-7 .wheel-node-anchor.node-idx-5 { transform: translate(-263.2px, 60.1px); } /* ~8:30 */
#slide-7 .wheel-node-anchor.node-idx-6 { transform: translate(-211.1px, -168.3px); }/* ~10:15 */
```

---

### Archetype 7B: Symmetrical Flanking Wheel (Dual-Role / Step-by-Step Wheel)
Used when each phase contains substantial comparative detail (e.g. **Developer vs QA** in each phase, toolchains per step, or input vs output):

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ [Slide Eyebrow]                                                                        │
│ What Developer & QA do in each phase                                                   │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ ┌────────────────┐         ┌──────────────────────────────┐         ┌────────────────┐ │
│ │ Phase 7 Card   │         │ Phase 1 Card (Centered Top)  │         │ Phase 2 Card   │ │
│ │ (Maintenance)  │         └──────────────────────────────┘         │ (Requirements) │ │
│ ├────────────────┤              ┌────────────────────┐              ├────────────────┤ │
│ │ Phase 6 Card   │              │   SDLC Wheel SVG   │              │ Phase 3 Card   │ │
│ │ (Deployment)   │              │   Hub: Dev + QA    │              │ (Design)       │ │
│ ├────────────────┤              │   7 Active Nodes   │              ├────────────────┤ │
│ │ Phase 5 Card ★ │              └────────────────────┘              │ Phase 4 Card   │ │
│ │ (Testing Core) │                                                  │ (Development)  │ │
│ └────────────────┘                                                  └────────────────┘ │
│      Left Column (480px)                 Center Engine (800px)           Right Column (480px)│
├────────────────────────────────────────────────────────────────────────────────────────┤
│ [Key Takeaway Bar]                                                           [Page Num]│
└────────────────────────────────────────────────────────────────────────────────────────┘
```

#### Why Symmetrical Flanking Replaces Scattered Radial Positioning:
- **16:9 Widescreen Harmony:** A 1920×1080 canvas is wide (16) and short (9). Placing cards at 7 radial angles crowds the top and bottom while leaving awkward voids on the sides.
- **Flawless Matrix Alignment:**
  - **Left Column (480px):** 3 identical stacked cards (Phases 7, 6, 5) vertically spaced.
  - **Right Column (480px):** 3 identical stacked cards (Phases 2, 3, 4) vertically spaced.
  - **Center Engine (800px):** Phase 1 centered at top (`620px` wide) directly above a 440×440px wheel container.
  - Symmetrical pairs: Card 7 aligns with Card 2, Card 6 aligns with Card 3, Card 5 aligns with Card 4.
- **Card Internal Anatomy (Dev + QA in Bangla):**
  - **Header:** Phase Badge + English Title (`18px`) + Bangla Subtitle (`15px`) + Status Tag (`Shift-Left` or `★ QA CORE`).
  - **Dev Row:** `💻 Dev` pill (`#60A5FA`), bold task name (`16px`), clear Bengali explanation (`14.5px`).
  - **Hairline Divider:** `rgba(255, 255, 255, 0.08)`.
  - **QA Row:** `🛡️ QA` pill (`#A78BFA` or `#34D399`), bold task name (`16px`), clear Bengali explanation (`14.5px`).
- **Interactive Reveal Logic:**
  - Active step: `opacity: 1; transform: scale(1.03);` with bright neon border glow.
  - Passed steps: `opacity: 0.85; transform: scale(1);` (retains full readability for storytelling).
  - Future steps: `opacity: 0.28; transform: scale(0.98);` (subtle preview of remaining steps).
  - Hub and nodes: Hub text updates (`Phase X / 7`), active spoke highlights with neon filter, traveling dot moves to active node coordinates.

> [!CAUTION]
> **MANDATORY CSS SCOPING RULE:**  
> When creating custom wheel or stage CSS, **ALWAYS prefix every selector with `#slide-X`**.  
> In `build.py`, all slide CSS files are concatenated inline into `presentation.html`. Unscoped selectors like `.wheel-ring { stroke-dashoffset: 1696.5; }` or `.wheel-node-card { opacity: 0; }` will bleed into subsequent slides and render them completely invisible.

---

### Archetype 8: Step-by-Step Progressive Reveal Stage
Use when you have 5-10 sequential steps (e.g. Dev vs QA responsibilities, how to file a bug step-by-step, execution order) and want each press of **Space** or **Down Arrow** to advance to the next step without changing slides.

```html
<section class="slide" id="slide-8" data-steps="7" data-step="0" data-notes="Use Spacebar to advance each step one by one.">
    <div class="slide-pad">
        <div class="slide-eyebrow reveal d1">PROGRESSIVE WALKTHROUGH</div>
        <h2 class="slide-title reveal d2">QA Works in <span class="hl">Every Single Phase</span></h2>

        <!-- Step content panel swapped dynamically by presentation.showStep() -->
        <div id="stepContainer" style="margin-top: 40px; background: var(--bg-card); border-radius: 16px; padding: 48px; min-height: 400px;">
            <!-- Filled via JavaScript data-step handler -->
        </div>

        <div class="bottom-bar"></div>
        <span class="page-num">08 / 90</span>
    </div>
</section>
```

---

### Archetype 9: Bug Report Blueprint & Expected vs Actual
Use for concrete QA artifacts, test case templates, and bug reports.

```html
<section class="slide" data-notes="Demonstrate why separating Expected from Actual result is the golden rule of QA.">
    <div class="slide-pad">
        <div class="slide-eyebrow reveal d1">DEFECT REPORTING</div>
        <h2 class="slide-title reveal d2">The Anatomy of a <span class="hl">Professional Bug Report</span></h2>

        <div style="background: var(--bg-card); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 36px; margin-top: 36px;">
            <div style="display: flex; gap: 16px; align-items: center; margin-bottom: 24px;">
                <span class="tool-tag" style="background: rgba(239, 68, 68, 0.15); color: var(--red); border-color: rgba(239, 68, 68, 0.3);">BUG-1042</span>
                <span style="font-family: var(--font-mono); font-size: 20px; font-weight: 700; color: var(--cream);">Checkout button disabled when coupon is valid</span>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                <!-- Expected -->
                <div style="background: rgba(var(--accent-rgb), 0.08); border-left: 4px solid var(--accent); padding: 20px; border-radius: 0 10px 10px 0;">
                    <div style="font-family: var(--font-mono); font-size: 14px; font-weight: 700; color: var(--accent); text-transform: uppercase;">Expected Result</div>
                    <div style="font-family: var(--font-display); font-size: 18px; color: var(--cream); margin-top: 8px;">
                        Discount applies (10%) and "Place Order" button remains active and clickable.
                    </div>
                </div>

                <!-- Actual -->
                <div style="background: rgba(239, 68, 68, 0.08); border-left: 4px solid var(--red); padding: 20px; border-radius: 0 10px 10px 0;">
                    <div style="font-family: var(--font-mono); font-size: 14px; font-weight: 700; color: var(--red); text-transform: uppercase;">Actual Result (Defect)</div>
                    <div style="font-family: var(--font-display); font-size: 18px; color: var(--cream); margin-top: 8px;">
                        Discount is calculated correctly, but "Place Order" button gets disabled permanently.
                    </div>
                </div>
            </div>
        </div>

        <div class="bottom-bar"></div>
        <span class="page-num">09 / 90</span>
    </div>
</section>
```

---

### Archetype 10: Summary & Takeaway Matrix
Use at the end of every 10–15 slides to summarize takeaways before moving to the next module.

```html
<section class="slide" data-notes="Quickly review the 4 core pillars before wrapping up this video.">
    <div class="slide-pad">
        <div class="slide-eyebrow reveal d1">RECAP & ACTION ITEMS</div>
        <h2 class="slide-title reveal d2">What You Need to <span class="hl">Remember</span></h2>

        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 48px;">
            <div class="recap-card reveal d3" style="background: var(--bg-card); border-radius: 12px; padding: 28px; text-align: center; border: 1px solid rgba(255,255,255,0.08);">
                <div style="font-size: 40px; margin-bottom: 12px;">🛡️</div>
                <div style="font-family: var(--font-display); font-size: 20px; font-weight: 700; color: var(--accent);">Prevent First</div>
                <div style="font-family: var(--font-bangla); font-size: 16px; color: var(--cream-muted); margin-top: 6px;">শুধু বাগ খোঁজা নয়, বাগ আটকানো মূল লক্ষ্য।</div>
            </div>
            <div class="recap-card reveal d4" style="background: var(--bg-card); border-radius: 12px; padding: 28px; text-align: center; border: 1px solid rgba(255,255,255,0.08);">
                <div style="font-size: 40px; margin-bottom: 12px;">🔄</div>
                <div style="font-family: var(--font-display); font-size: 20px; font-weight: 700; color: var(--accent);">SDLC is a Cycle</div>
                <div style="font-family: var(--font-bangla); font-size: 16px; color: var(--cream-muted); margin-top: 6px;">৭টি ধাপের প্রতিটি ধাপে QA এর গুরুত্বপূর্ণ কাজ আছে।</div>
            </div>
            <div class="recap-card reveal d5" style="background: var(--bg-card); border-radius: 12px; padding: 28px; text-align: center; border: 1px solid rgba(255,255,255,0.08);">
                <div style="font-size: 40px; margin-bottom: 12px;">📈</div>
                <div style="font-family: var(--font-display); font-size: 20px; font-weight: 700; color: var(--accent);">T-Shaped Growth</div>
                <div style="font-family: var(--font-bangla); font-size: 16px; color: var(--cream-muted); margin-top: 6px;">একটিতে গভীর দক্ষতা + বাকিগুলোতে স্পষ্ট ধারণা।</div>
            </div>
            <div class="recap-card reveal d6" style="background: var(--bg-card); border-radius: 12px; padding: 28px; text-align: center; border: 1px solid rgba(255,255,255,0.08);">
                <div style="font-size: 40px; margin-bottom: 12px;">📝</div>
                <div style="font-family: var(--font-display); font-size: 20px; font-weight: 700; color: var(--accent);">Clear Bug Reports</div>
                <div style="font-family: var(--font-bangla); font-size: 16px; color: var(--cream-muted); margin-top: 6px;">Title, Steps, Expected এবং Actual সুস্পষ্ট হতে হবে।</div>
            </div>
        </div>

        <div class="bottom-bar"></div>
        <span class="page-num">10 / 90</span>
    </div>
</section>
```

---

## 4. Component & Micro-UI Design System

| Component | Class / Markup | Purpose & Usage |
|---|---|---|
| **Eyebrow Header** | `<div class="slide-eyebrow reveal d1">TOPIC</div>` | Small tracked uppercase label directly above slide title. |
| **Accent Text** | `<span class="hl">Word</span>` | Colors word with `var(--accent)` for high-retention emphasis. |
| **Monospace Tool Tag** | `<span class="tool-tag">Selenium</span>` | Technology, command, or framework badge (`DM Mono`). |
| **Focus Status Pill** | `<span class="focus-pill">[Prevent]</span>` | High-contrast status pill (`[Prevent]`, `[Inspect]`, `[Find]`). |
| **Coding Skill Meter** | `<div class="coding-meter"><span class="meter-bar filled"></span>...</div>` | 5-level segmented bar (Low: 1/5, Med: 3/5, High: 5/5). |
| **Bottom Accent Bar** | `<div class="bottom-bar"></div>` | Thin 2px gradient line grounded at the bottom of every slide. |
| **Corner Slide Number** | `<span class="page-num">NN / 90</span>` | Subtle bottom-right counter in faint monospace. |

### 4.1 Mobile-First Video Typography & Stage Centering Standards
Every presentation slide is primarily recorded for video lectures and viewed on **mobile screens**:
1. **Slide Content Titles**: In standard `.slide-pad` content slides, titles should remain compact (`38px–42px`) with tight margin (`4px–8px`). Do not let titles consume excessive vertical stage room.
2. **Body & Bullet Text**: Minimum `20px–24px` (never tiny 14px–17px). Must be crisp and instantly readable on a phone screen.
3. **Bengali Text (`.bangla`)**: `20px–22px`, with `line-height: 1.5`.
4. **Card Titles & Headings**: `24px–28px`.
5. **Micro-pills / Badges**: Minimum `14px–16px` (avoid sub-14px).
6. **Optical Vertical Centering**:
   - Wrap content between header and bottom clearance with auto vertical centering (`margin: auto 0` or flex-centered column).
   - Prohibit unconstrained `justify-content: space-between` directly on `.slide-pad` when content height is less than the stage height, which drops cards down to the bottom edge.
   - Maintain 100px bottom clearance (`y ≤ 940`) for the floating navigation pill.
7. **Hero Title Exemption (DO NOT TOUCH)**:
   - Split-layout course title slides (`hero-title` archetype, like Slide 01 of Deck 01 with 120px left-aligned title) use large display typography by design and **must remain unchanged**.

---

## 5. Animation Engine & Motion Lifecycle

### 5.1 Staggered Reveals
Elements with `.reveal` enter with exponential easing:
- `reveal d1` (0.05s delay) → Eyebrow
- `reveal d2` (0.15s delay) → Main Title
- `reveal d3` (0.25s delay) → Subtitle / Primary Card
- `reveal d4` (0.35s delay) → Secondary Panels / Columns
- `reveal d5` (0.45s delay) → Badges / Footer takeaways

### 5.2 The Replay Hook (`.anim-active`)
For complex animated slides (like Slide 5 Roadmap or Slide 7 SDLC Wheel), you do not want animations to only run once on page load. In `SlidePresentation.showSlide()`:

```javascript
if (slide.id === 'slide-5' || slide.id === 'slide-7') {
    slide.classList.remove('anim-active');
    if (isActive) {
        void slide.offsetWidth; // Forces instant browser reflow
        slide.classList.add('anim-active'); // Restarts SVG & keyframe animations
    }
}
```

---

### 5.3 GSAP Animation Engine (Installed at `core/js/gsap.min.js`)

GreenSock Animation Platform (GSAP 3) is bundled directly into the core deck engine (`window.gsap`). Because it is bundled inline by `build.py`, it requires **zero external network requests** and operates seamlessly under the `file://` protocol.

#### When to Use Native CSS vs. GSAP

| Use **Native CSS** (`@keyframes`, `.reveal`, `d1`–`d8`) | Use **GSAP** (`gsap.timeline()`, `gsap.to()`) |
|---|---|
| **Standard Slide Entrances:** Title fades, card slides, opacity reveals, simple hierarchy. | **Sequential Multi-Actor Timelines:** Component A enters → triggers spoke draw → node pulses → badge springs in. |
| **Declarative Slide Archetypes:** Standard 2-column or 3-column comparison grids. | **Interactive / Stepped Metrics:** Numbers counting up (`0% → 99.8%`), SVG path drawing with dynamic coordinates. |
| **Infinite Ambient Loops:** Glowing dots, subtle breathing borders, background radar sweeps. | **Coordinated SVG Morphing & Complex Easing:** Morphing shapes, spring/elastic motion (`back.out`, `elastic`). |
| **Zero-JS Resilience:** If script execution is paused or delayed, CSS transitions still render. | **Timeline Control & Scrubbing:** Sequences that must reverse smoothly when a user presses `←` or steps backward. |

#### Decision Rule-of-Thumb
> 💡 **Default to Native CSS:** 90% of slides should use the built-in `.reveal`, `.reveal-left`, and `.reveal-scale` classes with delay tiers (`d1`–`d8`). It uses 0 CPU cycles on the JS thread and runs entirely on the GPU.  
> 🚀 **Use GSAP only when:** You have a multi-step choreograph where elements must wait for preceding animations, numerical count-ups, or custom SVG morphing.

---

### 5.4 How to Implement GSAP in a Slide

`SlidePresentation` automatically dispatches a window `slidechange` event whenever any slide becomes active:

```javascript
window.dispatchEvent(new CustomEvent('slidechange', {
    detail: { index: this.currentSlide, slide: activeSlide, slideId: activeSlide.id }
}));
```

#### Example Implementation Pattern

To animate a slide with GSAP, attach a listener inside your slide file or in a companion script:

```javascript
window.addEventListener('slidechange', (e) => {
    // 1. Guard check: only run on target slide
    if (e.detail.slideId === 'slide-custom') {
        const slide = e.detail.slide;

        // 2. Clear any lingering animations on re-entry
        gsap.killTweensOf(slide.querySelectorAll('.gsap-target'));

        // 3. Build choreographed timeline
        const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.5 } });

        tl.from(slide.querySelectorAll('.stagger-item'), {
            y: 40,
            opacity: 0,
            stagger: 0.12
        })
        .fromTo(slide.querySelector('.counter-val'), 
            { textContent: 0 }, 
            { textContent: 327, duration: 1.0, snap: { textContent: 1 }, ease: 'power2.out' },
            "-=0.2"
        )
        .from(slide.querySelector('.hero-pill'), {
            scale: 0,
            ease: 'back.out(1.8)',
            duration: 0.4
        });
    }
});
```

---

## 6. Scaling to 90+ Slides: Navigation, Jump Dialog & Performance

When scaling beyond 15 slides to a 90+ slide presentation, the following features built into `start-your-qa-career.html` ensure rock-solid stability:

### 6.1 Direct Slide Jumper (Press `G`)
You do not have to click the next button 80 times to reach Slide 82!
- Press **`G`** (or hover the top-left hotzone and click `🔢`).
- Type any slide number (`1` to `90`) and press **Enter**.
- You will jump directly to that slide with zero delay.

### 6.2 Automatic Slide Counter
The bottom control bar automatically counts the total number of slides:
`this.total = document.querySelectorAll('.slide').length;`
As you add slides 16 through 90, the navigation counter `this.counter.textContent = `${this.currentSlide + 1} / ${this.total}`;` and progress fill bar update automatically without modifying JavaScript!

### 6.3 Browser Performance with 90+ Slides
To keep memory low and frame rates at a smooth 60 FPS across 90+ slides:
1. Inactive slides have `display: none;` (only `.slide.active` is rendered in the DOM tree).
2. All SVGs are inline and vector-based — zero external network requests or image decodes.
3. Total file size for all 90 slides remains well under **1.2 MB**, loading in under **100 milliseconds**.

---

## 7. Step-by-Step Checklist for Adding New Slides

Follow this checklist whenever authoring slides 16 through 90:

1. **Pick an Archetype:** Select one of the 10 skeletons from Section 3.
2. **Assign Slide ID (if animated):** If the slide contains complex SVG drawing or CSS keyframes, add an ID: `<section class="slide" id="slide-16">` and register it in the `anim-active` hook.
3. **Use Semantic Variables:** Ensure every color is `var(--accent)`, `var(--bg-card)`, or `rgba(var(--accent-rgb), ...)`. Do not use hardcoded hex values.
4. **Update Corner Counter:** Change the faint bottom-right span: `<span class="page-num">16 / 90</span>`.
5. **Add Speaker Notes:** Put your talking points in `data-notes="..."` for recording scripts.
6. **Test with `T` and `G`:** 
   - Press **`G`** to jump straight to your new slide.
   - Press **`T`** to switch between **PH Royal Purple**, **PH Neon Violet**, and **Cyber Cyan** to verify that your new slide looks stunning in every theme!

---

## 8. Multi-Presentation Course Architecture & Build System

The course is organized into a clean **Topic / Video hierarchy**, with all presentations powered by a shared core design system:

```
sqa/
│
├── core/                                   # Shared Across ALL Course Presentations
│   ├── css/                                # Modular Stylesheets
│   │   ├── themes.css                      # All 5 Color Themes (:root + data-theme)
│   │   ├── base.css                        # 16:9 Viewport & Stage Scaling Matrix
│   │   ├── components.css                  # Cards, Grids, Tables, Lanes, Typography
│   │   ├── navigation.css                  # Nav Bar, Controls, Step Buttons
│   │   ├── animations.css                  # Reveal Classes & Delays (d1-d10)
│   │   └── modals.css                      # 'T' Theme Switcher & 'G' Slide Jumper
│   └── js/                                 # Shared JS Engines
│       ├── presentation.js                 # SlidePresentation Controller
│       ├── theme-manager.js                # Theme Switching & LocalStorage
│       ├── slide-jumper.js                 # Jump-to-Slide Dialog
│       ├── inline-editor.js                # In-Browser Text Editor
│       └── main.js                         # Initialization Entry
│
├── presentations/                          # Course Topics / Videos
│   │
│   ├── 01_sqa_foundations_mindset_career/            # Video / Presentation 1
│   │   ├── topic.json                      # Metadata (Title, Description, ID)
│   │   ├── presentation.html               # 100% Standalone Deck for Video 1
│   │   └── slides/                         # Individual Slide Folders
│   │       ├── slide-01/
│   │       │   ├── slide-01.html           # Slide 1 pure markup
│   │       │   ├── slide-01.css            # Slide 1 custom styling
│   │       │   └── preview.html            # Isolated 1920x1080 browser preview
│   │       ├── slide-02/ ...
│   │       └── slide-15/
│   │
│   ├── 02_sdlc_and_stlc/                   # Video / Presentation 2 (Template Ready)
│   │   ├── topic.json
│   │   ├── presentation.html
│   │   └── slides/
│   │       └── slide-01/
│   │
│   └── 03_test_cases_and_bug_reporting/    # Video / Presentation 3 ...
│
├── index.html                              # Course Hub Dashboard (Links to all decks)
└── build.py                                # Smart Multi-Topic Compiler
```

---

### 8.1 How to Work on Slides in a Topic
To edit or develop slides in **Presentation 1** (`presentations/01_sqa_foundations_mindset_career`):
1. **Edit Markup:** Open `presentations/01_sqa_foundations_mindset_career/slides/slide-XX/slide-XX.html`.
2. **Edit Custom CSS:** Open `presentations/01_sqa_foundations_mindset_career/slides/slide-XX/slide-XX.css`.
3. **Instant Isolated Preview:** Double-click `preview.html` inside any slide folder to view that slide in Google Chrome at 1920×1080 without loading the rest of the deck.

---

### 8.2 Adding New Topics (Videos)
To create a new topic (e.g. `03_test_cases_and_bug_reporting`):
1. Create a folder: `presentations/03_test_cases_and_bug_reporting/`
2. Create `topic.json`:
   ```json
   {
       "id": "03",
       "slug": "03_test_cases_and_bug_reporting",
       "title": "Test Cases & Bug Reporting Blueprint",
       "description": "Writing clear test scenarios, test cases, and high-impact bug reports."
   }
   ```
3. Add your slides in `slides/slide-01/`, `slides/slide-02/`, etc.
4. Run `python build.py 03` — it compiles the new presentation deck and updates `index.html`!

---

### 8.3 Compiler Commands (`build.py`)

- **Build Everything & Update Dashboard:**
  ```powershell
  python build.py
  ```
- **Build Only Topic 1:**
  ```powershell
  python build.py 01
  ```
- **Build Only Topic 2:**
  ```powershell
  python build.py 02
  ```

Every generated presentation (`presentation.html`) is **100% self-contained** — double-click and present anywhere with zero server or build tool required!

---

## 9. React Deck Design System Contract (AUTHORITATIVE)

> Sections 1–8 above document the original standalone HTML/`build.py` engine and remain useful for layout/archetype reference. **This section governs the live React engine (`ph-decks`) and wins on any conflict.** Every new or edited slide across all 54 videos MUST obey this contract so the whole course reads as ONE product. (Emoji icons shown in the older skeletons above are superseded by §9.3.)

### 9.1 Non-Negotiables (the whole system in one list)
1. **Tokens only — zero hardcoded hex.** Color, spacing, fonts, and easing come from CSS variables (`var(--accent)`, `var(--bg-card)`, `var(--cream)`, `rgba(var(--accent-rgb), …)`, `--font-display/-mono/-bangla`). This is what makes the live **theme switcher (press `T`)** recolor every slide — never bypass it.
2. **One layout spine.** Build on `SlideShell` (`~/components/ui/SlideShell`): eyebrow + `renderTitleWithHighlight(title, titleHighlight)` + optional `subtitle`/`subtitleBn`, body auto-centered, `SlideFooter` (accent bar + page number). `titleHighlight` is always rendered with the accent gradient.
3. **One icon system.** Lucide via `<Icon>` / `<IconBadge>` only (§9.3). No emoji, no inline `<svg>`, no second icon pack.
4. **One motion system.** Pull every easing/duration/stagger from `~/lib/motion` (§9.4). Animate only `opacity` / `transform` (+ SVG stroke). Always respect `prefers-reduced-motion`.
5. **Typography floor (mobile video).** Content titles `38–42px`; card titles `24–28px`; body/bullets `20–24px` (never `<18px`); `.bangla` `20–22px` @ `line-height:1.5`, zero clipping; pills/badges `14–16px`. Hero Slide-01 split title (`104–120px`) is the one deliberate exception — leave it.
6. **Safe area.** Content inside `x:100–1820, y:72–940`, vertically centered (`margin:auto 0` / flex), **100px clear** above the nav pill. Slides switch via `opacity`/`visibility` — never `display:none`.
7. **Zero harness clutter.** No debug pills (`LIVE STAGE`, `16:9 FIXED`), no `console.log`, no unused imports. Official PH logo only (`/ph-logo-svg/*-White.svg`).

### 9.2 Type Scale (fixed steps — don't improvise sizes)
| Role | Size | Font |
|---|---|---|
| Hero split title (Slide 01 only) | `104–120px` | `--font-display` |
| Content slide title | `38–42px` | `--font-display` |
| Card title / key heading | `24–28px` | `--font-display` |
| Body & bullets | `20–24px` | `--font-display` |
| Bengali (`.bangla`) | `20–22px` / `lh 1.5` | `--font-bangla` |
| Mono tags / metrics | `14–20px` | `--font-mono` |
| Pills / badges | `14–16px` | `--font-mono` |

### 9.3 Icon System — Lucide via `<Icon>` / `<IconBadge>`
The single approved icon set is **Lucide** (`lucide-react`), always rendered through the wrappers in `~/components/ui/Icon`. Color is driven by CSS vars, so icons re-tint automatically in every theme.

```tsx
import { ShieldCheck, Bug, GitBranch } from "lucide-react";
import { Icon, IconBadge } from "~/components/ui/Icon";

<Icon icon={ShieldCheck} size="md" tone="accent" />      {/* bare glyph */}
<IconBadge icon={Bug} size="lg" tone="red" />            {/* tinted rounded square (replaces emoji-in-circle) */}
```
- **Sizes (fixed):** `sm 20` (inline/pills) · `md 24` (card headers) · `lg 32` (feature cards) · `xl 48` (hero moment).
- **Tones (theme vars):** `accent · cream · muted · dim · red · blue · orange · purple · cyan · pink`.
- **Stroke:** locked at `1.75` (override only when a glyph truly needs it).
- **Banned:** raw emoji (🛡️🔄📈), inline `<svg>` icons, `react-icons`/Heroicons/Iconify, or a random Lucide glyph when a semantically closer one exists. Keep a tight, reused vocabulary (e.g. `ShieldCheck`=QA/prevent, `Bug`=defect, `ListChecks`=test case, `GitBranch`=SDLC/flow).

### 9.4 Motion System — tokens from `~/lib/motion`
| Need | Use | Notes |
|---|---|---|
| Non-stepped entrance | CSS `className="reveal dN"` (`d1`–`d10`) | Keys off `.slide.visible`; `--ease-out-expo`, staggered by delay tier. Default for 90% of slides. |
| Step-by-step reveal | `<StepReveal step={n}>` | `motion/react`; consumes `DUR.step` + `EASE_OUT_EXPO`. Script beat N appears on step N. |
| Choreographed sequence / count-ups / SVG draw | GSAP timeline + `GSAP_DEFAULTS` | `gsap.timeline({ defaults: GSAP_DEFAULTS })`; scope to a `containerRef` via `useGSAP`; gate with `gsap.matchMedia()`. |

Rules: one orchestrated sequence per slide, no hover effects, no infinite loops on content, only `opacity`/`transform`/SVG-stroke, always honor `prefers-reduced-motion`. **Never hardcode a cubic-bezier or duration in a slide** — import `EASE_OUT_EXPO`, `EASE_SPRING`, `DUR`, `STAGGER`, `GSAP_DEFAULTS`.

### 9.6 Minimum Font-Size Rule (student readability — hard floor)
Videos are watched on phones, so **any text a student must read has a hard minimum of 18px** (prefer the §9.2 sizes: body 20–24px, Bangla 20–22px). This applies to titles, body, bullets, card text, captions, explanatory footnotes, pill/badge **content**, meter labels, axis labels, and any Bangla line.

- **Floor:** content text **≥ 18px**. Micro-pills/badges **≥ 14px** (the one exception below 18, for short non-sentence labels only).
- **Exempt — decorative chrome only** (may be any size, incl. 6–8px): the corner **page number / slide counter** (`.page-num`), and visually-hidden/`aria` text. These are not read by students.
- **Never** drop teaching text to 11–15px to make it fit. If it doesn't fit, cut words, split the slide, or enlarge the container — do not shrink below the floor.

### 9.7 Per-Slide Consistency Gate (before marking a slide done)
`[ ]` Built on `SlideShell` · `[ ]` zero hardcoded hex (tokens only) · `[ ]` icons via `<Icon>`/`<IconBadge>` only (no emoji/inline svg) · `[ ]` motion from `~/lib/motion` · `[ ]` type scale §9.2 met · `[ ]` **no student-facing text below the §9.6 floor (18px; pills ≥14px)** · `[ ]` safe area + 100px clearance · `[ ]` looks correct after pressing `T` across ≥2 themes · `[ ]` `pnpm typecheck` + `pnpm lint` clean.

---

## 10. Image Prompt Kit — Google Banana Pro (AUTHORITATIVE)

**Division of labor:** Claude never generates images — it hands you a ready-to-paste prompt; **you** generate in **Google Banana Pro** and drop the asset into `public/slides/<NN_slug>/`. Most slides need **no** image (archetypes are vector/text); reserve real images for hero openers and story-hook moments (e.g. the Mars Orbiter disaster). All titles/labels stay as **HTML text overlays** — never baked into the image.

### 10.1 The Locked Style Block (append to EVERY prompt, verbatim)
This is what makes 54 videos of images look like one family. It describes the look of `anchor.png` (the QA/QC/Testing kitchen) and the Deck 01–03 images (e.g. `s15-house-inspector.png`): **detailed 2D animated-series scenes with named characters**, not icon art.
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
> Replaced on 2026-12-03: the old block ("flat minimal vector, clean geometric shapes, soft outer glow") produced the neon icon images in Decks 04–12. Never use it again.

### 10.2 Prompt Template (what Claude hands you)
```
SUBJECT: <one clear subject + what it's doing, 1–2 lines>
COMPOSITION: <single focal object, centered, lots of empty space for HTML labels>
<paste §10.1 STYLE + NEGATIVE block>
ASPECT: 16:9 widescreen (1920×1080 framing)
```
Example:
```
SUBJECT: Two mission-control engineers in a dark control room at night watching a big wall screen where a sleek spacecraft drifts slightly off its orbital arc toward Mars, one engineer holding a paper printout with a red circled mismatch while the other points urgently at the trajectory display.
COMPOSITION: Engineers and control desk large in the lower-left and middle, glowing trajectory screen upper-right, wide calm dark ceiling across the top 20% for an HTML stat overlay.
STYLE: detailed 2D animated-series illustration, cel-shaded with clean confident outlines and soft gradient shading, a rich lived-in scene with real props and background detail, expressive named characters with friendly faces and clear body language, cinematic warm practical lighting (lamps, screens, sunset glow) against a deep indigo-purple night palette (base #0E0920, purple #A78BFA and cyan #22D3EE accent lights, small warm amber highlights), main subject large and readable on a phone, softer background for depth, 16:9 widescreen.
NEGATIVE: no flat icon art, no neon line-art, no abstract geometric symbols as the main subject, no photorealism, no 3D render, no watermark, no logos, no brand names, no garbled or misspelled text, no Bangla text, no extra fingers, no off-model characters.
ASPECT: 16:9 widescreen (1920×1080 framing)
```

### 10.3 Consistency Anchor (do this once, reuse all course)
Banana Pro has no CLI flags; it locks style via **reference images**:
1. Generate the **first** course image you're happy with and save it as `public/slides/_style/anchor.png`.
2. For every later image, **attach `anchor.png` as a style reference** and prepend: *"Match the exact art style, palette, line weight, and lighting of the attached reference image."* Then give the new SUBJECT + the §10.1 block.
3. For a tweak, stay in the same chat and say *"keep identical style, change only: …"* — Banana Pro edits iteratively and holds style best within one thread.
4. If a palette ever drifts, regenerate against `anchor.png` rather than accepting the off-style frame.

### 10.4 Image Rules
- 16:9, deep indigo-purple night palette with purple `#A78BFA` / cyan `#22D3EE` accent light, detailed 2D animated-series scene (see §10.1). Abstract icon or line-art images are not allowed for story, analogy, before/after or process slides.
- **Show the story, not a symbol:** a story or analogy image shows the named character *doing* the thing in a real place (Nabila at the roller-coaster height gate, the cook portioning biryani), never a floating funnel/shield/arch standing in for it.
- **Characters:** every deck that has a named character keeps a CHARACTER BLOCK in its `IMAGE_PROMPTS.md` (hair, face, outfit, one signature prop) and pastes it into every prompt with that person (see `briefs/03_agile_scrum_qa_role_in_sprints/IMAGE_PROMPTS.md`).
- **Text:** by default no text in the image; labels, numbers and all Bangla are HTML overlays positioned in `%` inside the image wrapper (crisp, translatable, theme-colored). Short English words may be baked in only when the prompt lists the exact words (as in `anchor.png`).
- Leave a calm zone (sky, wall, dark corner) where each overlay label will sit, but keep the scene detailed everywhere else.
- Save to `public/slides/<NN_slug>/`; keep filenames stable (the Step-6 review refers to them by slide title, not number).
- One running example per video where possible (e.g. the shared Login page) so visuals reinforce the narrative.
