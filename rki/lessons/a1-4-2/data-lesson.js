// Данные урока A1-4.2: диалоги, ситуации, текст, таблицы окончаний, модели. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Правила: русский текст — без знаков ударения (знак ставится при показе по словарю урока, LESSON.stress.extra). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0, A1-1.1–1.5, A1-2.1–2.8, A1-3.1–3.6 и слова словаря этого урока. Формы «где?» (в музее, в лесу, в Москве, в кафе) вводятся как готовые модели по группам слов; падежи как теория не вводятся.
// Числа в тексте — цифрами. Модель «в / на + слово» известна из A1-4.1 (здесь только повторена словами A1-1: в доме, в школе, в городе, в парке).
LESSON.LL=1;
LESSON.dlg=[
 {t:"Диалог 1. Где ты?",l:[
  ["— ","Привет, Анна! Где ты?","Salom, Anna! Sen qayerdasan?","Hi, Anna! Where are you?"],
  ["— ","Привет, Ахмад! Я в музее. А ты где?","Salom, Ahmad! Men muzeydaman. Sen-chi, qayerdasan?","Hi, Ahmad! I am in the museum. And where are you?"],
  ["— ","Я в кафе. Здесь хорошо.","Men kafedaman. Bu yerda yaxshi.","I am in a café. It is good here."],
  ["— ","А мой друг в трамвае.","Mening doʻstim esa tramvayda.","And my friend is in the tram."]]},
 {t:"Диалог 2. Москва, Ташкент, Лондон",l:[
  ["— ","Кейт, ты в Москве?","Keyt, sen Moskvadamisan?","Kate, are you in Moscow?"],
  ["— ","Нет, я не в Москве. Я в Ташкенте. Мои родители в Лондоне.","Yoʻq, men Moskvada emasman. Men Toshkentdaman. Ota-onam Londonda.","No, I am not in Moscow. I am in Tashkent. My parents are in London."],
  ["— ","А Нодира где?","Nodira-chi, qayerda?","And where is Nodira?"],
  ["— ","Она в Самарканде. Алишер тоже в Самарканде.","U Samarqandda. Alisher ham Samarqandda.","She is in Samarkand. Alisher is in Samarkand too."]]},
 {t:"Диалог 3. Где мой словарь?",l:[
  ["— ","Алишер, где мой словарь?","Alisher, mening lugʻatim qayerda?","Alisher, where is my dictionary?"],
  ["— ","Он в шкафу.","U shkafda.","It is in the wardrobe."],
  ["— ","А где Ахмад?","Ahmad-chi, qayerda?","And where is Ahmad?"],
  ["— ","Он в лесу. Папа на мосту, а мама на берегу.","U oʻrmonda. Dadam koʻprikda, onam esa qirgʻoqda.","He is in the forest. Dad is on the bridge, and mum is on the bank."]]}
];
LESSON.sit=[
 {t:"В городе",l:[["Я в музее. Анна в кафе. Мы в трамвае.","Men muzeydaman. Anna kafeda. Biz tramvaydamiz.","I am in the museum. Anna is in a café. We are in the tram."],["Мария в метро. Ахмад в кино.","Mariya metroda. Ahmad kinoda.","Maria is in the metro. Ahmad is at the cinema."]]},
 {t:"Лес и река",l:[["Папа гуляет в лесу.","Dada oʻrmonda sayr qilmoqda.","Dad is walking in the forest."],["Алишер на мосту. Нодира на берегу.","Alisher koʻprikda. Nodira qirgʻoqda.","Alisher is on the bridge. Nodira is on the bank."],["Мой словарь в шкафу.","Mening lugʻatim shkafda.","My dictionary is in the wardrobe."]]},
 {t:"Города",l:[["Я в Ташкенте. А ты где? — Я в Москве.","Men Toshkentdaman. Sen-chi, qayerdasan? — Men Moskvadaman.","I am in Tashkent. And where are you? — I am in Moscow."],["Мой друг в Лондоне. Моя подруга в Самарканде.","Mening doʻstim Londonda. Mening dugonam Samarqandda.","My friend is in London. My friend (f) is in Samarkand."]]},
 {t:"Пол и кино",l:[["Книга на полу.","Kitob polda.","The book is on the floor."],["Мы в кино. Мы смотрим фильм.","Biz kinodamiz. Biz film koʻrmoqdamiz.","We are at the cinema. We are watching a film."]]}
];
LESSON.text={t:"Читаем: «Мой день в Ташкенте»",
 s:["Меня зовут Ахмад. Сейчас я в Ташкенте.","Утром я в трамвае. Я читаю словарь.","Днём я в музее. Потом я в кафе.","Вечером мы в кино. Мы смотрим фильм.","Мой друг в Москве, а моя подруга в Лондоне.","Мы часто звоним."],
 u:["Mening ismim Ahmad. Hozir men Toshkentdaman.","Ertalab men tramvaydaman. Men lugʻat oʻqiyman.","Kunduzi men muzeydaman. Keyin kafedaman.","Kechqurun biz kinodamiz. Biz film koʻramiz.","Doʻstim Moskvada, dugonam esa Londonda.","Biz tez-tez qoʻngʻiroq qilamiz."],
 e:["My name is Ahmad. Now I am in Tashkent.","In the morning I am in the tram. I read a dictionary.","In the daytime I am in the museum. Then I am in a café.","In the evening we are at the cinema. We watch a film.","My friend is in Moscow, and my friend (f) is in London.","We often call each other."]};
