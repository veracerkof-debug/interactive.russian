// Данные урока A1-3.5: диалоги, ситуации, текст, таблицы чисел, возраст, модели. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Правила: ' после гласной — знак ударения (показывается через ac()). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0, A1-1.1–1.5, A1-2.1–2.8, A1-3.1–3.2 и слова этого урока. Числа 1–10 и 11–100 вводятся таблицами в теории; «мне, тебе, вам, ему, ей» — готовые слова модели.
// Возрасты в диалогах и тексте охватывают все случаи: 1 → год (21, 71), 2–4 → года (22, 24, 43), остальные и 11–14 → лет (12, 15, 30, 48, 60, 80, 90).
LESSON.dlg=[
 {t:"Диалог 1. Сколько вам лет?",l:[
  ["— ","Здра'вствуйте! Как вас зову'т?","Assalomu alaykum! Ismingiz nima?","Hello! What is your name?"],
  ["— ","Меня' зову'т Ахма'д.","Mening ismim Ahmad.","My name is Ahmad."],
  ["— ","О'чень прия'тно. Ахма'д, ско'лько вам лет?","Juda xursandman. Ahmad, siz necha yoshdasiz?","Nice to meet you. Ahmad, how old are you?"],
  ["— ","Мне два'дцать два го'да.","Men 22 yoshdaman.","I am 22."],
  ["— ","А мне со'рок оди'н год.","Men esa 41 yoshdaman.","And I am 41."]]},
 {t:"Диалог 2. На фото",l:[
  ["— ","Э'то Али'шер. Ско'лько ему' лет?","Bu Alisher. U necha yoshda?","This is Alisher. How old is he?"],
  ["— ","Ему' двена'дцать лет.","U 12 yoshda.","He is 12."],
  ["— ","А э'то кто?","Bu esa kim?","And who is this?"],
  ["— ","Э'то А'нна. Ей пятна'дцать лет.","Bu Anna. U 15 yoshda.","This is Anna. She is 15."]]},
 {t:"Диалог 3. Сколько тебе лет?",l:[
  ["— ","Кейт, ско'лько тебе' лет?","Keyt, sen necha yoshdasan?","Kate, how old are you?"],
  ["— ","Мне два'дцать четы'ре го'да. А ско'лько тебе' лет?","Men 24 yoshdaman. Sen necha yoshdasan?","I am 24. And how old are you?"],
  ["— ","Мне два'дцать два го'да.","Men 22 yoshdaman.","I am 22."]]}
];
LESSON.sit=[
 {t:"На занятии",l:[["— Ско'лько вам лет? — Мне три'дцать лет.","— Siz necha yoshdasiz? — Men 30 yoshdaman.","— How old are you? — I am 30."],["— А мне со'рок оди'н год.","— Men esa 41 yoshdaman.","— And I am 41."]]},
 {t:"Друзья",l:[["— Ско'лько тебе' лет? — Мне два'дцать три го'да.","— Sen necha yoshdasan? — Men 23 yoshdaman.","— How old are you? — I am 23."],["— А мне два'дцать пять лет.","— Men esa 25 yoshdaman.","— And I am 25."]]},
 {t:"В парке",l:[["Э'то ребёнок. Ему' три го'да. Он игра'ет в па'рке.","Bu bola. U 3 yoshda. U parkda oʻynaydi.","This is a child. He is 3. He plays in the park."],["Э'то де'вочка. Ей пять лет. Она' игра'ет здесь.","Bu qiz bola. U 5 yoshda. U shu yerda oʻynaydi.","This is a girl. She is 5. She plays here."]]},
 {t:"Дома",l:[["Э'то ба'бушка. Ей шестьдеся'т лет. Она' до'ма.","Bu buvi. U 60 yoshda. U uyda.","This is a grandmother. She is 60. She is at home."],["Э'то де'душка. Ему' девяно'сто лет. Он до'ма.","Bu bobo. U 90 yoshda. U uyda.","This is a grandfather. He is 90. He is at home."]]}
];
LESSON.text={t:"Читаем: «Это семья»",
 s:["Меня' зову'т Ноди'ра. Мне два'дцать оди'н год.","Э'то Али'шер. Он ма'льчик. Ему' двена'дцать лет. Э'то А'нна. Она' де'вочка. Ей пятна'дцать лет.","Э'то па'па. Он учи'тель. Ему' со'рок во'семь лет. Э'то ма'ма. Она' учи'тельница. Ей со'рок три го'да.","Э'то ба'бушка. Ей се'мьдесят оди'н год. Э'то де'душка. Ему' во'семьдесят лет."],
 u:["Mening ismim Nodira. Men 21 yoshdaman.","Bu Alisher. U oʻgʻil bola. U 12 yoshda. Bu Anna. U qiz bola. U 15 yoshda.","Bu ota. U oʻqituvchi. U 48 yoshda. Bu ona. U oʻqituvchi (ayol). U 43 yoshda.","Bu buvi. U 71 yoshda. Bu bobo. U 80 yoshda."],
 e:["My name is Nodira. I am 21.","This is Alisher. He is a boy. He is 12. This is Anna. She is a girl. She is 15.","This is dad. He is a teacher. He is 48. This is mum. She is a teacher. She is 43.","This is grandmother. She is 71. This is grandfather. He is 80."]};
