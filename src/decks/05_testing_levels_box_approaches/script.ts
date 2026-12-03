import type { ScriptSlide } from "~/lib/script";

// Locked script, source: briefs/05_testing_levels_box_approaches/LOCKED_SCRIPT.md
export const script: ScriptSlide[] = [
  {
    title: "Hook",
    text: "আচ্ছা ধরুন, আপনার সামনে একটা Login feature। Developer বলল, \"আমার unit test সব pass।\" কিন্তু browser-এ login কাজ করছে না! তাহলে কী হলো? আসলে test একটা না, অনেক রকম size-এর হয়। কখনো আমরা একটা ছোট function দেখি, কখনো পুরো app। আজ আমরা দুটো জিনিস শিখব। এক, **Testing Level**, মানে কত বড় অংশ test করছি। দুই, **Box Approach**, মানে ভেতরের code কতটুকু দেখছি। আর পুরোটা আমরা একটাই Login feature দিয়ে দেখব, যাতে সব কিছু একই জায়গায় পাশাপাশি compare করতে পারেন।",
  },
  {
    title: "৪টা Level",
    text: "Testing Level মানে testing-এর ধাপ। আমরা ছোট অংশ থেকে শুরু করে ধীরে ধীরে বড় অংশে যাই। {click} **Unit**, একটা ছোট function। {click} **Integration**, কয়েকটা part জোড়া লাগিয়ে। {click} **System**, পুরো app। {click} **Acceptance**, client বা user নিজে দেখে। মনে রাখবেন, Level মানে কত বড় অংশ test করছি। আর ছোট থেকে শুরু করার একটা কারণ আছে। ছোট level-এ bug ধরা পড়লে কারণ খোঁজা সহজ, কারণ দেখার জায়গা কম। পুরো app-এ গিয়ে bug পেলে, কোন part-এ problem সেটা বের করতেই অনেক সময় চলে যায়।",
  },
  {
    title: "Unit",
    text: "এক নম্বর level, **Unit Testing**। একটা ছোট অংশ, যেমন একটা function, আলাদা করে test করা। এর জন্য বাকি app লাগে না। {click} আমাদের function: `validatePassword`। এর Rule হলো: কমপক্ষে ৮ character, একটা uppercase letter, একটা number, আর একটা special character। {click} `Pass@123` দিলে true। `pass@123` দিলে false, কারণ uppercase letter নেই। `Pass@12` দিলে false, কারণ মাত্র সাতটা character। খালি দিলেও false। {click} এই test usually developer নিজেই লেখে, code লেখার সাথে সাথে। কিন্তু খেয়াল করবেন, unit test pass মানেই পুরো app ঠিক, এমন না। শুরুর গল্পটাই দেখুন, unit test সব pass, তবু login কাজ করছে না।",
  },
  {
    title: "Integration",
    text: "দুই নম্বর level, **Integration Testing**। আলাদা আলাদা part জোড়া লাগার পর, তারা নিজেদের মধ্যে ঠিকমতো কথা বলছে কি না, সেটা দেখা। {click} আমাদের flow: Login form থেকে API, তারপর database। {click} ধরুন, form পাঠাচ্ছে `pass`, কিন্তু API চাইছে `password`। Form একা ঠিক, API একা ঠিক, দুটোর unit test-ই pass। তবু login fail! এটাই integration bug, আর এই কারণেই শুধু unit test দিয়ে কাজ চলে না। {click} অনেক সময় Backend তখনো ready থাকে না। তখন একটা fake response দিয়ে test করা হয়, এর নাম **stub**। এতে Backend-এর জন্য বসে থাকতে হয় না। আপাতত শুধু নামটা জেনে রাখলেই হবে।",
  },
  {
    title: "System",
    text: "তিন নম্বর level, **System Testing**। সব part জোড়া লাগার পর পুরো app-টা একজন real user-এর মতো শুরু থেকে শেষ পর্যন্ত test করা। এটাই QA-র মূল কাজ। {click} প্রথমে Register করি। {click} তারপর Login করি, rahim@test.com আর Pass@123 দিয়ে। {click} Profile page আসে। {click} আর পাঁচবার ভুল password দিলে account locked হয়ে যায়। খেয়াল করবেন, এখানে আমরা আলাদা আলাদা part দেখছি না। আমরা দেখছি, requirement-এ যা লেখা আছে, পুরো app ঠিক তাই করছে কি না।",
  },
  {
    title: "Acceptance (UAT)",
    text: "চার নম্বর level, **Acceptance Testing**, short-এ UAT। এখানে এসে প্রশ্নটাই বদলে যায়। {click} System test জিজ্ঞেস করে: \"ঠিকমতো বানানো হয়েছে?\" {click} আর UAT জিজ্ঞেস করে: \"আমরা যা চেয়েছিলাম, এটাই কি?\" এখানে Client নিজে test করে। {click} ধরুন, client বলল, \"Lock message আমার customer-এর কাছে বেশি কঠিন লাগছে।\" এটা কিন্তু bug না। কেন? কারণ requirement অনুযায়ী এটা ভুল ছিল না, client এখন নতুন কিছু চাইছে। এর নাম **change request**। bug আর change request আলাদা করে না বুঝলে মনে হবে team ভুল করেছে, অথচ আসলে চাওয়াটাই নতুন। আর সব দেখে Client খুশি হয়ে লিখে approval দিলে, তাকে বলে **sign-off**।",
  },
  {
    title: "৩টা Box",
    text: "এতক্ষণ আমরা Level দেখলাম। এবার দুই নম্বর কথা, **Box Approach**। এটা বলে, test করার সময় আমি ভেতরের code কতটুকু দেখছি। Box তিনটা। {click} **Black box**: ভেতরের কিছুই দেখি না। শুধু input দিই, output দেখি। {click} **White box**: ভেতরের code পুরোটা দেখি। {click} **Grey box**: ভেতরের কিছুটা জানি, যেমন database। মনে রাখবেন, Box মানে ভেতর কতটুকু দেখছি। Test manual-এ হচ্ছে নাকি automation-এ, সেটা এখানে কোনো matter করে না। অনেকে এই দুটো গুলিয়ে ফেলে, তাই আলাদা করে বললাম।",
  },
  {
    title: "Black box",
    text: "প্রথমে **Black box**। এখানে Tester code দেখে না, শুধু screen দেখে। {click} rahim@test.com আর Pass@123 দিলাম, Profile এলো। {click} ভুল password দিলাম, error message এলো। {click} পাঁচবার ভুলের পর account locked। এবার একটু ভাবুন, user-ও তো code দেখে না। সেও শুধু input দেয় আর result দেখে। তাই System আর Acceptance level-এ বেশিরভাগ test এভাবেই হয়, কারণ আমরা app-টা user-এর চোখে দেখতে চাই। আর এখানে programming না জানলেও চলে।",
  },
  {
    title: "White box",
    text: "এবার **White box**। এখানে code পড়ে test বানানো হয়, আর এটা মূলত developer করে। {click} এই ছোট code-টা দেখুন। এক নম্বর `if`: পাঁচবার ভুল হলে \"LOCKED\"। দুই নম্বর `if`: credentials ভুল হলে \"INVALID\"। আর নইলে \"SUCCESS\"। {click} তাহলে আমরা তিনটা test বানাই। এক, পাঁচবার ভুল, expected LOCKED। দুই, ভুল password, expected INVALID। তিন, ঠিক password, expected SUCCESS। {click} এখন code-এর প্রতিটা line আর প্রতিটা `if`-এর দুই দিকই চলল। একে বলে **coverage**, মানে কতটুকু code test-এর সময় চলেছে। কিন্তু মনে রাখবেন, coverage 100% মানেই bug নেই, এমন না। এটা শুধু বোঝায়, code-টা চলেছে।",
  },
  {
    title: "Grey box",
    text: "এবার **Grey box**। এখানে ভেতরের কিছুটা জানি, আর সেটা test-এ কাজে লাগাই। {click} ধরুন, UI-তে পাঁচবার ভুল password দিলাম। {click} তারপর database খুলে দেখলাম, `failed_attempts` কি 5 হয়েছে? {click} Screen-এর message আর database-এর data মিলছে কি না, এটাই grey box-এর কাজ। না মিললে বুঝবেন, screen যা দেখাচ্ছে, ভেতরে আসলে তা হচ্ছে না। খেয়াল করবেন, এখানে আমরা পুরো code পড়িনি, কিন্তু ভেতরের একটা দিক দেখেছি। আর শুধু Postman use করলেই সেটা grey box হয়ে যায় না। ভেতরটা কতটুকু জানি, সেটাই আসল।",
  },
  {
    title: "Level × Box",
    text: "এবার দুটো জিনিস জোড়া লাগাই, Level আর Box। {click} Unit level-এ test করে usually developer, আর বেশিরভাগ white box। {click} Integration level-এ developer আর QA দুজনেই, আর বেশিরভাগ grey box। {click} System level-এ QA, আর বেশিরভাগ black box। {click} Acceptance level-এ client, আর black box। মনে রাখবেন, এটা একটা general trend, strict rule না। Team ভেদে একটু বদলাতে পারে। Pattern-টা হলো, scope ছোট হলে আমরা ভেতরের দিকে তাকাই, scope বড় হলে user-এর চোখে দেখি।",
  },
  {
    title: "চারটা Key Rule",
    text: "এবার চারটা rule, যেগুলো মাথায় একদম clear থাকা দরকার। {click} এক: Level মানে কত বড় অংশ। Box মানে ভেতর কতটুকু দেখছি। দুটো আলাদা কথা, তাই একটার জায়গায় আরেকটা বলবেন না। {click} দুই: Unit test pass মানেই app ঠিক, এমন না। Part-গুলো জোড়া লাগাতে গিয়ে সমস্যা থাকতে পারে, ঠিক যেমন `pass` আর `password`-এর ঘটনায় দেখলাম। {click} তিন: Requirement-এ ছিল কিন্তু ভুল কাজ করছে, এটা bug। Requirement-এ ছিল না, নতুন চাওয়া, এটা change request। এটা গুলিয়ে ফেললে, যেটা bug-ই না, সেটাকেও bug বলে report করে ফেলবেন। {click} চার: Performance, security, regression, এগুলো Level না, এগুলো Testing Type। এগুলো আমরা আলাদা করে শিখব।",
  },
  {
    title: "ঝালাই",
    text: "চলুন, একবার ঝালাই করে নিই। চারটা Level: Unit, Integration, System আর Acceptance, ছোট অংশ থেকে বড় অংশ। তিনটা Box: Black, White আর Grey, ভেতর কতটুকু দেখছি তার ওপর। আর একটাই Login feature দিয়ে আমরা সবকিছু দেখলাম: function, API আর database-এর জোড়া, পুরো browser flow, আর client-এর sign-off।",
  },
];
