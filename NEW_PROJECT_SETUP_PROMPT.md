# PROJECT SETUP PROMPT — "Modern Technical Support" Presentation Deck App

> Copy everything below (from "You are setting up…") into a fresh folder's Claude Code session to bootstrap a new course-deck app with the same architecture, design system, icon/motion system, image-first workflow, theme system, min-font rule, and gated workflow as the SQA `ph-decks` project.

---

You are setting up a brand-new presentation-deck web app (same architecture as a sibling SQA course project). Follow the Gated Workflow: **Step 1 Plan & Ask → Step 2 Design Plan → WAIT for my approval → Step 3 Execute → Step 4 Verify.** Do not scaffold code until I approve your plan.

## 1. Project Identity
A specialized slide-presentation app for a **Technical Support career course** (10 modules across 5 weeks), recorded as **mobile-viewed video lectures** with **spoken Bangla-English (তুমি + আমরা) scripts**. Package name: `ts-decks`. It renders animated **1920×1080** React presentation decks. No tRPC, no DB, no auth.

## 2. Tech Stack & Scaffold
- **create-t3-app** base: Next.js (App Router) + TypeScript + Tailwind v4 + `~/` alias + `src/` dir. Package manager: **pnpm**.
- Animation: **GSAP 3 + @gsap/react (useGSAP)** for choreography; **motion/react** for step reveals; CSS reveals for simple entrances.
- Icons: **lucide-react** (the ONE icon system — see §6).
- Export: **Playwright** (`scripts/export-pdf.ts`, 1920×1080, waits for `document.fonts.ready`, `?export=true` forces all steps revealed, screenshots each slide to PDF, reports overflow).
- Fonts: display font (e.g. **Outfit**) + **DM Mono** + **Noto Sans Bengali** via `--font-bangla` (`.bangla { line-height: 1.5 }`). Bengali must render with zero clipping.

## 3. Core Architecture Rules (non-negotiable)
1. **Stage:** Fixed 1920×1080 canvas, scaled uniformly via `transform: scale()`, letterboxed, no responsive reflow. Slides switch via `opacity`/`visibility`/`pointer-events`, **never `display:none`**. Every slide root is full-stage. Respect `prefers-reduced-motion`. Stage + slide components are `'use client'`.
2. **Dedicated slide files + lean manifests:** Each slide is `src/components/slides/deckNN/SlideXX.tsx` (`'use client'`), exported via `deckNN/index.ts`. `src/decks/NN_slug/deck.ts` stays **<150 lines** registering `{ type: "custom", component: SlideXX, id: "slide-X", stepCount: N, notes: "..." }`. NEVER dump inline archetype JSON into `deck.ts`.
3. **Registry:** `src/decks/index.ts` exports the list of metas (eager) and a `slug → () => import("./NN_slug/deck")` map (lazy per deck). Update on every new deck.
4. **Routes:**
   - `app/page.tsx` — server component home; lists decks **grouped by module/week** with a client search field (title, titleBn, tags) + status badge.
   - `app/deck/[slug]/page.tsx` — viewer with `generateStaticParams`; current slide synced to `?slide=N`.
   - Keys: `ArrowLeft/Right`, `Space`, `Home/End`, `F` fullscreen. In fullscreen hide all UI chrome + cursor (recording mode).
5. **Steps:** `stepCount: N` per slide. A React context + `useStep()` hook drives reveals (`<StepReveal step={n}>`). Right arrow/Space advances step, then slide.
6. **Density & safe area:** Low-density, one idea per slide, 1–3 bullets, large type. Safe area `x:100–1820, y:72–940`, **100px bottom clearance** above the floating nav pill. Content vertically centered (`margin:auto 0`), never sagging to the bottom.

