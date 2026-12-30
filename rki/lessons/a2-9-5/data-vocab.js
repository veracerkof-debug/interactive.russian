LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-9.5 «Куда? Откуда? Где?» (модуль A2-9 «Идти и ехать», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: куда? откуда? где?» (новые), 1 — «Повторите» (слова из прежних уроков).
// Новые (14): тройки форм «где? куда? откуда?»: в школе — в школу — из школы; на работе — на работу — с работы; на уроке — на урок — с урока; на почте — на почту — с почты; на рынке — на рынок — с рынка; на вокзале — на вокзал — с вокзала; на улице — на улицу — с улицы; на площади — на площадь — с площади; в библиотеке — в библиотеку — из библиотеки; в музее — в музей — из музея; дома — домой — из дома; у врача — к врачу — от врача; у друга — к другу — от друга; у кого? — к кому? — от кого?. Сами слова (школа, работа и т. д.) известны с A1; новые — формы «откуда?» (с почты, с рынка, с улицы, с площади, из музея, из библиотеки, от врача, от друга) и тройки целиком.
// Повторите (14): где?, куда?, откуда?, идти (иду, идёт), ехать (еду, едет), ходить (хожу, ходит), ездить (езжу, ездит), университет, Ташкент, Самарканд, был / была, утром, вечером, после.
// Правило образования исчерпывающе не даётся: «откуда?» — зеркало «куда?»: в → из, на → с (+ родительный); о людях — у / к / от. Единая формула модуля (дословно в теории): «Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: куда'? отку'да? где?","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["в шко'ле / в шко'лу / из шко'лы","maktabda / maktabga / maktabdan (Я иду' из шко'лы. — Men maktabdan kelyapman)","at school / to school / from school (Я иду' из шко'лы. — I am coming from school)",0,0],
 ["на рабо'те / на рабо'ту / с рабо'ты","ishda / ishga / ishdan (Ма'ма е'дет с рабо'ты. — Onam ishdan kelyapti)","at work / to work / from work (Ма'ма е'дет с рабо'ты. — Mom is coming from work)",0,0],
 ["на уро'ке / на уро'к / с уро'ка","darsda / darsga / darsdan (А'нна идёт с уро'ка. — Anna darsdan kelyapti)","at the lesson / to the lesson / from the lesson (А'нна идёт с уро'ка. — Anna is coming from the lesson)",0,0],
 ["на по'чте / на по'чту / с по'чты","pochtada / pochtaga / pochtadan (Кейт идёт с по'чты. — Keyt pochtadan kelyapti)","at the post office / to the post office / from the post office (Кейт идёт с по'чты. — Kate is coming from the post office)",0,0],
 ["на ры'нке / на ры'нок / с ры'нка","bozorda / bozorga / bozordan (Ахма'д идёт на ры'нок. — Ahmad bozorga ketyapti)","at the market / to the market / from the market (Ахма'д идёт на ры'нок. — Ahmad is going to the market)",0,0],
 ["на вокза'ле / на вокза'л / с вокза'ла","vokzalda / vokzalga / vokzaldan (Ахма'д идёт с вокза'ла. — Ahmad vokzaldan kelyapti)","at the station / to the station / from the station (Ахма'д идёт с вокза'ла. — Ahmad is coming from the station)",0,0],
 ["на у'лице / на у'лицу / с у'лицы","koʻchada / koʻchaga / koʻchadan (Я на у'лице. — Men koʻchadaman)","in the street / into the street / from the street (Я на у'лице. — I am in the street)",0,0],
 ["на пло'щади / на пло'щадь / с пло'щади","maydonda / maydonga / maydondan (Ре'за идёт с пло'щади. — Reza maydondan kelyapti)","on the square / to the square / from the square (Ре'за идёт с пло'щади. — Reza is coming from the square)",0,0],
 ["в библиоте'ке / в библиоте'ку / из библиоте'ки","kutubxonada / kutubxonaga / kutubxonadan (Ноди'ра идёт из библиоте'ки. — Nodira kutubxonadan kelyapti)","in the library / to the library / from the library (Ноди'ра идёт из библиоте'ки. — Nodira is coming from the library)",0,0],
 ["в музе'е / в музе'й / из музе'я","muzeyda / muzeyga / muzeydan (Ре'за идёт из музе'я. — Reza muzeydan kelyapti)","in the museum / to the museum / from the museum (Ре'за идёт из музе'я. — Reza is coming from the museum)",0,0],
 ["до'ма / домо'й / из до'ма","uyda / uyga / uydan (Алише'р идёт домо'й. — Alisher uyga ketyapti)","at home / home / from home (Алише'р идёт домо'й. — Alisher is going home)",0,0],
 ["у врача' / к врачу' / от врача'","shifokorda / shifokorga / shifokordan (А'нна идёт к врачу'. — Anna shifokorga ketyapti)","at the doctor's / to the doctor / from the doctor (А'нна идёт к врачу'. — Anna is going to the doctor)",0,0],
 ["у дру'га / к дру'гу / от дру'га","doʻstinikida / doʻstinikiga / doʻstinikidan (Ре'за идёт от дру'га. — Reza doʻstinikidan kelyapti)","at a friend's / to a friend / from a friend (Ре'за идёт от дру'га. — Reza is coming from a friend)",0,0],
 ["у кого'? / к кому'? / от кого'?","kimda? / kimning oldiga? / kimdan? (Ты идёшь к кому'? — Sen kimning oldiga ketyapsan?)","at whose place? / to whom? / from whom? (Ты идёшь к кому'? — Who are you going to?)",0,0],
 ["где?","qayerda? (Где Ахма'д? — Ahmad qayerda?)","where? (Где Ахма'д? — Where is Ahmad?)",0,1],
 ["куда'?","qayerga? (Куда' ты идёшь? — Sen qayerga ketyapsan?)","where to? (Куда' ты идёшь? — Where are you going?)",0,1],
 ["отку'да?","qayerdan? (Отку'да ты идёшь? — Sen qayerdan kelyapsan?)","where from? (Отку'да ты идёшь? — Where are you coming from?)",0,1],
 ["идти': иду', идёт","bormoq, yurmoq: ketyapman, ketyapti (Я иду' в шко'лу. — Men maktabga ketyapman)","to go on foot: I go, he goes (Я иду' в шко'лу. — I am going to school)",0,1],
 ["е'хать: е'ду, е'дет","(transportda) bormoq: ketyapman, ketyapti (Ма'ма е'дет на рабо'ту. — Onam ishga ketyapti)","to go by transport: I go, he goes (Ма'ма е'дет на рабо'ту. — Mom is going to work)",0,1],
 ["ходи'ть: хожу', хо'дит","qatnamoq: qatnayman, qatnaydi (Я хожу' в шко'лу ка'ждый день. — Men har kuni maktabga qatnayman)","to go regularly on foot: I go, he goes (Я хожу' в шко'лу ка'ждый день. — I go to school every day)",0,1],
 ["е'здить: е'зжу, е'здит","(transportda) qatnamoq: qatnayman, qatnaydi (Ма'ма е'здит на рабо'ту. — Onam ishga qatnaydi)","to go regularly by transport: I go, he goes (Ма'ма е'здит на рабо'ту. — Mom goes to work every day)",0,1],
 ["университе'т","universitet (Ноди'ра в университе'те. — Nodira universitetda)","a university (Ноди'ра в университе'те. — Nodira is at the university)",0,1],
 ["Ташке'нт","Toshkent (Ахма'д был в Ташке'нте. — Ahmad Toshkentda edi)","Tashkent (Ахма'д был в Ташке'нте. — Ahmad was in Tashkent)",0,1],
 ["Самарка'нд","Samarqand (Мы из Самарка'нда. — Biz Samarqanddanmiz)","Samarkand (Мы из Самарка'нда. — We are from Samarkand)",0,1],
 ["был, была'","edi, boʻldi (Я был до'ма. — Men uyda edim)","was (Я был до'ма. — I was at home)",0,1],
 ["у'тром","ertalab (У'тром я иду' в шко'лу. — Ertalab men maktabga ketaman)","in the morning (У'тром я иду' в шко'лу. — In the morning I go to school)",0,1],
 ["ве'чером","kechqurun (Ве'чером я до'ма. — Kechqurun men uydaman)","in the evening (Ве'чером я до'ма. — In the evening I am at home)",0,1],
 ["по'сле","keyin, ... dan keyin (По'сле уро'ка я иду' домо'й. — Darsdan keyin men uyga ketaman)","after (По'сле уро'ка я иду' домо'й. — After the lesson I go home)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["в шко'ле / в шко'лу / из шко'лы","на рабо'те / на рабо'ту / с рабо'ты","у врача' / к врачу' / от врача'","у дру'га / к дру'гу / от дру'га","до'ма / домо'й / из до'ма","у кого'? / к кому'? / от кого'?"];
