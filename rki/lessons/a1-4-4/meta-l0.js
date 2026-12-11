LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-4.4 (ступень Л1, решение владельца 10.12.2026): родной язык (uz/en) — главный; рядом короткие русские команды
// «Выберите», «Вставьте», «Напишите», «Скажите» (уже знакомые) и новые «Соедините», «Ответьте», «Читайте» (с переводом). Русский на экране — изучаемый материал и эти команды.
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=1;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={"Какой? Какая? Какое? Какие?":["Какой? Какая? Какое? Какие?","Какой? Какая? Какое? Какие?"],
 "Вставь окончание":["Oxirini qoʻying","Insert the ending"],
 "Выбери форму":["Shaklni tanlang","Choose the form"],
 "Вопрос к слову":["Soʻzga savol","A question to the word"],
 "Лишнее слово":["Ortiqcha soʻz","The odd one out"],
 "Наоборот":["Teskarisi","The opposite"],
 "Где ударение":["Urgʻu qayerda","Where is the stress"],
 "Порядок слов":["Soʻzlar tartibi","Word order"],
 "Найди ошибку":["Xatoni toping","Find the mistake"],
 "-ой, -ий, -ая…":["-ой, -ий, -ая…","-ой, -ий, -ая…"],
 "Диалог: он, она, оно, они":["Dialog: он, она, оно, они","Dialogue: он, она, оно, они"],
 "Вопрос и ответ":["Savol va javob","Question and answer"],
 "Читаем и отвечаем":["Oʻqiymiz va javob beramiz","Read and answer"],
 "Перевод слов":["Soʻzlarni tarjima qilish","Translating words"],
 "Вставь форму":["Shaklni qoʻying","Put in the form"],
 "Рассказ по таблице":["Jadval boʻyicha hikoya","A story from a table"],
 "Исправь текст":["Matnni tuzating","Correct the text"],
 "Один — много":["Bir — koʻp","One — many"],
 "Закончи текст":["Matnni tugating","Finish the text"],
 "Письмо другу":["Doʻstga xat","A letter to a friend"],
 "Устно: читаем вслух":["Ogʻzaki: ovoz chiqarib oʻqiymiz","Spoken: we read aloud"],
 "В паре: Какой? Какая?":["Juftlikda: Какой? Какая?","In pairs: Какой? Какая?"],
 "Устно: моя комната":["Ogʻzaki: mening xonam","Spoken: my room"],
 "В паре: Угадай предмет":["Juftlikda: narsani top","In pairs: guess the object"],
 "Устно: сравните":["Ogʻzaki: solishtiring","Spoken: compare"]};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Savol va oʻlcham","Sifat","Yorugʻlik va rang"],["Question and size","Quality","Light and colour"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Yangi kvartira","Dialogue 1. A new flat"],["2-dialog. Bu nima?","Dialogue 2. What is this?"],["3-dialog. Sening xonang qanday?","Dialogue 3. What is your room like?"]];
LESSON.sitT=[["Xona","Room"],["Oshxona","Kitchen"],["Koridor va balkon","Corridor and balcony"],["Kabinet","Study"]];
LESSON.textT=["Oʻqiymiz: «Yangi kvartira»","We read: «A new flat»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"],"из":["-dan (qayerdan)","from"],"в":["-da (ichida)","in, at"],"на":["-da (ochiq joy, tadbir)","on, at"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// знак ударения подставляется в русский текст при показе (по словарю урока и этим формам)
LESSON.stress={extra:[["какой","како'й"],["какая","кака'я"],["какое","како'е"],["какие","каки'е"],["это","э'то"],["этот","э'тот"],["эта","э'та"],["эти","э'ти"],["основных","осно'вных"],["учу","учу'"],["красив","краси'в"],["новый","но'вый"],["красивая","краси'вая"],["большое","большо'е"],["удобные","удо'бные"],["плохая","плоха'я"],["хорошие","хоро'шие"],["маленькое","ма'ленькое"],["светлый","све'тлый"],["старая","ста'рая"],["маленьк","ма'леньк"],["хорош","хоро'ш"],["она","она'"],["оно","оно'"],["они","они'"]]};
// инструкции к заданиям [uz, en, ru]; русские команды — «Выберите», «Вставьте» (ступень Л1)
(function(){
const A=s=>s.replace(/'/g,"́");
const INS={choice:[A("Вы'берите. Toʻgʻri javobni tanlang."),A("Вы'берите. Choose the correct answer."),A("Выберите правильный ответ.")],order:["Soʻzlarni toʻgʻri tartibga qoʻying.","Put the words in the right order.","Расставьте слова в правильном порядке."],type:[A("Вста'вьте. Javobni yozing."),A("Вста'вьте. Type the answer."),A("Впишите ответ.")],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible.","Возможно несколько ответов."],tr:["Tarjimani tanlang.","Choose the translation.","Выберите перевод."]};
 LESSON.ins=INS;
})();
// словарь: порядок «основные слова сначала», ситуация — индекс w[4]
LESSON.vocab.sitOf=w=>w[4];
LESSON.vocab.coreFirst=true;
LESSON.vocab.newPer=8;
// подсказка к словам урока (значок в словаре): остальные формы
const TAG={"какой":"какая, какое, какие","большой":"большая, большое, большие","маленький":"маленькая, маленькое, маленькие","новый":"новая, новое, новые","старый":"старая, старое, старые","красивый":"красивая, красивое, красивые","хороший":"хорошая, хорошее, хорошие","плохой":"плохая, плохое, плохие","чистый":"чистая, чистое, чистые","удобный":"удобная, удобное, удобные","светлый":"светлая, светлое, светлые","тёмный":"тёмная, тёмное, тёмные","белый":"белая, белое, белые","чёрный":"чёрная, чёрное, чёрные"};
const EXW={"какой":"Какой это стол?","большой":"Шкаф большой.","маленький":"Балкон маленький.","новый":"Диван новый.","старый":"Стул старый.","красивый":"Балкон красивый.","хороший":"Диван хороший.","плохой":"Лампа плохая.","чистый":"Стол чистый.","удобный":"Кресло удобное.","светлый":"Кухня светлая.","тёмный":"Коридор тёмный.","белый":"Стена белая.","чёрный":"Телефон чёрный."};
LESSON.vocab.tags=(w,E)=>{const k=E.P(w);const t=TAG[k]||"";return t?`<span class="tag">${E.fmt(t)}</span>`:""};
LESSON.vocab.example=(w,E)=>E.fmt(EXW[E.P(w)]||"");
LESSON.vocab.card=(w,E)=>{const t=TAG[E.P(w)]||"";return `<p class="tag-line"><span class="tag">${E.esc(E.sitN(w[4]))}</span>${t?` <span class="tag">${E.fmt(t)}</span>`:""}</p><p class="ru">${LESSON.vocab.example(w,E)}</p>`};
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do the written ones in your notebook; the spoken and pair ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (около ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь; устные и парные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
// экранная клавиатура: буквы, нужные в заданиях на ввод (окончания и формы прилагательных, й, ё); пересчитывается скриптом самопроверки
LESSON.keyboard={letters:[["А","а"],["Б","б"],["В","в"],["Г","г"],["Д","д"],["Е","е"],["Ж","ж"],["З","з"],["И","и"],["Й","й"],["К","к"],["Л","л"],["М","м"],["Н","н"],["О","о"],["П","п"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Ф","ф"],["Х","х"],["Ц","ц"],["Ч","ч"],["Ш","ш"],["Щ","щ"],["Ы","ы"],["Ь","ь"],["Э","э"],["Ю","ю"],["Я","я"],["Ё","ё"]]};
