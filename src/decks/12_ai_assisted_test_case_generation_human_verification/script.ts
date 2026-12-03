import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/12_ai_assisted_test_case_generation_human_verification/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Hook — AI-Assisted Test Cases & Human Verification",
    text: 'আচ্ছা ধরুন, **Tariq** একজন Junior QA, আর আজ তার হাতে মাত্র ৩০ মিনিট—Login page-এর Test Case রেডি করতে হবে। তার সাথে আছে এক super-fast intern, যে মাত্র ১০ সেকেন্ডে ঝকঝকে ১০টা Test Case লিখে দেয়! কিন্তু Tariq পড়ে দেখে, intern নিজের মন থেকে "Forgot Password"-এর test লিখেছে—যা app-এ নেই! আবার `5 failed attempts`-এর জায়গায় `3` লিখেছে। এই super-fast intern-ই হলো আজকের **Generative AI**। আজকে আমরা দেখব, AI-কে দিয়ে কীভাবে fast Test Case বানাতে হয়, আর Human Verification দিয়ে ভুলগুলো ধরে production-ready করতে হয়।',
  },
  {
    title: "Generative AI in SQA: Assistant, Not Oracle",
    text: "চলুন আগে পরিষ্কার হই—modern SQA-তে Generative AI-এর আসল কাজ কী? {click} এক নম্বর, AI হলো আপনার **fast drafting assistant**। আগে ৩০টা Test Case হাতে লিখতে যে সময় লাগত, AI সেটা কয়েক সেকেন্ডে draft করে দেয়—brainstorming-ও অনেক fast হয়। {click} কিন্তু দুই নম্বর কথাটা সবচেয়ে জরুরি—AI কোনো **Test Oracle** বা final judge না! কারণ LLM probability দিয়ে শব্দ guess করে; সে আপনার product-এর আসল মালিক না। তাই verify না করে সরাসরি copy-paste করলে fake test ঢুকে যাবে, আর review-তে পুরো suite reject হবে।",
  },
  {
    title: "The 4-Part QA Prompt Formula (R-C-C-F)",
    text: 'তাহলে ভালো draft পেতে AI-কে বলবেন কীভাবে? ভাসা-ভাসা prompt দিলে AI-ও ভাসা-ভাসা উত্তর দেবে। তাই সবসময় **4-Part QA Prompt Formula** বা **R-C-C-F** use করবেন। {click} এক, **Role**—AI-কে বলুন `"Act as a Senior QA Engineer"`, যাতে সে QA-র মতো চিন্তা করে। {click} দুই, **Context**—কোন page, কী কী field আছে, আর কী **out of scope** তা বলে দিন, নাহলে AI নিজেই feature বানিয়ে নেবে। {click} তিন, **Criteria**—exact Acceptance Criteria আর EP বা BVA-র মতো technique লিখে দিন। {click} চার, **Format**—exact table columns বলে দিন, যাতে সরাসরি Google Sheets-এ তোলা যায়।',
  },
  {
    title: "Feeding User Stories, AC & Data Privacy",
    text: 'এবার প্রশ্ন হলো, prompt-এ User Story আর Acceptance Criteria কীভাবে দেবেন? {click} এখানে দেখুন আমাদের Login-এর **AC-1 থেকে AC-3**: valid `rahim@test.com` আর `Pass@123` দিলে Dashboard, ভুল দিলে `"Invalid email or password"`, আর **5 consecutive failed attempts**-এ 15 minutes lock। {click} কিন্তু একটা rule কখনোই ভুলবেন না—public AI tool-এ কখনোই company-র confidential spec, API key, বা real user-এর email-password দেবেন না, কারণ এতে **Shadow AI** data leak হয়। {click} সবসময় `rahim@test.com`-এর মতো dummy data দেবেন, আর বলে দেবেন: *"Strictly follow these ACs, do not invent features."*',
  },
  {
    title: "Spotting AI Hallucinations (3 Red Flags)",
    text: 'ভালো prompt দেওয়ার পরও AI কিন্তু ভুল করে—যাকে বলে **AI Hallucination**। দেখতে খুব confident আর professional লাগে, কিন্তু বাস্তবে app-এ তা নেই। {click} এক নম্বর, **Phantom UI**—আমাদের Login page-এ Forgot Password নেই, তবুও AI `"Click Forgot Password"` লিখে দেবে। {click} দুই নম্বর, **Invented Rule**—AC-তে স্পষ্ট `5 failed attempts` লেখা থাকলেও, AI নিজের মতো `3 failed attempts` লিখে দিতে পারে। {click} তিন নম্বর, **Flawed Oracle**—invalid email-এ error না দেখিয়ে AI লিখে দিল `"Page reloads silently"`। তাই প্রতিটা case AC-র সাথে মেলাতে হবে।',
  },
  {
    title: "AI Blind Spots & Missing Edge Cases",
    text: 'AI শুধু ভুল জিনিস বানায় না, সে অনেক দরকারি জিনিস **বাদও দিয়ে দেয়**—এগুলোই হলো **Blind Spots**। {click} এক, **Exact BVA Edges**—AI `5 failed attempts` লিখবে, কিন্তু ঠিক আগের **4th failed attempt**-এ যে lock হওয়া যাবে না, সেই boundary মিস করবে। {click} দুই, **Locked State Interaction**—account lock থাকা অবস্থায় সঠিক `Pass@123` দিলেও যে ঢুকতে দেওয়া যাবে না, তা AI ভাবে না। {click} তিন, **Error Masking**—AI `invalid email + wrong password` একসাথে মিশিয়ে দেয়, ফলে একটা error আরেকটা bug ঢেকে দেয়। {click} চার, **Spaces ও Empty**—`" rahim@test.com "`-এর মতো space বা empty input AI প্রায়ই ভুলে যায়।',
  },
  {
    title: "Human-in-the-Loop (HITL): 4-Step QA Gate",
    text: 'তাহলে Tariq তার intern-এর এই draft-কে ঠিক করবে কীভাবে? এর জন্যই লাগে **Human-in-the-Loop (HITL)**—মানে ৪ ধাপের একটি mandatory QA Gate। {click} **Step 1: Align with AC**—প্রতিটা case AC-র সাথে মেলান; Phantom UI বা wrong rule থাকলে delete করুন। {click} **Step 2: Fix Data & Oracles**—generic `"valid user"` সরিয়ে `rahim@test.com` / `Pass@123` আর exact error text বসান। {click} **Step 3: Add BVA & Gaps**—duplicate বাদ দিন, mixed invalid আলাদা করুন, আর 4th attempt-এর মতো BVA যোগ করুন। {click} **Step 4: Standardize & Trace**—`TC ID`, `Priority`, আর `AC tag` বসিয়ে finalize করুন।',
  },
  {
    title: "Walkthrough 1 — Prompt & Raw AI Draft Flaws",
    text: 'চলুন এবার পুরোটা আমাদের Login flow-এর **Walkthrough**-তে দেখি। {click} বাঁ দিকে দেখুন আমাদের sanitized **R-C-C-F Prompt**—যেখানে স্পষ্ট বলা আছে Forgot Password out of scope, আর 5 failed attempts-এ 15 minutes lock। {click} AI দ্রুত draft দিল, কিন্তু আমাদের **HITL scan**-এ ৩টা flaw ধরা পড়ল: `AI-TC-03` বলছে `"Click Forgot Password"`—এটা Phantom UI, **DELETE**! {click} `AI-TC-04` লিখেছে `3 failed attempts`—এটা Wrong Rule, **FIX to 5**! আর 4th attempt BVA ও locked-state login পুরোটাই মিস—সেগুলো **ADD** করতে হবে!',
  },
  {
    title: "Walkthrough 2 — Production-Ready Login Suite",
    text: "এখন দেখুন সেই raw draft থেকে refine হয়ে তৈরি হওয়া **Production-Ready 6-Case Login Suite**। {click} প্রথম তিনটা core case: `TC-LOG-01` valid `rahim@test.com` / `Pass@123`-এ Dashboard (`AC-1`), আর `TC-LOG-02` ও `03` আলাদা আলাদা করে wrong password ও unregistered email (`AC-2`)। {click} পরের দুটো আমাদের যোগ করা **BVA edge**: `TC-LOG-04`-এ **4th failed attempt**-এ error দেখাবে কিন্তু lock হবে না, আর `TC-LOG-05`-এ **5th attempt**-এ 15 minutes lock হবে (`AC-3`)। {click} শেষে `TC-LOG-06`—lock অবস্থায় valid `Pass@123` দিলেও blocked থাকবে! এই হলো interview-ready, traceable test suite।",
  },
  {
    title: "ঝালাই (Recap)",
    text: "চলুন আজকের পুরো lesson-টা একবার ঝালাই করে নিই। Tariq-এর super-fast intern থেকে চারটা মূল কথা মনে রাখবেন। এক, **AI = Assistant, Not Oracle**—AI শুধু fast draft দেয়, verify ছাড়া copy-paste করবেন না। দুই, **R-C-C-F Prompt + Privacy**—Role, Context, Criteria, Format clear দিন, আর public AI-তে শুধু dummy data দেবেন। তিন, **Spot Flaws & Blind Spots**—Phantom UI, wrong rule (`3 vs 5`), আর missing BVA বা Error Masking নিজে ধরে ঠিক করুন। চার, **4-Step HITL Gate**—Align AC, Fix Data, Add BVA, এবং ID ও Priority দিয়ে suite-টা production-ready করে তুলুন।",
  },
];
