// Данные урока B1-1.2 «Прилагательные и местоимения в падежах» (модуль B1-1 «Падежи: система»): диалоги, ситуации, текст «Моя семья и мои друзья», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-13.3 и слова этого урока; новые здесь — формы мой/твой/свой/наш/ваш, этот/тот/весь/который (все падежи) и согласование прилагательного (модели «новый» из A2-10.1).
// Единая формула модуля (дословно в теории): «Кто́? Кого́? Кому́? Кем? О ком? — шесть падежей. Мой, э́тот, весь, все меняются, как существи́тельное. Двадцать, пятьдеся́т, сто тоже склоняются.»
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка, филология), Алишер 12 (брат Нодиры), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Ташкент, учительница английского). Безымянный: администратор (на «вы» с Кейт).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. В университете",
  "l": [
   ["Ахма'д: ","Привет, Нодира! Мой ноутбук дома. Одолжи мне, пожалуйста, свой ноутбук.","Salom, Nodira! Mening noutbukim uyda. Iltimos, menga oʻz noutbukingni qarzga ber.","Hi, Nodira! My laptop is at home. Please lend me your laptop."],
   ["Ноди'ра: ","Привет! Хорошо, но я пользуюсь этим ноутбуком каждый день. Верни его вечером.","Salom! Yaxshi, lekin men bu noutbukdan har kuni foydalanaman. Uni kechqurun qaytarib ber.","Hi! OK, but I use this laptop every day. Give it back in the evening."],
   ["Ахма'д: ","Конечно. Я верну ноутбук после лекции.","Albatta. Men noutbukni maʼruzadan keyin qaytaraman.","Of course. I will give the laptop back after the lecture."],
   ["Ноди'ра: ","Все мои бумаги в этой папке. Их не нужно открывать.","Mening barcha qogʻozlarim shu papkada. Ularni ochish shart emas.","All my papers are in this folder. You do not need to open them."],
   ["Ахма'д: ","Хорошо. Спасибо тебе!","Yaxshi. Rahmat senga!","OK. Thank you!"]
  ]
 },
 {
  "t": "Диалог 2. В кабинете",
  "l": [
   ["Кейт: ","Здравствуйте! Я ищу мои бумаги.","Assalomu alaykum! Men qogʻozlarimni qidiryapman.","Hello! I am looking for my papers."],
   ["Администра'тор: ","Здравствуйте, Кейт. Ваши бумаги в вашей папке. Это в нашем кабинете, на втором этаже. Лифт там.","Assalomu alaykum, Keyt. Sizning qogʻozlaringiz sizning papkangizda. Bu bizning xonamizda, ikkinchi qavatda. Lift oʻsha yerda.","Hello, Kate. Your papers are in your folder. It is in our office, on the second floor. The lift is there."],
   ["Кейт: ","Спасибо. А кого мне спросить?","Rahmat. Kimdan soʻrashim kerak?","Thank you. And whom should I ask?"],
   ["Администра'тор: ","Спросите нашего нового секретаря. Он знает всех учителей.","Bizning yangi kotibimizdan soʻrang. U barcha oʻqituvchilarni biladi.","Ask our new secretary. He knows all the teachers."],
   ["Кейт: ","Большое спасибо! Я иду к вашему новому секретарю.","Katta rahmat! Men sizning yangi kotibingiz oldiga ketyapman.","Thank you very much! I am going to your new secretary."]
  ]
 },
 {
  "t": "Диалог 3. Дома",
  "l": [
   ["Алише'р: ","Нодира, ты звонила нашей бабушке?","Nodira, sen buvimizga qoʻngʻiroq qildingmi?","Nodira, did you call our grandmother?"],
   ["Ноди'ра: ","Да, звонила. Она спрашивает о тебе и о твоих друзьях.","Ha, qildim. U sen haqingda va doʻstlaring haqida soʻrayapti.","Yes, I did. She is asking about you and about your friends."],
   ["Алише'р: ","Я скучаю по нашей бабушке и по нашему дедушке.","Men buvimizni va bobomizni sogʻinaman.","I miss our grandmother and our grandfather."],
   ["Ноди'ра: ","Мы пойдём к нашей бабушке и к нашему дедушке в субботу.","Shanba kuni biz buvimizning va bobomizning oldiga boramiz.","We will go to our grandmother and our grandfather on Saturday."],
   ["Алише'р: ","Очень хорошо! Можно мне взять с собой моих друзей?","Juda yaxshi! Doʻstlarimni oʻzim bilan olib borsam boʻladimi?","Very good! Can I take my friends with me?"],
   ["Ноди'ра: ","Можно. Но сначала спроси нашу маму.","Boʻladi. Lekin avval onamizdan soʻra.","You can. But first ask our mother."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Мой, твой, наш, ваш: кого? кому? о ком?",
  "l": [
   ["Это мой брат. Я вижу моего брата. Я звоню моему брату. Я иду с моим братом. Я думаю о моём брате.","Bu mening ukam. Men ukamni koʻryapman. Men ukamga qoʻngʻiroq qilaman. Men ukam bilan ketyapman. Men ukam haqida oʻylayman.","This is my brother. I see my brother. I call my brother. I go with my brother. I think about my brother."],
   ["Нодира видит свою подругу. Она звонит своей бабушке. Она думает о своих друзьях.","Nodira dugonasini koʻradi. U buvisiga qoʻngʻiroq qiladi. U doʻstlari haqida oʻylaydi.","Nodira sees her friend. She calls her grandmother. She thinks about her friends."]
  ]
 },
 {
  "t": "Этот, тот, весь, который",
  "l": [
   ["Этот дом старый, а тот дом новый. Я живу в этом доме. Я часто думаю об этом доме.","Bu uy eski, anavi uy esa yangi. Men shu uyda yashayman. Men tez-tez shu uy haqida oʻylayman.","This house is old and that house is new. I live in this house. I often think about this house."],
   ["Я знаю всех людей, которые живут в этом доме. Это люди, о которых я говорю.","Men shu uyda yashaydigan barcha odamlarni bilaman. Bular men gapirayotgan odamlar.","I know all the people who live in this house. These are the people I am talking about."]
  ]
 },
 {
  "t": "Новый, хороший + существительное",
  "l": [
   ["Это наш новый секретарь. Я звоню нашему новому секретарю. Я говорю о нашем новом секретаре.","Bu bizning yangi kotibimiz. Men bizning yangi kotibimizga qoʻngʻiroq qilaman. Men bizning yangi kotibimiz haqida gapiraman.","This is our new secretary. I call our new secretary. I speak about our new secretary."],
   ["У моей хорошей подруги большая семья. Я часто звоню моей хорошей подруге.","Mening yaxshi dugonamning oilasi katta. Men yaxshi dugonamga tez-tez qoʻngʻiroq qilaman.","My good friend has a big family. I often call my good friend."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Моя семья и мои друзья»",
 "s": [
  "Меня зовут Нодира. Я студентка и живу в Самарканде.",
  "Моя семья тоже в Самарканде: мама, папа и мой брат Алишер.",
  "Алишер ещё школьник. Он любит футбол и часто играет со своими друзьями.",
  "Моя бабушка и мой дедушка тоже живут в Самарканде.",
  "Я часто звоню нашей бабушке и нашему дедушке.",
  "Мой лучший друг — Ахмад. Он тоже студент.",
  "Мы часто гуляем в парке около моего университета.",
  "Я думаю о своих друзьях и о своей семье каждый день.",
  "Все мои друзья добрые и весёлые.",
  "Этот университет большой и старый. Это университет, в котором я учусь.",
  "Я люблю свою группу и всех своих учителей.",
  "Моя жизнь интересная, и я очень довольна."
 ],
 "u": [
  "Mening ismim Nodira. Men talabaman va Samarqandda yashayman.",
  "Mening oilam ham Samarqandda: onam, otam va ukam Alisher.",
  "Alisher hali maktab oʻquvchisi. U futbolni yaxshi koʻradi va tez-tez oʻz doʻstlari bilan oʻynaydi.",
  "Buvim va bobom ham Samarqandda yashaydi.",
  "Men buvimizga va bobomizga tez-tez qoʻngʻiroq qilaman.",
  "Mening eng yaxshi doʻstim — Ahmad. U ham talaba.",
  "Biz universitetim yaqinidagi bogʻda tez-tez sayr qilamiz.",
  "Men har kuni oʻz doʻstlarim va oilam haqida oʻylayman.",
  "Mening barcha doʻstlarim mehribon va quvnoq.",
  "Bu universitet katta va eski. Bu men oʻqiydigan universitet.",
  "Men oʻz guruhimni va barcha oʻqituvchilarimni yaxshi koʻraman.",
  "Hayotim qiziqarli va men juda mamnunman."
 ],
 "e": [
  "My name is Nodira. I am a student and I live in Samarkand.",
  "My family is in Samarkand too: my mother, my father and my brother Alisher.",
  "Alisher is still a schoolboy. He loves football and often plays with his friends.",
  "My grandmother and my grandfather also live in Samarkand.",
  "I often call our grandmother and our grandfather.",
  "My best friend is Ahmad. He is a student too.",
  "We often walk in the park near my university.",
  "I think about my friends and my family every day.",
  "All my friends are kind and cheerful.",
  "This university is big and old. It is the university where I study.",
  "I love my group and all my teachers.",
  "My life is interesting and I am very satisfied."
 ]
};
LESSON.models=[
 {
  "ru": "Это мой друг. Я вижу моего друга. Нет моего друга. Я звоню моему другу. Я иду с моим другом. Я думаю о моём друге.",
  "uz": "Bu mening doʻstim. Men doʻstimni koʻryapman. Doʻstim yoʻq. Men doʻstimga qoʻngʻiroq qilaman. Men doʻstim bilan ketyapman. Men doʻstim haqida oʻylayman.",
  "en": "This is my friend. I see my friend. My friend is not here. I call my friend. I go with my friend. I think about my friend."
 },
 {
  "ru": "Это мои новые друзья. Я вижу моих новых друзей. Нет моих новых друзей. Я звоню моим новым друзьям. Я иду с моими новыми друзьями. Я думаю о моих новых друзьях.",
  "uz": "Bular mening yangi doʻstlarim. Men yangi doʻstlarimni koʻryapman. Yangi doʻstlarim yoʻq. Men yangi doʻstlarimga qoʻngʻiroq qilaman. Men yangi doʻstlarim bilan ketyapman. Men yangi doʻstlarim haqida oʻylayman.",
  "en": "These are my new friends. I see my new friends. My new friends are not here. I call my new friends. I go with my new friends. I think about my new friends."
 }
];
