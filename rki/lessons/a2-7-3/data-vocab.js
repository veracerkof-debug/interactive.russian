LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-7.3 «Кем работать? Кем быть?» (модуль A2-7 «С кем? Чем?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: кем?» (новые), 1 — «Повторите» (слова из прежних уроков и их формы «кем?»).
// Новые (13): школьник (школьником), инженер (инженером), студент (студентом), студентка (студенткой), водитель (водителем), повар (поваром), медсестра (медсестрой), гид (гидом), садовод (садоводом), стать (стал, стала, стану), лечить (лечу, лечит), водить (вожу, водит), мечта. Повторите (8): кем?, врач (врачом), учитель (учителем), учительница (учительницей), продавец (продавцом), официант (официантом), работать (работаю, работает), быть (был, была, будет).
// Формы врачом, учителем, продавцом, официантом (и «кем?») известны из A1-10.3 как готовые формы; здесь они впервые становятся образцом для всех. Правило образования исчерпывающе не даётся: образцы и таблица готовых слов.
// Граница знаний: слова A1-0 … A2-6.5 и слова этого урока. Единая формула модуля (дословно в теории): «С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: кем?","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["инжене'р / инжене'ром","muhandis / muhandis boʻlib (Серге'й рабо'тает инжене'ром. — Sergey muhandis boʻlib ishlaydi)","an engineer / as an engineer (Серге'й рабо'тает инжене'ром. — Sergey works as an engineer)",0,0],
 ["студе'нт / студе'нтом","talaba / talaba boʻlib (Мой брат бу'дет студе'нтом. — Akam talaba boʻladi)","a student, m. / as a student (Мой брат бу'дет студе'нтом. — My brother will be a student)",0,0],
 ["студе'нтка / студе'нткой","talaba, qiz / talaba boʻlib (Она' была' студе'нткой. — U talaba edi)","a student, f. / as a student (Она' была' студе'нткой. — She was a student)",0,0],
 ["води'тель / води'телем","haydovchi / haydovchi boʻlib (Он рабо'тает води'телем. — U haydovchi boʻlib ishlaydi)","a driver / as a driver (Он рабо'тает води'телем. — He works as a driver)",0,0],
 ["по'вар / по'варом","oshpaz / oshpaz boʻlib (Он рабо'тает по'варом в кафе'. — U kafede oshpaz boʻlib ishlaydi)","a cook / as a cook (Он рабо'тает по'варом в кафе'. — He works as a cook in a café)",0,0],
 ["медсестра' / медсестро'й","hamshira / hamshira boʻlib (Она' рабо'тает медсестро'й. — U hamshira boʻlib ishlaydi)","a nurse / as a nurse (Она' рабо'тает медсестро'й. — She works as a nurse)",0,0],
 ["гид / ги'дом","gid / gid boʻlib (Он рабо'тает ги'дом. — U gid boʻlib ishlaydi)","a guide / as a guide (Он рабо'тает ги'дом. — He works as a guide)",0,0],
 ["садово'д / садово'дом","bogʻbon / bogʻbon boʻlib (Де'душка Абдулла' ра'ньше был садово'дом. — Bobo Abdulla ilgari bogʻbon edi)","a gardener / as a gardener (Де'душка Абдулла' ра'ньше был садово'дом. — Grandfather Abdulla was a gardener before)",0,0],
 ["стать: стал, стала', ста'ну","boʻlmoq (kasb boʻlish): boʻldi, boʻlaman (Я хочу' стать врачо'м. — Men shifokor boʻlmoqchiman)","to become: became, I will become (Я хочу' стать врачо'м. — I want to become a doctor)",0,0],
 ["лечи'ть: лечу', лечи'т","davolamoq: davolayman, davolaydi (Врач лечи'т люде'й. — Shifokor odamlarni davolaydi)","to treat a patient: I treat, he treats (Врач лечи'т люде'й. — A doctor treats people)",0,0],
 ["води'ть: вожу', во'дит","haydamoq: haydayman, haydaydi (Води'тель во'дит авто'бус. — Haydovchi avtobus haydaydi)","to drive: I drive, he drives (Води'тель во'дит авто'бус. — The driver drives a bus)",0,0],
 ["шко'льник, шко'льница / шко'льником, шко'льницей","maktab oʻquvchisi / maktab oʻquvchisi boʻlib (Ра'ньше я был шко'льником. — Ilgari men maktab oʻquvchisi edim)","a schoolboy, a schoolgirl / as a schoolboy, as a schoolgirl (Ра'ньше я был шко'льником. — Before, I was a schoolboy)",0,0],
 ["мечта'","orzu (Моя' мечта' — стать ги'дом. — Mening orzuim — gid boʻlish)","a dream (Моя' мечта' — стать ги'дом. — My dream is to become a guide)",0,0],
 ["кем?","kim boʻlib? (Кем ты рабо'таешь? — Sen kim boʻlib ishlaysan?)","as whom? (Кем ты рабо'таешь? — What do you work as?)",0,1],
 ["врач / врачо'м","shifokor / shifokor boʻlib (Лари'са рабо'тает врачо'м. — Larisa shifokor boʻlib ishlaydi)","a doctor / as a doctor (Лари'са рабо'тает врачо'м. — Larisa works as a doctor)",0,1],
 ["учи'тель / учи'телем","oʻqituvchi / oʻqituvchi boʻlib (Па'па рабо'тает учи'телем. — Dadam oʻqituvchi boʻlib ishlaydi)","a teacher, m. / as a teacher (Па'па рабо'тает учи'телем. — Father works as a teacher)",0,1],
 ["учи'тельница / учи'тельницей","oʻqituvchi, ayol / oʻqituvchi boʻlib (Кейт рабо'тает учи'тельницей. — Keyt oʻqituvchi boʻlib ishlaydi)","a teacher, f. / as a teacher (Кейт рабо'тает учи'тельницей. — Kate works as a teacher)",0,1],
 ["продаве'ц / продавцо'м","sotuvchi / sotuvchi boʻlib (Он рабо'тает продавцо'м в магази'не. — U doʻkonda sotuvchi boʻlib ishlaydi)","a shop assistant / as a shop assistant (Он рабо'тает продавцо'м в магази'не. — He works as a shop assistant in a shop)",0,1],
 ["официа'нт / официа'нтом","ofitsiant / ofitsiant boʻlib (Он рабо'тает официа'нтом в кафе'. — U kafede ofitsiant boʻlib ishlaydi)","a waiter / as a waiter (Он рабо'тает официа'нтом в кафе'. — He works as a waiter in a café)",0,1],
 ["рабо'тать: рабо'таю, рабо'тает","ishlamoq: ishlayman, ishlaydi (Я рабо'таю врачо'м. — Men shifokor boʻlib ishlayman)","to work: I work, he works (Я рабо'таю врачо'м. — I work as a doctor)",0,1],
 ["быть: был, была', бу'дет","boʻlmoq: edi, boʻladi (Ра'ньше он был води'телем. — Ilgari u haydovchi edi)","to be: was, will be (Ра'ньше он был води'телем. — Before, he was a driver)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["инжене'р / инжене'ром","води'тель / води'телем","по'вар / по'варом","медсестра' / медсестро'й","гид / ги'дом","стать: стал, стала', ста'ну","мечта'"];
