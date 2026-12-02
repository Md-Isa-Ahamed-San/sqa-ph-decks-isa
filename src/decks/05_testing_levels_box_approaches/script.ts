import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/05_testing_levels_box_approaches/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Hook",
    text: "ধরো, তোমার সামনে একটা Login feature। Developer বলল, \"আমার unit test সব pass।\" কিন্তু browser-এ login কাজ করছে না! তাহলে কী হলো? আসলে test একটা না, অনেক রকম size-এর হয়। কখনো একটা ছোট function দেখি, কখনো পুরো app। আজ আমরা শিখব দুটো জিনিস। এক, **Testing Level**, মানে কত বড় অংশ test করছি। দুই, **Box Approach**, মানে ভেতরের code কতটুকু দেখছি। পুরোটা একটাই Login feature দিয়ে দেখব।",
  },
  {
    title: "৪টা Level",
    text: "Testing Level মানে testing-এর ধাপ। ছোট অংশ থেকে শুরু করে ধীরে ধীরে বড় হই। {click} **Unit**, একটা ছোট function। {click} **Integration**, কয়েকটা part জোড়া লাগিয়ে। {click} **System**, পুরো app। {click} **Acceptance**, client বা user নিজে দেখে। মনে রাখো, Level মানে কত বড় অংশ। ছোট level-এ bug ধরা পড়লে কারণ খোঁজা সহজ।",
  },
  {
    title: "Unit",
    text: "এক নম্বর level, **Unit Testing**। একটা ছোট অংশ, যেমন একটা function, আলাদা করে test করা। বাকি app লাগে না। {click} আমাদের function: `validatePassword`। Rule: কমপক্ষে ৮ character, একটা uppercase letter, একটা number, একটা special character। {click} `Pass@123` দিলে true। `pass@123` দিলে false, কারণ uppercase letter নেই। `Pass@12` দিলে false, কারণ মাত্র সাত character। খালি দিলেও false। {click} এটা usually developer লেখে, code লেখার সাথে সাথে। কিন্তু মনে রাখো, unit test pass মানে পুরো app ঠিক, এমন না।",
  },
  {
    title: "Integration",
    text: "দুই নম্বর level, **Integration Testing**। আলাদা আলাদা part জোড়া লাগার পর তারা ঠিকমতো কথা বলছে কি না, সেটা দেখা। {click} আমাদের flow: Login form থেকে API, তারপর database। {click} ধরো, form পাঠাচ্ছে `pass`, কিন্তু API চাইছে `password`। Form একা ঠিক, API একা ঠিক। দুটোর unit test-ই pass। তবু login fail! এটাই integration bug। {click} Backend ready না থাকলে একটা fake response দিয়ে test করা হয়, এর নাম **stub**। নামটা শুধু জেনে রাখো।",
  },
  {
    title: "System",
    text: "তিন নম্বর level, **System Testing**। সব part জোড়া লাগার পর পুরো app একজন real user-এর মতো শুরু থেকে শেষ পর্যন্ত test করা। এটা QA-র মূল কাজ। {click} Register করি। {click} Login করি, rahim@test.com আর Pass@123। {click} Profile page আসে। {click} পাঁচবার ভুল password দিলে account locked হয়। এখানে আমরা দেখছি, requirement-এ যা লেখা, app ঠিক তাই করছে কি না।",
  },
  {
    title: "Acceptance (UAT)",
    text: "চার নম্বর level, **Acceptance Testing**, short-এ UAT। এখানে প্রশ্ন বদলে যায়। {click} System test জিজ্ঞেস করে: \"ঠিকমতো বানানো হয়েছে?\" {click} UAT জিজ্ঞেস করে: \"আমরা যা চেয়েছিলাম, এটাই কি?\" Client নিজে test করে। ধরো, সে বলল, \"Lock message আমার customer-এর কাছে বেশি কঠিন লাগছে।\" এটা bug না। কারণ requirement-এ এটা ভুল ছিল না, সে নতুন কিছু চাইছে। এর নাম **change request**। Client খুশি হয়ে লিখে approval দিলে তাকে **sign-off** বলে।",
  },
  {
    title: "৩টা Box",
    text: "এতক্ষণ Level দেখলাম। এবার দুই নম্বর কথা, **Box Approach**। এটা বলে, আমি ভেতরের code কতটুকু দেখছি। তিনটা box। {click} **Black box**: ভেতর কিছুই দেখি না। শুধু input দিই, output দেখি। {click} **White box**: ভেতরের code পুরো দেখি। {click} **Grey box**: ভেতরের কিছুটা জানি, যেমন database। মনে রাখো, Box মানে ভেতর কতটুকু দেখছি। Manual না automation, সেটা এখানে কোনো matter করে না।",
  },
  {
    title: "Black box",
    text: "**Black box**। Tester code দেখে না। শুধু screen দেখে। {click} rahim@test.com আর Pass@123 দিলাম, Profile এলো। {click} ভুল password দিলাম, error message এলো। {click} পাঁচবার ভুলের পর locked। User-ও তো code দেখে না, সেও শুধু input দেয় আর result দেখে। তাই System আর Acceptance level-এ বেশিরভাগ test এভাবেই হয়। আর এখানে programming না জানলেও চলে।",
  },
  {
    title: "White box",
    text: "**White box**। Code পড়ে test বানানো হয়। এটা মূলত developer করে। {click} এই ছোট code দেখো। এক নম্বর `if`, পাঁচবার ভুল হলে \"LOCKED\"। দুই নম্বর `if`, credentials ভুল হলে \"INVALID\"। নইলে \"SUCCESS\"। {click} আমরা তিনটা test বানাই। এক, পাঁচবার ভুল, expected LOCKED। দুই, ভুল password, expected INVALID। তিন, সঠিক password, expected SUCCESS। {click} এখন code-এর প্রতিটা line আর প্রতিটা `if`-এর দুই দিকই চলল। একে বলে **coverage**, মানে কত code test-এ চলেছে। মনে রাখো, coverage 100% মানে bug নেই, এমন না। শুধু বোঝায় code চলেছে।",
  },
  {
    title: "Grey box",
    text: "**Grey box**। ভেতরের কিছুটা জানি, আর সেটা কাজে লাগাই। {click} UI-তে পাঁচবার ভুল password দিলাম। {click} তারপর database খুলে দেখলাম, `failed_attempts` কি 5 হয়েছে? {click} screen-এর message আর database-এর data মিলে গেল কি না, এটাই grey box-এর কাজ। এখানে আমরা পুরো code পড়িনি, কিন্তু ভেতরের একটা দিক দেখেছি। শুধু Postman use করলেই grey box হয় না। কতটুকু ভেতর জানি, সেটাই আসল।",
  },
  {
    title: "Level × Box",
    text: "এবার দুটো জিনিস জোড়া লাগাই। {click} Unit level, usually developer, আর বেশিরভাগ white box। {click} Integration level, developer আর QA, আর বেশিরভাগ grey box। {click} System level, QA, আর বেশিরভাগ black box। {click} Acceptance level, client, আর black box। এটা general trend, strict rule না, team ভেদে একটু বদলাতে পারে। ছোট scope হলে ভেতরের দিকে, বড় scope হলে user-এর চোখে।",
  },
  {
    title: "চারটা Key Rule",
    text: "চারটা rule মনে রাখো। {click} এক: Level মানে কত বড় অংশ। Box মানে ভেতর কতটুকু দেখছি। দুটো আলাদা কথা। {click} দুই: Unit test pass মানে app ঠিক, এমন না। জোড়ার সমস্যা থাকতে পারে। {click} তিন: Requirement-এ ছিল কিন্তু ভুল কাজ করছে, এটা bug। Requirement-এ ছিল না, নতুন চাওয়া, এটা change request। {click} চার: Performance, security, regression, এগুলো Level না, এগুলো Testing Type। এগুলো আমরা আলাদা করে শিখব।",
  },
  {
    title: "ঝালাই",
    text: "চলো একবার ঝালাই করি। চারটা Level: Unit, Integration, System আর Acceptance। ছোট অংশ থেকে বড় অংশ। তিনটা Box: Black, White আর Grey। ভেতর কতটুকু দেখছি, তার ওপর। আর একটাই Login feature দিয়ে আমরা সবকিছু দেখলাম: function, API আর database জোড়া, পুরো browser flow, আর client-এর sign-off।",
  },
];
