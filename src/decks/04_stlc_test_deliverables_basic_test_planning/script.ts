import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/04_stlc_test_deliverables_basic_test_planning/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "STLC",
    text: "আচ্ছা ধরুন, আপনাকে একটা Login feature test করতে দেওয়া হলো। আপনি যদি শুধু app খুলে এদিক-ওদিক click করতে থাকেন, তাহলে কী হবে? Requirement clear না থাকলেও test শুরু করে ফেলবেন। পরে কেউ এসে বলবে, \"এই scenario তো cover হয়নি।\" আবার testing কখন শেষ, সেটাও আপনি ঠিক করে বলতে পারবেন না। এই ঝামেলার solution হলো **STLC**। আজ আমরা দেখব STLC-র ছয়টা phase, Entry আর Exit criteria, Test Plan, Test Deliverables, RTM আর Estimation। আর পুরোটা আমরা একটাই Login feature দিয়ে দেখব, যাতে সবকিছু একটা গল্পের মতো জোড়া লাগে।",
  },
  {
    title: "STLC-র মূল কথা",
    text: "STLC-র মূল কথা আসলে তিনটা জিনিস। {click} এক, প্রতিটা phase শুরু করার একটা condition আছে, যার নাম **Entry criteria**। {click} দুই, প্রতিটা phase শেষ করারও একটা condition আছে, যার নাম **Exit criteria**। {click} আর তিন, শেষে একটা output থাকে, যার নাম **Deliverable**। মানে STLC হলো testing-এর নিজের step-by-step process, যেখানে শুরুর condition, শেষের condition আর একটা output আগে থেকেই ঠিক করা থাকে। এই তিনটা কথা পুরো video জুড়ে মাথায় রাখবেন, কারণ সামনে যত phase দেখব, সবগুলো এই তিনটা জিনিস দিয়েই বোঝা যাবে।",
  },
  {
    title: "SDLC vs STLC",
    text: "{click} SDLC হলো Software বানানোর পুরো process: Requirement, Design, Code, Test, Release। {click} আর STLC হলো তার ভেতরে শুধু testing-এর জন্য আলাদা, গোছানো একটা process। ধরুন, developer-রা যখন Login feature বানাচ্ছে, QA তখন একই সময়ে STLC চালাচ্ছে। STLC না থাকলে কী হয়? Testing এলোমেলো হয়ে যায়। কেউ আগে test করে ফেলে, কেউ requirement পড়েই না। STLC-কে অনেকটা CI/CD pipeline-এর মতো ভাবতে পারেন। Pipeline-এ stage, gate আর output থাকে। আর STLC-তে থাকে phase, Entry আর Exit gate, আর Deliverable।",
  },
  {
    title: "প্রতিটা phase কীভাবে চলে",
    text: "প্রতিটা phase কিন্তু একই নিয়মে চলে। {click} আগে Entry criteria মেলানো হয়। {click} তারপর phase-এর আসল কাজটা হয়। {click} কাজ শেষে Exit criteria মেলানো হয়। {click} আর একটা Deliverable তৈরি হয়। খেয়াল করবেন, Exit criteria মিললে তবেই পরের phase শুরু হয়, তার আগে না। এই চারটা ধাপ ছয়টা phase-এই একই থাকে, শুধু কাজ আর Deliverable বদলায়। যেমন Test Case Development-এর Deliverable হলো test case আর test data। চলুন, এবার ছয়টা phase একে একে দেখি।",
  },
  {
    title: "ছয়টা phase",
    text: "সবচেয়ে common ছয়টা phase ঘড়ির কাঁটার দিকে এই order-এ সাজানো। {click} এক, Requirement Analysis। {click} দুই, Test Planning। {click} তিন, Test Case Development। {click} চার, Test Environment Setup। {click} পাঁচ, Test Execution। {click} আর ছয়, Test Closure। একটু খেয়াল করলে দেখবেন, প্রথম তিনটা phase-এ আমরা ঠিক করি কী test করব আর কীভাবে করব। পরের তিনটায় সেটা আসলে চালাই আর শেষ করি। এই order-টাই পুরো video-র structure, তাই এবার একটা একটা করে ভেতরে ঢুকি।",
  },
  {
    title: "STLC কঠোর linear নয়",
    text: "এখানে একটা কথা আগেই clear করে নেওয়া দরকার। STLC একদম fixed, সোজা লাইনের process না। Requirement বদলালে QA আবার আগের phase-এ ফিরে যায়। আর অনেকে ভাবেন, \"code শেষ হলে তবেই testing শুরু\"। এই idea-টা ভুল। প্রথম তিনটা phase code লেখার আগেই শুরু হতে পারে। আরেকটা কথা মনে রাখবেন, phase-এর নাম আর সংখ্যা সব জায়গায় এক না। কেউ ছয়টা বলে, কেউ সাতটা। তাই অন্য কোথাও সাতটা দেখলে confuse হবেন না। আমরা সবচেয়ে common ছয়টা phase ধরে এগোচ্ছি। আর Agile-এ এই phase-গুলো প্রতি sprint-এ ছোট আকারে ঘুরে ঘুরে আসে।",
  },
  {
    title: "Phase 1: Requirement Analysis",
    text: "Phase 1, Requirement Analysis। এখানে QA requirement পড়ে বোঝার চেষ্টা করে, কী test করা যাবে আর কোথায় জিনিস clear না। {click} আমাদের requirement হলো: user email আর password দিয়ে login করবে, আর 5 failed attempts-এর পর account lock হবে। {click} পড়তে গিয়েই QA প্রশ্ন লিখে ফেলে। 5th attempt-এ lock হবে, নাকি 6th-এ? {click} Lock হলে কতক্ষণ locked থাকবে? {click} Successful login হলে counter reset হবে কি না? এই প্রশ্নগুলো BA, PO বা Dev-কে করা হয়, আর উত্তর থেকে testable requirement-এর list বানানো হয়। কেন এত প্রশ্ন? কারণ উত্তর না জেনে test লিখলে, Expected Result-টা আপনাকে আন্দাজে বসাতে হবে।",
  },
  {
    title: "Phase 2: Test Planning",
    text: "Phase 2, Test Planning। এখানে ঠিক হয় কী test করব, কীভাবে করব, কে করবে আর কখন করবে। {click} প্রথমে scope: কী test হবে আর কী হবে না। আমাদের Login-এ valid আর invalid login এবং 5-attempt lock scope-এর ভেতরে। Password reset এই sprint-এ নেই, তাই বাইরে। Scope আগে লিখে রাখলে পরে কেউ বলতে পারবে না, \"এটা test হলো না কেন?\" {click} তারপর approach: Chrome আর Firefox-এ manual functional testing। {click} এরপর resource, schedule আর risk। {click} শেষে Entry আর Exit criteria এবং estimation। এই সবকিছু একটা Test Plan-এ লেখা হয়।",
  },
  {
    title: "Phase 3: Test Case Development",
    text: "Phase 3, Test Case Development। এখানে test case আর test data লেখা হয়, তারপর review হয়। লেখার details আমরা Module 02-এ দেখব। এখন শুধু বুঝে নিন, এই phase-এ কী কী হয়। {click} আগে scenario, তারপর test case। প্রতিটা test case-এর একটা ID, title, steps আর expected result থাকে। যেমন TC_LOGIN_01: rahim@test.com আর Pass@123 দিলে Dashboard খোলে। {click} আবার TC_LOGIN_05: ভুল password পাঁচবার দিলে account locked message আসে। {click} শেষে একজন peer test case-গুলো review করে। কেন? কারণ নিজের লেখা ভুল নিজের চোখে সহজে ধরা পড়ে না, আরেকজন দেখলে বাদ পড়া case বের হয়ে আসে।",
  },
  {
    title: "Phase 4: Test Environment Setup",
    text: "Phase 4, Test Environment Setup। এখানে test করার জায়গাটা ready করা হয়। {click} Staging-এ build deploy হয়, আর test-এর tool ready থাকে। এই কাজে Dev বা DevOps সাহায্য করে। {click} তারপর test account আর data ready করা হয়। আমাদের Login-এর জন্য rahim@test.com আর Pass@123 database-এ থাকতে হবে, না থাকলে TC_LOGIN_01 চালানোই যাবে না। {click} আর lock test-এর জন্য আলাদা একটা account রাখবেন। কেন? কারণ test শেষে সেই account locked হয়ে যাবে। একই account দিয়ে lock test করলে, বাকি test-গুলো আর ওই account দিয়ে চালাতে পারবেন না।",
  },
  {
    title: "Phase 5: Test Execution",
    text: "Phase 5, Test Execution। এটাই QA-র মূল কাজ। {click} এখানে আপনি test case চালাবেন, আর actual result-টা expected result-এর সাথে মিলিয়ে দেখবেন। {click} প্রতিটা test case Pass, Fail বা Blocked mark হয়। {click} আমাদের example-এ TC_LOGIN_01 Pass করল। কিন্তু TC_LOGIN_05 চালিয়ে দেখা গেল, পাঁচবারের পরও login হচ্ছে। তাই এটা Fail, আর আপনাকে একটা bug log করতে হবে, নাহলে Dev জানবেই না যে problem আছে। {click} Dev fix করলে retest হয়, তারপর regression, আর পুরো সময় progress update হতে থাকে।",
  },
  {
    title: "Phase 6: Test Closure",
    text: "Phase 6, Test Closure। এখানে testing-টা গুছিয়ে শেষ করা হয়। {click} সব result জমা করে Test Summary Report লেখা হয়। এতে থাকে কতগুলো test চলল, কতগুলো Pass, Fail, Blocked, আর কোন bug এখনো open। {click} সাথে metrics থাকে, যেমন Pass percentage আর open bug। খেয়াল করবেন, সংখ্যাগুলো প্রতিটা project-এ আলাদা, আমরা এখানে শুধু format-টা বুঝছি। {click} শেষে lessons learned লেখা হয় আর সব artifact archive হয়। Report usually Test Lead বানায়, আর Junior QA হিসেবে আপনি data দিয়ে সাহায্য করবেন।",
  },
  {
    title: "Entry vs Exit criteria",
    text: "এবার সেই condition-গুলো একটু ভালো করে দেখি। {click} **Entry criteria** হলো সেই condition, যেগুলো না মিললে phase বা testing শুরু করা ঠিক না। এটা না থাকলে ভাঙা build বা unclear requirement নিয়েই testing শুরু হয়ে যায়, আর পুরো সময়টা নষ্ট হয়। {click} **Exit criteria** হলো সেই condition, যেগুলো মিললে phase শেষ ধরা যায়। এটা না থাকলে \"testing কখন শেষ?\" প্রশ্নের উত্তর হয়ে যায় কারো opinion, কোনো proof না। তাই Test Planning-এর সময় team মিলে এগুলো ঠিক করে, আর Test Plan-এ লিখে রাখে।",
  },
  {
    title: "Login-এর Entry / Exit",
    text: "আমাদের Login-এর Execution phase-এর জন্য এটা কেমন দেখায়, চলুন দেখি। {click} Entry criteria: requirement clarified, মানে lock-এর rule-সহ। Test case review হয়েছে। Staging-এ build deployed আছে। আর rahim@test.com আর Pass@123 account আছে। {click} Exit criteria: সব planned test case চালানো হয়েছে। প্রতিটা Fail-এর জন্য bug logged আছে। কোনো Critical bug open নেই, এই threshold team ঠিক করে। আর Summary Report ready। মনে রাখবেন, \"enough test হয়েছে\" টাইপের ঝাপসা কথা লিখবেন না। মাপা যায় এমন condition লিখতে হয়, যাতে যে কেউ দেখে বলতে পারে condition মিলেছে কি না।",
  },
  {
    title: "Test Strategy vs Test Plan",
    text: "Test Strategy আর Test Plan অনেকেই গুলিয়ে ফেলেন। {click} **Test Strategy** হলো high-level rule, পুরো company বা product জুড়ে testing কীভাবে হবে। {click} **Test Plan** হলো একটা specific project বা release-এর details সহ plan। {click} Strategy খুব কম বদলায়। কিন্তু Project বদলালে Plan বদলায়। {click} ধরুন, \"Login feature-এর জন্য আমরা Chrome আর Firefox-এ test করব\"। এটা কোনটার কথা? Plan-এর। কারণ এটা একটা specific feature আর project-এর decision। আর ছোট team-এ আলাদা Strategy না লিখে Plan-এর ভেতরেই approach রেখে দেওয়া হয়।",
  },
  {
    title: "Test Deliverables",
    text: "প্রতিটা phase থেকে কিছু না কিছু বের হয়। এগুলোই QA-র কাজের প্রমাণ, কারণ কেউ জিজ্ঞেস করলে আপনি এগুলো দেখিয়েই বলতে পারবেন কী কী করেছেন। {click} Requirement Analysis থেকে আসে প্রশ্নের list আর testable requirement list। {click} Test Planning থেকে Test Plan আর estimation। {click} Test Case Development থেকে test case আর test data। {click} Environment Setup থেকে একটা confirmation, যে environment ready। {click} Execution থেকে execution result আর Bug Reports। {click} আর Closure থেকে Test Summary Report আর lessons learned।",
  },
  {
    title: "Bug Report-এর উদাহরণ",
    text: "এবার একটা Bug Report দেখি, TC_LOGIN_05 Fail হওয়ার পর। {click} Title: 5 ভুল password-এর পরও account lock হচ্ছে না। {click} Steps: rahim@test.com আর ভুল password পাঁচবার দিলাম, তারপর 6th বার Pass@123 দিলাম। {click} Expected: account locked message। {click} Actual: Dashboard খুলে যায়। খেয়াল করবেন, steps ছাড়া bug report দিলে Dev bug-টা reproduce করতে পারে না, আর \"cannot reproduce\" বলে ফেরত পাঠায়। তখন আপনার আর Dev দুজনেরই সময় নষ্ট। Bug Report হলো Phase 5-এর Deliverable, তাই steps সবসময় পরিষ্কার করে লিখবেন।",
  },
  {
    title: "RTM",
    text: "এবার RTM, মানে Requirement Traceability Matrix। এটা একটা table, যেটা দেখায় কোন requirement-এর জন্য কোন test case আছে, আর তার result কী। কেন লাগে? এটা না থাকলে কোনো requirement test ছাড়াই চুপচাপ থেকে যেতে পারে, কেউ টেরও পাবে না। {click} REQ-L1, valid login: TC_LOGIN_01, Pass। {click} REQ-L2, ভুল password-এ error: TC_LOGIN_02 আর 03, Pass। {click} REQ-L3, 5 failed attempts-এ lock: TC_LOGIN_05 আর 06, Fail, BUG-01। ID আর status এখানে শুধু example। {click} কোনো requirement-এর পাশে test case না থাকলে, সেটাই gap। তখন test case লিখে সেই gap ভরতে হয়।",
  },
  {
    title: "Test Estimation",
    text: "Test Estimation মানে আগেই আন্দাজ করা, testing-এ কতটা সময় লাগবে। এটা না করলে deadline-এর আগে হঠাৎ দেখবেন সময় শেষ, অথচ test বাকি। তিনটা উপায় দেখি। {click} এক, Work Breakdown। কাজটাকে ছোট ছোট ভাগে ভেঙে, প্রতিটার সময় যোগ করবেন। ধরুন, বারোটা test case, প্রতিটা লিখতে average 15 মিনিট। তাহলে 12 × 15 = 180 মিনিট। চালাতে average 5 মিনিট, মানে 60 মিনিট। {click} দুই, Experience-based, মানে আগের একই ধরনের কাজে কত সময় লেগেছিল সেটা দেখে আন্দাজ। {click} তিন, three-point estimation: (O + 4M + P) / 6। {click} এবার ধরা যাক O = 4, M = 6, P = 12 ঘণ্টা। তাহলে (4 + 24 + 12) / 6 ≈ 6.7 ঘণ্টা। এই সংখ্যাগুলো শুধু example।",
  },
  {
    title: "Demo: Basic Test Plan",
    text: "এখন Login feature-এর জন্য একটা basic Test Plan ভরে ফেলি। Section ধরে ধরে খেয়াল করবেন, কোথায় কী বসছে। {click} Objective: Login feature check করা। {click} Scope: valid আর invalid login এবং 5-attempt lock ভেতরে, password reset বাইরে। {click} Approach: manual functional testing। Environment: staging, Chrome আর Firefox। {click} Test data: rahim@test.com আর Pass@123, আর lock test-এর জন্য আলাদা account। Roles: QA test case লেখে ও চালায়, Dev bug fix করে। {click} Entry আর Exit criteria আগের মতোই। Risks: lock test-এ account locked হয়, আর requirement বদলাতে পারে। {click} Deliverables: test cases, Bug Reports, Summary Report। আর Estimate: example হিসেবে প্রায় সাত ঘণ্টা।",
  },
  {
    title: "Junior QA Interview Questions",
    text: "এবার Junior QA interview-এর কিছু প্রশ্ন, ধীরে ধীরে বলছি, মন দিয়ে শুনবেন। {click} প্রশ্ন এক: STLC কী? উত্তর: STLC হলো testing-এর structured process, যার প্রতিটা phase-এর Entry criteria, Exit criteria আর Deliverable আছে। {click} প্রশ্ন দুই: Entry আর Exit criteria কী? Entry হলো শুরু করার আগে যা মেলাতে হবে। Exit হলো শেষ ধরার আগে যা মেলাতে হবে। {click} প্রশ্ন তিন: Test Strategy আর Test Plan-এর difference কী? Strategy হলো high-level, আর Plan একটা project বা release-এর details সহ। {click} প্রশ্ন চার: RTM কী? Requirement থেকে test case আর result পর্যন্ত link দেখানোর table।",
  },
  {
    title: "চারটা Key Rule",
    text: "শেষে চারটা rule, যেগুলো কাজের সময় খুব কাজে লাগবে। {click} এক নম্বর: environment down থাকলে test case-কে Blocked mark করবেন, Fail না। কারণ এটা app-এর bug না। Fail দিলে Dev শুধু শুধু এমন bug খুঁজতে বসবে, যেটা আসলে নেই। {click} দুই নম্বর: Entry criteria না মিললে চুপচাপ test শুরু করে দেবেন না। Risk-টা লিখে জানাবেন, আর decision নেবেন Lead বা Manager। {click} তিন নম্বর: Requirement বদলালে test case আর RTM দুটোই update করবেন। কেন? পুরনো RTM ভুল confidence দেয়, মনে হয় সব cover হয়েছে, আসলে হয়নি। {click} চার নম্বর: Summary Report-এ Fail-গুলো লুকাবেন না। কোন build-এ test হয়েছে, সেটাও লিখে রাখবেন। Report ছোট হলেও লিখতে হবে।",
  },
  {
    title: "ঝালাই",
    text: "তাহলে একবার ঝালাই করে নিই। STLC-র ছয়টা phase: Requirement Analysis, Test Planning, Test Case Development, Environment Setup, Execution আর Closure। প্রতিটা phase-এর একটা Entry criteria, একটা Exit criteria আর একটা Deliverable আছে। Test Plan-এ থাকে Objective, Scope, Approach, Environment, Test data, Roles, Entry আর Exit criteria, Risks, Deliverables আর Estimate। আর RTM দেখায় প্রতিটা requirement-এর জন্য test case আছে কি না। এই পুরো কাজটা আমরা একটাই Login feature দিয়ে দেখলাম।",
  },
];
