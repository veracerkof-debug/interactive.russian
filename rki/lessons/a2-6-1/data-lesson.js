// Данные урока A2-6.1 «Кому? Подруге, брату» (модуль A2-6 «Кому?»): диалоги, ситуации, текст «Воскресенье», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-5.3 и слова этого урока. Единая формула модуля (дословно в теории): «Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.»
// Здесь только дательный падеж СУЩЕСТВИТЕЛЬНЫХ единственного числа (подруге, брату, маме, Нодире, Алишеру, учителю) после глаголов звонить, писать, помогать, давать, дарить, показывать, говорить, отправлять, объяснять, покупать; мн. ч. (детям, друзьям) — одной строкой, готовыми словами. «К + дательный», «по», возраст, «нужно/нравится» с существительными — НЕ здесь (другие уроки модуля).
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог), Алишер 12 (её брат, школьник), Ахмад 22 (Самарканд, друг Нодиры, любит фотографию), Анна 15 (Ташкент, подруга Нодиры по переписке), Кейт 24 (Ташкент, учительница английского). Безымянные: мама, учитель, учительница, кассир.
// Колорит: День учителя — 1 октября, детям принято дарить цветы учителям [А, uzbekistan-obshchee.md, раздел 5]; «Marhamat!» [А, narody/uzbek.md, раздел 12, п. 1]; письма и открытки на почте.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. Дома",
  "l": [
   ["Алише'р: ","Нодира, кому ты звонишь?","Nodira opa, kimga qoʻngʻiroq qilyapsiz?","Nodira, whom are you calling?"],
   ["Ноди'ра: ","Подруге. А ты кому пишешь?","Dugonamga. Sen kimga yozyapsan?","My friend. And whom are you writing to?"],
   ["Алише'р: ","Я пишу сообщение другу.","Men doʻstimga xabar yozyapman.","I am writing a message to a friend."],
   ["Ноди'ра: ","Хорошо. А я потом помогаю маме.","Yaxshi. Men esa keyin onamga yordam beraman.","Good. And later I help my mother."],
   ["Алише'р: ","И я помогаю маме.","Men ham onamga yordam beraman.","I help my mother too."]
  ]
 },
 {
  "t": "Диалог 2. День учителя",
  "l": [
   ["Ма'ма: ","Алишер, что это?","Alisher, bu nima?","Alisher, what is this?"],
   ["Алише'р: ","Это цветы. Сегодня день учителя. Я дарю цветы учительнице.","Bu gullar. Bugun oʻqituvchilar kuni. Men gullarni oʻqituvchimga sovgʻa qilaman.","These are flowers. Today is Teacher's Day. I give the flowers to my teacher."],
   ["Ма'ма: ","А что ты даришь учителю?","Oʻqituvchiga-chi, nima sovgʻa qilasan?","And what do you give to the (male) teacher?"],
   ["Алише'р: ","Открытку. Я дарю открытку учителю.","Otkritka. Men otkritkani oʻqituvchiga sovgʻa qilaman.","A card. I give the card to the teacher."],
   ["Ма'ма: ","Хорошо!","Yaxshi!","Good!"]
  ]
 },
 {
  "t": "Диалог 3. На почте",
  "l": [
   ["Касси'р: ","Здравствуйте! Что вам нужно?","Assalomu alaykum! Sizga nima kerak?","Hello! What do you need?"],
   ["Кейт: ","Здравствуйте! Я отправляю письмо подруге.","Assalomu alaykum! Men xatni dugonamga joʻnatyapman.","Hello! I am sending a letter to my friend."],
   ["Касси'р: ","Хорошо. Дайте, пожалуйста, письмо.","Yaxshi. Iltimos, xatni bering.","Good. Give me the letter, please."],
   ["Кейт: ","Пожалуйста. И ещё я отправляю открытку маме.","Marhamat. Yana onamga otkritka joʻnatyapman.","Here you are. And I am also sending a card to my mother."],
   ["Касси'р: ","Хорошо. Спасибо!","Yaxshi. Rahmat!","Good. Thank you!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Кому звоним? Кому пишем?",
  "l": [
   ["Я звоню подруге. Нодира звонит маме. Алишер звонит сестре.","Men dugonamga qoʻngʻiroq qilaman. Nodira onasiga qoʻngʻiroq qiladi. Alisher opasiga qoʻngʻiroq qiladi.","I call my friend. Nodira calls her mother. Alisher calls his sister."],
   ["Алишер пишет сообщение другу. Анна пишет письмо Нодире. Нодира отправляет открытку Анне.","Alisher doʻstiga xabar yozadi. Anna Nodiraga xat yozadi. Nodira Annaga otkritka joʻnatadi.","Alisher writes a message to a friend. Anna writes a letter to Nodira. Nodira sends a card to Anna."]
  ]
 },
 {
  "t": "Кому даём? Кому дарим?",
  "l": [
   ["Нодира дарит цветы учительнице. Алишер дарит открытку учителю. Я дарю конфеты бабушке.","Nodira oʻqituvchiga gul sovgʻa qiladi. Alisher oʻqituvchiga otkritka sovgʻa qiladi. Men buvimga konfet sovgʻa qilaman.","Nodira gives flowers to her teacher. Alisher gives a card to his teacher. I give sweets to my grandmother."],
   ["Мама даёт чай дедушке. Я даю книгу брату. Ахмад даёт книгу Алишеру.","Onam bobomga choy beradi. Men kitobni akamga beraman. Ahmad Alisherga kitob beradi.","Mother gives tea to grandfather. I give a book to my brother. Ahmad gives a book to Alisher."]
  ]
 },
 {
  "t": "Кому помогаем? Кому показываем? Кому объясняем?",
  "l": [
   ["Нодира помогает маме. Алишер помогает папе. Мы помогаем дедушке.","Nodira onasiga yordam beradi. Alisher otasiga yordam beradi. Biz bobomizga yordam beramiz.","Nodira helps her mother. Alisher helps his father. We help our grandfather."],
   ["Ахмад показывает фотографии Нодире. Нодира объясняет правило Алишеру. Учитель объясняет правило ученику.","Ahmad Nodiraga fotosuratlarni koʻrsatadi. Nodira Alisherga qoidani tushuntiradi. Oʻqituvchi oʻquvchiga qoidani tushuntiradi.","Ahmad shows photos to Nodira. Nodira explains the rule to Alisher. The teacher explains the rule to a pupil."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Воскресенье»",
 "s": [
  "Меня зовут Нодира. Я студентка. Сегодня воскресенье.",
  "Я дома. Я пишу письмо бабушке и дедушке.",
  "Потом я звоню подруге.",
  "Алишер — мой брат. Я объясняю ему правило.",
  "Маме я даю чай.",
  "Ахмаду я отправляю сообщение."
 ],
 "u": [
  "Mening ismim Nodira. Men talabaman. Bugun yakshanba.",
  "Men uydaman. Men buvim va bobomga xat yozyapman.",
  "Keyin dugonamga qoʻngʻiroq qilaman.",
  "Alisher — mening ukam. Men unga qoidani tushuntiraman.",
  "Onamga choy beraman.",
  "Ahmadga xabar joʻnataman."
 ],
 "e": [
  "My name is Nodira. I am a student. Today is Sunday.",
  "I am at home. I write a letter to my grandmother and grandfather.",
  "Then I call my friend.",
  "Alisher is my brother. I explain the rule to him.",
  "I give tea to my mother.",
  "I send a message to Ahmad."
 ]
};
LESSON.models=[
 {
  "ru": "Подруга — подруге: Я звоню подруге. Сестра — сестре: Я пишу письмо сестре.",
  "uz": "Dugona — dugonaga: Men dugonamga qoʻngʻiroq qilaman. Opa — opaga: Men opamga xat yozaman.",
  "en": "A friend — to a friend: I call my friend. A sister — to a sister: I write a letter to my sister."
 },
 {
  "ru": "Брат — брату: Я даю книгу брату. Друг — другу: Я помогаю другу.",
  "uz": "Aka — akaga: Men kitobni akamga beraman. Doʻst — doʻstga: Men doʻstimga yordam beraman.",
  "en": "A brother — to a brother: I give a book to my brother. A friend — to a friend: I help my friend."
 },
 {
  "ru": "Учитель — учителю: Я дарю открытку учителю. Мама — маме: Я отправляю письмо маме.",
  "uz": "Oʻqituvchi — oʻqituvchiga: Men oʻqituvchiga otkritka sovgʻa qilaman. Ona — onaga: Men onamga xat joʻnataman.",
  "en": "A teacher — to a teacher: I give a card to my teacher. A mother — to a mother: I send a letter to my mother."
 }
];
