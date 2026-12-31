// Данные урока A2-11.3 «Если, когда» (модуль A2-11 «Потому что, чтобы, если»): диалоги, ситуации, текст «Суббота», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (ставит скрипт сборки; апостроф после гласной, при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-10.4 и слова этого урока. Единая формула модуля (дословно в теории): «Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.»
// Здесь только условие (если) и время (когда): будущее после «если» и «когда» (буду, приду, пойду, позвоню), прошедшее в «когда» (Когда я пришёл, он спал). «Если бы», настоящее после «когда», причина и цель — в других уроках модуля.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Ташкент, учительница), Реза 34 (Ташкент, переводчик), Мария 23 (Ташкент, студентка), Анна 15 (Ташкент, школьница). Деталей вне базы нет.
// Колорит: выходной день, парк, чай, звонок брату; погода — дождь, солнце, холод (обычная городская сцена).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. За'втра",
  "l": [
   ["Ахма'д: ","Ноди'ра, ты за'втра свобо'дна?","Nodira, ertaga vaqting bormi?","Nodira, are you free tomorrow?"],
   ["Ноди'ра: ","Не зна'ю. Е'сли бу'дет со'лнечно, мы с Алише'ром пойдём в парк.","Bilmayman. Agar havo quyoshli boʻlsa, Alisher bilan parkka boramiz.","I do not know. If it is sunny, Alisher and I will go to the park."],
   ["Ахма'д: ","А е'сли бу'дет дождь?","Agar yomgʻir yogʻsa-chi?","And if it rains?"],
   ["Ноди'ра: ","Е'сли бу'дет дождь, мы бу'дем до'ма. Приходи'!","Agar yomgʻir yogʻsa, uyda boʻlamiz. Kel!","If it rains, we will be at home. Come over!"],
   ["Ахма'д: ","Хорошо'. Когда' я бу'ду о'коло до'ма, я позвоню'.","Yaxshi. Uy yonida boʻlganimda, qoʻngʻiroq qilaman.","Good. When I am near the house, I will call."]
  ]
 },
 {
  "t": "Диало'г 2. По телефо'ну",
  "l": [
   ["Алише'р: ","Ноди'ра, когда' ты придёшь домо'й?","Nodira, uyga qachon kelasan?","Nodira, when will you come home?"],
   ["Ноди'ра: ","В шесть часо'в. Когда' я приду', мы бу'дем у'жинать.","Soat oltida. Kelganimda, kechki ovqatlanamiz.","At six o'clock. When I come, we will have dinner."],
   ["Алише'р: ","Хорошо'. Е'сли ты бу'дешь в магази'не, купи' хлеб.","Yaxshi. Agar doʻkonda boʻlsang, non ol.","OK. If you are in the shop, buy bread."],
   ["Ноди'ра: ","Хорошо'. А ма'ма до'ма?","Yaxshi. Onam uydami?","OK. Is Mum at home?"],
   ["Алише'р: ","Да. Вчера', когда' я пришёл из шко'лы, она' спала'. Она' уста'ла.","Ha. Kecha maktabdan kelganimda, u uxlayotgan edi. U charchagan.","Yes. Yesterday, when I came from school, she was asleep. She is tired."],
   ["Ноди'ра: ","Е'сли она' уста'ла, я помогу'. Я приду' в шесть часо'в.","Agar u charchagan boʻlsa, men yordam beraman. Men soat oltida kelaman.","If she is tired, I will help. I will come at six o'clock."]
  ]
 },
 {
  "t": "Диало'г 3. В суббо'ту",
  "l": [
   ["Ре'за: ","Кейт, вы свобо'дны в суббо'ту?","Keyt, shanba kuni vaqtingiz bormi?","Kate, are you free on Saturday?"],
   ["Кейт: ","Е'сли у меня' бу'дет вре'мя, да.","Agar vaqtim boʻlsa, ha.","If I have time, yes."],
   ["Ре'за: ","Хорошо'. Когда' вы бу'дете свобо'дны, позвони'те мне.","Yaxshi. Boʻsh boʻlganingizda, menga qoʻngʻiroq qiling.","Good. When you are free, call me."],
   ["Кейт: ","Хорошо'. Когда' я бу'ду до'ма, я позвоню' вам.","Yaxshi. Uyda boʻlganimda, sizga qoʻngʻiroq qilaman.","OK. When I am at home, I will call you."],
   ["Ре'за: ","Спаси'бо. Тогда' мы встре'тимся в кафе'.","Rahmat. Unda kafeda uchrashamiz.","Thank you. Then we will meet in the cafe."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Е'сли и когда'",
  "l": [
   ["Е'сли бу'дет дождь, я бу'ду до'ма. Е'сли ты хо'чешь, приходи'. Е'сли Ахма'д придёт, мы бу'дем пить чай.","Agar yomgʻir yogʻsa, uyda boʻlaman. Agar xohlasang, kel. Agar Ahmad kelsa, choy ichamiz.","If it rains, I will be at home. If you want, come. If Ahmad comes, we will drink tea."],
   ["Когда' я приду', я позвоню'. Когда' Ноди'ра пришла', Алише'р спал. Когда' мы бу'дем до'ма, мы бу'дем у'жинать.","Kelganimda, qoʻngʻiroq qilaman. Nodira kelganda, Alisher uxlayotgan edi. Uyda boʻlganimizda, kechki ovqatlanamiz.","When I come, I will call. When Nodira came, Alisher was asleep. When we are at home, we will have dinner."]
  ]
 },
 {
  "t": "Бу'ду, приду', пойду', позвоню'",
  "l": [
   ["Я бу'ду до'ма. Ты придёшь? Ноди'ра пойдёт в парк. Ахма'д позвони'т.","Men uyda boʻlaman. Sen kelasanmi? Nodira parkka boradi. Ahmad qoʻngʻiroq qiladi.","I will be at home. Will you come? Nodira will go to the park. Ahmad will call."],
   ["Е'сли я бу'ду свобо'дна, я приду'. Е'сли ты вернёшься в шесть, я позвоню'.","Agar vaqtim boʻlsa, kelaman. Agar soat oltida qaytsang, qoʻngʻiroq qilaman.","If I am free, I will come. If you come back at six, I will call."]
  ]
 },
 {
  "t": "Запята'я и поря'док часте'й",
  "l": [
   ["Е'сли бу'дет дождь, я бу'ду до'ма. Я бу'ду до'ма, е'сли бу'дет дождь.","Agar yomgʻir yogʻsa, uyda boʻlaman. Uyda boʻlaman, agar yomgʻir yogʻsa.","If it rains, I will be at home. I will be at home if it rains."],
   ["Когда' я приду', я позвоню'. Я позвоню', когда' приду'.","Kelganimda, qoʻngʻiroq qilaman. Qoʻngʻiroq qilaman, kelganimda.","When I come, I will call. I will call when I come."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Суббо'та»",
 "s": [
  "Меня' зову'т Ноди'ра, я живу' в Самарка'нде.",
  "За'втра суббо'та, и я свобо'дна.",
  "Е'сли за'втра бу'дет со'лнечно, мы с Алише'ром пойдём в парк.",
  "Е'сли бу'дет дождь, мы бу'дем до'ма.",
  "В шесть часо'в мы бу'дем до'ма.",
  "Когда' мы бу'дем до'ма, я позвоню' Ахма'ду.",
  "Е'сли Ахма'д свобо'ден, он придёт к нам.",
  "Когда' он придёт, мы бу'дем пить чай."
 ],
 "u": [
  "Mening ismim Nodira, men Samarqandda yashayman.",
  "Ertaga shanba, mening vaqtim bor.",
  "Agar ertaga havo quyoshli boʻlsa, Alisher bilan parkka boramiz.",
  "Agar yomgʻir yogʻsa, uyda boʻlamiz.",
  "Soat oltida uyda boʻlamiz.",
  "Uyda boʻlganimizda, Ahmadga qoʻngʻiroq qilaman.",
  "Agar Ahmadning vaqti boʻlsa, u bizga keladi.",
  "U kelganda, choy ichamiz."
 ],
 "e": [
  "My name is Nodira, I live in Samarkand.",
  "Tomorrow is Saturday, and I am free.",
  "If it is sunny tomorrow, Alisher and I will go to the park.",
  "If it rains, we will be at home.",
  "At six o'clock we will be at home.",
  "When we are at home, I will call Ahmad.",
  "If Ahmad is free, he will come to us.",
  "When he comes, we will drink tea."
 ]
};
LESSON.models=[
 {
  "ru": "Е'сли — мо'жет быть. Е'сли бу'дет дождь, я бу'ду до'ма. Е'сли ты хо'чешь, приходи'. Е'сли Ахма'д позвони'т, я помогу'.",
  "uz": "Е'сли — «ehtimol» (agar). Agar yomgʻir yogʻsa, uyda boʻlaman. Agar xohlasang, kel. Agar Ahmad qoʻngʻiroq qilsa, yordam beraman.",
  "en": "Е'сли — «maybe» (if). If it rains, I will be at home. If you want, come over. If Ahmad calls, I will help."
 },
 {
  "ru": "Когда' — э'то то'чно. Когда' я приду', я позвоню'. Когда' Ноди'ра пришла', Алише'р спал. Когда' мы бу'дем до'ма, мы бу'дем у'жинать.",
  "uz": "Когда' — «aniq» (qachon). Kelganimda, qoʻngʻiroq qilaman. Nodira kelganda, Alisher uxlayotgan edi. Uyda boʻlganimizda, kechki ovqatlanamiz.",
  "en": "Когда' — «for sure» (when). When I come, I will call. When Nodira came, Alisher was asleep. When we are at home, we will have dinner."
 },
 {
  "ru": "Запята'я: Е'сли бу'дет со'лнечно, мы пойдём в парк. Мы пойдём в парк, е'сли бу'дет со'лнечно. Когда' я приду', я позвоню'. Я позвоню', когда' приду'.",
  "uz": "Vergul: Agar quyoshli boʻlsa, parkka boramiz. Parkka boramiz, agar quyoshli boʻlsa. Kelganimda, qoʻngʻiroq qilaman. Qoʻngʻiroq qilaman, kelganimda.",
  "en": "The comma: If it is sunny, we will go to the park. We will go to the park if it is sunny. When I come, I will call. I will call when I come."
 }
];
