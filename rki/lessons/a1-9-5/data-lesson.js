// Данные урока A1-9.5 (итог модуля A1-9 «Есть и нет»): диалоги, ситуации, текст «Ахмад: мой дом», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-8.4 и слова этого урока; единая формула родительного (после «нет», «много», «мало», «сколько» и предлогов) введена здесь минимальными готовыми моделями; мн. ч. — только готовыми словами; дательный, творительный, будущее время, «не было + Gen» НЕ вводятся.
// Герои (канон docs/rki-geroi): Нодира 21 и Алишер 12 (Самарканд, брат и сестра), Ахмад 22 (Самарканд, студент, квартира рядом с университетом, ходит пешком), Кейт 24 (учительница из Лондона, живёт в Ташкенте), Анна 15 (Ташкент, школьница; рисует, танцует), безымянный продавец, мама Анны.
// Колорит: чай и хлеб гостю и друзьям (docs/rki-geroi/narody/uzbek.md, разд. 6 и 12 «ДА»); магазин, продавец; многоязычие не затронуто. Названий магазинов, улиц и мест нет.
LESSON.dlg=[
 {
  "t": "Диалог 1. Нодира и Алишер дома",
  "l": [
   ["Нодира: ","Алишер, у тебя есть ручка?","Alisher, senda ruchka bormi?","Alisher, do you have a pen?"],
   ["Алишер: ","Нет, у меня нет ручки. А у тебя?","Yoʻq, menda ruchka yoʻq. Senda-chi?","No, I do not have a pen. And you?"],
   ["Нодира: ","У меня есть ручка. Вот, пожалуйста.","Menda ruchka bor. Mana, marhamat.","I have a pen. Here you are."],
   ["Алишер: ","Спасибо! А у тебя есть тетрадь?","Rahmat! Senda daftar bormi?","Thank you! Do you have a notebook?"],
   ["Нодира: ","Да, есть. Вот тетрадь.","Ha, bor. Mana daftar.","Yes, I do. Here is a notebook."]
  ]
 },
 {
  "t": "Диалог 2. Кейт в магазине",
  "l": [
   ["Кейт: ","Здравствуйте! У вас есть молоко?","Assalomu alaykum! Sizda sut bormi?","Hello! Do you have milk?"],
   ["Продавец: ","Да, есть. Сколько молока?","Ha, bor. Qancha sut kerak?","Yes, we do. How much milk?"],
   ["Кейт: ","Один пакет, пожалуйста. А у вас есть сахар?","Bitta paket, marhamat. Sizda shakar bormi?","One bag, please. And do you have sugar?"],
   ["Продавец: ","Нет, у нас нет сахара.","Yoʻq, bizda shakar yoʻq.","No, we do not have sugar."],
   ["Кейт: ","Хорошо. Спасибо!","Yaxshi. Rahmat!","Fine. Thank you!"],
   ["Продавец: ","Пожалуйста!","Marhamat!","You are welcome!"]
  ]
 },
 {
  "t": "Диалог 3. Анна и мама дома",
  "l": [
   ["Анна: ","Мама, у нас есть хлеб?","Oyi, bizda non bormi?","Mum, do we have bread?"],
   ["Мама: ","Да, есть. Хлеб на столе.","Ha, bor. Non stolda.","Yes, we do. The bread is on the table."],
   ["Анна: ","А чай?","Choy-chi?","And tea?"],
   ["Мама: ","Чай на кухне. Вот чашка.","Choy oshxonada. Mana piyola.","The tea is in the kitchen. Here is a cup."],
   ["Анна: ","Спасибо, мама! У меня мало времени. После школы я рисую.","Rahmat, oyi! Menda vaqt kam. Maktabdan keyin rasm chizaman.","Thank you, Mum! I have little time. After school I draw."]
  ]
 }
];
LESSON.sit=[
 {
  "t": "У меня есть…",
  "l": [
   ["— У тебя есть ручка? — Да, у меня есть ручка.","— Senda ruchka bormi? — Ha, menda ruchka bor.","— Do you have a pen? — Yes, I have a pen."],
   ["У Нодиры есть книга. У неё есть лампа. У нас есть чай.","Nodirada kitob bor. Unda chiroq bor. Bizda choy bor.","Nodira has a book. She has a lamp. We have tea."],
   ["У него есть телефон. У вас есть чай? У них есть квартира.","Unda telefon bor. Sizda choy bormi? Ularda kvartira bor.","He has a phone. Do you have tea? They have a flat."]
  ]
 },
 {
  "t": "У меня нет…",
  "l": [
   ["— У тебя есть телевизор? — Нет, у меня нет телевизора.","— Senda televizor bormi? — Yoʻq, menda televizor yoʻq.","— Do you have a TV? — No, I do not have a TV."],
   ["У Алишера нет телефона. У нас нет сахара. В комнате нет окна.","Alisherda telefon yoʻq. Bizda shakar yoʻq. Xonada deraza yoʻq.","Alisher does not have a phone. We have no sugar. There is no window in the room."],
   ["Нет стола, нет книги, нет окна.","Stol yoʻq, kitob yoʻq, deraza yoʻq.","No table, no book, no window."]
  ]
 },
 {
  "t": "Много, мало, сколько",
  "l": [
   ["У меня много друзей. У меня мало времени.","Mening doʻstlarim koʻp. Mening vaqtim kam.","I have many friends. I have little time."],
   ["— Сколько воды? — Много воды. — Сколько хлеба? — Мало хлеба.","— Qancha suv? — Koʻp suv. — Qancha non? — Kam non.","— How much water? — A lot of water. — How much bread? — Little bread."],
   ["У нас много чая и мало сахара. В комнате мало места.","Bizda choy koʻp, shakar kam. Xonada joy kam.","We have a lot of tea and little sugar. There is little space in the room."]
  ]
 },
 {
  "t": "Из, без, для, около, после",
  "l": [
   ["Ахмад из Самарканда. Кейт из Лондона.","Ahmad Samarqanddan. Keyt Londondan.","Ahmad is from Samarkand. Kate is from London."],
   ["Чай без сахара. Чай для гостя.","Shakarsiz choy. Mehmon uchun choy.","Tea without sugar. Tea for a guest."],
   ["Магазин около аптеки. После урока я иду домой.","Doʻkon dorixona yaqinida. Darsdan keyin uyga ketaman.","The shop is near the pharmacy. After the lesson I go home."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Ахмад: мой дом»",
 "s": [
  "Меня зовут Ахмад. Я студент. Я из Самарканда.",
  "Моя квартира около университета. Я хожу в университет пешком.",
  "У меня есть комната. В комнате есть стол, шкаф и диван.",
  "У меня нет телевизора. В комнате мало места, но это хорошо.",
  "У меня мало времени: я учусь. Но у меня много друзей.",
  "Для друзей у меня всегда есть чай и хлеб.",
  "После урока я иду домой. Вечером я пью чай без сахара.",
  "Это мой дом. Здесь мои вещи."
 ],
 "u": [
  "Mening ismim Ahmad. Men yigit talabaman. Men Samarqanddanman.",
  "Mening kvartiram universitet yaqinida. Men universitetga piyoda boraman.",
  "Menda xona bor. Xonada stol, shkaf va divan bor.",
  "Menda televizor yoʻq. Xonada joy kam, lekin bu yaxshi.",
  "Menda vaqt kam: men oʻqiyman. Lekin doʻstlarim koʻp.",
  "Doʻstlarim uchun menda doim choy va non bor.",
  "Darsdan keyin uyga ketaman. Kechqurun shakarsiz choy ichaman.",
  "Bu mening uyim. Bu yerda mening narsalarim."
 ],
 "e": [
  "My name is Ahmad. I am a student. I am from Samarkand.",
  "My flat is near the university. I walk to the university.",
  "I have a room. In the room there are a table, a wardrobe and a sofa.",
  "I do not have a TV. There is little space in the room, but that is good.",
  "I have little time: I study. But I have many friends.",
  "For my friends I always have tea and bread.",
  "After the lesson I go home. In the evening I drink tea without sugar.",
  "This is my home. Here are my things."
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Нодира. Я живу в Самарканде. У меня есть комната. В комнате есть стол, лампа и полка. На полке — книги и альбом. У меня нет телевизора. После урока я читаю и рисую.",
  "uz": "Mening ismim Nodira. Men Samarqandda yashayman. Menda xona bor. Xonada stol, chiroq va tokcha bor. Tokchada kitoblar va albom bor. Menda televizor yoʻq. Darsdan keyin kitob oʻqiyman va rasm chizaman.",
  "en": "My name is Nodira. I live in Samarkand. I have a room. In the room there are a table, a lamp and a shelf. On the shelf there are books and an album. I do not have a TV. After the lesson I read and draw."
 },
 {
  "ru": "Меня зовут Алишер. Мне 12 лет. Это моя сумка. В сумке есть тетрадь, ручка и карандаш. У меня нет альбома. У меня много друзей. После школы я играю в футбол.",
  "uz": "Mening ismim Alisher. Men 12 yoshdaman. Bu mening sumkam. Sumkada daftar, ruchka va qalam bor. Menda albom yoʻq. Doʻstlarim koʻp. Maktabdan keyin futbol oʻynayman.",
  "en": "My name is Alisher. I am 12. This is my bag. In the bag there are a notebook, a pen and a pencil. I do not have an album. I have many friends. After school I play football."
 },
 {
  "ru": "Меня зовут Анна. Мне 15 лет. Я живу в Ташкенте. У меня есть комната. В комнате есть кровать, стол и лампа. У меня нет дивана. У меня мало времени: после школы я рисую и танцую.",
  "uz": "Mening ismim Anna. Men 15 yoshdaman. Men Toshkentda yashayman. Menda xona bor. Xonada karavot, stol va chiroq bor. Menda divan yoʻq. Menda vaqt kam: maktabdan keyin rasm chizaman va raqsga tushaman.",
  "en": "My name is Anna. I am 15. I live in Tashkent. I have a room. In the room there are a bed, a table and a lamp. I do not have a sofa. I have little time: after school I draw and dance."
 }
];
