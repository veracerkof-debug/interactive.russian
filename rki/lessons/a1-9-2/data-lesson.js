// Данные урока A1-9.2 «У меня нет»: диалоги, ситуации, образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-8.4 и слова этого урока. Родительный падеж — только после «нет» и по единой формуле модуля; дательный, творительный, будущее время, «не было» не вводятся.
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд, друзья; Ахмад в гостях — чай и хлеб гостю, «Marhamat!» — «Rahmat!», uzbek.md разд. 12 «ДА»), Кейт 24 (Ташкент, учительница; магазин), Алишер 12 (Самарканд, брат Нодиры), Анна 15 (Ташкент, школьница; образец). Продавец и покупатель — безымянные.
// «Нет» у героев — только на сейчас и про вещи «в сумке» (ручка, ключ, билет, словарь); семья и телефон героям в «нет» не даются.
LESSON.dlg=[
 {
  "t": "Диалог 1. Ахмад в гостях у Нодиры (Самарканд)",
  "l": [
   ["Нодира: ","Привет, Ахмад! Вот чай и хлеб. Пожалуйста!","Salom, Ahmad! Mana choy va non. Marhamat!","Hi, Ahmad! Here are tea and bread. Please!"],
   ["Ахмад: ","Спасибо, Нодира! А у вас есть сок?","Rahmat, Nodira! Sizlarda sharbat bormi?","Thank you, Nodira! Do you have juice?"],
   ["Нодира: ","Нет, у нас нет сока. Но есть вода.","Yoʻq, bizda sharbat yoʻq. Lekin suv bor.","No, we have no juice. But there is water."],
   ["Ахмад: ","Хорошо, вода. Спасибо!","Yaxshi, suv. Rahmat!","Good, water. Thank you!"]
  ]
 },
 {
  "t": "Диалог 2. Кейт в магазине (Ташкент)",
  "l": [
   ["Кейт: ","Извините, у вас есть вода?","Kechirasiz, sizda suv bormi?","Excuse me, do you have water?"],
   ["Продавец: ","Да, есть. Вот вода.","Ha, bor. Mana suv.","Yes, we do. Here is water."],
   ["Кейт: ","Спасибо. А сахар у вас есть?","Rahmat. Shakar-chi, sizda bormi?","Thanks. And do you have sugar?"],
   ["Продавец: ","Извините, у нас нет сахара.","Kechirasiz, bizda shakar yoʻq.","Sorry, we have no sugar."],
   ["Кейт: ","Хорошо. Спасибо!","Yaxshi. Rahmat!","Good. Thank you!"]
  ]
 },
 {
  "t": "Диалог 3. Алишер и Нодира дома (Самарканд)",
  "l": [
   ["Алишер: ","Нодира, у тебя есть ручка?","Nodira, senda ruchka bormi?","Nodira, do you have a pen?"],
   ["Нодира: ","Нет, у меня нет ручки. А у тебя?","Yoʻq, menda ruchka yoʻq. Senda-chi?","No, I have no pen. And you?"],
   ["Алишер: ","У меня тоже нет ручки. Но у мамы есть!","Menda ham ruchka yoʻq. Lekin onamda bor!","I have no pen either. But Mum has one!"],
   ["Нодира: ","Хорошо!","Yaxshi!","Good!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "У меня есть — у меня нет",
  "l": [
   ["— У тебя есть книга? — Да, у меня есть книга. — А ручка? — Нет, у меня нет ручки.","— Senda kitob bormi? — Ha, menda kitob bor. — Ruchka-chi? — Yoʻq, menda ruchka yoʻq.","— Do you have a book? — Yes, I have a book. — And a pen? — No, I have no pen."],
   ["У меня есть стол. У меня нет стола. У меня есть окно. У меня нет окна.","Menda stol bor. Menda stol yoʻq. Menda deraza bor. Menda deraza yoʻq.","I have a table. I have no table. I have a window. I have no window."],
   ["Есть книга. Нет книги. Есть брат. Нет брата.","Kitob bor. Kitob yoʻq. Aka bor. Aka yoʻq.","There is a book. There is no book. There is a brother. There is no brother."]
  ]
 },
 {
  "t": "У кого?",
  "l": [
   ["У меня нет ручки. У тебя нет ручки. У него нет ручки. У неё нет ручки.","Menda ruchka yoʻq. Senda ruchka yoʻq. Unda (erkak) ruchka yoʻq. Unda (ayol) ruchka yoʻq.","I have no pen. You have no pen. He has no pen. She has no pen."],
   ["У нас нет чая. У вас нет чая. У них нет чая.","Bizda choy yoʻq. Sizda choy yoʻq. Ularda choy yoʻq.","We have no tea. You have no tea. They have no tea."],
   ["У мамы нет времени. У Нодиры нет ручки.","Onamda vaqt yoʻq. Nodirada ruchka yoʻq.","Mum has no time. Nodira has no pen."]
  ]
 },
 {
  "t": "В магазине и в аптеке",
  "l": [
   ["В магазине есть хлеб. В аптеке нет хлеба.","Doʻkonda non bor. Dorixonada non yoʻq.","There is bread in the shop. There is no bread in the pharmacy."],
   ["— У вас есть чай? — Да, есть. — А сок? — Извините, у нас нет сока.","— Sizda choy bormi? — Ha, bor. — Sharbat-chi? — Kechirasiz, bizda sharbat yoʻq.","— Do you have tea? — Yes. — And juice? — Sorry, we have no juice."],
   ["У меня нет времени. У меня нет денег.","Menda vaqt yoʻq. Menda pul yoʻq.","I have no time. I have no money."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «У нас гость»",
 "s": [
  "Меня зовут Нодира. Я живу в Самарканде.",
  "Сегодня у нас гость. Это Ахмад.",
  "Мы говорим: «Вот чай и хлеб. Пожалуйста!»",
  "Ахмад говорит: «Спасибо! А у вас есть сок?»",
  "У нас нет сока. Но у нас есть вода.",
  "Ахмад говорит: «Хорошо!»"
 ],
 "u": [
  "Mening ismim Nodira. Men Samarqandda yashayman.",
  "Bugun bizda mehmon bor. Bu Ahmad.",
  "Biz aytamiz: «Mana choy va non. Marhamat!»",
  "Ahmad aytadi: «Rahmat! Sizlarda sharbat bormi?»",
  "Bizda sharbat yoʻq. Lekin suv bor.",
  "Ahmad aytadi: «Yaxshi!»"
 ],
 "e": [
  "My name is Nodira. I live in Samarkand.",
  "Today we have a guest. It is Ahmad.",
  "We say: «Here are tea and bread. Please!»",
  "Ahmad says: «Thank you! Do you have juice?»",
  "We have no juice. But we have water.",
  "Ahmad says: «Good!»"
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Нодира. У меня есть книга и словарь. Но у меня нет ручки и нет ключа. У тебя есть ручка?",
  "uz": "Mening ismim Nodira. Menda kitob va lugʻat bor. Lekin menda ruchka yoʻq va kalit yoʻq. Senda ruchka bormi?",
  "en": "My name is Nodira. I have a book and a dictionary. But I have no pen and no key. Do you have a pen?"
 },
 {
  "ru": "Меня зовут Кейт. Я в магазине. У меня есть сумка и телефон. У меня нет хлеба и нет воды. Но в магазине есть хлеб и вода!",
  "uz": "Mening ismim Keyt. Men doʻkondaman. Menda sumka va telefon bor. Menda non yoʻq va suv yoʻq. Lekin doʻkonda non va suv bor!",
  "en": "My name is Kate. I am in the shop. I have a bag and a phone. I have no bread and no water. But in the shop there are bread and water!"
 },
 {
  "ru": "Меня зовут Анна. Я в школе. У меня есть книга и тетрадь. Но у меня нет ручки. Нет словаря. У тебя есть ручка?",
  "uz": "Mening ismim Anna. Men maktabdaman. Menda kitob va daftar bor. Lekin menda ruchka yoʻq. Lugʻat yoʻq. Senda ruchka bormi?",
  "en": "My name is Anna. I am at school. I have a book and a notebook. But I have no pen. No dictionary. Do you have a pen?"
 }
];
