import { defineDeck } from "~/lib/defineDeck";
import { meta } from "./meta";
import {
  Slide01, Slide02, Slide03, Slide04, Slide05, Slide06,
  Slide07, Slide08, Slide09, Slide10, Slide11,
} from "~/components/slides/deck06_types";

export default defineDeck({
  meta,
  slides: [
    { type: "custom", component: Slide01, id: "typ-1", stepCount: 0, notes: "Hook: Login works but takes 25 seconds. Autoplay." },
    { type: "custom", component: Slide02, id: "typ-2", stepCount: 2, initialStep: 0, notes: "Functional = what it does. Non-functional = how well, needs a measurable target. Level = where, Type = what kind." },
    { type: "custom", component: Slide03, id: "typ-3", stepCount: 4, initialStep: 0, notes: "Performance (load, stress, not 5 tabs), Usability, Security (report, do not attack), Compatibility." },
    { type: "custom", component: Slide04, id: "typ-4", stepCount: 2, initialStep: 0, notes: "Smoke gate on a new build, sanity gate on a fix build. Definitions vary by team." },
    { type: "custom", component: Slide05, id: "typ-5", stepCount: 4, initialStep: 0, notes: "BUG-101 (hypothetical): bug, fix, retest with exact steps, regression on other features." },
    { type: "custom", component: Slide06, id: "typ-6", stepCount: 3, initialStep: 0, notes: "Charter, time box, notes. Not random clicking. Unclear requirement becomes a question, not a bug." },
    { type: "custom", component: Slide07, id: "typ-7", stepCount: 2, initialStep: 0, notes: "Manual: judgment, new features, slow to repeat. Automation: repeat, maintenance cost. Automation takes the boring work." },
    { type: "custom", component: Slide08, id: "typ-8", stepCount: 6, initialStep: 0, notes: "Six Login tests: three automate, three manual. Flaky tests must be fixed." },
    { type: "custom", component: Slide09, id: "typ-9", stepCount: 5, initialStep: 0, notes: "Match 5 Login checks to a type: Smoke, Functional, Performance, Compatibility, Usability." },
    { type: "custom", component: Slide10, id: "typ-10", stepCount: 5, initialStep: 0, notes: "Match 5 more: Security, Sanity, Retesting, Regression, Exploratory." },
    { type: "custom", component: Slide11, id: "typ-11", stepCount: 0, notes: "Recap only: type = the question we ask. No next-video line." },
  ],
});
