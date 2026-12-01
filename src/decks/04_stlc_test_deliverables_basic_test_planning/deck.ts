import { defineDeck } from "~/lib/defineDeck";
import { meta } from "./meta";
import {
  Slide01, Slide02, Slide03, Slide04, Slide05, Slide06,
  Slide07, Slide08, Slide09, Slide10, Slide11, Slide12,
  Slide13, Slide14, Slide15, Slide16, Slide17, Slide18,
  Slide19, Slide20, Slide21, Slide22, Slide23,
} from "~/components/slides/deck04_stlc";

export default defineDeck({
  meta,
  slides: [
    { type: "custom", component: Slide01, id: "stlc-1", stepCount: 0, notes: "Hook: random clicking vs a clear path. Autoplay." },
    { type: "custom", component: Slide02, id: "stlc-2", stepCount: 3, initialStep: 0, notes: "Entry criteria → click: Exit criteria → click: Deliverable. STLC = শর্ত + output ঠিক করা process." },
    { type: "custom", component: Slide03, id: "stlc-3", stepCount: 2, initialStep: 0, notes: "SDLC line first. Click: STLC lane and the CI/CD line." },
    { type: "custom", component: Slide04, id: "stlc-4", stepCount: 4, initialStep: 0, notes: "One card per click: Entry → work → Exit → Deliverable. Exit পূরণ হলে তবেই পরের phase." },
    { type: "custom", component: Slide05, id: "stlc-5", stepCount: 6, initialStep: 0, notes: "Step-by-step wheel: one phase per click, clockwise. Last click: first three decide what and how, last three run and close." },
    { type: "custom", component: Slide06, id: "stlc-6", stepCount: 0, notes: "Not strictly linear: loops back, starts before code, names vary, Agile loops each sprint. Autoplay." },
    { type: "custom", component: Slide07, id: "stlc-7", stepCount: 4, initialStep: 0, notes: "Requirement box → click each question. Answers come from BA/PO/Dev and become the testable requirement list." },
    { type: "custom", component: Slide08, id: "stlc-8", stepCount: 4, initialStep: 0, notes: "Scope in/out → approach → resource, schedule, risk → criteria and estimation. All go into the Test Plan." },
    { type: "custom", component: Slide09, id: "stlc-9", stepCount: 3, initialStep: 0, notes: "Scenario → test case (TC_LOGIN_01) → click: TC_LOGIN_05 → click: peer review. Writing details are Module 02." },
    { type: "custom", component: Slide10, id: "stlc-10", stepCount: 3, initialStep: 0, notes: "Build and tool → test account/data → separate account for the lock test." },
    { type: "custom", component: Slide11, id: "stlc-11", stepCount: 4, initialStep: 0, notes: "Run and compare → mark Pass/Fail/Blocked → TC_LOGIN_01 Pass, TC_LOGIN_05 Fail and bug logged → retest, regression, progress." },
    { type: "custom", component: Slide12, id: "stlc-12", stepCount: 3, initialStep: 0, notes: "Summary Report → metrics (format only) → lessons learned and archive. Test Lead builds the report, Junior QA gives data." },
    { type: "custom", component: Slide13, id: "stlc-13", stepCount: 2, initialStep: 0, notes: "Entry gate (closed) first. Click: Exit gate (open)." },
    { type: "custom", component: Slide14, id: "stlc-14", stepCount: 2, initialStep: 0, notes: "Entry list → click: Exit list. Vague exit wording cannot be measured." },
    { type: "custom", component: Slide15, id: "stlc-15", stepCount: 4, initialStep: 0, notes: "Strategy → Plan → how often each changes → Chrome + Firefox example belongs in the Plan." },
    { type: "custom", component: Slide16, id: "stlc-16", stepCount: 6, initialStep: 0, notes: "One phase and its deliverable per click, in order." },
    { type: "custom", component: Slide17, id: "stlc-17", stepCount: 4, initialStep: 0, notes: "One field per click: Title, Steps, Expected, Actual. Steps missing means cannot reproduce." },
    { type: "custom", component: Slide18, id: "stlc-18", stepCount: 4, initialStep: 0, notes: "RTM definition, then one row per click. Last click: a requirement with no test case is a coverage gap." },
    { type: "custom", component: Slide19, id: "stlc-19", stepCount: 4, initialStep: 0, notes: "Work Breakdown (12 test cases) → Experience-based → three-point formula → click: O/M/P numbers ≈ 6.7 hours. Numbers are examples." },
    { type: "custom", component: Slide20, id: "stlc-20", stepCount: 6, initialStep: 0, notes: "Fill the plan row by row: objective, scope, approach/environment, test data/roles, entry-exit/risks, deliverables/estimate." },
    { type: "custom", component: Slide21, id: "stlc-21", stepCount: 4, initialStep: 0, notes: "One interview question and answer per click, said slowly." },
    { type: "custom", component: Slide22, id: "stlc-22", stepCount: 4, initialStep: 0, notes: "Four rules, one per click: Blocked not Fail; do not start silently when Entry criteria fail; update test cases and RTM; honest Summary Report with the build number." },
    { type: "custom", component: Slide23, id: "stlc-23", stepCount: 0, notes: "Recap only: six phases; Entry, Exit, Deliverable; Test Plan sections; RTM. No next-video line." },
  ],
});
