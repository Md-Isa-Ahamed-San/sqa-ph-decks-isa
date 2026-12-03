import type { ScriptSlide } from "~/lib/script";

export const script: ScriptSlide[] = [
  {
    title: "SDLC Models",
    text: `আগের video-তে আমরা দেখেছি QA কী। এবার দেখব Software আসলে **কীভাবে তৈরি হয়**, আর প্রতিটা model-এ QA কোথায় থাকে। এটা জানা দরকার, কারণ আপনি যে team-এই কাজ করুন, তারা কোনো না কোনো model follow করে, আর সেই model-ই ঠিক করে QA কখন কাজে ঢোকে। {চারটা chip পড়ো} **১.** SDLC আর তার ৭টা phase। **২.** Waterfall, সোজা লাইনে এগোনো। **৩.** V-Model, প্রতিটা ধাপের সাথে একটা test। **৪.** Iterative & Incremental, ছোট ছোট loop-এ বানানো।`,
  },
  {
    title: "Same 7 phases, different ways to move",
    text: `আচ্ছা, একটা বাড়ি বানানোর **তিনটা উপায়** ভাবুন। {তিনটা card, একটা একটা করে} **Waterfall**: পুরো বাড়ির design আগে শেষ, তারপর এক ধাপ শেষ করে পরের ধাপ। **V-Model**: প্রতিটা construction ধাপের সাথে একটা করে inspection। **Iterative**: একটা একটা ঘর বানানো, owner-কে দেখানো, তারপর উনি যা বলেন সেটা ঠিক করা। Software-ও ঠিক এভাবেই বানানো হয়। খেয়াল করবেন, তিনটা উপায়েই বাড়ি বানাতে একই কাজগুলো লাগে। মানে **phase একই, শুধু চলার ধরন আলাদা।**`,
  },
  {
    title: "Software is built in 7 phases",
    text: `Software তৈরি হয় **৭টা phase**-এ, একে বলে **SDLC**। {wheel ঘুরিয়ে দেখাও} **১. Planning**: কী বানাব, কত সময় লাগবে, কী risk আছে। **২. Requirements**: client কী চায়, সেটা লিখে ফেলা। **৩. Design**: architecture আর UI-এর plan। **৪. Development**: code লেখা। **৫. Testing**: quality check করা, এটা QA-র মূল কাজ। **৬. Deployment**: user-এর কাছে release করা। **৭. Maintenance**: feedback দেখে fix আর improve করা। মনে রাখবেন, SDLC একটা **cycle**, সোজা লাইন না। একবার শেষ হলে আবার নতুন করে শুরু হয়।`,
  },
  {
    title: "What Developer & QA do in each phase",
    text: `আচ্ছা, QA কি শুধু Testing phase-এ কাজ করে? **একদম না।** **Planning**-এ Dev scope ঠিক করে, আর QA শুরুতেই risk খোঁজে। একেই বলে **Shift-Left**, কারণ যত আগে problem ধরা পড়ে, ঠিক করা তত সহজ। {click} **Requirements**-এ QA ফাঁক খোঁজে, acceptance criteria ঠিক করে। {click} **Design**-এ QA test scenario আর strategy বানায়। {click} **Development**-এর সময় QA test case আর test data লেখে। {click} **Testing**-এ সব চালায়, bug report করে, fix verify করে। {click} **Deployment**-এ Smoke আর Sanity testing। {click} **Maintenance**-এ Regression testing। তাহলে দেখুন, Developer code বানায়, আর QA **শুরু থেকে শেষ পর্যন্ত** quality-র দিকে খেয়াল রাখে।`,
  },
  {
    title: "Waterfall: one straight line",
    text: `এক নম্বর model, **Waterfall**। Requirements, Design, Build, Test, Deploy, Maintain, সব এক সোজা লাইনে। এখানে নিয়ম হলো, **এক ধাপ শেষ না হলে পরের ধাপ শুরু হয় না।** {click} **Pros**: model-টা সহজ, তাই manage করাও সহজ। প্রতিটা phase শেষে পরিষ্কার document থাকে। Requirements আগে থেকে ঠিক থাকলে এটা ভালো কাজ করে। {click} **Cons**: Testing শুরু হয় **অনেক দেরিতে**, আর দেরিতে পাওয়া bug ঠিক করতে খরচ বেশি, কারণ ততদিনে তার ওপর অনেক কাজ হয়ে গেছে। মাঝপথে Requirements বদলানো কঠিন। আর চালু Software হাতে পাওয়া যায় একদম শেষে। {click} **QA involvement**: খেয়াল করবেন, এখানে QA প্রায় সবসময় **Test phase**-এ এসে যোগ দেয়।`,
  },
  {
    title: "V-Model: every build step has a test step",
    text: `দুই নম্বর model, **V-Model**। **বাঁ দিকে বানানো, ডান দিকে check**, আর বাঁ দিকের প্রতিটা ধাপ ডান দিকের একটা ধাপের সাথে জোড়া। দুটো শব্দ মনে রাখবেন। {click} **Verification** মানে, ঠিকভাবে বানাচ্ছি তো? {click} **Validation** মানে, ঠিক জিনিসটাই বানালাম তো? {click} এবার জোড়াগুলো দেখুন: **Requirements ↔ Acceptance Testing (UAT)**, **System Design ↔ System Testing**, **Architecture Design ↔ Integration Testing**, **Module Design ↔ Unit Testing**। মাঝখানে Coding। {click} **QA involvement**: প্রতিটা design ধাপ চলার সময়ই QA ওই ধাপের test level-এর plan করে ফেলে, coding শেষ হওয়ার পরে না। এতে testing-এর সময় এলে plan আগেই ready থাকে, শেষ মুহূর্তে তাড়াহুড়া করতে হয় না।`,
  },
  {
    title: "Iterative & Incremental: small loops, growing product",
    text: `তিন নম্বর model, **Iterative & Incremental**। এখানে পুরো product একবারে বানানো হয় না। প্রতি loop-এ একটু একটু করে বানানো হয়, test করা হয়, feedback নেওয়া হয়। প্রতিটা loop-এ চারটা ধাপ: **Plan, Build, Test, Review**। {click} **Iteration ১** → Login যোগ হলো, product **৩৩%**। {click} **Iteration ২** → Product list, **৬৬%**। {click} **Iteration ৩** → Checkout, **১০০%**। খেয়াল করবেন, **QA প্রতিটা iteration-এর ভেতরেই test করে**। আর প্রতিবার পুরোনো feature-ও আবার check করে, কারণ নতুন feature যোগ করতে গিয়ে পুরোনো কিছু ভেঙে যেতে পারে। এটাই **Regression**। Early feedback পাওয়া যায়, তাই কিছু বদলাতে হলে খরচ কম।`,
  },
  {
    title: "SDLC Comparison Sheet",
    text: `এবার তিনটা model পাশাপাশি রেখে sheet-টা ভরে ফেলি। {click} **Waterfall**: সোজা এক লাইন। Pros: সহজ, document পরিষ্কার। Cons: Testing দেরিতে, বদলানো কঠিন। QA প্রায় শুধু Test phase-এ। সবচেয়ে ভালো যখন **Requirements পরিষ্কার ও fixed**। {click} **V-Model**: V আকারের লাইন, প্রতি ধাপের সাথে test। Pros: শুরু থেকেই test plan। Cons: Rigid, বদলাতে খরচ বেশি। QA Design phase থেকেই plan করে। এটা ভালো **high-risk system**-এ। {click} **Iterative**: ছোট ছোট loop। Pros: Early feedback, বদল সামলানো সহজ। Cons: কাছ থেকে manage করতে হয়। QA প্রতিটা loop-এর ভেতরে। এটা ভালো যখন **Requirements বারবার বদলায়**।`,
  },
  {
    title: "Pick the model, find QA's place",
    text: `তাহলে recap করি। **SDLC**: সব model-এ phase একই। **Waterfall**: সোজা লাইন, QA আসে শেষে। **V-Model**: প্রতি ধাপের সাথে একটা test। **Iterative**: ছোট loop, প্রতিবার test। মনে রাখবেন, **model বদলায়, QA-র responsibility বদলায় না**। আপনাকে শুধু বুঝতে হবে, কোন model-এ QA কখন ঢোকে। তাহলে যে team-এই যান, বুঝবেন আপনার কাজ কখন শুরু।`,
  },
];