## 4. Design System Contract (AUTHORITATIVE — enforce on every slide)
1. **Tokens only — zero hardcoded hex.** Chosen style → CSS variables → Tailwind tokens: `var(--accent)`, `var(--accent-rgb)`, `var(--bg-deep)`, `var(--bg-card)`, `var(--cream)/-muted/-dim`, `--green/red/blue/orange/purple`, `--gray-line`, `--font-display/-mono/-bangla`, `--ease-out-expo`, `--ease-spring`. This is what makes the theme switcher work — never bypass it.
2. **One layout spine:** a `SlideShell` primitive (eyebrow + `renderTitleWithHighlight(title, titleHighlight)` + subtitle/subtitleBn, body auto-centered, footer accent bar + page number). `titleHighlight` ALWAYS rendered with accent gradient.
3. **Minimal header, zero debug clutter:** sleek eyebrow left + official logo right (`/logo/*-White.svg`). No `LIVE STAGE`/`16:9 FIXED`/debug pills, no `console.log`, no unused imports.

### 4.1 Type scale (fixed steps)
Content title 38–42px · card title 24–28px · body/bullets 20–24px · `.bangla` 20–22px (lh 1.5) · mono tags 14–20px · pills/badges 14–16px · hero split title (Slide 01 only) 104–120px.

### 4.2 Minimum Font-Size Rule (student readability — hard floor)
Any text a student must read is **≥ 18px** (pills ≥14px). **Exempt (any size):** corner page-number / decorative chrome, `aria`/hidden text. Never shrink teaching text to 11–15px to fit — cut words or split the slide.

## 5. Motion System (`src/lib/motion.ts` — single source of truth)
Export `EASE_OUT_EXPO = [0.16,1,0.3,1]`, `EASE_SPRING = [0.34,1.56,0.64,1]`, `DUR {reveal, step, emphasis}`, `STAGGER`, `GSAP_DEFAULTS {ease:"power3.out", duration}`. Non-stepped entrance = CSS `className="reveal dN"` (d1–d10). Stepped = `<StepReveal>`. Choreography = GSAP timeline + GSAP_DEFAULTS, scoped via `useGSAP`, gated with `gsap.matchMedia()`. Only animate `opacity`/`transform`/SVG-stroke. Never hardcode a cubic-bezier or duration in a slide.

## 6. Icon System (`src/components/ui/Icon.tsx` — the ONLY way to render icons)
`<Icon icon={LucideGlyph} size tone />` and `<IconBadge .../>` (tinted rounded square). **Lucide only — no emoji, no inline `<svg>` icons, no second icon pack.**
- Sizes (px): `xs 16` (pills/dense markers) · `sm 20` · `md 24` · `lg 32` · `xl 48`. Stroke locked `1.75`.
- Tones → CSS vars (auto-retint per theme): `accent, contrast (dark-on-accent), current (inherits currentColor for stateful diagram icons), cream, muted, dim, red, blue, orange, purple, cyan, pink`.
- Structural/animated SVG diagrams (wheels, matrices, roadmaps, animated tick-draws) are NOT icons — keep them as SVG.

## 7. Image-First Workflow (PRIORITIZE images)
When a concept can be **visualized** (metaphors, processes, comparisons, lifecycles), propose a **generated image** over a code-only vector diagram — student visualization beats on-slide text. **Images may contain baked-in text**, so an image can BE the whole slide. The user generates images in **Google Banana Pro** (Gemini image) and hands them back; you only write prompts and wire them in. Save assets to `public/slides/<NN_slug>/`.

**Locked style block to append to EVERY image prompt** (swap the accent hexes to the chosen theme):
```
STYLE: flat minimal vector illustration, modern tech-editorial look, dark background <BG>,
primary accent <ACCENT>, secondary cyan #22D3EE, thin consistent line weight, soft outer glow,
generous negative space, clean geometric shapes, 16:9 widescreen.
NEGATIVE: no watermark, no logos, no photorealism, no 3D render, no clutter, no gibberish text.
```
Keep a `public/slides/_style/anchor.png` reference image and reuse it so the whole course looks like one family. When text is baked in, keep it to short correctly-spelled words; verify spelling; if garbled, overlay that label as HTML text.

## 8. Theme System
`src/components/viewer/ThemeContext.tsx`: `data-theme` on `<html>`, `T` opens a picker modal, persisted to `localStorage`, `?theme=<id>` override. Each theme = one `[data-theme]` block in globals.css overriding the full color token set (flip `--gray-line` and `--cream*` to dark for light themes). Ship a spread: 3–5 brand/dark themes PLUS a few experimental ones (a clean **Light**, **Solarized Light/Dark**, **Nord**, **Dracula**, a low-contrast **Dim Slate**).

