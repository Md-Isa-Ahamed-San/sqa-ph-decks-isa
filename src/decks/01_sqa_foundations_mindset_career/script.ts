import type { ScriptSlide } from "~/lib/script";

export const script: ScriptSlide[] = [
  {
    title: "Start Your QA Career",
    text: `আচ্ছা, ধরো তুমি প্রতিদিন নানা software use করছো। কখনো ভেবেছো, সেই software ঠিকঠাক কাজ করছে কিনা, সেটা কে double-check করে? সেই মানুষটাই হলো **QA Engineer**। এই ভিডিওতে আমরা চারটা জিনিস দেখবো: QA vs QC vs Testing, QA Mindset, Career Path, আর একজন Junior QA-র সারাদিন। {চারটা chip এক এক করে পড়ো} চলো, শুরু করি।`,
  },
  {
    title: "One unit mix-up destroyed a Mars mission",
    text: `একটা true story দিয়ে শুরু করি। **১৯৯৯** সালে NASA-র Mars Climate Orbiter। এক team হিসেব করেছিল Pound-force seconds-এ, আরেক team Newton-seconds-এ। শুধু unit আলাদা ছিল, কিন্তু gap প্রায় **৪.৪৫ গুণ**। {একটু থামো} result? spacecraft ভুল path-এ গিয়ে শেষ, **৩২৭ মিলিয়ন ডলার** নষ্ট। **ছোট ভুল, অনেক বড় loss**, আর ঠিক এখানেই QA দরকার।`,
  },
  {
    title: "SQA prevents bugs, not only finds them",
    text: `অনেকে ভাবে QA মানে শুধু bug খোঁজা। আসলে QA bug খোঁজার চেয়ে বেশি, **bug আটকায়**। তিনটা idea মাথায় রাখো। এক, **Prevent defects**: ভুল user-এর কাছে পৌঁছানোর আগেই ধরা। দুই, **Follow quality standards**: প্রতিটা step-এ rule আর checklist follow করা। তিন, **Deliver reliable software**: এমন software, যেটা মানুষ ভয় ছাড়া use করতে পারে।`,
  },
  {
    title: "QA vs QC vs Testing",
    text: `তিনটা শব্দ মানুষ প্রায়ই গুলিয়ে ফেলে। একটা রান্নাঘরের গল্পে বুঝি। {image দেখাও} **QA = Prevent**: রান্নার সময়ই নিয়ম ঠিক রাখা, যাতে ভুল তৈরিই না হয়। **QC = Inspect**: রান্না শেষে menu-র সাথে মিলিয়ে দেখা। **Testing = Find**: সত্যিই চেখে দেখা, "লবণ বেশি" বা "ঠান্ডা"। মনে রাখো, **Testing হলো QC-রই একটা অংশ**। অনেক company "QA" বলে, কিন্তু আসলে testing বোঝায়।`,
  },
  {
    title: "QA Mindset",
    text: `Developer জিজ্ঞেস করে **"Does it work?"**, আর QA জিজ্ঞেস করে **"How can it break?"**। {প্রতি click-এ একটা card} প্রথমে **Critical Thinking**: যা বলা হয়েছে, চোখ বন্ধ করে না মেনে প্রশ্ন করা। যেমন, "Payment fail হলে কি টাকা কাটবে?" তারপর **Curiosity**: "Email field-এ শুধু space দিলে কী হবে? Pay button দুইবার click করলে?" আর **Attention to Detail**: button ২px সরে আছে, price-এ ৳ sign নেই, heading-এ typo। এই তিনটাই একজন QA-র সবচেয়ে বড় strength।`,
  },
  {
    title: "Career Paths",
    text: `QA-তে career কেমন? প্রায় সবাই শুরু করে **Manual QA** দিয়ে। এটাই base, coding লাগে সবচেয়ে কম (**১/৫**)। তারপর নিজের পথ বেছে নাও। **Automation QA**: code লিখে test নিজে নিজে চালানো, coding **৩/৫**। **Performance Tester**: app কত দ্রুত, কত user সামলায়। **Security Tester**: hacker-এর আগে vulnerability খোঁজা। আর **SDET** মানে Software Development Engineer in Test, test আর development দুটোই, coding **৫/৫**। salary-র কোনো সংখ্যা এখানে নেই। তোমার interest আর coding-এ কতটা comfortable, সেটা দেখে path বাছো।`,
  },
  {
    title: "QA Lead = strong base + wide knowledge + leadership",
    text: `আরেকটু উপরে গেলে **QA Lead**। formula সহজ: এক জায়গায় **ভালো depth** (Manual বা Automation), সব জায়গায় **basic idea** (API, Performance, Security, Database), আর সাথে **Leadership**: team চালানো, decision নেওয়া, কথা বলা। একে বলে **T-shaped QA**। সব topic-এ expert হওয়া লাগে না, প্রতিটা script নিজে লিখতেও হয় না। কিন্তু **কখন কোন testing দরকার**, সেটা জানতে হয়।`,
  },
  {
    title: "A Junior QA's day in 5 steps",
    text: `{ভিডিওর main promise, ধীরে বলো · প্রতি click-এ একটা step} **Step ১, Understand requirements**: বুঝতে না পারলে প্রশ্ন করো, যেমন "একই Email দিয়ে Password ও Google Login করলে কী হবে?" **Step ২, Prepare test cases**: valid email + password, wrong password, empty field। **Step ৩, Run test cases**: **Expected** Login success, কিন্তু **Actual** Error 500। **Step ৪, Report bugs**: Steps, Expected, Actual, Severity High, সব পরিষ্কার করে। **Step ৫, Verify fixes**: Bug #12 retest, আর **Regression** দেখো পুরোনো কিছু ভাঙেনি তো। ঠিক না হলে আবার report।`,
  },
  {
    title: "Find 5 things that could go wrong",
    text: `এবার একটা Sign Up page দেখো। {প্রতি click-এ একটা finding} **১.** Email খালি রেখেও submit হয়ে যাচ্ছে, Required-field validation নেই। **২.** Password plain text-এ দেখা যাচ্ছে, mask হয়নি। **৩.** "Forgot Password?" click করলে **404**, link ভাঙা। **৪.** "Error 0x0045", মানুষের বোঝার মতো message নেই। **৫.** Double-click করলে **২টা account** তৈরি হচ্ছে। **এটাই QA mindset**: page দেখলেই প্রশ্ন আসবে, কোথায় ভাঙতে পারে?`,
  },
  {
    title: "Build quality. Deliver confidence.",
    text: `এক নজরে recap। **Quality**: শুধু bug খোঁজা না, আগেই আটকানো। **Career**: Manual দিয়ে শুরু, তারপর Automation, Performance বা Lead, নিজের পথ। **Mindset**: সবসময় প্রশ্ন করো, "How can it break?" **Daily Work**: Test করা, report করা, verify করা। মনে রাখো, QA শুধু bug খোঁজে না, QA **confidence** তৈরি করে।`,
  },
];
