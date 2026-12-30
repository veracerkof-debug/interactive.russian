// Данные урока A2-9.6 «Пришёл — ушёл, вошёл — вышел» (модуль A2-9 «Идти и ехать»): диалоги, ситуации, текст «Суббота на вокзале», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» (пришёл, ушёл, вошёл) — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-8.4 и слова этого урока. Единая формула модуля (дословно в теории): «Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.»
// Здесь: приставки при- (к цели), у- (от), в- (внутрь), вы- (наружу) с глаголами идти и ехать — только готовые пары и прошедшее время; без по-, пере-, про-, за-.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд), Алишер 12 (брат), Ахмад 22 (Самарканд, любит путешествовать), Кейт 24 (Лондон → Ташкент), Реза 34 (Тегеран → Ташкент); кассир, администратор, пассажиры — безымянные.
// Колорит: вокзал, поезд, автобус, гостиница; Ахмад любит путешествовать [geroi.md]; Реза вежливый [geroi.md]; Нодира с братом [geroi.md]. Конкретные поезда и расписания не называются.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. До'ма",
  "l": [
   ["Ноди'ра: ","Алише'р, ты уже' пришёл из шко'лы?","Alisher, sen maktabdan allaqachon keldingmi?","Alisher, have you already come home from school?"],
   ["Алише'р: ","Да, я пришёл в три часа'. А ты где?","Ha, men soat uchda keldim. Sen qayerdasan?","Yes, I came at three o'clock. And where are you?"],
   ["Ноди'ра: ","Я ещё в университе'те. А где ма'ма?","Men hali universitetdaman. Onam qayerda?","I am still at the university. And where is mom?"],
   ["Алише'р: ","Ма'ма ушла' на ры'нок.","Onam bozorga ketdi.","Mom has gone to the market."],
   ["Ноди'ра: ","Хорошо'. Я уже' иду' домо'й.","Yaxshi. Men allaqachon uyga ketyapman.","Good. I am already going home."],
   ["Алише'р: ","Хорошо'! Пока'!","Yaxshi! Xayr!","Good! Bye!"]
  ]
 },
 {
  "t": "Диало'г 2. На вокза'ле",
  "l": [
   ["Ноди'ра: ","Скажи'те, пожа'луйста, по'езд из Ташке'нта уже' пришёл?","Ayting-chi, Toshkentdan poyezd allaqachon keldimi?","Tell me, please, has the train from Tashkent already come?"],
   ["Касси'р: ","Нет, ещё не пришёл. Подожди'те, пожа'луйста.","Yoʻq, hali kelmadi. Iltimos, kuting.","No, it has not come yet. Please wait."],
   ["Ноди'ра: ","Хорошо'. Я жду здесь.","Yaxshi. Men shu yerda kutaman.","Good. I will wait here."],
   ["Касси'р: ","По'езд пришёл! Пассажи'ры уже' вы'шли из по'езда.","Poyezd keldi! Yoʻlovchilar allaqachon poyezddan chiqdi.","The train has come! The passengers have already got off the train."],
   ["Ноди'ра: ","Вот Ахма'д! Спаси'бо!","Mana Ahmad! Rahmat!","There is Ahmad! Thank you!"]
  ]
 },
 {
  "t": "Диало'г 3. В гости'нице",
  "l": [
   ["Ре'за: ","Здра'вствуйте! Мо'жно войти'?","Assalomu alaykum! Kirsam boʻladimi?","Hello! May I come in?"],
   ["Администра'тор: ","Здра'вствуйте! Войди'те, пожа'луйста.","Assalomu alaykum! Marhamat, kiring.","Hello! Please come in."],
   ["Ре'за: ","Я прие'хал из Ташке'нта на по'езде. Вот мой па'спорт.","Men Toshkentdan poyezdda keldim. Mana pasportim.","I arrived from Tashkent by train. Here is my passport."],
   ["Администра'тор: ","Хорошо'. Ваш но'мер — 12. Вот ключ.","Yaxshi. Sizning xonangiz — 12. Mana kalit.","Good. Your room is number 12. Here is the key."],
   ["Ре'за: ","Спаси'бо!","Rahmat!","Thank you!"],
   ["Администра'тор: ","Пожа'луйста!","Marhamat!","You are welcome!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Пришёл — ушёл",
  "l": [
   ["Алише'р пришёл домо'й. Ноди'ра пришла' домо'й. Мы пришли' на вокза'л. Они' пришли' пешко'м.","Alisher uyga keldi. Nodira uyga keldi. Biz vokzalga keldik. Ular piyoda kelishdi.","Alisher came home. Nodira came home. We came to the station. They came on foot."],
   ["Алише'р ушёл в шко'лу. Ноди'ра ушла' в университе'т. Мы ушли' с вокза'ла. Кейт ушла' пешко'м.","Alisher maktabga ketdi. Nodira universitetga ketdi. Biz vokzaldan ketdik. Keyt piyoda ketdi.","Alisher left for school. Nodira left for the university. We left the station. Kate left on foot."]
  ]
 },
 {
  "t": "Приехал — уехал",
  "l": [
   ["Кейт прие'хала в Самарка'нд. Ахма'д прие'хал из Ташке'нта на по'езде. Мы прие'хали на авто'бусе.","Keyt Samarqandga keldi. Ahmad Toshkentdan poyezdda keldi. Biz avtobusda keldik.","Kate arrived in Samarkand. Ahmad arrived from Tashkent by train. We arrived by bus."],
   ["Ахма'д уе'хал в Ташке'нт на по'езде. Кейт уе'хала в Самарка'нд. Мы уе'хали на авто'бусе.","Ahmad Toshkentga poyezdda ketdi. Keyt Samarqandga ketdi. Biz avtobusda ketdik.","Ahmad left for Tashkent by train. Kate left for Samarkand. We left by bus."]
  ]
 },
 {
  "t": "Вошёл — вышел",
  "l": [
   ["Ахма'д вошёл в ко'мнату. Ноди'ра вошла' в ко'мнату. Мы вошли' в авто'бус. Алише'р вошёл в класс.","Ahmad xonaga kirdi. Nodira xonaga kirdi. Biz avtobusga kirdik. Alisher sinfga kirdi.","Ahmad went into the room. Nodira went into the room. We got on the bus. Alisher went into the classroom."],
   ["Ахма'д вы'шел из ко'мнаты. Ноди'ра вы'шла из ко'мнаты. Мы вы'шли из авто'буса. Пассажи'ры вы'шли из по'езда.","Ahmad xonadan chiqdi. Nodira xonadan chiqdi. Biz avtobusdan chiqdik. Yoʻlovchilar poyezddan chiqdi.","Ahmad went out of the room. Nodira went out of the room. We got off the bus. The passengers got off the train."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Суббо'та на вокза'ле»",
 "s": [
  "Меня' зову'т Ноди'ра. Сего'дня суббо'та.",
  "Я на вокза'ле в Самарка'нде.",
  "Ахма'д лю'бит путеше'ствовать. Ка'ждый ме'сяц он уезжа'л в Ташке'нт на по'езде.",
  "Сего'дня он прие'хал из Ташке'нта.",
  "По'езд пришёл в де'вять часо'в. Пассажи'ры вы'шли из по'езда.",
  "Ахма'д то'же вы'шел. Он уже' здесь!",
  "Мы вошли' в авто'бус. Ахма'д е'дет домо'й, а я е'ду в университе'т."
 ],
 "u": [
  "Mening ismim Nodira. Bugun shanba.",
  "Men Samarqanddagi vokzaldaman.",
  "Ahmad sayohat qilishni yaxshi koʻradi. Har oy u poyezdda Toshkentga ketardi.",
  "Bugun u Toshkentdan keldi.",
  "Poyezd soat toʻqqizda keldi. Yoʻlovchilar poyezddan chiqdi.",
  "Ahmad ham chiqdi. U allaqachon shu yerda!",
  "Biz avtobusga kirdik. Ahmad uyga ketyapti, men esa universitetga ketyapman."
 ],
 "e": [
  "My name is Nodira. Today is Saturday.",
  "I am at the station in Samarkand.",
  "Ahmad loves to travel. Every month he used to go to Tashkent by train.",
  "Today he arrived from Tashkent.",
  "The train came at nine o'clock. The passengers got off the train.",
  "Ahmad got off too. He is already here!",
  "We got on the bus. Ahmad is going home, and I am going to the university."
 ]
};
LESSON.models=[
 {
  "ru": "При- — к це'ли: Ахма'д пришёл домо'й. Ахма'д прие'хал в Самарка'нд. У- — от: Ахма'д ушёл в университе'т. Ахма'д уе'хал в Ташке'нт.",
  "uz": "При- — maqsad tomon: Ахма'д пришёл домо'й (Ahmad uyga keldi). Ахма'д прие'хал в Самарка'нд (Ahmad Samarqandga keldi). У- — uzoqlashish: Ахма'д ушёл в университе'т (Ahmad universitetga ketdi). Ахма'д уе'хал в Ташке'нт (Ahmad Toshkentga ketdi).",
  "en": "При- — towards the goal: Ахма'д пришёл домо'й (Ahmad came home). Ахма'д прие'хал в Самарка'нд (Ahmad arrived in Samarkand). У- — away: Ахма'д ушёл в университе'т (Ahmad left for the university). Ахма'д уе'хал в Ташке'нт (Ahmad left for Tashkent)."
 },
 {
  "ru": "В- — внутрь: Ахма'д вошёл в ко'мнату. Мы вошли' в авто'бус. Вы- — наружу: Ахма'д вы'шел из ко'мнаты. Мы вы'шли из авто'буса.",
  "uz": "В- — ichkariga: Ахма'д вошёл в ко'мнату (Ahmad xonaga kirdi). Мы вошли' в авто'бус (Biz avtobusga kirdik). Вы- — tashqariga: Ахма'д вы'шел из ко'мнаты (Ahmad xonadan chiqdi). Мы вы'шли из авто'буса (Biz avtobusdan chiqdik).",
  "en": "В- — inside: Ахма'д вошёл в ко'мнату (Ahmad went into the room). Мы вошли' в авто'бус (We got on the bus). Вы- — outside: Ахма'д вы'шел из ко'мнаты (Ahmad went out of the room). Мы вы'шли из авто'буса (We got off the bus)."
 },
 {
  "ru": "Ка'ждый день Алише'р приходи'л домо'й в три часа'. Наконе'ц Алише'р пришёл домо'й. Ахма'д всегда' уезжа'л на по'езде. Наконе'ц Ахма'д уе'хал.",
  "uz": "Ка'ждый день Алише'р приходи'л домо'й в три часа' (Alisher har kuni soat uchda uyga kelardi). Наконе'ц Алише'р пришёл домо'й (Nihoyat Alisher uyga keldi). Ахма'д всегда' уезжа'л на по'езде (Ahmad doim poyezdda ketardi). Наконе'ц Ахма'д уе'хал (Nihoyat Ahmad ketdi).",
  "en": "Ка'ждый день Алише'р приходи'л домо'й в три часа' (Every day Alisher used to come home at three). Наконе'ц Алише'р пришёл домо'й (At last Alisher came home). Ахма'д всегда' уезжа'л на по'езде (Ahmad always used to leave by train). Наконе'ц Ахма'д уе'хал (At last Ahmad left)."
 }
];
