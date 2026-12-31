// Словарь урока A2-11.1 «Потому что / поэтому» (модуль A2-11 «Потому что, чтобы, если», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова из прежних уроков A1–A2-10).
// Новые (12): потому что, поэтому, причина, болеть, устал/устала, занят/занята, закрыт/закрыта, потерять, темно, голодный, пробка, грустно.
// Повторите (14): почему, дождь, дома/домой, ключ, опоздал, горячий, ждать, звонить, футбол/фотография, университет/школа, урок, выходной, магазин/кафе, спать/скучно.
// «Потому что» и «почему» встречались как готовые слова без объяснения; здесь «потому что» и «поэтому» вводятся как новые, «почему» — «повторите». Единая формула модуля (дословно в теории): «Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения — апостроф после гласной, при показе — U+0301. Слова с «ё» и односложные знака не получают.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["потому' что","chunki (Я до'ма, потому' что идёт дождь. — Men uydaman, chunki yomgʻir yogʻyapti)","because (Я до'ма, потому' что идёт дождь. — I am at home because it is raining)",0,0],
 ["поэ'тому","shuning uchun (Идёт дождь, поэ'тому я до'ма. — Yomgʻir yogʻyapti, shuning uchun men uydaman)","so, that is why (Идёт дождь, поэ'тому я до'ма. — It is raining, so I am at home)",0,0],
 ["причи'на","sabab (Дождь — причи'на. — Yomgʻir — sabab)","a reason (Дождь — причи'на. — The rain is the reason)",0,0],
 ["боле'ть, боле'ю, боле'ет; боле'л, боле'ла","kasal boʻlmoq (Алише'р боле'ет. — Alisher kasal)","to be ill (Алише'р боле'ет. — Alisher is ill)",0,0],
 ["уста'л, уста'ла","charchadi (Ноди'ра уста'ла. — Nodira charchadi)","tired (Ноди'ра уста'ла. — Nodira is tired)",0,0],
 ["за'нят, занята', за'няты","band (Ахма'д за'нят. — Ahmad band)","busy (Ахма'д за'нят. — Ahmad is busy)",0,0],
 ["закры'т, закры'та, закры'то","yopiq (Магази'н закры'т. — Doʻkon yopiq)","closed (Магази'н закры'т. — The shop is closed)",0,0],
 ["потеря'ть, потеря'л, потеря'ла","yoʻqotmoq (Ноди'ра потеря'ла ключ. — Nodira kalitni yoʻqotdi)","to lose (Ноди'ра потеря'ла ключ. — Nodira lost the key)",0,0],
 ["темно'","qorongʻi (На у'лице темно'. — Koʻchada qorongʻi)","dark (На у'лице темно'. — It is dark outside)",0,0],
 ["голо'дный, голо'дная","och (Ахма'д голо'дный. — Ahmad och)","hungry (Ахма'д голо'дный. — Ahmad is hungry)",0,0],
 ["про'бка","tirbandlik (На доро'ге про'бка. — Yoʻlda tirbandlik)","a traffic jam (На доро'ге про'бка. — There is a traffic jam on the road)",0,0],
 ["гру'стно","gʻamgin (Алише'ру гру'стно. — Alisher gʻamgin)","sad (Алише'ру гру'стно. — Alisher is sad)",0,0],
 ["почему'?","nega? (Почему' ты до'ма? — Nega uydasan?)","why? (Почему' ты до'ма? — Why are you at home?)",0,1],
 ["дождь, идёт дождь","yomgʻir, yomgʻir yogʻyapti (Идёт дождь. — Yomgʻir yogʻyapti)","rain, it is raining (Идёт дождь. — It is raining)",0,1],
 ["до'ма, домо'й","uyda, uyga (Я до'ма. Я иду' домо'й. — Men uydaman. Men uyga ketyapman)","at home, home (Я до'ма. Я иду' домо'й. — I am at home. I am going home)",0,1],
 ["ключ","kalit (Где ключ? — Kalit qayerda?)","a key (Где ключ? — Where is the key?)",0,1],
 ["опозда'л, опозда'ла","kechikdi (Авто'бус опозда'л. — Avtobus kechikdi)","was late (Авто'бус опозда'л. — The bus was late)",0,1],
 ["горя'чий, горя'чая","issiq, qaynoq (Чай горя'чий. — Choy issiq)","hot (Чай горя'чий. — The tea is hot)",0,1],
 ["ждать, жду, ждёт","kutmoq (Ре'за ждёт. — Reza kutyapti)","to wait (Ре'за ждёт. — Reza is waiting)",0,1],
 ["звони'ть, звони'т","qoʻngʻiroq qilmoq (Ахма'д звони'т. — Ahmad qoʻngʻiroq qilyapti)","to call (Ахма'д звони'т. — Ahmad is calling)",0,1],
 ["футбо'л, фотогра'фия","futbol, fotosurat (Алише'р лю'бит футбо'л. — Alisher futbolni yaxshi koʻradi)","football, a photo (Алише'р лю'бит футбо'л. — Alisher likes football)",0,1],
 ["университе'т, шко'ла","universitet, maktab (Ноди'ра в университе'те. — Nodira universitetda)","a university, a school (Ноди'ра в университе'те. — Nodira is at the university)",0,1],
 ["уро'к","dars (У меня' уро'к. — Mening darsim bor)","a lesson (У меня' уро'к. — I have a lesson)",0,1],
 ["выходно'й","dam olish kuni (Сего'дня выходно'й. — Bugun dam olish kuni)","a day off (Сего'дня выходно'й. — Today is a day off)",0,1],
 ["магази'н, кафе'","doʻkon, kafe (Магази'н там. — Doʻkon u yerda)","a shop, a cafe (Магази'н там. — The shop is there)",0,1],
 ["спать, ску'чно","uxlamoq, zerikarli (Алише'р идёт спать. — Alisher uxlagani ketyapti)","to sleep, boring (Алише'р идёт спать. — Alisher is going to sleep)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["потому' что","поэ'тому","причи'на","боле'ть, боле'ю, боле'ет; боле'л, боле'ла","за'нят, занята', за'няты","закры'т, закры'та, закры'то"];
