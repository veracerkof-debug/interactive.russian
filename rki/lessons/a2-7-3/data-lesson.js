// Данные урока A2-7.3 «Кем работать? Кем быть?» (модуль A2-7 «С кем? Чем?»): диалоги, ситуации, текст «Моя семья», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-6.5 и слова этого урока. Единая формула модуля (дословно в теории): «С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.»
// Здесь только творительный падеж единственного числа названий профессий после «работать, быть, стать» (кем?): врачом, учителем, инженером, студентом, водителем, поваром, продавцом, официантом, гидом, садоводом; медсестрой, учительницей, студенткой. Множественное число, «с + твор.» (совместность), «чем?» (инструмент), предлоги места — НЕ здесь (другие уроки модуля).
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка, будущая учительница), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент), Анна 15 (Ташкент, школьница; мама Елена — врач, папа Сергей — инженер), Кейт 24 (Ташкент, учительница английского); Рустам (папа Нодиры, учитель математики), Дилфуза (мама Нодиры, учительница начальных классов), Лариса (врач), Абдулла (дедушка, раньше садовод). Безымянные: гид, мой друг, моя сестра, официант.
// Колорит: самаркандский двор и чай у дедушки Абдуллы [А, geroi.md]; экскурсия по городу (гид — на «вы»).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. Кем быть?",
  "l": [
   ["Алише'р: ","Нодира, кем ты будешь?","Nodira, sen kim boʻlasan?","Nodira, what will you be?"],
   ["Ноди'ра: ","Я буду учительницей. Сейчас я студентка.","Men oʻqituvchi boʻlaman. Hozir men talabaman.","I will be a teacher. Now I am a student."],
   ["Алише'р: ","А мама кем работает?","Onam-chi, kim boʻlib ishlaydi?","And what does mother work as?"],
   ["Ноди'ра: ","Мама работает учительницей. И папа работает учителем.","Onam oʻqituvchi boʻlib ishlaydi. Dadam ham oʻqituvchi boʻlib ishlaydi.","Mother works as a teacher. And father works as a teacher too."],
   ["Алише'р: ","А кем буду я?","Men-chi, men kim boʻlaman?","And what will I be?"],
   ["Ноди'ра: ","Кем ты хочешь быть?","Sen kim boʻlmoqchisan?","What do you want to be?"],
   ["Алише'р: ","Я пока не знаю.","Men hozircha bilmayman.","I do not know yet."]
  ]
 },
 {
  "t": "Диалог 2. На экскурсии",
  "l": [
   ["Ахма'д: ","Скажите, пожалуйста, вы гид?","Ayting-chi, iltimos, siz gidmisiz?","Tell me, please, are you a guide?"],
   ["Гид: ","Да, я гид. Я работаю гидом.","Ha, men gidman. Men gid boʻlib ishlayman.","Yes, I am a guide. I work as a guide."],
   ["Ахма'д: ","Вы давно работаете гидом?","Siz anchadan beri gid boʻlib ishlaysiz?","Have you worked as a guide for long?"],
   ["Гид: ","Нет. Раньше я был водителем.","Yoʻq. Ilgari men haydovchi edim.","No. Before, I was a driver."],
   ["Ахма'д: ","Это интересно!","Bu qiziq!","That is interesting!"],
   ["Гид: ","Да. А вы кто?","Ha. Siz-chi, siz kimsiz?","Yes. And who are you?"],
   ["Ахма'д: ","Я студент.","Men talabaman.","I am a student."]
  ]
 },
 {
  "t": "Диалог 3. Письмо",
  "l": [
   ["Ноди'ра: ","Анна, кем работают твои родители?","Anna, ota-onang kim boʻlib ishlaydi?","Anna, what do your parents work as?"],
   ["А'нна: ","Мама работает врачом, а папа — инженером.","Onam shifokor boʻlib, dadam esa muhandis boʻlib ishlaydi.","Mother works as a doctor, and father as an engineer."],
   ["Ноди'ра: ","Хорошо! А ты кем хочешь быть?","Yaxshi! Sen-chi, kim boʻlmoqchisan?","Good! And what do you want to be?"],
   ["А'нна: ","Я ещё не знаю. Я люблю рисовать и танцевать.","Men hali bilmayman. Men rasm chizishni va raqsga tushishni yaxshi koʻraman.","I do not know yet. I like to draw and to dance."],
   ["Ноди'ра: ","Это тоже хорошо!","Bu ham yaxshi!","That is good too!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Кем работает?",
  "l": [
   ["Лариса работает врачом. Сергей работает инженером. Кейт работает учительницей.","Larisa shifokor boʻlib ishlaydi. Sergey muhandis boʻlib ishlaydi. Keyt oʻqituvchi boʻlib ishlaydi.","Larisa works as a doctor. Sergey works as an engineer. Kate works as a teacher."],
   ["В кафе работает повар. Он работает поваром. В больнице работает медсестра. Она работает медсестрой.","Kafeda oshpaz ishlaydi. U oshpaz boʻlib ishlaydi. Kasalxonada hamshira ishlaydi. U hamshira boʻlib ishlaydi.","A cook works in the café. He works as a cook. A nurse works in the hospital. She works as a nurse."]
  ]
 },
 {
  "t": "Раньше, сейчас, потом",
  "l": [
   ["Нодира сейчас студентка. Потом она будет учительницей. Она хочет стать учительницей.","Nodira hozir talaba. Keyin u oʻqituvchi boʻladi. U oʻqituvchi boʻlmoqchi.","Nodira is a student now. Later she will be a teacher. She wants to become a teacher."],
   ["Дедушка Абдулла раньше был садоводом. Мой друг раньше был поваром. Сейчас он работает водителем.","Bobo Abdulla ilgari bogʻbon edi. Doʻstim ilgari oshpaz edi. Hozir u haydovchi boʻlib ishlaydi.","Grandfather Abdulla was a gardener before. My friend was a cook before. Now he works as a driver."]
  ]
 },
 {
  "t": "Кем ты хочешь быть?",
  "l": [
   ["— Кем ты хочешь быть? — Я хочу быть врачом. — Кем он хочет стать? — Он хочет стать инженером.","— Sen kim boʻlmoqchisan? — Men shifokor boʻlmoqchiman. — U kim boʻlmoqchi? — U muhandis boʻlmoqchi.","— What do you want to be? — I want to be a doctor. — What does he want to become? — He wants to become an engineer."],
   ["Он стал инженером. Она стала медсестрой. Моя мечта — стать гидом.","U muhandis boʻldi. U hamshira boʻldi. Mening orzuim — gid boʻlish.","He became an engineer. She became a nurse. My dream is to become a guide."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Моя семья»",
 "s": [
  "Меня зовут Нодира. Я студентка.",
  "Я хочу стать учительницей.",
  "Мама работает учительницей. Папа работает учителем.",
  "Дедушка Абдулла раньше был садоводом.",
  "Сейчас он дома. Он любит чай.",
  "Алишер — школьник. Кем он будет? Он пока не знает."
 ],
 "u": [
  "Mening ismim Nodira. Men talabaman.",
  "Men oʻqituvchi boʻlmoqchiman.",
  "Onam oʻqituvchi boʻlib ishlaydi. Dadam ham oʻqituvchi boʻlib ishlaydi.",
  "Bobom Abdulla ilgari bogʻbon edi.",
  "Hozir u uyda. U choyni yaxshi koʻradi.",
  "Alisher — maktab oʻquvchisi. U kim boʻlar ekan? U hozircha bilmaydi."
 ],
 "e": [
  "My name is Nodira. I am a student.",
  "I want to become a teacher.",
  "Mother works as a teacher. Father works as a teacher.",
  "Grandfather Abdulla used to be a gardener.",
  "Now he is at home. He likes tea.",
  "Alisher is a schoolboy. What will he be? He does not know yet."
 ]
};
LESSON.models=[
 {
  "ru": "Врач — врачом: Лариса работает врачом. Учитель — учителем: Папа работает учителем.",
  "uz": "Shifokor — shifokor boʻlib: Larisa shifokor boʻlib ishlaydi. Oʻqituvchi — oʻqituvchi boʻlib: Dadam oʻqituvchi boʻlib ishlaydi.",
  "en": "A doctor — as a doctor: Larisa works as a doctor. A teacher — as a teacher: Father works as a teacher."
 },
 {
  "ru": "Раньше он был водителем. Потом он будет гидом. Сейчас он студент.",
  "uz": "Ilgari u haydovchi edi. Keyin u gid boʻladi. Hozir u talaba.",
  "en": "Before, he was a driver. Later he will be a guide. Now he is a student."
 },
 {
  "ru": "Медсестра — медсестрой: Она хочет стать медсестрой. Он стал инженером.",
  "uz": "Hamshira — hamshira boʻlib: U hamshira boʻlmoqchi. U muhandis boʻldi.",
  "en": "A nurse — as a nurse: She wants to become a nurse. He became an engineer."
 }
];
