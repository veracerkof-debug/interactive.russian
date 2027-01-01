// Словарь урока B1-2.3 «Причина и цель: из-за, благодаря, для, ради, по» (модуль B1-2 «Предлоги и значения падежей», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-1).
// Новые (12): из-за, благодаря, ради, болезнь, опоздание, задержка, отмена, ремонт, лечение, безопасность, стажировка, авария. Слова сверены по data-vocab.js всех уроков A1-0…B1-1.5: ни в одном нет («болезни» как готовая форма встречалась в A2-12.3 и «по приглашению» в A2-13.3, но как слова-карточки не вводились; «по» — предлог A1).
// Повторите (A1–B1-1): почему, зачем, потому что, поэтому, чтобы; для, по; помощь, просьба, приглашение; дождь, погода, дорога, поездка; здоровье, лекарство, врач; работа, учёба, семья, дети; друг, подруга, мама, директор; гостиница, номер, администратор; опоздать, ждать, звонить, помогать, купить.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: причи'на и цель","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["из-за'","sababli, tufayli (yomon sabab) (Из-за' дождя' мы до'ма. — Yomgʻir sababli biz uydamiz)","because of, due to (a bad cause) (Из-за' дождя' мы до'ма. — Because of the rain we are at home)",0,0],
 ["благодаря'","sharofati bilan, yordami bilan (yaxshi sabab) (Благодаря' дру'гу я зна'ю го'род. — Doʻstim sharofati bilan shaharni bilaman)","thanks to (a good cause) (Благодаря' дру'гу я зна'ю го'род. — Thanks to a friend I know the city)",0,0],
 ["ра'ди","uchun, yoʻlida (muhim maqsad) (Ра'ди дете'й ма'ма рабо'тает. — Bolalar uchun ona ishlaydi)","for the sake of (an important aim) (Ра'ди дете'й ма'ма рабо'тает. — For the sake of the children the mother works)",0,0],
 ["боле'знь","kasallik (Он до'ма по боле'зни. — U kasallik sababli uyda)","an illness (Он до'ма по боле'зни. — He is at home because of illness)",0,0],
 ["опозда'ние","kechikish (Из-за' опозда'ния я звоню'. — Kechikish sababli qoʻngʻiroq qilaman)","being late, lateness (Из-за' опозда'ния я звоню'. — Because of being late I call)",0,0],
 ["заде'ржка","kechikish, toʻxtab qolish (Из-за' заде'ржки по'езда мы ждём. — Poyezd kechikkani sababli kutamiz)","a delay (Из-за' заде'ржки по'езда мы ждём. — Because of the delay of the train we wait)",0,0],
 ["отме'на","bekor qilish (Отме'на заня'тия. — Mashgʻulotning bekor qilinishi)","a cancellation (Отме'на заня'тия. — The cancellation of a class)",0,0],
 ["ремо'нт","taʼmir (Из-за' ремо'нта но'мер закры'т. — Taʼmir sababli xona yopiq)","repairs (Из-за' ремо'нта но'мер закры'т. — Because of repairs the room is closed)",0,0],
 ["лече'ние","davolanish (Для лече'ния ну'жно вре'мя. — Davolanish uchun vaqt kerak)","treatment, medical care (Для лече'ния ну'жно вре'мя. — Treatment takes time)",0,0],
 ["безопа'сность","xavfsizlik (Для безопа'сности ну'жен администра'тор. — Xavfsizlik uchun administrator kerak)","safety, security (Для безопа'сности ну'жен администра'тор. — For safety an administrator is needed)",0,0],
 ["стажиро'вка","stajirovka (Ра'ди стажиро'вки я учу' язы'к. — Stajirovka uchun tilni oʻrganaman)","an internship (Ра'ди стажиро'вки я учу' язы'к. — For the sake of an internship I learn the language)",0,0],
 ["ава'рия","avariya (Из-за' ава'рии авто'бус опа'здывает. — Avariya sababli avtobus kechikyapti)","an accident (a crash, a breakdown) (Из-за' ава'рии авто'бус опа'здывает. — Because of an accident the bus is late)",0,0],
 ["почему'? заче'м? — потому' что, поэ'тому, что'бы","nega? nima uchun? — chunki, shuning uchun, ... uchun (maqsad)","why? what for? — because, therefore, in order to",0,1],
 ["для, по; по'мощь, про'сьба, приглаше'ние","«для» — uchun; «по» — ...ga koʻra; yordam, iltimos, taklif","«для» — for; «по» — at, according to; help, a request, an invitation",0,1],
 ["дождь, пого'да, доро'га, пое'здка","yomgʻir, ob-havo, yoʻl, safar","rain, weather, a road, a trip",0,1],
 ["здоро'вье, лека'рство, врач","sogʻliq, dori, shifokor","health, medicine, a doctor",0,1],
 ["рабо'та, учёба, семья', де'ти","ish, oʻqish, oila, bolalar","work, study, a family, children",0,1],
 ["друг, подру'га, ма'ма, дире'ктор","doʻst, dugona, ona, direktor","a friend, a girlfriend, a mother, a director",0,1],
 ["гости'ница, но'мер, администра'тор","mehmonxona, xona, administrator","a hotel, a room, an administrator",0,1],
 ["опозда'ть, ждать, звони'ть, помога'ть, купи'ть","kechikmoq, kutmoq, qoʻngʻiroq qilmoq, yordam bermoq, sotib olmoq","to be late, to wait, to call, to help, to buy",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["из-за'","благодаря'","ра'ди","боле'знь","опозда'ние"];
