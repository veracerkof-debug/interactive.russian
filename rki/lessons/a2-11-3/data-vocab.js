LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-11.3 «Если, когда» (модуль A2-11 «Потому что, чтобы, если», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова из прежних уроков: будущее время A1-11, пойду A2-9.2, позвоню A2-4, погода, дом, время и др.).
// Новые (12): если, когда (как союзы), приду (придёшь, придёт, придёте), останусь, вернусь, спал / спала, свободен, солнечно, встретимся, приеду, помогу, позвонишь / позвонит.
// «Если» и «когда?» встречались как готовые слова и вопрос («Если хотите…», «Когда вы дома?») — здесь они впервые объяснены как союзы: условие (если) и время (когда).
// Единая формула модуля (дословно в теории): «Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения — апостроф после гласной (ставит скрипт сборки); слова с «ё» и односложные знака не получают.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["е'сли","agar (Е'сли бу'дет дождь, я бу'ду до'ма. — Agar yomgʻir yogʻsa, men uyda boʻlaman)","if (Е'сли бу'дет дождь, я бу'ду до'ма. — If it rains, I will be at home)",0,0],
 ["когда'","qachon (Когда' я приду', я позвоню'. — Men kelganimda, qoʻngʻiroq qilaman)","when (Когда' я приду', я позвоню'. — When I come, I will call)",0,0],
 ["приду', придёшь, придёт, придёте","kelaman, kelasan, keladi, kelasiz (Я приду' в пять часо'в. — Men soat beshda kelaman)","I will come, you will come, he or she will come, you (pl.) will come (Я приду' в пять часо'в. — I will come at five o'clock)",0,0],
 ["оста'нусь, оста'нешься","qolaman, qolasan (Я оста'нусь до'ма. — Men uyda qolaman)","I will stay, you will stay (Я оста'нусь до'ма. — I will stay at home)",0,0],
 ["верну'сь, вернёшься","qaytaman, qaytasan (Я верну'сь в шесть часо'в. — Men soat oltida qaytaman)","I will come back, you will come back (Я верну'сь в шесть часо'в. — I will come back at six o'clock)",0,0],
 ["спал, спала'","uxladi (Ма'ма спала'. — Onam uxladi)","slept (Ма'ма спала'. — Mum slept)",0,0],
 ["свобо'ден, свобо'дна, свобо'дны","boʻsh, vaqti bor; не свобо'дно — «ravon» (Ты свобо'ден ве'чером? — Kechqurun vaqting bormi?)","free, not busy; not свобо'дно — «fluently» (Ты свобо'ден ве'чером? — Are you free in the evening?)",0,0],
 ["со'лнечно","quyoshli (За'втра бу'дет со'лнечно. — Ertaga havo quyoshli boʻladi)","sunny (За'втра бу'дет со'лнечно. — Tomorrow it will be sunny)",0,0],
 ["уста'л, уста'ла","charchadi (Я уста'ла. — Men charchadim)","tired (Я уста'ла. — I am tired)",0,1],
 ["встре'тимся","uchrashamiz (За'втра мы встре'тимся. — Ertaga uchrashamiz)","we will meet (За'втра мы встре'тимся. — Tomorrow we will meet)",0,0],
 ["прие'ду","kelaman, yetib kelaman (Я прие'ду в Самарка'нд. — Men Samarqandga kelaman)","I will come, I will arrive (Я прие'ду в Самарка'нд. — I will come to Samarkand)",0,0],
 ["помогу'","yordam beraman (Я помогу' тебе'. — Men senga yordam beraman)","I will help (Я помогу' тебе'. — I will help you)",0,0],
 ["позвони'шь, позвони'т","qoʻngʻiroq qilasan, qoʻngʻiroq qiladi (Ахма'д позвони'т. — Ahmad qoʻngʻiroq qiladi)","you will call, he will call (Ахма'д позвони'т. — Ahmad will call)",0,0],
 ["бу'ду, бу'дешь, бу'дет, бу'дем","boʻlaman, boʻlasan, boʻladi, boʻlamiz (За'втра я бу'ду до'ма. — Ertaga uyda boʻlaman)","I will be, you will be, he will be, we will be (За'втра я бу'ду до'ма. — Tomorrow I will be at home)",0,1],
 ["пойду', пойдёшь, пойдёт","boraman, borasan, boradi (Мы пойдём в парк. — Biz parkka boramiz)","I will go, you will go, he will go (Мы пойдём в парк. — We will go to the park)",0,1],
 ["позвоню'","qoʻngʻiroq qilaman (Я позвоню' ве'чером. — Men kechqurun qoʻngʻiroq qilaman)","I will call (Я позвоню' ве'чером. — I will call in the evening)",0,1],
 ["пришёл, пришла'","keldi (Ноди'ра пришла' домо'й. — Nodira uyga keldi)","came (Ноди'ра пришла' домо'й. — Nodira came home)",0,1],
 ["приходи'","kel (Приходи' в кафе'! — Kafega kel!)","come (Приходи' в кафе'! — Come to the cafe!)",0,1],
 ["дождь, снег","yomgʻir, qor (Идёт дождь. — Yomgʻir yogʻyapti)","rain, snow (Идёт дождь. — It is raining)",0,1],
 ["хо'лодно, жа'рко","sovuq, issiq (За'втра бу'дет жа'рко. — Ertaga issiq boʻladi)","cold, hot (За'втра бу'дет жа'рко. — Tomorrow it will be hot)",0,1],
 ["до'ма, домо'й","uyda, uyga (Я до'ма. Я иду' домо'й. — Men uydaman. Men uyga ketyapman)","at home, home (Я до'ма. Я иду' домо'й. — I am at home. I am going home)",0,1],
 ["вчера', за'втра","kecha, ertaga (Вчера' я был до'ма. — Kecha uyda edim)","yesterday, tomorrow (Вчера' я был до'ма. — Yesterday I was at home)",0,1],
 ["вре'мя","vaqt (У меня' есть вре'мя. — Mening vaqtim bor)","time (У меня' есть вре'мя. — I have time)",0,1],
 ["парк, кафе'","park, kafe (Мы пойдём в парк. — Biz parkka boramiz)","a park, a cafe (Мы пойдём в парк. — We will go to the park)",0,1],
 ["чай, хлеб","choy, non (Мы бу'дем пить чай. — Biz choy ichamiz)","tea, bread (Мы бу'дем пить чай. — We will drink tea)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["е'сли","когда'","приду', придёшь, придёт, придёте","оста'нусь, оста'нешься","свобо'ден, свобо'дна, свобо'дны","со'лнечно"];
