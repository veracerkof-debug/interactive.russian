// Данные урока A2-7.2 «Чем? Ручкой, ножом» (модуль A2-7 «С кем? Чем?»): диалоги, ситуации, текст «Праздник», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-6.5 и слова этого урока. Единая формула модуля (дословно в теории): «С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.»
// Здесь только творительный падеж «чем?» (инструмент, средство, транспорт) неодушевлённых слов ед. ч. без предлога; «с чем?» — только готовые «чай с сахаром, кофе с молоком, чай с лимоном» (A1-10). «Работать кем», «над/под», «интересоваться» — НЕ здесь.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог, рисует дома), Алишер 12 (её брат, школьник, фотографирует телефоном), Ахмад 22 (Самарканд, друг Нодиры, любит путешествия и фотографию), Анна 15 (Ташкент, рисует), Кейт 24 (Лондон → Ташкент, учительница английского), Мария 23 (Ташкент, студентка-экономист), Данил 6 (Ташкент, рисует машины). Безымянные: мама, учительница.
// Колорит: рисует карандашом (Нодира, Анна, Данил), фотографирует телефоном (Алишер, Ахмад), поезд из Ташкента в Самарканд; хлеб в узбекской семье ножом не режут — режут торт, сыр, мясо, яблоко [А, uzbekistan-obshchee.md, раздел 9].
{const ST=LESSON._ST;
LESSON.dlg=[
 {
  "t": "Диалог 1. На уроке",
  "l": [
   ["Учительница: ","Алишер, чем ты пишешь?","Alisher, nima bilan yozyapsan?","Alisher, what are you writing with?"],
   ["Алишер: ","Я пишу ручкой.","Men ruchka bilan yozyapman.","I am writing with a pen."],
   ["Учительница: ","А чем ты рисуешь?","Chizishni-chi? Nima bilan chizasan?","And what do you draw with?"],
   ["Алишер: ","Я рисую карандашом.","Men qalam bilan chizaman.","I draw with a pencil."],
   ["Учительница: ","Хорошо! Пиши ручкой, пожалуйста.","Yaxshi! Iltimos, ruchka bilan yoz.","Good! Write with a pen, please."]
  ]
 },
 {
  "t": "Диалог 2. В кафе",
  "l": [
   ["Кейт: ","Мария, что ты хочешь? Суп?","Mariya, sen nima xohlaysan? Shoʻrvami?","Maria, what do you want? Soup?"],
   ["Мария: ","Да, суп и чай. А ты?","Ha, shoʻrva va choy. Sen-chi?","Yes, soup and tea. And you?"],
   ["Кейт: ","Салат и чай. Чай с лимоном.","Salat va choy. Limonli choy.","Salad and tea. Tea with lemon."],
   ["Мария: ","А я с сахаром. Суп я ем ложкой.","Men esa shakarli. Shoʻrvani qoshiq bilan yeyman.","And I take it with sugar. I eat soup with a spoon."],
   ["Кейт: ","А салат я ем вилкой.","Salatni esa vilka bilan yeyman.","And I eat salad with a fork."]
  ]
 },
 {
  "t": "Диалог 3. Завтра в Ташкент",
  "l": [
   ["Нодира: ","Ахмад, ты едешь завтра в Ташкент?","Ahmad, sen ertaga Toshkentga ketyapsanmi?","Ahmad, are you going to Tashkent tomorrow?"],
   ["Ахмад: ","Да. Я люблю ездить поездом. А ты?","Ha. Men poyezd bilan sayohat qilishni yaxshi koʻraman. Sen-chi?","Yes. I like to go by train. And you?"],
   ["Нодира: ","Я еду автобусом. Мне удобно.","Men avtobus bilan ketaman. Menga qulay.","I go by bus. It is convenient for me."],
   ["Ахмад: ","В Ташкенте я фотографирую город телефоном.","Toshkentda shaharni telefon bilan suratga olaman.","In Tashkent I photograph the city with my phone."],
   ["Нодира: ","А я рисую карандашом.","Men esa qalam bilan chizaman.","And I draw with a pencil."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=ST(r[0])}));
}
LESSON.sit=[
 {
  "t": "Чем пишу? Чем рисую?",
  "l": [
   ["Я пишу ручкой. Алишер пишет письмо ручкой. Анна пишет карандашом.","Men ruchka bilan yozaman. Alisher xatni ruchka bilan yozadi. Anna qalam bilan yozadi.","I write with a pen. Alisher writes a letter with a pen. Anna writes with a pencil."],
   ["Данил рисует машину карандашом. Нодира рисует дом карандашом.","Danil mashinani qalam bilan chizadi. Nodira uyni qalam bilan chizadi.","Danil draws a car with a pencil. Nodira draws a house with a pencil."]
  ]
 },
 {
  "t": "Чем ем? Чем режу? Чем открываю?",
  "l": [
   ["Мы едим суп ложкой. Кейт ест салат вилкой. Мария ест торт вилкой.","Biz shoʻrvani qoshiq bilan yeymiz. Keyt salatni vilka bilan yeydi. Mariya tortni vilka bilan yeydi.","We eat soup with a spoon. Kate eats salad with a fork. Maria eats cake with a fork."],
   ["Нодира режет торт ножом. Мама режет сыр ножом. Я открываю дверь ключом.","Nodira tortni pichoq bilan kesadi. Onam pishloqni pichoq bilan kesadi. Men eshikni kalit bilan ochaman.","Nodira cuts the cake with a knife. Mother cuts cheese with a knife. I open the door with a key."]
  ]
 },
 {
  "t": "Чем еду? Чем фотографирую?",
  "l": [
   ["Мы едем в город автобусом. Ахмад любит ездить поездом. Кейт хочет лететь в Лондон самолётом.","Biz avtobus bilan shaharga ketyapmiz. Ahmad poyezd bilan sayohat qilishni yaxshi koʻradi. Keyt Londonga samolyot bilan uchmoqchi.","We go to the city by bus. Ahmad likes to go by train. Kate wants to fly to London by plane."],
   ["Алишер фотографирует телефоном. Ахмад фотографирует город телефоном.","Alisher telefon bilan suratga oladi. Ahmad shaharni telefon bilan suratga oladi.","Alisher takes photos with his phone. Ahmad photographs the city with his phone."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Праздник»",
 "s": [
  "Меня зовут Нодира. Сегодня воскресенье, я дома.",
  "У нас праздник. Мама режет торт ножом.",
  "Алишер пишет открытку бабушке ручкой.",
  "Мы едим торт вилкой.",
  "Потом мы едем к бабушке автобусом.",
  "Я фотографирую телефоном."
 ],
 "u": [
  "Mening ismim Nodira. Bugun yakshanba, men uydaman.",
  "Bizda bayram. Onam tortni pichoq bilan kesadi.",
  "Alisher buvisiga otkritkani ruchka bilan yozadi.",
  "Biz tortni vilka bilan yeymiz.",
  "Keyin biz buvimnikiga avtobus bilan ketamiz.",
  "Men telefon bilan suratga olaman."
 ],
 "e": [
  "My name is Nodira. Today is Sunday, I am at home.",
  "We have a celebration. Mother cuts the cake with a knife.",
  "Alisher writes a card to his grandmother with a pen.",
  "We eat the cake with forks.",
  "Then we go to our grandmother by bus.",
  "I take photos with my phone."
 ]
};
LESSON.models=[
 {
  "ru": "Ручка — ручкой: Я пишу ручкой. Ложка — ложкой: Мы едим суп ложкой.",
  "uz": "Ruchka — ruchka bilan: Men ruchka bilan yozaman. Qoshiq — qoshiq bilan: Biz shoʻrvani qoshiq bilan yeymiz.",
  "en": "A pen — with a pen: I write with a pen. A spoon — with a spoon: We eat soup with a spoon."
 },
 {
  "ru": "Нож — ножом: Нодира режет торт ножом. Ключ — ключом: Я открываю дверь ключом.",
  "uz": "Pichoq — pichoq bilan: Nodira tortni pichoq bilan kesadi. Kalit — kalit bilan: Men eshikni kalit bilan ochaman.",
  "en": "A knife — with a knife: Nodira cuts the cake with a knife. A key — with a key: I open the door with a key."
 },
 {
  "ru": "Поезд — поездом: Ахмад едет в Самарканд поездом. Чай с сахаром: с чем? — с + творительный.",
  "uz": "Poyezd — poyezd bilan: Ahmad poyezd bilan Samarqandga ketyapti. Shakarli choy: с чем? — «с» + shu shakl: с сахаром.",
  "en": "A train — by train: Ahmad goes to Samarkand by train. Tea with sugar: с чем? — «с» + the same form: с сахаром."
 }
];
