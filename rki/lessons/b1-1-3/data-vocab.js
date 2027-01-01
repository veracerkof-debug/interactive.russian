// Словарь урока B1-1.3 «Множественное число: друзья, дети, люди, имена» (модуль B1-1 «Падежи: система», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–A2-13: известные формы множественного числа, вопросы падежей, глаголы).
// Новые (9): родственник/родственники, знакомый/знакомые, фамилия, группа, заботиться, навещать, собираться + новые формы: имена/имён, уши/ушей (слова братья, сёстры, сотрудник, склоняться — «повторите»: они известны из A1-3-2, B1-1.1; новы только формы братьев, сестёр). Слова сверены по data-vocab.js и тексту уроков A1-0…A2-13.3: в словарях их нет (формы «братья», «сёстры», «имена» встречались только в списках без таблицы падежей).
// Повторите (A1–A2-13): друзья, дети, люди, родители, соседи, города, глаза; вопросы падежей; звонить, помогать, писать, говорить о, думать о; знакомиться с, прощаться с, приглашать.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: лю'ди и фо'рмы","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["бра'тья, бра'тьев","aka-ukalar (Я люблю' бра'тьев. — Men aka-ukalarimni yaxshi koʻraman)","brothers (Я люблю' бра'тьев. — I love my brothers)",0,1],
 ["сёстры, сестёр","opa-singillar (У меня' нет сестёр. — Mening opa-singillarim yoʻq)","sisters (У меня' нет сестёр. — I have no sisters)",0,1],
 ["имена', имён","ismlar (Я зна'ю имена' друзе'й. — Men doʻstlarimning ismlarini bilaman)","names (Я зна'ю имена' друзе'й. — I know the names of my friends)",0,0],
 ["у'ши, уше'й","quloqlar (У меня' боля'т у'ши. — Quloqlarim ogʻriyapti)","ears (У меня' боля'т у'ши. — My ears hurt)",0,0],
 ["сотру'дник, сотру'дники","xodim, xodimlar (Сотру'дники рабо'тают вме'сте. — Xodimlar birga ishlaydi)","an employee, employees (Сотру'дники рабо'тают вме'сте. — The employees work together)",0,1],
 ["ро'дственник, ро'дственники","qarindosh, qarindoshlar (Ро'дственники приезжа'ют в суббо'ту. — Qarindoshlar shanba kuni keladi)","a relative, relatives (Ро'дственники приезжа'ют в суббо'ту. — The relatives arrive on Saturday)",0,0],
 ["знако'мый, знако'мые","tanish, tanishlar (Это мои' знако'мые. — Bular mening tanishlarim)","an acquaintance, acquaintances (Это мои' знако'мые. — These are my acquaintances)",0,0],
 ["фами'лия","familiya (Как ва'ша фами'лия? — Familiyangiz qanday?)","a surname (Как ва'ша фами'лия? — What is your surname?)",0,0],
 ["гру'ппа","guruh (В гру'ппе мно'го люде'й. — Guruhda koʻp odam bor)","a group (В гру'ппе мно'го люде'й. — There are many people in the group)",0,0],
 ["забо'титься / забо'чусь, забо'тится, забо'тятся","gʻamxoʻrlik qilmoq, qaygʻurmoq (Ма'ма забо'тится о де'тях. — Onasi bolalar haqida qaygʻuradi)","to take care of (Ма'ма забо'тится о де'тях. — Mother takes care of the children)",0,0],
 ["навеща'ть / навеща'ю, навеща'ем, навеща'ет","yoʻqlamoq, borib koʻrmoq (Я навеща'ю ро'дственников. — Men qarindoshlarimni borib koʻraman)","to visit (people) (Я навеща'ю ро'дственников. — I visit my relatives)",0,0],
 ["собира'ться / собира'юсь, собира'ется, собира'ются","yigʻilmoq (Го'сти собира'ются в суббо'ту. — Mehmonlar shanba kuni yigʻiladi)","to gather (Го'сти собира'ются в суббо'ту. — The guests gather on Saturday)",0,0],
 ["друзья', друзе'й, друзья'м","doʻstlar (Я звоню' друзья'м. — Men doʻstlarimga qoʻngʻiroq qilaman)","friends (Я звоню' друзья'м. — I call my friends)",0,1],
 ["де'ти, дете'й, де'тям","bolalar (Ма'ма ждёт дете'й. — Onasi bolalarni kutyapti)","children (Ма'ма ждёт дете'й. — Mother is waiting for the children)",0,1],
 ["лю'ди, люде'й, лю'дям","odamlar (В го'роде мно'го люде'й. — Shaharda koʻp odam bor)","people (В го'роде мно'го люде'й. — There are many people in the city)",0,1],
 ["роди'тели, роди'телей, сосе'ди, сосе'дей","ota-onalar, qoʻshnilar (Мы идём к роди'телям и сосе'дям. — Biz ota-onalarning va qoʻshnilarning oldiga ketyapmiz)","parents, neighbours (Мы идём к роди'телям и сосе'дям. — We are going to the parents and the neighbours)",0,1],
 ["города', городо'в, глаза', глаз","shaharlar, koʻzlar (В Узбекиста'не мно'го городо'в. — Oʻzbekistonda koʻp shahar bor)","cities, eyes (В Узбекиста'не мно'го городо'в. — There are many cities in Uzbekistan)",0,1],
 ["склоня'ться / склоня'ется, склоня'ются","kelishiklar boʻyicha oʻzgarmoq (Сло'во склоня'ется. — Soʻz kelishiklar boʻyicha oʻzgaradi)","to be declined, to change by case (Сло'во склоня'ется. — The word is declined)",0,1],
 ["кто? что? — кого'? чего'? — кому'? чему'?","kim? nima? — kimni? nimani? — kimga? nimaga?","who? what? — whom? of what? — to whom? to what?",0,1],
 ["кем? чем? — о ком? о чём?","kim bilan? nima bilan? — kim haqida? nima haqida?","with whom? with what? — about whom? about what?",0,1],
 ["звони'ть, помога'ть, писа'ть, говори'ть о, ду'мать о","qoʻngʻiroq qilmoq, yordam bermoq, yozmoq, … haqida gapirmoq, … haqida oʻylamoq (Я думаю о друзья'х. — Men doʻstlarim haqida oʻylayman)","to call, to help, to write, to talk about, to think about (Я ду'маю о друзья'х. — I think about my friends)",0,1],
 ["знако'миться с, проща'ться с, приглаша'ть","tanishmoq, xayrlashmoq, taklif qilmoq (Я приглаша'ю друзе'й. — Men doʻstlarimni taklif qilaman)","to get to know, to say goodbye to, to invite (Я приглаша'ю друзе'й. — I invite my friends)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["имена', имён","у'ши, уше'й","ро'дственник, ро'дственники","забо'титься / забо'чусь, забо'тится, забо'тятся","навеща'ть / навеща'ю, навеща'ем, навеща'ет"];
