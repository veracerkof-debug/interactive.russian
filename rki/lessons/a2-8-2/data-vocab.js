LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-8.2 «О ком? О чём?» (модуль A2-8 «Где и как?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: о ком? о чём?» (новые), 1 — «Повторите» (слова из прежних уроков: глаголы речи и мысли с «о», слова-темы, формы «о маме», «о работе» из A1-8…A1-10).
// Новые (12): о ком? о чём?; вспоминать; отпуск (об отпуске); детство (о детстве); здоровье (о здоровье); шахматы (о шахматах); администратор; об (перед гласной); обо мне; о нём, о ней, о них; Мария (о Марии); погода (о погоде). «Друзья, родители, дети, люди» помечены «повторите» (формы -ях даны готовыми; как новые вводятся в 8.4).
// Повторите (21): говорить, думать, рассказывать, спрашивать, мечтать, читать с «о»; мама, брат, подруга, друг; работа, школа, город, погода, музыка, фильм, книга, поездка, семья, футбол — формы «о маме», «о работе» известны с A1.
// Правило образования исчерпывающе не даётся: образцы и таблица готовых слов. Единая формула модуля (дословно в теории): «О ком? О чём? Где? — о маме, в доме, на столе, в саду, в городах: -е / -и / -у / -ах / -ях.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301. Односложные слова без знака.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: о ком? о чём?","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["о ком? о чём?","kim haqida? nima haqida? (О ком ты ду'маешь? — Sen kim haqida oʻylayapsan?)","about whom? about what? (О ком ты ду'маешь? — Who are you thinking about?)",0,0],
 ["вспомина'ть: вспомина'ю, вспомина'ет","eslamoq: eslayman, eslaydi (Я вспомина'ю о де'тстве. — Men bolalikni eslayman)","to remember, to recall: I recall, he recalls (Я вспомина'ю о де'тстве. — I recall my childhood)",0,0],
 ["о'тпуск / об о'тпуске","taʼtil (ishdan) / taʼtil haqida (Ма'ма ду'мает об о'тпуске. — Onam taʼtil haqida oʻylaydi)","a vacation from work / about a vacation (Ма'ма ду'мает об о'тпуске. — Mom is thinking about a vacation)",0,0],
 ["де'тство / о де'тстве","bolalik / bolalik haqida (Ба'бушка расска'зывает о де'тстве. — Buvi bolalik haqida gapirib beradi)","childhood / about childhood (Ба'бушка расска'зывает о де'тстве. — Grandmother talks about her childhood)",0,0],
 ["здоро'вье / о здоро'вье","salomatlik / salomatlik haqida (Врач расска'зывает о здоро'вье. — Shifokor salomatlik haqida gapirib beradi)","health / about health (Врач расска'зывает о здоро'вье. — The doctor talks about health)",0,0],
 ["ша'хматы / о ша'хматах","shaxmat / shaxmat haqida (Ре'за расска'зывает о ша'хматах. — Reza shaxmat haqida gapirib beradi)","chess / about chess (Ре'за расска'зывает о ша'хматах. — Reza talks about chess)",0,0],
 ["администра'тор","administrator (mehmonxonada) (Администра'тор расска'зывает о го'роде. — Administrator shahar haqida gapirib beradi)","an administrator, a hotel clerk (Администра'тор расска'зывает о го'роде. — The administrator talks about the city)",0,0],
 ["об / об Алише'ре, об А'нне","«о» oʻrniga «об» (unlidan oldin) (Мы говори'м об А'нне. — Biz Anna haqida gaplashamiz)","«о» becomes «об» before a vowel (Мы говори'м об А'нне. — We talk about Anna)",0,0],
 ["обо мне","men haqida (Алише'р ду'мает обо мне. — Alisher men haqida oʻylaydi)","about me (Алише'р ду'мает обо мне. — Alisher is thinking about me)",0,0],
 ["о нём, о ней, о них","u haqida (erkak), u haqida (ayol), ular haqida (Я ду'маю о ней. — Men u haqida oʻylayman)","about him, about her, about them (Я ду'маю о ней. — I am thinking about her)",0,0],
 ["Мари'я / о Мари'и","Mariya / Mariya haqida (Ахма'д расска'зывает о Мари'и. — Ahmad Mariya haqida gapirib beradi)","Maria / about Maria (Ахма'д расска'зывает о Мари'и. — Ahmad talks about Maria)",0,0],
 ["о друзья'х, о роди'телях","doʻstlar haqida, ota-ona haqida (Мы говори'м о друзья'х. — Biz doʻstlar haqida gaplashamiz)","about friends, about parents (Мы говори'м о друзья'х. — We talk about friends)",0,1],
 ["о де'тях, о лю'дях","bolalar haqida, odamlar haqida (Врач говори'т о де'тях. — Shifokor bolalar haqida gapiradi)","about children, about people (Врач говори'т о де'тях. — The doctor speaks about children)",0,1],
 ["говори'ть","gapirmoq (Мы говори'м о рабо'те. — Biz ish haqida gaplashamiz)","to speak (Мы говори'м о рабо'те. — We talk about work)",0,1],
 ["ду'мать","oʻylamoq (Я ду'маю о ма'ме. — Men onam haqida oʻylayman)","to think (Я ду'маю о ма'ме. — I think about my mother)",0,1],
 ["расска'зывать","gapirib bermoq (Он расска'зывает о футбо'ле. — U futbol haqida gapirib beradi)","to tell (Он расска'зывает о футбо'ле. — He talks about football)",0,1],
 ["спра'шивать","soʻramoq (Я спра'шиваю о пого'де. — Men ob-havo haqida soʻrayman)","to ask (Я спра'шиваю о пого'де. — I ask about the weather)",0,1],
 ["мечта'ть","orzu qilmoq (Ноди'ра мечта'ет о пое'здке. — Nodira sayohat haqida orzu qiladi)","to dream (Ноди'ра мечта'ет о пое'здке. — Nodira dreams about a trip)",0,1],
 ["чита'ть","oʻqimoq (Я чита'ю о Самарка'нде. — Men Samarqand haqida oʻqiyman)","to read (Я чита'ю о Самарка'нде. — I read about Samarkand)",0,1],
 ["ма'ма / о ма'ме","ona / ona haqida (Алише'р ду'мает о ма'ме. — Alisher onasi haqida oʻylaydi)","a mother / about a mother (Алише'р ду'мает о ма'ме. — Alisher thinks about his mother)",0,1],
 ["брат / о бра'те","aka, uka / aka yoki uka haqida (Ноди'ра говори'т о бра'те. — Nodira ukasi haqida gapiradi)","a brother / about a brother (Ноди'ра говори'т о бра'те. — Nodira speaks about her brother)",0,1],
 ["подру'га / о подру'ге","dugona / dugona haqida (Я расска'зываю о подру'ге. — Men dugonam haqida gapirib beraman)","a female friend / about a female friend (Я расска'зываю о подру'ге. — I talk about my friend)",0,1],
 ["друг / о дру'ге","doʻst / doʻst haqida (Ахма'д говори'т о дру'ге. — Ahmad doʻsti haqida gapiradi)","a friend / about a friend (Ахма'д говори'т о дру'ге. — Ahmad speaks about his friend)",0,1],
 ["рабо'та / о рабо'те","ish / ish haqida (Мы говори'м о рабо'те. — Biz ish haqida gaplashamiz)","work / about work (Мы говори'м о рабо'те. — We talk about work)",0,1],
 ["шко'ла / о шко'ле","maktab / maktab haqida (А'нна пи'шет о шко'ле. — Anna maktab haqida yozadi)","a school / about a school (А'нна пи'шет о шко'ле. — Anna writes about school)",0,1],
 ["го'род / о го'роде","shahar / shahar haqida (Я чита'ю о го'роде. — Men shahar haqida oʻqiyman)","a city / about a city (Я чита'ю о го'роде. — I read about the city)",0,1],
 ["пого'да / о пого'де","ob-havo / ob-havo haqida (Мы говори'м о пого'де. — Biz ob-havo haqida gaplashamiz)","weather / about the weather (Мы говори'м о пого'де. — We talk about the weather)",0,0],
 ["му'зыка / о му'зыке","musiqa / musiqa haqida (Мари'я расска'зывает о му'зыке. — Mariya musiqa haqida gapirib beradi)","music / about music (Мари'я расска'зывает о му'зыке. — Maria talks about music)",0,1],
 ["фильм / о фи'льме","film / film haqida (Мы говори'м о фи'льме. — Biz film haqida gaplashamiz)","a film / about a film (Мы говори'м о фи'льме. — We talk about the film)",0,1],
 ["кни'га / о кни'ге","kitob / kitob haqida (Я чита'ю о кни'ге. — Men kitob haqida oʻqiyman)","a book / about a book (Я чита'ю о кни'ге. — I read about a book)",0,1],
 ["пое'здка / о пое'здке","sayohat / sayohat haqida (Ахма'д расска'зывает о пое'здке. — Ahmad sayohat haqida gapirib beradi)","a trip / about a trip (Ахма'д расска'зывает о пое'здке. — Ahmad talks about a trip)",0,1],
 ["семья' / о семье'","oila / oila haqida (Кейт ду'мает о семье'. — Keyt oila haqida oʻylaydi)","a family / about a family (Кейт ду'мает о семье'. — Kate thinks about her family)",0,1],
 ["футбо'л / о футбо'ле","futbol / futbol haqida (Алише'р расска'зывает о футбо'ле. — Alisher futbol haqida gapirib beradi)","football / about football (Алише'р расска'зывает о футбо'ле. — Alisher talks about football)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["о ком? о чём?","вспомина'ть: вспомина'ю, вспомина'ет","об / об Алише'ре, об А'нне","обо мне","о нём, о ней, о них","о'тпуск / об о'тпуске","администра'тор"];
