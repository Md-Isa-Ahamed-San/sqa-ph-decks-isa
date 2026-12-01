import { defineDeck } from "~/lib/defineDeck";
import { meta } from "./meta";
import {
  Slide01,
  Slide02,
  Slide03,
  Slide04,
  Slide05,
  Slide06,
  Slide09,
  Slide15,
  Slide16,
  Slide17,
} from "~/components/slides/deck01";

// Slide ids keep their original numbers so existing step CSS (#slide-N) still matches.
// Parked (not in this deck): Slide07, 08, 10, 11, 12, 13, 14 — see docs/PARKED_SLIDES_FOR_LATER_VIDEOS.md
export default defineDeck({
  meta,
  slides: [
    {
      type: "custom", component: Slide01, id: "slide-1", stepCount: 0,
      notes: "Hook + agenda: QA vs QC vs Testing, QA Mindset, Career Path, A Junior QA's Day. Read the 4 chips.",
    },
    {
      type: "custom", component: Slide02, id: "slide-2", stepCount: 0,
      notes: "Mars Climate Orbiter: one system sent one unit, the other expected another. Small mismatch, $327M lost. This is what QA is for.",
    },
    {
      type: "custom", component: Slide03, id: "slide-3", stepCount: 0,
      notes: "SQA prevents bugs, not only finds them. Three ideas: prevent defects, follow quality standards, deliver reliable software.",
    },
    {
      type: "custom", component: Slide04, id: "slide-4", stepCount: 0, hideLogo: true,
      notes: "Kitchen analogy: QA prevents, QC inspects, Testing finds. Testing is part of QC. Many companies say QA but mean testing.",
    },
    {
      type: "custom", component: Slide16, id: "slide-16", stepCount: 3, initialStep: 0,
      notes: "Developer asks 'Does it work?', QA asks 'How can it break?'. One card per click: Critical Thinking, Curiosity, Attention to Detail.",
    },
    {
      type: "custom", component: Slide05, id: "slide-5", stepCount: 0,
      notes: "Career roadmap: Fresher to Architect. SDET = Software Development Engineer in Test. No salary numbers.",
    },
    {
      type: "custom", component: Slide06, id: "slide-6", stepCount: 0,
      notes: "A QA Lead does not write every script but must know when each type of testing is needed. T-shaped skills.",
    },
    {
      type: "custom", component: Slide09, id: "slide-9", stepCount: 5, initialStep: 1,
      notes: "A Junior QA's day in 5 steps. This is the main promise of the video. Slow down here.",
    },
    {
      type: "custom", component: Slide17, id: "slide-17", stepCount: 5, initialStep: 0,
      notes: "Walkthrough: one click per finding on the Sign Up page. Close with: page দেখলেই প্রশ্ন আসবে — কোথায় ভাঙতে পারে?",
    },
    {
      type: "custom", component: Slide15, id: "slide-15", stepCount: 0,
      notes: "Recap: Quality, Career, Mindset, Daily Work.",
    },
  ],
});
