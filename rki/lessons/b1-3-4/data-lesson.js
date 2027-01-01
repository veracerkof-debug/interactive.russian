// Данные урока B1-3.4 «Императив: вид и вежливость» (модуль B1-3 «Вид глагола в контексте»): диалоги, ситуации, текст «День Резы в офисе», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; ʼ для тутука); -mi слитно.
// Граница знаний: слова A1-0 … B1-2.5 и слова этого урока; формы приказа — только готовые (таблица теории); правил образования форм нет. Спорное не вводится: «Сядьте!», «Пройдите» (как приглашение), «Не открой», «не опаздывай».
// Единая формула модуля (дословно в теории): «Что́ де́лал? — чита́л (проце́сс, повто́р). Что́ сде́лал? — прочита́л (результа́т). Бу́ду чита́ть — проце́сс, прочита́ю — результа́т.»
// Герои (канон docs/rki-geroi): Реза 34 (Тегеран → Ташкент, переводчик), Нодира 21 и Ахмад 22 (Самарканд; студенты — друзья; учатся в разных вузах), Кейт 24 (Ташкент, учительница английского), Алишер 12 (школьник). Безымянный: директор (офис), клиент. На «вы» — директор, клиент; на «ты» — друзья, брат.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. В офисе",
  "l": [
   ["Дире'ктор: ","Реза, здравствуйте! Зайдите ко мне, пожалуйста, в три часа.","Reza, assalomu alaykum! Iltimos, soat uchda meni oldimga kiring.","Reza, hello! Please come and see me at three o'clock."],
   ["Ре'за: ","Здравствуйте! Хорошо. Я зайду в три часа.","Assalomu alaykum! Yaxshi. Soat uchda kiraman.","Hello! All right. I will come at three o'clock."],
   ["Дире'ктор: ","И срочно позвоните клиенту: он ждёт звонка.","Va zudlik bilan mijozga qoʻngʻiroq qiling: u qoʻngʻiroq kutyapti.","And call the client urgently: he is waiting for a call."],
   ["Ре'за: ","Хорошо. Клиент волнуется: перевод ещё не готов.","Yaxshi. Mijoz xavotirda: tarjima hali tayyor emas.","All right. The client is worried: the translation is not ready yet."],
   ["Дире'ктор: ","Скажите ему: «Не волнуйтесь, перевод будет в понедельник». И присылайте мне отчёт каждый вечер.","Unga ayting: «Xavotir olmang, tarjima dushanba kuni tayyor boʻladi». Va hisobotni har kuni kechqurun menga yuborib turing.","Tell him: «Do not worry, the translation will be ready on Monday». And send me a report every evening."],
   ["Ре'за: ","Хорошо. Буду присылать каждый вечер.","Yaxshi. Har kuni kechqurun yuborib turaman.","All right. I will send it every evening."]
  ]
 },
 {
  "t": "Диалог 2. Дома",
  "l": [
   ["Ноди'ра: ","Алишер, позвони, пожалуйста, бабушке. Она ждёт звонка.","Alisher, iltimos, buvingga qoʻngʻiroq qil. U qoʻngʻiroq kutyapti.","Alisher, please call grandmother. She is waiting for a call."],
   ["Алише'р: ","Хорошо, позвоню. А можно звонить ей каждый вечер?","Yaxshi, qoʻngʻiroq qilaman. Unga har kuni kechqurun qoʻngʻiroq qilsam boʻladimi?","All right, I will call. And may I call her every evening?"],
   ["Ноди'ра: ","Конечно, звони каждый вечер. Бабушка очень рада.","Albatta, har kuni kechqurun qoʻngʻiroq qil. Buvi juda xursand boʻladi.","Of course, call every evening. Grandmother will be very glad."],
   ["Алише'р: ","Я иду в магазин. Что купить?","Men doʻkonga ketyapman. Nima sotib olay?","I am going to the shop. What should I buy?"],
   ["Ноди'ра: ","Купи хлеб и чай. Возьми ключ и не потеряй его!","Non va choy sotib ol. Kalitni ol va uni yoʻqotib qoʻyma!","Buy bread and tea. Take the key and do not lose it!"],
   ["Алише'р: ","Не волнуйся, не потеряю.","Xavotir olma, yoʻqotmayman.","Do not worry, I will not lose it."]
  ]
 },
 {
  "t": "Диалог 3. Приглашение",
  "l": [
   ["Кейт: ","Привет, Ахмад! Заходи в гости, когда хочешь!","Salom, Ahmad! Xohlagan vaqtingda mehmonga kir!","Hi, Ahmad! Drop in whenever you want!"],
   ["Ахма'д: ","Спасибо! Пришли мне, пожалуйста, адрес.","Rahmat! Iltimos, menga manzilni yubor.","Thanks! Please send me the address."],
   ["Кейт: ","Хорошо, пришлю сегодня. Приходи в субботу в пять часов.","Yaxshi, bugun yuboraman. Shanba kuni soat beshda kel.","All right, I will send it today. Come on Saturday at five o'clock."],
   ["Ахма'д: ","Что взять?","Nima olib kelay?","What should I bring?"],
   ["Кейт: ","Ничего не бери. Но не опоздай: я жду тебя в пять часов.","Hech narsa olma. Lekin kechikma: men seni soat beshda kutaman.","Do not bring anything. But do not be late: I am waiting for you at five o'clock."],
   ["Ахма'д: ","Не волнуйся, не опоздаю. Напишу, когда приеду.","Xavotir olma, kechikmayman. Yetib kelganimda yozaman.","Do not worry, I will not be late. I will write when I arrive."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Приглашение: проходите, садитесь, берите",
  "l": [
   ["Нодира дома. Приходит Кейт. Нодира говорит: «Кейт, проходи, садись, бери чай».","Nodira uyda. Keyt keladi. Nodira aytadi: «Keyt, kir, oʻtir, choy ol».","Nodira is at home. Kate comes. Nodira says: «Kate, come in, sit down, have some tea»."],
   ["В офисе клиент. Директор говорит: «Проходите, пожалуйста, садитесь».","Ofisda mijoz. Direktor aytadi: «Marhamat, kiring, oʻtiring».","A client is in the office. The director says: «Please come in and sit down»."]
  ]
 },
 {
  "t": "Один раз: позвоните, напишите, зайдите",
  "l": [
   ["Директор говорит Резе: «Позвоните клиенту сегодня в пять часов».","Direktor Rezaga aytadi: «Bugun soat beshda mijozga qoʻngʻiroq qiling».","The director tells Reza: «Call the client today at five o'clock»."],
   ["Нодира говорит Алишеру: «Напиши бабушке сегодня».","Nodira Alisherga aytadi: «Bugun buvingga yoz».","Nodira tells Alisher: «Write to grandmother today»."]
  ]
 },
 {
  "t": "Каждый день: звоните, пишите, присылайте",
  "l": [
   ["Директор говорит: «Присылайте мне отчёт каждый вечер».","Direktor aytadi: «Hisobotni har kuni kechqurun menga yuborib turing».","The director says: «Send me a report every evening»."],
   ["Нодира говорит брату: «Звони бабушке каждый вечер».","Nodira ukasiga aytadi: «Buvingga har kuni kechqurun qoʻngʻiroq qilib tur».","Nodira tells her brother: «Call grandmother every evening»."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «День Резы в офисе»",
 "s": [
  "Реза работает переводчиком в офисе в Ташкенте.",
  "Утром директор говорит: «Реза, зайдите ко мне, пожалуйста, в три часа».",
  "В три часа Реза заходит в кабинет.",
  "Директор говорит: «Проходите, садитесь, берите чай».",
  "Потом директор просит: «Срочно позвоните клиенту: он волнуется».",
  "Реза звонит клиенту и говорит: «Не волнуйтесь, перевод будет готов в понедельник».",
  "Директор просит ещё: «Присылайте мне отчёт каждый вечер».",
  "Вечером Реза пишет клиенту письмо: «Будьте добры, пришлите документы».",
  "Он пишет: «Не торопитесь: я жду до пятницы».",
  "В пятницу Реза получает документы.",
  "Директор говорит: «Спасибо, Реза! Приходите в понедельник».",
  "Реза идёт домой."
 ],
 "u": [
  "Reza Toshkentda ofisda tarjimon boʻlib ishlaydi.",
  "Ertalab direktor aytadi: «Reza, iltimos, soat uchda meni oldimga kiring».",
  "Soat uchda Reza kabinetga kiradi.",
  "Direktor aytadi: «Marhamat, kiring, oʻtiring, choy oling».",
  "Keyin direktor soʻraydi: «Zudlik bilan mijozga qoʻngʻiroq qiling: u xavotirda».",
  "Reza mijozga qoʻngʻiroq qilib aytadi: «Xavotir olmang, tarjima dushanba kuni tayyor boʻladi».",
  "Direktor yana soʻraydi: «Hisobotni har kuni kechqurun menga yuborib turing».",
  "Kechqurun Reza mijozga xat yozadi: «Marhamat qilib, hujjatlarni yuboring».",
  "U yozadi: «Shoshilmang: men juma kunigacha kutaman».",
  "Juma kuni Reza hujjatlarni oladi.",
  "Direktor aytadi: «Rahmat, Reza! Dushanba kuni keling».",
  "Reza uyga ketadi."
 ],
 "e": [
  "Reza works as a translator in an office in Tashkent.",
  "In the morning the director says: «Reza, please come and see me at three o'clock».",
  "At three o'clock Reza goes into the office.",
  "The director says: «Come in, sit down, have some tea».",
  "Then the director asks: «Call the client urgently: he is worried».",
  "Reza calls the client and says: «Do not worry, the translation will be ready on Monday».",
  "The director asks again: «Send me a report every evening».",
  "In the evening Reza writes the client a letter: «Would you please send the documents».",
  "He writes: «Do not hurry: I will wait until Friday».",
  "On Friday Reza receives the documents.",
  "The director says: «Thank you, Reza! Come on Monday».",
  "Reza goes home."
 ]
};
LESSON.models=[
 {
  "ru": "Позвоните мне сегодня в пять часов. Звоните мне каждый день. Напишите мне сейчас. Пишите мне каждую неделю. Зайдите ко мне завтра в три часа. Заходите в гости, когда хотите.",
  "uz": "Bugun soat beshda menga qoʻngʻiroq qiling. Har kuni menga qoʻngʻiroq qilib turing. Hozir menga yozing. Har hafta menga yozib turing. Ertaga soat uchda oldimga kiring. Xohlagan vaqtingizda mehmonga kiring.",
  "en": "Call me today at five o'clock. Call me every day. Write to me now. Write to me every week. Come and see me tomorrow at three o'clock. Drop in whenever you want."
 },
 {
  "ru": "Не открывай окно! Не звоните мне вечером. Смотри, не потеряй ключ! Не забудьте документы. Не опоздайте. Садитесь, пожалуйста. Будьте добры, позвоните мне.",
  "uz": "Oynani ochma! Kechqurun menga qoʻngʻiroq qilmang. Qara, kalitni yoʻqotib qoʻyma! Hujjatlarni unutmang. Kechikmang. Marhamat, oʻtiring. Marhamat qilib, menga qoʻngʻiroq qiling.",
  "en": "Do not open the window! Do not call me in the evening. Look, do not lose the key! Do not forget the documents. Do not be late. Please, sit down. Would you please call me."
 }
];
