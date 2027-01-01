// Словарь урока B1-2.5 «Предлоги о, про, за, над, под; контроль» (итог модуля B1-2 «Предлоги и значения падежей», ступень Л2): [русское слово (знак ударения ставит сборка), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: голосовать, смеяться, доклад» (8 новых), 1 — «Повторите» (слова A1–B1-1 и слова модуля B1-2, в том числе слова уроков 2.2 и 2.3 — только как «повторите»).
// Новые (8): голосовать, смеяться, шутка, доклад, обсуждать, выступать, руководство, название.
// Повторите: вопросы и предлоги модуля (где? куда? откуда? когда? почему?), из-за, благодаря, для, ради, по; глаголы и падеж (интересоваться, заниматься, увлекаться, гордиться, бояться, помогать, зависеть, нуждаться, думать, говорить); гостиница, номер, администратор, поезд, завтрак, семинар, директор, договор, перевод, ремонт, помощь, неделя, понедельник … пятница.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Единая формула модуля (дословно в теории): см. FORMULA_RU в theory.js.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: голосова'ть, смея'ться, докла'д","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["голосова'ть: голосу'ю, голосу'ем, голосу'ют","ovoz bermoq (Мы голосу'ем за суббо'ту. — Biz shanba kuniga ovoz beryapmiz.)","to vote (Мы голосу'ем за суббо'ту. — We are voting for Saturday.)",0,0],
 ["смея'ться: смею'сь, смеёшься, смеётся, смею'тся","kulmoq (Они' смею'тся над шу'ткой. — Ular hazilga kulishyapti.)","to laugh (Они' смею'тся над шу'ткой. — They are laughing at the joke.)",0,0],
 ["шу'тка","hazil (Э'то хоро'шая шу'тка. — Bu yaxshi hazil.)","a joke (Э'то хоро'шая шу'тка. — This is a good joke.)",0,0],
 ["докла'д","maʼruza, doklad (Я рабо'таю над докла'дом. — Men doklad ustida ishlayapman.)","a report, a talk (Я рабо'таю над докла'дом. — I am working on a report.)",0,0],
 ["обсужда'ть: обсужда'ю, обсужда'ем, обсужда'ют","muhokama qilmoq (Мы обсужда'ем докла'д. — Biz dokladni muhokama qilyapmiz.)","to discuss (Мы обсужда'ем докла'д. — We are discussing the report.)",0,0],
 ["выступа'ть: выступа'ю, выступа'ет","chiqish qilmoq (Я выступа'ю с докла'дом. — Men doklad bilan chiqish qilyapman.)","to give a talk, to perform (Я выступа'ю с докла'дом. — I am giving a report.)",0,0],
 ["руково'дство","rahbarlik (Семина'р идёт под руково'дством дире'ктора. — Seminar direktor rahbarligida oʻtadi.)","guidance, leadership (Семина'р идёт под руково'дством дире'ктора. — The seminar is led by the director.)",0,0],
 ["назва'ние","nomi (Кафе' под назва'нием «Сад». — «Bogʻ» nomli kafe.)","a name, a title (Кафе' под назва'нием «Сад». — A cafe called «Garden».)",0,0],
 ["где? куда'? отку'да?","qayerda? qayerga? qayerdan? (Где ты? — Sen qayerdasan?)","where? where to? from where? (Где ты? — Where are you?)",0,1],
 ["в, на, из, с, у, к, от","oʻrin va yoʻnalish predloglari (Я иду' к врачу'. — Men shifokor oldiga boraman.)","prepositions of place and direction (Я иду' к врачу'. — I am going to the doctor.)",0,1],
 ["когда'? че'рез, за, до, по'сле, с … по","qachon? keyin, ichida, gacha, keyin, dan … gacha (Че'рез неде'лю. — Bir haftadan keyin.)","when? in, within, until, after, from … to (Че'рез неде'лю. — In a week.)",0,1],
 ["почему'? из-за', благодаря', для, ра'ди, по","nega? sababli, tufayli, uchun, yoʻlida, -ga koʻra (Благодаря' по'мощи. — Yordam tufayli.)","why? because of, thanks to, for, for the sake of, on (Благодаря' по'мощи. — Thanks to the help.)",0,1],
 ["интересова'ться, занима'ться, увлека'ться","qiziqmoq, shugʻullanmoq, berilmoq (Я интересу'юсь му'зыкой. — Men musiqaga qiziqaman.)","to be interested in, to do, to be keen on (Я интересу'юсь му'зыкой. — I am interested in music.)",0,1],
 ["горди'ться: горжу'сь, горди'шься, горди'мся, горди'тесь","faxrlanmoq (Мы горди'мся дру'гом. — Biz doʻstimizdan faxrlanamiz.)","to be proud of (Мы горди'мся дру'гом. — We are proud of our friend.)",0,1],
 ["боя'ться, помога'ть, зави'сеть, нужда'ться","qoʻrqmoq, yordam bermoq, bogʻliq boʻlmoq, muhtoj boʻlmoq (Я помога'ю дру'гу. — Men doʻstimga yordam beraman.)","to be afraid of, to help, to depend on, to need (Я помога'ю дру'гу. — I help my friend.)",0,1],
 ["ду'мать о, говори'ть о, писа'ть о, расска'зывать о, мечта'ть о","haqida oʻylamoq, gapirmoq, yozmoq, hikoya qilmoq, orzu qilmoq (Мы говори'м о пое'здке. — Biz sayohat haqida gaplashamiz.)","to think about, to talk about, to write about, to tell about, to dream about (Мы говори'м о пое'здке. — We talk about the trip.)",0,1],
 ["гости'ница, но'мер, администра'тор","mehmonxona, xona, administrator (Мой но'мер в гости'нице. — Mening xonam mehmonxonada.)","a hotel, a room, an administrator (Мой но'мер в гости'нице. — My room is in the hotel.)",0,1],
 ["по'езд, за'втрак","poyezd, nonushta (За'втрак в семь часо'в. — Nonushta soat yettida.)","a train, breakfast (За'втрак в семь часо'в. — Breakfast is at seven.)",0,1],
 ["семина'р, дире'ктор, догово'р, перево'д","seminar, direktor, shartnoma, tarjima (Догово'р у дире'ктора. — Shartnoma direktorda.)","a seminar, a director, a contract, a translation (Догово'р у дире'ктора. — The director has the contract.)",0,1],
 ["ремо'нт, заде'ржка, ава'рия, стажиро'вка","taʼmir, kechikish, avariya, stajirovka (Заде'ржка по'езда. — Poyezdning kechikishi.)","a repair, a delay, an accident, an internship (Заде'ржка по'езда. — The delay of the train.)",0,1],
 ["по'мощь, про'сьба, приглаше'ние","yordam, iltimos, taklif (По про'сьбе дире'ктора. — Direktorning iltimosi bilan.)","help, a request, an invitation (По про'сьбе дире'ктора. — At the request of the director.)",0,1],
 ["успе'ть: успе'л, успе'ла, успе'ли","ulgurmoq (Я успе'л на по'езд. — Men poyezdga ulgurdim.)","to have time, to be in time (Я успе'л на по'езд. — I was in time for the train.)",0,1],
 ["понеде'льник, среда', пя'тница, суббо'та","dushanba, chorshanba, juma, shanba (В среду. — Chorshanba kuni.)","Monday, Wednesday, Friday, Saturday (В среду. — On Wednesday.)",0,1],
 ["неде'ля, час","hafta, soat (На неде'лю. — Bir haftaga.)","a week, an hour (На неде'лю. — For a week.)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["голосова'ть: голосу'ю, голосу'ем, голосу'ют","смея'ться: смею'сь, смеёшься, смеётся, смею'тся","шу'тка","докла'д","обсужда'ть: обсужда'ю, обсужда'ем, обсужда'ют","выступа'ть: выступа'ю, выступа'ет","руково'дство","назва'ние"];