// числа: [значение, слово со знаком ударения]
LESSON.nums1=[[1,"оди'н"],[2,"два"],[3,"три"],[4,"четы'ре"],[5,"пять"],[6,"шесть"],[7,"семь"],[8,"во'семь"],[9,"де'вять"],[10,"де'сять"]];
LESSON.nums2=[[11,"оди'ннадцать"],[12,"двена'дцать"],[13,"трина'дцать"],[14,"четы'рнадцать"],[15,"пятна'дцать"],[16,"шестна'дцать"],[17,"семна'дцать"],[18,"восемна'дцать"],[19,"девятна'дцать"]];
LESSON.nums3=[[20,"два'дцать"],[30,"три'дцать"],[40,"со'рок"],[50,"пятьдеся'т"],[60,"шестьдеся'т"],[70,"се'мьдесят"],[80,"во'семьдесят"],[90,"девяно'сто"],[100,"сто"]];
// возраст: [число, число и слово словами, слово, uz, en]
LESSON.ages=[
 [1,"оди'н год","год","Men 1 yoshdaman.","I am 1."],
 [2,"два го'да","года","Men 2 yoshdaman.","I am 2."],
 [4,"четы'ре го'да","года","Men 4 yoshdaman.","I am 4."],
 [5,"пять лет","лет","Men 5 yoshdaman.","I am 5."],
 [11,"оди'ннадцать лет","лет","Men 11 yoshdaman.","I am 11."],
 [14,"четы'рнадцать лет","лет","Men 14 yoshdaman.","I am 14."],
 [20,"два'дцать лет","лет","Men 20 yoshdaman.","I am 20."],
 [21,"два'дцать оди'н год","год","Men 21 yoshdaman.","I am 21."],
 [22,"два'дцать два го'да","года","Men 22 yoshdaman.","I am 22."],
 [25,"два'дцать пять лет","лет","Men 25 yoshdaman.","I am 25."],
 [31,"три'дцать оди'н год","год","Men 31 yoshdaman.","I am 31."],
 [100,"сто лет","лет","Men 100 yoshdaman.","I am 100."]
];
// модели итогового рассказа
LESSON.models=[
 {ru:"Меня' зову'т Кейт. Мне два'дцать четы'ре го'да. Я рабо'таю в шко'ле.",uz:"Mening ismim Keyt. Men 24 yoshdaman. Men maktabda ishlayman.",en:"My name is Kate. I am 24. I work at school."},
 {ru:"Э'то Али'шер. Ему' двена'дцать лет. Он игра'ет в па'рке. Э'то А'нна. Ей пятна'дцать лет.",uz:"Bu Alisher. U 12 yoshda. U parkda oʻynaydi. Bu Anna. U 15 yoshda.",en:"This is Alisher. He is 12. He plays in the park. This is Anna. She is 15."},
 {ru:"Э'то ба'бушка. Ей се'мьдесят оди'н год. Э'то де'душка. Ему' во'семьдесят лет. Они' до'ма.",uz:"Bu buvi. U 71 yoshda. Bu bobo. U 80 yoshda. Ular uyda.",en:"This is grandmother. She is 71. This is grandfather. He is 80. They are at home."}
];
