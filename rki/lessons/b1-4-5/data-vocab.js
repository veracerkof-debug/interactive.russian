// Словарь урока B1-4.5 «Идти, ехать, ходить в переносных значениях и идиомах» (модуль B1-4 «Приставочные глаголы движения», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-3: идёт дождь, урок, фильм, время, в гости, пошёл и др.).
// Новые (13): переговоры, спектакль, стройка, подготовка, идиома, прямое и переносное значение, готовое сочетание, идти кому, ходить (о транспорте), ходить по магазинам, по расписанию, идти на экзамен, поезжай / поезжайте. Сверены по data-vocab.js и текстам всех уроков A1-0…B1-3.6: ни одного нет.
// Повторите: дела (Как дела? — A2), идёт дождь, идёт снег, урок, концерт, собрание, лекция, фильм, время, разговор, встреча, экзамен, расписание, идти — ходить, ехать — ездить, в гости, в школу, на работу, пошёл, пошла, пошли, иди, идите, приезжай, приезжайте, платье, куртка, цвет.
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: идти' в перено'сных значе'ниях","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["дела'","ishlar, ahvol (Как иду'т дела'? — Дела' иду'т хорошо'. — Ishlar yaxshi ketyapti)","affairs, how things are (Как иду'т дела'? — Дела' иду'т хорошо'. — Things are going well)",0,1],
 ["перегово'ры","muzokaralar (В о'фисе иду'т перегово'ры. — Ofisda muzokaralar boryapti)","negotiations (В о'фисе иду'т перегово'ры. — Negotiations are going on in the office)",0,0],
 ["спекта'кль","spektakl (В теа'тре идёт но'вый спекта'кль. — Teatrda yangi spektakl qoʻyilyapti)","a play, a performance (В теа'тре идёт но'вый спекта'кль. — A new play is on at the theatre)",0,0],
 ["стро'йка","qurilish maydoni (О'коло до'ма идёт стро'йка. — Uy yonida qurilish ketyapti)","a building site (О'коло до'ма идёт стро'йка. — Building work is going on near the house)",0,0],
 ["подгото'вка","tayyorgarlik (Идёт подгото'вка к экза'мену. — Imtihonga tayyorgarlik ketyapti)","preparation (Идёт подгото'вка к экза'мену. — Preparation for the exam is going on)",0,0],
 ["идио'ма","ibora, idioma (Вре'мя идёт — э'то идио'ма. — «Вре'мя идёт» — bu ibora)","an idiom (Вре'мя идёт — э'то идио'ма. — «Вре'мя идёт» is an idiom)",0,0],
 ["прямо'е и перено'сное значе'ние","toʻgʻri va koʻchma maʼno (Алише'р идёт в шко'лу — прямо'е значе'ние. Идёт уро'к — перено'сное значе'ние. — «Alisher maktabga ketyapti» — toʻgʻri maʼno, «dars ketyapti» — koʻchma maʼno)","direct and figurative meaning (Алише'р идёт в шко'лу — прямо'е значе'ние. Идёт уро'к — перено'сное значе'ние. — a direct meaning and a figurative meaning)",0,0],
 ["гото'вое сочета'ние","tayyor birikma (Идёт дождь — гото'вое сочета'ние. — «Идёт дождь» — tayyor birikma)","a ready phrase (Идёт дождь — гото'вое сочета'ние. — «Идёт дождь» is a ready phrase)",0,0],
 ["идти' кому' / идёт кому'","yarashmoq (Тебе' идёт э'тот цвет. — Senga bu rang yarashadi)","to suit someone (Тебе' идёт э'тот цвет. — This colour suits you)",0,0],
 ["хо'дит (о тра'нспорте)","qatnaydi (Авто'бус хо'дит ча'сто. — Avtobus tez-tez qatnaydi)","runs, goes regularly (Авто'бус хо'дит ча'сто. — The bus runs often)",0,0],
 ["ходи'ть по магази'нам","doʻkonlarni aylanmoq (Мари'я лю'бит ходи'ть по магази'нам. — Mariya doʻkonlarni aylanishni yaxshi koʻradi)","to go round the shops (Мари'я лю'бит ходи'ть по магази'нам. — Maria likes going round the shops)",0,0],
 ["по расписа'нию","jadval boʻyicha (По'езд идёт по расписа'нию. — Poyezd jadval boʻyicha yuradi)","on schedule (По'езд идёт по расписа'нию. — The train runs on schedule)",0,0],
 ["идти' на экза'мен","imtihonga bormoq (Ноди'ра идёт на экза'мен. — Nodira imtihonga ketyapti)","to go to an exam (Ноди'ра идёт на экза'мен. — Nodira is going to an exam)",0,0],
 ["поезжа'й / поезжа'йте","transportda keting, joʻnang (Поезжа'й домо'й! — Uyga joʻna!)","go, travel by transport (imperative of пое'хать) (Поезжа'й домо'й! — Go home!)",0,0],
 ["идёт дождь, идёт снег","yomgʻir yogʻyapti, qor yogʻyapti","it is raining, it is snowing",0,1],
 ["уро'к, конце'рт, собра'ние, ле'кция","dars, konsert, yigʻilish, maʼruza","lesson, concert, meeting, lecture",0,1],
 ["фильм, разгово'р, встре'ча, экза'мен","film, suhbat, uchrashuv, imtihon","film, conversation, meeting, exam",0,1],
 ["вре'мя, расписа'ние","vaqt, jadval","time, schedule",0,1],
 ["идти' — ходи'ть, е'хать — е'здить","yurmoq — yurib turmoq, bormoq (transportda) — qatnamoq","to go on foot, to go by transport",0,1],
 ["в го'сти, в шко'лу, на рабо'ту","mehmonga, maktabga, ishga","to visit, to school, to work",0,1],
 ["пошёл, пошла', пошли'","ketdi (erkak), ketdi (ayol), ketishdi","set off (he, she, they)",0,1],
 ["иди', иди'те / приезжа'й, приезжа'йте","kel, keling / kel, keling (transportda)","come (you, you pl.) / come (by transport)",0,1],
 ["пла'тье, ку'ртка, цвет","koʻylak, kurtka, rang","dress, jacket, colour",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["идти' кому' / идёт кому'","хо'дит (о тра'нспорте)","ходи'ть по магази'нам","перегово'ры","подгото'вка"];
