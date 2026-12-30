LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-7.1 «С кем? С подругой, с братом» (модуль A2-7 «С кем? Чем?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: с кем?» (новые), 1 — «Повторите» (слова из прежних уроков, в том числе «с кем?», «с другом», «с мамой», «с Нодирой» из A1-10.3).
// Новые (14): подруга (с подругой), сестра (с сестрой), папа (с папой), брат (с братом), учитель (с учителем), одноклассник (с одноклассником), семья (с семьёй), родители (с родителями), Алишер (с Алишером), Ахмад (с Ахмадом), дружить (дружу, дружит), здороваться (здороваюсь, здоровается), прощаться (прощаюсь, прощается), с ней / с нами / с вами / с ними (формы личных местоимений: в A1-10 даны только «со мной, с тобой, с ним»). Настоящих новых слов пять (одноклассник, дружить, здороваться, прощаться, семья в записи «с семьёй»); остальное — НОВЫЕ ФОРМЫ известных слов: творительный на -ой/-ом/-ем.
// Повторите (11): с кем? (A1-10.3), друг (с другом), мама (с мамой), Нодира (с Нодирой) — формы из A1-10.3; гулять, обедать, жить, играть, путешествовать, разговаривать — A1-2…A1-4; со мной, с тобой, с ним — A1-10.
// Правило образования исчерпывающе не даётся: образцы и таблица готовых слов. Единая формула модуля (дословно в теории): «С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: с кем?","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["подру'га / с подру'гой","dugona / dugona bilan (Я гуля'ю с подру'гой. — Men dugonam bilan sayr qilaman)","a female friend / with a female friend (Я гуля'ю с подру'гой. — I go for a walk with my friend)",0,0],
 ["сестра' / с сестро'й","opa, singil / opa yoki singil bilan (Алише'р идёт домо'й с сестро'й. — Alisher uyga opasi bilan boradi)","a sister / with a sister (Алише'р идёт домо'й с сестро'й. — Alisher goes home with his sister)",0,0],
 ["па'па / с па'пой","dada / dada bilan (А'нна обе'дает с па'пой. — Anna dadasi bilan tushlik qiladi)","a father, dad / with a father (А'нна обе'дает с па'пой. — Anna has lunch with her father)",0,0],
 ["брат / с бра'том","aka, uka / aka yoki uka bilan (Ноди'ра гуля'ет с бра'том. — Nodira ukasi bilan sayr qiladi)","a brother / with a brother (Ноди'ра гуля'ет с бра'том. — Nodira goes for a walk with her brother)",0,0],
 ["учи'тель / с учи'телем","oʻqituvchi / oʻqituvchi bilan (Я здоро'ваюсь с учи'телем. — Men oʻqituvchi bilan salomlashaman)","a teacher / with a teacher (Я здоро'ваюсь с учи'телем. — I say hello to the teacher)",0,0],
 ["однокла'ссник / с однокла'ссником","sinfdosh / sinfdosh bilan (Алише'р игра'ет в футбо'л с однокла'ссником. — Alisher sinfdoshi bilan futbol oʻynaydi)","a classmate / with a classmate (Алише'р игра'ет в футбо'л с однокла'ссником. — Alisher plays football with a classmate)",0,0],
 ["семья' / с семьёй","oila / oila bilan (Я обе'даю с семьёй. — Men oilam bilan tushlik qilaman)","a family / with a family (Я обе'даю с семьёй. — I have lunch with my family)",0,0],
 ["роди'тели / с роди'телями","ota-ona / ota-ona bilan (Я живу' с роди'телями. — Men ota-onam bilan yashayman)","parents / with parents (Я живу' с роди'телями. — I live with my parents)",0,0],
 ["Алише'р / с Алише'ром","Alisher / Alisher bilan (Ахма'д гуля'ет с Алише'ром. — Ahmad Alisher bilan sayr qiladi)","Alisher / with Alisher (Ахма'д гуля'ет с Алише'ром. — Ahmad goes for a walk with Alisher)",0,0],
 ["Ахма'д / с Ахма'дом","Ahmad / Ahmad bilan (Я иду' в кино' с Ахма'дом. — Men Ahmad bilan kinoga boraman)","Ahmad / with Ahmad (Я иду' в кино' с Ахма'дом. — I go to the cinema with Ahmad)",0,0],
 ["дружи'ть: дружу', дру'жит","doʻstlashmoq: doʻstlashaman, doʻstlashadi (Я дружу' с Ноди'рой. — Men Nodira bilan doʻstlashaman)","to be friends: I am friends, she is friends (Я дружу' с Ноди'рой. — I am friends with Nodira)",0,0],
 ["здоро'ваться: здоро'ваюсь, здоро'вается","salomlashmoq: salomlashaman, salomlashadi (Я здоро'ваюсь с учи'телем. — Men oʻqituvchi bilan salomlashaman)","to say hello: I say hello, he says hello (Я здоро'ваюсь с учи'телем. — I say hello to the teacher)",0,0],
 ["проща'ться: проща'юсь, проща'ется","xayrlashmoq: xayrlashaman, xayrlashadi (Я проща'юсь с подру'гой. — Men dugonam bilan xayrlashaman)","to say goodbye: I say goodbye, he says goodbye (Я проща'юсь с подру'гой. — I say goodbye to my friend)",0,0],
 ["с ней, с на'ми, с ва'ми, с ни'ми","u bilan (ayol), biz bilan, siz bilan, ular bilan (Ты идёшь с на'ми? — Biz bilan borasanmi?)","with her, with us, with you, with them (Ты идёшь с на'ми? — Are you coming with us?)",0,0],
 ["с кем?","kim bilan? (С кем ты гуля'ешь? — Kim bilan sayr qilyapsan?)","with whom? (С кем ты гуля'ешь? — Who are you walking with?)",0,1],
 ["друг / с дру'гом","doʻst / doʻst bilan (Ахма'д гуля'ет с дру'гом. — Ahmad doʻsti bilan sayr qiladi)","a friend / with a friend (Ахма'д гуля'ет с дру'гом. — Ahmad goes for a walk with his friend)",0,1],
 ["ма'ма / с ма'мой","ona / ona bilan (Ноди'ра обе'дает с ма'мой. — Nodira onasi bilan tushlik qiladi)","a mother, mom / with a mother (Ноди'ра обе'дает с ма'мой. — Nodira has lunch with her mother)",0,1],
 ["Ноди'ра / с Ноди'рой","Nodira / Nodira bilan (Ахма'д идёт в кино' с Ноди'рой. — Ahmad Nodira bilan kinoga boradi)","Nodira / with Nodira (Ахма'д идёт в кино' с Ноди'рой. — Ahmad goes to the cinema with Nodira)",0,1],
 ["гуля'ть","sayr qilmoq (Ноди'ра гуля'ет с подру'гой. — Nodira dugonasi bilan sayr qiladi)","to go for a walk (Ноди'ра гуля'ет с подру'гой. — Nodira goes for a walk with her friend)",0,1],
 ["обе'дать","tushlik qilmoq (А'нна обе'дает с ма'мой. — Anna onasi bilan tushlik qiladi)","to have lunch (А'нна обе'дает с ма'мой. — Anna has lunch with her mother)",0,1],
 ["жить","yashamoq (Ноди'ра живёт с роди'телями. — Nodira ota-onasi bilan yashaydi)","to live (Ноди'ра живёт с роди'телями. — Nodira lives with her parents)",0,1],
 ["игра'ть","oʻynamoq (Алише'р игра'ет в футбо'л с дру'гом. — Alisher doʻsti bilan futbol oʻynaydi)","to play (Алише'р игра'ет в футбо'л с дру'гом. — Alisher plays football with his friend)",0,1],
 ["путеше'ствовать","sayohat qilmoq (Ахма'д путеше'ствует с дру'гом. — Ahmad doʻsti bilan sayohat qiladi)","to travel (Ахма'д путеше'ствует с дру'гом. — Ahmad travels with his friend)",0,1],
 ["со мной, с тобо'й, с ним","men bilan, sen bilan, u bilan (Ты идёшь со мной? — Men bilan boryapsanmi?)","with me, with you, with him (Ты идёшь со мной? — Are you coming with me?)",0,1],
 ["разгова'ривать","gaplashmoq (Ноди'ра разгова'ривает с подру'гой. — Nodira dugonasi bilan gaplashadi)","to talk (Ноди'ра разгова'ривает с подру'гой. — Nodira talks with her friend)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["подру'га / с подру'гой","сестра' / с сестро'й","брат / с бра'том","учи'тель / с учи'телем","дружи'ть: дружу', дру'жит","здоро'ваться: здоро'ваюсь, здоро'вается","проща'ться: проща'юсь, проща'ется"];
