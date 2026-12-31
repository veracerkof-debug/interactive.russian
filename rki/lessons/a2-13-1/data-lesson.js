// Данные урока A2-13.1 «Все падежи: таблица и вопросы» (модуль A2-13 «Всё вместе»): диалоги, ситуации, текст «Письмо подруге», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-12.3 и слова этого урока; все формы падежей — только те, что уже встречались в A2-1…A2-8. Единая формула модуля (дословно в теории): «Кто́? Кого́? Кому́? Кем? О ком? — все падежи́ вме́сте. Одна́ кни́га, две кни́ги, пять книг.»
// Герои (канон docs/rki-geroi): Алишер 12 и Нодира 21 (Самарканд; брат и сестра; Нодира — студентка), Ахмад 22 (Самарканд, студент, друг Нодиры), Анна 15 (Ташкент; подруга Нодиры по переписке), Кейт 24 (Ташкент, учительница английского). Безымянный: прохожий.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. Дома",
  "l": [
   ["Алише'р: ","Нодира, кому ты пишешь?","Nodira, kimga yozyapsan?","Nodira, who are you writing to?"],
   ["Ноди'ра: ","Я пишу подруге Анне.","Men dugonam Annaga yozyapman.","I am writing to my friend Anna."],
   ["Алише'р: ","О чём ты пишешь?","Nima haqida yozyapsan?","What are you writing about?"],
   ["Ноди'ра: ","О семье. О маме, о бабушке и о тебе.","Oilam haqida. Onam, buvim va sen haqingda.","About the family. About mom, grandmother and you."],
   ["Алише'р: ","Обо мне? Что ты пишешь?","Men haqimdami? Nima yozyapsan?","About me? What are you writing?"],
   ["Ноди'ра: ","Ты любишь футбол и часто играешь с друзьями.","Sen futbolni yaxshi koʻrasan va doʻstlaring bilan tez-tez oʻynaysan.","You love football and often play with your friends."]
  ]
 },
 {
  "t": "Диалог 2. На улице",
  "l": [
   ["Кейт: ","Извините, где почта?","Kechirasiz, pochta qayerda?","Excuse me, where is the post office?"],
   ["Прохо'жий: ","Почта напротив университета. Вы идёте на почту?","Pochta universitetning roʻparasida. Pochtaga ketyapsizmi?","The post office is opposite the university. Are you going to the post office?"],
   ["Кейт: ","Да. Я пишу письмо подруге.","Ha. Men dugonamga xat yozyapman.","Yes. I am writing a letter to a friend."],
   ["Прохо'жий: ","Идите прямо до парка. Там почта.","Parkgacha toʻgʻri boring. Pochta oʻsha yerda.","Go straight to the park. The post office is there."],
   ["Кейт: ","Спасибо вам!","Rahmat sizga!","Thank you!"]
  ]
 },
 {
  "t": "Диалог 3. Идём на почту",
  "l": [
   ["Ахма'д: ","Нодира, привет! Мы идём в парк с друзьями. Ты идёшь с нами?","Nodira, salom! Biz doʻstlar bilan parkka ketyapmiz. Biz bilan borasanmi?","Hi, Nodira! We are going to the park with friends. Are you coming with us?"],
   ["Ноди'ра: ","Нет, у меня письмо для Анны. Мне нужно идти на почту.","Yoʻq, menda Anna uchun xat bor. Menga pochtaga borish kerak.","No, I have a letter for Anna. I need to go to the post office."],
   ["Ахма'д: ","Почта напротив университета. Пойдём вместе!","Pochta universitetning roʻparasida. Birga boraylik!","The post office is opposite the university. Let us go together!"],
   ["Ноди'ра: ","Хорошо. Только тихо: Алишер делает уроки, и шум ему мешает.","Yaxshi. Faqat tinch: Alisher dars qilyapti, shovqin unga xalaqit beradi.","Good. Only quietly: Alisher is doing his homework, and the noise disturbs him."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Кого? Кому? — вижу, звоню, помогаю",
  "l": [
   ["Нодира видит брата. Она звонит бабушке. Она помогает маме.","Nodira ukasini koʻradi. U buvisiga qoʻngʻiroq qiladi. U onasiga yordam beradi.","Nodira sees her brother. She calls her grandmother. She helps her mother."],
   ["Алишер любит футбол. Он думает о футболе и играет с друзьями.","Alisher futbolni yaxshi koʻradi. U futbol haqida oʻylaydi va doʻstlari bilan oʻynaydi.","Alisher loves football. He thinks about football and plays with his friends."]
  ]
 },
 {
  "t": "Где? Куда? Откуда?",
  "l": [
   ["Анна в школе. Она идёт из школы домой. Вечером она идёт к подруге.","Anna maktabda. U maktabdan uyga ketyapti. Kechqurun u dugonasinikiga boradi.","Anna is at school. She goes home from school. In the evening she goes to a friend."],
   ["Кейт идёт на почту. Почта напротив университета.","Keyt pochtaga ketyapti. Pochta universitetning roʻparasida.","Kate is going to the post office. The post office is opposite the university."]
  ]
 },
 {
  "t": "С кем? О ком? Кем?",
  "l": [
   ["Нодира гуляет с подругой. Она рассказывает о брате и о маме.","Nodira dugonasi bilan sayr qiladi. U ukasi va onasi haqida gapirib beradi.","Nodira walks with her friend. She tells about her brother and her mother."],
   ["Нодира — студентка. Она будет учительницей.","Nodira — talaba. U oʻqituvchi boʻladi.","Nodira is a student. She will be a teacher."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Письмо подруге»",
 "s": [
  "Нодира пишет письмо подруге Анне.",
  "Анна живёт в Ташкенте.",
  "Нодира живёт в Самарканде.",
  "Она пишет о семье.",
  "В семье мама, папа, бабушка и брат Алишер.",
  "Алишер учится в школе и любит футбол.",
  "Он часто играет с друзьями.",
  "Нодира пишет и о себе: она учится в университете.",
  "Она будет учительницей.",
  "Вечером Нодира идёт на почту.",
  "Почта напротив университета.",
  "Анна ждёт письмо.",
  "Она радуется письму и улыбается.",
  "Потом она пишет ответ."
 ],
 "u": [
  "Nodira dugonasi Annaga xat yozadi.",
  "Anna Toshkentda yashaydi.",
  "Nodira Samarqandda yashaydi.",
  "U oila haqida yozadi.",
  "Oilada ona, ota, buvi va uka Alisher bor.",
  "Alisher maktabda oʻqiydi va futbolni yaxshi koʻradi.",
  "U tez-tez doʻstlari bilan oʻynaydi.",
  "Nodira oʻzi haqida ham yozadi: u universitetda oʻqiydi.",
  "U oʻqituvchi boʻladi.",
  "Kechqurun Nodira pochtaga boradi.",
  "Pochta universitetning roʻparasida.",
  "Anna xatni kutadi.",
  "U xatdan quvonadi va jilmayadi.",
  "Keyin u javob yozadi."
 ],
 "e": [
  "Nodira writes a letter to her friend Anna.",
  "Anna lives in Tashkent.",
  "Nodira lives in Samarkand.",
  "She writes about her family.",
  "In the family there are mom, dad, grandmother and brother Alisher.",
  "Alisher studies at school and loves football.",
  "He often plays with friends.",
  "Nodira writes about herself too: she studies at the university.",
  "She will be a teacher.",
  "In the evening Nodira goes to the post office.",
  "The post office is opposite the university.",
  "Anna is waiting for a letter.",
  "She is glad about the letter and smiles.",
  "Then she writes an answer."
 ]
};
LESSON.models=[
 {
  "ru": "Это брат. Я вижу брата. Нет брата. Я звоню брату. Я иду с братом. Я думаю о брате.",
  "uz": "Bu uka. Men ukamni koʻryapman. Ukam yoʻq. Men ukamga qoʻngʻiroq qilaman. Men ukam bilan ketyapman. Men ukam haqida oʻylayman.",
  "en": "This is a brother. I see my brother. There is no brother. I call my brother. I go with my brother. I think about my brother."
 },
 {
  "ru": "Я иду в парк. Я гуляю в парке. Я иду из парка. Мы идём к другу. Мы идём от друга. Мы идём с другом.",
  "uz": "Men parkka ketyapman. Men parkda sayr qilyapman. Men parkdan ketyapman. Biz doʻstimnikiga ketyapmiz. Biz doʻstimdan ketyapmiz. Biz doʻstim bilan ketyapmiz.",
  "en": "I am going to the park. I walk in the park. I am going from the park. We go to a friend. We go away from a friend. We go with a friend."
 },
 {
  "ru": "Я верю другу. Нодира радуется письму. Шум мешает Алишеру. Мама разрешает Алишеру гулять. Я обращаюсь к врачу.",
  "uz": "Men doʻstimga ishonaman. Nodira xatdan quvonadi. Shovqin Alisherga xalaqit beradi. Onasi Alisherga sayr qilishga ruxsat beradi. Men shifokorga murojaat qilaman.",
  "en": "I trust my friend. Nodira is glad about the letter. The noise disturbs Alisher. Mother allows Alisher to go out. I turn to the doctor."
 }
];
