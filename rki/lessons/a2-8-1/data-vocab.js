LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-8.1 «В саду, в лесу: -у / -ю» (модуль A2-8 «Где и как?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: где?» (новые), 1 — «Повторите» (слова из прежних уроков, в том числе пять слов на -у из A1-4.2 и формы на -е из A1-4…A1-8).
// Новые (12): сад (в саду), угол (в углу), аэропорт (в аэропорту), год (в году), порт (в порту), край (на краю), красиво, дача (на даче), грибы, чемодан, собирать (собираю, собирает), расти (растёт, растут). Слова сад, угол, аэропорт, год известны как слова; новые — формы «где?» на -у и слова вокруг них.
// Повторите (14): лес, шкаф, мост, берег, пол (в лесу, в шкафу, на мосту, на берегу, на полу — A1-4.2); двор (во дворе), дом (в доме), стол (на столе), город (в городе), школа (в школе), Ташкент (в Ташкенте) — формы на -е для сравнения; где?; дедушка и бабушка; гулять.
// Правило образования исчерпывающе не даётся: закрытый список готовых слов с ударением на окончании. Единая формула модуля (дословно в теории): «О ком? О чём? Где? — о маме, в доме, на столе, в саду, в городах: -е / -и / -у / -ах / -ях.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: где?","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["сад / в саду'","bogʻ / bogʻda (Де'душка в саду'. — Bobo bogʻda)","a garden / in the garden (Де'душка в саду'. — Grandfather is in the garden)",0,0],
 ["у'гол / в углу'","burchak / burchakda (Ла'мпа в углу'. — Chiroq burchakda)","a corner / in the corner (Ла'мпа в углу'. — The lamp is in the corner)",0,0],
 ["аэропо'рт / в аэропорту'","aeroport / aeroportda (Ахма'д в аэропорту'. — Ahmad aeroportda)","an airport / at the airport (Ахма'д в аэропорту'. — Ahmad is at the airport)",0,0],
 ["год / в году'","yil / yilda (В э'том году' Кейт живёт в Ташке'нте. — Bu yil Keyt Toshkentda yashaydi)","a year / in the year (В э'том году' Кейт живёт в Ташке'нте. — This year Kate lives in Tashkent)",0,0],
 ["порт / в порту'","port / portda (Ло'дка в порту'. — Qayiq portda)","a port / in the port (Ло'дка в порту'. — The boat is in the port)",0,0],
 ["край / на краю'","chet, qirra / chetda (Дом на краю' города'. — Uy shahar chetida)","an edge / on the edge (Дом на краю' города'. — The house is on the edge of the city)",0,0],
 ["краси'во","chiroyli (В саду' краси'во. — Bogʻda chiroyli)","beautiful, it is beautiful (В саду' краси'во. — It is beautiful in the garden)",0,0],
 ["да'ча / на да'че","dacha / dachada (Серге'й на да'че. — Sergey dachada)","a dacha, a country house / at the dacha (Серге'й на да'че. — Sergey is at the dacha)",0,0],
 ["грибы'","qoʻziqorinlar (Мы собира'ем грибы'. — Biz qoʻziqorin yigʻamiz)","mushrooms (Мы собира'ем грибы'. — We pick mushrooms)",0,0],
 ["чемода'н","chamadon (Чемода'н в углу'. — Chamadon burchakda)","a suitcase (Чемода'н в углу'. — The suitcase is in the corner)",0,0],
 ["собира'ть: собира'ю, собира'ет","yigʻmoq, terib olmoq: yigʻaman, yigʻadi (Я собира'ю грибы'. — Men qoʻziqorin yigʻaman)","to pick, to gather: I pick, he picks (Я собира'ю грибы'. — I pick mushrooms)",0,0],
 ["расти': растёт, расту'т","oʻsmoq: oʻsadi (В саду' расту'т цветы'. — Bogʻda gullar oʻsadi)","to grow: it grows, they grow (В саду' расту'т цветы'. — Flowers grow in the garden)",0,0],
 ["лес / в лесу'","oʻrmon / oʻrmonda (Мы в лесу'. — Biz oʻrmondamiz)","a forest / in the forest (Мы в лесу'. — We are in the forest)",0,1],
 ["шкаф / в шкафу'","shkaf / shkafda (Ку'ртка в шкафу'. — Kurtka shkafda)","a wardrobe / in the wardrobe (Ку'ртка в шкафу'. — The jacket is in the wardrobe)",0,1],
 ["мост / на мосту'","koʻprik / koʻprikda (Ре'за на мосту'. — Reza koʻprikda)","a bridge / on the bridge (Ре'за на мосту'. — Reza is on the bridge)",0,1],
 ["бе'рег / на берегу'","qirgʻoq / qirgʻoqda (Мы на берегу'. — Biz qirgʻoqdamiz)","a shore / on the shore (Мы на берегу'. — We are on the shore)",0,1],
 ["пол / на полу'","pol / polda (Мяч на полу'. — Toʻp polda)","a floor / on the floor (Мяч на полу'. — The ball is on the floor)",0,1],
 ["двор / во дворе'","hovli / hovlida (Ба'бушка во дворе'. — Buvi hovlida)","a yard / in the yard (Ба'бушка во дворе'. — Grandmother is in the yard)",0,1],
 ["дом / в до'ме","uy / uyda (Мы в до'ме. — Biz uydamiz)","a house / in the house (Мы в до'ме. — We are in the house)",0,1],
 ["стол / на столе'","stol / stolda (Кни'га на столе'. — Kitob stolda)","a table / on the table (Кни'га на столе'. — The book is on the table)",0,1],
 ["го'род / в го'роде","shahar / shaharda (Мы живём в го'роде. — Biz shaharda yashaymiz)","a city / in the city (Мы живём в го'роде. — We live in the city)",0,1],
 ["шко'ла / в шко'ле","maktab / maktabda (Алише'р в шко'ле. — Alisher maktabda)","a school / at school (Алише'р в шко'ле. — Alisher is at school)",0,1],
 ["Ташке'нт / в Ташке'нте","Toshkent / Toshkentda (Кейт в Ташке'нте. — Keyt Toshkentda)","Tashkent / in Tashkent (Кейт в Ташке'нте. — Kate is in Tashkent)",0,1],
 ["где?","qayerda? (Где де'душка? — Bobo qayerda?)","where? (Где де'душка? — Where is grandfather?)",0,1],
 ["де'душка, ба'бушка","bobo, buvi (Де'душка в саду'. — Bobo bogʻda)","grandfather, grandmother (Де'душка в саду'. — Grandfather is in the garden)",0,1],
 ["гуля'ть","sayr qilmoq (Мы гуля'ем в лесу'. — Biz oʻrmonda sayr qilamiz)","to go for a walk (Мы гуля'ем в лесу'. — We walk in the forest)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["сад / в саду'","у'гол / в углу'","аэропо'рт / в аэропорту'","год / в году'","краси'во","собира'ть: собира'ю, собира'ет"];