// таблицы: [слово, «где?», пример, uz, en]
LESSON.rowsA=[
 ["музей","в музее","Я в музее.","Men muzeydaman.","I am in the museum."],
 ["трамвай","в трамвае","Он в трамвае.","U tramvayda.","He is in the tram."],
 ["словарь","в словаре","Слово в словаре.","Soʻz lugʻatda.","The word is in the dictionary."],
 ["Китай","в Китае","Мой друг в Китае.","Mening doʻstim Xitoyda.","My friend is in China."]
];
LESSON.rowsB=[
 ["лес","в лесу","Папа в лесу.","Dada oʻrmonda.","Dad is in the forest."],
 ["шкаф","в шкафу","Книга в шкафу.","Kitob shkafda.","The book is in the wardrobe."],
 ["мост","на мосту","Брат на мосту.","Aka koʻprikda.","My brother is on the bridge."],
 ["берег","на берегу","Мама на берегу.","Ona qirgʻoqda.","Mum is on the bank."],
 ["пол","на полу","Книга на полу.","Kitob polda.","The book is on the floor."]
];
LESSON.rowsC=[
 ["Москва","в Москве","Мой друг в Москве.","Mening doʻstim Moskvada.","My friend is in Moscow."],
 ["Ташкент","в Ташкенте","Я в Ташкенте.","Men Toshkentdaman.","I am in Tashkent."],
 ["Самарканд","в Самарканде","Нодира в Самарканде.","Nodira Samarqandda.","Nodira is in Samarkand."],
 ["Лондон","в Лондоне","Моя подруга в Лондоне.","Mening dugonam Londonda.","My friend (f) is in London."],
 ["Узбекистан","в Узбекистане","Мой дом в Узбекистане.","Mening uyim Oʻzbekistonda.","My home is in Uzbekistan."]
];
LESSON.rowsD=[
 ["кафе","в кафе","Мы в кафе.","Biz kafedamiz.","We are in a café."],
 ["метро","в метро","Анна в метро.","Anna metroda.","Anna is in the metro."],
 ["кино","в кино","Они в кино.","Ular kinoda.","They are at the cinema."]
];
// повторение: слова A1-1, где «-е» уже знакомо
LESSON.rowsR=[
 ["дом","в доме","Папа в доме.","Dada uyda.","Dad is in the house."],
 ["школа","в школе","Я в школе.","Men maktabdaman.","I am at school."],
 ["город","в городе","Мы в городе.","Biz shahardamiz.","We are in the city."],
 ["парк","в парке","Он в парке.","U parkda.","He is in the park."]
];
// модели итогового рассказа
LESSON.models=[
 {ru:"Утром я в трамвае. Днём я в музее. Вечером я в кафе.",uz:"Ertalab men tramvaydaman. Kunduzi men muzeydaman. Kechqurun men kafedaman.",en:"In the morning I am in the tram. In the daytime I am in the museum. In the evening I am in a café."},
 {ru:"Мой друг в Лондоне. Моя подруга в Москве. А я в Ташкенте.",uz:"Mening doʻstim Londonda. Mening dugonam Moskvada. Men esa Toshkentdaman.",en:"My friend is in London. My friend (f) is in Moscow. And I am in Tashkent."},
 {ru:"Папа в лесу. Брат на мосту. Мама на берегу. Книга в шкафу.",uz:"Dada oʻrmonda. Aka koʻprikda. Ona qirgʻoqda. Kitob shkafda.",en:"Dad is in the forest. My brother is on the bridge. Mum is on the bank. The book is in the wardrobe."}
];
