// Данные урока A1-10.2 «Мне 12 лет / Мне холодно / Мне интересно» (модуль A1-10 «Мне и с кем»): диалоги, ситуации, текст «День рождения Нодиры», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-9.5 и слова этого урока; дательный падеж — только готовыми формами (7 местоимений по формуле модуля; имена Нодире, Алишеру, Ахмаду, Анне, Марии; слова маме, папе, брату, другу); творительный, будущее время, «нравится / нужно / нельзя» не используются.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка; брат Алишер), Алишер 12 (Самарканд, школьник; сестра Нодира), Ахмад 22 (Самарканд, студент; друг Нодиры), Анна 15 (Ташкент, школьница; брат Саша 5 лет; мама Елена 44, папа Сергей 46), Кейт 24 (Ташкент, учительница английского; подруга Мария), Мария 23 (Ташкент, студентка-экономист), официант без имени.
// Колорит: гостю — чай и хлеб, «Marhamat!» — «Rahmat!»; младший брат зовёт старшую сестру «opa» (docs/rki-geroi/narody/uzbek.md, разд. «ДА» 1, 2, 5). Название кафе нет.
LESSON.dlg=[
 {
  "t": "Диалог 1. День рождения Нодиры (в кафе)",
  "l": [
   ["Официант: ","Здравствуйте! Вот чай и хлеб. Пожалуйста!","Assalomu alaykum! Mana choy va non. Marhamat!","Hello! Here are tea and bread. Please!"],
   ["Нодира: ","Спасибо!","Rahmat!","Thank you!"],
   ["Алишер: ","Нодира, сколько тебе лет сегодня?","Opa, bugun necha yoshga toʻldingiz?","Nodira, how old are you today?"],
   ["Нодира: ","Мне 21 год. А тебе 12 лет! Ахмад, а сколько тебе лет?","Men 21 yoshdaman. Sen esa 12 yoshdasan! Ahmad, sen necha yoshdasan?","I am 21. And you are 12! Ahmad, how old are you?"],
   ["Ахмад: ","Мне 22 года. Нодира, как тебе здесь?","Men 22 yoshdaman. Nodira, bu yerda senga yoqyaptimi?","I am 22. Nodira, how do you like it here?"],
   ["Нодира: ","Мне здесь очень хорошо! Тепло и весело.","Menga bu yerda juda yaxshi! Iliq va quvnoq.","I feel very good here! It is warm and fun."],
   ["Алишер: ","А мне интересно!","Menga esa qiziq!","And I find it interesting!"]
  ]
 },
 {
  "t": "Диалог 2. Анна и Саша дома",
  "l": [
   ["Саша: ","Анна, мне скучно!","Anna, men zerikdim!","Anna, I am bored!"],
   ["Анна: ","Саша, тебе 5 лет. Вот альбом и карандаш. Рисуем вместе?","Sasha, sen 5 yoshdasan. Mana albom va qalam. Birga chizamizmi?","Sasha, you are 5. Here are an album and a pencil. Shall we draw together?"],
   ["Саша: ","Да! Мне уже весело!","Ha! Endi men quvnoqman!","Yes! I am already having fun!"],
   ["Анна: ","Хорошо! Нам весело.","Yaxshi! Biz quvnoqmiz.","Good! We are having fun."]
  ]
 },
 {
  "t": "Диалог 3. Кейт и Мария",
  "l": [
   ["Мария: ","Кейт, привет! Как тебе в Ташкенте?","Keyt, salom! Toshkentda senga yoqyaptimi?","Kate, hi! How do you like Tashkent?"],
   ["Кейт: ","Мне здесь интересно! Но зимой мне холодно.","Menga bu yerda qiziq! Lekin qishda menga sovuq.","I find it interesting here! But in winter I am cold."],
   ["Мария: ","Тебе холодно? Вот чай!","Senga sovuqmi? Mana choy!","Are you cold? Here is tea!"],
   ["Кейт: ","Спасибо, Мария! Сейчас мне тепло.","Rahmat, Mariya! Hozir menga iliq.","Thank you, Maria! Now I am warm."],
   ["Мария: ","А летом в Ташкенте жарко.","Yozda esa Toshkentda issiq.","And in summer it is hot in Tashkent."]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Мне … лет",
  "l": [
   ["Мне 12 лет. Тебе 15 лет. Ему 22 года. Ей 21 год.","Men 12 yoshdaman. Sen 15 yoshdasan. U (erkak) 22 yoshda. U (ayol) 21 yoshda.","I am 12. You are 15. He is 22. She is 21."],
   ["— Сколько вам лет? — Мне 30 лет.","— Siz necha yoshdasiz? — Men 30 yoshdaman.","— How old are you? — I am 30."],
   ["Нодире 21 год. Алишеру 12 лет. Анне 15 лет. Брату 5 лет. Маме 44 года. Папе 46 лет.","Nodira 21 yoshda. Alisher 12 yoshda. Anna 15 yoshda. Ukasi 5 yoshda. Onasi 44 yoshda. Otasi 46 yoshda.","Nodira is 21. Alisher is 12. Anna is 15. Her brother is 5. Her mother is 44. Her father is 46."]
  ]
 },
 {
  "t": "Мне холодно",
  "l": [
   ["Мне холодно. Тебе жарко. Ему скучно. Ей интересно.","Menga sovuq. Senga issiq. U (erkak) zerikdi. Unga (ayol) qiziq.","I am cold. You are hot. He is bored. She is interested."],
   ["Нам тепло. Вам весело? Им хорошо.","Bizga iliq. Quvnoqmisiz? Ularga yaxshi.","We are warm. Are you having fun? They feel good."],
   ["На улице снег. На улице холодно, а в кафе тепло.","Koʻchada qor. Koʻchada sovuq, kafeda esa iliq.","There is snow outside. It is cold outside, but warm in the café."]
  ]
 },
 {
  "t": "Как тебе?",
  "l": [
   ["— Как тебе здесь? — Мне здесь хорошо.","— Bu yerda senga yoqyaptimi? — Menga bu yerda yaxshi.","— How do you find it here? — I feel good here."],
   ["— Как вам в кафе? — Нам тепло и весело.","— Kafeda sizga yoqyaptimi? — Bizga iliq, biz quvnoqmiz.","— How do you like the café? — We are warm and having fun."],
   ["— Как им там? — Им там интересно.","— Ularga u yerda yoqyaptimi? — Ularga u yerda qiziq.","— How is it for them there? — They find it interesting there."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «День рождения Нодиры»",
 "s": [
  "Меня зовут Алишер. Мне 12 лет.",
  "Сегодня у Нодиры день рождения. Нодира — моя сестра. Ей 21 год.",
  "Мы в кафе. На улице холодно, а в кафе тепло.",
  "Здесь Ахмад, друг Нодиры. Ему 22 года.",
  "Нам очень весело!"
 ],
 "u": [
  "Mening ismim Alisher. Men 12 yoshdaman.",
  "Bugun Nodiraning tugʻilgan kuni. Nodira — mening opam. U 21 yoshda.",
  "Biz kafedamiz. Koʻchada sovuq, kafeda esa iliq.",
  "Bu yerda Ahmad, Nodiraning doʻsti. U 22 yoshda.",
  "Biz juda quvnoqmiz!"
 ],
 "e": [
  "My name is Alisher. I am 12.",
  "Today is Nodira's birthday. Nodira is my sister. She is 21.",
  "We are in a café. It is cold outside, but warm in the café.",
  "Ahmad, Nodira's friend, is here. He is 22.",
  "We are having a lot of fun!"
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Кейт. Мне 24 года. Я живу в Ташкенте. Зимой мне холодно, а летом жарко. Но мне здесь интересно!",
  "uz": "Mening ismim Keyt. Men 24 yoshdaman. Men Toshkentda yashayman. Qishda menga sovuq, yozda esa issiq. Lekin menga bu yerda qiziq!",
  "en": "My name is Kate. I am 24. I live in Tashkent. In winter I am cold, and in summer hot. But I find it interesting here!"
 },
 {
  "ru": "Меня зовут Анна. Мне 15 лет. Брату 5 лет. Маме 44 года. Папе 46 лет. Брату иногда скучно. Мы рисуем, и нам весело.",
  "uz": "Mening ismim Anna. Men 15 yoshdaman. Ukam 5 yoshda. Onam 44 yoshda. Otam 46 yoshda. Ukam ba'zan zerikadi. Biz rasm chizamiz va quvnoqmiz.",
  "en": "My name is Anna. I am 15. My brother is 5. My mother is 44. My father is 46. My brother is sometimes bored. We draw, and we have fun."
 },
 {
  "ru": "Меня зовут Мария. Мне 23 года. Дома папа Арам и друзья. Нам тепло и весело. Мне очень хорошо!",
  "uz": "Mening ismim Mariya. Men 23 yoshdaman. Uyda dadam Aram va doʻstlarim. Bizga iliq, biz quvnoqmiz. Menga juda yaxshi!",
  "en": "My name is Maria. I am 23. At home there are my dad Aram and friends. We are warm and having fun. I feel very good!"
 }
];
