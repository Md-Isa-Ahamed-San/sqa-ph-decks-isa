import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/10_equivalence_partitioning_boundary_value_analysis/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Hook — Equivalence Partitioning & BVA",
    text: "আচ্ছা ধরুন, **Nabila** একটা theme park-এ roller coaster-এর gate-এ দাঁড়িয়েছে। বোর্ডে লেখা: height `120 cm` থেকে `190 cm` হলেই ride-এ ওঠা যাবে। এখন Nabila কি `121, 122, 123` করে প্রতিটা centimeter আলাদা করে check করবে? একদম না! তাহলে তো সারাদিন লেগে যাবে। পুরো লাইনটা আসলে ৩টা group-এ ভাগ হয়ে যায়: `120`-এর নিচে, `120` থেকে `190`, আর `190`-এর ওপরে। আর আসল ঝামেলাটা হয় ঠিক গেটের দাগে—`119` বনাম `120`, আর `190` বনাম `191`! আজ Nabila একজন Junior QA, আর তার হাতে আছে **Age**, **Amount**, আর **Password Length** fields। আজকে আমরা দেখব **Equivalence Partitioning** আর **Boundary Value Analysis** দিয়ে কীভাবে কম data-য় সবচেয়ে বেশি bug ধরা যায়।",
  },
  {
    title: "Why Black-Box Test Design?",
    text: "আগের lesson-এ আমরা Test Case-এর template শিখেছি—কিন্তু প্রশ্ন হলো, `Test Data` ঘরে ঠিক কোন value বসাব? {click} ধরুন, Checkout Amount field নেয় `100` থেকে `5000 BDT`। এখানে শুধু valid সংখ্যাই ৪,৯০১টা, আর invalid-এর তো কোনো শেষই নেই! সব input একটা একটা করে test করা, মানে **Exhaustive Testing**, real project-এ কখনোই সম্ভব না—এত সময় কারো হাতে থাকে না। {click} তাই QA-রা code না দেখে, শুধু requirement পড়ে ৪টা **Black-Box Test Design Technique** use করে: এক নম্বর **Equivalence Partitioning** বা **EP**, দুই নম্বর **Boundary Value Analysis** বা **BVA**, তিন নম্বর Decision Table, আর চার নম্বর State Transition। আজ আমাদের পুরো focus শুরুর দুটোয়—**EP** আর **BVA**, কারণ প্রতিদিনের input field testing-এ এই দুটোই সবচেয়ে বেশি কাজে লাগে।",
  },
  {
    title: "Equivalence Partitioning (EP)",
    text: "চলুন শুরু করি **Equivalence Partitioning** বা **EP** দিয়ে। সহজ কথায়, যে input-গুলো একই behavior দেখাবে, সেগুলোকে একেকটা group বা partition-এ ভাগ করে নিই, আর প্রতিটা group থেকে মাত্র ১টা representative value test করি। কেন ১টা? কারণ একই group-এর একটা value ঠিক চললে, বাকিগুলোও একইভাবে চলার কথা। ধরুন, Registration-এর Password Length rule হলো `8` থেকে `20` characters। {click} এক নম্বর, **Invalid Low** (`8`-এর কম): যেমন `1234` (`4` chars)—app error দেখিয়ে block করবে। {click} দুই নম্বর, **Valid** (`8` থেকে `20`): যেমন `Pass@1234567` (`12` chars)—accept হবে। {click} তিন নম্বর, **Invalid High** (`20`-এর বেশি): যেমন `25` chars—আবার block! মনে রাখবেন, শুধু কমের দিকটা check করলে হবে না, ওপরের invalid class-ও check করতে হয়, নাহলে বড় password-এর bug চোখ এড়িয়ে যাবে। আর EP কিন্তু unordered option-এও চলে—যেমন Payment Method: `bKash`, `Nagad`, `Card`।",
  },
  {
    title: "Boundary Value Analysis (BVA)",
    text: "এবার একটা important প্রশ্ন: EP-তে `12` chars দিয়ে তো Pass পেলাম—তাহলে কি Password field 100% safe? একদম না! এখানেই আসে **Boundary Value Analysis** বা **BVA**। {click} Developer-রা code লেখার সময় প্রায়ই **off-by-one** ভুল করে। ধরুন, `>= 8 && <= 20`-এর বদলে ভুল করে `> 8 && < 20` লিখে ফেলল। তখন মাঝের `12` chars ঠিকই Pass করবে, কিন্তু ঠিক border-এর `8` chars—মানে আমাদের চেনা `Pass@123`—ভেঙে যাবে! মাঝের value দিয়ে test করলে এই bug কখনো ধরা পড়ত না, কিন্তু BVA ঠিক এই edge-এ লুকানো bug এক সেকেন্ডে ধরে ফেলে। {click} আর এই কথাটা Junior QA interview-এর জন্য ভালো করে মনে রাখবেন: BVA চলে **শুধুমাত্র ordered partitions-এ**—যেমন number, amount, length, বা date। Country বা Payment dropdown-এর option-গুলোর কোনো আগে-পরে নেই, তাই ওখানে BVA চলে না, শুধু EP!",
  },
  {
    title: "2-Point বনাম 3-Point BVA (Age 18–60)",
    text: "এখন দেখব BVA করার ২টা standard উপায়—**2-Point** বনাম **3-Point BVA**, আমাদের Age field (`18` থেকে `60` বছর) দিয়ে। {click} **2-Point BVA**-তে প্রতিটা boundary-তে থাকে ২টা value: boundary নিজে, আর ঠিক বাইরের neighbor—মানে `17, 18` এবং `60, 61`। এখানে অনেকেই ভুল করে, তাই খেয়াল করবেন: 2-Point মানে মোট ২টা না, প্রতি border-এ ২টা করে, মোট **৪টা** value! {click} আর **3-Point BVA**-তে প্রতিটা border-এ ভেতরের neighbor-ও যোগ হয়: `17, 18, 19` এবং `59, 60, 61`—মোট **৬টা** value। {click} তাহলে কোনটা use করবেন? Normal field-এ 2-Point-ই যথেষ্ট, কারণ এটা `<` বনাম `<=`-এর ভুল ধরে ফেলে। কিন্তু Payment-এর মতো high-risk field হলে 3-Point use করবেন—developer ভুল করে `==` লিখলেও সেটা ধরা পড়বে, আর টাকার ব্যাপারে এই risk নেওয়া যায় না। Interview-তে Age `18–60` দিয়ে এই দুটো প্রায়ই বের করতে বলে।",
  },
  {
    title: "EP + BVA Combine করার ৩ ধাপ",
    text: "তাহলে real project-এ Nabila কি EP আর BVA আলাদা আলাদা করে চালাবে? একদম না—দুটোকে combine করলেই তৈরি হয় সবচেয়ে smart test suite! {click} **Step 1—EP Map**: আগে requirement পড়ে সব Valid আর Invalid group এঁকে ফেলবেন (`< 18`, `18–60`, `> 60`), যাতে কোনো group বাদ না পড়ে। {click} **Step 2—BVA Edges**: এবার border-গুলোতে 2-Point BVA বসাবেন—`17, 18, 60, 61`। মজার বিষয়টা দেখুন: `17` already Invalid Low, `18` আর `60` Valid, আর `61` Invalid High—মানে এই ৪টা value একাই ৩টা EP partition cover করে ফেলল! {click} **Step 3—Nominal + Clean**: সাথে মাঝের ১টা normal valid value `30` যোগ করবেন, আর duplicate থাকলে বাদ দেবেন, যাতে একই জিনিস দুবার test না হয়। ব্যস, অগুনতি সংখ্যা থেকে কমে মাত্র **৫টা smart value**-তেই full coverage!",
  },
  {
    title: "Real Form-এর ৩টা Input Trap",
    text: 'Walkthrough-এ যাওয়ার আগে real web form-এর ৩টা trap জেনে রাখা দরকার—নাহলে ভালো EP আর BVA করেও আটকে যেতে পারেন। {click} এক নম্বর, **Invalid Isolation**: Valid input একসাথে মেশানো যায়, কিন্তু Invalid value সবসময় আলাদা আলাদা Test Case-এ দেবেন। কেন? ধরুন, এক test-এ Age `17` আর 7-char Password একসাথে দিলেন। তখন Age-এর error-টা Password-এর bug ঢেকে দেবে—একেই বলে **Error Masking**! {click} দুই নম্বর, **Step Size**: টাকা যদি whole BDT হয়, তাহলে `100`-এর আগের neighbor `99`। কিন্তু 2-decimal paisa allowed হলে ঠিক আগের neighbor হবে `99.99`, আর ওপরেরটা `5000.01`! Step size না দেখলে আপনি ভুল boundary test করবেন। {click} তিন নম্বর, **Extra Invalid Classes**: Range-এর বাইরেও কিছু input থাকে—Empty `""`, non-numeric `"abc"`, `0` বা negative `-100`, আর Password-এ `8 spaces`। এগুলো normal group-এ সহজে চোখে পড়ে না, তাই আলাদা করে check করবেন।',
  },
  {
    title: "Walkthrough 1 — Age ও Checkout Amount",
    text: 'চলুন এবার Nabila-র সাথে আমাদের curriculum-এর শুরুর দুটো field—**Age** আর **Checkout Amount**—একটা clean EP + BVA matrix-এ সাজাই। {click} এক নম্বর, Registration-এর Age field (`18` থেকে `60` বছর): EP দেয় `10, 30, 75`; 2-Point BVA দেয় `17, 18, 60, 61`। Combine করে Nabila নিল ৫টা smart value: `17, 18, 30, 60, 61`—সাথে আলাদা invalid check হিসেবে empty `""` আর `"abc"`। {click} দুই নম্বর, Checkout Amount field (`100` থেকে `5000 BDT`): এটা টাকা-পয়সার high-risk field, তাই Nabila এখানে নিল **3-Point BVA**—`99, 100, 101` এবং `4999, 5000, 5001`, সাথে middle valid `1500`। খেয়াল করবেন, field-এর risk দেখেই technique বদলাচ্ছে। {click} সব মিলিয়ে মাত্র ৭টা smart value, সাথে `0` আর `-100` check—আর paisa allowed থাকলে `99.99` আর `5000.01`!',
  },
  {
    title: "Walkthrough 2 — Password Length Test Cases",
    text: 'এবার তিন নম্বর field—Registration-এর **Password Length** (`8` থেকে `20` characters)—দেখি কীভাবে সরাসরি executable Test Case table-এ বসে। {click} `TC-PWD-01` (BVA Lower Invalid): `Pass@12` (`7` chars) → block হবে, আর exact error দেখাবে `"Password must be 8–20 characters"`। মনে রাখবেন, এই error দেখানোটাই এখানে **Pass**! {click} `TC-PWD-02` (BVA Lower Valid): আমাদের চেনা `Pass@123` (ঠিক `8` chars), আর `TC-PWD-03` (EP Nominal): `Pass@1234567` (`12` chars)—দুটোই accept হবে। {click} `TC-PWD-04` (BVA Upper Valid): `20` chars accept হবে, আর `TC-PWD-05` (BVA Upper Invalid): `21` chars block হবে! {click} সাথে `TC-PWD-06` (Extra Invalid): শুধু `8 spaces` দিলেও reject হতে হবে, কারণ length ঠিক থাকলেও এটা আসলে কোনো password না। দেখলেন তো, মাত্র ৬টা Test Case-এই পুরো Password Length rock-solid!',
  },
  {
    title: "ঝালাই (Recap)",
    text: "চলুন আজকের পুরো lesson-টা একবার ঝালাই করে নিই। Nabila-র roller coaster height gate থেকে চারটা মূল কথা মনে রাখবেন। এক, **Equivalence Partitioning**—একই behavior-এর হাজারটা input-কে Valid আর Invalid (কম ও বেশি দুটোই) group-এ ভাগ করে, প্রতিটা group থেকে ১টা value নেবেন। দুই, **Boundary Value Analysis**—off-by-one (`<` বনাম `<=`) bug ধরে ঠিক border-এ, আর BVA চলে শুধু **ordered partitions**-এ। তিন, **2-Point বনাম 3-Point**—2-Point দেয় প্রতি border-এ ২টা করে মোট ৪টা value; high-risk field হলে 3-Point-এ ভেতরের neighbor সহ ৬টা। চার, **Combine + Isolate**—EP আর BVA মিলিয়ে ৫–৭টা smart value নেবেন, আর প্রতিটা Invalid value সবসময় আলাদা Test Case-এ test করবেন, যাতে একটা error আরেকটা bug ঢেকে না দেয়।",
  },
];
