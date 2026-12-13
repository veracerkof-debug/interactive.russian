// Данные урока A1-5.6 (итог модуля A1-5): диалоги, ситуации, текст, формула «рубль / рубля / рублей», глаголы, образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-5.3 и слова этого урока. Числа 1–100 — A1-3.5; формула «1 / 2–4 / 5+» там же («год / года / лет»).
// Герои (канон docs/rki-geroi): Ахмад 22 (Самарканд, студент), Нодира 21 (Самарканд, студентка). Цены в рублях — только в сцене «в России» без героев (безымянные покупатели): в Узбекистане деньги — сум.
// Колорит: «Marhamat!» / «Rahmat!» (бытовые слова узбекского, база uzbek.md [Б]); хлеб (non) не бросают и не кладут вверх дном (uzbek.md [А]).
LESSON.dlg=[
 {
  "t": "Диалог 1. На базаре в Самарканде",
  "l": [
   ["— ","Здравствуйте! Что вы хотите?","Assalomu alaykum! Nima xohlaysiz?","Hello! What do you want?"],
   ["— ","Здравствуйте! Я хочу хлеб, пожалуйста.","Assalomu alaykum! Men non xohlayman, iltimos.","Hello! I want bread, please."],
   ["— ","Пожалуйста! Вот хлеб.","Marhamat! Mana non.","Here you are! Here is the bread."],
   ["— ","Ахмад, это дорого?","Ahmad, bu qimmatmi?","Ahmad, is it expensive?"],
   ["— ","Нет, это не дорого. Это дёшево!","Yoʻq, bu qimmat emas. Bu arzon!","No, it is not expensive. It is cheap!"],
   ["— ","Где касса? Я плачу.","Kassa qayerda? Men toʻlayman.","Where is the cash desk? I am paying."],
   ["— ","Вот касса. Спасибо!","Mana kassa. Rahmat!","Here is the cash desk. Thank you!"]
  ]
 },
 {
  "t": "Диалог 2. В магазине в России",
  "l": [
   ["— ","Здравствуйте! Сколько стоит чай?","Assalomu alaykum! Choy qancha turadi?","Hello! How much is the tea?"],
   ["— ","Чай стоит двадцать один рубль.","Choy 21 rubl turadi.","The tea costs 21 roubles."],
   ["— ","А сколько стоят цветы?","Gullar qancha turadi?","And how much are the flowers?"],
   ["— ","Цветы стоят сто рублей.","Gullar 100 rubl turadi.","The flowers cost 100 roubles."],
   ["— ","Это дорого! Я покупаю чай и хлеб. Сколько стоит хлеб?","Bu qimmat! Men choy va non sotib olaman. Non qancha turadi?","That is expensive! I am buying tea and bread. How much is the bread?"],
   ["— ","Хлеб стоит тридцать два рубля.","Non 32 rubl turadi.","The bread costs 32 roubles."]
  ]
 },
 {
  "t": "Диалог 3. На кассе",
  "l": [
   ["— ","Здравствуйте! Чай и хлеб — пятьдесят три рубля.","Assalomu alaykum! Choy va non — 53 rubl.","Hello! Tea and bread — 53 roubles."],
   ["— ","Вот сто рублей.","Mana 100 rubl.","Here are 100 roubles."],
   ["— ","Вот сдача и чек. Сорок семь рублей.","Mana qaytim va chek. 47 rubl.","Here are your change and the receipt. 47 roubles."],
   ["— ","Спасибо! До свидания!","Rahmat! Xayr!","Thank you! Goodbye!"],
   ["— ","Пожалуйста! До свидания!","Marhamat! Xayr!","You are welcome! Goodbye!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Сколько стоит?",
  "l": [
   ["Хлеб стоит сорок пять рублей. Чай стоит двадцать два рубля.","Non 45 rubl turadi. Choy 22 rubl turadi.","The bread costs 45 roubles. The tea costs 22 roubles."],
   ["Пакет стоит три рубля. Сыр стоит сто рублей.","Paket 3 rubl turadi. Pishloq 100 rubl turadi.","A bag costs 3 roubles. The cheese costs 100 roubles."]
  ]
 },
 {
  "t": "Дорого или дёшево?",
  "l": [
   ["Сыр — сто рублей. Это дорого. Пакет — три рубля. Это дёшево.","Pishloq — 100 rubl. Bu qimmat. Paket — 3 rubl. Bu arzon.","Cheese — 100 roubles. It is expensive. A bag — 3 roubles. It is cheap."],
   ["Это не дорого. Это дёшево! Это не дёшево. Это дорого!","Bu qimmat emas. Bu arzon! Bu arzon emas. Bu qimmat!","It is not expensive. It is cheap! It is not cheap. It is expensive!"]
  ]
 },
 {
  "t": "Я плачу",
  "l": [
   ["Я плачу пятьдесят рублей. Ты платишь двадцать рублей.","Men 50 rubl toʻlayman. Sen 20 rubl toʻlaysan.","I pay 50 roubles. You pay 20 roubles."],
   ["Покупатель платит сто рублей. Мы платим в кассе.","Xaridor 100 rubl toʻlaydi. Biz kassada toʻlaymiz.","The customer pays 100 roubles. We pay at the cash desk."]
  ]
 },
 {
  "t": "Касса, чек, сдача",
  "l": [
   ["Я вижу кассу и кассира. Кассир знает цену.","Men kassani va kassirni koʻryapman. Kassir narxni biladi.","I see the cash desk and the cashier. The cashier knows the price."],
   ["Вот чек. Вот сдача. Вот кошелёк. Ещё чай, пожалуйста! Здесь скидка.","Mana chek. Mana qaytim. Mana hamyon. Yana choy, iltimos! Bu yerda chegirma.","Here is the receipt. Here is the change. Here is the wallet. More tea, please! There is a discount here."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Ахмад на базаре»",
 "s": [
  "Меня зовут Ахмад. Сегодня я на базаре в Самарканде.",
  "Здесь Нодира. Я вижу продавца и Нодиру.",
  "Продавец знает Нодиру. Он спрашивает: «Что вы хотите?»",
  "Я покупаю хлеб. Это не дорого. Это дёшево.",
  "Нодира платит. Я говорю: «Спасибо!»"
 ],
 "u": [
  "Mening ismim Ahmad. Bugun men Samarqanddagi bozordaman.",
  "Bu yerda Nodira bor. Men sotuvchini va Nodirani koʻryapman.",
  "Sotuvchi Nodirani taniydi. U soʻraydi: «Nima xohlaysiz?»",
  "Men non sotib olaman. Bu qimmat emas. Bu arzon.",
  "Nodira toʻlaydi. Men aytaman: «Rahmat!»"
 ],
 "e": [
  "My name is Ahmad. Today I am at the market in Samarkand.",
  "Nodira is here. I see the seller and Nodira.",
  "The seller knows Nodira. He asks: «What do you want?»",
  "I buy bread. It is not expensive. It is cheap.",
  "Nodira pays. I say: «Thank you!»"
 ]
};
// глаголы: [инфинитив, [я, ты, он, мы, вы, они]]
LESSON.verbs=[
 ["платить",["плачу","платишь","платит","платим","платите","платят"]],
 ["покупать",["покупаю","покупаешь","покупает","покупаем","покупаете","покупают"]],
 ["видеть",["вижу","видишь","видит","видим","видите","видят"]],
 ["знать",["знаю","знаешь","знает","знаем","знаете","знают"]],
 ["ждать",["жду","ждёшь","ждёт","ждём","ждёте","ждут"]],
 ["спрашивать",["спрашиваю","спрашиваешь","спрашивает","спрашиваем","спрашиваете","спрашивают"]]
];
LESSON.models=[
 {
  "ru": "Меня зовут Ахмад. Я студент. Я на базаре. Я покупаю хлеб. Это не дорого. Я плачу.",
  "uz": "Mening ismim Ahmad. Men talabaman. Men bozordaman. Men non sotib olaman. Bu qimmat emas. Men toʻlayman.",
  "en": "My name is Ahmad. I am a student. I am at the market. I buy bread. It is not expensive. I pay."
 },
 {
  "ru": "Меня зовут Нодира. Я в магазине. Я вижу кассу и кассира. Я покупаю чай. Я плачу. Вот чек и сдача.",
  "uz": "Mening ismim Nodira. Men doʻkondaman. Men kassani va kassirni koʻryapman. Men choy sotib olaman. Men toʻlayman. Mana chek va qaytim.",
  "en": "My name is Nodira. I am in a shop. I see the cash desk and the cashier. I buy tea. I pay. Here are the receipt and the change."
 },
 {
  "ru": "Я в магазине в России. Чай стоит двадцать один рубль. Хлеб стоит тридцать два рубля. Я плачу сто рублей. Вот сдача и чек.",
  "uz": "Men Rossiyadagi doʻkondaman. Choy 21 rubl turadi. Non 32 rubl turadi. Men 100 rubl toʻlayman. Mana qaytim va chek.",
  "en": "I am in a shop in Russia. The tea costs 21 roubles. The bread costs 32 roubles. I pay 100 roubles. Here are the change and the receipt."
 }
];
