// Данные урока A1-1.5: диалоги, ситуации, текст, модели (места, страны). Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Правила: ' после гласной — знак ударения (показывается через ac()). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно, -chi через дефис.
// Граница знаний: слова A1-0, A1-1.1 и слова этого урока. «Меня зовут», «из», страны, «в школе» — готовые модели с переводом.
LESSON.dlg=[
 {t:"Диалог 1. Кто вы по профессии?",l:[
  ["— ","Кто вы по профе'ссии?","Kasbingiz nima?","What is your profession?"],
  ["— ","Я врач. А вы?","Men shifokorman. Siz-chi?","I am a doctor. And you?"],
  ["— ","Я студе'нтка.","Men qiz talabaman.","I am a student (female)."]]},
 {t:"Диалог 2. Где вы работаете?",l:[
  ["— ","Вы врач?","Siz shifokormisiz?","Are you a doctor?"],
  ["— ","Да, я врач. Я рабо'таю в больни'це. А вы?","Ha, men shifokorman. Men kasalxonada ishlayman. Siz-chi?","Yes, I am a doctor. I work at a hospital. And you?"],
  ["— ","Я студе'нт. Я учу'сь в университе'те.","Men yigit talabaman. Men universitetda oʻqiyman.","I am a student (male). I study at a university."]]},
 {t:"Диалог 3. Он или она?",l:[
  ["— ","Кто это?","Bu kim?","Who is this?"],
  ["— ","Это А'нна. Она студе'нтка.","Bu Anna. U qiz talaba.","This is Anna. She is a student."],
  ["— ","А это Ахма'д? Он то'же студе'нт?","Bu Ahmad-chi? U ham yigit talabami?","And is this Ahmad? Is he a student too?"],
  ["— ","Нет, он не студе'нт. Он учи'тель.","Yoʻq, u talaba emas. U oʻqituvchi.","No, he is not a student. He is a teacher."]]}
];
LESSON.sit=[
 {t:"В классе",l:[["— Кто вы по профе'ссии? — Я инжене'р.","— Kasbingiz nima? — Men muhandisman.","— What is your profession? — I am an engineer."],["— Я то'же инжене'р.","— Men ham muhandisman.","— I am an engineer too."]]},
 {t:"В больнице",l:[["— Вы врач? — Да, я врач.","— Siz shifokormisiz? — Ha, men shifokorman.","— Are you a doctor? — Yes, I am a doctor."],["— Где вы рабо'таете? — Я рабо'таю в больни'це.","— Siz qayerda ishlaysiz? — Men kasalxonada ishlayman.","— Where do you work? — I work at a hospital."]]},
 {t:"В школе",l:[["— Вы учи'тельница? — Да, я учи'тельница.","— Siz oʻqituvchimisiz? (ayol) — Ha, men oʻqituvchiman.","— Are you a teacher? (woman) — Yes, I am a teacher."],["— Я рабо'таю в шко'ле.","— Men maktabda ishlayman.","— I work at a school."]]},
 {t:"В университете",l:[["— Вы студе'нтка? — Да, я студе'нтка.","— Siz qiz talabamisiz? — Ha, men qiz talabaman.","— Are you a student? (female) — Yes, I am a student."],["— Где вы учи'тесь? — Я учу'сь в университе'те.","— Siz qayerda oʻqiysiz? — Men universitetda oʻqiyman.","— Where do you study? — I study at a university."]]},
 {t:"В ресторане",l:[["— Кто вы по профе'ссии? — Я по'вар.","— Kasbingiz nima? — Men oshpazman.","— What is your profession? — I am a cook."],["— Я рабо'таю в рестора'не.","— Men restoranda ishlayman.","— I work at a restaurant."]]}
];
LESSON.text={t:"Читаем: «Анна и Ахмад»",
 s:["Меня' зову'т А'нна. Я из Росси'и. Я учи'тельница. Я рабо'таю в шко'ле.","Меня' зову'т Ахма'д. Я из Узбекиста'на. Я студе'нт. Я учу'сь в университе'те."],
 u:["Mening ismim Anna. Men Rossiyadanman. Men oʻqituvchiman (ayol). Men maktabda ishlayman.","Mening ismim Ahmad. Men Oʻzbekistondanman. Men yigit talabaman. Men universitetda oʻqiyman."],
 e:["My name is Anna. I am from Russia. I am a teacher (woman). I work at a school.","My name is Ahmad. I am from Uzbekistan. I am a student (male). I study at a university."]};
// «Расскажи о себе»: образцы итоговой задачи (имя — страна — профессия — место)
LESSON.models=[
 {ru:"Меня' зову'т Ке'йт. Я из А'нглии. Я врач. Я рабо'таю в больни'це.",uz:"Mening ismim Keyt. Men Angliyadanman. Men shifokorman. Men kasalxonada ishlayman.",en:"My name is Kate. I am from England. I am a doctor. I work at a hospital."},
 {ru:"Меня' зову'т Али'шер. Я из Узбекиста'на. Я по'вар. Я рабо'таю в рестора'не.",uz:"Mening ismim Alisher. Men Oʻzbekistondanman. Men oshpazman. Men restoranda ishlayman.",en:"My name is Alisher. I am from Uzbekistan. I am a cook. I work at a restaurant."}
];
// места: [слово, «в …», uz слово, uz «…da», en слово, en «at/in …»]
LESSON.places=[
 ["шко'ла","в шко'ле","maktab","maktabda","school","at a school"],
 ["больни'ца","в больни'це","kasalxona","kasalxonada","hospital","at a hospital"],
 ["университе'т","в университе'те","universitet","universitetda","university","at a university"],
 ["банк","в ба'нке","bank","bankda","bank","at a bank"],
 ["магази'н","в магази'не","doʻkon","doʻkonda","shop","at a shop"],
 ["рестора'н","в рестора'не","restoran","restoranda","restaurant","at a restaurant"]
];
// страны: [Кто/что, «из …», uz страна, uz «…dan», en страна]
LESSON.countries=[
 ["Узбекиста'н","из Узбекиста'на","Oʻzbekiston","Oʻzbekistondan","Uzbekistan"],
 ["Росси'я","из Росси'и","Rossiya","Rossiyadan","Russia"],
 ["А'нглия","из А'нглии","Angliya","Angliyadan","England"],
 ["Кита'й","из Кита'я","Xitoy","Xitoydan","China"],
 ["Ту'рция","из Ту'рции","Turkiya","Turkiyadan","Turkey"],
 ["США","из США","AQSH","AQSHdan","the USA"]
];