## 9. Approved Archetypes (menu — use only what fits)
`HeroTitle`, `StoryHook`, `ConceptSplit`, `ComparisonSplit`, `ThreeColumn`, `ProcessLane`, `CircularWheel` (Symmetrical Flanking Wheel — ASK Auto vs Step-by-Step), `Matrix2x2`, `BugReportMonospace` (adapt to **Ticket/Log/Terminal Monospace** for this course), `RecapGrid`.

## 10. Folder Structure to create
```
ts-decks/
├── AGENTS.md            ← these rules (source of truth)
├── CLAUDE.md            ← imports @AGENTS.md
├── docs/                ← MASTER_CURRICULUM.md, DESIGN_AND_TECH_GUIDE.md, PROJECT_BLUEPRINT.md, VIDEO_PROGRESS.md
├── briefs/<NN_slug>/    ← per-video study notes, locked scripts, DECK_BRIEF.md
├── scripts/export-pdf.ts
├── public/logo/, public/slides/<NN_slug>/, public/slides/_style/
└── src/{app, components/{slides,archetypes,ui,viewer,stage}, decks, lib}
```

## 11. Gated Workflow (every non-trivial task)
Step 1 understand+plan+ask high-leverage questions (STOP). Step 2 concrete design plan — exact files, slide-by-slide (archetype, title + Bangla line, step count, motion, **which slides get generated images + their prompts**) (STOP for approval). Step 3 execute only what's approved. Step 4 verify: `pnpm typecheck` + `pnpm lint`, visual check at 1920×1080 (Playwright/agent-browser), update `PROJECT_BLUEPRINT.md`/`VIDEO_PROGRESS.md`. Bug Root-Cause Gate: state the root-cause hypothesis with file/line evidence before fixing; after 2 failed tries, STOP and ask.

