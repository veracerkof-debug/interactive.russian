// Данные урока A2-10.4 «Должен, рад, нужен: описание людей» (итог модуля A2-10 «Какой? Лучше?»): диалоги, ситуации, текст «Моя семья», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-9.7 и слова этого урока; сравнение и «самый» даны готовыми моделями («из модуля»). Единая формула модуля (дословно в теории): «Како́й? — но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше — сравне́ние. Са́мый большо́й — пе́рвый.»
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд; спокойная, внимательная; длинные тёмные волосы), Алишер 12 (её брат, зовёт сестру «opa»; шумный; короткие тёмные волосы), Анна 15 (Ташкент; светлые волосы; семья: мама Елена — врач, строгая и внимательная; папа Сергей — инженер, спокойный; брат Саша 5 лет), Реза 34 (Ташкент, переводчик; вежливый). Безымянные: продавец, друг Резы, новая подруга Анны (описания придуманы только для безымянных).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. Дома",
  "l": [
   ["Ноди'ра: ","Алишер, уже восемь часов. Ты должен идти в школу.","Alisher, soat sakkiz boʻldi. Sen maktabga borishing kerak.","Alisher, it is eight o'clock already. You must go to school."],
   ["Алише'р: ","Я знаю, Нодира. Но я ещё не готов. Мне нужна тетрадь.","Bilaman, opa. Lekin men hali tayyor emasman. Menga daftar kerak.","I know, Nodira. But I am not ready yet. I need a notebook."],
   ["Ноди'ра: ","Вот тетрадь. Тебе нужна ещё ручка?","Mana daftar. Yana ruchka kerakmi?","Here is the notebook. Do you need a pen too?"],
   ["Алише'р: ","Да, мне нужна ручка.","Ha, menga ruchka kerak.","Yes, I need a pen."],
   ["Ноди'ра: ","Вот ручка. Я рада тебе помочь.","Mana ruchka. Senga yordam berganimdan xursandman.","Here is a pen. I am glad to help you."],
   ["Алише'р: ","Спасибо! Теперь я готов. До свидания!","Rahmat! Endi tayyorman. Xayr!","Thank you! Now I am ready. Goodbye!"]
  ]
 },
 {
  "t": "Диалог 2. В магазине",
  "l": [
   ["Продаве'ц: ","Здравствуйте! Я рад вам помочь. Что вам нужно?","Assalomu alaykum! Sizga yordam berishdan xursandman. Sizga nima kerak?","Hello! I am glad to help you. What do you need?"],
   ["Ре'за: ","Здравствуйте! Мне нужна куртка для друга.","Assalomu alaykum! Menga doʻstim uchun kurtka kerak.","Hello! I need a jacket for a friend."],
   ["Продаве'ц: ","Какой он, ваш друг? Он высокий?","Doʻstingiz qanday? U baland boʻylimi?","What is your friend like? Is he tall?"],
   ["Ре'за: ","Да, он высокий и молодой.","Ha, u baland boʻyli va yosh.","Yes, he is tall and young."],
   ["Продаве'ц: ","Тогда ему нужна большая куртка. Вот красная и вот синяя.","Unda unga katta kurtka kerak. Mana qizil, mana koʻk.","Then he needs a big jacket. Here is a red one and here is a blue one."],
   ["Ре'за: ","Синяя куртка дешевле, чем красная?","Koʻk kurtka qizildan arzonroqmi?","Is the blue jacket cheaper than the red one?"],
   ["Продаве'ц: ","Да, синяя дешевле. Но красная лучше, она тёплая.","Ha, koʻki arzonroq. Lekin qizili yaxshiroq, u iliq.","Yes, the blue one is cheaper. But the red one is better, it is warm."],
   ["Ре'за: ","Хорошо, я согласен. Дайте красную куртку.","Yaxshi, men roziman. Qizil kurtkani bering.","Good, I agree. Give me the red jacket."]
  ]
 },
 {
  "t": "Диалог 3. Новая подруга",
  "l": [
   ["А'нна: ","Нодира, у меня новая подруга!","Nodira, mening yangi dugonam bor!","Nodira, I have a new friend!"],
   ["Ноди'ра: ","Ой, как хорошо! Какая она?","Voy, qanday yaxshi! U qanday?","Oh, how nice! What is she like?"],
   ["А'нна: ","Она высокая. У неё светлые длинные волосы и добрые глаза.","U baland boʻyli. Uning och rangli uzun sochlari va mehribon koʻzlari bor.","She is tall. She has long light hair and kind eyes."],
   ["Ноди'ра: ","А какой у неё характер?","Xarakteri qanday?","And what is her character like?"],
   ["А'нна: ","Она умная и весёлая. Я так рада!","U aqlli va quvnoq. Men juda xursandman!","She is clever and cheerful. I am so glad!"],
   ["Ноди'ра: ","Я тоже рада! Я хочу с ней познакомиться. В субботу я поеду в Ташкент.","Men ham xursandman! Men u bilan tanishmoqchiman. Shanba kuni Toshkentga boraman.","I am glad too! I want to meet her. On Saturday I will go to Tashkent."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Какой он? Какая она?",
  "l": [
   ["Нодира спокойная. Алишер шумный. Реза вежливый. Мама Анны, Елена, строгая и внимательная.","Nodira xotirjam. Alisher shovqinli. Reza odobli. Annaning onasi Yelena qattiqqoʻl va eʼtiborli.","Nodira is calm. Alisher is noisy. Reza is polite. Anna's mother, Elena, is strict and attentive."],
   ["У Нодиры длинные тёмные волосы. У Анны светлые волосы. У Алишера короткие тёмные волосы.","Nodiraning uzun qora sochlari bor. Annaning sochlari och rangda. Alisherning qisqa qora sochlari bor.","Nodira has long dark hair. Anna has light hair. Alisher has short dark hair."]
  ]
 },
 {
  "t": "Должен, рад, нужен",
  "l": [
   ["Алишер должен идти в школу. Нодира рада ему помочь. Алишеру нужна ручка.","Alisher maktabga borishi kerak. Nodira unga yordam berishdan xursand. Alisherga ruchka kerak.","Alisher must go to school. Nodira is glad to help him. Alisher needs a pen."],
   ["Продавец рад помочь. Мы готовы идти. Дети рады, мне нужны тетради.","Sotuvchi yordam berishdan xursand. Biz borishga tayyormiz. Bolalar xursand, menga daftarlar kerak.","The seller is glad to help. We are ready to go. The children are glad, I need notebooks."]
  ]
 },
 {
  "t": "Куртка для друга",
  "l": [
   ["Реза выбирает куртку для друга. Синяя куртка дешевле, чем красная.","Reza doʻsti uchun kurtka tanlayapti. Koʻk kurtka qizilidan arzonroq.","Reza is choosing a jacket for a friend. The blue jacket is cheaper than the red one."],
   ["Красная куртка лучше. Реза согласен: ему нужна красная.","Qizil kurtka yaxshiroq. Reza rozi: unga qizili kerak.","The red jacket is better. Reza agrees: he needs the red one."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Моя семья»",
 "s": [
  "Меня зовут Анна.",
  "Я живу в Ташкенте.",
  "Моя мама Елена — врач.",
  "Она строгая и внимательная.",
  "Мой папа Сергей — инженер.",
  "Он спокойный.",
  "Мой брат Саша ещё маленький.",
  "У него светлые волосы.",
  "Утром мама и папа должны быть на работе.",
  "Вечером они рады видеть нас дома.",
  "Я должна идти в школу, и мне нужна тетрадь."
 ],
 "u": [
  "Mening ismim Anna.",
  "Men Toshkentda yashayman.",
  "Onam Yelena — shifokor.",
  "U qattiqqoʻl va eʼtiborli.",
  "Dadam Sergey — muhandis.",
  "U xotirjam.",
  "Ukam Sasha hali kichkina.",
  "Uning sochlari och rangda.",
  "Ertalab ona va dada ishda boʻlishi kerak.",
  "Kechqurun ular bizni uyda koʻrishdan xursand.",
  "Men maktabga borishim kerak, menga daftar kerak."
 ],
 "e": [
  "My name is Anna.",
  "I live in Tashkent.",
  "My mother Elena is a doctor.",
  "She is strict and attentive.",
  "My father Sergey is an engineer.",
  "He is calm.",
  "My brother Sasha is still little.",
  "He has light hair.",
  "In the morning mum and dad must be at work.",
  "In the evening they are glad to see us at home.",
  "I must go to school, and I need a notebook."
 ]
};
LESSON.models=[
 {
  "ru": "Должен, рад, нужен. Он должен идти. Она должна идти. Они должны идти. Я рад, она рада, мы рады. Мне нужен словарь. Мне нужна ручка. Мне нужно молоко. Мне нужны тетради.",
  "uz": "Lozim, xursand, kerak. U borishi lozim (erkak). U borishi lozim (ayol). Ular borishi lozim. Men xursandman, u xursand, biz xursandmiz. Menga lugʻat kerak. Menga ruchka kerak. Menga sut kerak. Menga daftarlar kerak.",
  "en": "Must, glad, needed. He must go. She must go. They must go. I am glad, she is glad, we are glad. I need a dictionary. I need a pen. I need milk. I need notebooks."
 },
 {
  "ru": "Какой он? — Он высокий и добрый. Какая она? — Она спокойная. Какие у неё волосы? — У неё светлые волосы. Какой у неё характер? — Она внимательная.",
  "uz": "U qanday? — U baland boʻyli va mehribon. U qanday (ayol)? — U xotirjam. Sochlari qanday? — Sochlari och rangli. Xarakteri qanday? — U eʼtiborli.",
  "en": "What is he like? — He is tall and kind. What is she like? — She is calm. What is her hair like? — She has light hair. What is her character like? — She is attentive."
 },
 {
  "ru": "Итог модуля: новый, новая, новое, новые. Быстрее, лучше, дешевле. Самый большой, самая красивая. Такой же, такая же.",
  "uz": "Modul yakuni: yangi (erkak, ayol, oʻrta, koʻplik). Tezroq, yaxshiroq, arzonroq. Eng katta, eng chiroyli. Xuddi shunday.",
  "en": "Module review: new (m., f., n., pl.). Faster, better, cheaper. The biggest, the most beautiful. The same."
 }
];
