<!-- Locked script, V06 Testing Types & Manual vs Automation. 11 slides. Beginner-first, EASY spoken Bangla (15-16 year old can follow): English technical terms stay English, bookish Bangla words are replaced by 2-3 easy words. No next-video line (AGENTS rule 12). Interview Q&A by mouth (rule 16). Smoke/Sanity meaning varies by team: said out loud. Example numbers (২৫ সেকেন্ড, ৩ সেকেন্ড) are examples, not standards. -->

s1
ধরো, আবার সেই Login feature। Developer বলল, "Login কাজ করছে।" তুমি rahim@test.com আর Pass@123 দিলে, ঠিকঠাক Dashboard এলো। কিন্তু খুলতে লাগল পঁচিশ সেকেন্ড! Login তো কাজ করছে, কিন্তু user কি এতক্ষণ বসে থাকবে? থাকবে না। তার মানে শুধু "কাজ করে কি না" দেখলেই হয় না। আজ আমরা শিখব testing-এর **type**। Type মানে হলো, software-কে আমরা কী কী **প্রশ্ন** করি। কাজ করে কি না, কতটা ভালো করে, নতুন build-টা ঠিক আছে কি না, আর test কে চালাবে, মানুষ না tool। সবকিছু এই Login দিয়েই দেখব।

s2
প্রথমে দুটো বড় ভাগ। [CLICK → step 1] **Functional testing** জিজ্ঞেস করে, software কী কাজ করছে? Requirement-এ যা লেখা আছে, সেটা ঠিকমতো হচ্ছে কি না। সঠিক email আর password দিলে Dashboard আসবে, ভুল দিলে error আসবে। [CLICK → step 2] **Non-functional testing** জিজ্ঞেস করে, কাজটা কেমনভাবে করছে? কত তাড়াতাড়ি, কতটা safe, কতটা সহজ। এখানে একটা কথা মনে রাখো, একটা measurable target লাগে। যেমন, তিন সেকেন্ডের ভেতরে page load হবে। সংখ্যা না থাকলে Pass না Fail, বলা যায় না। আর Level বলে আমরা কোথায় test করছি, Type বলে কী ধরনের check করছি।

s3
Non-functional-এর চারটা common প্রশ্ন দেখি। [CLICK → step 1] **Performance**: অনেক user একসাথে এলে app কত fast থাকে, আর টিকে থাকে কি না। এখানে **load** মানে, একসাথে এত user আসবে বলে আমরা expect করছি, তখন app ঠিক থাকে কি না। আর **stress** মানে, expect-এর চেয়ে অনেক বেশি user এলে app কতটা pressure নিতে পারে, আর কোথায় গিয়ে ভেঙে পড়ে। মনে রাখো, পাঁচটা tab খুলে দিলে load test হয় না। অনেক user বানানোর জন্য tool লাগে। [CLICK → step 2] **Usability**: নতুন user কি Forgot password link নিজে নিজে খুঁজে পায়? [CLICK → step 3] **Security**: পাঁচবার ভুল password দিলে account lock হয় কি না? Password কি masked? কোনো সন্দেহ হলে team-কে জানাও। Permission ছাড়া কোনো real system-এ attack করবে না। [CLICK → step 4] **Compatibility**: Chrome, Firefox আর mobile, সব জায়গায় কি ঠিকমতো চলে?

s4
এবার নতুন build এলে কোন test আগে করব? [CLICK → step 1] **Smoke testing**। এখানে দেখি build-টা test করার মতো অবস্থায় আছে কি না। সব main জিনিস অল্প অল্প করে দেখি। App খোলে? Login হয়? Logout হয়? তিনটাই ঠিক থাকলে full testing শুরু। একটা ভাঙলে build reject, আর পঁচিশটা test case ধরারই দরকার নেই। [CLICK → step 2] **Sanity testing**। ছোট একটা fix এলে শুধু ওই fix আর তার কাছের জায়গাটা ভালো করে দেখি। পাঁচবার ভুল দিলে lock হয় কি না। ঠিক থাকলে এগোই, নইলে Developer-এর কাছে ফেরত। তবে Smoke আর Sanity-র মানে সব team-এ একটু আলাদা হতে পারে, তাই প্রথম সপ্তাহে team-এর convention জিজ্ঞেস করে নিও।

s5
Sanity পাস করল। এবার দেখব, bug-টা সত্যিই fix হয়েছে কি না। ধরো BUG-101: পাঁচবার ভুল দিয়েও account lock হয়নি। [CLICK → step 1] Bug পাওয়া গেল, আর steps আর data লেখা আছে। [CLICK → step 2] Developer fix করল, নতুন build এলো। [CLICK → step 3] **Retesting**: যে test Fail করেছিল, সেটাই আবার চালাই। একই steps, একই data। `Wrong@999` পাঁচবার দিলাম, account lock হলো? হলে bug Closed। [CLICK → step 4] **Regression**: এবার দেখি অন্য পুরোনো feature ভেঙেছে কি না। Valid login, logout, Forgot password, আর অন্য user। মনে রাখো, Retest দেখে bug-টা ঠিক হলো কি না, আর Regression দেখে বাকি সব ঠিক আছে কি না। দুটোই করতে হয়।

