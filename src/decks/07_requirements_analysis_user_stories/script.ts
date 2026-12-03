import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/07_requirements_analysis_user_stories/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Hook — Requirements Analysis & User Stories",
    text: 'আচ্ছা ধরুন, ঈদের আগে **Tanvir** দর্জির দোকানে গিয়ে শুধু বলল, "ভাই, একটা সুন্দর, comfortable শার্ট বানিয়ে দাও, তাড়াতাড়ি লাগবে।" Size, color, হাতা, কবে দেবে—কিছুই বলেনি। তিন দিন পর দর্জি তাকে দিল ঢিলা, হলুদ, হাফ-হাতা শার্ট! দর্জির মতে কাজ একদম ঠিক, কারণ শার্ট তো সে বানিয়েছেই। কিন্তু Tanvir-এর মাথায় হাত। খেয়াল করবেন, ঝামেলাটা সেলাইয়ে না, ঝামেলাটা শুরুর কথায়। Software team-এও ঠিক এটাই হয়। আজ Tanvir একজন নতুন Junior QA, আর তার হাতে এসেছে আমাদের Login feature-এর requirement। আজ আমরা শিখব **Requirements Analysis**, **User Story**, আর **Acceptance Criteria**—যাতে code শুরু হওয়ার আগেই সব কথা একদম clear হয়ে যায়।',
  },
  {
    title: "Requirements Analysis & Shift-Left",
    text: "তাহলে **Requirements Analysis** আসলে কী? {click} Code শুরু হওয়ার আগেই requirement doc, User Story, বা design পড়ে বোঝা, আর কোথায় কী clear না বা কী বাদ পড়েছে, সেটা খুঁজে বের করা—এটাই হলো Requirements Analysis। আর যেসব doc দেখে QA test বানায়, সেগুলোকে বলে **Test Basis**। {click} এখানে একটা কথা মনে রাখবেন, QA-র কাজ code শেষ হলে শুরু হয় না—requirement পড়ার দিন থেকেই শুরু হয়। একে বলে **Shift-Left**। কেন এত আগে? কারণ doc-এ একটা লাইন ঠিক করতে লাগে কয়েক মিনিট। কিন্তু সেই একই ভুল যদি code হয়ে যাওয়ার পর ধরা পড়ে, তখন fix করতে লাগে অনেক সময়, আর অনেক rework। Tanvir-এর শার্টের মতোই—কাপড় কাটার আগে বললে সহজ, সেলাই হয়ে গেলে আর না।",
  },
  {
    title: "Functional vs Non-Functional Requirements",
    text: 'Tanvir যখন Login requirement-টা পড়ে, প্রথমেই সে দুটো ভাগ আলাদা করে। {click} **Functional Requirement** বলে, Software **কী কাজ করবে**। যেমন, `rahim@test.com` আর `Pass@123` দিলে Dashboard খুলবে। ভুল password `Wrong@999` দিলে error message দেখাবে। {click} **Non-Functional Requirement** বলে, কাজটা **কতটা ভালোভাবে করবে**। যেমন, তিন সেকেন্ডের ভেতরে Dashboard load হবে, password masked থাকবে, আর Chrome ও mobile-এ ঠিকমতো চলবে। এখানে একটা বিষয় খেয়াল করবেন—Non-Functional লাইনে সবসময় measurable সংখ্যা বা clear rule থাকা দরকার। কেন? ধরুন requirement-এ শুধু লেখা আছে "fast"। এখন দুই সেকেন্ড fast, নাকি দশ সেকেন্ড? আপনি কোনটাকে Pass দেবেন? শুধু "fast" লিখলে test করাই যায় না।',
  },
  {
    title: "Unclear আর Missing কথা ধরার ৪টা চেক",
    text: 'এবার ধরুন, Tanvir-এর হাতে একটা raw Login requirement এলো: "User should log in quickly with a strong password. Too many wrong tries should lock the account and show a clear error." এখানে ঝামেলা কোথায়? QA এখানে চারটা check চালায়। {click} **Red-flag words**: `quickly`, `strong`, `too many`, `clear`—কোনো সংখ্যা নেই! এমন word দেখলেই বুঝবেন, এখানে প্রশ্ন করতে হবে। {click} **Error path**: Field ফাঁকা রাখলে বা unregistered email দিলে কী হবে? {click} **Boundary**: Password কত অক্ষরের হবে, আর কতবার ভুল দিলে lock হবে? {click} **After-state**: Lock হলে কতক্ষণ থাকবে, আর unlock কীভাবে হবে? মনে রাখবেন, requirement-এ কিছু লেখা না থাকলে সেটা সাথে সাথে bug না—আগে team-কে একটা question করবেন। কারণ হতে পারে উত্তরটা team-এর কাছে আছে, শুধু doc-এ লেখা হয়নি। তখন bug লিখে দিলে শুধু শুধু ঝামেলা বাড়ে।',
  },
  {
    title: "User Story-র ৩টা সহজ ভাগ",
    text: 'এখনকার Agile team-এ লম্বা ৫০ পেজের doc-এর বদলে আসে ছোট্ট একটা **User Story**। এটা user-এর চোখ দিয়ে লেখা হয়, আর এর তিনটা সহজ ভাগ আছে। {click} **`As a`** বলে **কে** feature-টা use করবে। আমাদের Login story-তে: "As a registered user"—মানে guest বা admin না, যার আগে থেকেই account আছে। {click} **`I want`** বলে user **কী কাজ করবে**: "I want to log in with my email and password।" {click} **`So that`** বলে **কেন** করবে: "So that I can safely access my dashboard।" এই অংশটা হালকাভাবে নেবেন না। খেয়াল করবেন, এই `So that` দেখেই Tanvir বুঝে যায়, এখানে safety খুব জরুরি। তাই test করার সময় সে safety-র দিকটা আলাদা করে মাথায় রাখে।',
  },
  {
    title: "User Story বনাম Acceptance Criteria",
    text: 'কিন্তু শুধু User Story পড়ে কি Tanvir test করতে পারবে? না! {click} **User Story** হলো শুধু বড় ছবি—কে, কী, কেন। এখানে exact rule থাকে না। {click} তাই তার নিচে থাকে **Acceptance Criteria**, short-এ **AC**। Feature-টা কখন "Done" বা "Pass" বলা যাবে, তার exact testable checklist-টাই হলো AC। এই জায়গাটা একটু ভালো করে মনে রাখবেন, কারণ Junior QA interview-তে প্রায়ই জিজ্ঞেস করে—User Story আর Acceptance Criteria-র তফাৎ কী? সহজ উত্তর: User Story বলে কে, কী, কেন; আর AC বলে কখন Done বলা যাবে। AC হাতে পেলে QA তিনটা জিনিস দেখে—প্রতিটা লাইনকে কি Pass বা Fail বলা যায়, negative case আছে কি না, আর exact সংখ্যা লেখা আছে কি না। এর কোনোটা না থাকলে পরে Developer আর QA দুজন দুই রকম বুঝবে।',
  },
  {
    title: "Given-When-Then (BDD Format)",
    text: 'Acceptance Criteria লেখার সবচেয়ে clean format হলো **Given-When-Then**। এতে ভুল বোঝাবুঝির সুযোগ থাকে না। {click} **`Given`** বলে শুরুর অবস্থা। যেমন, `rahim@test.com` আগেই চার বার ভুল password দিয়েছে। {click} **`When`** বলে user-এর কাজ। 5th বার `Wrong@999` দিয়ে Login বাটনে click করে। {click} **`Then`** বলে চোখে দেখা result। Account পনেরো মিনিটের জন্য lock হয়, **`And`** `"Account locked. Try again in 15 minutes."` message দেখায়। খেয়াল করবেন, Given-When-Then শুধু automation-এর জন্য না—manual QA-র জন্যেও এটা সেরা checklist। আর `Then` কখনো vague রাখবেন না, কারণ "ঠিকমতো কাজ করবে" লিখলে কেউই বলতে পারবে না Pass হলো কি না। Interview-তে example চাইলে এই Login-টাই বলে দিতে পারেন।',
  },
  {
    title: "Walkthrough 1 — Sample Story US-101",
    text: 'চলুন, এবার Tanvir-এর সাথে একটা sample User Story হাতে-কলমে analyze করি। Story-টা হলো **US-101**: "As a registered user, I want to log in with my email and password, so that I can access my account safely।" এর নিচে PO তিনটা draft AC দিয়েছে। প্রতিটা লাইনে আমরা খুঁজব, কী বাদ পড়েছে। {click} এক নম্বর: "Valid email and password logs the user into the Dashboard।"—এটা ঠিক আছে, কিন্তু empty field বা uppercase email নিয়ে কিছু বলা নেই। {click} দুই নম্বর: "Wrong password shows an error message।"—exact text কী দেখাবে, বলা নেই! তাহলে আপনি কোন message দেখে Pass দেবেন? {click} তিন নম্বর: "Too many failed tries locks the account।"—কতবার ভুল, কতক্ষণ lock, আর unlock কীভাবে, কিছুই লেখা নেই!',
  },
  {
    title: "Walkthrough 2 — Team-কে করার ৫টা Sharp প্রশ্ন",
    text: 'এখন এই gap-গুলো থেকেই Tanvir team-এর জন্য পাঁচটা sharp প্রশ্ন বানায়। খেয়াল করবেন, প্রতিটা প্রশ্ন ঠিক মানুষের কাছে যাচ্ছে। {click} এক নম্বর, PO-কে: "Too many" মানে ঠিক কতবার—তিন বার না পাঁচ বার, আর পরপর হতে হবে কি না? {click} দুই নম্বর, PO-কে: Account কতক্ষণ lock থাকবে, আর unlock কীভাবে হবে? {click} তিন নম্বর, PO আর Designer-কে: Wrong password-এ exact error text কী দেখাবে? {click} চার নম্বর, PO আর Developer-কে: Field ফাঁকা থাকলে, বা `RAHIM@TEST.COM` কিংবা শেষে space দিলে কী হবে? {click} পাঁচ নম্বর, PO আর Developer-কে: Account lock অবস্থায় সঠিক `Pass@123` দিলে কি lock-ই থাকবে? আর একটা golden rule মনে রাখবেন, যেটা interview-তেও কাজে লাগে: নিজে থেকে guess করবেন না, কারণ আপনার guess আর PO-র উত্তর আলাদা হলে পুরো test-টাই ভুল দিকে যাবে। প্রশ্ন করে উত্তর পেলে সাথে সাথে **Requirement Analysis Notes** আর Jira ticket-এ লিখে রাখবেন, যাতে পরে কেউ ভুলে না যায়।',
  },
  {
    title: "ঝালাই (Recap)",
    text: "চলুন, একবার ঝালাই করি। আজ Tanvir-এর Login journey থেকে আমরা চারটা মূল কথা শিখলাম। এক, **Read Early**—Shift-Left mindset নিয়ে code শুরু হওয়ার আগেই doc check করবেন। দুই, **Hunt Gaps**—vague words, error path, boundary, আর after-state খুঁজে বের করবেন। তিন, **User Story ও AC**—`As a / I want / So that` দিয়ে বড় ছবিটা বুঝবেন, আর `Given / When / Then` দিয়ে exact checklist clear করবেন। চার, **Ask & Write Down**—PO, Designer, Developer-কে ঠিক প্রশ্নটা করবেন, আর confirmed উত্তর ticket-এ লিখে রাখবেন। মনে রাখবেন, Requirement clear হলে অর্ধেক bug code-এর আগেই আটকানো যায়।",
  },
];
