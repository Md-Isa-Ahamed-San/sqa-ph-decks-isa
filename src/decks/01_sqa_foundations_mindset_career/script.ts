import type { ScriptSlide } from "~/lib/script";

export const script: ScriptSlide[] = [
  {
    title: "Start Your QA Career",
    text: `আচ্ছা ধরুন, আপনারা প্রতিদিন নানা Software use করছেন। কখনো কি ভেবেছেন, সেই Software ঠিকঠাক কাজ করছে কি না, সেটা কে double-check করে? সেই মানুষটাই হলো **QA Engineer**। আজকের video-তে আমরা চারটা জিনিস দেখব: QA vs QC vs Testing, QA Mindset, Career Path, আর একজন Junior QA-র পুরো দিনটা কেমন যায়। {চারটা chip এক এক করে পড়ো} চলুন, শুরু করা যাক।`,
  },
  {
    title: "One unit mix-up destroyed a Mars mission",
    text: `একটা true story দিয়ে শুরু করি। **১৯৯৯** সালে NASA-র একটা spacecraft, নাম Mars Climate Orbiter। এই project-এ এক team হিসেব করেছিল Pound-force seconds-এ, আরেক team করেছিল Newton-seconds-এ। খেয়াল করবেন, শুধু unit আলাদা ছিল, কিন্তু দুটোর মধ্যে gap প্রায় **৪.৪৫ গুণ**। {একটু থামো} Result কী হলো? Spacecraft ভুল path-এ চলে গেল, পুরো mission শেষ, **৩২৭ মিলিয়ন ডলার** নষ্ট। কেউ যদি শুরুতেই দুই team-এর unit মিলিয়ে দেখত, এত বড় loss হতো না। মানে **ছোট ভুল, অনেক বড় loss**, আর ঠিক এখানেই QA দরকার।`,
  },
  {
    title: "SQA prevents bugs, not only finds them",
    text: `অনেকে ভাবেন, QA মানে শুধু bug খোঁজা। আসলে QA-র কাজ এর চেয়ে বেশি, QA **bug আটকায়**। তিনটা idea মাথায় রাখবেন। এক, **Prevent defects**: ভুলটা user-এর কাছে পৌঁছানোর আগেই ধরে ফেলা। কারণ user-এর হাতে গিয়ে bug ধরা পড়লে product-এর নাম খারাপ হয়, আর তখন fix করাও ঝামেলার। দুই, **Follow quality standards**: প্রতিটা step-এ rule আর checklist follow করা, যাতে কেউ শুধু মনে রাখার ওপর ভরসা করে কোনো step বাদ না দেয়। তিন, **Deliver reliable software**: এমন Software দেওয়া, যেটা মানুষ ভয় ছাড়া use করতে পারে।`,
  },
  {
    title: "QA vs QC vs Testing",
    text: `এই তিনটা শব্দ মানুষ প্রায়ই গুলিয়ে ফেলে। চলুন, একটা রান্নাঘরের গল্প দিয়ে বুঝি। {image দেখাও} **QA = Prevent**: রান্নার সময়ই নিয়মগুলো ঠিক রাখা, যাতে ভুলটা তৈরিই না হয়। **QC = Inspect**: রান্না শেষে খাবারটা menu-র সাথে মিলিয়ে দেখা। **Testing = Find**: সত্যি সত্যি চেখে দেখা, "লবণ বেশি" নাকি "ঠান্ডা"। মনে রাখবেন, **Testing হলো QC-রই একটা অংশ**। আর একটা জিনিস জেনে রাখুন, অনেক company "QA" বলে, কিন্তু আসলে testing-এর কাজই বোঝায়। তাই শুধু নাম দেখে confuse হবেন না, কাজটা আসলে কী, সেটা দেখবেন।`,
  },
  {
    title: "QA Mindset",
    text: `Developer জিজ্ঞেস করে **"Does it work?"**, আর QA জিজ্ঞেস করে **"How can it break?"**। {click} প্রথমে **Critical Thinking**: যা বলা হয়েছে, চোখ বন্ধ করে মেনে না নিয়ে প্রশ্ন করা। ধরুন, payment feature-টা আপনার হাতে এলো। আপনি জিজ্ঞেস করবেন, "Payment fail হলে কি টাকা কাটবে?" {click} তারপর **Curiosity**: "Email field-এ শুধু space দিলে কী হবে? Pay button দুইবার click করলে কী হবে?" এই প্রশ্নগুলো কেউ আপনাকে বলে দেবে না, নিজে থেকেই মাথায় আসতে হবে। {click} আর **Attention to Detail**: button ২px সরে আছে, price-এ ৳ sign নেই, heading-এ typo। ছোট মনে হলেও user এগুলো ঠিকই খেয়াল করে। এই তিনটাই একজন QA-র সবচেয়ে বড় strength।`,
  },
  {
    title: "Career Paths",
    text: `QA-তে career কেমন হয়? প্রায় সবাই শুরু করে **Manual QA** দিয়ে। এটাই base, এখানে coding লাগে সবচেয়ে কম (**১/৫**)। Base শক্ত থাকলে পরে যেকোনো দিকে যাওয়া সহজ হয়। তারপর আপনি নিজের পথ বেছে নেবেন। **Automation QA**: code লিখে test নিজে নিজে চালানো, coding **৩/৫**। **Performance Tester**: app কত দ্রুত চলে, একসাথে কত user সামলাতে পারে, সেটা দেখা। **Security Tester**: hacker-এর আগেই vulnerability খুঁজে বের করা। আর **SDET** মানে Software Development Engineer in Test, test আর development দুটোই, coding **৫/৫**। খেয়াল করবেন, salary-র কোনো সংখ্যা এখানে নেই। আপনার interest কোথায়, আর coding-এ আপনি কতটা comfortable, সেটা দেখে path বাছবেন। শুধু অন্যরা যাচ্ছে বলে কোনো দিকে গেলে, পরে কাজে মন বসানো কঠিন হয়।`,
  },
  {
    title: "QA Lead = strong base + wide knowledge + leadership",
    text: `আরেকটু উপরে গেলে আসে **QA Lead**। Formula-টা সহজ। এক জায়গায় **ভালো depth** থাকতে হবে, Manual বা Automation। সব জায়গায় **basic idea** থাকতে হবে, যেমন API, Performance, Security, Database। আর সাথে লাগবে **Leadership**: team চালানো, decision নেওয়া, মানুষের সাথে কথা বলা। একে বলে **T-shaped QA**। মনে রাখবেন, Lead হতে হলে সব topic-এ expert হওয়া লাগে না, প্রতিটা script নিজে লিখতেও হয় না। কিন্তু **কখন কোন testing দরকার**, সেটা জানতে হয়। কারণ team কোন দিকে সময় দেবে, সেই decision-টা Lead-কেই নিতে হয়।`,
  },
  {
    title: "A Junior QA's day in 5 steps",
    text: `{ভিডিওর main promise, ধীরে বলো} **Step ১, Understand requirements**: কোনো কিছু বুঝতে না পারলে প্রশ্ন করবেন, যেমন "একই Email দিয়ে Password ও Google Login করলে কী হবে?" না বুঝে test শুরু করলে আপনি ভুল জিনিস check করবেন। {click} **Step ২, Prepare test cases**: valid email + password, wrong password, empty field। {click} **Step ৩, Run test cases**: ধরুন **Expected** ছিল Login success, কিন্তু **Actual** এলো Error 500। {click} **Step ৪, Report bugs**: Steps, Expected, Actual, Severity High, সব পরিষ্কার করে লিখবেন, যাতে Developer বারবার প্রশ্ন না করেই bug-টা নিজে দেখতে পারে। {click} **Step ৫, Verify fixes**: Bug #12 fix হলে retest করবেন, আর **Regression** check করবেন, পুরোনো কিছু ভেঙে গেল কি না। ঠিক না হলে আবার report।`,
  },
  {
    title: "Find 5 things that could go wrong",
    text: `এবার একটা Sign Up page দেখুন, আর QA-র চোখে খুঁজুন কোথায় কোথায় ভুল আছে। {click} **১.** Email খালি রেখেও submit হয়ে যাচ্ছে, মানে Required-field validation নেই। {click} **২.** Password plain text-এ দেখা যাচ্ছে, mask করা হয়নি, পাশের কেউ দেখে ফেলতে পারে। {click} **৩.** "Forgot Password?" click করলে **404** আসছে, link ভাঙা। {click} **৪.** "Error 0x0045" দেখাচ্ছে, এমন message user বুঝবেই না। {click} **৫.** Double-click করলে **২টা account** তৈরি হয়ে যাচ্ছে। খেয়াল করবেন, এর একটাও খুঁজতে code লাগেনি। **এটাই QA mindset**: page দেখলেই মাথায় প্রশ্ন আসবে, কোথায় ভাঙতে পারে?`,
  },
  {
    title: "Build quality. Deliver confidence.",
    text: `তাহলে এক নজরে recap করি। **Quality**: শুধু bug খোঁজা না, আগেই আটকানো। **Career**: Manual দিয়ে শুরু, তারপর Automation, Performance বা Lead, নিজের পথ নিজে বাছবেন। **Mindset**: সবসময় প্রশ্ন করবেন, "How can it break?" **Daily Work**: Test করা, report করা, verify করা। মনে রাখবেন, QA শুধু bug খোঁজে না, QA **confidence** তৈরি করে, যাতে team ভয় ছাড়া release দিতে পারে আর user নিশ্চিন্তে use করতে পারে।`,
  },
];
