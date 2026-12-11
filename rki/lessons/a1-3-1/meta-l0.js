LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-3.1 на родных языках (ступень Л0, решение 10.12.2026): весь метаязык — uz/en; русский на экране — только изучаемый материал.
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Слова и перевод":["Soʻz va tarjima","Words and translation"],"Один или много?":["Bittami yoki koʻpmi?","One or many?"],"Пропущенная буква":["Tushib qolgan harf","Missing letter"],
 "Где ударение":["Urgʻu qayerda","Where is the stress"],"Слова на -а":["-а bilan tugaydigan soʻzlar","Words ending in -а"],"Слова на согласную":["Undosh bilan tugaydigan soʻzlar","Words ending in a consonant"],
 "-ь, -й, -я":["-ь, -й, -я bilan tugaydigan soʻzlar","Words ending in -ь, -й, -я"],"После г, к, х, ж, ш, ч, щ":["г, к, х, ж, ш, ч, щ dan keyin","After г, к, х, ж, ш, ч, щ"],
 "Выбери форму":["Shaklni tanlang","Choose the form"],"Что это? Кто это?":["Bu nima? Bu kim?","What is this? Who is this?"],"Кто или что?":["Kim yoki nima?","Who or what?"],
 "Один — много: пары":["Bitta — koʻp: juftliklar","One — many: pairs"],"Лишнее слово":["Ortiqcha soʻz","The odd word"],"Вопрос и ответ":["Savol va javob","Question and answer"],
 "Закончи диалог":["Dialogni tugatish","Finish the dialogue"],"Порядок слов":["Soʻzlar tartibi","Word order"],"Найди ошибку":["Xatoni toping","Find the mistake"],
 "Читаем и находим":["Oʻqiymiz va topamiz","Read and find"],"Закончи текст":["Matnni tugatish","Finish the text"],"Вопрос к ответу":["Javobga savol","A question for the answer"],
 "Слова по переводу":["Tarjima boʻyicha soʻzlar","Words from the translation"],"Перевод предложений":["Gaplarni tarjima qilish","Translating sentences"],
 "Комплексное: семейное фото":["Murakkab topshiriq: oilaviy fotosurat","Complex task: a family photo"],"Мой дом, мой двор":["Mening uyim, mening hovlim","My house, my yard"],
 "Исправь текст":["Matnni tuzating","Correct the text"],"Устно: читаем":["Ogʻzaki: oʻqiymiz","Spoken: we read"],"В паре: что это? кто это?":["Juftlikda: bu nima? bu kim?","In pairs: what is this? who is this?"],
 "Устно: расскажи":["Ogʻzaki: gapirib bering","Spoken: tell"],"В паре: один — много":["Juftlikda: bitta — koʻp","In pairs: one — many"],"В паре: семейное фото":["Juftlikda: oilaviy fotosurat","In pairs: a family photo"]
};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Uyda","Hovlida","Oila va mehmonlar"],["At home","In the yard","Family and guests"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Bu nima?","Dialogue 1. What is this?"],["2-dialog. Bu kim?","Dialogue 2. Who is this?"],["3-dialog. U yerda nima bor?","Dialogue 3. What is there?"]];
LESSON.sitT=[["Xonada","In the room"],["Sinfda","In the classroom"],["Hovlida","In the yard"],["Suratlar","Photographs"],["Bayramda","At the party"]];
LESSON.textT=["Oʻqiymiz: «Нодира, Ахмад и Анна»","We read: «Нодира, Ахмад и Анна»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Кто":["kim","who"],"Что":["nima","what"],"Где":["qayerda","where"],"здесь":["bu yerda","here"],"там":["u yerda","there"],"Это":["bu","this is, these are"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"],"1":["1 — bitta","1 — one"],"2+":["2+ — koʻp","2+ — many"]};
// знак ударения подставляется в русский текст при показе (по словарю урока и этим именам и формам; таблица существительных добавляется в data-lesson.js)
LESSON.stress={extra:[]};
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Soʻzlarni toʻgʻri tartibga qoʻying.","Put the words in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте слова в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// словарь: порядок «основные слова сначала», ситуация — индекс w[4]
LESSON.vocab.sitOf=w=>w[4];
LESSON.vocab.coreFirst=true;
LESSON.vocab.newPer=8;
const plOf=(w)=>{const p=w[0].replace(/'/g,"");const n=LESSON.nouns.find(x=>x[0].replace(/'/g,"")===p);return n?n[1]:""};
LESSON.vocab.tags=(w,E)=>{const p=plOf(w);return p?`<span class="tag">${E.nat("koʻplik","plural","мн. ч.")}: ${E.fmt(p)}</span>`:""};
LESSON.vocab.example=(w,E)=>{const p=plOf(w);return p?E.fmt(`Это ${w[0].replace(/'/g,"")}. Это ${p.replace(/'/g,"")}.`):""};
LESSON.vocab.card=(w,E)=>`<p class="tag-line"><span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do the written ones in your notebook; the spoken and pair ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь; устные и парные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
// экранная клавиатура: буквы, нужные в заданиях на ввод (слова урока); пересчитывается скриптом самопроверки
LESSON.keyboard={letters:[["А","а"],["Б","б"],["В","в"],["Г","г"],["Д","д"],["Е","е"],["Ё","ё"],["Ж","ж"],["З","з"],["И","и"],["Й","й"],["К","к"],["Л","л"],["М","м"],["Н","н"],["О","о"],["П","п"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Ф","ф"],["Х","х"],["Ц","ц"],["Ч","ч"],["Ш","ш"],["Щ","щ"],["Ы","ы"],["Ь","ь"],["Э","э"],["Ю","ю"],["Я","я"]]};
