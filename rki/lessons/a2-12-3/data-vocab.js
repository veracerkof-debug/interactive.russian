// Словарь урока A2-12.3 «Безличные: мне нужно, у меня болит, идёт дождь» (итог модуля A2-12 «Кто'-то и никто», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: тело, состояние, погода» (новые), 1 — «Повторите» (слова A1–A2-11), 2 — «Итог модуля» (готовые модели из уроков 12.1–12.2, только для итоговой таблицы и комплексного упражнения).
// Новые (13): болит / болят, горло, спина, живот, зубы, ноги, больно, трудно, легко, светло, душно, страшно, шумно.
// Повторите (A1–A2-11): мне, тебе, ему, ей, нам, вам, им; надо, нужно, нельзя, можно; холодно, жарко, тепло, темно; весело, скучно, интересно; идёт дождь, идёт снег; было, будет; голова, рука, глаза; врач, лекарство, отдохнуть; гулять, читать, говорить; вчера, сегодня, завтра, вечером; хорошо, плохо.
// Итог модуля (готовые модели из 12.1–12.2, без объяснения правил): кто'-то, что'-то, где'-то; кто'-нибудь, что'-нибудь, где'-нибудь; никто не, ничего не, нигде не, никогда не.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301. Единая формула модуля (дословно в теории): «Кто́-то — не зна́ю кто. Никто́ не зна́ет — нет никого́. Мне на́до, мне хо́лодно.»
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: те'ло, состоя'ние, пого'да","Повтори'те","Ито'г мо'дуля: гото'вые моде'ли"].map(AV);
LESSON.vocab.words=[
 ["боли'т / боля'т","ogʻriydi, ogʻriyapti (У меня' боли'т голова'. — Boshim ogʻriyapti)","hurts (У меня' боли'т голова'. — My head hurts)",0,0],
 ["го'рло","tomoq (У Кейт боли'т го'рло. — Keytning tomogʻi ogʻriyapti)","throat (У Кейт боли'т го'рло. — Kate has a sore throat)",0,0],
 ["спина'","orqa, bel (У Ре'зы боли'т спина'. — Rezaning beli ogʻriyapti)","back (У Ре'зы боли'т спина'. — Reza has a backache)",0,0],
 ["живо'т","qorin (У Дани'ла боли'т живо'т. — Danilning qorni ogʻriyapti)","stomach (У Дани'ла боли'т живо'т. — Danil has a stomach ache)",0,0],
 ["зу'бы","tishlar (У Алише'ра боля'т зу'бы. — Alisherning tishlari ogʻriyapti)","teeth (У Алише'ра боля'т зу'бы. — Alisher has a toothache)",0,0],
 ["но'ги","oyoqlar (У Ахма'да боля'т но'ги. — Ahmadning oyoqlari ogʻriyapti)","legs (У Ахма'да боля'т но'ги. — Ahmad has sore legs)",0,0],
 ["бо'льно","ogʻriydi, ogʻriq (Мне бо'льно. — Menga ogʻriyapti)","it hurts (Мне бо'льно. — It hurts me)",0,0],
 ["тру'дно","qiyin (Мне тру'дно говори'ть. — Gapirish menga qiyin)","hard (Мне тру'дно говори'ть. — It is hard for me to talk)",0,0],
 ["легко'","oson (Нам легко' чита'ть. — Bizga oʻqish oson)","easy (Нам легко' чита'ть. — It is easy for us to read)",0,0],
 ["светло'","yorugʻ (В ко'мнате светло'. — Xonada yorugʻ)","light, bright (В ко'мнате светло'. — It is light in the room)",0,0],
 ["ду'шно","dimiqqan (В ко'мнате ду'шно. — Xonada havo dimiqqan)","stuffy (В ко'мнате ду'шно. — It is stuffy in the room)",0,0],
 ["стра'шно","qoʻrqinchli (Мне стра'шно. — Men qoʻrqyapman)","scary, afraid (Мне стра'шно. — I am afraid)",0,0],
 ["шу'мно","shovqinli (В ко'мнате шу'мно. — Xonada shovqin)","noisy (В ко'мнате шу'мно. — It is noisy in the room)",0,0],
 ["мне, тебе', ему', ей, нам, вам, им","menga, senga, unga, bizga, sizga, ularga (Мне на'до идти'. — Menga ketish kerak)","to me, to you, to him, to her, to us, to you, to them (Мне на'до идти'. — I have to go)",0,1],
 ["на'до, ну'жно, нельзя', мо'жно","kerak, mumkin emas, mumkin (Тебе' нельзя' гуля'ть. — Senga sayr qilish mumkin emas)","must, need, must not, may (Тебе' нельзя' гуля'ть. — You must not go out)",0,1],
 ["хо'лодно, жа'рко, тепло', темно'","sovuq, issiq, iliq, qorongʻi (Сего'дня хо'лодно. — Bugun sovuq)","cold, hot, warm, dark (Сего'дня хо'лодно. — It is cold today)",0,1],
 ["ве'село, ску'чно, интере'сно","quvnoq, zerikarli, qiziq (Мне интере'сно. — Menga qiziq)","fun, boring, interesting (Мне интере'сно. — I find it interesting)",0,1],
 ["идёт дождь, идёт снег","yomgʻir yogʻyapti, qor yogʻyapti (Идёт дождь. — Yomgʻir yogʻyapti)","it is raining, it is snowing (Идёт дождь. — It is raining)",0,1],
 ["бы'ло, бу'дет","edi, boʻladi (Вчера' бы'ло хо'лодно. — Kecha sovuq edi)","was, will be (Вчера' бы'ло хо'лодно. — Yesterday it was cold)",0,1],
 ["голова', рука', глаза'","bosh, qoʻl, koʻzlar (У меня' боли'т голова'. — Boshim ogʻriyapti)","a head, a hand, eyes (У меня' боли'т голова'. — My head hurts)",0,1],
 ["врач, лека'рство, отдохну'ть","shifokor, dori, dam olmoq (Вам ну'жно отдохну'ть. — Sizga dam olish kerak)","a doctor, medicine, to rest (Вам ну'жно отдохну'ть. — You need to rest)",0,1],
 ["гуля'ть, чита'ть, говори'ть","sayr qilmoq, oʻqimoq, gapirmoq (Мне тру'дно говори'ть. — Gapirish menga qiyin)","to walk, to read, to talk (Мне тру'дно говори'ть. — It is hard for me to talk)",0,1],
 ["вчера', сего'дня, за'втра, ве'чером","kecha, bugun, ertaga, kechqurun (За'втра бу'дет тепло'. — Ertaga iliq boʻladi)","yesterday, today, tomorrow, in the evening (За'втра бу'дет тепло'. — Tomorrow it will be warm)",0,1],
 ["хорошо', пло'хо","yaxshi, yomon (Мне пло'хо. — Holim yomon)","well, badly (Мне пло'хо. — I feel bad)",0,1],
 ["кто'-то, что'-то, где'-то","kimdir, nimadir, qayerdadir (Кто'-то звони'л. — Kimdir qoʻngʻiroq qildi)","someone, something, somewhere (Кто'-то звони'л. — Someone called)",0,2],
 ["кто'-нибудь, что'-нибудь, где'-нибудь","har kim, biror narsa, biror joyda (Кто'-нибудь зна'ет? — Biror kishi biladimi?)","anyone, anything, anywhere (Кто'-нибудь зна'ет? — Does anyone know?)",0,2],
 ["никто' не, ничего' не, нигде' не, никогда' не","hech kim, hech narsa, hech qayerda, hech qachon (Никто' не зна'ет. — Hech kim bilmaydi)","nobody, nothing, nowhere, never (Никто' не зна'ет. — Nobody knows)",0,2]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["боли'т / боля'т","го'рло","спина'","живо'т","зу'бы","тру'дно","легко'"];
