LESSON.vocab=LESSON.vocab||{};
// Слова'рь уро'ка A2-5.3 «Дава'йте, посове'туйте, лу'чше» (мо'дуль A2-5 «Про'сьбы и сове'ты», сту'пень Л2): [ру'сское сло'во (' — ударе'ние), uz (лати'ница 1995), en, 0, ситуа'ция]
// Ситуа'ции: 0 — «Дава'йте, посове'туйте, лу'чше» (но'вое), 1 — «Повтори'те: фо'рмы и слова' мо'дуля».
// Но'вые (14): сове'т, сове'тую, рекоменду'ю, посове'туйте, лу'чше, вы не могли' бы, зара'нее, заказа'ть — зака'жем, подожда'ть, начнём, пое'дем, посмо'трим, ку'пим, ти'хо. Повтори'те (15): дава'й — дава'йте, пойдём, сде'лаем, мо'жно, откры'ть, позвони'ть, купи'ть, биле'т и фо'рмы мо'дуля (чита'й — чита'йте, пиши' — пиши'те, смотри' — смотри'те, откро'й — откро'йте, возьми' — возьми'те, не открыва'й, не забу'дь).
// Грани'ца зна'ний: слова' A1-0 … A2-4.6 и слова' э'того уро'ка. Еди'ная фо'рмула мо'дуля (досло'вно в тео'рии): «Чита'й! (ты) — Чита'йте! (вы). Не чита'й! Не открыва'й! — не + что де'лать? (проце'сс).»
// Ско'бки внутри' ско'бок не испо'льзуются (движо'к обрезает перево'д по пе'рвой «)»).
LESSON.vocab.sits=["Дава'йте, посове'туйте, лу'чше","Повтори'те: фо'рмы и слова' мо'дуля"].map(s=>s.replace(/'/g,"\u0301"));
LESSON.vocab.words=[
 ["сове'т","maslahat (Э́то мой сове́т: лу́чше позвони́ть. — Bu mening maslahatim: qoʻngʻiroq qilgan yaxshi.)","advice (Э́то мой сове́т: лу́чше позвони́ть. — This is my advice: it is better to call.)",0,0],
 ["сове'тую","maslahat beraman (Я сове́тую купи́ть биле́т зара́нее. — Men oldindan chipta olishni maslahat beraman.)","I advise (Я сове́тую купи́ть биле́т зара́нее. — I advise you to buy a ticket in advance.)",0,0],
 ["рекоменду'ю","tavsiya qilaman (Я рекоменду́ю суп. — Men shoʻrvani tavsiya qilaman.)","I recommend (Я рекоменду́ю суп. — I recommend the soup.)",0,0],
 ["посове'туйте","maslahat bering (Посове́туйте, пожа́луйста, чай. — Iltimos, qaysi choy yaxshi — maslahat bering.)","please advise (Посове́туйте, пожа́луйста, чай. — Please recommend a tea.)",0,0],
 ["лу'чше","…gan yaxshi (Лу́чше позвони́ть. — Qoʻngʻiroq qilgan yaxshi.)","it is better (Лу́чше позвони́ть. — It is better to call.)",0,0],
 ["вы не могли' бы","… olmaysizmi? (Вы не могли́ бы откры́ть окно́? — Oynani ochib bera olmaysizmi?)","could you … (Вы не могли́ бы откры́ть окно́? — Could you open the window?)",0,0],
 ["зара'нее","oldindan (Лу́чше купи́ть биле́т зара́нее. — Chiptani oldindan olgan yaxshi.)","in advance (Лу́чше купи́ть биле́т зара́нее. — It is better to buy a ticket in advance.)",0,0],
 ["заказа'ть · зака'жем","buyurtma bermoq · buyurtma beramiz (Дава́й зака́жем суп. — Qani, shoʻrva buyurtma beraylik.)","to order · we will order (Дава́й зака́жем суп. — Let’s order soup.)",0,0],
 ["подожда'ть","bir oz kutmoq (Вы не могли́ бы подожда́ть? — Bir oz kutib tura olmaysizmi?)","to wait a little (Вы не могли́ бы подожда́ть? — Could you wait a little?)",0,0],
 ["начнём","boshlaymiz (Дава́йте начнём уро́к. — Keling, darsni boshlaymiz.)","we will begin (Дава́йте начнём уро́к. — Let’s begin the lesson.)",0,0],
 ["пое'дем","boramiz transportda (Дава́й пое́дем в Самарка́нд. — Qani, Samarqandga boraylik.)","we will go by transport (Дава́й пое́дем в Самарка́нд. — Let’s go to Samarkand.)",0,0],
 ["посмо'трим","qaraymiz (Дава́йте посмо́трим фильм. — Keling, film koʻramiz.)","we will watch (Дава́йте посмо́трим фильм. — Let’s watch a film.)",0,0],
 ["ку'пим","sotib olamiz (Дава́й ку́пим биле́т. — Qani, chipta sotib olaylik.)","we will buy (Дава́й ку́пим биле́т. — Let’s buy a ticket.)",0,0],
 ["ти'хо","past ovozda (Лу́чше говори́ть ти́хо. — Past ovozda gapirgan yaxshi.)","quietly (Лу́чше говори́ть ти́хо. — It is better to speak quietly.)",0,0],
 ["дава'й · дава'йте","qani, …-aylik · keling (Дава́й пойдём в кино́. — Qani, kinoga boraylik. Дава́йте пойдём в кино́. — Keling, kinoga boramiz.)","let’s (to ты) · let’s (to вы) (Дава́й пойдём в кино́. — Let’s go to the cinema.)",0,1],
 ["пойдём","boramiz piyoda (Дава́йте пойдём в парк. — Keling, parkka boramiz.)","we will go on foot (Дава́йте пойдём в парк. — Let’s go to the park.)",0,1],
 ["сде'лаем","qilamiz (Дава́йте сде́лаем упражне́ние. — Keling, mashq qilamiz.)","we will do (Дава́йте сде́лаем упражне́ние. — Let’s do the exercise.)",0,1],
 ["мо'жно","mumkin, boʻladi (Мо́жно откры́ть окно́? — Oynani ochsam boʻladimi?)","may I, it is allowed (Мо́жно откры́ть окно́? — May I open the window?)",0,1],
 ["откры'ть","ochmoq (Вы не могли́ бы откры́ть окно́? — Oynani ochib bera olmaysizmi?)","to open (Вы не могли́ бы откры́ть окно́? — Could you open the window?)",0,1],
 ["позвони'ть","qoʻngʻiroq qilmoq (Лу́чше позвони́ть сейча́с. — Hozir qoʻngʻiroq qilgan yaxshi.)","to call (Лу́чше позвони́ть сейча́с. — It is better to call now.)",0,1],
 ["купи'ть","sotib olmoq (Я сове́тую купи́ть биле́т. — Men chipta olishni maslahat beraman.)","to buy (Я сове́тую купи́ть биле́т. — I advise you to buy a ticket.)",0,1],
 ["биле'т","chipta (Дава́й ку́пим биле́т. — Qani, chipta sotib olaylik.)","ticket (Дава́й ку́пим биле́т. — Let’s buy a ticket.)",0,1],
 ["чита'й · чита'йте","oʻqi · oʻqing (Чита́й ка́ждый день! Чита́йте текст! — Har kuni oʻqi! Matnni oʻqing!)","read! ты · read! вы (Чита́й ка́ждый день! Чита́йте текст! — Read every day! Read the text!)",0,1],
 ["пиши' · пиши'те","yoz · yozing (Пиши́ сло́во! Пиши́те сло́во! — Soʻzni yoz! Soʻzni yozing!)","write! ты · write! вы (Пиши́ сло́во! Пиши́те сло́во! — Write the word!)",0,1],
 ["смотри' · смотри'те","qara · qarang (Смотри́ фильм! Смотри́те фильм! — Filmni qara! Filmni qarang!)","look! ты · look! вы (Смотри́ фильм! Смотри́те фильм! — Watch the film!)",0,1],
 ["откро'й · откро'йте","och · oching (Откро́й окно́! Откро́йте окно́! — Oynani och! Oynani oching!)","open! ты · open! вы (Откро́й окно́! Откро́йте окно́! — Open the window!)",0,1],
 ["возьми' · возьми'те","ol · oling (Возьми́ биле́т! Возьми́те биле́т! — Chiptani ol! Chiptani oling!)","take! ты · take! вы (Возьми́ биле́т! Возьми́те биле́т! — Take the ticket!)",0,1],
 ["не открыва'й","ochma (Не открыва́й окно́! — Oynani ochma!)","do not open (Не открыва́й окно́! — Do not open the window!)",0,1],
 ["не забу'дь","unutma (Не забу́дь биле́т! — Chiptani unutma!)","do not forget (Не забу́дь биле́т! — Do not forget the ticket!)",0,1]
];
// осно'вные слова' (показываются пе'рвыми): но'вые
LESSON.vocab.core=["сове'т","сове'тую","рекоменду'ю","посове'туйте","лу'чше","вы не могли' бы","зара'нее","заказа'ть · зака'жем","подожда'ть","начнём","пое'дем","посмо'трим","ку'пим","ти'хо"];
