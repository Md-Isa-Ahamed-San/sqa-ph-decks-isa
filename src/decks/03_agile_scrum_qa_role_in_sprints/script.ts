import type { ScriptSlide } from "~/lib/script";

// Locked script — source: briefs/03_agile_scrum_qa_role_in_sprints/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Mim's First Sprint",
    text: "আজ আমরা একটা গল্প দিয়ে শুরু করব। গল্পটার নাম **Mim's First Sprint**। Mim একজন Junior QA। আজ তার প্রথম দিন, আর তার team বানাচ্ছে একটা Login page। এখন প্রশ্ন হলো, Mim কখন test করবে? Development শেষ হলে? নাকি তার আগে থেকেই? একজন QA যদি ভাবে, \"আমি শুধু শেষে test করব\", তাহলে sprint-এর প্রথম সপ্তাহে সে বসে থাকবে, আর শেষ দিনে কাজের চাপে ডুবে যাবে। চলো দেখি, Agile আর Scrum-এ এটা কীভাবে অন্যরকম হয়।",
  },
  {
    title: "The old way: Waterfall",
    text: "আগে পুরোনো পদ্ধতিটা দেখি, যার নাম **Waterfall**। এখানে Month 1-এ requirement লেখা হয়। Month 2 থেকে Month 4 পর্যন্ত developer-রা বানায়। {click} QA প্রথমবার Login দেখে Month 5-এ। আর তখন Mim দেখল, ৫ বার ভুল password দিলে account lock হয়ে যায়। এমনকি সঠিক user rahim@test.com-ও আর কখনো ঢুকতে পারে না, কারণ unlock করার কোনো উপায়ই নেই। এখন পুরো flow নতুন করে design করতে হবে। পাঁচ মাস পরে ভুল ধরা পড়লে ঠিক করা অনেক খরচের।",
  },
  {
    title: "The Agile way",
    text: "এবার একই গল্প **Agile** পদ্ধতিতে। Sprint 1 মাত্র ২ সপ্তাহের। এই sprint-এ একটা basic Login তৈরি হয়। Mim Week 1-এই সেটা test করে, আর একই lockout সমস্যাটা ধরে ফেলে। {click} Product Owner বলল, \"ঠিক আছে, একটা unlock email যোগ করো।\" কাজটা চলে গেল Sprint 2-তে। দেখো, সমস্যা একই, কিন্তু feedback আগে এসেছে বলে ঠিক করার খরচ অনেক কম। Agile-এর পুরো ধারণাটাই এটা: **ছোট ছোট টুকরায় বানাও, তাড়াতাড়ি feedback নাও।**",
  },
  {
    title: "The Manifesto, simply",
    text: "এই ধারণা থেকেই ২০০১ সালে Utah-র Snowbird-এ সতেরো জন মানুষ বসে Agile Manifesto লেখেন। এতে চারটা জোড়া value আছে। {click each} Individuals and interactions over processes and tools। Working software over comprehensive documentation। Customer collaboration over contract negotiation। Responding to change over following a plan। বাম পাশেরগুলো বেশি গুরুত্বপূর্ণ, কিন্তু ডান পাশেরগুলোও দরকার। তাই Agile মানে documentation নেই, তা না। Mim এখনো test case আর bug report লেখে। আর Agile মানে planning নেই, তাও না। Plan হয় ছোট cycle-এ, আর বারবার নতুন করে হয়।",
  },
  {
    title: "Agile = idea, Scrum = road",
    text: "এখন একটা খুব common ভুল। অনেকে ভাবে Agile আর Scrum একই জিনিস। না। **Agile হলো চিন্তা, Scrum হলো তার একটা রাস্তা।** Agile বলে, ছোট ছোট step নাও, তাড়াতাড়ি feedback নাও, আর পরিবর্তন আসলে মানিয়ে নাও। কিন্তু team-কে তো জানতে হবে কে কী ঠিক করবে, কখন meeting হবে, আর কী তৈরি হবে। {click} এই structure-টা দেয় Scrum। Kanban আর XP-ও এরকম framework, কিন্তু আজ আমরা শুধু Scrum দেখব।",
  },
  {
    title: "Meet the team",
    text: "Scrum team-এ তিনটা accountability আছে। প্রথম, **Product Owner**, সংক্ষেপে PO। সে ঠিক করে কী বানানো হবে আর কোনটা আগে। আমাদের গল্পে PO হলো Nadia। {click} দ্বিতীয়, **Scrum Master**, সংক্ষেপে SM। সে team-কে coach করে আর blocker সরায়। সে boss না। আমাদের SM হলো Karim। {click} তৃতীয়, **Developers**, মানে যারা Increment বানায়। Sabbir, Tania, আর আমাদের Mim, সবাই Developers। {click} একটা জরুরি কথা: Scrum-এ আলাদা \"QA role\" নেই। **QA হলো job title, আর Scrum accountability হলো Developers।** পুরো team সাধারণত দশজন বা তার কম।",
  },
  {
    title: "Three artifacts",
    text: "এবার দেখি team কী নিয়ে কাজ করে। Scrum-এ তিনটা artifact। প্রথম, **Product Backlog**: সব কাজের একটা সাজানো list। আমাদেরটায় আছে Login, Registration, Profile আর Checkout। PO value অনুযায়ী এটা সাজায়। {click} দ্বিতীয়, **Sprint Backlog**: এই sprint-এর জন্য বেছে নেওয়া কাজ। আমাদের ক্ষেত্রে Login। {click} তৃতীয়, **Increment**: sprint শেষে যা সত্যিই তৈরি হলো। Registration তখনো backlog-এই থাকে।",
  },
  {
    title: "Mim's story card: LGN-12",
    text: "Sprint Planning-এ team Login-টা নেয়। এর একটা **Sprint Goal** ঠিক হয়: Secure login with 5-attempt lockout। মানে, এই sprint কেন গুরুত্বপূর্ণ, সেটা এক লাইনে। {click} Story-টার নাম LGN-12। এর নিচে চারটা **Acceptance Criteria**, সংক্ষেপে AC। AC1, সঠিক login। AC2, ভুল password দিলে error। AC3, পঞ্চম ভুল চেষ্টায় account lock। AC4, lock message দেখানো। Test-এর জন্য user হলো rahim@test.com, password Pass@123। AC হলো একটা story-র নিজের শর্ত।",
  },
  {
    title: "What does \"done\" mean?",
    text: "Mim-এর team-এ একটা সমস্যা। Developer Sabbir বলল, \"আমার code লেখা শেষ, তাই done।\" {click} PO Nadia বলল, \"আমি তো এখনো দেখিনি, তাই done না।\" {click} আর Mim বলল, \"আমি তো test-ই করিনি।\" তিনজন, তিনটা মানে। এই ঝগড়া থামানোর জন্য Scrum-এ আছে **Definition of Done**, সংক্ষেপে DoD। এটা team-এর একটা agreed checklist: কখন একটা story সত্যিই শেষ বলা যাবে।",
  },
  {
    title: "Definition of Done",
    text: "একটা team-এর DoD-এর উদাহরণ দেখো। প্রতিটা team নিজের মতো লেখে। {click each} Code reviewed। Unit tests pass। সব AC QA দিয়ে tested। কোনো open Critical বা High bug নেই। Login regression passed। Staging-এ deployed। {click} সেদিন LGN-12-এ lockout কাজ করল, কিন্তু একটা High bug খোলা ছিল: lock message-এ ভুল text। তাহলে story DoD পাস করল না, তাই Increment-এ ঢুকবে না, Product Backlog-এ ফিরে যাবে। আর মনে রাখো, **AC প্রতিটা story-র নিজের, DoD সব story-র জন্য এক।**",
  },
  {
    title: "Door in, door out",
    text: "আরও একটা শব্দ আছে, দরজার মতো। **Definition of Ready**, সংক্ষেপে DoR, হলো ঢোকার দরজা। একটা story sprint-এ ঢোকার আগে ready কিনা। যেমন LGN-12-এ AC লেখা আছে, test data আছে, estimate আছে। {click} আর DoD হলো বেরোনোর দরজা: কাজ সত্যিই শেষ কিনা। **DoD হলো Scrum-এর official commitment। DoR অনেক team নিজেদের সুবিধার জন্য ব্যবহার করে, কিন্তু এটা Scrum Guide-এ নেই।** মনে রাখার সহজ উপায়: DoR মানে ঢোকার আগে ready? DoD মানে বেরোনোর আগে done?",
  },
  {
    title: "DoD vs Beta",
    text: "এবার একটা game-এর উদাহরণ। Story হলো **Daily login reward**। প্রতি sprint-এ team এটা DoD-র সাথে মিলিয়ে দেখে। {click} অনেক মাস পরে, অনেক game team closed alpha বা beta-তে real player আর streamer-দের দিয়ে build-টা চালায়। তাদের bug আর idea যায় Product Backlog-এ। Refinement-এর পর যখন ready হয়, তখন আবার একটা পরের sprint-এ ঢুকে DoD পার হয়। {click} **DoD বলে এই sprint-এর কাজ শেষ। Beta বলে সেই কাজ user-এর কাছে কেমন লাগছে।** দুটো আলাদা প্রশ্ন।",
  },
  {
    title: "The Sprint is a time box",
    text: "এবার সময়ের কথা। **Sprint** হলো একটা fixed সময়ের box, এক মাস বা তার কম। Sprint-এর দৈর্ঘ্য team নিজে ঠিক করে। Mim-এর sprint ২ সপ্তাহের, মানে ১০ দিন। {click} একবার ঠিক হয়ে গেলে sprint-এর দৈর্ঘ্য বাড়ানো হয় না। কাজ বাকি থাকলেও না। {click} বাকি story Product Backlog-এ ফিরে যায়, আর সাধারণত পরে নতুন করে plan হয়।",
  },
  {
    title: "The Scrum events",
    text: "Sprint-এর ভেতরে চারটা event, আর সাথে একটা চলমান কাজ। {click each} **Sprint Planning**: কেন, কী, কীভাবে, এই তিনটা ঠিক হয়, আর Sprint Goal ঠিক হয়। **Daily Scrum**: Developers-দের ১৫ মিনিটের meeting, Sprint Goal-এর দিকে কতটা এগোলাম আর পরের ২৪ ঘণ্টায় কী করব। **Sprint Review**: stakeholder-দের সাথে product দেখা। **Retrospective**: নিজেদের কাজের ধরন দেখা। এক মাসের sprint-এ Planning সর্বোচ্চ ৮ ঘণ্টা, Review ৪ ঘণ্টা, Retro ৩ ঘণ্টা। ছোট sprint-এ আরও কম। {click} আর **Refinement** হলো backlog-এর কাজ পরিষ্কার করা, এটা একটা চলমান activity।",
  },
  {
    title: "Shift-left",
    text: "এবার Mim-এর আসল কাজ। একটা বাড়ি বানানোর কথা ভাবো। পুরো বাড়ি শেষ করে শেষ দিনে inspector ডাকলে সব ভুল একসাথে ধরা পড়ে। কিন্তু একটা ঘর শেষ হলেই wiring আর plumbing দেখিয়ে নিলে সমস্যা ছোট থাকে। {click} এটাই **shift-left**: testing-এর কাজ যত আগে সম্ভব শুরু করা। তবে একটা সীমা আছে। Software-এ design বদলানো বাড়ির চেয়ে সহজ, তাই Agile মানে \"কোনো plan নেই\" না।",
  },
  {
    title: "Three Amigos",
    text: "Shift-left-এর সবচেয়ে সহজ উপায় হলো **Three Amigos**। Story বানানোর আগে তিনজন বসে কথা বলে: PO বা BA, একজন Developer, আর QA। এটা একটা team practice, official Scrum event না। {click} LGN-12-এ Mim তিনটা প্রশ্ন করে। এক, পঞ্চম ভুল password-এ lock হবে, নাকি ষষ্ঠে? দুই, lock কি কিছুক্ষণ পর খুলবে, নাকি admin বা email লাগবে? তিন, lock থাকা অবস্থায় সঠিক Pass@123 কাজ করবে কি? {click} PO উত্তর দেয়, আর সেগুলো AC-তে যায়। এখনো code নেই, কিন্তু তিনটা সম্ভাব্য bug আগেই শেষ।",
  },
  {
    title: "Mim in every event",
    text: "তাহলে Mim প্রতিটা event-এ কী করে? {click each} **Refinement**: testability-র প্রশ্ন করে আর AC লিখতে সাহায্য করে। **Planning**: testing-এর effort ঠিক করে, আর task যোগ করে, যেমন Design test cases আর Prepare test data: rahim@test.com এবং একটা locked user। **Daily Scrum**: একটা সাধারণ update, \"গতকাল AC1 থেকে AC3 test করেছি। BUG-45 পেয়েছি, পঞ্চম ভুল চেষ্টায় lock হচ্ছে না। আজ retest করব। Blocker: staging-এর email service বন্ধ।\" **Review**: কী verify হয়েছে সেটা বলে। **Retrospective**: quality-র তথ্য আনে, যেমন কোন story দেরিতে এল।",
  },
  {
    title: "The mini-waterfall trap",
    text: "এবার সবচেয়ে বড় ফাঁদ। ধরো Developers সব story শেষ করে দিল sprint-এর ৯ম দিনে। তখন Mim-এর হাতে মাত্র একদিন। Bug পেলে fix আর retest করার সময় নেই, আর story DoD পাস করতে পারে না। {click} এর নাম **mini-waterfall trap**: দুই সপ্তাহের ভেতরে ছোট একটা Waterfall। এড়ানোর উপায়: Developers ছোট ছোট টুকরায় দেবে, আর Mim Day 3 বা 4-এ Daily Scrum-এ বলবে, \"এখনো test করার মতো কিছু নেই, sprint-এ risk আছে।\" চুপ করে বসে থাকবে না।",
  },
  {
    title: "Mim's 10 days",
    text: "এবার Mim-এর ১০ দিন। {click each} Day 1: Planning, আর test task যোগ করা। Day 1 থেকে 2: test case লেখা, valid login, wrong password, আর lockout। Day 3: প্রথম build। rahim@test.com আর Pass@123 দিয়ে login হলো। Day 4: lockout test করে BUG-45 পেল। Day 5: fix এল, retest পাস। Day 6 আর 7: বাকি AC। Day 8: regression, Login আর Registration ঠিক আছে কিনা। Day 9: DoD check। Day 10: Review আর Retrospective। **Bug ধরা পড়েছে তাড়াতাড়ি, তাই ঠিক করার সময় ছিল।**",
  },
  {
    title: "If BUG-45 appears on Day 9",
    text: "এবার উল্টোটা ভাবো। BUG-45 যদি Day 9-এ ধরা পড়ত? তখন fix আর retest-এর সময় হয়তো থাকত না, আর story DoD পাস করত না। {click} তখন team আর PO খোলাখুলি ঠিক করে: এখনই fix করব, নাকি bug log করে পরের sprint-এ plan করব। এটা হতে হবে একটা **সচেতন সিদ্ধান্ত**, চুপচাপ skip করা না। Mim-এর কাজ হলো steps to reproduce, impact, আর DoD-র কথা পরিষ্কার বলা। সিদ্ধান্ত team-এর, কিন্তু ঝুঁকিটা সবার সামনে থাকবে।",
  },
  {
    title: "The sprint board",
    text: "এবার আমাদের sprint board। অনেক team-এ columns থাকে To Do, In Progress, In Testing, Done। Story LGN-12 শুরুতে To Do-তে। {click} Day 3, সেটা In Testing-এ গেল, AC1 পাস। {click} Day 4, BUG-45 তৈরি হলো। Steps লেখা, expected result \"পঞ্চম চেষ্টায় lock\", actual result \"ষষ্ঠ চেষ্টাও চলছে\", আর story-র সাথে link করা। Day 5, fix, retest, BUG-45 close। {click} Day 9, DoD checklist-এর প্রতিটা item মিলিয়ে story গেল Done-এ। Day 10, Review-তে working Login দেখানো হলো।",
  },
  {
    title: "The whole picture",
    text: "সব মিলিয়ে ছবিটা এরকম। উপরে **Agile**, মানে চিন্তা। তার নিচে **Scrum**, একটা framework। {click each} তিনটা accountability: PO, SM, Developers, যেখানে QA আছে। তিনটা artifact: Product Backlog, Sprint Backlog, Increment। এদের মধ্যে নিয়ম হলো Definition of Done। চারটা event: Planning, Daily Scrum, Review, Retrospective, সাথে Refinement। আর Mim প্রতিটায় আছে: task আর AC, blocker আর bug, verified তথ্য, আর quality-র data। **QA শেষে একা না, পুরো sprint জুড়ে team-এর সাথে।**",
  },
];
