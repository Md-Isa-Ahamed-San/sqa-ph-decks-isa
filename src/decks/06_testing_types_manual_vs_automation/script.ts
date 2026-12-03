import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/06_testing_types_manual_vs_automation/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Hook",
    text: "আচ্ছা ধরুন, আবার সেই Login feature। Developer বলল, \"Login কাজ করছে।\" আপনি rahim@test.com আর Pass@123 দিলেন, ঠিকঠাক Dashboard এলো। কিন্তু খুলতে লাগল পঁচিশ সেকেন্ড! Login তো কাজ করছে, কিন্তু একজন user কি এতক্ষণ বসে থাকবে? থাকবে না, সে app বন্ধ করে চলে যাবে। তার মানে শুধু \"কাজ করে কি না\" দেখলেই আমাদের কাজ শেষ হয় না। আজ আমরা শিখব testing-এর **type**। Type মানে হলো, আমরা Software-কে কী কী **প্রশ্ন** করি। কাজ করে কি না, কতটা ভালো করে, নতুন build-টা ঠিক আছে কি না, আর test-টা কে চালাবে, মানুষ না tool। এই পুরোটা আমরা একটাই Login feature দিয়ে দেখব, যাতে ছবিটা আপনাদের মাথায় clear থাকে।",
  },
  {
    title: "Functional vs Non-functional",
    text: "প্রথমে testing-কে দুটো বড় ভাগে ভাগ করে নিই। {click} **Functional testing** জিজ্ঞেস করে, Software কী কাজ করছে? মানে Requirement-এ যা লেখা আছে, সেটা ঠিকমতো হচ্ছে কি না। সঠিক email আর password দিলে Dashboard আসবে, ভুল দিলে error আসবে। {click} **Non-functional testing** জিজ্ঞেস করে, কাজটা কেমনভাবে করছে? কত তাড়াতাড়ি, কতটা safe, কতটা সহজ। এখানে একটা কথা মনে রাখবেন, Non-functional test-এর জন্য একটা measurable target লাগে। যেমন, তিন সেকেন্ডের ভেতরে page load হবে। কেন লাগে? কারণ শুধু \"fast হতে হবে\" লেখা থাকলে আপনি Pass দেবেন না Fail দেবেন, বলতেই পারবেন না। সংখ্যা থাকলে তবেই clear decision নেওয়া যায়। আর খেয়াল করবেন, Level বলে আমরা কোথায় test করছি, আর Type বলে কী ধরনের check করছি। এই দুটো গুলিয়ে ফেলবেন না।",
  },
  {
    title: "৪টা Non-functional প্রশ্ন",
    text: "এবার Non-functional-এর চারটা common প্রশ্ন দেখি। {click} **Performance**: অনেক user একসাথে এলে app কত fast থাকে, আর টিকে থাকে কি না। এখানে **load** মানে, একসাথে এত user আসবে বলে আমরা expect করছি, তখন app ঠিক থাকে কি না। আর **stress** মানে, expect-এর চেয়ে অনেক বেশি user এলে app কতটা pressure নিতে পারে, আর কোথায় গিয়ে ভেঙে পড়ে। মনে রাখবেন, পাঁচটা tab খুলে দিলে load test হয় না, কারণ পাঁচটা tab তো অনেক user না। অনেক user বানানোর জন্য tool লাগে। {click} **Usability**: নতুন একজন user কি Forgot password link নিজে নিজে খুঁজে পায়? {click} **Security**: পাঁচবার ভুল password দিলে account lock হয় কি না? Password কি masked? কোনো কিছু নিয়ে সন্দেহ হলে নিজে নিজে খোঁচাখুঁচি না করে team-কে জানাবেন। আর permission ছাড়া কোনো real system-এ কখনো attack করবেন না, কারণ তাতে real user-এর account আর data-র ক্ষতি হতে পারে। {click} **Compatibility**: Chrome, Firefox আর mobile, সব জায়গায় কি ঠিকমতো চলে?",
  },
  {
    title: "Smoke vs Sanity",
    text: "এবার ধরুন, নতুন একটা build এলো। কোন test আগে করব? {click} **Smoke testing**। এখানে আমরা দেখি build-টা test করার মতো অবস্থায় আছে কি না। সব main জিনিস অল্প অল্প করে দেখি। App খোলে? Login হয়? Logout হয়? তিনটাই ঠিক থাকলে full testing শুরু। আর একটাও ভাঙলে build reject। কেন? কারণ Login-ই যদি না হয়, তাহলে পঁচিশটা test case ধরে বসে থাকার কোনো মানে নেই, পুরো সময়টাই নষ্ট। {click} **Sanity testing**। ছোট একটা fix এলে, শুধু ওই fix আর তার আশেপাশের জায়গাটা ভালো করে দেখি। যেমন, পাঁচবার ভুল দিলে account lock হয় কি না। ঠিক থাকলে এগোই, নইলে Developer-এর কাছে ফেরত পাঠাই। তবে খেয়াল করবেন, Smoke আর Sanity-র মানে সব team-এ একটু আলাদা হতে পারে। তাই নতুন team-এ ঢুকে প্রথম সপ্তাহেই তাদের convention জিজ্ঞেস করে নেবেন, নইলে আপনি এক জিনিস বুঝবেন আর team আরেক জিনিস।",
  },
  {
    title: "Retest vs Regression",
    text: "Sanity পাস করল। এবার দেখব, bug-টা সত্যিই fix হয়েছে কি না। ধরুন BUG-101: পাঁচবার ভুল দিয়েও account lock হয়নি। {click} Bug পাওয়া গেল, আর তার steps আর data লেখা আছে। {click} Developer fix করল, নতুন build এলো। {click} এবার **Retesting**: যে test Fail করেছিল, ঠিক সেটাই আবার চালাই। একই steps, একই data। কেন একই data? কারণ data বদলে দিলে আপনি আর একই bug check করছেন না। `Wrong@999` পাঁচবার দিলাম, account lock হলো? হলে bug Closed। {click} এবার **Regression**: দেখি এই fix-এর কারণে অন্য পুরোনো feature ভেঙেছে কি না। Valid login, logout, Forgot password, আর অন্য user। মনে রাখবেন, Retest দেখে bug-টা ঠিক হলো কি না, আর Regression দেখে বাকি সব ঠিক আছে কি না। শুধু Retest করে থেমে গেলে হয়তো lock ঠিক হলো, কিন্তু valid login ভেঙে গেল, আর কেউ টেরই পেল না। তাই দুটোই করতে হয়।",
  },
  {
    title: "Exploratory",
    text: "এতক্ষণ আমরা আগে থেকে লেখা test দেখলাম। এবার **Exploratory testing**। এখানে আমরা ঘুরতে ঘুরতে app-টা শিখি, আর সাথে সাথে নতুন test ভেবে চালাই। তবে খেয়াল করবেন, এটা যা খুশি click করা না। এটা plan করে ঘুরে দেখা। এর জন্য তিনটা জিনিস লাগে। {click} **Charter**, মানে এক লাইনে goal: \"অদ্ভুত input দিয়ে Login দেখব।\" Goal না থাকলে অনেকক্ষণ ঘুরেও শেষে বুঝবেন না কী check করলেন। {click} **Time box**, মানে সময় ঠিক করে নেওয়া, যেমন ত্রিশ মিনিট। {click} **Notes**, মানে কী করলাম আর কী দেখলাম, সেটা লিখে রাখা। যেমন email-এর শেষে একটা space দিলে কী হয়? Uppercase email দিলে কী হয়? আর মনে রাখবেন, Requirement-এ কিছু লেখা না থাকলে সেটা সাথে সাথে bug না, সেটা BA বা PO-কে করার মতো একটা question। Notes না রাখলে পরে bug-টা আর আবার দেখাতে পারবেন না।",
  },
  {
    title: "Manual vs Automation",
    text: "এবার প্রশ্ন, test-টা কে চালাবে? {click} **Manual testing**: মানুষ নিজের হাতে test চালায়। যেখানে চোখে দেখে বুঝতে হয়, সেখানে manual সেরা। যেমন error message পড়তে পরিষ্কার কি না, layout ঠিক আছে কি না, আর যে feature এখনো বারবার বদলাচ্ছে। এর minus point হলো, একই কাজ বারবার হাতে করা slow, আর বোরিং। {click} **Automation testing**: tool বা script নিজে নিজে test চালায়, আর Pass বা Fail বলে দেয়। যে কাজ বারবার চালাতে হয়, সেখানে এটা সেরা। কিন্তু UI বদলালে script ভেঙে যায়, তখন script ঠিক করতে আবার সময় আর খরচ লাগে। তাই মনে রাখবেন, Automation মানুষের জায়গা নেয় না। সে শুধু বোরিং, বারবারের কাজটা নেয়। মানুষের judgment কিন্তু মানুষের কাছেই থাকে।",
  },
  {
    title: "Automate or Manual?",
    text: "Login-এর ছয়টা test আছে। কোনটা automate করব, কোনটা manual রাখব? {click} সঠিক login, **Automate**, কারণ প্রতিটা build-এ এটা লাগে। {click} ভুল password-এ error, **Automate**, কারণ এটা stable, আর বারবার চলে। {click} পাঁচবার ভুল দিলে lock, **Automate**, তবে খেয়াল করবেন, test-এর পর account reset করতে হবে, নইলে পরের বার চালানোর সময় account আগে থেকেই lock থাকবে। {click} Error message পড়তে পরিষ্কার কি না, **Manual**, কারণ এখানে মানুষের judgment লাগে। {click} অদ্ভুত input দিয়ে ঘুরে দেখা, **Manual**, কারণ এটা exploratory। {click} নতুন \"Login with Google\", যেটা এখনো বানানো হচ্ছে, তাই আপাতত **Manual**। Stable হলে তখন automate করব, নইলে প্রতিদিন script ঠিক করতেই সময় চলে যাবে। আর মনে রাখবেন, flaky test মানে যে test কখনো Pass করে, কখনো Fail করে। এমন test ফেলে রাখবেন না, ঠিক করে ফেলবেন। নইলে একসময় team আর কোনো Fail-কেই বিশ্বাস করবে না, আর real bug-ও চোখ এড়িয়ে যাবে।",
  },
  {
    title: "চর্চা ১",
    text: "চলুন, এবার একটু practice করি। Login app-এর পাঁচটা check, দেখি কোনটা কোন type। {click} নতুন build এসেছে। App খোলে, login হয়, logout হয়। এটা **Smoke**, কারণ build-টা test করার মতো কি না, সেটাই দেখছি। {click} ভুল password `Wrong@999` দিলে error আসে কি না। এটা **Functional**, কারণ কাজটা হচ্ছে কি না, সেটা দেখছি। {click} Login খুলতে পঁচিশ সেকেন্ড। এটা **Performance**, কারণ প্রশ্নটা speed নিয়ে। {click} Safari mobile-এ login। এটা **Compatibility**, কারণ browser আর device বদলাচ্ছে। {click} Forgot password link সহজে খুঁজে পাওয়া যায় কি না? এটা **Usability**, কারণ user-এর কাছে জিনিসটা কতটা সহজ, সেটা দেখছি।",
  },
  {
    title: "চর্চা ২",
    text: "আরও পাঁচটা দেখি। {click} পাঁচবার ভুল দিলে account lock, আর password masked কি না। এটা **Security**। {click} Lock-এর fix এলো, শুধু ওই fix-টা তাড়াতাড়ি দেখে নিই। এটা **Sanity**। {click} BUG-101-এর একই steps আবার চালাই। এটা **Retesting**। {click} Fix-এর পর valid login, logout, Forgot password দেখি, অন্য কিছু ভেঙেছে কি না। এটা **Regression**। {click} Email-এ space আর uppercase letter দিয়ে, charter ধরে ঘুরে দেখা। এটা **Exploratory**। খেয়াল করবেন, feature কিন্তু একটাই, Login। শুধু প্রশ্নটা আলাদা, তাই type-ও আলাদা।",
  },
  {
    title: "ঝালাই",
    text: "চলুন, একবার ঝালাই করি। Testing type মানে প্রশ্ন। কাজ করে কি না, সেটা **Functional**। কতটা ভালো করে, সেটা **Non-functional**: Performance, Usability, Security, Compatibility। Build আর fix ঠিক আছে কি না, সেটার জন্য **Smoke, Sanity, Retesting আর Regression**। অজানা bug খুঁজতে **Exploratory**। আর test কে চালাবে? বারবারের stable কাজ যাবে **Automation**-এ, আর যেখানে মানুষের judgment লাগে বা feature এখনো বদলাচ্ছে, সেটা থাকবে **Manual**-এ। আর খেয়াল করেছেন, এই সবকিছু আমরা একটাই Login feature দিয়ে দেখলাম।",
  },
];
