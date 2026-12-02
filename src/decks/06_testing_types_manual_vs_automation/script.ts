import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/06_testing_types_manual_vs_automation/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Hook",
    text: "ধরো, আবার সেই Login feature। Developer বলল, \"Login কাজ করছে।\" তুমি rahim@test.com আর Pass@123 দিলে, ঠিকঠাক Dashboard এলো। কিন্তু খুলতে লাগল পঁচিশ সেকেন্ড! Login তো কাজ করছে, কিন্তু user কি এতক্ষণ বসে থাকবে? থাকবে না। তার মানে শুধু \"কাজ করে কি না\" দেখলেই হয় না। আজ আমরা শিখব testing-এর **type**। Type মানে হলো, software-কে আমরা কী কী **প্রশ্ন** করি। কাজ করে কি না, কতটা ভালো করে, নতুন build-টা ঠিক আছে কি না, আর test কে চালাবে, মানুষ না tool। সবকিছু এই Login দিয়েই দেখব।",
  },
  {
    title: "Functional vs Non-functional",
    text: "প্রথমে দুটো বড় ভাগ। {click} **Functional testing** জিজ্ঞেস করে, software কী কাজ করছে? Requirement-এ যা লেখা আছে, সেটা ঠিকমতো হচ্ছে কি না। সঠিক email আর password দিলে Dashboard আসবে, ভুল দিলে error আসবে। {click} **Non-functional testing** জিজ্ঞেস করে, কাজটা কেমনভাবে করছে? কত তাড়াতাড়ি, কতটা safe, কতটা সহজ। এখানে একটা কথা মনে রাখো, একটা measurable target লাগে। যেমন, তিন সেকেন্ডের ভেতরে page load হবে। সংখ্যা না থাকলে Pass না Fail, বলা যায় না। আর Level বলে আমরা কোথায় test করছি, Type বলে কী ধরনের check করছি।",
  },
  {
    title: "৪টা Non-functional প্রশ্ন",
    text: "Non-functional-এর চারটা common প্রশ্ন দেখি। {click} **Performance**: অনেক user একসাথে এলে app কত fast থাকে, আর টিকে থাকে কি না। এখানে **load** মানে, একসাথে এত user আসবে বলে আমরা expect করছি, তখন app ঠিক থাকে কি না। আর **stress** মানে, expect-এর চেয়ে অনেক বেশি user এলে app কতটা pressure নিতে পারে, আর কোথায় গিয়ে ভেঙে পড়ে। মনে রাখো, পাঁচটা tab খুলে দিলে load test হয় না। অনেক user বানানোর জন্য tool লাগে। {click} **Usability**: নতুন user কি Forgot password link নিজে নিজে খুঁজে পায়? {click} **Security**: পাঁচবার ভুল password দিলে account lock হয় কি না? Password কি masked? কোনো সন্দেহ হলে team-কে জানাও। Permission ছাড়া কোনো real system-এ attack করবে না। {click} **Compatibility**: Chrome, Firefox আর mobile, সব জায়গায় কি ঠিকমতো চলে?",
  },
  {
    title: "Smoke vs Sanity",
    text: "এবার নতুন build এলে কোন test আগে করব? {click} **Smoke testing**। এখানে দেখি build-টা test করার মতো অবস্থায় আছে কি না। সব main জিনিস অল্প অল্প করে দেখি। App খোলে? Login হয়? Logout হয়? তিনটাই ঠিক থাকলে full testing শুরু। একটা ভাঙলে build reject, আর পঁচিশটা test case ধরারই দরকার নেই। {click} **Sanity testing**। ছোট একটা fix এলে শুধু ওই fix আর তার কাছের জায়গাটা ভালো করে দেখি। পাঁচবার ভুল দিলে lock হয় কি না। ঠিক থাকলে এগোই, নইলে Developer-এর কাছে ফেরত। তবে Smoke আর Sanity-র মানে সব team-এ একটু আলাদা হতে পারে, তাই প্রথম সপ্তাহে team-এর convention জিজ্ঞেস করে নিও।",
  },
  {
    title: "Retest vs Regression",
    text: "Sanity পাস করল। এবার দেখব, bug-টা সত্যিই fix হয়েছে কি না। ধরো BUG-101: পাঁচবার ভুল দিয়েও account lock হয়নি। {click} Bug পাওয়া গেল, আর steps আর data লেখা আছে। {click} Developer fix করল, নতুন build এলো। {click} **Retesting**: যে test Fail করেছিল, সেটাই আবার চালাই। একই steps, একই data। `Wrong@999` পাঁচবার দিলাম, account lock হলো? হলে bug Closed। {click} **Regression**: এবার দেখি অন্য পুরোনো feature ভেঙেছে কি না। Valid login, logout, Forgot password, আর অন্য user। মনে রাখো, Retest দেখে bug-টা ঠিক হলো কি না, আর Regression দেখে বাকি সব ঠিক আছে কি না। দুটোই করতে হয়।",
  },
  {
    title: "Exploratory",
    text: "এতক্ষণ আমরা আগে থেকে লেখা test দেখলাম। এবার **Exploratory testing**। এখানে আমরা ঘুরতে ঘুরতে শিখি, আর সাথে সাথে নতুন test ভেবে চালাই। এটা যা খুশি click করা না। এটা plan করে ঘুরে দেখা। তিনটা জিনিস লাগে। {click} **Charter**, মানে এক লাইনে goal: \"অদ্ভুত input দিয়ে Login দেখব।\" {click} **Time box**, মানে সময় ঠিক করে নেওয়া, ধরো ত্রিশ মিনিট। {click} **Notes**, মানে কী করলাম আর কী দেখলাম, সেটা লিখে রাখা। যেমন email-এর শেষে একটা space দিলে কী হয়? Uppercase email দিলে কী হয়? Requirement-এ কিছু লেখা না থাকলে সেটা bug না, সেটা BA বা PO-কে একটা question। আর notes না থাকলে bug-টা আবার দেখাতে পারবে না।",
  },
  {
    title: "Manual vs Automation",
    text: "এবার প্রশ্ন, test কে চালাবে? {click} **Manual testing**: মানুষ নিজের হাতে চালায়। যেখানে চোখে দেখে বুঝতে হয়, সেখানে manual সেরা। যেমন error message পড়তে পরিষ্কার কি না, layout ঠিক কি না, আর যে feature বারবার বদলাচ্ছে। দুর্বলতা হলো, একই কাজ বারবার করা slow, আর বোরিং। {click} **Automation testing**: tool বা script নিজে নিজে test চালায়, আর Pass বা Fail বলে দেয়। বারবার চালানোর কাজে এটা সেরা। কিন্তু UI বদলালে script ভেঙে যায়, তাই ঠিক করার খরচ আছে। মনে রাখো, Automation মানুষের জায়গা নেয় না। বোরিং কাজটা নেয়, মানুষের judgment না।",
  },
  {
    title: "Automate or Manual?",
    text: "Login-এর ছয়টা test, কোনটা কোথায় যাবে? {click} সঠিক login, **Automate**, কারণ প্রতি build-এ লাগে। {click} ভুল password-এ error, **Automate**, কারণ এটা stable আর বারবার চলে। {click} পাঁচবার ভুল দিলে lock, **Automate**, তবে test-এর পর account reset করতে হবে। {click} Error message পড়তে পরিষ্কার কি না, **Manual**, কারণ এখানে মানুষের judgment লাগে। {click} অদ্ভুত input দিয়ে ঘোরা, **Manual**, এটা exploratory। {click} নতুন \"Login with Google\", যেটা এখনো বানানো হচ্ছে, তাই আপাতত **Manual**। Stable হলে তখন automate। আর একটা কথা, flaky test মানে যে test কখনো Pass করে, কখনো Fail করে। ওটা ফেলে রেখো না, ঠিক করো।",
  },
  {
    title: "চর্চা ১",
    text: "চলো এবার একটু practice করি। Login app-এর পাঁচটা check, কোনটা কোন type? {click} নতুন build এসেছে। App খোলে, login হয়, logout হয়। **Smoke**। {click} ভুল password `Wrong@999` দিলে error আসে কি না। **Functional**। {click} Login খুলতে পঁচিশ সেকেন্ড। **Performance**। {click} Safari mobile-এ login। **Compatibility**। {click} Forgot password link সহজে খুঁজে পাওয়া যায় কি না? **Usability**।",
  },
  {
    title: "চর্চা ২",
    text: "আরও পাঁচটা। {click} পাঁচবার ভুল দিলে account lock, আর password masked কি না। **Security**। {click} Lock-এর fix এলো, শুধু ওই fix তাড়াতাড়ি দেখি। **Sanity**। {click} BUG-101-এর একই steps আবার চালাই। **Retesting**। {click} Fix-এর পর valid login, logout, Forgot password দেখি। **Regression**। {click} Email-এ space আর uppercase letter দিয়ে, charter ধরে ঘুরে দেখা। **Exploratory**। একটাই feature, কিন্তু প্রশ্ন আলাদা, তাই type-ও আলাদা।",
  },
  {
    title: "ঝালাই",
    text: "চলো একবার ঝালাই করি। Testing type মানে প্রশ্ন। কাজ করে কি না, **Functional**। কতটা ভালো করে, **Non-functional**: Performance, Usability, Security, Compatibility। Build আর fix ঠিক আছে কি না: **Smoke, Sanity, Retesting আর Regression**। অজানা bug খুঁজতে **Exploratory**। আর কে চালাবে? বারবারের stable কাজ **Automation**, আর যেখানে মানুষের judgment লাগে বা feature বদলাতে থাকে, সেটা **Manual**। সব একটাই Login feature দিয়ে।",
  },
];
