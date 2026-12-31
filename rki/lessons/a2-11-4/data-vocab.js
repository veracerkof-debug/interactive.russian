LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-11.4 «Что и ли: Он сказал, что…» (модуль A2-11 «Потому что, чтобы, если», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова из прежних уроков A1-0 … A2-10.4).
// Новые (14): сказал/сказала/сказали, спросил/спросила, ответил/ответила, узнал/узнала, слышал/слышала, обещал/обещала, знал/знала, думал/думала, ли, что (союз), надеюсь, кажется, наверное, по радио.
// Повторите (14): знаю, думаю; говорить; дома; буду, будет; пойдёт, поедет; купит, напишет; билеты, места; урок, экзамен; погода, дождь; завтра, вчера, сегодня; вопрос, ответ; мама, папа, брат; готов, готова; работает; университет, школа, парк, кафе, кино.
// «Придёт», «приедет», «вернусь» не вводятся (они в других уроках модуля); здесь — будет, пойдёт, поедет, напишет, купит. «Если», «когда» не нужны.
// Правило образования исчерпывающе не даётся: «что» и «ли» — две готовые модели; время глагола после «что» — как в прямой речи (готовые пары).
// Единая формула модуля (дословно в теории): «Почему? — потому что. Зачем? — чтобы. Когда? Если? — когда, если.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["сказа'ть: сказа'л, сказа'ла, сказа'ли","aytmoq: aytdi, aytishdi (Алише'р сказа'л, что он до'ма. — Alisher uyda ekanini aytdi)","to say: said (Алише'р сказа'л, что он до'ма. — Alisher said that he is at home)",0,0],
 ["спроси'ть: спроси'л, спроси'ла","soʻramoq: soʻradi (Ма'ма спроси'ла, до'ма ли па'па. — Onam dadam uydami, deb soʻradi)","to ask: asked (Ма'ма спроси'ла, до'ма ли па'па. — Mum asked whether Dad is at home)",0,0],
 ["отве'тить: отве'тил, отве'тила","javob bermoq: javob berdi (Ноди'ра отве'тила, что она' готова'. — Nodira tayyorman, deb javob berdi)","to answer: answered (Ноди'ра отве'тила, что она' готова'. — Nodira answered that she is ready)",0,0],
 ["узна'ть: узна'л, узнала'","bilib olmoq: bilib oldi (Ахма'д узна'л, что за'втра экза'мен. — Ahmad ertaga imtihon ekanini bilib oldi)","to find out: found out (Ахма'д узна'л, что за'втра экза'мен. — Ahmad found out that the exam is tomorrow)",0,0],
 ["слы'шать: слы'шал, слы'шала","eshitmoq: eshitdi (Мари'я слы'шала, что бу'дет дождь. — Mariya yomgʻir yogʻishini eshitdi)","to hear: heard (Мари'я слы'шала, что бу'дет дождь. — Maria heard that it will rain)",0,0],
 ["обеща'ть: обеща'л, обеща'ла","vaʼda bermoq: vaʼda berdi (Алише'р обеща'л, что бу'дет до'ма. — Alisher uyda boʻlishga vaʼda berdi)","to promise: promised (Алише'р обеща'л, что бу'дет до'ма. — Alisher promised to be at home)",0,0],
 ["знать: знал, знала'","bilmoq: bilgan edi (Я не знала', что экза'мен за'втра. — Men imtihon ertaga ekanini bilmagan edim)","to know: knew (Я не знала', что экза'мен за'втра. — I did not know that the exam was tomorrow)",0,0],
 ["ду'мать: ду'мал, ду'мала","oʻylamoq: oʻyladi (Я ду'мала, что он до'ма. — Men u uyda deb oʻylagan edim)","to think: thought (Я ду'мала, что он до'ма. — I thought that he was at home)",0,0],
 ["ли","-mi, -mikan (Не зна'ю, до'ма ли он. — U uydami, bilmayman)","whether, if (Не зна'ю, до'ма ли он. — I do not know whether he is at home)",0,0],
 ["что (не вопро'с)","ekanini, deb (Я зна'ю, что он до'ма. — Men uning uyda ekanini bilaman)","that (Я зна'ю, что он до'ма. — I know that he is at home)",0,0],
 ["наде'юсь: я наде'юсь","umid qilaman (Я наде'юсь, что за'втра бу'дет хоро'шая пого'да. — Ertaga ob-havo yaxshi boʻladi, deb umid qilaman)","I hope (Я наде'юсь, что за'втра бу'дет хоро'шая пого'да. — I hope that the weather will be good tomorrow)",0,0],
 ["ка'жется: мне ка'жется","menimcha, shunday koʻrinadi (Мне ка'жется, что он до'ма. — Menimcha, u uyda)","it seems to me (Мне ка'жется, что он до'ма. — It seems to me that he is at home)",0,0],
 ["наве'рное","ehtimol (Он, наве'рное, до'ма. — U, ehtimol, uyda)","probably (Он, наве'рное, до'ма. — He is probably at home)",0,0],
 ["ра'дио: по ра'дио","radio: radioda (По ра'дио сказа'ли, что за'втра бу'дет дождь. — Radioda ertaga yomgʻir yogʻadi, deyishdi)","a radio: on the radio (По ра'дио сказа'ли, что за'втра бу'дет дождь. — On the radio they said that it will rain tomorrow)",0,0],
 ["говори'ть: говорю', говори'т","gapirmoq (Он говори'т, что он до'ма. — U uyda ekanini aytyapti)","to speak, to say (Он говори'т, что он до'ма. — He says that he is at home)",0,1],
 ["до'ма","uyda (Ма'ма до'ма. — Onam uyda)","at home (Ма'ма до'ма. — Mum is at home)",0,1],
 ["бу'ду, бу'дет","boʻlaman, boʻladi (За'втра бу'дет уро'к. — Ertaga dars boʻladi)","I will be, it will be (За'втра бу'дет уро'к. — There will be a lesson tomorrow)",0,1],
 ["пойдёт, пое'дет","boradi, ketadi (Ахма'д пое'дет в Бухару'. — Ahmad Buxoroga ketadi)","will go, will go by transport (Ахма'д пое'дет в Бухару'. — Ahmad will go to Bukhara)",0,1],
 ["ку'пит, напи'шет","sotib oladi, yozadi (Ноди'ра напи'шет письмо'. — Nodira xat yozadi)","will buy, will write (Ноди'ра напи'шет письмо'. — Nodira will write a letter)",0,1],
 ["биле'т, ме'сто","chipta, joy (Есть биле'ты на за'втра. — Ertangi kunga chiptalar bor)","a ticket, a seat (Есть биле'ты на за'втра. — There are tickets for tomorrow)",0,1],
 ["уро'к, экза'мен","dars, imtihon (За'втра бу'дет экза'мен. — Ertaga imtihon boʻladi)","a lesson, an exam (За'втра бу'дет экза'мен. — There will be an exam tomorrow)",0,1],
 ["пого'да, дождь","ob-havo, yomgʻir (За'втра бу'дет дождь. — Ertaga yomgʻir yogʻadi)","the weather, rain (За'втра бу'дет дождь. — It will rain tomorrow)",0,1],
 ["вчера', сего'дня, за'втра","kecha, bugun, ertaga (Вчера' я была' до'ма. — Kecha men uyda edim)","yesterday, today, tomorrow (Вчера' я была' до'ма. — Yesterday I was at home)",0,1],
 ["вопро'с, отве'т","savol, javob (Вот вопро'с и отве'т. — Mana savol va javob)","a question, an answer (Вот вопро'с и отве'т. — Here is a question and an answer)",0,1],
 ["ма'ма, па'па, брат","ona, ota, aka yoki uka (Ма'ма и па'па до'ма. — Onam va dadam uyda)","Mum, Dad, a brother (Ма'ма и па'па до'ма. — Mum and Dad are at home)",0,1],
 ["гото'в: готова'","tayyor (Ахма'д гото'в. Ноди'ра готова'. — Ahmad tayyor. Nodira tayyor)","ready (Ахма'д гото'в. Ноди'ра готова'. — Ahmad is ready. Nodira is ready)",0,1],
 ["рабо'тать: рабо'тает","ishlamoq (Апте'ка рабо'тает. — Dorixona ishlayapti)","to work (Апте'ка рабо'тает. — The pharmacy is working)",0,1],
 ["университе'т, шко'ла, парк, кафе', кино'","universitet, maktab, park, kafe, kino (Ахма'д в университе'те. — Ahmad universitetda)","a university, a school, a park, a cafe, the cinema (Ахма'д в университе'те. — Ahmad is at the university)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["сказа'ть: сказа'л, сказа'ла, сказа'ли","спроси'ть: спроси'л, спроси'ла","ли","что (не вопро'с)","знать: знал, знала'","узна'ть: узна'л, узнала'"];
