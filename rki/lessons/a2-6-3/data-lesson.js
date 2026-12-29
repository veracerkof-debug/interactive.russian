// Данные урока A2-6.3 «Сколько тебе лет?» (модуль A2-6 «Кому?»): диалоги, ситуации, текст «Моя семья», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме омографов): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-5.3 и слова этого урока. Единая формула модуля (дословно в теории): «Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.»
// Дательный здесь — только готовые формы имён героев и членов семьи (Алишеру, Нодире, Ахмаду, Марии, Анне, Ержану, Данилу, Саше, маме, папе, бабушке, дедушке, брату, сестре). «Исполнилось» не вводится; «было / будет» — только с «вчера / завтра».
// Возраст героев — строго по базе docs/rki-geroi: Алишер 12, Анна 15, Нодира 21, Ахмад 22, Мария 23, Кейт 24, Ержан 30, Данил 6, Саша 5; мама Нодиры 45, папа 48, бабушка 71, дедушка 80. «Было» — на день меньше (вчера, день рождения сегодня), «будет» — на год больше (завтра день рождения).
// Колорит: чай гостю и слово «Marhamat!» [А, narody/uzbek.md, раздел 12, пункт 1]; врач в поликлинике — «вы»; семья Нодиры — Самарканд.
LESSON.dlg=[
 {
  "t": "Диалог 1. День рождения",
  "l": [
   ["Алише́р: ","Нодира, сколько лет Ержану?","Nodira, Yerjan necha yoshda?","Nodira, how old is Yerzhan?"],
   ["Ноди́ра: ","Ержану сегодня 30 лет. Сегодня его день рождения.","Yerjan bugun 30 yoshda. Bugun uning tugʻilgan kuni.","Yerzhan is 30 today. Today is his birthday."],
   ["Алише́р: ","А Ахмаду сколько лет?","Ahmad-chi? U necha yoshda?","And how old is Ahmad?"],
   ["Ноди́ра: ","Ахмаду 22 года.","Ahmad 22 yoshda.","Ahmad is 22."],
   ["Алише́р: ","А тебе?","Senchi?","And you?"],
   ["Ноди́ра: ","Мне 21 год. А тебе сколько лет?","Men 21 yoshdaman. Sen necha yoshdasan?","I am 21. And how old are you?"],
   ["Алише́р: ","Мне 12 лет.","Men 12 yoshdaman.","I am 12."]
  ]
 },
 {
  "t": "Диалог 2. Семья",
  "l": [
   ["Ахма́д: ","Нодира, у тебя большая семья?","Nodira, oilang kattami?","Nodira, do you have a big family?"],
   ["Ноди́ра: ","Да. У меня есть мама, папа, брат, бабушка и дедушка.","Ha. Mening onam, otam, ukam, buvim va bobom bor.","Yes. I have a mother, a father, a brother, a grandmother and a grandfather."],
   ["Ахма́д: ","Сколько лет маме и папе?","Onang va otang necha yoshda?","How old are your mother and father?"],
   ["Ноди́ра: ","Маме 45 лет, папе 48 лет. Бабушке 71 год, дедушке 80 лет.","Onam 45 yoshda, otam 48 yoshda. Buvim 71 yoshda, bobom 80 yoshda.","My mother is 45, my father is 48. My grandmother is 71, my grandfather is 80."],
   ["Ахма́д: ","А брату сколько лет?","Ukang-chi? U necha yoshda?","And how old is your brother?"],
   ["Ноди́ра: ","Брату 12 лет. Завтра ему будет 13 лет.","Ukam 12 yoshda. Ertaga u 13 yoshda boʻladi.","My brother is 12. Tomorrow he will be 13."],
   ["Ахма́д: ","Хорошо! Завтра я скажу Алишеру: «С днём рождения!»","Yaxshi! Ertaga Alisherga aytaman: «Tugʻilgan kuningiz bilan!»","Good! Tomorrow I will say to Alisher: «Happy birthday!»"]
  ]
 },
 {
  "t": "Диалог 3. В поликлинике",
  "l": [
   ["Врач: ","Здравствуйте. Как вас зовут?","Assalomu alaykum. Ismingiz nima?","Hello. What is your name?"],
   ["Ноди́ра: ","Здравствуйте. Меня зовут Нодира.","Assalomu alaykum. Mening ismim Nodira.","Hello. My name is Nodira."],
   ["Врач: ","Сколько вам лет?","Yoshingiz nechada?","How old are you?"],
   ["Ноди́ра: ","Мне 21 год.","Men 21 yoshdaman.","I am 21."],
   ["Врач: ","Спасибо. Подождите, пожалуйста.","Rahmat. Iltimos, kuting.","Thank you. Please wait."]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Мне, тебе, ему, ей",
  "l": [
   ["Мне 21 год. Тебе 12 лет. Ему 22 года. Ей 15 лет.","Men 21 yoshdaman. Sen 12 yoshdasan. U (erkak) 22 yoshda. U (ayol) 15 yoshda.","I am 21. You are 12. He is 22. She is 15."],
   ["Сколько тебе лет? — Мне 12 лет. Сколько ему лет? — Ему 22 года. Сколько ей лет? — Ей 15 лет.","Yoshing nechada? — Men 12 yoshdaman. U necha yoshda? — U 22 yoshda. U (ayol) necha yoshda? — U 15 yoshda.","How old are you? — I am 12. How old is he? — He is 22. How old is she? — She is 15."]
  ]
 },
 {
  "t": "Алишеру, Нодире, маме",
  "l": [
   ["Алишеру 12 лет. Нодире 21 год. Ахмаду 22 года. Марии 23 года. Анне 15 лет.","Alisher 12 yoshda. Nodira 21 yoshda. Ahmad 22 yoshda. Mariya 23 yoshda. Anna 15 yoshda.","Alisher is 12. Nodira is 21. Ahmad is 22. Maria is 23. Anna is 15."],
   ["Ержану 30 лет. Данилу 6 лет. Саше 5 лет.","Yerjan 30 yoshda. Danil 6 yoshda. Sasha 5 yoshda.","Yerzhan is 30. Danil is 6. Sasha is 5."],
   ["У меня есть мама, папа, бабушка и дедушка. Маме 45 лет, папе 48 лет, бабушке 71 год, дедушке 80 лет.","Mening onam, otam, buvim va bobom bor. Onam 45 yoshda, otam 48 yoshda, buvim 71 yoshda, bobom 80 yoshda.","I have a mother, a father, a grandmother and a grandfather. Mother is 45, father is 48, grandmother is 71, grandfather is 80."]
  ]
 },
 {
  "t": "Было и будет",
  "l": [
   ["Вчера Ахмаду было 21 год. Сегодня у него день рождения. Сегодня ему 22 года.","Kecha Ahmad 21 yoshda edi. Bugun uning tugʻilgan kuni. Bugun u 22 yoshda.","Yesterday Ahmad was 21. Today is his birthday. Today he is 22."],
   ["Сегодня Алишеру 12 лет. Завтра у него день рождения. Завтра ему будет 13 лет.","Bugun Alisher 12 yoshda. Ertaga uning tugʻilgan kuni. Ertaga u 13 yoshda boʻladi.","Today Alisher is 12. Tomorrow is his birthday. Tomorrow he will be 13."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Моя семья»",
 "s": [
  "Меня зовут Алишер. Мне 12 лет. Я школьник.",
  "У меня есть сестра Нодира. Сестре 21 год.",
  "У меня есть мама и папа. Маме 45 лет, папе 48 лет.",
  "Бабушке 71 год, дедушке 80 лет.",
  "Сегодня день рождения Ахмада. Вчера ему было 21 год. Сегодня ему 22 года.",
  "Завтра мой день рождения. Мне будет 13 лет."
 ],
 "u": [
  "Mening ismim Alisher. Men 12 yoshdaman. Men maktab oʻquvchisiman.",
  "Mening opam bor, ismi Nodira. Opam 21 yoshda.",
  "Mening onam va otam bor. Onam 45 yoshda, otam 48 yoshda.",
  "Buvim 71 yoshda, bobom 80 yoshda.",
  "Bugun Ahmadning tugʻilgan kuni. Kecha u 21 yoshda edi. Bugun u 22 yoshda.",
  "Ertaga mening tugʻilgan kunim. Men 13 yoshda boʻlaman."
 ],
 "e": [
  "My name is Alisher. I am 12. I am a schoolboy.",
  "I have a sister, Nodira. My sister is 21.",
  "I have a mother and a father. Mother is 45, father is 48.",
  "Grandmother is 71, grandfather is 80.",
  "Today is Ahmad's birthday. Yesterday he was 21. Today he is 22.",
  "Tomorrow is my birthday. I will be 13."
 ]
};
LESSON.models=[
 {
  "ru": "Мне 21 год. Алишеру 12 лет. Ахмаду 22 года.",
  "uz": "Men 21 yoshdaman. Alisher 12 yoshda. Ahmad 22 yoshda. (21 → год, 22 → года, 12 → лет)",
  "en": "I am 21. Alisher is 12. Ahmad is 22. (21 → год, 22 → года, 12 → лет)"
 },
 {
  "ru": "— Сколько тебе лет? — Мне 12 лет. — Сколько лет Алишеру? — Алишеру 12 лет.",
  "uz": "— Yoshing nechada? — Men 12 yoshdaman. — Alisher necha yoshda? — Alisher 12 yoshda.",
  "en": "— How old are you? — I am 12. — How old is Alisher? — Alisher is 12."
 },
 {
  "ru": "Вчера Ахмаду было 21 год. Завтра Алишеру будет 13 лет.",
  "uz": "Kecha Ahmad 21 yoshda edi. Ertaga Alisher 13 yoshda boʻladi.",
  "en": "Yesterday Ahmad was 21. Tomorrow Alisher will be 13."
 }
];
