// Данные урока B1-1.1 «Таблица шести падежей: вопросы и окончания» (модуль B1-1 «Падежи: система»): диалоги, ситуации, текст «Неделя студентов», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-13.3 и слова этого урока; формы падежей — только формы слов-образцов таблицы (стол, слово, окно, море; студент, учитель; женщина, неделя, тетрадь, дверь) и формы, уже встречавшиеся в A2-1…A2-8. Единая формула модуля (дословно в теории): «Кто́? Кого́? Кому́? Кем? О ком? — шесть падежей. Мой, э́тот, весь, все меняются, как существи́тельное. Двадцать, пятьдеся́т, сто тоже склоняются.»
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд; студенты, друзья), Кейт 24 (Ташкент, учительница английского), Реза Карими 34 (Тегеран → Ташкент, переводчик). Безымянный: клиент (на «вы» с Резой).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. В университете",
  "l": [
   ["Ахма'д: ","Нодира, привет! Когда у тебя зачёт?","Nodira, salom! Sening zachyoting qachon?","Hi, Nodira! When is your test?"],
   ["Ноди'ра: ","Зачёт в среду. Преподаватель даёт студентам учебник и задание.","Zachyot chorshanba kuni. Oʻqituvchi talabalarga darslik va topshiriq beradi.","The test is on Wednesday. The teacher gives the students a textbook and an assignment."],
   ["Ахма'д: ","Ты пишешь конспект? Я думаю о зачёте, но не пишу.","Sen konspekt yozyapsanmi? Men zachyot haqida oʻylayapman, lekin yozmayapman.","Are you writing notes? I am thinking about the test but I am not writing."],
   ["Ноди'ра: ","Да, я пишу конспект в тетради. Завтра я дам тебе конспект.","Ha, men konspektni daftarga yozyapman. Ertaga senga konspektni beraman.","Yes, I am writing notes in a notebook. Tomorrow I will give you the notes."],
   ["Ахма'д: ","Спасибо! Вечером я позвоню тебе.","Rahmat! Kechqurun senga qoʻngʻiroq qilaman.","Thanks! In the evening I will call you."]
  ]
 },
 {
  "t": "Диалог 2. Перевод документа",
  "l": [
   ["Клие'нт: ","Здравствуйте! Вы переводчик? Мне нужен перевод документа.","Assalomu alaykum! Siz tarjimonmisiz? Menga hujjatning tarjimasi kerak.","Hello! Are you a translator? I need a translation of a document."],
   ["Ре'за: ","Здравствуйте! Да. Для кого перевод?","Assalomu alaykum! Ha. Tarjima kim uchun?","Hello! Yes. Who is the translation for?"],
   ["Клие'нт: ","Для директора. Я сотрудник отдела. Вот документ.","Direktor uchun. Men boʻlim xodimiman. Mana hujjat.","For the director. I am an employee of the department. Here is the document."],
   ["Ре'за: ","Спасибо. Перевод будет в пятницу. Я позвоню вам.","Rahmat. Tarjima juma kuni tayyor boʻladi. Men sizga qoʻngʻiroq qilaman.","Thank you. The translation will be ready on Friday. I will call you."]
  ]
 },
 {
  "t": "Диалог 3. Таблица падежей",
  "l": [
   ["Кейт: ","Ахмад, ты можешь мне помочь? Я пишу письмо подруге. Как правильно: «подруга», «подруге» или «подругу»?","Ahmad, menga yordam bera olasanmi? Men dugonamga xat yozyapman. Qaysi biri toʻgʻri: «подруга», «подруге» yoki «подругу»?","Ahmad, can you help me? I am writing a letter to a friend. Which is right: «подруга», «подруге» or «подругу»?"],
   ["Ахма'д: ","Вопрос — кому? Значит, подруге. Окончание -е. А «я вижу подругу» — вопрос кого, окончание -у.","Savol — кому? Demak, подруге (-е). «Я вижу подругу» da savol — кого: -у.","The question is кому? So подруге, the ending is -е. And in «я вижу подругу» the question is кого, the ending is -у."],
   ["Кейт: ","Теперь понятно! Смотрю на вопрос и на слово.","Endi tushunarli! Savolga va soʻzga qarayman.","Now it is clear! I look at the question and at the word."],
   ["Ахма'д: ","Да. «Подруга» — «подруге», «учитель» — «учителю», «окно» — «окну».","Ha. «Подруга» — «подруге», «учитель» — «учителю», «окно» — «окну».","Yes. «Подруга» gives «подруге», «учитель» gives «учителю», «окно» gives «окну»."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Кто? Кого? Кому? — задание, учебник, отчёт",
  "l": [
   ["Преподаватель даёт студентам задание и учебник. Студенты читают учебник.","Oʻqituvchi talabalarga topshiriq va darslik beradi. Talabalar darslikni oʻqiydi.","The teacher gives the students an assignment and a textbook. The students read the textbook."],
   ["Сотрудник пишет отчёт. Он даёт отчёт директору. Директор читает отчёт.","Xodim hisobot yozadi. U hisobotni direktorga beradi. Direktor hisobotni oʻqiydi.","An employee writes a report. He gives the report to the director. The director reads the report."]
  ]
 },
 {
  "t": "Где? Куда? Откуда?",
  "l": [
   ["Сотрудник в отделе. Он идёт из отдела к директору. Потом он идёт домой.","Xodim boʻlimda. U boʻlimdan direktorning oldiga ketyapti. Keyin u uyga ketadi.","The employee is in the department. He goes from the department to the director. Then he goes home."],
   ["Студенты на семинаре. После семинара Нодира идёт в кафе с подругой.","Talabalar seminarda. Seminardan keyin Nodira dugonasi bilan kafega ketadi.","The students are at a seminar. After the seminar Nodira goes to a cafe with a friend."]
  ]
 },
 {
  "t": "С кем? О ком? О чём?",
  "l": [
   ["Реза говорит с клиентом о документе. Он работает с документом.","Reza mijoz bilan hujjat haqida gaplashadi. U hujjat bilan ishlaydi.","Reza talks with the client about the document. He works with the document."],
   ["Нодира пишет конспект в тетради. Она думает о зачёте и о семинаре.","Nodira konspektni daftarga yozadi. U zachyot va seminar haqida oʻylaydi.","Nodira writes notes in a notebook. She thinks about the test and about the seminar."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Неделя студентов»",
 "s": [
  "Нодира — студентка университета.",
  "В понедельник у неё семинар.",
  "Преподаватель даёт студентам задание и учебник.",
  "Зачёт в среду.",
  "Нодира пишет конспект в тетради, а тетрадь лежит на столе.",
  "Ахмад — её друг. Он читает учебник и думает о зачёте.",
  "Во вторник вечером Ахмад звонит Нодире и спрашивает о конспекте.",
  "Нодира даёт тетрадь Ахмаду.",
  "После зачёта Нодира идёт домой с подругой.",
  "Ахмад идёт в кафе с друзьями."
 ],
 "u": [
  "Nodira — universitet talabasi.",
  "Dushanba kuni uning seminari bor.",
  "Oʻqituvchi talabalarga topshiriq va darslik beradi.",
  "Zachyot chorshanba kuni.",
  "Nodira konspektni daftarga yozadi, daftar esa stolda yotibdi.",
  "Ahmad — uning doʻsti. U darslikni oʻqiydi va zachyot haqida oʻylaydi.",
  "Seshanba kuni kechqurun Ahmad Nodiraga qoʻngʻiroq qiladi va konspekt haqida soʻraydi.",
  "Nodira daftarni Ahmadga beradi.",
  "Zachyotdan keyin Nodira dugonasi bilan uyga ketadi.",
  "Ahmad doʻstlari bilan kafega ketadi."
 ],
 "e": [
  "Nodira is a university student.",
  "On Monday she has a seminar.",
  "The teacher gives the students an assignment and a textbook.",
  "The test is on Wednesday.",
  "Nodira writes notes in a notebook, and the notebook is on the table.",
  "Ahmad is her friend. He reads the textbook and thinks about the test.",
  "On Tuesday evening Ahmad calls Nodira and asks about the notes.",
  "Nodira gives the notebook to Ahmad.",
  "After the test Nodira goes home with a friend.",
  "Ahmad goes to a cafe with his friends."
 ]
};
LESSON.models=[
 {
  "ru": "Это учитель. Я вижу учителя. Я звоню учителю. Я иду с учителем. Я думаю об учителе.",
  "uz": "Bu oʻqituvchi. Men oʻqituvchini koʻryapman. Men oʻqituvchiga qoʻngʻiroq qilaman. Men oʻqituvchi bilan ketyapman. Men oʻqituvchi haqida oʻylayman.",
  "en": "This is a teacher. I see the teacher. I call the teacher. I go with the teacher. I think about the teacher."
 },
 {
  "ru": "Это студенты. Нет студентов. Я звоню студентам. Я говорю со студентами. Мы говорим о студентах.",
  "uz": "Bular talabalar. Talabalar yoʻq. Men talabalarga qoʻngʻiroq qilaman. Men talabalar bilan gaplashyapman. Biz talabalar haqida gapiryapmiz.",
  "en": "These are students. There are no students. I call the students. I talk with the students. We talk about the students."
 }
];