## 12. Curriculum to seed `docs/MASTER_CURRICULUM.md`
Course: **Modern Technical Support** — 5 weeks, 10 modules (2/week). Topics below become individual videos/slides later (I'll define the exact video list afterwards).

**Week 1 — Support Fundamentals & Communication**
- **Module 01: Modern Technical Support Fundamentals & Troubleshooting** — Technical Support/Web Operations & career roles · Web/App/SaaS/Product support models · L1/L2/L3 responsibilities · Support lifecycle & troubleshooting framework · Diagnostic questions & issue reproduction · Frontend/Backend/Network/User-side isolation · Root cause analysis, workaround & escalation · AI-assisted troubleshooting & verification
- **Module 02: Customer Communication & AI Support Copilot** — Active listening & requirement discovery · Effective diagnostic questions · Technical vs non-technical communication · Professional email & live chat · Phone/Video support & support English · Expectation management & follow-ups · Difficult customers & de-escalation · AI-assisted communication & role-play
- *Weekly Output:* ৫টি Troubleshooting Cases, ৩টি Professional Support Emails, ১টি Customer Support Role-Play।

**Week 2 — Web Infrastructure & Debugging**
- **Module 03: Web Infrastructure, DNS, Hosting & SSL** — Internet/Web & client-server architecture · Domain/IP/DNS & DNS records · DNS propagation & connectivity troubleshooting · HTTP/HTTPS & SSL/TLS · Shared/VPS/Cloud hosting · TCP/IP, ports & networking basics · CDN/Firewall/WAF fundamentals · DNS/SSL/Hosting troubleshooting
- **Module 04: Browser Debugging & Website Troubleshooting** — Browser loading, cache, cookies & sessions · DevTools Elements & responsive inspection · Console & JS error investigation · Network tab request/response debugging · Application tab & session investigation · Layout/Form/Login issues · HTTP errors 403/404/500 · Performance monitoring & AI-assisted debugging
- *Weekly Output:* DNS/SSL Diagnostic Report, ৫টি Browser Debugging Cases, একটি Website Troubleshooting Report।

**Week 3 — API & Support Operations**
- **Module 05: API, Authentication & Integration Support** — REST API fundamentals · HTTP methods & JSON · Requests/Responses & status codes · Authentication, API keys & tokens · Postman for API troubleshooting · API error investigation · Swagger/OpenAPI & webhooks · AI-assisted API investigation
- **Module 06: Ticketing, SLA & Incident Management** — Ticketing systems & support-desk workflow · Ticket creation/categorization/assignment · Priority vs Severity & ticket lifecycle · Internal notes & customer responses · SLA & escalation management · Incident handling & handover · AI-assisted ticket triage & incident reporting
- *Weekly Output:* ১টি Postman Collection, ১০টি Support Tickets, একটি SLA-based Incident Simulation।

**Week 4 — Documentation & CMS Operations**
- **Module 07: Documentation, Knowledge Base & AI Support** — Technical documentation & knowledge management · Troubleshooting notes & resolution docs · Bug & issue reporting · SOP/FAQ/KB writing · Internal vs customer-facing docs · AI-assisted documentation · Notion/Confluence/Google Docs · RAG fundamentals & AI response verification
- **Module 08: WordPress, CMS & Production Web Operations** — WordPress/CMS fundamentals · Dashboard/Pages/Posts/Themes/Plugins · Users/Roles/Forms/config · Elementor/Gutenberg & HTML/CSS fixes · Common WordPress/plugin problems · cPanel/File Manager/hosting ops · Backup/Restore/Staging/security · AI-assisted CMS troubleshooting
- *Weekly Output:* ১টি Knowledge Base Article, ১টি SOP, WordPress Troubleshooting Mini Project।

**Week 5 — SaaS Support & Final Capstone**
- **Module 09: SaaS/Product Support, Technical VA & AI Automation** — SaaS/Product support fundamentals · Account management/access/onboarding · Product feedback & bug escalation · WooCommerce/Shopify & e-commerce support · Product/Order/Inventory operations · Google Workspace & Technical VA workflows · Zapier/Make/n8n basics · AI copilot/chatbot/agent use cases
- **Module 10: AI-Powered Technical Support Capstone** — Final support environment & customer case brief · Customer issue intake & ticket creation · AI-assisted triage & troubleshooting planning · Browser/CMS/Website troubleshooting · API/Auth/Integration investigation · DNS/SSL/Hosting troubleshooting · SLA/Escalation/Customer communication · Documentation/KB & final case presentation
- *Weekly Output:* Complete Support Capstone, Practical Assessment, Portfolio, Technical Viva।

## 13. What to deliver in THIS setup pass (not all decks)
Scaffold + infrastructure only, plus ONE sample deck to validate end-to-end:
1. create-t3-app scaffold + deps (gsap, @gsap/react, motion, lucide-react, playwright).
2. `globals.css` with the token system + default theme + 3–5 extra themes.
3. Primitives: `src/lib/motion.ts`, `src/components/ui/Icon.tsx`, `SlideShell`, `src/lib/renderTitle.tsx`, `src/lib/defineDeck.ts`, `src/lib/types.ts`, viewer `StepContext.tsx`/`DeckViewer`/`SlideRenderer`, stage scaler, `ThemeContext.tsx`.
4. Home page (grouped by week/module + search) and `deck/[slug]` viewer with keyboard nav + fullscreen recording mode.
5. `scripts/export-pdf.ts`.
6. Docs: `AGENTS.md`, `CLAUDE.md`, `docs/MASTER_CURRICULUM.md` (seed §12), `docs/DESIGN_AND_TECH_GUIDE.md` (the §4–§7 contract), `PROJECT_BLUEPRINT.md`, `VIDEO_PROGRESS.md`.
7. ONE sample deck: `01_support_fundamentals` with 3–4 slides (HeroTitle + one ComparisonSplit like "L1 vs L2 vs L3" + one ProcessLane "Support Lifecycle" + RecapGrid) to prove the pipeline. Leave remaining decks for later.
8. Run `pnpm typecheck` + `pnpm lint`, give me the preview URL.

Ask me: preferred **brand/logo + accent color**, **display font**, and whether the sample deck's lifecycle slide should be an **Auto** or **Step-by-Step** wheel — then STOP for approval before coding.
