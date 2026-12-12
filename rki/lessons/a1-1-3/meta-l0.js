// Метаязык урока A1-1.3 на родных языках (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// Русские поля метаязыка в данных (task, ключи-источники) остаются первоисточником и видны только в режиме «Русский».
// ' после гласной — знак ударения (показывается через ac()).
LESSON.vocab=LESSON.vocab||{};
LESSON.LL=0;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Я, ты, он, она…":["Men, sen, u…","I, you, he, she…"],
 "Ты или вы?":["«ты» yoki «вы»?","«ты» or «вы»?"],
 "Найди лишнее слово":["Ortiqcha soʻzni toping","Find the odd word"],
 "Приветствие":["Salomlashish","Greetings"],
 "Диалоги с ошибками":["Xatoli dialoglar","Dialogues with mistakes"],
 "Диалоги":["Dialoglar","Dialogues"],
 "Чтение":["Oʻqish","Reading"],
 "Пишем правильно":["Toʻgʻri yozamiz","Writing correctly"],
 "Пропущенная буква":["Tushib qolgan harf","Missing letter"],
 "Где ударение":["Urgʻu qayerda","Where is the stress"],
 "Меня зовут…":["Ismim …","My name is …"],
 "Комплексное: знакомство":["Murakkab topshiriq: tanishuv","Complex task: meeting people"],
 "Словарный диктант":["Lugʻat diktanti","Vocabulary dictation"],
 "Устно: прочитай вслух":["Ogʻzaki: ovoz chiqarib oʻqing","Spoken: read aloud"],
 "Устно: я, ты, он…":["Ogʻzaki: я, ты, он…","Spoken: я, ты, он…"],
 "В паре: Как вас зовут?":["Juftlikda: Как вас зовут?","In pairs: Как вас зовут?"],
 "В паре: диалог по ролям":["Juftlikda: rollar boʻyicha dialog","In pairs: a dialogue in roles"],
 "В паре: знакомство":["Juftlikda: tanishuv","In pairs: meeting people"]
};
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Assalomu alaykum! (siz)","Dialogue 1. Hello! («вы»)"],["2-dialog. Salom! (sen)","Dialogue 2. Hi! («ты»)"],["3-dialog. Bu kim? (surat)","Dialogue 3. Who is this? (a photo)"]];
LESSON.sitT=[["Sinfda (siz)","In the classroom («вы»)"],["Parkda (sen)","In the park («ты»)"],["U kim? Ular kim?","Who is he? Who is she?"],["Ular qayerda? Siz qayerdasiz?","Where are they? Where are you?"]];
LESSON.textT=["Oʻqiymiz: «Привет!»","We read: «Привет!»"];
// переопределения полей упражнений (ключ — n): {uz,en} или строка для обоих языков; поля: mat, items, key
LESSON.ovr={
 1:{mat:{uz:"а) biz\nб) u (erkak)\nв) sen\nг) men\nд) ular\nе) u (ayol)",en:"а) we\nб) he\nв) you (to a friend)\nг) I\nд) they\nе) she"}},
 7:{mat:{uz:"а) Ular oʻsha yerda.\nб) U shifokor emas.\nв) Bu biz.\nг) Sen talabamisan?\nд) Men talabaman.\nе) Biz bu yerdamiz.\nж) U qiz talaba.\nз) Siz shifokormisiz?",en:"а) They are there.\nб) He is not a doctor.\nв) This is us.\nг) Are you a student?\nд) I am a student.\nе) We are here.\nж) She is a student.\nз) Are you a doctor? (polite)"}},
 12:{mat:"Приве'т! Меня' зову'т Мари'я. Я студе'нтка. Это Ахма'д. Он студе'нт. Он здесь. Мы здесь. Это Нодира' и Али'шер. Они' там. До свида'ния!"},
 18:{mat:"Здра'вствуйте · вас · тебя' · зову'т · прия'тно · Она'"},
 21:{mat:"Здра'вствуйте! меня' зову'т Ахма'д. Я студе'нт. Как тебя' зову'т? Это Нодира'. Он студе'нтка. До свида'ния!",
  key:"2) Меня зовут Ахмад. Как вас зовут? Она студентка. 3) Привет! Меня зовут Ахмад. Я студент. Как тебя зовут? Это Нодира. Она студентка. До свидания! 4) — Привет! Как тебя зовут? — Привет! Меня зовут Мария. Как тебя зовут? — Меня зовут Алишер. Очень приятно. — Очень приятно."},
 23:{items:{uz:["1) men","2) sen","3) siz (hurmat bilan)","4) u (erkak)","5) u (ayol)","6) biz","7) ular","8) assalomu alaykum","9) salom (doʻstga)","10) xayr"],en:["1) I","2) you (to a friend)","3) you (polite)","4) he","5) she","6) we","7) they","8) hello (polite)","9) hi (to a friend)","10) goodbye"]}},
 24:{key:"здра'вствуйте [здра'ствуйте]; до свида'ния [да свида'ния]; меня' [миня']; тебя' [тибя']; зову'т [заву'т]; о'чень [о'чинь]; прия'тно [прия'тна]."},
 27:{mat:"А: — Приве'т! Как тебя' зову'т? Б: — Приве'т! Меня' зову'т Нодира'. Я студе'нтка. А: — О'чень прия'тно. До свида'ния! Б: — До свида'ния!"}
};
// подписи «образец ответа» в ключах: ведущая русская фраза убирается, вместо неё — родная
LESSON.sample=["Namuna javob:","Sample answer:"];

