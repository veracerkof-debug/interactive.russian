// Данные урока B1-3.5 «Вид в отрицании» (модуль B1-3 «Вид глагола в контексте»): диалоги, ситуации, текст «Пятница Резы», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; тутук — ʼ); -mi слитно.
// Граница знаний: слова A1-0 … B1-2.5 и слова этого урока; виды глагола — по A2-4 (что делать? — читать; что сделать? — прочитать). Правила образования видов не объясняются: только готовые пары.
// Единая формула модуля (дословно в теории): «Что́ де́лал? — чита́л (проце́сс, повто́р). Что́ сде́лал? — прочита́л (результа́т). Бу́ду чита́ть — проце́сс, прочита́ю — результа́т.»
// Главное различие урока: не + НСВ («не читал» — действия не было, нет опыта; сигналы: никогда, весь день, целый вечер) и ещё не / так и не + СВ («ещё не прочитал» — результата пока нет; «так и не прочитал» — хотел, но результата не было).
// Герои (канон docs/rki-geroi): Реза 34 (переводчик, Ташкент; жена и дочь в Тегеране), Нодира 21 (Самарканд, студентка), её брат Алишер 12 (школьник, дома), Ахмад 22 (студент другого вуза, друг Нодиры), Кейт 24 (учительница английского). Безымянный: начальник Резы.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. В офисе",
  "l": [
   ["Нача'льник: ","Реза, вы уже прочитали письмо клиента?","Reza, mijozning xatini allaqachon oʻqidingizmi?","Reza, have you already read the client's letter?"],
   ["Ре'за: ","Нет, ещё не прочитал. Утром я не читал почту: у меня была встреча.","Yoʻq, hali oʻqimadim. Ertalab pochtani oʻqimadim: mening uchrashuvim bor edi.","No, I have not read it yet. In the morning I did not read my mail: I had a meeting."],
   ["Нача'льник: ","А вы ответили клиенту? Он спрашивает о договоре.","Mijozga javob berdingizmi? U shartnoma haqida soʻrayapti.","And have you answered the client? He is asking about the contract."],
   ["Ре'за: ","Тоже ещё нет. Сначала я хочу прочитать письмо, потом отвечу.","Bunisi ham hali yoʻq. Avval xatni oʻqimoqchiman, keyin javob beraman.","Not yet either. First I want to read the letter, then I will answer."],
   ["Нача'льник: ","Хорошо. Вчера вы так и не позвонили в банк. Сегодня нужно позвонить.","Yaxshi. Kecha siz bankka oxiri qoʻngʻiroq qilmadingiz. Bugun qoʻngʻiroq qilish kerak.","Good. Yesterday you never called the bank. Today you need to call."],
   ["Ре'за: ","Понял. Я позвоню до обеда.","Tushundim. Tushlikkacha qoʻngʻiroq qilaman.","Understood. I will call before lunch."]
  ]
 },
 {
  "t": "Диалог 2. Дома",
  "l": [
   ["Ноди'ра: ","Алишер, ты уже сделал уроки?","Alisher, darslarni allaqachon qilib boʻldingmi?","Alisher, have you already done your homework?"],
   ["Алише'р: ","Нет, ещё не сделал. Я весь день не делал уроки: я играл в футбол.","Yoʻq, hali qilmadim. Men kun boʻyi dars qilmadim: men futbol oʻynadim.","No, not yet. I did not do my homework all day: I played football."],
   ["Ноди'ра: ","Тебе нужно сделать задание и прочитать текст.","Senga topshiriqni qilish va matnni oʻqish kerak.","You need to do the task and read the text."],
   ["Алише'р: ","Задание я сделаю. Текст я вчера так и не прочитал: он очень длинный.","Topshiriqni qilaman. Matnni kecha oxiri oʻqimadim: u juda uzun.","I will do the task. Yesterday I never got round to reading the text: it is very long."],
   ["Ноди'ра: ","Ты никогда не читаешь до конца! Сначала задание, потом текст.","Sen hech qachon oxirigacha oʻqimaysan! Avval topshiriq, keyin matn.","You never read to the end! First the task, then the text."]
  ]
 },
 {
  "t": "Диалог 3. Книга",
  "l": [
   ["Ноди'ра: ","Ахмад, ты читал эту книгу?","Ahmad, sen bu kitobni oʻqiganmisan?","Ahmad, have you read this book?"],
   ["Ахма'д: ","Нет, никогда не читал. А ты?","Yoʻq, hech qachon oʻqimaganman. Sen-chi?","No, I have never read it. And you?"],
   ["Ноди'ра: ","Я читала, но так и не дочитала: она очень длинная.","Men oʻqiganman, lekin oxirigacha oʻqib chiqmaganman: u juda uzun.","I read it, but I never finished it: it is very long."],
   ["Ахма'д: ","А я хочу её прочитать. Дай мне её, пожалуйста.","Men esa uni oʻqimoqchiman. Uni menga ber, iltimos.","And I want to read it. Give it to me, please."],
   ["Ноди'ра: ","Хорошо, возьми. А ты уже купил билет в Бухару?","Mayli, ol. Sen Buxoroga chiptani allaqachon sotib oldingmi?","OK, take it. And have you already bought the ticket to Bukhara?"],
   ["Ахма'д: ","Нет, ещё не купил. Вчера я хотел его купить, но так и не купил: касса была закрыта.","Yoʻq, hali sotib olmadim. Kecha uni sotib olmoqchi edim, lekin oxiri olmadim: kassa yopiq edi.","No, not yet. Yesterday I wanted to buy it, but I never did: the ticket office was closed."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Не делал: никогда, весь день, целый вечер",
  "l": [
   ["Реза никогда не читал этот роман. Кейт никогда не ездила в Бухару.","Reza bu romanni hech qachon oʻqimagan. Keyt Buxoroga hech qachon bormagan.","Reza has never read this novel. Kate has never been to Bukhara."],
   ["Алишер весь день не делал уроки: он играл во дворе. Нодира целый день не читала: она была в университете.","Alisher kun boʻyi dars qilmadi: u hovlida oʻynadi. Nodira kun boʻyi oʻqimadi: u universitetda edi.","Alisher did not do his homework all day: he played in the yard. Nodira did not read all day: she was at the university."]
  ]
 },
 {
  "t": "Ещё не сделал: результата пока нет",
  "l": [
   ["Мария ещё не написала письмо. Она напишет его вечером.","Mariya xatni hali yozmadi. U uni kechqurun yozadi.","Maria has not written the letter yet. She will write it in the evening."],
   ["Ахмад ещё не купил билет. Он купит его завтра. Реза ещё не получил зарплату.","Ahmad chiptani hali sotib olmadi. U uni ertaga sotib oladi. Reza oyligini hali olmadi.","Ahmad has not bought a ticket yet. He will buy it tomorrow. Reza has not received his salary yet."]
  ]
 },
 {
  "t": "Так и не сделал: хотел, но результата не было",
  "l": [
   ["Кейт хотела позвонить врачу, но так и не позвонила: у неё не было времени.","Keyt shifokorga qoʻngʻiroq qilmoqchi edi, lekin oxiri qilmadi: vaqti boʻlmadi.","Kate wanted to call the doctor, but she never called: she had no time."],
   ["Реза хотел забрать посылку, но так и не забрал: почта была закрыта.","Reza posilkani olib ketmoqchi edi, lekin oxiri olmadi: pochta yopiq edi.","Reza wanted to pick up the parcel, but he never did: the post office was closed."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Пятница Резы»",
 "s": [
  "Реза — переводчик. Он работает в Ташкенте.",
  "В пятницу начальник спросил его: «Вы всё сделали?»",
  "Реза ответил: «Нет, не всё.»",
  "Письмо клиента он ещё не прочитал, потому что утром у него была встреча.",
  "Отчёт он хотел закончить до обеда, но так и не закончил.",
  "Счёт за телефон он ещё не оплатил: он ждёт зарплату.",
  "Посылку он хотел забрать на почте, но так и не забрал: почта была закрыта.",
  "В четверг Реза весь день не звонил домой.",
  "Его жена и дочь живут в Тегеране.",
  "Вечером в пятницу он позвонил жене и всё рассказал.",
  "Жена спросила: «Ты уже отдохнул?»",
  "Реза ответил: «Нет, ещё не отдохнул. В субботу я буду дома.»"
 ],
 "u": [
  "Reza — tarjimon. U Toshkentda ishlaydi.",
  "Juma kuni boshliq undan soʻradi: «Hammasini qildingizmi?»",
  "Reza javob berdi: «Yoʻq, hammasini emas.»",
  "Mijozning xatini u hali oʻqimadi, chunki ertalab uchrashuvi bor edi.",
  "Hisobotni u tushlikkacha tugatmoqchi edi, lekin oxiri tugatmadi.",
  "Telefon uchun hisobni u hali toʻlamadi: u oyligini kutyapti.",
  "Posilkani u pochtadan olib ketmoqchi edi, lekin oxiri olmadi: pochta yopiq edi.",
  "Payshanba kuni Reza kun boʻyi uyga qoʻngʻiroq qilmadi.",
  "Uning rafiqasi va qizi Tehronda yashaydi.",
  "Juma kuni kechqurun u rafiqasiga qoʻngʻiroq qilib, hamma narsani aytdi.",
  "Rafiqasi soʻradi: «Dam oldingmi?»",
  "Reza javob berdi: «Yoʻq, hali dam olmadim. Shanba kuni uyda boʻlaman.»"
 ],
 "e": [
  "Reza is a translator. He works in Tashkent.",
  "On Friday his boss asked him: «Have you done everything?»",
  "Reza answered: «No, not everything.»",
  "He has not read the client's letter yet, because he had a meeting in the morning.",
  "He wanted to finish the report before lunch, but he never finished it.",
  "He has not paid the telephone bill yet: he is waiting for his salary.",
  "He wanted to pick up a parcel at the post office, but he never did: the post office was closed.",
  "On Thursday Reza did not call home all day.",
  "His wife and daughter live in Tehran.",
  "On Friday evening he called his wife and told her everything.",
  "His wife asked: «Have you rested yet?»",
  "Reza answered: «No, not yet. On Saturday I will be at home.»"
 ]
};
LESSON.models=[
 {
  "ru": "Ты читал эту книгу? — Нет, не читал. Ты уже прочитал книгу? — Нет, ещё не прочитал. Ты звонил маме? — Нет, не звонил. Ты уже позвонил маме? — Нет, ещё не позвонил.",
  "uz": "Sen bu kitobni oʻqiganmisan? — Yoʻq, oʻqimaganman. Sen kitobni allaqachon oʻqib boʻldingmi? — Yoʻq, hali oʻqib boʻlmadim. Onangga qoʻngʻiroq qilganmisan? — Yoʻq, qilmaganman. Onangga allaqachon qoʻngʻiroq qildingmi? — Yoʻq, hali qilmadim.",
  "en": "Have you read this book? — No, I have not (never). Have you already finished the book? — No, not yet. Have you phoned your mother? — No, I have not. Have you already phoned your mother? — No, not yet."
 },
 {
  "ru": "Я никогда не читал эту книгу. Я весь день не звонил. Я хотел прочитать книгу, но так и не прочитал. Я хотел позвонить, но так и не позвонил.",
  "uz": "Men bu kitobni hech qachon oʻqimaganman. Men kun boʻyi qoʻngʻiroq qilmadim. Men kitobni oʻqimoqchi edim, lekin oxiri oʻqimadim. Men qoʻngʻiroq qilmoqchi edim, lekin oxiri qilmadim.",
  "en": "I have never read this book. I did not phone all day. I wanted to read the book, but I never did. I wanted to phone, but I never did."
 }
];
