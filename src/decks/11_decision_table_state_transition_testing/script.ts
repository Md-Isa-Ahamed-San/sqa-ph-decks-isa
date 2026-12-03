import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/11_decision_table_state_transition_testing/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Hook — Decision Table & State Transition",
    text: 'আচ্ছা ধরুন, **Sadia** একটা café-র billing আর order desk সামলাচ্ছে। Counter-এ ৩টা rule একসাথে কাজ করে: customer কি Regular Member, bill কি `500 BDT`-এর বেশি, আর তার কাছে কি Promo Card আছে? এই তিনটা মিলেই ঠিক হয় কফি ফ্রি না `20%` off! আবার kitchen-এ কফিটা যায় ধাপে ধাপে: `Ordered → Cooking → Ready → Served`। কফি চুলায় চলে যাওয়ার পর customer এসে "Cancel করেন!" বললে আর cancel করা যায় না—কিন্তু `Ordered` অবস্থায় বললে করা যায়! আজকের video-তে Sadia-র সাথে আমরা শিখব **Decision Table** আর **State Transition Testing**।',
  },
  {
    title: "When Single-Field Tests Aren't Enough",
    text: "আগের lesson-এ আমরা EP আর BVA দিয়ে একটা field-এর range বা list test করা শিখেছি। কিন্তু real app-এ শুধু একটা field দেখে সব bug ধরা যায় না। {click} এক নম্বর, যখন ২ বা তার বেশি **condition** একসাথে মিলে একটা result ঠিক করে—যেমন Checkout-এ Member, Cart Amount আর Coupon মিলে discount দেয়—তখন শুধু আলাদা আলাদা field check করলে combination-এর bug বাদ পড়ে যায়। তাই দরকার **Decision Table Testing**। {click} দুই নম্বর, যখন একই button বা input **আগের অবস্থার (state)** ওপর depend করে আলাদা আচরণ করে—যেমন Login-এ `5 failed attempts`-এর পর account `Locked` হয়ে যায়—তখন লাগে **State Transition Testing**।",
  },
  {
    title: "Decision Table Anatomy (2^N)",
    text: "চলুন এক নম্বর technique **Decision Table Testing** দিয়ে শুরু করি। সহজ কথায়, সব input **Conditions** আর তাদের **Actions** এক ছকে সাজানো—যেখানে প্রতিটা column হলো একেকটা **Rule**, মানে একটা Test Case। {click} ওপরে থাকে **Conditions** (যেমন `C1`, `C2`, `C3`—`Yes` বা `No`), আর নিচে থাকে system-এর **Actions** (যেমন কত % discount দেবে)। {click} খেয়াল করবেন, Junior QA interview-তে অনেকেই ভুল করে বলে ৩টা Yes/No condition মানে `2 × 3 = 6`টা rule। একদম না! প্রতিটা condition ২টা option দেয়, তাই মোট rule হবে `2^N`—মানে `2^3 = 8`টা! {click} আর কোনো combination যেন বাদ না পড়ে, তাই এক নম্বর row-তে `4 Y, 4 N`, পরেরটায় `Y,Y,N,N`, আর শেষেরটায় `Y,N,Y,N` বসিয়ে নেবেন।",
  },
  {
    title: "Collapsing Rules with Don't-Care (-)",
    text: "এখন প্রশ্ন হলো, সবসময় কি ৮টা আলাদা Test Case চালানো দরকার? না! অনেক সময় কিছু condition কোনো rule-এ matter-ই করে না। {click} ধরুন, Cart `< 1000 BDT` এবং Coupon-ও নেই। এখানে customer Member হোক বা না হোক, দুটোতেই discount হবে `0%`! {click} যখন দুটো column-এর **Actions একদম এক** আর বাকি সব condition এক—শুধু একটা condition-এ `Y` আর `N` আলাদা—তখন ওই condition-এ **`-` (Don't-Care)** বসিয়ে column দুটো merge বা **collapse** করে ফেলবেন। এতে coverage না কমিয়েই সময় বাঁচে। {click} মনে রাখবেন, `N` মানে condition মিথ্যা, আর `-` মানে এখানে এই condition-টা কোনো factor-ই না। তবে Action একটুও আলাদা হলে কখনোই merge করবেন না!",
  },
  {
    title: "State Transition Basics",
    text: 'এবার আসি দুই নম্বর technique—**State Transition Testing**-এ। Sadia-র café-র কফি order-টার কথা ভাবুন: একই "Cancel" কথাটা `Ordered` অবস্থায় কাজ করে, কিন্তু `Cooking` অবস্থায় কাজ করে না—কারণ system-এর behavior আগের অবস্থার ওপর depend করছে। {click} প্রতিটা State Transition-এ ৪টা অংশ থাকে: **State** (এখন কোন অবস্থায় আছে), **Input / Event** (user কী করল), **Transition** (এক অবস্থা থেকে আরেক অবস্থায় যাওয়া), আর **Output** (user কী দেখতে পেল)। {click} যেমন আমাদের Login-এ `Active` state-এ ১ থেকে ৪ বার ভুল password দিলে `Active`-এই থাকে; কিন্তু `5th failed attempt` input-এ transition হয়ে যায় `Locked` state-এ—তখন `6th` বার ঠিক password দিলেও আর ঢুকতে দেয় না!',
  },
  {
    title: "State Diagram vs State Table",
    text: "এখানে একটা trap আছে যেটায় অনেক beginner আটকে যায়—**State Diagram বনাম State Table**। {click} **State Diagram**-এ গোল node আর তীর দিয়ে শুধু **Valid Transitions** আঁকা থাকে—যেমন `Pending → Confirmed → Shipped`। শুধু এই তীর ধরে happy path চালালে সব pass দেখাবে। {click} কিন্তু সবচেয়ে বড় bug লুকায় **Invalid Transition**-এ, যেসব তীর diagram-এ আঁকাই নেই! যেমন `Shipped` অবস্থায় `Cancel` button click করলে কী হয়? **State Table**-এ সব State × সব Input বসালেই ফাঁকা ঘরগুলো চোখে পড়ে যায়। মনে রাখবেন, UI-তে button hide থাকলেও backend বা refresh-এ invalid transition কাজ করে যেতে পারে—তাই ওগুলো আলাদা করে test করা জরুরি।",
  },
  {
    title: "Walkthrough 1 — Discount Logic Decision Table",
    text: "চলুন এবার `rahim@test.com`-এর Checkout **Discount Logic** দিয়ে একটা full Decision Table বানাই। আমাদের ৩টা condition: `Is Member?`, `Cart >= 1000 BDT?`, আর `Valid Coupon?`—মানে `2^3 = 8`টা raw combination। {click} শুরুর দুটো rule দেখুন: Member + Cart `>= 1000` + Coupon (`Y,Y,Y`) দিলে `20%` (`TC-DT-01`), আর Coupon না থাকলে (`Y,Y,N`) `15%` (`TC-DT-02`)। {click} এবার মজার জায়গাটা খেয়াল করবেন: Cart `< 1000` ও Valid Coupon থাকলে (`-,N,Y`) Member হোক বা না হোক `10%` (`TC-DT-03`)! আর Non-Member + Cart `>= 1000` + Coupon (`N,Y,Y`) দিলে `10%` (`TC-DT-04`)। {click} শেষে Non-Member + Cart `>= 1000` + No Coupon (`N,Y,N`) হলে `0%` (`TC-DT-05`), আর Cart `< 1000` + No Coupon (`-,N,N`) হলেও `0%` (`TC-DT-06`)। ৮টা থেকে কমে মাত্র **৬টা clean Test Case**!",
  },
  {
    title: "Walkthrough 2 — Order Status State Diagram",
    text: "এবার তৈরি করি `rahim@test.com`-এর **Order Status State Diagram**। এখানে মোট ৫টা State আছে: শুরুতে `Pending`, তারপর `Confirmed`, `Shipped`, আর দুটো শেষ state—`Delivered` ও `Cancelled`। {click} Valid forward path-গুলো দেখুন: `Pending` থেকে `Payment Success` হলে `Confirmed`, `Dispatch` হলে `Shipped`, আর `Confirm Delivery` হলে `Delivered`। {click} সাথে দুটো valid cancel path আছে: `Pending` বা `Confirmed` অবস্থায় `Click Cancel` করলে order যায় `Cancelled` state-এ এবং refund শুরু হয়। {click} কিন্তু State Table দেখলে আমরা ৪টা **Invalid Transition** ধরে ফেলি: `Shipped + Cancel`, `Delivered + Cancel`, `Cancelled + Payment`, আর `Pending + Deliver`—এই চারটাই system-কে **block** করে error দেখাতে হবে, নাহলে টাকা আর product দুটোই গণ্ডগোল হবে!",
  },
  {
    title: "Which Black-Box Technique?",
    text: "তাহলে real project-এ কখন কোন Black-Box Technique বেছে নেবেন? Feature-এর ধরন দেখলেই উত্তর পেয়ে যাবেন। {click} যদি একটা single input field-এর range বা list থাকে—যেমন `Password 8–20 chars` বা `Age 18–60`—তাহলে **EP + BVA**। {click} যদি ২ বা তার বেশি condition একসাথে মিলে একটা decision নেয়—যেমন Checkout-এ `Member + Cart + Coupon` মিলে discount %—তাহলে **Decision Table Testing**। {click} আর যদি behavior-টা আগের অবস্থা ও step-by-step flow-এর ওপর depend করে—যেমন `Order Status` বা `5 failed attempts` Login Lock—তাহলে **State Transition Testing**। একই Checkout feature-এ এই তিনটা একসাথেও কাজে লাগে!",
  },
  {
    title: "ঝালাই (Recap)",
    text: "চলুন আজকের পুরো lesson-টা ঝালাই করে নিই। Sadia-র café আর `rahim@test.com`-এর Checkout থেকে চারটা মূল কথা মনে রাখবেন। এক, **When to Use**—একটার বেশি condition মিলে rule বানালে Decision Table, আর আগের state-এর ওপর behavior depend করলে State Transition। দুই, **Decision Table (`2^N`)**—`N`টা Yes/No condition মানে `2^N`টা rule, আর `-` (Don't-Care) বসিয়ে duplicate column collapse করে Test Case কমান। তিন, **State Transition (4 Parts)**—State, Input, Transition, আর Output; শুধু Valid arrow না, State Table দিয়ে **Invalid Transition**-ও অবশ্যই block হচ্ছে কি না check করবেন। চার, **Right Tool**—Range-এ EP/BVA, multi-condition-এ Decision Table, আর status flow-এ State Transition।",
  },
];
