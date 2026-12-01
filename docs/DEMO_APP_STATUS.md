# Course Demo App — Readiness Status

> Read by `sqa-script-coach` (Stage 0, every Module 02–10 video) before any live **VS Code / Antigravity / app** demo switch-point is planned.
> **Never bypass this file.** If a demo app genuinely exists but this file hasn't been updated yet, update this file first — don't let the skill assume readiness from conversation memory alone.
> One block per target below. Valid `Status` values: `NOT_BUILT` · `PARTIAL` · `BUILT_LOCAL` · `BUILT_REMOTE`.
> `BUILT_LOCAL` requires a `Path:` that must independently resolve in the repo (skill re-checks via Glob/ls — a claim here is not taken on faith).
> `BUILT_REMOTE` requires a `URL:` the skill should attempt to reach; if it can't be confirmed reachable, treat as `UNVERIFIED` and ask the user, not `BUILT_REMOTE`.

---

## Shared Practice App (Modules 02–08)
*Login, Registration, User Profile, E-Commerce Checkout, seeded bugs (M03), REST API (M05), read-only SQL DB (M06), Playwright-testable frontend (M07–08).*

- **Status:** `BUILT_LOCAL`
- **Path:** `src/app/practice` (route: `/practice`)
- **URL:** — (same Next.js app as the deck hub — `http://localhost:3000/practice` in dev)
- **What's ready:** "Northwood Goods" storefront UI shell — product grid (6 mock products), Login, Registration, Profile (view/edit name), Cart, and a 3-step Checkout (Shipping → Payment → Review → Confirmation). Client-side only, mocked data persisted to `localStorage` (no real backend). Demo account: `demo@practice.local` / `Demo@1234`, shown on the login page. Full flow click-tested end-to-end via `agent-browser` on 2026-11-30 (add-to-cart, auth guard + redirect-back, all form validations, order placement, registration + duplicate-email check, logout).
- **What's missing:** seeded bugs (M03/M04), REST API (M05), read-only SQL DB (M06), Playwright-hardening pass (M07–08) — each becomes its own follow-up phase when that module is actually being scripted, updating this block in turn.
- **Last confirmed:** 2026-11-30

## Module 09 — Larger Project App
- **Status:** `NOT_BUILT`
- **Path:** —
- **URL:** —
- **Last confirmed:** 2026-11-30

## Module 10 — Unseen App
- **Status:** `NOT_BUILT`
- **Path:** —
- **URL:** —
- **Note:** by design this app should stay undisclosed to the instructor until recording Module 10, to preserve the "unseen" exercise. Do not pre-plan its demos in earlier modules.
- **Last confirmed:** 2026-11-30

---

## How to update this file
When any app above becomes available, replace its block's `Status`, `Path`/`URL`, and `What's ready` — then bump `Last confirmed` to today's date. The next `sqa-script-coach` run (Stage 0) will pick up the change automatically; no other file needs to change.
