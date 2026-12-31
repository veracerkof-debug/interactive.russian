// Данные урока A2-12.2 «Никто, ничего, нигде, никогда» (модуль A2-12 «Кто-то и никто»): диалоги, ситуации, текст «Тихий выходной», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-11.6 и слова этого урока. Единая формула модуля (дословно в теории): «Кто́-то — не зна́ю кто. Никто́ не зна́ет — нет никого́. Мне на́до, мне хо́лодно.»
// Здесь только отрицательные местоимения и наречия: никто, никого, никому, ни с кем, ничего, нигде, никуда, никогда; двойное отрицание «ни-слово + не + глагол»; «нет / не было» без «не». Не вводятся: «ни… ни…», «некого, нечего», «ни один», «кое-», «-то», «-нибудь» (другие уроки модуля), склонение по падежам кроме готовых форм.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Ташкент, учительница), Реза 34 (Ташкент, переводчик, любит чай); Мария 23 — в упражнениях. Родители — «мама и папа», бабушка. Деталей вне базы нет.
// Колорит: дом в выходной (Самарканд), потерянный ключ, кафе в Ташкенте; причины — выходной, дождь, работа родителей.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. Кто до'ма?",
  "l": [
   [
    "Ноди'ра: ",
    "Алише'р, ты до'ма? Кто ещё до'ма?",
    "Alisher, uydamisan? Yana kim uyda?",
    "Alisher, are you at home? Who else is at home?"
   ],
   [
    "Алише'р: ",
    "Никого' нет. Ма'ма и па'па на рабо'те.",
    "Hech kim yoʻq. Oyim va dadam ishda.",
    "Nobody. Mum and Dad are at work."
   ],
   [
    "Ноди'ра: ",
    "Ты ел?",
    "Ovqat yedingmi?",
    "Have you eaten?"
   ],
   [
    "Алише'р: ",
    "Нет, я ничего' не ел. В холоди'льнике ничего' нет.",
    "Yoʻq, men hech narsa yemadim. Muzlatgichda hech narsa yoʻq.",
    "No, I have not eaten anything. There is nothing in the fridge."
   ],
   [
    "Ноди'ра: ",
    "Подожди', я иду' домо'й. Закро'й дверь и никому' не открыва'й!",
    "Kutib tur, men uyga ketyapman. Eshikni yop va hech kimga ochma!",
    "Wait, I am coming home. Close the door and do not open it to anyone!"
   ],
   [
    "Алише'р: ",
    "Хорошо'. Никто' не стучи'т, и звонка' нет.",
    "Xoʻp. Hech kim taqillatmayapti, eshik qoʻngʻirogʻi ham yoʻq.",
    "All right. Nobody is knocking, and there is no doorbell."
   ]
  ]
 },
 {
  "t": "Диало'г 2. Нигде' нет ключа'",
  "l": [
   [
    "Ноди'ра: ",
    "Ахма'д, мой ключ пропа'л! Я нигде' не ви'жу ключ!",
    "Ahmad, kalitim yoʻqoldi! Men kalitni hech qayerda koʻrmayapman!",
    "Ahmad, my key is lost! I cannot see the key anywhere!"
   ],
   [
    "Ахма'д: ",
    "Ты смотре'ла в су'мке?",
    "Sumkaga qaradingmi?",
    "Did you look in the bag?"
   ],
   [
    "Ноди'ра: ",
    "Да. В су'мке пу'сто. И на столе' ничего' нет.",
    "Ha. Sumka boʻsh. Stolda ham hech narsa yoʻq.",
    "Yes. The bag is empty. And there is nothing on the table."
   ],
   [
    "Ахма'д: ",
    "Ты никому' не звони'ла?",
    "Hech kimga qoʻngʻiroq qilmadingmi?",
    "Did you not call anyone?"
   ],
   [
    "Ноди'ра: ",
    "Нет. Никто' не зна'ет, где ключ.",
    "Yoʻq. Kalit qayerdaligini hech kim bilmaydi.",
    "No. Nobody knows where the key is."
   ],
   [
    "Ахма'д: ",
    "Смотри'! Ключ лежи'т на дива'не.",
    "Qara! Kalit divanda yotibdi.",
    "Look! The key is on the sofa."
   ],
   [
    "Ноди'ра: ",
    "Пра'вда! Ты нашёл ключ и помо'г мне. Спаси'бо!",
    "Rost! Sen kalitni topding va menga yordam berding. Rahmat!",
    "True! You found the key and helped me. Thank you!"
   ]
  ]
 },
 {
  "t": "Диало'г 3. В кафе'",
  "l": [
   [
    "Кейт: ",
    "Здра'вствуйте, Ре'за! Вы в выходно'й в Ташке'нте?",
    "Assalomu alaykum, Reza! Dam olish kuni Toshkentdamisiz?",
    "Hello, Reza! Are you in Tashkent on the day off?"
   ],
   [
    "Ре'за: ",
    "Здра'вствуйте, Кейт! Да. Я никуда' не е'ду.",
    "Assalomu alaykum, Keyt! Ha. Men hech qayerga ketmayapman.",
    "Hello, Kate! Yes. I am not going anywhere."
   ],
   [
    "Кейт: ",
    "Я хочу' пое'хать в Самарка'нд, но я там никого' не зна'ю.",
    "Men Samarqandga bormoqchiman, lekin u yerda hech kimni tanimayman.",
    "I want to go to Samarkand, but I do not know anyone there."
   ],
   [
    "Ре'за: ",
    "Позвони'те Ноди'ре. Она' живёт в Самарка'нде.",
    "Nodiraga qoʻngʻiroq qiling. U Samarqandda yashaydi.",
    "Call Nodira. She lives in Samarkand."
   ],
   [
    "Кейт: ",
    "Хоро'шая иде'я! А вы никогда' не бы'ли в Самарка'нде?",
    "Yaxshi fikr! Siz Samarqandda hech qachon boʻlmaganmisiz?",
    "Good idea! And have you never been to Samarkand?"
   ],
   [
    "Ре'за: ",
    "Никогда'. Я там то'же никого' не зна'ю.",
    "Hech qachon. Men u yerda ham hech kimni tanimayman.",
    "Never. I do not know anyone there either."
   ],
   [
    "Кейт: ",
    "Ноди'ра нам помо'жет!",
    "Nodira bizga yordam beradi!",
    "Nodira will help us!"
   ]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "никто', никого', никому', ни с кем, ничего'",
  "l": [
   [
    "Никто' не звони'л. Я никого' не ви'жу. Я никому' не звоню'. Я ни с кем не говорю'.",
    "Hech kim qoʻngʻiroq qilmadi. Men hech kimni koʻrmayapman. Men hech kimga qoʻngʻiroq qilmayapman. Men hech kim bilan gaplashmayapman.",
    "Nobody called. I do not see anyone. I am not calling anyone. I am not talking to anyone."
   ],
   [
    "Я ничего' не зна'ю. Ахма'д ничего' не купи'л. Ноди'ра ничего' не слы'шит.",
    "Men hech narsani bilmayman. Ahmad hech narsa sotib olmadi. Nodira hech narsa eshitmayapti.",
    "I do not know anything. Ahmad did not buy anything. Nodira cannot hear anything."
   ]
  ]
 },
 {
  "t": "нигде', никуда', никогда'",
  "l": [
   [
    "Мы нигде' не бы'ли. Ноди'ра нигде' не ви'дит ключ.",
    "Biz hech qayerda boʻlmadik. Nodira kalitni hech qayerda koʻrmayapti.",
    "We have not been anywhere. Nodira cannot see the key anywhere."
   ],
   [
    "Алише'р никуда' не идёт. Ахма'д никуда' не е'дет в выходно'й.",
    "Alisher hech qayerga bormayapti. Ahmad dam olish kuni hech qayerga ketmayapti.",
    "Alisher is not going anywhere. Ahmad is not going anywhere on the day off."
   ],
   [
    "Ре'за никогда' не пьёт ко'фе. Ноди'ра никогда' не опа'здывает.",
    "Reza hech qachon qahva ichmaydi. Nodira hech qachon kechikmaydi.",
    "Reza never drinks coffee. Nodira is never late."
   ]
  ]
 },
 {
  "t": "нет и не бы'ло",
  "l": [
   [
    "До'ма никого' нет. В су'мке ничего' нет. Нигде' нет ключа'.",
    "Uyda hech kim yoʻq. Sumkada hech narsa yoʻq. Hech qayerda kalit yoʻq.",
    "Nobody is at home. There is nothing in the bag. There is no key anywhere."
   ],
   [
    "Вчера' до'ма никого' не бы'ло. На столе' ничего' не бы'ло.",
    "Kecha uyda hech kim yoʻq edi. Stolda hech narsa yoʻq edi.",
    "Yesterday nobody was at home. There was nothing on the table."
   ]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Ти'хий выходно'й»",
 "s": [
  "Меня' зову'т Ноди'ра. Сего'дня выходно'й, и до'ма никого' нет.",
  "Алише'р у дру'га, а ма'ма и па'па у ба'бушки.",
  "В до'ме ти'хо. Тишина'. Никто' не звони'т и никто' не стучи'т.",
  "Я ничего' не слы'шу и никуда' не спешу': я чита'ю кни'гу и пью чай.",
  "Я никуда' не иду', потому' что на у'лице идёт дождь.",
  "Но мне не ску'чно.",
  "Ве'чером все бу'дут до'ма, и мы бу'дем у'жинать."
 ],
 "u": [
  "Mening ismim Nodira. Bugun dam olish kuni va uyda hech kim yoʻq.",
  "Alisher doʻstinikida, dadam va oyim esa buvimnikida.",
  "Uyda tinch. Sukunat. Hech kim qoʻngʻiroq qilmayapti va hech kim taqillatmayapti.",
  "Men hech narsa eshitmayapman va hech qayerga shoshmayapman: kitob oʻqiyapman va choy ichyapman.",
  "Men hech qayerga bormayapman, chunki koʻchada yomgʻir yogʻyapti.",
  "Lekin menga zerikarli emas.",
  "Kechqurun hamma uyda boʻladi va biz kechki ovqat qilamiz."
 ],
 "e": [
  "My name is Nodira. Today is a day off and nobody is at home.",
  "Alisher is at a friend's, and Mum and Dad are at Grandmother's.",
  "It is quiet at home. Silence. Nobody is calling and nobody is knocking.",
  "I cannot hear anything and I am not hurrying anywhere: I am reading a book and drinking tea.",
  "I am not going anywhere because it is raining outside.",
  "But I am not bored.",
  "In the evening everyone will be at home and we will have dinner."
 ]
};
LESSON.models=[
 {
  "ru": "Никто' не пришёл. Я никого' не ви'жу. Я ничего' не зна'ю. Мы нигде' не бы'ли. Он никогда' не звони'т.",
  "uz": "Hech kim kelmadi. Men hech kimni koʻrmayapman. Men hech narsani bilmayman. Biz hech qayerda boʻlmadik. U hech qachon qoʻngʻiroq qilmaydi. Rus tilida «не» feʼl oldida turadi: hech kim + не + feʼl.",
  "en": "Nobody came. I do not see anyone. I do not know anything. We have not been anywhere. He never calls. In Russian there are two negative words: the «ни-» word and «не» before the verb."
 },
 {
  "ru": "До'ма никого' нет. В су'мке ничего' нет. Нигде' нет ключа'. Вчера' до'ма никого' не бы'ло.",
  "uz": "Uyda hech kim yoʻq. Sumkada hech narsa yoʻq. Hech qayerda kalit yoʻq. Kecha uyda hech kim yoʻq edi. Bu yerda «не» yoʻq: «нет» oʻzi inkor. Oʻtgan zamonda: не бы'ло.",
  "en": "Nobody is at home. There is nothing in the bag. There is no key anywhere. Yesterday nobody was at home. There is no «не» here: «нет» is already the negative. In the past: не бы'ло."
 },
 {
  "ru": "Кто звони'л? — Никто'. Что ты купи'л? — Ничего'. Куда' ты идёшь? — Никуда'.",
  "uz": "Kim qoʻngʻiroq qildi? — Hech kim. Nima sotib oldingiz? — Hech narsa. Qayerga ketyapsiz? — Hech qayerga. Feʼl aytilmasa, «не» ham kerak emas.",
  "en": "Who called? — Nobody. What did you buy? — Nothing. Where are you going? — Nowhere. With a short answer there is no verb and no «не»."
 }
];
