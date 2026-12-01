import { defineDeck } from "~/lib/defineDeck";
import { meta } from "./meta";
import {
  Slide01, Slide02, Slide03, Slide04, Slide05, Slide06, Slide07,
  Slide08, Slide09, Slide10, Slide11, Slide12, Slide13,
} from "~/components/slides/deck05_levels";

export default defineDeck({
  meta,
  slides: [
    { type: "custom", component: Slide01, id: "lvl-1", stepCount: 0, notes: "Hook: unit test pass, but Login is broken in the browser. Autoplay." },
    { type: "custom", component: Slide02, id: "lvl-2", stepCount: 4, initialStep: 0, notes: "One level per click: Unit, Integration, System, Acceptance. Level = how big a part." },
    { type: "custom", component: Slide03, id: "lvl-3", stepCount: 3, initialStep: 0, notes: "validatePassword and its rule → four input/result rows → unit pass does not mean the app is fine." },
    { type: "custom", component: Slide04, id: "lvl-4", stepCount: 3, initialStep: 0, notes: "Form → API → DB flow → pass vs password mismatch → stub in one line." },
    { type: "custom", component: Slide05, id: "lvl-5", stepCount: 4, initialStep: 0, notes: "Register → Login → Profile → locked after 5 wrong attempts. Whole app like a real user." },
    { type: "custom", component: Slide06, id: "lvl-6", stepCount: 3, initialStep: 0, notes: "System asks built right? UAT asks the right thing? Then bug vs change request chips." },
    { type: "custom", component: Slide07, id: "lvl-7", stepCount: 3, initialStep: 0, notes: "Black, white, grey box, one per click. Box = how much inside we see." },
    { type: "custom", component: Slide08, id: "lvl-8", stepCount: 3, initialStep: 0, notes: "Input → output only. Mostly System and Acceptance level." },
    { type: "custom", component: Slide09, id: "lvl-9", stepCount: 3, initialStep: 0, notes: "Code with two ifs → three tests → coverage in one line. 100% coverage does not mean no bugs." },
    { type: "custom", component: Slide10, id: "lvl-10", stepCount: 3, initialStep: 0, notes: "UI action → database check (column name is a demo assumption) → match. Knowledge, not tool, decides grey box." },
    { type: "custom", component: Slide11, id: "lvl-11", stepCount: 4, initialStep: 0, notes: "One row per click: Unit/Dev/White, Integration/Dev+QA/Grey, System/QA/Black, Acceptance/Client/Black. General trend only." },
    { type: "custom", component: Slide12, id: "lvl-12", stepCount: 4, initialStep: 0, notes: "Four rules: Level vs Box, unit pass is not app fine, bug vs change request, Type is not Level." },
    { type: "custom", component: Slide13, id: "lvl-13", stepCount: 0, notes: "Recap only: 4 levels, 3 boxes, one Login. No next-video line." },
  ],
});
