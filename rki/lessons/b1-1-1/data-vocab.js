// Словарь урока B1-1.1 «Таблица шести падежей: вопросы и окончания» (модуль B1-1 «Падежи: система», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–A2-13: вопросы падежей, предлоги, слова-образцы таблицы, глаголы).
// Новые (12): склоняться, окончание, семинар, зачёт, конспект, учебник, документ, отчёт, отдел, сотрудник, директор, перевод («перевод» вводится здесь — впервые встречается в диалоге 2; в B1-1.4 — «повторите»; «сотрудник» — «новое» только здесь). Слова сверены по data-vocab.js всех уроков A1-0…A2-13.3: ни в одном нет («окончание» встречалось только в объяснениях, как слово-карточка не вводилось).
// Повторите (A1–A2-13): вопросы падежей, предлоги по падежам, слова-образцы (стол, слово, окно, море; студент, учитель; женщина, неделя, тетрадь, дверь), глаголы (видеть, любить, ждать, звонить, писать, помогать, давать, думать, говорить).
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: слова' и оконча'ния","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["склоня'ться / склоня'ется, склоня'ются","turlanmoq, kelishiklar boʻyicha oʻzgarmoq (Сло'во склоня'ется. — Soʻz turlanadi)","to be declined, to change by case (Сло'во склоня'ется. — The word is declined)",0,0],
 ["оконча'ние","soʻz oxiri, qoʻshimcha (Оконча'ние -у. — -у qoʻshimchasi)","an ending (Оконча'ние -у. — The ending -у)",0,0],
 ["семина'р","seminar (Семина'р в понеде'льник. — Seminar dushanba kuni)","a seminar (Семина'р в понеде'льник. — The seminar is on Monday)",0,0],
 ["зачёт","zachyot, sinov (Зачёт в сре'ду. — Zachyot chorshanba kuni)","a pass-fail test (Зачёт в сре'ду. — The test is on Wednesday)",0,0],
 ["конспе'кт","konspekt (Я пишу' конспе'кт. — Men konspekt yozyapman)","lecture notes (Я пишу' конспе'кт. — I am writing notes)",0,0],
 ["уче'бник","darslik (Уче'бник на столе'. — Darslik stolda)","a textbook (Уче'бник на столе'. — The textbook is on the table)",0,0],
 ["докуме'нт","hujjat (Вот докуме'нт. — Mana hujjat)","a document (Вот докуме'нт. — Here is the document)",0,0],
 ["отчёт","hisobot (Я пишу' отчёт. — Men hisobot yozyapman)","a report (Я пишу' отчёт. — I am writing a report)",0,0],
 ["отде'л","boʻlim (Он рабо'тает в отде'ле. — U boʻlimda ishlaydi)","a department (Он рабо'тает в отде'ле. — He works in a department)",0,0],
 ["сотру'дник","xodim (Э'то сотру'дник отде'ла. — Bu boʻlim xodimi)","an employee (Э'то сотру'дник отде'ла. — This is an employee of the department)",0,0],
 ["дире'ктор","direktor (Дире'ктор в о'фисе. — Direktor ofisda)","a director, a principal (Дире'ктор в о'фисе. — The director is in the office)",0,0],
 ["перево'д","tarjima (Вот перево'д. — Mana tarjima)","a translation (Вот перево'д. — Here is the translation)",0,0],
 ["кто? что? — кого'? чего'? — кому'? чему'?","kim? nima? — kimni? nimani? — kimga? nimaga?","who? what? — whom? of what? — to whom? to what?",0,1],
 ["кем? чем? — о ком? о чём?","kim bilan? nima bilan? — kim haqida? nima haqida?","with whom? with what? — about whom? about what?",0,1],
 ["в, на; из, с; у, от, до, без, для","predloglar: «в, на» — qayerda, qayerga; «из, с» — qayerdan; «у, от, до, без, для»","prepositions: «в, на» — where, where to; «из, с» — from; «у, от, до, без, для»",0,1],
 ["к, по; над, под, пе'ред, за; о","predloglar: «к, по» — kimga; «над, под, пе'ред, за» — ustida, ostida, oldida, orqasida; «о» — kim haqida","prepositions: «к, по» — to; «над, под, пе'ред, за» — above, under, in front of, behind; «о» — about",0,1],
 ["стол, окно', сло'во, мо'ре","stol, deraza, soʻz, dengiz (Э'то сло'во. — Bu soʻz)","a table, a window, a word, the sea (Э'то сло'во. — This is a word)",0,1],
 ["студе'нт, учи'тель","talaba, oʻqituvchi (Э'то студе'нт. — Bu talaba)","a student, a teacher (Э'то студе'нт. — This is a student)",0,1],
 ["же'нщина, неде'ля, тетра'дь, дверь","ayol, hafta, daftar, eshik (Э'то тетра'дь. — Bu daftar)","a woman, a week, a notebook, a door (Э'то тетра'дь. — This is a notebook)",0,1],
 ["ви'деть, люби'ть, ждать","koʻrmoq, sevmoq, kutmoq (Я ви'жу студе'нта. — Men talabani koʻryapman)","to see, to love, to wait (Я ви'жу студе'нта. — I see the student)",0,1],
 ["звони'ть, писа'ть, помога'ть, дава'ть","qoʻngʻiroq qilmoq, yozmoq, yordam bermoq, bermoq (Я звоню' учи'телю. — Men oʻqituvchiga qoʻngʻiroq qilaman)","to call, to write, to help, to give (Я звоню' учи'телю. — I call the teacher)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["склоня'ться / склоня'ется, склоня'ются","оконча'ние","зачёт","конспе'кт","отчёт"];
