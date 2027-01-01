// Данные урока B1-2.4 «Управление глагола» (модуль B1-2 «Предлоги и значения падежей»): диалоги, ситуации, текст «Чем увлекаются друзья», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … B1-1.5 и слова этого урока; глаголы с падежом — только готовые модели урока (интересоваться, заниматься, увлекаться, гордиться + творительный; зависеть от, бояться + родительный; помогать + дательный; нуждаться в, думать о + предложный); формы существительных — из таблицы «Слова для моделей» (спорт, музыка, фотография, помощь, друг, сын, родители) и B1-1.1–1.3. Единая формула модуля (дословно в теории): «Где́? Куда́? Отку́да? — в, на, из, с, у, к, от. Когда́? — че́рез, за, до, по́сле. Почему́? — из-за́, благодаря́, для.»
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд; друзья, учатся в разных вузах), Кейт 24 (Ташкент, учительница английского), Реза Карими 34 (переводчик), Алишер 12 (брат Нодиры, Самарканд). Безымянный: клиент. Дети в деловых сценах не участвуют.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. В кафе",
  "l": [
   ["Кейт: ","Ахмад, чем ты интересуешься?","Ahmad, sen nimaga qiziqasan?","Ahmad, what are you interested in?"],
   ["Ахма'д: ","Я интересуюсь фотографией. Я часто фотографирую город.","Men suratga olishga qiziqaman. Men shaharni tez-tez suratga olaman.","I am interested in photography. I often photograph the city."],
   ["Кейт: ","Я тоже увлекаюсь фотографией! А чем занимается Нодира?","Men ham suratga olishga ishqibozman! Nodira esa nima bilan shugʻullanadi?","I am keen on photography too! And what does Nodira do?"],
   ["Ахма'д: ","Нодира интересуется литературой. Она много читает и рисует дома.","Nodira adabiyotga qiziqadi. U koʻp oʻqiydi va uyda rasm chizadi.","Nodira is interested in literature. She reads a lot and draws at home."],
   ["Кейт: ","Ты гордишься Нодирой?","Sen Nodira bilan faxrlanasanmi?","Are you proud of Nodira?"],
   ["Ахма'д: ","Да, я горжусь Нодирой. Она очень хорошо учится.","Ha, men Nodira bilan faxrlanaman. U juda yaxshi oʻqiydi.","Yes, I am proud of Nodira. She studies very well."]
  ]
 },
 {
  "t": "Диалог 2. Перевод документа",
  "l": [
   ["Клие'нт: ","Здравствуйте! Я нуждаюсь в вашей помощи. Мне нужен перевод документа.","Assalomu alaykum! Menga sizning yordamingiz kerak. Menga hujjat tarjimasi kerak.","Hello! I need your help. I need a translation of a document."],
   ["Ре'за: ","Здравствуйте! Когда нужен перевод?","Assalomu alaykum! Tarjima qachon kerak?","Hello! When do you need the translation?"],
   ["Клие'нт: ","В пятницу. Это возможно?","Juma kuni. Bu mumkinmi?","On Friday. Is it possible?"],
   ["Ре'за: ","Всё зависит от документа. Покажите документ, пожалуйста.","Hammasi hujjatga bogʻliq. Hujjatni koʻrsating, iltimos.","Everything depends on the document. Please show the document."],
   ["Клие'нт: ","Вот он. Директор ждёт перевод.","Mana u. Direktor tarjimani kutyapti.","Here it is. The director is waiting for the translation."],
   ["Ре'за: ","Документ маленький. Перевод будет в четверг. Я помогу вам.","Hujjat kichkina. Tarjima payshanba kuni tayyor boʻladi. Men sizga yordam beraman.","The document is small. The translation will be ready on Thursday. I will help you."]
  ]
 },
 {
  "t": "Диалог 3. Экзамен",
  "l": [
   ["Али'шер: ","Нодира, я боюсь экзамена.","Nodira, men imtihondan qoʻrqaman.","Nodira, I am afraid of the exam."],
   ["Ноди'ра: ","Почему? Ты хорошо занимаешься.","Nega? Sen yaxshi shugʻullanasan.","Why? You study well."],
   ["Али'шер: ","Я занимаюсь футболом каждый день, а уроками мало.","Men har kuni futbol bilan shugʻullanaman, darslar bilan esa oz.","I do football every day, but I do few lessons."],
   ["Ноди'ра: ","Тогда результат зависит от тебя. Я буду помогать тебе.","Unda natija senga bogʻliq. Men senga yordam beraman.","Then the result depends on you. I will help you."],
   ["Али'шер: ","Спасибо! Я нуждаюсь в твоей поддержке.","Rahmat! Menga sening qoʻllab-quvvatlashing kerak.","Thanks! I need your support."],
   ["Ноди'ра: ","Мама и папа гордятся тобой, а я буду думать о тебе.","Ona va dada sen bilan faxrlanadi, men esa sen haqingda oʻylayman.","Mum and dad are proud of you, and I will think about you."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Чем? Кем? — спорт, музыка, друзья",
  "l": [
   ["Нодира интересуется литературой. Она увлекается музыкой и рисует дома.","Nodira adabiyotga qiziqadi. U musiqaga ishqiboz va uyda rasm chizadi.","Nodira is interested in literature. She is keen on music and draws at home."],
   ["Алишер занимается футболом. Родители гордятся сыном и дочерью.","Alisher futbol bilan shugʻullanadi. Ota-ona oʻgʻli va qizi bilan faxrlanadi.","Alisher plays football. The parents are proud of their son and daughter."]
  ]
 },
 {
  "t": "От чего? Чего? — зависеть, бояться",
  "l": [
   ["Результат зависит от работы. Поездка зависит от погоды.","Natija ishga bogʻliq. Safar ob-havoga bogʻliq.","The result depends on the work. The trip depends on the weather."],
   ["Ребёнок боится темноты и собаки. Алишер боится экзамена.","Bola qorongʻilikdan va itdan qoʻrqadi. Alisher imtihondan qoʻrqadi.","The child is afraid of the dark and of the dog. Alisher is afraid of the exam."]
  ]
 },
 {
  "t": "Кому? В чём? О ком? — помогать, нуждаться, думать",
  "l": [
   ["Нодира помогает брату. Друзья помогают Ахмаду.","Nodira akasiga yordam beradi. Doʻstlar Ahmadga yordam beradi.","Nodira helps her brother. The friends help Ahmad."],
   ["Ахмад нуждается в поддержке. Мама думает о детях и о семье.","Ahmad qoʻllab-quvvatlashga muhtoj. Ona bolalari va oilasi haqida oʻylaydi.","Ahmad needs support. The mother thinks about the children and about the family."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Чем увлекаются друзья»",
 "s": [
  "Нодира, Ахмад и Кейт — друзья.",
  "Нодира увлекается литературой и рисует дома.",
  "Ахмад интересуется фотографией и часто фотографирует город.",
  "Кейт работает в школе и вечером занимается музыкой.",
  "В среду у Ахмада экзамен, и он боится экзамена.",
  "Результат зависит от его работы, но Ахмад нуждается в поддержке.",
  "Нодира помогает ему и читает с ним конспект.",
  "Кейт тоже помогает Ахмаду: она даёт ему совет.",
  "В пятницу Ахмад звонит друзьям и говорит: «Результат хороший!»",
  "Друзья гордятся Ахмадом."
 ],
 "u": [
  "Nodira, Ahmad va Keyt — doʻstlar.",
  "Nodira adabiyotga ishqiboz va uyda rasm chizadi.",
  "Ahmad suratga olishga qiziqadi va shaharni tez-tez suratga oladi.",
  "Keyt maktabda ishlaydi va kechqurun musiqa bilan shugʻullanadi.",
  "Chorshanba kuni Ahmadning imtihoni bor va u imtihondan qoʻrqadi.",
  "Natija uning ishiga bogʻliq, lekin Ahmadga qoʻllab-quvvatlash kerak.",
  "Nodira unga yordam beradi va u bilan konspektni oʻqiydi.",
  "Keyt ham Ahmadga yordam beradi: u unga maslahat beradi.",
  "Juma kuni Ahmad doʻstlariga qoʻngʻiroq qiladi va aytadi: «Natija yaxshi!»",
  "Doʻstlar Ahmad bilan faxrlanadi."
 ],
 "e": [
  "Nodira, Ahmad and Kate are friends.",
  "Nodira is keen on literature and draws at home.",
  "Ahmad is interested in photography and often photographs the city.",
  "Kate works at a school and studies music in the evening.",
  "On Wednesday Ahmad has an exam, and he is afraid of it.",
  "The result depends on his work, but Ahmad needs support.",
  "Nodira helps him and reads the notes with him.",
  "Kate helps Ahmad too: she gives him advice.",
  "On Friday Ahmad calls his friends and says: «The result is good!»",
  "The friends are proud of Ahmad."
 ]
};
LESSON.models=[
 {
  "ru": "Я интересуюсь спортом. Он занимается музыкой. Она увлекается фотографией. Мы гордимся сыном.",
  "uz": "Men sportga qiziqaman. U musiqa bilan shugʻullanadi. U suratga olishga ishqiboz. Biz oʻgʻlimiz bilan faxrlanamiz.",
  "en": "I am interested in sport. He studies music. She is keen on photography. We are proud of our son."
 },
 {
  "ru": "Результат зависит от погоды. Я боюсь темноты. Я помогаю другу. Он нуждается в помощи. Я думаю о семье.",
  "uz": "Natija ob-havoga bogʻliq. Men qorongʻilikdan qoʻrqaman. Men doʻstimga yordam beraman. U yordamga muhtoj. Men oilam haqida oʻylayman.",
  "en": "The result depends on the weather. I am afraid of the dark. I help a friend. He needs help. I think about my family."
 }
];
