// Словарь урока B1-1.5 «Контроль: все падежи в одном тексте» (итог модуля B1-1 «Падежи: система», ступень Л2): [русское слово (знак ударения ставит сборка), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: объявление, заявление, договор» (9 новых), 1 — «Повторите» (слова A1–A2-13 и формы таблицы модуля B1-1).
// Новые (9): объявление, заявление, собрание, договор, должность, справка, записаться, подписать, прошу. «Расписание» уже было в A1-7 — в «повторите» не берётся.
// Повторите: вопросы и предлоги падежей, слова-модели таблицы, мой/этот/весь/который, друзья/дети/люди/братья/сёстры/родители/города, числа два/три/двадцать/сто/двести/пятьсот, письмо, открытка, курсы, группа, склоняться, потому что/чтобы/если.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Единая формула модуля (дословно в теории): см. FORMULA_RU в theory.js.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: объявле'ние, заявле'ние, догово'р","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["объявле'ние","eʼlon (Объявле'ние о собра'нии. — Yigʻilish haqida eʼlon.)","an announcement, a notice (Объявле'ние о собра'нии. — A notice about a meeting.)",0,0],
 ["заявле'ние","ariza (Я пишу' заявле'ние. — Men ariza yozyapman.)","an application, a written request (Я пишу' заявле'ние. — I am writing an application.)",0,0],
 ["собра'ние","yigʻilish (Собра'ние в сре'ду. — Yigʻilish chorshanba kuni.)","a meeting of a group (Собра'ние в сре'ду. — The meeting is on Wednesday.)",0,0],
 ["догово'р","shartnoma (Вот догово'р. — Mana shartnoma.)","a contract (Вот догово'р. — Here is the contract.)",0,0],
 ["до'лжность","lavozim (Моя' до'лжность — перево'дчик. — Mening lavozimim — tarjimon.)","a position, a job title (Моя' до'лжность — перево'дчик. — My position is translator.)",0,0],
 ["спра'вка","maʼlumotnoma (Мне нужна' спра'вка с рабо'ты. — Menga ishdan maʼlumotnoma kerak.)","a certificate, a note from an institution (Мне нужна' спра'вка с рабо'ты. — I need a note from work.)",0,0],
 ["записа'ться: записа'лся, записа'лась","yozilmoq, roʻyxatdan oʻtmoq (Я хочу' записа'ться на ку'рсы. — Men kursga yozilmoqchiman.)","to sign up, to enrol (Я хочу' записа'ться на ку'рсы. — I want to sign up for the courses.)",0,0],
 ["подписа'ть: подпишу', подпиши'те","imzolamoq (Подпиши'те догово'р, пожа'луйста. — Shartnomani imzolang, iltimos.)","to sign (Подпиши'те догово'р, пожа'луйста. — Please sign the contract.)",0,0],
 ["прошу'","iltimos qilaman, soʻrayman (rasmiy) (Прошу' записа'ть меня' в гру'ппу. — Meni guruhga yozib qoʻyishingizni soʻrayman.)","I ask, I request (formal) (Прошу' записа'ть меня' в гру'ппу. — I ask you to put me in the group.)",0,0],
 ["кто? кого'? кому'? кем? о ком?","kim? kimni? kimga? kim bilan? kim haqida? (Кому' ты пи'шешь? — Kimga yozyapsan?)","who? whom? to whom? with whom? about whom? (Кому' ты пи'шешь? — To whom are you writing?)",0,1],
 ["в, на, из, с, у, к, от, до, без, для, о","predloglar (Письмо' для Ноди'ры. — Nodira uchun xat.)","prepositions (Письмо' для Ноди'ры. — A letter for Nodira.)",0,1],
 ["стол, окно', неде'ля, дверь, студе'нт, подру'га","stol, deraza, hafta, eshik, talaba, doʻst qiz (Студе'нт пи'шет за столо'м. — Talaba stol oldida yozyapti.)","a table, a window, a week, a door, a student, a girlfriend (Студе'нт пи'шет за столо'м. — The student writes at the table.)",0,1],
 ["мой, твой, наш, ваш, э'тот, весь, кото'рый","mening, sening, bizning, sizning, bu, butun, qaysiki (Э'то мой друг. — Bu mening doʻstim.)","my, your, our, your (formal), this, all, which (Э'то мой друг. — This is my friend.)",0,1],
 ["друзья', де'ти, лю'ди, бра'тья, сёстры, роди'тели, города'","doʻstlar, bolalar, odamlar, akalar, opalar, ota-ona, shaharlar (Э'то мои' друзья'. — Bular mening doʻstlarim.)","friends, children, people, brothers, sisters, parents, cities (Э'то мои' друзья'. — These are my friends.)",0,1],
 ["два, три, два'дцать, сто, две'сти, пятьсо'т","ikki, uch, yigirma, yuz, ikki yuz, besh yuz (Здесь о'коло ста челове'к. — Bu yerda yuzga yaqin odam bor.)","two, three, twenty, a hundred, two hundred, five hundred (Здесь о'коло ста челове'к. — About a hundred people are here.)",0,1],
 ["письмо', откры'тка, ку'рсы","xat, otkrytka, kurslar (Э'то письмо' о ку'рсах. — Bu kurslar haqida xat.)","a letter, a postcard, courses (Э'то письмо' о ку'рсах. — This is a letter about the courses.)",0,1],
 ["склоня'ться / склоня'ется, склоня'ются","kelishiklar boʻyicha oʻzgarmoq (Сло'во склоня'ется. — Soʻz kelishiklar boʻyicha oʻzgaradi.)","to be declined, to change by case (Сло'во склоня'ется. — The word is declined.)",0,1],
 ["гру'ппа","guruh (В гру'ппе о'коло двадцати' челове'к. — Guruhda yigirmaga yaqin odam bor.)","a group (В гру'ппе о'коло двадцати' челове'к. — There are about twenty people in the group.)",0,1],
 ["потому' что, что'бы, е'сли","chunki, ... uchun, agar (Я пишу', что'бы записа'ться. — Yozilish uchun yozyapman.)","because, in order to, if (Я пишу', что'бы записа'ться. — I am writing in order to sign up.)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["объявле'ние","заявле'ние","собра'ние","догово'р","до'лжность","записа'ться: записа'лся, записа'лась"];
