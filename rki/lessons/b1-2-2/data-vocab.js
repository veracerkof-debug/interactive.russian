// Словарь урока B1-2.2 «Время: в, на, за, через, до, после, с … по» (модуль B1-2 «Предлоги и значения падежей», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-1: дни, месяцы, единицы времени, предлоги, слова вокзала и гостиницы).
// Новые (10): срок, сессия, надолго / ненадолго, успеть, полчаса, открываться, закрываться, отправляться, прибывать, переводить. «Начинаться», «заканчиваться» (A1-7-1) и «прошлый» (A2-2-5) — «повторите» (единое решение: известные слова не «новые»). «Командировка» и «возвращаться» — «новые» в b1-2-1 (и «командировка» в b1-2-3): здесь «повторите» (по порядку модуля), карточка «командировка, возвращаться». Слова сверены по data-vocab.js всех уроков A1-0…B1-1.5: ни в одном нет (формы «в прошлом году» встречались как готовое выражение без карточки).
// Повторите (A1–B1-1): дни недели, месяцы, час/минута/день/неделя/месяц/год, когда? сколько?, предлоги в, на, за, через, до, после, с, по, слова завтрак/обед/ужин/урок/работа/занятие/экзамен, гостиница, номер, администратор, вокзал, поезд, билет.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: вре'мя","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["срок","muddat (Срок — пять дней. — Muddat — besh kun)","a term, a deadline (Срок — пять дней. — The term is five days)",0,0],
 ["се'ссия","sessiya, imtihonlar davri (Се'ссия в январе'. — Sessiya yanvarda)","an exam session (Се'ссия в январе'. — The session is in January)",0,0],
 ["надо'лго / ненадо'лго","uzoq muddatga / qisqa muddatga (Ноди'ра е'дет в Бухару' ненадо'лго. — Nodira Buxoroga qisqa muddatga ketyapti)","for a long time / for a short time (Ноди'ра е'дет в Бухару' ненадо'лго. — Nodira goes to Bukhara for a short time)",0,0],
 ["успе'ть / успе'ю, успе'ешь, успе'ет","ulgurmoq (Ты успе'ешь! — Sen ulgurasan!)","to make it in time (Ты успе'ешь! — You will make it!)",0,0],
 ["полчаса'","yarim soat (Я чита'ю полчаса'. — Men yarim soat oʻqiyman)","half an hour (Я чита'ю полчаса'. — I read for half an hour)",0,0],
 ["открыва'ться / открыва'ется","ochilmoq (Магази'н открыва'ется в де'вять. — Doʻkon soat toʻqqizda ochiladi)","to open (Магази'н открыва'ется в де'вять. — The shop opens at nine)",0,0],
 ["закрыва'ться / закрыва'ется","yopilmoq (Кафе' закрыва'ется в оди'ннадцать. — Kafe soat oʻn birda yopiladi)","to close (Кафе' закрыва'ется в оди'ннадцать. — The cafe closes at eleven)",0,0],
 ["отправля'ться / отправля'ется, отправля'ются","joʻnamoq, yoʻlga chiqmoq (По'езд отправля'ется в семь. — Poyezd soat yettida joʻnaydi)","to leave, to depart (По'езд отправля'ется в семь. — The train leaves at seven)",0,0],
 ["прибыва'ть / прибыва'ет, прибыва'ют","yetib kelmoq (По'езд прибыва'ет в де'вять. — Poyezd soat toʻqqizda yetib keladi)","to arrive (По'езд прибыва'ет в де'вять. — The train arrives at nine)",0,0],
 ["переводи'ть / перевожу', перево'дит","tarjima qilmoq (Ре'за перево'дит докуме'нт. — Reza hujjatni tarjima qiladi)","to translate (Ре'за перево'дит докуме'нт. — Reza translates a document)",0,0],
 ["командиро'вка, возвраща'ться","xizmat safari, qaytmoq (Ре'за е'дет в командиро'вку. — Reza xizmat safariga ketadi)","a business trip, to come back (Ре'за е'дет в командиро'вку. — Reza goes on a business trip)",0,1],
 ["понеде'льник, вто'рник, среда', четве'рг","dushanba, seshanba, chorshanba, payshanba (В сре'ду экза'мен. — Chorshanba kuni imtihon)","Monday, Tuesday, Wednesday, Thursday (В сре'ду экза'мен. — The exam is on Wednesday)",0,1],
 ["пя'тница, суббо'та, воскресе'нье","juma, shanba, yakshanba (В пя'тницу я до'ма. — Juma kuni men uydaman)","Friday, Saturday, Sunday (В пя'тницу я до'ма. — On Friday I am at home)",0,1],
 ["янва'рь, февра'ль, март, апре'ль, май, ию'нь","yanvar, fevral, mart, aprel, may, iyun (В январе' — В ма'рте — В ию'не. — Yanvarda — Martda — Iyunda)","January, February, March, April, May, June (В январе' — В ма'рте — В ию'не. — In January — In March — In June)",0,1],
 ["ию'ль, а'вгуст, сентя'брь, октя'брь, ноя'брь, дека'брь","iyul, avgust, sentabr, oktabr, noyabr, dekabr (В ию'ле — В а'вгусте — В декабре'. — Iyulda — Avgustda — Dekabrda)","July, August, September, October, November, December (В ию'ле — В а'вгусте — В декабре'. — In July — In August — In December)",0,1],
 ["час, мину'та, день, неде'ля, ме'сяц, год","soat, daqiqa, kun, hafta, oy, yil (че'рез неде'лю. — bir haftadan keyin)","an hour, a minute, a day, a week, a month, a year (че'рез неде'лю. — in a week)",0,1],
 ["когда'? ско'лько? — у'тром, днём, ве'чером, но'чью","qachon? qancha? — ertalab, kunduzi, kechqurun, kechasi (Когда' у тебя' уро'к? — Darsing qachon?)","when? how much? — in the morning, in the afternoon, in the evening, at night (Когда' у тебя' уро'к? — When is your lesson?)",0,1],
 ["в, на, за, че'рез, до, по'сле, с, по","predloglar: в, на, за, че'рез, до, по'сле, с, по (вре'мя)","prepositions: в, на, за, че'рез, до, по'сле, с, по (time)",0,1],
 ["за'втрак, обе'д, у'жин, уро'к, рабо'та, заня'тие, экза'мен","nonushta, tushlik, kechki ovqat, dars, ish, mashgʻulot, imtihon (по'сле обе'да — tushlikdan keyin)","breakfast, lunch, dinner, a lesson, work, a class, an exam (по'сле обе'да — after lunch)",0,1],
 ["начина'ться / начина'ется, начина'ются","boshlanmoq (Уро'к начина'ется в де'вять. — Dars soat toʻqqizda boshlanadi)","to begin, to start (Уро'к начина'ется в де'вять. — The lesson starts at nine)",0,1],
 ["зака'нчиваться / зака'нчивается, зака'нчиваются","tugamoq (Се'ссия зака'нчивается в январе'. — Sessiya yanvarda tugaydi)","to end, to finish (Се'ссия зака'нчивается в январе'. — The session ends in January)",0,1],
 ["про'шлый / в про'шлом году'","oʻtgan (В про'шлом году' я был в Бухаре'. — Oʻtgan yili men Buxoroda edim)","last, past (В про'шлом году' я был в Бухаре'. — Last year I was in Bukhara)",0,1],
 ["гости'ница, но'мер, администра'тор, вокза'л, по'езд, биле'т","mehmonxona, xona, administrator, vokzal, poyezd, bilet (По'езд на вокза'ле. — Poyezd vokzalda)","a hotel, a room, an administrator, a station, a train, a ticket (По'езд на вокза'ле. — The train is at the station)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["срок","се'ссия","успе'ть / успе'ю, успе'ешь, успе'ет","отправля'ться / отправля'ется, отправля'ются","переводи'ть / перевожу', перево'дит"];
