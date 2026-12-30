// Данные урока A2-9.2 «Пойду, поеду; пошёл, поехал» (модуль A2-9 «Идти и ехать»): диалоги, ситуации, текст «Пятница», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-8.4 и слова этого урока. Единая формула модуля (дословно в теории): «Иду, еду — сейчас, в одну сторону. Хожу, езжу — всегда, туда и обратно. Пошёл, поехал — отправился.»
// Здесь: будущее «пойду, поеду» (пойти, поехать — «что сделать?»), прошедшее «пошёл, поехал» (отправился), «пойдём! поедем!», различие «пошёл — ходил». Прошедшее «шёл, ехал» (процесс), «летел, плыл», приставки при-/у-/в-/вы- — в других уроках модуля.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд), Алишер 12 (брат, школьник, футбол), Ахмад 22 (Самарканд, любит путешествовать), Кейт 24 (Лондон → Ташкент, учительница), Реза 34 (Тегеран → Ташкент, переводчик, фотографирует мосты); мама (Дилфуза) и бабушка с дедушкой — без имён; кассир — безымянный.
// Колорит: Самарканд — Бухара — Ташкент, поезд и автобус, музей, стадион, визит к бабушке и дедушке [А, geroi.md; uzbekistan-obshchee.md §3, §9]; расписаний, цен и времени в пути нет.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. За'втра",
  "l": [
   ["Ноди'ра: ","Ахма'д, что ты де'лаешь за'втра?","Ahmad, ertaga nima qilasan?","Ahmad, what are you doing tomorrow?"],
   ["Ахма'д: ","За'втра я пое'ду в Бухару'.","Ertaga Buxoroga boraman.","Tomorrow I will go to Bukhara."],
   ["Ноди'ра: ","На по'езде?","Poyezddami?","By train?"],
   ["Ахма'д: ","Да, на по'езде. А ты?","Ha, poyezdda. Sen-chi?","Yes, by train. And you?"],
   ["Ноди'ра: ","В суббо'ту я пойду' в музе'й. Ты пойдёшь со мной?","Shanba kuni muzeyga boraman. Men bilan borasanmi?","On Saturday I will go to the museum. Will you go with me?"],
   ["Ахма'д: ","Да, пойдём! В суббо'ту я бу'ду до'ма.","Ha, boramiz! Shanba kuni uyda boʻlaman.","Yes, let us go! On Saturday I will be at home."],
   ["Ноди'ра: ","Хорошо'! Пока'!","Yaxshi! Xayr!","Good! Bye!"]
  ]
 },
 {
  "t": "Диало'г 2. Где Алише'р?",
  "l": [
   ["Ахма'д: ","Ноди'ра, приве'т! Где Алише'р?","Nodira, salom! Alisher qayerda?","Nodira, hello! Where is Alisher?"],
   ["Ноди'ра: ","Алише'ра нет до'ма. Он пошёл в шко'лу.","Alisher uyda yoʻq. U maktabga ketdi.","Alisher is not at home. He went to school."],
   ["Ахма'д: ","А ма'ма?","Onang-chi?","And your mother?"],
   ["Ноди'ра: ","Ма'ма пошла' на рабо'ту.","Onam ishga ketdi.","Mother went to work."],
   ["Ахма'д: ","А ты? Ты вчера' ходи'ла к ба'бушке?","Sen-chi? Sen kecha buvingnikiga borib keldingmi?","And you? Did you go to grandmother yesterday?"],
   ["Ноди'ра: ","Да, ходи'ла. Сего'дня я до'ма.","Ha, borib keldim. Bugun uydaman.","Yes, I did. Today I am at home."],
   ["Ахма'д: ","Хорошо'. Пойдём в парк?","Yaxshi. Parkka boramizmi?","Good. Shall we go to the park?"],
   ["Ноди'ра: ","Пойдём!","Boramiz!","Let us go!"]
  ]
 },
 {
  "t": "Диало'г 3. Пла'ны",
  "l": [
   ["Кейт: ","Здра'вствуйте, Ре'за! Что вы де'лаете в суббо'ту?","Assalomu alaykum, Reza! Shanba kuni nima qilasiz?","Hello, Reza! What are you doing on Saturday?"],
   ["Ре'за: ","Здра'вствуйте, Кейт! В суббо'ту я пое'ду в Самарка'нд.","Assalomu alaykum, Keyt! Shanba kuni Samarqandga boraman.","Hello, Kate! On Saturday I will go to Samarkand."],
   ["Кейт: ","На по'езде?","Poyezddami?","By train?"],
   ["Ре'за: ","Да. Биле'т в одну' сто'рону уже' у меня'. Обра'тно я пое'ду на авто'бусе.","Ha. Bir tomonga chipta allaqachon menda. Qaytishda avtobusda boraman.","Yes. I already have a one-way ticket. I will come back by bus."],
   ["Кейт: ","Хорошо'! А в воскресе'нье мы с подру'гой пойдём в музе'й. Вы пойдёте с на'ми?","Yaxshi! Yakshanba kuni dugonam bilan muzeyga boramiz. Siz ham biz bilan borasizmi?","Good! And on Sunday my friend and I will go to the museum. Will you go with us?"],
   ["Ре'за: ","Да, спаси'бо! Я пойду'.","Ha, rahmat! Boraman.","Yes, thank you! I will go."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "За'втра: пойду', пое'ду",
  "l": [
   ["За'втра я пойду' в кино'. Ты пойдёшь в кино'? Ноди'ра пойдёт в кино'. Мы пойдём в кино'.","Ertaga kinoga boraman. Sen kinoga borasanmi? Nodira kinoga boradi. Biz kinoga boramiz.","Tomorrow I will go to the cinema. Will you go to the cinema? Nodira will go to the cinema. We will go to the cinema."],
   ["За'втра я пое'ду в Бухару'. Ты пое'дешь в Бухару'? Ахма'д пое'дет в Бухару'. Мы пое'дем в Бухару'.","Ertaga Buxoroga boraman. Sen Buxoroga borasanmi? Ahmad Buxoroga boradi. Biz Buxoroga boramiz.","Tomorrow I will go to Bukhara. Will you go to Bukhara? Ahmad will go to Bukhara. We will go to Bukhara."]
  ]
 },
 {
  "t": "Пошёл, пошла', пое'хал, пое'хала",
  "l": [
   ["Алише'р пошёл в шко'лу. Ноди'ра пошла' в магази'н. Ноди'ра и Алише'р пошли' на ры'нок.","Alisher maktabga ketdi. Nodira doʻkonga ketdi. Nodira va Alisher bozorga ketishdi.","Alisher went to school. Nodira went to the shop. Nodira and Alisher went to the market."],
   ["Ахма'д пое'хал в Бухару'. Кейт пое'хала на вокза'л. Ноди'ра и Алише'р пое'хали к ба'бушке.","Ahmad Buxoroga ketdi. Keyt vokzalga ketdi. Nodira va Alisher buvisinikiga ketishdi.","Ahmad went to Bukhara. Kate went to the station. Nodira and Alisher went to grandmother."]
  ]
 },
 {
  "t": "Пошёл — ходи'л, пое'хал — е'здил",
  "l": [
   ["Вчера' Алише'р ходи'л в кино'. Сейча'с он до'ма. Алише'р пошёл в кино'. Алише'ра нет до'ма.","Kecha Alisher kinoga borib keldi. Hozir u uyda. Alisher kinoga ketdi. Alisher uyda yoʻq.","Yesterday Alisher went to the cinema and came back. Now he is at home. Alisher went to the cinema. Alisher is not at home."],
   ["Вчера' Ахма'д е'здил в Бухару'. Сейча'с он до'ма. Ахма'д пое'хал в Бухару'. Сейча'с он в пути'.","Kecha Ahmad Buxoroga borib keldi. Hozir u uyda. Ahmad Buxoroga ketdi. Hozir u yoʻlda.","Yesterday Ahmad went to Bukhara and came back. Now he is at home. Ahmad went to Bukhara. Now he is on the way."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Пя'тница»",
 "s": [
  "Меня' зову'т Ноди'ра. Сего'дня пя'тница.",
  "Алише'р пошёл в шко'лу, а ма'ма пошла' на рабо'ту.",
  "Вчера' я ходи'ла в магази'н, а Ахма'д е'здил в Бухару'.",
  "Сейча'с Ахма'д уже' до'ма. Он лю'бит путеше'ствовать.",
  "За'втра суббо'та. Я пойду' в музе'й, и Ахма'д пойдёт со мной.",
  "Мы пойдём у'тром, а ве'чером пое'дем к ба'бушке и де'душке.",
  "Алише'р пойдёт на стади'он. Он лю'бит футбо'л."
 ],
 "u": [
  "Mening ismim Nodira. Bugun juma.",
  "Alisher maktabga ketdi, onam esa ishga ketdi.",
  "Kecha men doʻkonga borib keldim, Ahmad esa Buxoroga borib keldi.",
  "Hozir Ahmad allaqachon uyda. U sayohat qilishni yaxshi koʻradi.",
  "Ertaga shanba. Men muzeyga boraman, Ahmad ham men bilan boradi.",
  "Biz ertalab boramiz, kechqurun esa buvim va bobomnikiga boramiz.",
  "Alisher stadionga boradi. U futbolni yaxshi koʻradi."
 ],
 "e": [
  "My name is Nodira. Today is Friday.",
  "Alisher went to school, and mother went to work.",
  "Yesterday I went to the shop and came back, and Ahmad went to Bukhara and came back.",
  "Now Ahmad is already at home. He loves to travel.",
  "Tomorrow is Saturday. I will go to the museum, and Ahmad will go with me.",
  "We will go in the morning, and in the evening we will go to grandmother and grandfather.",
  "Alisher will go to the stadium. He loves football."
 ]
};
LESSON.models=[
 {
  "ru": "Пойти' — пойду', пойдёшь, пойдёт, пойдём, пойдёте, пойду'т: За'втра я пойду' в кино'. Мы пойдём в парк. Они' пойду'т в музе'й.",
  "uz": "Пойти' — boraman, borasan, boradi, boramiz, borasiz, boradilar (piyoda): Ertaga kinoga boraman. Biz parkka boramiz. Ular muzeyga boradilar.",
  "en": "Пойти' — I will go, you will go, he or she will go, we will go, you will go, they will go (on foot): Tomorrow I will go to the cinema. We will go to the park. They will go to the museum."
 },
 {
  "ru": "Пое'хать — пое'ду, пое'дешь, пое'дет, пое'дем, пое'дете, пое'дут: За'втра я пое'ду в Бухару'. Ахма'д пое'дет на по'езде. Они' пое'дут на авто'бусе.",
  "uz": "Пое'хать — boraman, borasan, boradi, boramiz, borasiz, boradilar (transportda): Ertaga Buxoroga boraman. Ahmad poyezdda boradi. Ular avtobusda boradilar.",
  "en": "Пое'хать — I will go, you will go, he or she will go, we will go, you will go, they will go (by transport): Tomorrow I will go to Bukhara. Ahmad will go by train. They will go by bus."
 },
 {
  "ru": "Пошёл, пошла', пошли' — отпра'вился пешко'м: Алише'р пошёл в шко'лу. Ноди'ра пошла' в магази'н. Они' пошли' на ры'нок. Пое'хал, пое'хала, пое'хали: Ахма'д пое'хал в Бухару'. Кейт пое'хала на вокза'л.",
  "uz": "Пошёл, пошла', пошли' — piyoda yoʻlga chiqdi: Alisher maktabga ketdi. Nodira doʻkonga ketdi. Ular bozorga ketishdi. Пое'хал, пое'хала, пое'хали: Ahmad Buxoroga ketdi. Keyt vokzalga ketdi.",
  "en": "Пошёл, пошла', пошли' — set off on foot: Alisher went to school. Nodira went to the shop. They went to the market. Пое'хал, пое'хала, пое'хали: Ahmad went to Bukhara. Kate went to the station."
 },
 {
  "ru": "Пошёл — ходи'л: Алише'р пошёл в кино'. Алише'ра нет до'ма. Вчера' Алише'р ходи'л в кино'. Сейча'с он до'ма. Пойдём! Пое'дем!: Пойдём в парк! Пое'дем в Бухару'!",
  "uz": "Пошёл — ходи'л: Alisher kinoga ketdi. Alisher uyda yoʻq. Kecha Alisher kinoga borib keldi. Hozir u uyda. Пойдём! Пое'дем!: Parkka boraylik! Buxoroga boraylik!",
  "en": "Пошёл — ходи'л: Alisher went to the cinema. Alisher is not at home. Yesterday Alisher went to the cinema and came back. Now he is at home. Пойдём! Пое'дем!: Let us go to the park! Let us go to Bukhara!"
 }
];
