// Данные урока A2-9.3 «Лететь, плыть, бежать» (модуль A2-9 «Идти и ехать»): диалоги, ситуации, текст «Воскресенье», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-8.4 и слова этого урока. Единая формула модуля (дословно в теории): «Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.»
// Здесь только лететь, плыть, бежать: «сейчас, в одну сторону» (лечу, плыву, бегу) и прошедшее (летел, плыл, бежал); «куда?» (в/на + винительный) и «на чём?» (самолётом, на лодке, на пароходе). Без приставок; формы «для всегда» и «отправился» (пошёл, поехал) — в других уроках модуля, здесь не вводятся.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд), Алишер 12 (брат, школьник, футбол), Ахмад 22 (Самарканд, любит путешествовать), Кейт 24 (Лондон → Ташкент, учительница), Реза 34 (Тегеран → Ташкент), Анна 15 (Ташкент); Данил в этом уроке не используется (Ташкент, играет во дворе); кассир — безымянный (на «вы»).
// Колорит: аэропорт, порт, стадион, двор; обращение «Nodira opa» не используется (в диалоге Нодира говорит с братом на «ты»).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. В аэропорту'",
  "l": [
   ["Ноди'ра: ","Алло', Ахма'д! Где ты сейча'с?","Allo, Ahmad! Hozir qayerdasan?","Hello, Ahmad! Where are you now?"],
   ["Ахма'д: ","Я в аэропорту'. Я лечу' в Москву'.","Men aeroportdaman. Men Moskvaga uchyapman.","I am at the airport. I am flying to Moscow."],
   ["Ноди'ра: ","В Москву'? Ты лети'шь самолётом?","Moskvaga? Samolyotda uchyapsanmi?","To Moscow? Are you flying by plane?"],
   ["Ахма'д: ","Да, самолётом. А ты где?","Ha, samolyotda. Sen-chi, qayerdasan?","Yes, by plane. And where are you?"],
   ["Ноди'ра: ","Я до'ма.","Men uydaman.","I am at home."],
   ["Ахма'д: ","Хорошо'! Пока', Ноди'ра!","Yaxshi! Xayr, Nodira!","Good! Bye, Nodira!"]
  ]
 },
 {
  "t": "Диало'г 2. На у'лице",
  "l": [
   ["Ноди'ра: ","Алише'р, куда' ты бежи'шь?","Alisher, qayerga yuguryapsan?","Alisher, where are you running to?"],
   ["Алише'р: ","Я бегу' на стадио'н! Сейча'с футбо'л.","Men stadionga yuguryapman! Hozir futbol.","I am running to the stadium! There is football now."],
   ["Ноди'ра: ","А где твой мяч?","Toʻping qayerda?","And where is your ball?"],
   ["Алише'р: ","Мяч уже' на стадио'не.","Toʻp allaqachon stadionda.","The ball is already at the stadium."],
   ["Ноди'ра: ","Хорошо'! Пока', Алише'р!","Yaxshi! Xayr, Alisher!","Good! Bye, Alisher!"]
  ]
 },
 {
  "t": "Диало'г 3. В порту'",
  "l": [
   ["Кейт: ","Здра'вствуйте! Скажи'те, пожа'луйста, куда' плывёт э'тот парохо'д?","Assalomu alaykum! Ayting-chi, iltimos, bu kema qayerga suzyapti?","Hello! Tell me, please, where is this ship sailing to?"],
   ["Касси'р: ","Здра'вствуйте! В порт.","Assalomu alaykum! Portga.","Hello! To the port."],
   ["Кейт: ","А когда'?","Qachon?","And when?"],
   ["Касси'р: ","Че'рез час. Вот биле'т.","Bir soatdan keyin. Mana chipta.","In an hour. Here is the ticket."],
   ["Кейт: ","Спаси'бо!","Rahmat!","Thank you!"],
   ["Касси'р: ","Пожа'луйста!","Marhamat!","You are welcome!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Лете'ть: в Москву', в Ло'ндон",
  "l": [
   ["Ахма'д лети'т в Москву' самолётом. Кейт лети'т в Ло'ндон. Ре'за лети'т в Тегера'н. Самолёт лети'т высоко' в не'бе.","Ahmad Moskvaga samolyotda uchyapti. Keyt Londonga uchyapti. Reza Tehronga uchyapti. Samolyot osmonda baland uchyapti.","Ahmad is flying to Moscow by plane. Kate is flying to London. Reza is flying to Tehran. The plane is flying high in the sky."],
   ["Я лечу' в Москву'. Ты лети'шь в Ло'ндон. Мы лети'м в Тегера'н. Вы лети'те в Москву'? Они' летя'т в Ло'ндон.","Men Moskvaga uchyapman. Sen Londonga uchyapsan. Biz Tehronga uchyapmiz. Siz Moskvaga uchyapsizmi? Ular Londonga uchyapti.","I am flying to Moscow. You are flying to London. We are flying to Tehran. Are you flying to Moscow? They are flying to London."]
  ]
 },
 {
  "t": "Плыть: в порт, на бе'рег, на ло'дке",
  "l": [
   ["Ло'дка плывёт на бе'рег. Парохо'д плывёт в порт. Ры'ба плывёт в воде'. Мы плывём на ло'дке.","Qayiq qirgʻoqqa suzyapti. Kema portga suzyapti. Baliq suvda suzyapti. Biz qayiqda suzyapmiz.","The boat is sailing to the shore. The ship is sailing to the port. A fish is swimming in the water. We are sailing in a boat."],
   ["Я плыву' на парохо'де. Ты плывёшь на ло'дке. Вы плывёте на парохо'де. Тури'сты плыву'т на парохо'де.","Men kemada suzyapman. Sen qayiqda suzyapsan. Siz kemada suzyapsiz. Turistlar kemada suzyapti.","I am sailing on a ship. You are sailing in a boat. You are sailing on a ship. The tourists are sailing on a ship."]
  ]
 },
 {
  "t": "Бежа'ть: на стадио'н, на остано'вку, во двор",
  "l": [
   ["Алише'р бежи'т на стадио'н. Ноди'ра бежи'т на остано'вку. А'нна бежи'т в парк. Де'ти бегу'т во двор.","Alisher stadionga yuguryapti. Nodira bekatga yuguryapti. Anna parkka yuguryapti. Bolalar hovliga yuguryapti.","Alisher is running to the stadium. Nodira is running to the stop. Anna is running to the park. The children are running to the yard."],
   ["Я бегу' на остано'вку. Ты бежи'шь на стадио'н. Мы бежи'м во двор. Вы бежи'те в парк? Де'ти бегу'т во двор.","Men bekatga yuguryapman. Sen stadionga yuguryapsan. Biz hovliga yuguryapmiz. Siz parkka yuguryapsizmi? Bolalar hovliga yuguryapti.","I am running to the stop. You are running to the stadium. We are running to the yard. Are you running to the park? The children are running to the yard."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Воскресе'нье»",
 "s": [
  "Меня' зову'т Ноди'ра. Сего'дня воскресе'нье.",
  "Мы с Алише'ром в аэропорту': Ахма'д лети'т в Москву'.",
  "Он лю'бит путеше'ствовать.",
  "Самолёт лети'т высоко' в не'бе.",
  "Пото'м мы е'дем на бе'рег. Там ло'дка и парохо'д.",
  "Ло'дка плывёт на бе'рег, а парохо'д плывёт в порт.",
  "Алише'р бежи'т на стадио'н: там сейча'с футбо'л.",
  "А я иду' домо'й."
 ],
 "u": [
  "Mening ismim Nodira. Bugun yakshanba.",
  "Biz Alisher bilan aeroportdamiz: Ahmad Moskvaga uchyapti.",
  "U sayohat qilishni yaxshi koʻradi.",
  "Samolyot osmonda baland uchyapti.",
  "Keyin biz qirgʻoqqa boramiz. U yerda qayiq va kema bor.",
  "Qayiq qirgʻoqqa suzyapti, kema esa portga suzyapti.",
  "Alisher stadionga yuguryapti: u yerda hozir futbol.",
  "Men esa uyga ketyapman."
 ],
 "e": [
  "My name is Nodira. Today is Sunday.",
  "Alisher and I are at the airport: Ahmad is flying to Moscow.",
  "He loves to travel.",
  "The plane is flying high in the sky.",
  "Then we go to the shore. There is a boat and a ship there.",
  "The boat is sailing to the shore, and the ship is sailing to the port.",
  "Alisher is running to the stadium: there is football there now.",
  "And I am walking home."
 ]
};
LESSON.models=[
 {
  "ru": "Лете'ть: Я лечу' в Москву'. Ты лети'шь в Ло'ндон. Ахма'д лети'т в Москву'. Мы лети'м в Тегера'н. Вы лети'те в Москву'? Они' летя'т в Ло'ндон.",
  "uz": "Uchmoq: Men Moskvaga uchyapman. Sen Londonga uchyapsan. Ahmad Moskvaga uchyapti. Biz Tehronga uchyapmiz. Siz Moskvaga uchyapsizmi? Ular Londonga uchyapti.",
  "en": "To fly: I am flying to Moscow. You are flying to London. Ahmad is flying to Moscow. We are flying to Tehran. Are you flying to Moscow? They are flying to London."
 },
 {
  "ru": "Плыть и бежа'ть: Ло'дка плывёт на бе'рег. Мы плывём на парохо'де. Алише'р бежи'т на стадио'н. Я бегу' на остано'вку. Де'ти бегу'т во двор.",
  "uz": "Suzmoq va yugurmoq: Qayiq qirgʻoqqa suzyapti. Biz kemada suzyapmiz. Alisher stadionga yuguryapti. Men bekatga yuguryapman. Bolalar hovliga yuguryapti.",
  "en": "To sail and to run: The boat is sailing to the shore. We are sailing on a ship. Alisher is running to the stadium. I am running to the stop. The children are running to the yard."
 },
 {
  "ru": "Проше'дшее: Вчера' Ахма'д лете'л в Москву'. Вчера' Кейт лете'ла в Ло'ндон. Вчера' ло'дка плыла' на бе'рег. Вчера' мы плы'ли на парохо'де. Вчера' Алише'р бежа'л на стадио'н. Они' бежа'ли во двор.",
  "uz": "Oʻtgan zamon: Kecha Ahmad Moskvaga uchdi. Kecha Keyt Londonga uchdi. Kecha qayiq qirgʻoqqa suzdi. Kecha biz kemada suzdik. Kecha Alisher stadionga yugurdi. Ular hovliga yugurdi.",
  "en": "The past: Yesterday Ahmad flew to Moscow. Yesterday Kate flew to London. Yesterday the boat sailed to the shore. Yesterday we sailed on a ship. Yesterday Alisher ran to the stadium. They ran to the yard."
 }
];
