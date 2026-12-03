import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/08_test_scenario_identification/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Hook — Test Scenario Identification",
    text: "আচ্ছা ধরুন, বন্ধুদের নিয়ে **Nadia** Cox's Bazar trip-এ যাচ্ছে। বের হওয়ার আগে সে কিন্তু প্রতিটা রাস্তার মোড়ে কোথায় বাঁয়ে ঘুরবে, সেটা লিখতে বসেনি। সে আগে একটা ছোট্ট **Trip Checklist** বানিয়েছে: Bus ticket, Hotel check-in, Sea beach, Return bus। মানে আগে ঠিক করছে **কী কী জায়গায় যাবে**, exact GPS steps পরে দেখবে। কেন? কারণ পুরো trip-টা আগে চোখের সামনে না থাকলে, রাস্তার detail নিয়ে ব্যস্ত থাকতে গিয়ে Hotel check-in-এর মতো বড় জিনিসটাই মিস হয়ে যেতে পারে। Software testing-এও ঠিক এটাই হয়। আজ Nadia একজন Junior QA, আর তার হাতে এসেছে **E-Commerce Checkout** feature। আজকে আমরা দেখব **Test Scenario** কী, **Test Case**-এর সাথে এর তফাৎ কোথায়, requirement থেকে Scenario কীভাবে বের করতে হয়, আর কীভাবে একটা **Test Scenario Matrix** বানাতে হয়।",
  },
  {
    title: "Test Scenario কী, আর কেন আগে বানাই?",
    text: "তাহলে **Test Scenario** আসলে কী? {click} একটা feature-এ user কী কী কাজ করতে পারে, তার প্রতিটা high-level idea এক লাইনে লিখে রাখা—এটাকেই আমরা Test Scenario বলি। এটা একটাই প্রশ্নের উত্তর দেয়: **What to test**, মানে আমরা কী test করব। ISTQB-তে এগুলোকে **Test Condition** বা user flow-ও বলা হয়। খেয়াল করবেন, এই stage-এ exact click steps আমরা এখনো লিখছি না। {click} কিন্তু Scenario আগে বানাতে হবে কেন? ধরুন, আপনি সোজা ৫০টা Test Case লিখতে বসে গেলেন। তখন step-এর detail-এ এত ডুবে যাবেন যে বড় ছবিটা হারিয়ে যাবে, আর কোনো জরুরি flow হয়তো বাদই পড়ে যাবে। অথচ আগে ১০ মিনিট দিয়ে একটা Scenario map বানালে, PO আর QA Lead এক নজরেই পুরো coverage দেখে নিতে পারেন—কিছু মিস হলে তখনই ধরা পড়ে।",
  },
  {
    title: "Test Scenario বনাম Test Case",
    text: "এখানেই beginners-রা সবচেয়ে বেশি confuse হয়—Test Scenario আর Test Case কি একই জিনিস? একদম না! {click} **Test Scenario** হলো Trip-এর map—এটা বলে **What to test**। মাত্র এক লাইন, আসে Requirement বা User Story থেকে, তাই লিখতেও কম সময় লাগে। {click} আর **Test Case** হলো turn-by-turn GPS—এটা বলে **How to test**। এর ভেতরে থাকে preconditions, exact test data, step-by-step actions, আর expected result। মানে map দেখে আপনি জানেন কোথায় যাবেন, আর GPS বলে দেয় ঠিক কীভাবে যাবেন। এই কথাটা ভালো করে মনে রাখবেন, কারণ Junior QA interview-তে প্রায়ই জিজ্ঞেস করে—Test Scenario আর Test Case-এর তফাৎ কী? সহজ উত্তর: Scenario বলে **What to test**, Test Case বলে **How to test**।",
  },
  {
    title: "১টা Scenario → অনেক Test Case (1-to-Many)",
    text: 'আরেকটা বড় ভুল অনেকেই করে—তারা ভাবে ১টা Test Scenario মানেই ১টা Test Case। না, এই সম্পর্কটা হলো **1-to-Many**! আমাদের Checkout-এর একটা Scenario দেখুন: `"Verify discount coupon on Checkout"`। এই একটা লাইন থেকেই তিনটা Test Case বের হচ্ছে। {click} এক নম্বর, Positive case: ১,২০০ টাকার Wireless Mouse-এ `SAVE10` দিলে ১০% কমে total হবে ১,০৮০ টাকা। {click} দুই নম্বর, Negative case: `EXPIRED50` দিলে error দেখাবে, আর total ১,২০০ টাকাই থাকবে। {click} তিন নম্বর: Coupon box ফাঁকা রেখে Apply click করলে validation message দেখাবে। এভাবেই একটা Scenario ভেঙে অনেকগুলো Test Case হয়। আপনি যদি ১টা Scenario-তে ১টা Test Case লিখেই থেমে যান, তাহলে শুধু valid coupon-টা check হবে—expired coupon বা ফাঁকা box-এ app কী করে, সেটা কেউ দেখবেই না।',
  },
  {
    title: "Requirement থেকে Scenario বের করার ৪ ধাপ",
    text: "এবার প্রশ্ন হলো, Nadia-র হাতে Checkout-এর requirement এসেছে—এখান থেকে Test Scenarios সে বের করবে কীভাবে? এলোমেলো guess করলে কিছু জিনিস বারবার আসবে, আর কিছু একদম বাদ পড়বে। তাই QA চারটা সহজ step follow করে। {click} এক নম্বর, **Split Sub-Areas**—পুরো Checkout-কে একসাথে না দেখে ছোট ছোট অংশে ভাগ করে নিতে হবে: Cart, Coupon, Shipping, আর Payment। ছোট অংশ নিয়ে ভাবা অনেক সহজ। {click} দুই নম্বর, **Mark Rules**—প্রতিটা requirement-এ user action আর business rule দাগ দিয়ে রাখবেন, যেমন ১০% discount বা required fields। কারণ Scenario আসলে এই rule-গুলো থেকেই আসে। {click} তিন নম্বর, **Write Scenarios**—প্রতিটা rule থেকে অন্তত একটা Happy Path আর একটা Negative scenario লিখবেন। {click} চার নম্বর, **Tag Req ID**—প্রতিটা Scenario-র পাশে `REQ-01` বা `REQ-02` লিখে দিন। এতে এক নজরে বোঝা যায় কোন requirement cover হলো, আর কোনোটা বাদ পড়ল কি না।",
  },
  {
    title: "Happy Path-এর বাইরে ৪টা Lens",
    text: "কিন্তু সব ঠিকঠাক চললে কী হবে, শুধু সেটা লিখলেই কি ভালো QA হওয়া যায়? না! কারণ real user সবসময় ঠিক পথে চলে না। তাই Nadia প্রতিটা feature-কে চারটা lens দিয়ে দেখে। {click} **Positive** বা Happy Path: valid coupon `SAVE10` দিলে total কমে ১,০৮০ টাকা হয় কি না। {click} **Negative**: `EXPIRED50`, ফাঁকা address, বা declined card দিলে app crash না করে ঠিক error দেখায় কি না। মনে রাখবেন, Negative-এ expected error দেখানো মানে test **Pass**, Fail না! {click} **Edge**: Place Order বাটনে খুব দ্রুত দুবার click করলে যেন দুটো duplicate order তৈরি না হয়। {click} **End-to-End**: `rahim@test.com` Cart থেকে শুরু করে `SAVE10`, Dhaka address, COD হয়ে order `#ORD-1042` পেল আর Cart empty হলো—পুরো journey একসাথে ঠিক চলে কি না। আলাদা আলাদা অংশ ঠিক থাকলেও জোড়া লাগানোর জায়গায় bug আসতে পারে, সেজন্যই এই lens।",
  },
  {
    title: "ঠিক সাইজ (Granularity) আর Naming Rule",
    text: 'Scenario লেখার সময় আরেকটা জিনিস খেয়াল করতে হয়—সাইজ ঠিক আছে কি না। একে বলে **Granularity**। {click} খুব বড় বা **Too Broad**: ধরুন কেউ লিখল `"Verify Checkout works"`। এটা পড়ে বোঝাই যায় না Coupon, Address, নাকি Card decline—কোনটা আদৌ test হবে! ফলে কিছু জিনিস চুপচাপ বাদ পড়ে যায়। {click} আবার খুব ছোট বা **Too Tiny**: `"Verify typing SAVE10 shows capital letters"`। এটা Test Case-এর detail, Scenario না। এভাবে লিখলে Scenario list এত লম্বা হবে যে বড় ছবিটাই আর দেখা যাবে না। {click} ঠিক সাইজ বা **Just Right**: `"TS-CHK-03: Verify applying a valid coupon reduces order total।"` তাই তিনটা clean rule মাথায় রাখবেন: `Verify` দিয়ে শুরু করবেন, এক লাইনে একটাই rule রাখবেন, আর consistent ID দেবেন, যেমন `TS-CHK-01`। তাহলে যে কেউ পড়েই বুঝবে কী test হচ্ছে, আর ID দিয়ে সহজে খুঁজেও পাবে।',
  },
  {
    title: "Walkthrough 1 — Checkout US-201 → ৮টা Scenario",
    text: "চলুন এবার Nadia-র সাথে হাতে-কলমে E-Commerce Checkout-এর sample requirement **US-201** থেকে Scenarios বের করি। আমাদের হাতে চারটা requirement আছে। {click} **`REQ-01`** হলো Cart—item, quantity, আর auto-updated total দেখাবে, আর empty cart-এ checkout block করবে। এখান থেকে বের হলো দুটো Scenario: `TS-CHK-01` আর `TS-CHK-02`। {click} **`REQ-02`** হলো Coupon—`SAVE10` দিলে ১০% off, আর `EXPIRED50` দিলে error। এখান থেকেও দুটো: `TS-CHK-03` আর `TS-CHK-04`। {click} **`REQ-03`** হলো Shipping—address আর phone number `01711-000000` required। এখান থেকে একটা: `TS-CHK-05`। {click} **`REQ-04`** হলো Payment—COD বা Card-এ order `#ORD-1042` হবে ও Cart empty হবে, আর declined card-এ error দেখাবে। এখান থেকে তিনটা: `TS-CHK-06`, `07`, আর double-click-এর জন্য `08`। খেয়াল করবেন, প্রতিটা Scenario কোন REQ থেকে এল, সেটা আমরা সাথে সাথেই লিখে রাখছি।",
  },
  {
    title: "Walkthrough 2 — Checkout Test Scenario Matrix",
    text: "এখন এই ৮টা Scenario-কে Nadia সাজাবে একটা **Test Scenario Matrix**-এ। Matrix-এ থাকে ৬টা মূল column: Scenario ID, Req ID, Sub-Area, Test Scenario, Type, আর Priority। {click} শুরুতে Cart-এ `TS-CHK-01` হলো Positive আর **P0**, আর empty cart-এর `TS-CHK-02` হলো Negative ও **P1**। {click} এরপর Coupon-এ `TS-CHK-03` Positive আর `TS-CHK-04` Negative—দুটোই **P1**। {click} Shipping-এ missing address বা phone block করার `TS-CHK-05` হলো Negative আর **P0**। {click} শেষে Payment-এ `TS-CHK-06` E2E আর declined card-এর `TS-CHK-07` হলো **P0**, আর double-click-এর `TS-CHK-08` হলো Edge ও **P1**। দেখুন, চারটা Req ID-ই cover হয়েছে, আর সবাইকে P0 দিইনি। কেন? সবকিছু P0 হলে আসলে কোনোটাই আলাদা করে important থাকে না, তখন team বুঝতে পারে না আগে কোনটা test করবে। Interview-তে Checkout Scenario চাইলে এই mix-টাই বলবেন।",
  },
  {
    title: "ঝালাই (Recap)",
    text: "চলুন একবার ঝালাই করে নিই। আজ Nadia-র Checkout journey থেকে আমরা চারটা মূল কথা শিখলাম। এক, **Map First**—Test Case লেখার আগে এক-লাইনের Test Scenario বানিয়ে What to test ঠিক করে নেবেন, তাহলে বড় ছবিটা হারাবে না। দুই, **1-to-Many**—Scenario বলে What, Test Case বলে How; একটা Scenario ভেঙে অনেকগুলো Test Case তৈরি হয়। তিন, **4 Lenses**—শুধু Happy Path না, Positive, Negative, Edge, আর End-to-End, এই চার দিক থেকেই ভাববেন। চার, **Matrix হলো Coverage-এর প্রমাণ**—Scenario ID, Req ID, Sub-Area, Type, আর Priority এক টেবিলে রাখলে কোনো বড় path আর বাদ পড়ে না।",
  },
];
