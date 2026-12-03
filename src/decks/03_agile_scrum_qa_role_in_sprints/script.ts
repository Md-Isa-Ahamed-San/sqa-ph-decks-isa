import type { ScriptSlide } from "~/lib/script";

// Locked script — source: briefs/03_agile_scrum_qa_role_in_sprints/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Mim's First Sprint",
    text: "আচ্ছা, আজ আমরা একটা গল্প দিয়ে শুরু করব। গল্পটার নাম **Mim's First Sprint**। Mim একজন Junior QA। আজ তার প্রথম দিন, আর তার team বানাচ্ছে একটা Login page। এখন আপনাদের কাছে একটা প্রশ্ন—Mim কখন test করবে? Development পুরো শেষ হলে? নাকি তার আগে থেকেই? খেয়াল করবেন, একজন QA যদি ভাবে, \"আমি শুধু শেষে test করব\", তাহলে sprint-এর প্রথম সপ্তাহে তার হাতে কোনো কাজ থাকবে না, সে বসে থাকবে। আর শেষ দিনে সব কাজ একসাথে এসে পড়বে, তখন সে কাজের চাপে ডুবে যাবে। তাহলে চলুন দেখি, Agile আর Scrum-এ এই ব্যাপারটা কীভাবে অন্যরকম হয়।",
  },
  {
    title: "The old way: Waterfall",
    text: "আগে পুরোনো way-টা দেখে নেওয়া যাক, যার নাম **Waterfall**। এখানে কাজ চলে একটার পর একটা। Month 1-এ requirement লেখা হয়। Month 2 থেকে Month 4 পর্যন্ত developer-রা বানায়। {click} আর QA প্রথমবার Login দেখে Month 5-এ। তখন Mim দেখল, ৫ বার ভুল password দিলে account lock হয়ে যায়। এমনকি valid user rahim@test.com-ও আর কখনো ঢুকতে পারে না, কারণ unlock করার কোনো way-ই নেই। এখন পুরো flow নতুন করে design করতে হবে। মনে রাখবেন, পাঁচ মাস পরে ভুল ধরা পড়লে সেটা ঠিক করা অনেক খরচের, কারণ ততদিনে এই ভুলের উপর আরও অনেক কাজ দাঁড়িয়ে গেছে।",
  },
  {
    title: "The Agile way",
    text: "এবার একই গল্পটা **Agile** way-তে দেখি। এখানে Sprint 1 মাত্র ২ সপ্তাহের। এই sprint-এ একটা basic Login তৈরি হয়। Mim Week 1-এই সেটা test করে, আর একই lockout সমস্যাটা ধরে ফেলে। {click} Product Owner বলল, \"ঠিক আছে, একটা unlock email যোগ করো।\" কাজটা চলে গেল Sprint 2-তে। খেয়াল করবেন, সমস্যা কিন্তু একই। পার্থক্য শুধু একটাই—feedback আগে এসেছে, তাই ঠিক করার খরচ অনেক কম, কারণ তখনো এই Login-এর উপর বেশি কিছু বানানো হয়নি। Agile-এর পুরো idea-টাই এটা: **ছোট ছোট টুকরায় বানানো, তাড়াতাড়ি feedback নেওয়া।**",
  },
  {
    title: "The Manifesto, simply",
    text: "এই idea থেকেই ২০০১ সালে Utah-র Snowbird-এ সতেরো জন মানুষ মিলে **Agile Manifesto** লেখেন। এখানে চারটা জোড়া value আছে—বাম পাশ বেশি important, তবে ডান পাশও দরকার। {click} এক নম্বর, **Individuals and interactions** over processes and tools। মানে শুধু tool বা rule-এর অপেক্ষায় না থেকে সরাসরি কথা বলা আগে। যেমন Mim Login-এ bug পেলে developer-এর সাথে কথা বলে দ্রুত clear করে। {click} দুই নম্বর, **Working software** over comprehensive documentation। মানে ১০০ পাতার বড় file লেখার চেয়ে, আসলেই কাজ করে এমন একটা Login page দেওয়া বেশি important। {click} তিন নম্বর, **Customer collaboration** over contract negotiation। মানে শুধু contract-এর শর্ত নিয়ে আটকে না থেকে, customer-এর সাথে মিলেমিশে feedback নেওয়া ভালো। {click} চার নম্বর, **Responding to change** over following a plan। যেমন Sprint 1-এ unlock email লাগল—পুরোনো plan ধরে না থেকে নতুন change মেনে নিতে হবে। {click} মনে রাখবেন, Agile মানে documentation নেই, তা না—Mim এখনো test case আর bug report লেখে, যাতে সবাই জানে কী test হলো। আর planning নেই, তাও না—plan হয় ছোট cycle-এ, বারবার।",
  },
  {
    title: "Agile = idea, Scrum = road",
    text: "এবার একটা খুব common ভুলের কথা বলি। অনেকে ভাবে Agile আর Scrum একই জিনিস। না, একই না। মনে রাখবেন, **Agile হলো mindset, Scrum হলো তার একটা রাস্তা।** Agile বলে, ছোট ছোট step নিতে হবে, তাড়াতাড়ি feedback নিতে হবে, আর change এলে মানিয়ে নিতে হবে। কিন্তু শুধু mindset দিয়ে তো কাজ চলে না। Team-কে জানতে হবে কে কী ঠিক করবে, কখন meeting হবে, আর কী তৈরি হবে। নাহলে সবাই নিজের মতো চলবে। {click} এই structure-টাই দেয় Scrum। Kanban আর XP-ও এরকম framework, কিন্তু আজ আমরা শুধু Scrum দেখব।",
  },
  {
    title: "Meet the team",
    text: "Scrum team-এ তিনটা accountability আছে, মানে তিন ধরনের দায়িত্ব। এক নম্বর, **Product Owner**, short-এ PO। সে ঠিক করে কী বানানো হবে আর কোনটা আগে হবে। আমাদের গল্পে PO হলো Nadia। {click} দুই নম্বর, **Scrum Master**, short-এ SM। সে team-কে coach করে, আর কাজের পথে কোনো blocker থাকলে সেটা সরায়। তবে খেয়াল করবেন, সে team-এর boss না। আমাদের SM হলো Karim। {click} তিন নম্বর, **Developers**, মানে যারা Increment বানায়। Sabbir, Tania, আর আমাদের Mim, সবাই Developers। {click} এবার একটা important কথা মনে রাখবেন: Scrum-এ আলাদা কোনো \"QA role\" নেই। **QA হলো job title, আর Scrum accountability হলো Developers।** তাই Mim team-এর পুরো member, বাইরের কেউ না। পুরো team usually দশজন বা তার কম।",
  },
  {
    title: "Three artifacts",
    text: "এবার দেখি team কী নিয়ে কাজ করে। Scrum-এ তিনটা artifact আছে। এক নম্বর, **Product Backlog**: সব কাজের একটা সাজানো list। আমাদের list-এ আছে Login, Registration, Profile আর Checkout। PO দেখে কোন কাজের value বেশি, আর সেই হিসেবে list-টা সাজায়, যাতে সবচেয়ে দরকারি কাজটা আগে হয়। {click} দুই নম্বর, **Sprint Backlog**: এই sprint-এর জন্য যে কাজগুলো বেছে নেওয়া হলো। আমাদের ক্ষেত্রে সেটা Login। {click} তিন নম্বর, **Increment**: sprint শেষে যা সত্যিই তৈরি হলো। খেয়াল করবেন, Registration তখনো backlog-এই থাকে, কারণ এই sprint-এ সেটা নেওয়াই হয়নি।",
  },
  {
    title: "Mim's story card: LGN-12",
    text: "Sprint Planning-এ team Login-টা নেয়। তখন এর একটা **Sprint Goal** ঠিক হয়: Secure login with 5-attempt lockout। মানে, এই sprint কেন important, সেটা এক লাইনে বলে দেওয়া, যাতে পুরো team জানে তারা কোন দিকে যাচ্ছে। {click} Story-টার নাম LGN-12। এর নিচে চারটা **Acceptance Criteria**, short-এ AC। AC1, valid login। AC2, ভুল password দিলে error। AC3, 5th ভুল চেষ্টায় account lock। AC4, lock message দেখানো। Test-এর জন্য user হলো rahim@test.com, password Pass@123। মনে রাখবেন, AC হলো একটা story-র নিজের condition। এই condition-গুলো মিললে তবেই বলা যাবে story-টা ঠিকমতো কাজ করছে।",
  },
  {
    title: "What does \"done\" mean?",
    text: "এবার Mim-এর team-এ একটা ঝামেলা হলো। Developer Sabbir বলল, \"আমার code লেখা শেষ, তাই done।\" {click} PO Nadia বলল, \"আমি তো এখনো দেখিনি, তাই done না।\" {click} আর Mim বলল, \"আমি তো test-ই করিনি।\" খেয়াল করবেন—তিনজন মানুষ, \"done\" কথাটার তিনটা আলাদা মানে। এভাবে চললে কেউ একটা অর্ধেক কাজকে শেষ বলে ধরে নেবে, আর bug চলে যাবে user-এর কাছে। এই ঝগড়া থামানোর জন্য Scrum-এ আছে **Definition of Done**, short-এ DoD। এটা team-এর সবাই মিলে মেনে নেওয়া একটা checklist: কখন একটা story সত্যিই শেষ বলা যাবে।",
  },
  {
    title: "Definition of Done",
    text: "এবার একটা team-এর DoD-এর example দেখুন। মনে রাখবেন, প্রতিটা team নিজের DoD নিজের মতো লেখে, সবার একই হয় না। Code reviewed। Unit tests pass। সব AC QA দিয়ে tested। কোনো open Critical বা High bug নেই। Login regression passed। Staging-এ deployed। {click} এখন LGN-12-এর কথা ভাবুন। সেদিন lockout ঠিকঠাক কাজ করল, কিন্তু একটা High bug খোলা ছিল: lock message-এ ভুল text। তাহলে story DoD পাস করল না। তাই এটা Increment-এ ঢুকবে না, Product Backlog-এ ফিরে যাবে। কেন এত কড়া? কারণ একটা item বাদ দিলেই checklist-এর আর কোনো মানে থাকে না। {click} আর একটা কথা খেয়াল করবেন, **AC প্রতিটা story-র নিজের, DoD সব story-র জন্য এক।**",
  },
  {
    title: "Door in, door out",
    text: "আরও একটা শব্দ আছে, এটাকে একটা দরজার মতো ভাবতে পারেন। **Definition of Ready**, short-এ DoR, হলো ঢোকার দরজা। মানে, একটা story sprint-এ ঢোকার আগে ready কিনা। যেমন LGN-12-এ AC লেখা আছে, test data আছে, estimate আছে। এগুলো না থাকলে sprint শুরু হওয়ার পরে সবাই প্রশ্ন নিয়ে আটকে থাকবে। {click} আর DoD হলো বেরোনোর দরজা: কাজ সত্যিই শেষ কিনা। এখানে একটা বিষয় খেয়াল করবেন, **DoD হলো Scrum-এর official commitment। DoR অনেক team নিজেদের সুবিধার জন্য use করে, কিন্তু এটা Scrum Guide-এ নেই।** মনে রাখার সহজ way: DoR মানে ঢোকার আগে ready? DoD মানে বেরোনোর আগে done?",
  },
  {
    title: "DoD vs Beta",
    text: "এবার একটা game-এর example দেখি। Story হলো **Daily login reward**। প্রতি sprint-এ team এই কাজটা DoD-র সাথে মিলিয়ে দেখে। {click} এরপর অনেক মাস পরে, অনেক game team closed alpha বা beta-তে real player আর streamer-দের দিয়ে build-টা চালায়। তারা যে bug পায় আর যে idea দেয়, সেগুলো যায় Product Backlog-এ। Refinement-এর পর যখন ready হয়, তখন আবার পরের কোনো sprint-এ ঢুকে DoD পার হয়। {click} তাহলে পার্থক্যটা কোথায়? **DoD বলে এই sprint-এর কাজ শেষ। Beta বলে সেই কাজ user-এর কাছে কেমন লাগছে।** খেয়াল করবেন, দুটো একদম আলাদা প্রশ্ন, তাই একটা দিয়ে আরেকটার কাজ হয় না।",
  },
  {
    title: "The Sprint is a time box",
    text: "এবার সময়ের কথায় আসি। **Sprint** হলো একটা fixed সময়ের box, এক মাস বা তার কম। Sprint কতদিনের হবে, সেটা team নিজে ঠিক করে। Mim-এর sprint ২ সপ্তাহের, মানে ১০ দিন। {click} মনে রাখবেন, একবার ঠিক হয়ে গেলে sprint-এর সময় আর বাড়ানো হয় না, কাজ বাকি থাকলেও না। কেন? কারণ বারবার সময় বাড়ালে team কখনো ঠিকমতো plan করতে শিখবে না। {click} তাহলে বাকি কাজের কী হয়? বাকি story Product Backlog-এ ফিরে যায়, আর usually পরে নতুন করে plan হয়।",
  },
  {
    title: "The Scrum events",
    text: "Sprint-এর ভেতরে চারটা event আছে, আর সাথে আরেকটা কাজ যেটা সারাক্ষণ চলতে থাকে। {click} এক নম্বর, **Sprint Planning**: এখানে কেন, কী, আর কীভাবে, এই তিনটা ঠিক হয়, আর Sprint Goal ঠিক হয়। {click} দুই নম্বর, **Daily Scrum**: Developers-দের ১৫ মিনিটের meeting, Sprint Goal-এর দিকে কতটা এগোলাম আর পরের ২৪ ঘণ্টায় কী করব। {click} তিন নম্বর, **Sprint Review**: stakeholder-দের সাথে বসে product দেখা। {click} চার নম্বর, **Retrospective**: নিজেদের কাজের ধরন ফিরে দেখা, কী ভালো হলো আর কী ঠিক করতে হবে। খেয়াল করবেন, এক মাসের sprint-এ Planning বড়জোর ৮ ঘণ্টা, Review ৪ ঘণ্টা, Retro ৩ ঘণ্টা। ছোট sprint-এ আরও কম। {click} আর **Refinement** হলো backlog-এর কাজগুলো পরিষ্কার করা, এটা একটা ongoing activity।",
  },
  {
    title: "Shift-left",
    text: "এবার Mim-এর আসল কাজে আসি। একটা বাড়ি বানানোর কথা ভাবুন। পুরো বাড়ি শেষ করে শেষ দিনে inspector ডাকলে সব ভুল একসাথে ধরা পড়ে, আর তখন ঠিক করাও কঠিন। কিন্তু একটা ঘর শেষ হলেই wiring আর plumbing দেখিয়ে নিলে সমস্যা ছোট থাকে, ঠিক করাও সহজ। {click} এটাই **shift-left**: testing-এর কাজ যত আগে পারা যায় শুরু করা। তবে মনে রাখবেন, এই example-এর একটা limit আছে। Software-এ design বদলানো বাড়ির চেয়ে সহজ, তাই Agile মানে \"কোনো plan নেই\" না।",
  },
  {
    title: "Three Amigos",
    text: "Shift-left করার সবচেয়ে সহজ way হলো **Three Amigos**। Story বানানোর আগে তিনজন একসাথে বসে কথা বলে: PO বা BA, একজন Developer, আর QA। খেয়াল করবেন, এটা একটা team practice, official Scrum event না। {click} LGN-12-এ Mim তিনটা প্রশ্ন করে। এক, 5th ভুল password-এ lock হবে, নাকি 6th-এ? দুই, lock কি কিছুক্ষণ পর খুলবে, নাকি admin বা email লাগবে? তিন, lock থাকা অবস্থায় সঠিক Pass@123 দিলে কি কাজ করবে? {click} PO এগুলোর উত্তর দেয়, আর সেগুলো AC-তে লেখা হয়ে যায়। ভেবে দেখুন, এখনো একটা লাইন code-ও লেখা হয়নি, কিন্তু তিনটা possible bug আগেই শেষ। এই প্রশ্নগুলো না করলে developer নিজের মতো ধরে নিত, আর পরে সেটা bug হয়ে ফিরে আসত।",
  },
  {
    title: "Mim in every event",
    text: "তাহলে Mim প্রতিটা event-এ কী করে, চলুন দেখি। {click} **Refinement**-এ সে testability-র প্রশ্ন করে, মানে এটা test করা যাবে কিনা, আর AC লিখতে সাহায্য করে। {click} **Planning**-এ testing-এর effort ঠিক করে, আর নিজের task যোগ করে, যেমন Design test cases আর Prepare test data: rahim@test.com এবং একটা locked user। এগুলো plan-এ না থাকলে testing-এর সময়টা কেউ হিসাবেই ধরবে না। {click} **Daily Scrum**-এ সে একটা simple update দেয়: \"গতকাল AC1 থেকে AC3 test করেছি। BUG-45 পেয়েছি, 5th ভুল চেষ্টায় lock হচ্ছে না। আজ retest করব। Blocker: staging-এর email service বন্ধ।\" {click} **Review**-তে কী verify হয়েছে সেটা বলে। {click} আর **Retrospective**-এ quality-র তথ্য আনে, যেমন কোন story দেরিতে এল।",
  },
  {
    title: "The mini-waterfall trap",
    text: "এবার সবচেয়ে বড় ফাঁদের কথা। ধরুন, Developers সব story শেষ করে দিল sprint-এর 9th দিনে। তখন Mim-এর হাতে থাকে মাত্র একদিন। Bug পেলে fix আর retest করার সময় নেই, ফলে story DoD পাস করতে পারে না। {click} এর নাম **mini-waterfall trap**: দুই সপ্তাহের ভেতরে ছোট একটা Waterfall। তাহলে এটা এড়াবেন কীভাবে? Developers কাজ ছোট ছোট টুকরায় দেবে, যাতে testing শুরু থেকেই চলতে পারে। আর Mim Day 3 বা 4-এ Daily Scrum-এ বলবে, \"এখনো test করার মতো কিছু নেই, sprint-এ risk আছে।\" মনে রাখবেন, চুপ করে বসে থাকলে চলবে না। Risk আগে বললে team সময় থাকতেই কিছু করতে পারে।",
  },
  {
    title: "Mim's 10 days",
    text: "এবার দেখি Mim-এর ১০ দিন কীভাবে কাটল। {click} Day 1: Planning, আর test task যোগ করা। {click} Day 1 থেকে 2: test case লেখা, valid login, wrong password, আর lockout। {click} Day 3: প্রথম build এল। rahim@test.com আর Pass@123 দিয়ে login হলো। {click} Day 4: lockout test করে BUG-45 পেল। {click} Day 5: fix এল, retest পাস। {click} Day 6 আর 7: বাকি AC। Day 8: regression, মানে Login আর Registration আগের মতো ঠিক আছে কিনা। Day 9: DoD check। Day 10: Review আর Retrospective। খেয়াল করবেন, **Bug ধরা পড়েছে তাড়াতাড়ি, তাই ঠিক করার সময় ছিল।**",
  },
  {
    title: "If BUG-45 appears on Day 9",
    text: "এবার উল্টোটা ভাবুন। BUG-45 যদি Day 9-এ ধরা পড়ত? তখন fix আর retest-এর সময় হয়তো থাকত না, আর story DoD পাস করত না। {click} তখন team আর PO খোলাখুলি বসে ঠিক করে: এখনই fix করব, নাকি bug log করে পরের sprint-এ plan করব। মনে রাখবেন, এটা হতে হবে একটা **ভেবে-চিন্তে নেওয়া decision**, চুপচাপ skip করা না। কারণ চুপচাপ skip করলে bug-টার কথা কেউ জানবেই না, সোজা user-এর কাছে চলে যাবে। Mim-এর কাজ হলো steps to reproduce, impact, আর DoD-র কথা পরিষ্কার করে বলা। Decision team-এর, কিন্তু risk-টা সবার সামনে থাকবে।",
  },
  {
    title: "The sprint board",
    text: "এবার আমাদের sprint board-টা দেখুন। অনেক team-এ columns থাকে To Do, In Progress, In Testing, Done। শুরুতে Story LGN-12 আছে To Do-তে। {click} Day 3-এ সেটা In Testing-এ গেল, AC1 পাস। {click} Day 4-এ BUG-45 তৈরি হলো। খেয়াল করবেন bug-টা কীভাবে লেখা: Steps লেখা আছে, expected result \"5th চেষ্টায় lock\", actual result \"6th চেষ্টাও চলছে\", আর story-র সাথে link করা। Link না থাকলে কোন story-র জন্য bug, সেটা খুঁজে পাওয়া কঠিন হতো। Day 5-এ fix, retest, BUG-45 close। {click} Day 9-এ DoD checklist-এর প্রতিটা item মিলিয়ে story গেল Done-এ। Day 10-এ Review-তে working Login দেখানো হলো।",
  },
  {
    title: "The whole picture",
    text: "তাহলে সব মিলিয়ে ছবিটা দাঁড়াল এরকম। উপরে **Agile**, মানে mindset। তার নিচে **Scrum**, একটা framework। {click} তিনটা accountability: PO, SM, Developers, আর Developers-এর মধ্যেই QA আছে। {click} তিনটা artifact: Product Backlog, Sprint Backlog, Increment। {click} এদের মধ্যে নিয়ম হলো Definition of Done। {click} চারটা event: Planning, Daily Scrum, Review, Retrospective, সাথে Refinement। {click} আর Mim প্রতিটায় আছে: task আর AC, blocker আর bug, verified তথ্য, আর quality-র data। তাই আজকের main কথাটা মনে রাখবেন, **QA শেষে একা না, পুরো sprint জুড়ে team-এর সাথে।**",
  },
];
