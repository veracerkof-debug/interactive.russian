// Данные урока B1-1.3 «Множественное число: друзья, дети, люди, имена» (модуль B1-1 «Падежи: система»): диалоги, ситуации, текст «Праздник в субботу», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-13.3 и слова этого урока; формы множественного числа, которых не было раньше (братьям, сёстрам, соседях, глазам, ушам, сотрудникам, родственникам…), даются в таблицах теории. Единая формула модуля (дословно в теории): «Кто́? Кого́? Кому́? Кем? О ком? — шесть падежей. Мой, э́тот, весь, все меняются, как существи́тельное. Двадцать, пятьдеся́т, сто тоже склоняются.»
// Герои (канон docs/rki-geroi): Алишер 12 и Нодира 21 (Самарканд; брат и сестра; Нодира — студентка), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Ташкент, учительница английского в частной школе), Реза 34 (Ташкент, переводчик). Кейт и Реза — знакомые, говорят на «вы».
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. Приглашения",
  "l": [
   ["Ахма'д: ","Нодира, что ты пишешь?","Nodira, nima yozyapsan?","Nodira, what are you writing?"],
   ["Ноди'ра: ","Приглашения. В субботу у нас будет праздник. Я приглашаю друзей, соседей и родственников.","Taklifnomalar. Shanba kuni bizda bayram boʻladi. Men doʻstlarni, qoʻshnilarni va qarindoshlarni taklif qilyapman.","Invitations. On Saturday we are having a party. I am inviting friends, neighbours and relatives."],
   ["Ахма'д: ","Много людей придёт? Я помогу: я знаю имена всех друзей.","Koʻp odam keladimi? Men yordam beraman: men barcha doʻstlarning ismini bilaman.","Will many people come? I will help: I know the names of all the friends."],
   ["Ноди'ра: ","Спасибо! Мне нужно написать имена и фамилии гостей. Соседям я звоню, а родственникам пишу письма.","Rahmat! Menga mehmonlarning ism va familiyalarini yozish kerak. Qoʻshnilarga qoʻngʻiroq qilaman, qarindoshlarga esa xat yozaman.","Thank you! I need to write the names and surnames of the guests. I call the neighbours, and to relatives I write letters."]
  ]
 },
 {
  "t": "Диалог 2. Письмо родителям",
  "l": [
   ["Кейт: ","Здравствуйте, Реза! Я пишу письмо родителям. Вы можете посмотреть?","Assalomu alaykum, Reza! Men ota-onalarga xat yozyapman. Qarab bera olasizmi?","Hello, Reza! I am writing a letter to the parents. Can you have a look?"],
   ["Ре'за: ","Здравствуйте, Кейт. Конечно. О чём вы пишете?","Assalomu alaykum, Keyt. Albatta. Nima haqida yozyapsiz?","Hello, Kate. Of course. What are you writing about?"],
   ["Кейт: ","О празднике. Мы приглашаем детей и родителей. Я хочу писать правильно, но не знаю формы.","Bayram haqida. Biz bolalarni va ota-onalarni taklif qilamiz. Toʻgʻri yozmoqchiman, lekin shakllarni bilmayman.","About a party. We invite children and parents. I want to write correctly, but I do not know the forms."],
   ["Ре'за: ","Вы пишете кому? Родителям. Вы приглашаете кого? Детей и родителей. Вопрос поможет.","Siz kimga yozyapsiz? Ota-onalarga. Kimni taklif qilyapsiz? Bolalarni va ota-onalarni. Savol yordam beradi.","Whom are you writing to? To the parents. Whom are you inviting? Children and parents. The question will help."],
   ["Кейт: ","Спасибо! Я часто путаю: друзья, друзей, друзьям…","Rahmat! Men tez-tez adashaman: друзья, друзей, друзьям…","Thank you! I often mix them up: друзья, друзей, друзьям…"]
  ]
 },
 {
  "t": "Диалог 3. Задание для школы",
  "l": [
   ["Алише'р: ","Нодира, мне нужна помощь. Учитель просит написать о семье.","Nodira, menga yordam kerak. Oʻqituvchi oila haqida yozishni soʻrayapti.","Nodira, I need help. The teacher asks us to write about the family."],
   ["Ноди'ра: ","Хорошо. Расскажи о родителях, о бабушке и о дедушке.","Yaxshi. Ota-onang, buving va bobong haqida yoz.","Fine. Tell about our parents, grandmother and grandfather."],
   ["Алише'р: ","А братья и сёстры? У меня нет братьев. Одна сестра — это ты.","Aka-ukalar va opa-singillar-chi? Mening aka-ukam yoʻq. Bitta opam bor — bu sensan.","And brothers and sisters? I have no brothers. One sister — that is you."],
   ["Ноди'ра: ","А у меня нет сестёр. У меня только брат. Пиши: «У меня сестра Нодира».","Menda esa opa-singil yoʻq. Faqat ukam bor. Yoz: «Mening opam Nodira».","And I have no sisters. I have only a brother. Write: «I have a sister, Nodira»."],
   ["Алише'р: ","Можно написать о соседях? Я знаю их имена.","Qoʻshnilar haqida yozsam boʻladimi? Men ularning ismlarini bilaman.","May I write about the neighbours? I know their names."],
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Кого? Что? — вижу, приглашаю, навещаю",
  "l": [
   ["Нодира видит друзей и соседей. Она приглашает гостей и навещает родственников.","Nodira doʻstlarni va qoʻshnilarni koʻradi. U mehmonlarni taklif qiladi va qarindoshlarni borib koʻradi.","Nodira sees friends and neighbours. She invites guests and visits relatives."],
   ["В Узбекистане много городов. Нодира любит города и знает их имена.","Oʻzbekistonda koʻp shahar bor. Nodira shaharlarni yaxshi koʻradi va ularning nomlarini biladi.","There are many cities in Uzbekistan. Nodira loves cities and knows their names."]
  ]
 },
 {
  "t": "Кому? С кем? — звоню, иду, работаю",
  "l": [
   ["Алишер звонит друзьям. Он играет с друзьями и идёт с родителями.","Alisher doʻstlariga qoʻngʻiroq qiladi. U doʻstlari bilan oʻynaydi va ota-onasi bilan ketadi.","Alisher calls his friends. He plays with his friends and goes with his parents."],
   ["Реза — переводчик. Он работает с людьми и помогает друзьям. Кейт пишет родителям.","Reza — tarjimon. U odamlar bilan ishlaydi va doʻstlariga yordam beradi. Keyt ota-onalarga yozadi.","Reza is a translator. He works with people and helps his friends. Kate writes to the parents."]
  ]
 },
 {
  "t": "О ком? О чём? — говорю, думаю, забочусь",
  "l": [
   ["Нодира думает о родителях и о соседях. Мама заботится о детях.","Nodira ota-onasi va qoʻshnilari haqida oʻylaydi. Ona bolalar haqida qaygʻuradi.","Nodira thinks about her parents and the neighbours. Mother takes care of her children."],
   ["Гости говорят о городах, о работе и о друзьях. Нодира прощается с друзьями.","Mehmonlar shaharlar, ish va doʻstlar haqida gaplashadi. Nodira doʻstlari bilan xayrlashadi.","The guests talk about cities, work and friends. Nodira says goodbye to her friends."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Праздник в субботу»",
 "s": [
  "В субботу у Нодиры будет праздник.",
  "Она приглашает друзей, соседей и родственников.",
  "Алишер звонит друзьям, а Ахмад помогает Нодире.",
  "Мама готовит обед и заботится о гостях.",
  "Родственники приезжают из разных городов.",
  "Нодира давно ждёт родственников.",
  "Гости собираются в доме вечером.",
  "Дети играют с детьми, а родители говорят о работе, о городах и о друзьях.",
  "Вечером она прощается с друзьями и родственниками и говорит всем: «Спасибо!»",
  "Потом она пишет друзьям письмо о празднике."
 ],
 "u": [
  "Shanba kuni Nodiraning bayrami boʻladi.",
  "U doʻstlarni, qoʻshnilarni va qarindoshlarni taklif qiladi.",
  "Alisher doʻstlariga qoʻngʻiroq qiladi, Ahmad esa Nodiraga yordam beradi.",
  "Ona tushlik tayyorlaydi va mehmonlar haqida qaygʻuradi.",
  "Qarindoshlar turli shaharlardan keladi.",
  "Nodira qarindoshlarini anchadan beri kutyapti.",
  "Mehmonlar kechqurun uyga yigʻiladi.",
  "Bolalar bolalar bilan oʻynaydi, ota-onalar esa ish, shaharlar va doʻstlar haqida gaplashadi.",
  "Kechqurun u doʻstlari va qarindoshlari bilan xayrlashadi va hammaga «Rahmat!» deydi.",
  "Keyin u doʻstlariga bayram haqida xat yozadi."
 ],
 "e": [
  "On Saturday Nodira is having a party.",
  "She invites friends, neighbours and relatives.",
  "Alisher calls his friends, and Ahmad helps Nodira.",
  "Mother cooks dinner and takes care of the guests.",
  "The relatives arrive from different cities.",
  "Nodira has been waiting for her relatives for a long time.",
  "The guests gather in the house in the evening.",
  "The children play with the children, and the parents talk about work, cities and friends.",
  "In the evening she says goodbye to her friends and relatives and says «Thank you!» to everyone.",
  "Then she writes a letter about the party to her friends."
 ]
};
LESSON.models=[
 {
  "ru": "Это друзья. Я вижу друзей. Нет друзей. Я звоню друзьям. Я иду с друзьями. Я думаю о друзьях.",
  "uz": "Bular doʻstlar. Men doʻstlarni koʻryapman. Doʻstlar yoʻq. Men doʻstlarimga qoʻngʻiroq qilaman. Men doʻstlar bilan ketyapman. Men doʻstlar haqida oʻylayman.",
  "en": "These are friends. I see friends. There are no friends. I call friends. I go with friends. I think about friends."
 },
 {
  "ru": "Это дети. Я вижу детей. Нет детей. Я помогаю детям. Я иду с детьми. Мама заботится о детях.",
  "uz": "Bular bolalar. Men bolalarni koʻryapman. Bolalar yoʻq. Men bolalarga yordam beraman. Men bolalar bilan ketyapman. Ona bolalar haqida qaygʻuradi.",
  "en": "These are children. I see children. There are no children. I help children. I go with children. Mother takes care of children."
 }
];