/* ---------- настройки урока для движка ---------- */
// знак ударения подставляется в русский текст при показе (по словарю урока и этим словам)
LESSON.stress={extra:[["анна","а'нна"],["ахмад","ахма'д"],["мария","мари'я"],["алишер","али'шер"],["меня","меня'"],["тебя","тебя'"],["зовут","зову'т"],["очень","о'чень"],["приятно","прия'тно"],["свидания","свида'ния"],["мама","ма'ма"],["папа","па'па"],["сестра","сестра'"],["студент","студе'нт"],["студентка","студе'нтка"],["учитель","учи'тель"],["подруга","подру'га"],["мальчик","ма'льчик"],["девочка","де'вочка"],["это","э'то"]]};
LESSON.cats=["Кто","Что"];
LESSON.optTr={};
LESSON.optN={};
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Soʻzlarni toʻgʻri tartibga qoʻying.","Put the words in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте слова в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring (ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib). Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10. Tushunarsiz soʻz — nazariyada, «Topshiriqlardagi soʻzlar».`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do them in writing (spoken and pair exercises — aloud). A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10. An unknown word in a task — see the theory, «Words from the tasks».`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Выполняйте письменно (устные и парные — вслух). Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10. Непонятное слово в задании — в теории, «Слова из заданий».`))}</p>`;
// буквы для экранной мини-клавиатуры: только те, что нужны в вводе
LESSON.keyboard={letters:[["А","а"],["Б","б"],["В","в"],["Д","д"],["Е","е"],["З","з"],["И","и"],["К","к"],["Л","л"],["М","м"],["Н","н"],["О","о"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Ы","ы"],["Я","я"]]};
/* словарь: что показывать в строке, карточке и поиске */
(function(){
 const V=LESSON.vocab;
 V.coreFirst=true;V.newPer=8;V.extraTag=true;
 const exTr=(E,w)=>E.S.lang==="ru"?"":E.S.lang==="uz"?w[5]:w[6];
 V.tags=(w,E)=>"";
 V.example=(w,E)=>`${E.fmt(w[4])}${exTr(E,w)?`<span class="tr">${E.esc(exTr(E,w))}</span>`:""}`;
 V.card=(w,E)=>`<p class="tag-line"><span class="tag">${E.esc(E.sitN(w[3]))}</span></p><p class="ru">${E.fmt(w[4])}</p>${exTr(E,w)?`<p class="tr" style="display:block">${E.esc(exTr(E,w))}</p>`:""}`;
})();
LESSON.keyRu=true;   // ключи упражнений показываются шрифтом русского материала
