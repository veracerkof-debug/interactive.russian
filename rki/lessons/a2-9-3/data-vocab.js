LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-9.3 «Лететь, плыть, бежать» (модуль A2-9 «Идти и ехать», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: лететь, плыть, бежать» (новые), 1 — «Повторите» (слова из прежних уроков).
// Новые (12): лететь, плыть, бежать (с формами «я» и «он»); формы «ты, мы, вы, они» каждого из трёх глаголов (три записи); прошедшее время каждого из трёх глаголов (три записи); пароход, небо, море. Слова самолёт, лодка, берег, порт, стадион, остановка, птица, рыба, высоко и др. — из прежних уроков («повторите»).
// Формула модуля дословно — в теории. Здесь: только лететь, плыть, бежать (без приставок): «сейчас, в одну сторону» и прошедшее. «Для всегда» (повторение) в уроке не вводится.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301; односложные слова и слова с «ё» — без знака.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: лете'ть, плыть, бежа'ть","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["лете'ть: лечу', лети'т","uchmoq: uchaman, uchadi (Я лечу' в Москву'. — Men Moskvaga uchyapman)","to fly: I fly, he flies (Я лечу' в Москву'. — I am flying to Moscow)",0,0],
 ["плыть: плыву', плывёт","suzmoq: suzaman, suzadi (Ло'дка плывёт на бе'рег. — Qayiq qirgʻoqqa suzyapti)","to swim, to sail: I swim, it sails (Ло'дка плывёт на бе'рег. — The boat is sailing to the shore)",0,0],
 ["бежа'ть: бегу', бежи'т","yugurmoq: yuguraman, yuguradi (Алише'р бежи'т на стадио'н. — Alisher stadionga yuguryapti)","to run: I run, he runs (Алише'р бежи'т на стадио'н. — Alisher is running to the stadium)",0,0],
 ["лети'шь, лети'м, лети'те, летя'т","sen uchasan, biz uchamiz, siz uchasiz, ular uchadi (Мы лети'м в Ло'ндон. — Biz Londonga uchyapmiz)","you fly, we fly, you all fly, they fly (Мы лети'м в Ло'ндон. — We are flying to London)",0,0],
 ["плывёшь, плывём, плывёте, плыву'т","sen suzasan, biz suzamiz, siz suzasiz, ular suzadi (Мы плывём на ло'дке. — Biz qayiqda suzyapmiz)","you swim, we swim, you all swim, they swim (Мы плывём на ло'дке. — We are sailing in a boat)",0,0],
 ["бежи'шь, бежи'м, бежи'те, бегу'т","sen yugurasan, biz yuguramiz, siz yugurasiz, ular yuguradi (Мы бежи'м на остано'вку. — Biz bekatga yuguryapmiz)","you run, we run, you all run, they run (Мы бежи'м на остано'вку. — We are running to the stop)",0,0],
 ["лете'л, лете'ла, лете'ли","uchib ketayotgan edi: oʻtgan zamon shakllari (Вчера' Ахма'д лете'л в Москву'. — Kecha Ahmad Moskvaga uchib ketayotgan edi)","flew: the past forms for he, she, they (Вчера' Ахма'д лете'л в Москву'. — Yesterday Ahmad flew to Moscow)",0,0],
 ["плыл, плыла', плы'ли","suzib ketayotgan edi: oʻtgan zamon shakllari (Вчера' ло'дка плыла' на бе'рег. — Kecha qayiq qirgʻoqqa suzib ketayotgan edi)","swam, sailed: the past forms for he, she, they (Вчера' ло'дка плыла' на бе'рег. — Yesterday the boat sailed to the shore)",0,0],
 ["бежа'л, бежа'ла, бежа'ли","yugurib ketayotgan edi: oʻtgan zamon shakllari (Вчера' Алише'р бежа'л на стадио'н. — Kecha Alisher stadionga yugurib ketayotgan edi)","ran: the past forms for he, she, they (Вчера' Алише'р бежа'л на стадио'н. — Yesterday Alisher ran to the stadium)",0,0],
 ["парохо'д / на парохо'де","kema, paroxod / kemada (Мы плывём на парохо'де. — Biz kemada suzyapmiz)","a ship, a steamer / on the ship (Мы плывём на парохо'де. — We are sailing on the ship)",0,0],
 ["не'бо / в не'бе","osmon / osmonda (Самолёт лети'т в не'бе. — Samolyot osmonda uchyapti)","sky / in the sky (Самолёт лети'т в не'бе. — The plane is flying in the sky)",0,0],
 ["мо'ре / в мо'ре","dengiz / dengizda (Парохо'д плывёт в мо'ре. — Kema dengizda suzyapti)","a sea / in the sea (Парохо'д плывёт в мо'ре. — The ship is sailing in the sea)",0,0],
 ["самолёт / самолётом","samolyot / samolyotda (Ахма'д лети'т самолётом. — Ahmad samolyotda uchyapti)","a plane / by plane (Ахма'д лети'т самолётом. — Ahmad is flying by plane)",0,1],
 ["ло'дка / на ло'дке","qayiq / qayiqda (Мы на ло'дке. — Biz qayiqdamiz)","a boat / in a boat (Мы на ло'дке. — We are in a boat)",0,1],
 ["бе'рег / на бе'рег","qirgʻoq / qirgʻoqqa (Ло'дка плывёт на бе'рег. — Qayiq qirgʻoqqa suzyapti)","a shore / to the shore (Ло'дка плывёт на бе'рег. — The boat is sailing to the shore)",0,1],
 ["порт / в порт","port / portga (Парохо'д плывёт в порт. — Kema portga suzyapti)","a port / to the port (Парохо'д плывёт в порт. — The ship is sailing to the port)",0,1],
 ["стадио'н / на стадио'н","stadion / stadionga (Алише'р бежи'т на стадио'н. — Alisher stadionga yuguryapti)","a stadium / to the stadium (Алише'р бежи'т на стадио'н. — Alisher is running to the stadium)",0,1],
 ["остано'вка / на остано'вку","bekat / bekatga (Я бегу' на остано'вку. — Men bekatga yuguryapman)","a stop / to the stop (Я бегу' на остано'вку. — I am running to the stop)",0,1],
 ["парк / в парк","park / parkka (Ты бежи'шь в парк. — Sen parkka yuguryapsan)","a park / to the park (Ты бежи'шь в парк. — You are running to the park)",0,1],
 ["двор / во двор","hovli / hovliga (А'нна бежи'т во двор. — Anna hovliga yuguryapti)","a yard / to the yard (А'нна бежи'т во двор. — Anna is running to the yard)",0,1],
 ["пти'ца","qush (Пти'ца лети'т в не'бе. — Qush osmonda uchyapti)","a bird (Пти'ца лети'т в не'бе. — A bird is flying in the sky)",0,1],
 ["ры'ба","baliq (Ры'ба плывёт в воде'. — Baliq suvda suzyapti)","a fish (Ры'ба плывёт в воде'. — A fish is swimming in the water)",0,1],
 ["высоко'","baland (Самолёт лети'т высоко'. — Samolyot baland uchyapti)","high (Самолёт лети'т высоко'. — The plane is flying high)",0,1],
 ["Москва' / в Москву'","Moskva / Moskvaga (Ахма'д лети'т в Москву'. — Ahmad Moskvaga uchyapti)","Moscow / to Moscow (Ахма'д лети'т в Москву'. — Ahmad is flying to Moscow)",0,1],
 ["Ло'ндон / в Ло'ндон","London / Londonga (Кейт лети'т в Ло'ндон. — Keyt Londonga uchyapti)","London / to London (Кейт лети'т в Ло'ндон. — Kate is flying to London)",0,1],
 ["Тегера'н / в Тегера'н","Tehron / Tehronga (Ре'за лети'т в Тегера'н. — Reza Tehronga uchyapti)","Tehran / to Tehran (Ре'за лети'т в Тегера'н. — Reza is flying to Tehran)",0,1],
 ["куда'?","qayerga? (Куда' ты бежи'шь? — Qayerga yuguryapsan?)","where to? (Куда' ты бежи'шь? — Where are you running to?)",0,1],
 ["идти', е'хать: иду', е'ду","piyoda bormoq, transportda bormoq (Я иду' в шко'лу. — Men maktabga ketyapman)","to walk, to go by transport (Я иду' в шко'лу. — I am walking to school)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["лете'ть: лечу', лети'т","плыть: плыву', плывёт","бежа'ть: бегу', бежи'т","парохо'д / на парохо'де","не'бо / в не'бе"];
