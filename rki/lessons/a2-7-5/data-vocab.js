LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-7.5 «Интересоваться, заниматься, знакомиться» (итог модуля A2-7 «С кем? Чем?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: чем? с кем? (много)» (новые), 1 — «Повторите» (слова и формы уроков 7.1–7.3 и более ранних).
// Новые (14): интересоваться (интересуюсь, интересуется), заниматься (занимаюсь, занимается), знакомиться (знакомлюсь, знакомится), Познакомьтесь!, спорт (спортом), фотография (фотографией), литература (литературой), русский язык (русским языком), друзья (с друзьями), коллеги (с коллегами), дети (с детьми), люди (с людьми), туристы (с туристами), студенты (со студентами). Это глаголы с творительным без предлога, три слова-«увлечения» и готовые формы творительного множественного числа слов, известных из A2-3 и A2-6.
// Повторите (13): музыка (музыкой), с кем? / чем? / кем?, подруга / брат (с подругой, с братом — 7.1), ручка / нож (ручкой, ножом — 7.2), врач / учитель (врачом, учителем — 7.3), родители (с родителями — 7.1), гид (гидом — 7.3), экскурсия, над / перед / за / рядом с + творительный (7.4, одной строкой — только для итоговой таблицы), Очень приятно, интересно.
// Творительный множественного числа даётся готовыми словами (с друзьями, с детьми, с людьми — как слова, не как правило): окончания -ами / -ями видны по таблице. Исключения и беглые гласные не вводятся.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301. Единая формула модуля (дословно в теории): «С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.»
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: чем? с кем? (мно'го)","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["интересова'ться: интересу'юсь, интересу'ется","qiziqmoq: qiziqaman, qiziqadi (Я интересу'юсь му'зыкой. — Men musiqaga qiziqaman)","to be interested in: I am interested, she is interested (Я интересу'юсь му'зыкой. — I am interested in music)",0,0],
 ["занима'ться: занима'юсь, занима'ется","shugʻullanmoq: shugʻullanaman, shugʻullanadi (Алише'р занима'ется спо'ртом. — Alisher sport bilan shugʻullanadi)","to do, to study: I do, he does (Алише'р занима'ется спо'ртом. — Alisher does sport)",0,0],
 ["знако'миться: знако'млюсь, знако'мится","tanishmoq: tanishaman, tanishadi (Я знако'млюсь с тури'стами. — Men turistlar bilan tanishaman)","to get acquainted: I meet, she meets (Я знако'млюсь с тури'стами. — I get acquainted with tourists)",0,0],
 ["Познако'мьтесь!","Tanishing! (Познако'мьтесь: э'то Ре'за. — Tanishing: bu Reza)","Meet each other! (Познако'мьтесь: э'то Ре'за. — Meet Reza)",0,0],
 ["спорт / спо'ртом","sport / sport bilan (Алише'р занима'ется спо'ртом. — Alisher sport bilan shugʻullanadi)","sport / sport, as an activity (Алише'р занима'ется спо'ртом. — Alisher does sport)",0,0],
 ["фотогра'фия / фотогра'фией","fotografiya, suratga olish / fotografiyaga (Ахма'д интересу'ется фотогра'фией. — Ahmad fotografiyaga qiziqadi)","photography / photography, as an interest (Ахма'д интересу'ется фотогра'фией. — Ahmad is interested in photography)",0,0],
 ["литерату'ра / литерату'рой","adabiyot / adabiyotga (Ноди'ра интересу'ется литерату'рой. — Nodira adabiyotga qiziqadi)","literature / literature, as an interest (Ноди'ра интересу'ется литерату'рой. — Nodira is interested in literature)",0,0],
 ["ру'сский язы'к / ру'сским языко'м","rus tili / rus tilini (oʻrganmoq) (Кейт занима'ется ру'сским языко'м. — Keyt rus tilini oʻrganadi)","the Russian language / studying Russian (Кейт занима'ется ру'сским языко'м. — Kate studies Russian)",0,0],
 ["друзья' / с друзья'ми","doʻstlar / doʻstlar bilan (Я гуля'ю с друзья'ми. — Men doʻstlarim bilan sayr qilaman)","friends / with friends (Я гуля'ю с друзья'ми. — I walk with friends)",0,0],
 ["колле'ги / с колле'гами","hamkasblar / hamkasblar bilan (Кейт обе'дает с колле'гами. — Keyt hamkasblari bilan tushlik qiladi)","colleagues / with colleagues (Кейт обе'дает с колле'гами. — Kate has lunch with her colleagues)",0,0],
 ["де'ти / с детьми'","bolalar / bolalar bilan (Кейт рабо'тает с детьми'. — Keyt bolalar bilan ishlaydi)","children / with children (Кейт рабо'тает с детьми'. — Kate works with children)",0,0],
 ["лю'ди / с людьми'","odamlar / odamlar bilan (Я знако'млюсь с людьми'. — Men odamlar bilan tanishaman)","people / with people (Я знако'млюсь с людьми'. — I get acquainted with people)",0,0],
 ["тури'сты / с тури'стами","turistlar / turistlar bilan (Ахма'д знако'мится с тури'стами. — Ahmad turistlar bilan tanishadi)","tourists / with tourists (Ахма'д знако'мится с тури'стами. — Ahmad meets tourists)",0,0],
 ["студе'нты / со студе'нтами","talabalar / talabalar bilan (Я гуля'ю со студе'нтами. — Men talabalar bilan sayr qilaman)","students / with students (Я гуля'ю со студе'нтами. — I walk with students)",0,0],
 ["с кем? / чем? / кем?","kim bilan? / nima bilan? / kim boʻlib? (С кем ты гуля'ешь? Чем ты пи'шешь? Кем ты рабо'таешь? — Kim bilan sayr qilasan? Nima bilan yozasan? Kim boʻlib ishlaysan?)","with whom? / with what? / as whom? (С кем ты гуля'ешь? Чем ты пи'шешь? Кем ты рабо'таешь? — Whom do you walk with? What do you write with? What is your job?)",0,1],
 ["подру'га / брат","dugona / aka, uka (Я гуля'ю с подру'гой и с бра'том. — Men dugonam va akam bilan sayr qilaman)","a friend, f. / a brother (Я гуля'ю с подру'гой и с бра'том. — I walk with my friend and with my brother)",0,1],
 ["ру'чка / нож","ruchka / pichoq (Я пишу' ру'чкой. Ма'ма ре'жет сыр ножо'м. — Men ruchka bilan yozaman. Onam pishloqni pichoq bilan kesadi)","a pen / a knife (Я пишу' ру'чкой. Ма'ма ре'жет сыр ножо'м. — I write with a pen. Mother cuts cheese with a knife)",0,1],
 ["врач / учи'тель","shifokor / oʻqituvchi (Он рабо'тает врачо'м. Па'па рабо'тает учи'телем. — U shifokor boʻlib ishlaydi. Dadam oʻqituvchi boʻlib ishlaydi)","a doctor / a teacher (Он рабо'тает врачо'м. Па'па рабо'тает учи'телем. — He works as a doctor. My father works as a teacher)",0,1],
 ["роди'тели / с роди'телями","ota-ona / ota-ona bilan (Я живу' с роди'телями. — Men ota-onam bilan yashayman)","parents / with parents (Я живу' с роди'телями. — I live with my parents)",0,1],
 ["гид / ги'дом","gid / gid boʻlib (Он рабо'тает ги'дом. — U gid boʻlib ishlaydi)","a guide / as a guide (Он рабо'тает ги'дом. — He works as a guide)",0,1],
 ["экску'рсия","ekskursiya (Мы идём на экску'рсию. — Biz ekskursiyaga ketyapmiz)","an excursion (Мы идём на экску'рсию. — We are going on an excursion)",0,1],
 ["му'зыка / му'зыкой","musiqa / musiqaga (Я интересу'юсь му'зыкой. — Men musiqaga qiziqaman)","music / music, as an interest (Я интересу'юсь му'зыкой. — I am interested in music)",0,1],
 ["над / пе'ред / за / ря'дом с + твор. п.","ustida / oldida / orqasida / yonida (над столо'м, пе'ред до'мом, ря'дом с ба'нком)","above / in front of / behind / next to (над столо'м, пе'ред до'мом, ря'дом с ба'нком)",0,1],
 ["О'чень прия'тно!","Juda yoqimli! (Tanishuvda aytiladi. — О'чень прия'тно, Ре'за.)","Nice to meet you! (О'чень прия'тно, Ре'за.)",0,1],
 ["интере'сно","qiziq (Э'то интере'сно! — Bu qiziq!)","interesting (Э'то интере'сно! — That is interesting!)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["интересова'ться: интересу'юсь, интересу'ется","занима'ться: занима'юсь, занима'ется","знако'миться: знако'млюсь, знако'мится","друзья' / с друзья'ми","колле'ги / с колле'гами","де'ти / с детьми'","лю'ди / с людьми'"];
