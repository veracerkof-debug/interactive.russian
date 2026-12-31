// Словарь урока A2-11.2 «Чтобы» (модуль A2-11 «Потому что, чтобы, если», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: цель» (новые), 1 — «Повторите» (слова A1–A2-10).
// Новые (13): зачем?, чтобы, цель, поступить, подарить, пригласить, сдать экзамен, отдохнуть, свободно, курсы, встретиться, поздравить, лекарство. «Зачем» встречалось только в готовых фразах, «чтобы» не вводилось; «познакомиться», «приду/придёт», «математика» не берутся (вне границы).
// Повторите (A1–A2-10): хотеть (хочу, хочет, хотим), купить / подарок / цветы, позвонить / написать, прийти (пришёл, пришла, пришли), университет / экзамен, аптека / магазин / вокзал, парк / футбол / играть, учить / говорить / работать, друг / друзья, идти / ехать / поехать, день рождения, билет.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301. Единая формула модуля (дословно в теории): «Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.»
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: цель","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["заче'м?","nima uchun? nima maqsadda? (Заче'м ты идёшь в апте'ку? — Nima uchun dorixonaga ketyapsan?)","what for? for what purpose? (Заче'м ты идёшь в апте'ку? — What are you going to the pharmacy for?)",0,0],
 ["что'бы","uchun, maqsadida (Я иду' в апте'ку, что'бы купи'ть лека'рство. — Men dori sotib olish uchun dorixonaga ketyapman)","in order to, so that (Я иду' в апте'ку, что'бы купи'ть лека'рство. — I am going to the pharmacy to buy medicine)",0,0],
 ["цель","maqsad (Цель — говори'ть свобо'дно. — Maqsad — erkin gapirish)","a goal, a purpose (Цель — говори'ть свобо'дно. — The goal is to speak fluently)",0,0],
 ["поступи'ть","oʻqishga kirmoq (А'нна хо'чет поступи'ть в университе'т. — Anna universitetga kirmoqchi)","to enter, to get into (А'нна хо'чет поступи'ть в университе'т. — Anna wants to get into the university)",0,0],
 ["подари'ть","sovgʻa qilmoq (Ноди'ра хо'чет подари'ть цветы' ма'ме. — Nodira gulni onasiga sovgʻa qilmoqchi)","to give as a present (Ноди'ра хо'чет подари'ть цветы' ма'ме. — Nodira wants to give the flowers to her mother)",0,0],
 ["пригласи'ть","taklif qilmoq (Ахма'д хо'чет пригласи'ть друзе'й. — Ahmad doʻstlarini taklif qilmoqchi)","to invite (Ахма'д хо'чет пригласи'ть друзе'й. — Ahmad wants to invite his friends)",0,0],
 ["сдать экза'мен","imtihon topshirmoq (Мари'я хо'чет сдать экза'мен. — Mariya imtihon topshirmoqchi)","to take an exam, to pass an exam (Мари'я хо'чет сдать экза'мен. — Maria wants to take the exam)",0,0],
 ["отдохну'ть","dam olmoq (Мы е'дем в Бухару', что'бы отдохну'ть. — Dam olish uchun Buxoroga ketyapmiz)","to have a rest (Мы е'дем в Бухару', что'бы отдохну'ть. — We are going to Bukhara to have a rest)",0,0],
 ["свобо'дно","erkin, ravon (Ре'за хо'чет говори'ть свобо'дно. — Reza ravon gapirmoqchi)","fluently, freely (Ре'за хо'чет говори'ть свобо'дно. — Reza wants to speak fluently)",0,0],
 ["ку'рсы","kurslar (Ноди'ра хо'дит на ку'рсы. — Nodira kurslarga qatnaydi)","courses (Ноди'ра хо'дит на ку'рсы. — Nodira goes to courses)",0,0],
 ["встре'титься","uchrashmoq (Мы хоти'м встре'титься с друзья'ми. — Doʻstlar bilan uchrashmoqchimiz)","to meet, to get together (Мы хоти'м встре'титься с друзья'ми. — We want to meet our friends)",0,0],
 ["поздра'вить","tabriklamoq (Алише'р хо'чет поздра'вить ма'му. — Alisher onasini tabriklamoqchi)","to congratulate (Алише'р хо'чет поздра'вить ма'му. — Alisher wants to congratulate his mother)",0,0],
 ["лека'рство","dori (Ну'жно купи'ть лека'рство. — Dori sotib olish kerak)","medicine (Ну'жно купи'ть лека'рство. — We need to buy medicine)",0,0],
 ["хочу', хо'чет, хоти'м","xohlayman, xohlaydi, xohlaymiz (Я хочу' говори'ть свобо'дно. — Men ravon gapirishni xohlayman)","I want, he or she wants, we want (Я хочу' говори'ть свобо'дно. — I want to speak fluently)",0,1],
 ["купи'ть, пода'рок, цветы'","sotib olmoq, sovgʻa, gullar (Алише'р хо'чет купи'ть цветы'. — Alisher gul sotib olmoqchi)","to buy, a present, flowers (Алише'р хо'чет купи'ть цветы'. — Alisher wants to buy flowers)",0,1],
 ["позвони'ть, написа'ть","qoʻngʻiroq qilmoq, yozmoq (Ноди'ра хо'чет позвони'ть Ахма'ду. — Nodira Ahmadga qoʻngʻiroq qilmoqchi)","to call, to write (Ноди'ра хо'чет позвони'ть Ахма'ду. — Nodira wants to call Ahmad)",0,1],
 ["прийти': пришёл, пришла', пришли'","kelmoq: keldi, keldi, kelishdi (Ахма'д пришёл. Ноди'ра пришла'. — Ahmad keldi. Nodira keldi)","to come: he came, she came, they came (Ахма'д пришёл. Ноди'ра пришла'. — Ahmad came. Nodira came)",0,1],
 ["университе'т, экза'мен","universitet, imtihon (Мари'я в университе'те. — Mariya universitetda)","a university, an exam (Мари'я в университе'те. — Maria is at the university)",0,1],
 ["апте'ка, магази'н, вокза'л","dorixona, doʻkon, vokzal (Э'то апте'ка. — Bu dorixona)","a pharmacy, a shop, a station (Э'то апте'ка. — This is a pharmacy)",0,1],
 ["парк, футбо'л, игра'ть","bogʻ, futbol, oʻynamoq (Алише'р лю'бит футбо'л. — Alisher futbolni yaxshi koʻradi)","a park, football, to play (Алише'р лю'бит футбо'л. — Alisher likes football)",0,1],
 ["учи'ть, говори'ть, рабо'тать","oʻrganmoq, gapirmoq, ishlamoq (Кейт у'чит ру'сский язы'к. — Keyt rus tilini oʻrganadi)","to learn, to speak, to work (Кейт у'чит ру'сский язы'к. — Kate is learning Russian)",0,1],
 ["друг, друзья'","doʻst, doʻstlar (Ахма'д — друг Ноди'ры. — Ahmad — Nodiraning doʻsti)","a friend, friends (Ахма'д — друг Ноди'ры. — Ahmad is Nodira's friend)",0,1],
 ["идти', е'хать, пое'хать","bormoq, ketmoq, yoʻlga chiqmoq (Мы е'дем в Бухару'. — Biz Buxoroga ketyapmiz)","to go on foot, to go by transport, to set off (Мы е'дем в Бухару'. — We are going to Bukhara)",0,1],
 ["день рожде'ния","tugʻilgan kun (Сего'дня у ма'мы день рожде'ния. — Bugun onamning tugʻilgan kuni)","a birthday (Сего'дня у ма'мы день рожде'ния. — Today is Mum's birthday)",0,1],
 ["биле'т","bilet (Мне ну'жен биле'т. — Menga bilet kerak)","a ticket (Мне ну'жен биле'т. — I need a ticket)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["заче'м?","что'бы","цель","отдохну'ть","пригласи'ть","подари'ть"];
