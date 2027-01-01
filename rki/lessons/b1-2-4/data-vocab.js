// Словарь урока B1-2.4 «Управление глагола» (модуль B1-2 «Предлоги и значения падежей», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-1: вопросы падежей, глаголы с падежом, слова-интересы, люди, слова для таблицы).
// Новые (8): увлекаться, гордиться, зависеть, нуждаться, управление, опыт, поддержка, темнота. «Интересоваться» и «заниматься» (A2-7.5), «результат» (A2-11.1), «успех» (A2-13.1) уже известны — в «Повторите». Слова сверены по data-vocab.js всех уроков A1-0…B1-2.3 (ударение и падеж — по орфоэпическому словарю).
// Повторите (A1–B1-1): интересоваться, заниматься, результат, успех; бояться (A2-13.1), помогать, думать, звонить, писать, ждать, любить; спорт, музыка, футбол, фотография, шахматы, литература, компьютер; друг, сын, дочь, родители, дети, врач, коллега; помощь, совет, погода, здоровье, экзамен, время.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: глаго'л и паде'ж","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["интересова'ться / интересу'юсь, интересу'ется, интересу'ются","qiziqmoq (Я интересу'юсь спо'ртом. — Men sportga qiziqaman)","to be interested in (Я интересу'юсь спо'ртом. — I am interested in sport)",0,1],
 ["занима'ться / занима'юсь, занима'ется, занима'ются","shugʻullanmoq, oʻqimoq (Он занима'ется му'зыкой. — U musiqa bilan shugʻullanadi)","to do, to study, to practise (Он занима'ется му'зыкой. — He studies music)",0,1],
 ["увлека'ться / увлека'юсь, увлека'ется, увлека'ются","berilib shugʻullanmoq, ishqiboz boʻlmoq (Она' увлека'ется фотогра'фией. — U suratga olishga ishqiboz)","to be keen on (Она' увлека'ется фотогра'фией. — She is keen on photography)",0,0],
 ["горди'ться / горжу'сь, горди'тся, гордя'тся","faxrlanmoq (Мы горди'мся сы'ном. — Biz oʻgʻlimizdan faxrlanamiz)","to be proud of (Мы горди'мся сы'ном. — We are proud of our son)",0,0],
 ["зави'сеть / зави'сит, зави'сят","bogʻliq boʻlmoq (Всё зави'сит от пого'ды. — Hammasi ob-havoga bogʻliq)","to depend on (Всё зави'сит от пого'ды. — Everything depends on the weather)",0,0],
 ["нужда'ться / нужда'юсь, нужда'ется, нужда'ются","muhtoj boʻlmoq (Он нужда'ется в по'мощи. — U yordamga muhtoj)","to need, to be in need of (Он нужда'ется в по'мощи. — He needs help)",0,0],
 ["управле'ние","boshqaruv: feʼlning kelishik talab qilishi (Управле'ние: зави'сеть от чего'? — Boshqaruv: зави'сеть от чего'?)","verb government: the case a verb requires (Управле'ние: зави'сеть от чего'? — Verb government: зави'сеть от чего'?)",0,0],
 ["успе'х","muvaffaqiyat (Мы горди'мся успе'хом. — Biz muvaffaqiyatdan faxrlanamiz)","success (Мы горди'мся успе'хом. — We are proud of the success)",0,1],
 ["результа'т","natija (Результа'т хоро'ший. — Natija yaxshi)","a result (Результа'т хоро'ший. — The result is good)",0,1],
 ["о'пыт","tajriba (У неё есть о'пыт. — Uning tajribasi bor)","experience (У неё есть о'пыт. — She has experience)",0,0],
 ["подде'ржка","qoʻllab-quvvatlash (Он нужда'ется в подде'ржке. — U qoʻllab-quvvatlashga muhtoj)","support (Он нужда'ется в подде'ржке. — He needs support)",0,0],
 ["темнота'","qorongʻilik (Я бою'сь темноты'. — Men qorongʻilikdan qoʻrqaman)","darkness (Я бою'сь темноты'. — I am afraid of the dark)",0,0],
 ["кто? что? — кого'? чего'? — кому'? чему'?","kim? nima? — kimni? nimani? — kimga? nimaga?","who? what? — whom? of what? — to whom? to what?",0,1],
 ["кем? чем? — о ком? о чём? — в чём?","kim bilan? nima bilan? — kim haqida? nima haqida? — nimada?","with whom? with what? — about whom? about what? — in what?",0,1],
 ["боя'ться / бою'сь, бои'тся, боя'тся","qoʻrqmoq (Я бою'сь соба'ки. — Men itdan qoʻrqaman)","to be afraid of (Я бою'сь соба'ки. — I am afraid of the dog)",0,1],
 ["помога'ть / помога'ю, помога'ет, помога'ют","yordam bermoq (Я помога'ю дру'гу. — Men doʻstimga yordam beraman)","to help (Я помога'ю дру'гу. — I help a friend)",0,1],
 ["ду'мать / ду'маю, ду'мает, ду'мают","oʻylamoq (Я ду'маю о семье'. — Men oilam haqida oʻylayman)","to think (Я ду'маю о семье'. — I think about my family)",0,1],
 ["звони'ть, писа'ть, ждать, люби'ть","qoʻngʻiroq qilmoq, yozmoq, kutmoq, sevmoq (Я звоню' дру'гу. — Men doʻstimga qoʻngʻiroq qilaman)","to call, to write, to wait, to love (Я звоню' дру'гу. — I call a friend)",0,1],
 ["спорт, му'зыка, футбо'л, фотогра'фия","sport, musiqa, futbol, suratga olish (Я люблю' му'зыку. — Men musiqani yaxshi koʻraman)","sport, music, football, photography (Я люблю' му'зыку. — I love music)",0,1],
 ["ша'хматы, литерату'ра, компью'тер","shaxmat, adabiyot, kompyuter (Он лю'бит ша'хматы. — U shaxmatni yaxshi koʻradi)","chess, literature, a computer (Он лю'бит ша'хматы. — He likes chess)",0,1],
 ["друг, сын, дочь, роди'тели, де'ти","doʻst, oʻgʻil, qiz, ota-ona, bolalar (Э'то мои' де'ти. — Bu mening bolalarim)","a friend, a son, a daughter, parents, children (Э'то мои' де'ти. — These are my children)",0,1],
 ["врач, колле'га","shifokor, hamkasb (Он врач. — U shifokor)","a doctor, a colleague (Он врач. — He is a doctor)",0,1],
 ["по'мощь, сове'т, пого'да, здоро'вье, экза'мен, вре'мя","yordam, maslahat, ob-havo, sogʻliq, imtihon, vaqt (Вот сове'т. — Mana maslahat)","help, advice, weather, health, an exam, time (Вот сове'т. — Here is some advice)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["увлека'ться / увлека'юсь, увлека'ется, увлека'ются","горди'ться / горжу'сь, горди'тся, гордя'тся","зави'сеть / зави'сит, зави'сят","нужда'ться / нужда'юсь, нужда'ется, нужда'ются","управле'ние"];
