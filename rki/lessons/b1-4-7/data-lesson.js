// Данные урока B1-4.7 «Контроль: маршрут и рассказ о поездке» (итог модуля B1-4 «Приставочные глаголы движения»): диалоги, ситуации, текст «Поездка в Бухару», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (U+0301), недостающие ставятся при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; тутук ʼ); -mi слитно.
// Граница знаний: слова A1-0 … B1-3.6, слова этого урока и формы таблицы модуля B1-4 (теория, часть 2); приставочные глаголы — только готовыми формами таблицы; происхождение форм не объясняется.
// Единая формула модуля (дословно в теории): «Приставка меняет путь: приходишь — уходишь, входишь — выходишь. Пришёл, ушёл, вошёл, вышел.»
// Герои (канон docs/rki-geroi): поездка и диалоги — Кейт 24 (Ташкент, учительница английского) и Мария 23 (Ташкент) и её отец Арам 47; Реза 34 (Ташкент, переводчик; письма на «ты»); отдельные пункты упражнений — Нодира 21, Ахмад 22, Алишер 12 (Самарканд), Елена и Саша (Ташкент). Безымянные: кассир, администратор гостиницы.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {"t":"Диало́г 1. На вокза́ле","l":[
  ["Мари́я: ","Кейт, смотри́, кака́я больша́я о́чередь!","Keyt, qara, qanday katta navbat!","Kate, look, what a long queue!"],
  ["Кейт: ","Ничего́. Мы уже́ у ка́ссы. Здра́вствуйте! Два биле́та в Бухару́ на суббо́ту, пожа́луйста.","Hechqisi yoʻq. Biz allaqachon kassa yonidamiz. Assalomu alaykum! Shanba kuni Buxoroga ikkita chipta, iltimos.","Never mind. We are already at the ticket office. Hello! Two tickets to Bukhara for Saturday, please."],
  ["Касси́р: ","Здра́вствуйте! Отправле́ние в семь часо́в, прибы́тие в де́сять.","Assalomu alaykum! Joʻnash soat yettida, yetib kelish soat oʻnda.","Hello! Departure at seven o'clock, arrival at ten."],
  ["Кейт: ","Нужна́ переса́дка?","Koʻchib oʻtirish kerakmi?","Do we need a change?"],
  ["Касси́р: ","Нет, переса́дки нет. Поса́дка на платфо́рме два.","Yoʻq, koʻchib oʻtirish yoʻq. Chiqish ikkinchi platformada.","No, there is no change. Boarding is on platform two."],
  ["Кейт: ","Спаси́бо! А где табло́?","Rahmat! Tablo qayerda?","Thank you! And where is the board?"],
  ["Касси́р: ","Табло́ там, напра́во.","Tablo u yerda, oʻng tomonda.","The board is there, on the right."],
  ["Мари́я: ","Хорошо́. Пойдём и посмо́трим на табло́.","Yaxshi. Boramiz va tabloga qaraymiz.","Good. Let us go and look at the board."]
 ]},
 {"t":"Диало́г 2. Как добра́ться до вокза́ла?","l":[
  ["Кейт: ","Здра́вствуйте! Как добра́ться до вокза́ла? Мне на́до быть там в де́вять часо́в.","Assalomu alaykum! Vokzalga qanday yetib borsam boʻladi? Menga u yerda soat toʻqqizda boʻlish kerak.","Hello! How can I get to the station? I must be there at nine o'clock."],
  ["Администра́тор: ","Здра́вствуйте, Кейт! Вы мо́жете дойти́ пешко́м за два́дцать мину́т.","Assalomu alaykum, Keyt! Siz yigirma daqiqada piyoda yetib borishingiz mumkin.","Hello, Kate! You can walk there in twenty minutes."],
  ["Кейт: ","Скажи́те, пожа́луйста, как идти́?","Ayting-chi, iltimos, qanday borish kerak?","Please tell me, how do I go?"],
  ["Администра́тор: ","Вы́йдите из гости́ницы и иди́те напра́во. Перейди́те че́рез у́лицу на светофо́ре. Пото́м пройди́те ми́мо ба́нка и дойди́те до пло́щади. Вокза́л — за пло́щадью.","Mehmonxonadan chiqing va oʻngga yuring. Svetoforda koʻchadan oʻting. Keyin bankning yonidan oʻting va maydongacha yetib boring. Vokzal — maydonning orqasida.","Go out of the hotel and go to the right. Cross the street at the traffic light. Then pass the bank and walk as far as the square. The station is behind the square."],
  ["Кейт: ","Спаси́бо! А мо́жно дое́хать на авто́бусе?","Rahmat! Avtobusda yetib borsa boʻladimi?","Thank you! And can I get there by bus?"],
  ["Администра́тор: ","Да. Остано́вка ря́дом с гости́ницей. Авто́бус хо́дит ча́сто.","Ha. Bekat mehmonxona yonida. Avtobus tez-tez qatnaydi.","Yes. The stop is next to the hotel. The bus runs often."],
  ["Кейт: ","Спаси́бо большо́е! Я зайду́ в кафе́ и пойду́ пешко́м.","Katta rahmat! Men kafega kirib oʻtaman va piyoda ketaman.","Thank you very much! I will drop in at a cafe and go on foot."]
 ]},
 {"t":"Диало́г 3. До́ма по́сле пое́здки","l":[
  ["Ара́м: ","Мари́я! Ты уже́ прие́хала! Ты привезла́ мне пода́рок?","Mariya! Sen allaqachon keldingmi! Menga sovgʻa olib keldingmi?","Maria! You are already back! Did you bring me a present?"],
  ["Мари́я: ","Привезла́! Я привезла́ тебе́ кни́гу и откры́тку из Бухары́.","Olib keldim! Senga Buxorodan kitob va otkritka olib keldim.","I did! I brought you a book and a postcard from Bukhara."],
  ["Ара́м: ","Спаси́бо! А где Кейт? Она́ не зашла́ к нам?","Rahmat! Keyt qayerda? U bizga kirib oʻtmadimi?","Thank you! And where is Kate? Did she not drop in on us?"],
  ["Мари́я: ","Она́ отнесла́ чемода́н домо́й и ско́ро придёт.","U chamadonni uyiga olib bordi va tez orada keladi.","She took the suitcase home and will come soon."],
  ["Ара́м: ","Расскажи́, как вы дое́хали?","Ayt-chi, qanday yetib bordingizlar?","Tell me, how did you get there?"],
  ["Мари́я: ","О́чень хорошо́! Я вы́шла из до́ма в шесть часо́в и дое́хала до вокза́ла. Пото́м мы се́ли в по́езд.","Juda yaxshi! Men soat oltida uydan chiqdim va vokzalgacha yetib bordim. Keyin poyezdga oʻtirdik.","Very well! I went out of the house at six o'clock and got to the station. Then we got on the train."],
  ["Мари́я: ","В Бухаре́ мы прошли́ ми́мо ры́нка и обошли́ вокру́г пло́щади. Кейт принесла́ мне чай в кафе́.","Buxoroda biz bozorning yonidan oʻtdik va maydonni aylanib chiqdik. Keyt menga kafeda choy olib keldi.","In Bukhara we walked past the market and walked round the square. Kate brought me tea in a cafe."]
 ]}
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {"t":"На вокза́ле","l":[
  ["Кейт и Мари́я подошли́ к ка́ссе. У ка́ссы была́ о́чередь. Мари́я купи́ла два биле́та в Бухару́.","Keyt va Mariya kassaga yaqinlashdi. Kassada navbat bor edi. Mariya Buxoroga ikkita chipta sotib oldi.","Kate and Maria came up to the ticket office. There was a queue at the office. Maria bought two tickets to Bukhara."],
  ["Отправле́ние в семь часо́в. Поса́дка на платфо́рме два. Переса́дки нет.","Joʻnash soat yettida. Chiqish ikkinchi platformada. Koʻchib oʻtirish yoʻq.","Departure is at seven o'clock. Boarding is on platform two. There is no change."]
 ]},
 {"t":"Доро́га по го́роду","l":[
  ["Кейт вы́шла из гости́ницы и перешла́ че́рез у́лицу. Она́ прошла́ ми́мо ба́нка.","Keyt mehmonxonadan chiqdi va koʻchadan oʻtdi. U bankning yonidan oʻtdi.","Kate went out of the hotel and crossed the street. She passed the bank."],
  ["Пото́м Кейт дошла́ до пло́щади. Вокза́л за пло́щадью. Она́ зашла́ в кафе́ и пошла́ да́льше.","Keyin Keyt maydongacha yetib bordi. Vokzal maydonning orqasida. U kafega kirib oʻtdi va yana davom etdi.","Then Kate walked as far as the square. The station is behind the square. She dropped in at a cafe and went on."]
 ]},
 {"t":"До́ма по́сле пое́здки","l":[
  ["Мари́я прие́хала домо́й и привезла́ Ара́му кни́гу. Кейт отнесла́ чемода́н домо́й.","Mariya uyga keldi va Aramga kitob olib keldi. Keyt chamadonni uyiga olib bordi.","Maria came home and brought Aram a book. Kate took the suitcase home."],
  ["Мари́я рассказа́ла о пое́здке: «Я вы́шла из до́ма, дое́хала до вокза́ла, а в Бухаре́ мы обошли́ вокру́г пло́щади».","Mariya sayohat haqida gapirib berdi: «Men uydan chiqdim, vokzalgacha yetib bordim, Buxoroda esa maydonni aylanib chiqdik».","Maria told about the trip: «I went out of the house, got to the station and in Bukhara we walked round the square»."]
 ]}
];
LESSON.text={
 "t":"Чита́ем: «Пое́здка в Бухару́»",
 "s":[
  "В суббо́ту Кейт и Мари́я пое́хали в Бухару́ на по́езде.",
  "У́тром Кейт вы́шла из до́ма и дое́хала до вокза́ла на метро́.",
  "У ка́ссы была́ больша́я о́чередь, и Мари́я до́лго ждала́ в о́череди.",
  "Пото́м они́ посмотре́ли на табло́: поса́дка на платфо́рме два.",
  "Отправле́ние бы́ло в семь часо́в, и по́езд отошёл от платфо́рмы по расписа́нию.",
  "Переса́дки не бы́ло, и прибы́тие в Бухару́ бы́ло в де́сять часо́в.",
  "Они́ вы́шли из ваго́на и дошли́ до гости́ницы пешко́м.",
  "Днём они́ прошли́ ми́мо ры́нка, перешли́ че́рез у́лицу и обошли́ вокру́г ста́рой пло́щади.",
  "Ве́чером Кейт зашла́ в кафе́ и принесла́ Мари́и чай.",
  "В понеде́льник у́тром по́езд пришёл в Ташке́нт.",
  "Кейт прие́хала домо́й и привезла́ Ре́зе кни́гу из Бухары́."
 ],
 "u":[
  "Shanba kuni Keyt va Mariya poyezdda Buxoroga ketishdi.",
  "Ertalab Keyt uydan chiqdi va metroda vokzalgacha yetib bordi.",
  "Kassada katta navbat bor edi, Mariya navbatda uzoq kutdi.",
  "Keyin ular tabloga qarashdi: chiqish ikkinchi platformada.",
  "Joʻnash soat yettida edi, poyezd jadval boʻyicha platformadan joʻnadi.",
  "Koʻchib oʻtirish boʻlmadi, Buxoroga yetib kelish soat oʻnda edi.",
  "Ular vagondan chiqishdi va mehmonxonagacha piyoda yetib borishdi.",
  "Kunduzi ular bozorning yonidan oʻtishdi, koʻchadan oʻtishdi va eski maydonni aylanib chiqishdi.",
  "Kechqurun Keyt kafega kirib oʻtdi va Mariyaga choy olib keldi.",
  "Dushanba kuni ertalab poyezd Toshkentga keldi.",
  "Keyt uyga keldi va Rezaga Buxorodan kitob olib keldi."
 ],
 "e":[
  "On Saturday Kate and Maria went to Bukhara by train.",
  "In the morning Kate went out of the house and got to the station by metro.",
  "There was a long queue at the ticket office, and Maria waited in the queue for a long time.",
  "Then they looked at the board: boarding is on platform two.",
  "Departure was at seven o'clock, and the train left the platform on schedule.",
  "There was no change, and the arrival in Bukhara was at ten o'clock.",
  "They got out of the carriage and walked to the hotel.",
  "In the daytime they walked past the market, crossed the street and walked round the old square.",
  "In the evening Kate dropped in at a cafe and brought Maria some tea.",
  "On Monday morning the train came to Tashkent.",
  "Kate came home and brought Reza a book from Bukhara."
 ]
};
LESSON.models=[
 {"ru":"Приве́т, Ре́за! Я прие́хала домо́й из Бухары́. В суббо́ту я вы́шла из до́ма в шесть часо́в и дое́хала до вокза́ла. По́езд отошёл от платфо́рмы в семь часо́в. В Бухаре́ мы дошли́ до гости́ницы пешко́м, а пото́м прошли́ ми́мо ры́нка и обошли́ вокру́г пло́щади. Я привезла́ тебе́ откры́тку. Приходи́ ко мне в го́сти! Пока́! Кейт",
  "uz":"Salom, Reza! Men Buxorodan uyga keldim. Shanba kuni soat oltida uydan chiqdim va vokzalgacha yetib bordim. Poyezd soat yettida platformadan joʻnadi. Buxoroda mehmonxonagacha piyoda yetib bordik, keyin bozorning yonidan oʻtdik va maydonni aylanib chiqdik. Senga otkritka olib keldim. Mehmonga kel! Xayr! Keyt",
  "en":"Hello, Reza! I have come home from Bukhara. On Saturday I went out of the house at six o'clock and got to the station. The train left the platform at seven o'clock. In Bukhara we walked to the hotel, and then we walked past the market and round the square. I brought you a postcard. Come and visit me! Bye! Kate"},
 {"ru":"Кейт, приве́т! Ты спра́шиваешь, как дойти́ до вокза́ла. Вы́йди из гости́ницы и иди́ напра́во. Перейди́ че́рез у́лицу на светофо́ре. Пройди́ ми́мо ба́нка и дойди́ до пло́щади. Вокза́л — за пло́щадью. Е́сли хо́чешь, мо́жно дое́хать на авто́бусе: остано́вка у гости́ницы. Всего́ до́брого! Ре́за",
  "uz":"Keyt, salom! Sen vokzalga qanday yetib borishni soʻrayapsan. Mehmonxonadan chiq va oʻngga yur. Svetoforda koʻchadan oʻt. Bankning yonidan oʻt va maydongacha yetib bor. Vokzal — maydonning orqasida. Xohlasang, avtobusda borsang ham boʻladi: bekat mehmonxona yonida. Hammasi yaxshi boʻlsin! Reza",
  "en":"Hi, Kate! You ask how to get to the station. Go out of the hotel and go to the right. Cross the street at the traffic light. Pass the bank and walk as far as the square. The station is behind the square. If you like, you can get there by bus: the stop is by the hotel. All the best! Reza"}
];
