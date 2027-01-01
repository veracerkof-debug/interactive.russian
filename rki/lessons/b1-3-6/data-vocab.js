// Словарь урока B1-3.6 «Образование пар: приставки и суффиксы; контроль» (итог модуля B1-3 «Вид глагола в контексте», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: работа и дом» (9 новых), 1 — «Повторите» (слова A1–B1-2.5, пары из A2-4 и «новые» слова уроков 3.1–3.5 — только как «повторите»).
// Новые (9): красить / покрасить, варить / сварить, благодарить / поблагодарить, ремонтировать / отремонтировать, продавать / продать, отдавать / отдать, надевать / надеть, объяснить, вылечить («объяснять» и «лечить» — A2, в словаре как «повторите»). Сверены по data-vocab.js всех уроков A1-0…B1-2.5 и по словарям 3.1–3.5: ни одного нет.
// Повторите: 27 видовых пар из A2-4 и B1-3.1–3.5 (три группы таблицы урока), «стоит запомнить» (брать — взять и др.), сигналы вида, будущее, начать/закончить/продолжать/перестать, императив.
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: рабо'та и дом","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["кра'сить / покра'сить","boʻyamoq (Ноди'ра покра'сила сте'ну. — Nodira devorni boʻyadi)","to paint (Ноди'ра покра'сила сте'ну. — Nodira painted the wall)",0,0],
 ["вари'ть / свари'ть","qaynatib pishirmoq (Она' свари'ла суп. — U shoʻrva pishirdi)","to boil, to cook in water (Она' свари'ла суп. — She cooked the soup)",0,0],
 ["благодари'ть / поблагодари'ть","minnatdorchilik bildirmoq (Я поблагодари'л дру'га. — Men doʻstimga rahmat aytdim)","to thank (Я поблагодари'л дру'га. — I thanked my friend)",0,0],
 ["ремонти'ровать / отремонти'ровать","taʼmirlamoq (Они' отремонти'ровали кварти'ру. — Ular kvartirani taʼmirlashdi)","to repair (Они' отремонти'ровали кварти'ру. — They repaired the flat)",0,0],
 ["продава'ть / прода'ть","sotmoq (Он про'дал маши'ну. — U mashinani sotdi)","to sell (Он про'дал маши'ну. — He sold the car)",0,0],
 ["отдава'ть / отда'ть","topshirmoq, qaytarib bermoq (Я о'тдал ключ. — Men kalitni topshirdim)","to give back, to hand over (Я о'тдал ключ. — I handed over the key)",0,0],
 ["надева'ть / наде'ть","kiymoq (Алише'р наде'л ку'ртку. — Alisher kurtkasini kiydi)","to put on clothes (Алише'р наде'л ку'ртку. — Alisher put on his jacket)",0,0],
 ["объясни'ть","tushuntirmoq (Ре'за объясни'л сло'во. — Reza soʻzni tushuntirdi)","to explain (Ре'за объясни'л сло'во. — Reza explained the word)",0,0],
 ["вы'лечить","sogʻaytirmoq, davolab tuzatmoq (Врач вы'лечил Ахма'да. — Shifokor Ahmadni sogʻaytirdi)","to cure (Врач вы'лечил Ахма'да. — The doctor cured Ahmad)",0,0],
 ["де'лать — сде'лать, писа'ть — написа'ть, чита'ть — прочита'ть, стро'ить — постро'ить","qilmoq, yozmoq, oʻqimoq, qurmoq (Я чита'л. Я прочита'л. — Men oʻqidim. Men oʻqib chiqdim)","to do, to write, to read, to build (Я чита'л. Я прочита'л. — I was reading. I read it through)",0,1],
 ["гото'вить — пригото'вить, смотре'ть — посмотре'ть, учи'ть — вы'учить, мыть — помы'ть","tayyorlamoq, qaramoq, oʻrganmoq, yuvmoq (Я учи'л. Я вы'учил. — Men oʻrgandim. Men yodlab oldim)","to cook, to watch, to learn, to wash (Я учи'л. Я вы'учил. — I was studying. I learned it)",0,1],
 ["плати'ть — заплати'ть, проси'ть — попроси'ть, звони'ть — позвони'ть","toʻlamoq, soʻramoq, qoʻngʻiroq qilmoq (Я звони'л. Я позвони'л. — Men qoʻngʻiroq qilib turdim. Men qoʻngʻiroq qildim)","to pay, to ask for, to call (Я звони'л. Я позвони'л. — I was calling. I called)",0,1],
 ["реши'ть — реша'ть, купи'ть — покупа'ть, показа'ть — пока'зывать, встре'тить — встреча'ть","yechmoq, sotib olmoq, koʻrsatmoq, kutib olmoq (Я реша'л. Я реши'л. — Men yechib turdim. Men yechdim)","to solve, to buy, to show, to meet (Я реша'л. Я реши'л. — I was solving. I solved it)",0,1],
 ["рассказа'ть — расска'зывать, откры'ть — открыва'ть, встать — встава'ть, забы'ть — забыва'ть","aytib bermoq, ochmoq, turmoq, unutmoq (Я забыва'л. Я забы'л. — Men unutib turdim. Men unutdim)","to tell, to open, to get up, to forget (Я забыва'л. Я забы'л. — I kept forgetting. I forgot)",0,1],
 ["получи'ть — получа'ть, прове'рить — проверя'ть, собра'ть — собира'ть","olmoq, tekshirmoq, yigʻmoq (Я получа'л. Я получи'л. — Men olib turdim. Men oldim)","to receive, to check, to collect (Я получа'л. Я получи'л. — I used to receive. I received)",0,1],
 ["брать — взять, говори'ть — сказа'ть, класть — положи'ть, ложи'ться — лечь, сади'ться — сесть","olmoq, aytmoq, qoʻymoq, yotmoq, oʻtirmoq (Я брал. Я взял. — Men olardim. Men oldim)","to take, to say, to put, to lie down, to sit down (Я брал. Я взял. — I used to take. I took)",0,1],
 ["что де'лал? что сде'лал? бу'ду чита'ть — прочита'ю","nima qilgan? nima qilib boʻlgan? oʻqiyman — oʻqib chiqaman","what was he doing? what did he do (and finish)? I will be reading — I will read through",0,1],
 ["весь ве'чер, ка'ждый день, наконе'ц, уже', ещё не","butun kechqurun, har kuni, nihoyat, allaqachon, hali … emas (Я ещё не написа'л. — Men hali yozmadim)","all evening, every day, at last, already, not yet (Я ещё не написа'л. — I have not written it yet)",0,1],
 ["нача'ть, зако'нчить, продолжа'ть, переста'ть + инфинити'в","boshlamoq, tugatmoq, davom ettirmoq, toʻxtamoq (Я нача'л чита'ть. — Men oʻqishni boshladim)","to begin, to finish, to continue, to stop (Я нача'л чита'ть. — I began to read)",0,1],
 ["объясня'ть, лечи'ть","tushuntirmoq, davolamoq (Ре'за объясня'ет слова'. Врач лечи'т. — Reza soʻzlarni tushuntiradi. Shifokor davolaydi)","to explain, to treat (Ре'за объясня'ет слова'. Врач лечи'т. — Reza explains the words. The doctor treats)",0,1],
 ["позвони'те — звони'те, не открыва'йте","qoʻngʻiroq qiling — qoʻngʻiroq qilib turing, ochmang (Позвони'те мне. — Menga qoʻngʻiroq qiling)","call once — keep calling, do not open (Позвони'те мне. — Call me)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["кра'сить / покра'сить","вари'ть / свари'ть","продава'ть / прода'ть","надева'ть / наде'ть","объясни'ть"];
