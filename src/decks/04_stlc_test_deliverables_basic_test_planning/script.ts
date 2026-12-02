import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/04_stlc_test_deliverables_basic_test_planning/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "STLC",
    text: "ধরো, তোমাকে একটা Login feature test করতে দেওয়া হলো। তুমি যদি শুধু app খুলে click করতে থাকো, তাহলে কী হবে? Requirement clear না থাকলেও test শুরু করে ফেলবে। পরে কেউ বলবে, \"এই scenario তো cover হয়নি।\" আবার testing কখন শেষ, সেটাও বলতে পারবে না। এই সমস্যার solution হলো **STLC**। আজ আমরা দেখব STLC-র ছয়টা phase, Entry আর Exit criteria, Test Plan, Test Deliverables, RTM আর Estimation। পুরোটা একটাই Login feature দিয়ে দেখব।",
  },
  {
    title: "STLC-র মূল কথা",
    text: "STLC-র মূল কথা তিনটা জিনিস। {click} প্রতিটা phase শুরু করার একটা condition আছে, যার নাম **Entry criteria**। {click} প্রতিটা phase শেষ করারও একটা condition আছে, যার নাম **Exit criteria**। {click} আর শেষে একটা output থাকে, যার নাম **Deliverable**। মানে STLC হলো testing-এর নিজের step-by-step process, যেখানে শুরুর condition, শেষের condition আর একটা output ঠিক করা থাকে। এই তিনটা কথা পুরো video জুড়ে মনে রাখো।",
  },
  {
    title: "SDLC vs STLC",
    text: "{click} SDLC হলো software বানানোর পুরো process: Requirement, Design, Code, Test, Release। {click} আর STLC হলো তার ভেতরের testing-এর জন্য আলাদা, গোছানো একটা process। যেমন, developer-রা যখন Login feature বানায়, QA তখন একই সময়ে STLC চালায়। STLC না থাকলে testing এলোমেলো হয়ে যায়। কেউ আগে test করে, কেউ requirement পড়েই না। STLC অনেকটা CI/CD pipeline-এর মতো। Pipeline-এ stage, gate আর output আছে। STLC-তে phase, Entry আর Exit gate, আর Deliverable আছে।",
  },
  {
    title: "প্রতিটা phase কীভাবে চলে",
    text: "প্রতিটা phase একই নিয়মে চলে। {click} আগে Entry criteria মেলানো হয়। {click} তারপর phase-এর কাজ হয়। {click} কাজ শেষে Exit criteria মেলানো হয়। {click} আর একটা Deliverable তৈরি হয়। Exit criteria মিললে তবেই পরের phase শুরু। এই চারটা ধাপ ছয়টা phase-এই একই থাকে। শুধু কাজ আর Deliverable বদলায়। যেমন Test Case Development-এর Deliverable হলো test case আর test data। চলো এবার ছয়টা phase দেখি।",
  },
  {
    title: "ছয়টা phase",
    text: "সবচেয়ে common ছয়টা phase ঘড়ির কাঁটার দিকে এই order-এ সাজানো। {click} এক, Requirement Analysis। {click} দুই, Test Planning। {click} তিন, Test Case Development। {click} চার, Test Environment Setup। {click} পাঁচ, Test Execution। {click} আর ছয়, Test Closure। প্রথম তিনটা phase-এ আমরা ঠিক করি কী test করব আর কীভাবে। পরের তিনটায় সেটা চালাই এবং শেষ করি। এই order-টাই পুরো video-র structure। এবার একটা একটা করে ভেতরে ঢুকি।",
  },
  {
    title: "STLC কঠোর linear নয়",
    text: "একটা কথা পরিষ্কার করে নাও। STLC একদম fixed, সোজা লাইনের process না। Requirement বদলালে QA আগের phase-এ ফিরে যায়। আর \"code শেষ হলে তবেই testing শুরু\", এই idea-টা ভুল। প্রথম তিনটা phase code লেখার আগেই শুরু হতে পারে। আরেকটা কথা, phase-এর নাম আর সংখ্যা সব জায়গায় এক না। কেউ ছয়টা বলে, কেউ সাতটা। আমরা সবচেয়ে common ছয়টা phase ধরে এগোচ্ছি। Agile-এ এই phase-গুলো প্রতি sprint-এ ছোট আকারে ঘুরে ঘুরে আসে।",
  },
  {
    title: "Phase 1: Requirement Analysis",
    text: "Phase 1, Requirement Analysis। এখানে QA requirement পড়ে বোঝে কী test করা যাবে, আর কী clear না। {click} আমাদের requirement: user email আর password দিয়ে login করবে, আর 5 failed attempts-এর পর account lock হবে। {click} QA তখন প্রশ্ন লেখে। 5th attempt-এ lock হবে, নাকি 6th-এ? {click} কতক্ষণ locked থাকবে? {click} সফল login হলে counter reset হবে কি না? এই প্রশ্নগুলো BA, PO বা Dev-কে করা হয়, আর উত্তর থেকে testable requirement-এর list বানানো হয়।",
  },
  {
    title: "Phase 2: Test Planning",
    text: "Phase 2, Test Planning। এখানে ঠিক হয় কী test করব, কীভাবে, কে করবে, কখন করবে। {click} প্রথমে scope: কী test হবে আর কী হবে না। আমাদের Login-এ valid আর invalid login এবং 5-attempt lock scope-এর ভেতরে। Password reset এই sprint-এ নেই, তাই বাইরে। {click} তারপর approach: Chrome আর Firefox-এ manual functional testing। {click} এরপর resource, schedule আর risk। {click} শেষে Entry আর Exit criteria এবং estimation। এই সবকিছু একটা Test Plan-এ লেখা হয়।",
  },
  {
    title: "Phase 3: Test Case Development",
    text: "Phase 3, Test Case Development। এখানে test case আর test data লেখা হয়, তারপর review হয়। লেখার details আমরা Module 02-এ দেখব। এখন শুধু বুঝে নাও, এই phase-এ কী হয়। {click} আগে scenario, তারপর test case। প্রতিটার একটা ID, title, steps আর expected result থাকে। যেমন TC_LOGIN_01: rahim@test.com আর Pass@123 দিলে Dashboard খোলে। {click} TC_LOGIN_05: ভুল password পাঁচবার দিলে account locked message আসে। {click} শেষে একজন peer test case-গুলো review করে।",
  },
  {
    title: "Phase 4: Test Environment Setup",
    text: "Phase 4, Test Environment Setup। এখানে test করার জায়গাটা ready করা হয়। {click} Staging-এ build deploy হয়, আর test-এর tool ready থাকে। Dev বা DevOps এতে সাহায্য করে। {click} তারপর test account আর data ready করা হয়। আমাদের Login-এর জন্য rahim@test.com আর Pass@123 database-এ থাকতে হবে। {click} আর lock test-এর জন্য আলাদা একটা account রাখো। কারণ test শেষে সেই account locked হয়ে যাবে।",
  },
  {
    title: "Phase 5: Test Execution",
    text: "Phase 5, Test Execution। এটাই QA-র মূল কাজ। {click} তুমি test case চালাও, আর actual result expected result-এর সাথে মেলাও। {click} প্রতিটা test case Pass, Fail বা Blocked mark হয়। {click} আমাদের example-এ TC_LOGIN_01 Pass করল। কিন্তু TC_LOGIN_05 চালিয়ে দেখা গেল পাঁচবারের পরও login হচ্ছে। তাই এটা Fail, আর তুমি একটা bug log করবে। {click} Dev fix করলে retest হয়, তারপর regression, আর progress update হতে থাকে।",
  },
  {
    title: "Phase 6: Test Closure",
    text: "Phase 6, Test Closure। এখানে testing শেষ করা হয়। {click} সব result জমা করে Test Summary Report লেখা হয়। এতে থাকে কতগুলো test চলল, কতগুলো Pass, Fail, Blocked, আর কোন bug open। {click} সাথে metrics থাকে, যেমন Pass percentage আর open bug। সংখ্যাগুলো প্রতিটা project-এ আলাদা, আমরা এখানে শুধু format বুঝছি। {click} শেষে lessons learned লেখা হয় এবং সব artifact archive হয়। Report usually Test Lead বানায়, আর Junior QA data দেয়।",
  },
  {
    title: "Entry vs Exit criteria",
    text: "এবার সেই condition-গুলো দেখি। {click} **Entry criteria** হলো সেই condition, যেগুলো না মিললে phase বা testing শুরু করা ঠিক না। এটা না থাকলে ভাঙা build বা unclear requirement নিয়ে testing শুরু হয়, আর সময় নষ্ট হয়। {click} **Exit criteria** হলো সেই condition, যেগুলো মিললে phase শেষ ধরা যায়। এটা না থাকলে \"testing কখন শেষ?\" প্রশ্নের উত্তর হয় opinion, proof না। Test Planning-এ team মিলে এগুলো ঠিক করে Test Plan-এ লেখে।",
  },
  {
    title: "Login-এর Entry / Exit",
    text: "আমাদের Login-এর Execution phase-এর জন্য দেখি। {click} Entry criteria: requirement clarified, মানে lock-এর rule-সহ। Test case review হয়েছে। Staging-এ build deployed আছে। আর rahim@test.com আর Pass@123 account আছে। {click} Exit criteria: সব planned test case চালানো হয়েছে। প্রতিটা Fail-এর জন্য bug logged আছে। কোনো Critical bug open নেই, এই threshold team ঠিক করে। আর Summary Report ready। \"enough test হয়েছে\" ধরনের ঝাপসা কথা না, মাপা যায় এমন condition লিখতে হয়।",
  },
  {
    title: "Test Strategy vs Test Plan",
    text: "Test Strategy আর Test Plan অনেকে গুলিয়ে ফেলে। {click} **Test Strategy** হলো high-level rule, পুরো company বা product জুড়ে testing কীভাবে হবে। {click} **Test Plan** হলো একটা specific project বা release-এর details সহ plan। {click} Strategy খুব কম বদলায়। Project বদলালে Plan বদলায়। {click} example: \"Login feature-এর জন্য আমরা Chrome আর Firefox-এ test করব\", এটা Plan-এর কথা। কারণ এটা specific feature আর project-এর decision। ছোট team-এ Plan-এর ভেতরেই approach রাখা হয়।",
  },
  {
    title: "Test Deliverables",
    text: "প্রতিটা phase থেকে কিছু না কিছু বের হয়। এগুলোই QA-র কাজের প্রমাণ। {click} Requirement Analysis থেকে প্রশ্নের list আর testable requirement list। {click} Test Planning থেকে Test Plan আর estimation। {click} Test Case Development থেকে test case আর test data। {click} Environment Setup থেকে environment ready, এই confirmation। {click} Execution থেকে execution result আর Bug Reports। {click} আর Closure থেকে Test Summary Report আর lessons learned।",
  },
  {
    title: "Bug Report-এর উদাহরণ",
    text: "এবার একটা Bug Report দেখি, TC_LOGIN_05 Fail হওয়ার পর। {click} Title: 5 ভুল password-এর পরও account lock হচ্ছে না। {click} Steps: rahim@test.com আর ভুল password পাঁচবার দিলাম, তারপর 6th বার Pass@123 দিলাম। {click} Expected: account locked message। {click} Actual: Dashboard খুলে যায়। Steps ছাড়া bug report দিলে Dev reproduce করতে পারে না, আর \"cannot reproduce\" বলে ফেরত দেয়। Bug Report হলো Phase 5-এর Deliverable, তাই steps সবসময় পরিষ্কার লিখবে।",
  },
  {
    title: "RTM",
    text: "এবার RTM, মানে Requirement Traceability Matrix। এটা একটা table, যা দেখায় কোন requirement-এর জন্য কোন test case আছে, আর তার result কী। এটা না থাকলে কোনো requirement test ছাড়াই থেকে যেতে পারে। {click} REQ-L1, valid login: TC_LOGIN_01, Pass। {click} REQ-L2, ভুল password-এ error: TC_LOGIN_02 আর 03, Pass। {click} REQ-L3, 5 failed attempts-এ lock: TC_LOGIN_05 আর 06, Fail, BUG-01। ID আর status এখানে example। {click} কোনো requirement-এর পাশে test case না থাকলে সেটা gap। তখন test case লিখে ভরতে হয়।",
  },
  {
    title: "Test Estimation",
    text: "Test Estimation মানে আগেই আন্দাজ করা, testing-এ কতটা সময় লাগবে। তিনটা উপায় দেখি। {click} এক, Work Breakdown। কাজকে ছোট ভাগে ভেঙে সময় যোগ করো। ধরো, বারোটা test case, লিখতে average 15 মিনিট। তাহলে 12 × 15 = 180 মিনিট। চালাতে average 5 মিনিট, মানে 60 মিনিট। {click} দুই, Experience-based, আগের একই ধরনের কাজের সময় দেখে আন্দাজ। {click} তিন, three-point estimation: (O + 4M + P) / 6। {click} ধরো O = 4, M = 6, P = 12 ঘণ্টা। তাহলে (4 + 24 + 12) / 6 ≈ 6.7 ঘণ্টা। এই সংখ্যাগুলো example।",
  },
  {
    title: "Demo: Basic Test Plan",
    text: "এখন Login feature-এর জন্য একটা basic Test Plan ভরি। এখানে খেয়াল করো, section ধরে ধরে। {click} Objective: Login feature check করা। {click} Scope: valid আর invalid login এবং 5-attempt lock ভেতরে, password reset বাইরে। {click} Approach: manual functional testing। Environment: staging, Chrome আর Firefox। {click} Test data: rahim@test.com আর Pass@123, আর lock test-এর জন্য আলাদা account। Roles: QA test case লেখে ও চালায়, Dev bug fix করে। {click} Entry আর Exit criteria আগের মতো। Risks: lock test-এ account locked হয়, আর requirement বদলাতে পারে। {click} Deliverables: test cases, Bug Reports, Summary Report। Estimate: example হিসেবে প্রায় সাত ঘণ্টা।",
  },
  {
    title: "Junior QA Interview Questions",
    text: "এবার Junior QA interview-এর প্রশ্নগুলো, ধীরে ধীরে। {click} প্রশ্ন এক: STLC কী? উত্তর: STLC হলো testing-এর structured process, যার প্রতিটা phase-এর Entry criteria, Exit criteria আর Deliverable আছে। {click} প্রশ্ন দুই: Entry আর Exit criteria কী? Entry হলো শুরুর আগে যা মেলাতে হবে। Exit হলো শেষ ধরার আগে যা মেলাতে হবে। {click} প্রশ্ন তিন: Test Strategy আর Test Plan-এর পার্থক্য কী? Strategy high-level, Plan একটা project বা release-এর details সহ। {click} প্রশ্ন চার: RTM কী? Requirement থেকে test case আর result পর্যন্ত link-এর table।",
  },
  {
    title: "চারটা Key Rule",
    text: "চারটা rule মনে রাখবে। {click} এক: environment down থাকলে test case Blocked, Fail না। কারণ এটা app-এর bug না। {click} দুই: Entry criteria না মিললে চুপচাপ শুরু করবে না। risk লিখে জানাবে, decision Lead বা Manager নেবে। {click} তিন: Requirement বদলালে test case আর RTM update করবে। পুরনো RTM ভুল confidence দেয়। {click} চার: Summary Report-এ Fail-গুলো লুকাবে না। কোন build-এ test হয়েছে, সেটাও লিখে রাখবে। Report ছোট হলেও লিখতে হবে।",
  },
  {
    title: "ঝালাই",
    text: "চলো একবার ঝালাই করি। STLC-র ছয়টা phase: Requirement Analysis, Test Planning, Test Case Development, Environment Setup, Execution আর Closure। প্রতিটা phase-এর একটা Entry criteria, একটা Exit criteria আর একটা Deliverable আছে। Test Plan-এ থাকে Objective, Scope, Approach, Environment, Test data, Roles, Entry আর Exit criteria, Risks, Deliverables আর Estimate। আর RTM দেখায় প্রতিটা requirement-এর জন্য test case আছে কি না। এই পুরো কাজ আমরা একটাই Login feature দিয়ে দেখলাম।",
  },
];