s6
এতক্ষণ আমরা আগে থেকে লেখা test দেখলাম। এবার **Exploratory testing**। এখানে আমরা ঘুরতে ঘুরতে শিখি, আর সাথে সাথে নতুন test ভেবে চালাই। এটা যা খুশি click করা না। এটা plan করে ঘুরে দেখা। তিনটা জিনিস লাগে। [CLICK → step 1] **Charter**, মানে এক লাইনে goal: "অদ্ভুত input দিয়ে Login দেখব।" [CLICK → step 2] **Time box**, মানে সময় ঠিক করে নেওয়া, ধরো ত্রিশ মিনিট। [CLICK → step 3] **Notes**, মানে কী করলাম আর কী দেখলাম, সেটা লিখে রাখা। যেমন email-এর শেষে একটা space দিলে কী হয়? Uppercase email দিলে কী হয়? Requirement-এ কিছু লেখা না থাকলে সেটা bug না, সেটা BA বা PO-কে একটা question। আর notes না থাকলে bug-টা আবার দেখাতে পারবে না।

s7
এবার প্রশ্ন, test কে চালাবে? [CLICK → step 1] **Manual testing**: মানুষ নিজের হাতে চালায়। যেখানে চোখে দেখে বুঝতে হয়, সেখানে manual সেরা। যেমন error message পড়তে পরিষ্কার কি না, layout ঠিক কি না, আর যে feature বারবার বদলাচ্ছে। দুর্বলতা হলো, একই কাজ বারবার করা slow, আর বোরিং। [CLICK → step 2] **Automation testing**: tool বা script নিজে নিজে test চালায়, আর Pass বা Fail বলে দেয়। বারবার চালানোর কাজে এটা সেরা। কিন্তু UI বদলালে script ভেঙে যায়, তাই ঠিক করার খরচ আছে। মনে রাখো, Automation মানুষের জায়গা নেয় না। বোরিং কাজটা নেয়, মানুষের judgment না।

s8
Login-এর ছয়টা test, কোনটা কোথায় যাবে? [CLICK → step 1] সঠিক login, **Automate**, কারণ প্রতি build-এ লাগে। [CLICK → step 2] ভুল password-এ error, **Automate**, কারণ এটা stable আর বারবার চলে। [CLICK → step 3] পাঁচবার ভুল দিলে lock, **Automate**, তবে test-এর পর account reset করতে হবে। [CLICK → step 4] Error message পড়তে পরিষ্কার কি না, **Manual**, কারণ এখানে মানুষের judgment লাগে। [CLICK → step 5] অদ্ভুত input দিয়ে ঘোরা, **Manual**, এটা exploratory। [CLICK → step 6] নতুন "Login with Google", যেটা এখনো বানানো হচ্ছে, তাই আপাতত **Manual**। Stable হলে তখন automate। আর একটা কথা, flaky test মানে যে test কখনো Pass করে, কখনো Fail করে। ওটা ফেলে রেখো না, ঠিক করো।

s9
চলো এবার একটু practice করি। Login app-এর পাঁচটা check, কোনটা কোন type? [CLICK → step 1] নতুন build এসেছে। App খোলে, login হয়, logout হয়। **Smoke**। [CLICK → step 2] ভুল password `Wrong@999` দিলে error আসে কি না। **Functional**। [CLICK → step 3] Login খুলতে পঁচিশ সেকেন্ড। **Performance**। [CLICK → step 4] Safari mobile-এ login। **Compatibility**। [CLICK → step 5] Forgot password link সহজে খুঁজে পাওয়া যায় কি না? **Usability**।

s10
আরও পাঁচটা। [CLICK → step 1] পাঁচবার ভুল দিলে account lock, আর password masked কি না। **Security**। [CLICK → step 2] Lock-এর fix এলো, শুধু ওই fix তাড়াতাড়ি দেখি। **Sanity**। [CLICK → step 3] BUG-101-এর একই steps আবার চালাই। **Retesting**। [CLICK → step 4] Fix-এর পর valid login, logout, Forgot password দেখি। **Regression**। [CLICK → step 5] Email-এ space আর uppercase letter দিয়ে, charter ধরে ঘুরে দেখা। **Exploratory**। একটাই feature, কিন্তু প্রশ্ন আলাদা, তাই type-ও আলাদা।

s11
চলো একবার ঝালাই করি। Testing type মানে প্রশ্ন। কাজ করে কি না, **Functional**। কতটা ভালো করে, **Non-functional**: Performance, Usability, Security, Compatibility। Build আর fix ঠিক আছে কি না: **Smoke, Sanity, Retesting আর Regression**। অজানা bug খুঁজতে **Exploratory**। আর কে চালাবে? বারবারের stable কাজ **Automation**, আর যেখানে মানুষের judgment লাগে বা feature বদলাতে থাকে, সেটা **Manual**। সব একটাই Login feature দিয়ে।
