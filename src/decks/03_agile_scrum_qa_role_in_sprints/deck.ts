import { defineDeck } from "~/lib/defineDeck";
import { meta } from "./meta";
import {
  Slide01, Slide02, Slide03, Slide04, Slide05, Slide06,
  Slide07, Slide08, Slide09, Slide10, Slide11, Slide12,
  Slide13, Slide14, Slide15, Slide16, Slide17,
  Slide18, Slide19, Slide20, Slide21, Slide22,
} from "~/components/slides/deck03_agile";

export default defineDeck({
  meta,
  slides: [
    { type: "custom", component: Slide01, id: "agile-1", stepCount: 0, notes: "Hook: a QA who tests only at the end sits idle in week 1 and drowns on the last day." },
    { type: "custom", component: Slide02, id: "agile-2", stepCount: 1, initialStep: 0, notes: "Waterfall: Month 1 requirements, Months 2–4 build. Click: Month 5 QA finds the lockout bug with no unlock path." },
    { type: "custom", component: Slide03, id: "agile-3", stepCount: 1, initialStep: 0, notes: "Same bug in Sprint 1, Week 1. Click: PO adds unlock email in Sprint 2 — cheap fix." },
    { type: "custom", component: Slide04, id: "agile-4", stepCount: 5, initialStep: 0, notes: "Column headers shown at start. Clicks 1–4: one Left > Right Manifesto pair with plain-Bangla meaning and Mim/Login example. Click 5: Agile does not mean no docs or no planning." },
    { type: "custom", component: Slide05, id: "agile-5", stepCount: 1, initialStep: 0, notes: "Agile is the idea. Click: Scrum is one road (Kanban and XP are others)." },
    { type: "custom", component: Slide06, id: "agile-6", stepCount: 3, initialStep: 0, notes: "PO Nadia (shown) → click: SM Karim, coach not boss → click: Developers incl. Mim → click: QA is a job title, Developers is the Scrum accountability." },
    { type: "custom", component: Slide07, id: "agile-7", stepCount: 2, initialStep: 0, notes: "Product Backlog (Login, Registration, Profile, Checkout) → click: Sprint Backlog takes Login → click: Increment; Registration stays." },
    { type: "custom", component: Slide08, id: "agile-8", stepCount: 1, initialStep: 0, notes: "Sprint Goal and story LGN-12. Click: AC1–AC4 and the test user. AC belongs to one story." },
    { type: "custom", component: Slide09, id: "agile-9", stepCount: 2, initialStep: 0, notes: "Sabbir → click: Nadia → click: Mim, then the Definition of Done." },
    { type: "custom", component: Slide10, id: "agile-10", stepCount: 2, initialStep: 0, notes: "One example team's DoD (checklist builds itself). Click: open High bug fails LGN-12. Click: AC per story vs DoD for all." },
    { type: "custom", component: Slide11, id: "agile-11", stepCount: 1, initialStep: 0, notes: "DoR is a team practice, not in the Scrum Guide. Click: DoD is the official commitment." },
    { type: "custom", component: Slide12, id: "agile-12", stepCount: 2, initialStep: 0, notes: "Many game teams use closed alpha/beta. Click: alpha, beta, feedback to the backlog. Click: DoD vs Beta." },
    { type: "custom", component: Slide13, id: "agile-13", stepCount: 2, initialStep: 0, notes: "Sprint = fixed time box (1 month or less). Mim's is 10 days. Click: never extended. Click: unfinished story returns to the Product Backlog, usually re-planned." },
    { type: "custom", component: Slide14, id: "agile-14", stepCount: 5, initialStep: 0, notes: "One event per click: Planning (why/what/how, max 8 h for a 1-month sprint), Daily (15 min), Review (4 h), Retro (3 h). Click: Refinement is an ongoing activity, not an official event." },
    { type: "custom", component: Slide15, id: "agile-15", stepCount: 1, initialStep: 0, notes: "House analogy: inspect each room as it is finished. Click: shift-left, plus the limit — Agile does not mean no plan." },
    { type: "custom", component: Slide16, id: "agile-16", stepCount: 2, initialStep: 0, notes: "Three Amigos is a team practice, not an official Scrum event. Click: Mim's three lockout questions. Click: PO answers, they go into AC." },
    { type: "custom", component: Slide17, id: "agile-17", stepCount: 5, initialStep: 0, notes: "One row per click: Refinement, Planning, Daily (sample update with BUG-45 and the blocker), Review, Retrospective." },
    { type: "custom", component: Slide18, id: "agile-18", stepCount: 1, initialStep: 0, notes: "Devs finish on Day 9, Mim has one day. Click: the mini-waterfall trap and how to avoid it — speak up at the Daily Scrum on Day 3 or 4." },
    { type: "custom", component: Slide19, id: "agile-19", stepCount: 6, initialStep: 0, notes: "One group per click: Day 1, Day 1–2, Day 3, Day 4 (BUG-45), Day 5, then Day 6–10. Bug caught early, so there was time to fix." },
    { type: "custom", component: Slide20, id: "agile-20", stepCount: 1, initialStep: 0, notes: "BUG-45 on Day 9. Click: team and PO decide openly — fix now or log and plan next sprint. Mim states steps to reproduce, impact and the DoD." },
    { type: "custom", component: Slide21, id: "agile-21", stepCount: 3, initialStep: 0, notes: "Slide-mock board, nothing live. LGN-12 starts in To Do. Click: Day 3 In Testing, AC1 pass. Click: Day 4 BUG-45 linked. Click: Day 5 closed, Day 9 DoD met, story Done." },
    { type: "custom", component: Slide22, id: "agile-22", stepCount: 5, initialStep: 0, notes: "Recap only: Agile idea, Scrum framework, accountabilities, artifacts, DoD rule, events with Refinement, then Mim in each." },
  ],
});
