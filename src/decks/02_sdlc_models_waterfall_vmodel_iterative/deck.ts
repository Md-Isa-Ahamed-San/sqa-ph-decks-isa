import { defineDeck } from "~/lib/defineDeck";
import { meta } from "./meta";
import {
  Slide01,
  Slide02,
  Slide03,
  Slide04,
  Slide05,
  Slide06,
  Slide07,
  Slide08,
  Slide09,
} from "~/components/slides/deck02_sdlc";

// Slide03/04 are copies of deck01 Slide07/08 and keep ids slide-7/slide-8 (global step CSS is keyed to them).
export default defineDeck({
  meta,
  slides: [
    {
      type: "custom", component: Slide01, id: "sdlc-1", stepCount: 0,
      notes: "Module 01 Video 02. Read the 4 chips: SDLC phases, Waterfall, V-Model, Iterative & Incremental.",
    },
    {
      type: "custom", component: Slide02, id: "sdlc-2", stepCount: 0,
      notes: "House analogy: Waterfall = one blueprint start to finish, V-Model = inspection per step, Iterative = one room at a time. Same 7 phases, different movement.",
    },
    {
      type: "custom", component: Slide03, id: "slide-7", stepCount: 0,
      notes: "7 phases: Planning, Requirements, Design, Development, Testing, Deployment, Maintenance. Every model uses these; models differ in how you move through them.",
    },
    {
      type: "custom", component: Slide04, id: "slide-8", stepCount: 7, initialStep: 1,
      notes: "Developer builds, QA ensures quality in every phase. QA starts at Planning, not at Testing — Shift-Left.",
    },
    {
      type: "custom", component: Slide05, id: "sdlc-5", stepCount: 3, initialStep: 0,
      notes: "Waterfall: straight line. Clicks: Pros, Cons, QA involvement (mostly at the Test phase).",
    },
    {
      type: "custom", component: Slide06, id: "sdlc-6", stepCount: 4, initialStep: 0,
      notes: "V-Model clicks: Verification side, Validation side, dashed pairs, QA involvement (plan tests from the design phase).",
    },
    {
      type: "custom", component: Slide07, id: "sdlc-7", stepCount: 3, initialStep: 0,
      notes: "Iterative & Incremental: iteration 1 adds Login, 2 adds Product list, 3 adds Checkout. QA tests every loop, with regression.",
    },
    {
      type: "custom", component: Slide08, id: "sdlc-8", stepCount: 3, initialStep: 0,
      notes: "Walkthrough: fill the comparison sheet one model per click — Waterfall, V-Model, Iterative.",
    },
    {
      type: "custom", component: Slide09, id: "sdlc-9", stepCount: 0,
      notes: "Recap: SDLC, Waterfall, V-Model, Iterative.",
    },
  ],
});
