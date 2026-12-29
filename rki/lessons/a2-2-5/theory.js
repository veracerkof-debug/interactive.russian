/* Теория урока A2-2.5 (итог модуля A2-2 «Сколько?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:c.length===3?`<td>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// в сетке слов перевод показан только у новых слов (остальные — повторение)
const NEWK=["ито'го","како'е число'?","в како'м году'?","21 ма'рта 2026 го'да"];
const isNew=w=>NEWK.some(k=>w[0].indexOf(k)===0);
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru||!isNew(w)?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${fmt(r[0])}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

// единая формула модуля A2-2 («1 / 2–4 / 5+»), дословно
const FRM=`После чисел: 1 → стол (именительный); 2, 3, 4 → стола (родительный ед.); 5 и больше → столов (родительный мн.)`;
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Составьте","Tuzing","Make (a sentence)"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Расскажите","Gapirib bering","Tell"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const goalRu="Повторить весь модуль «Сколько?»: числа 100–1 000 000 и цены («Билет стоит 300 рублей»), формулу «1 / 2–4 / 5+» («1 стол, 2 стола, 5 столов»), даты («двадцать первого марта») и год («в 2026 году»). Написать итоговый тест и «Формат ТРКИ».";
const goalUz="«Сколько?» modulini takrorlash: 100–1 000 000 sonlar va narxlar («Билет стоит 300 рублей»), «1 / 2–4 / 5+» formulasi («1 стол, 2 стола, 5 столов»), sanalar («двадцать первого марта») va yil («в 2026 году»). Yakuniy test va «TRKI formati»ni topshirish.";
const goalEn="To review the whole module «Сколько?»: the numbers 100–1 000 000 and prices («Билет стоит 300 рублей»), the formula «1 / 2–4 / 5+» («1 стол, 2 стола, 5 столов»), dates («двадцать первого марта») and the year («в 2026 году»). To take the final test and the «TRKI format».";
const compUz=["Oʻzbek tilida sondan keyin ot oʻzgarmaydi: «besh kitob». Rus tilida ot oʻzgaradi, shakl uchta: 1 книга, 2 книги, 5 книг. Songa qarang!","Oʻzbekchada «21-martda» deymiz. Ruscha «двадцать первого марта» — «в» yoʻq, sonning oxirgi soʻzi oʻzgaradi. «2026-yilda» — «в 2026 году»."];
const compEn=["English has two forms: «1 book», «2 books». Russian has three: «1 книга», «2 книги», «5 книг». Look at the number!","In English you say «on the twenty-first of March». Russian has no «on»: «двадцать первого марта» (the last word of the number changes). «In 2026» is «в 2026 году»."];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Это итог модуля «Сколько?».`,`Bu «Сколько?» moduli yakuni.`,`This is the review of the module «Сколько?».`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Новое: «итого», порядковые слова в дате («какое число? — пятое», «какого числа? — пятого»), «в каком году?», «21 марта 2026 года». Остальное вы уже знаете (перевод — во вкладке «Слова»).","Yangi: «итого», sanadagi tartib soʻzlar («какое число? — пятое», «какого числа? — пятого»), «в каком году?», «21 марта 2026 года». Qolganini siz bilasiz (tarjimasi — «Lugʻat» boʻlimida).","New: «итого», the ordinal words in a date («какое число? — пятое», «какого числа? — пятого»), «в каком году?», «21 марта 2026 года». You already know the rest (the translations are in the «Words» tab).")}
${grid}
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Числа 100–1 000 000 и цены","1. 100–1 000 000 sonlar va narxlar","1. The numbers 100–1 000 000 and prices")}
${P("Числа 100–900 — особые слова, их надо выучить. Дальше числа читаем как раньше: 125 — сто двадцать пять.","Yuzliklar — alohida soʻzlar, ularni yodlash kerak. Keyin sonlarni avvalgidek oʻqiymiz: 125 — сто двадцать пять.","The hundreds are special words: learn them. After that we read numbers as before: 125 — сто двадцать пять.")}
${TBL([["Число","Son","Number"],["Слово","Soʻz","Word"]],[["100 · 200 · 300 · 400","сто · двести · триста · четыреста"],["500 · 600 · 700 · 800 · 900","пятьсот · шестьсот · семьсот · восемьсот · девятьсот"],["1 000 · 1 000 000","тысяча · миллион"]])}
${P("Цена: «Билет стоит 300 рублей. 2 билета — 600 рублей. Итого 600 рублей.»","Narx: «Билет стоит 300 рублей. 2 билета — 600 рублей. Итого 600 рублей.»","A price: «Билет стоит 300 рублей. 2 билета — 600 рублей. Итого 600 рублей.»")}
${HD("h3","","2. Одна формула: 1 · 2–4 · 5+","2. Bitta formula: 1 · 2–4 · 5+","2. One formula: 1 · 2–4 · 5+")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FRM)}</div>
${P("Слово после числа меняется. Смотрите на последнюю цифру числа: 1 — одна форма, 2, 3, 4 — другая, остальное — третья. «Тысяча» — тоже слово: 1 тысяча, 2 тысячи, 5 тысяч.","Sondan keyingi soʻz oʻzgaradi. Sonning oxirgi raqamiga qarang: 1 — bitta shakl, 2, 3, 4 — ikkinchi, qolgani — uchinchi. «Тысяча» ham shunday soʻz: 1 тысяча, 2 тысячи, 5 тысяч.","The word after the number changes. Look at the last digit of the number: 1 — one form, 2, 3, 4 — the second, all the rest — the third. «Тысяча» is also such a word: 1 тысяча, 2 тысячи, 5 тысяч.")}
${TBL([["Число","Son","Number"],["Форма","Shakl","Form"],["Пример","Misol","Example"]],[["1 · 21 · 31 · 101","стол","21 стол · 101 билет"],["2, 3, 4 · 22, 23, 24","стола","3 стола · 22 билета"],["5–20 · 25–30 · 100","столов","5 столов · 100 рублей"],["11 · 12 · 13 · 14",["всегда как 5+","doim 5+ kabi","always like 5+"],"11 столов · 14 рублей"]])}
${P("После «тысяча», «миллион» — всегда «рублей»: «21 тысяча рублей», «2 тысячи рублей», «1 000 000 рублей».","«Тысяча», «миллион» dan keyin doim «рублей»: «21 тысяча рублей», «2 тысячи рублей», «1 000 000 рублей».","After «тысяча», «миллион» — always «рублей»: «21 тысяча рублей», «2 тысячи рублей», «1 000 000 рублей».")}
${HD("h3","","3. Родительный мн.: -ов, -ей, ноль","3. Koʻplikdagi родительный: -ов, -ей, nol","3. The plural after 5+: -ов, -ей, zero")}
${P("Форму после «5» учим готовыми словами по группам.","«5» dan keyingi shaklni qoida bilan chiqarmaymiz: tayyor soʻzlarni guruhlar boʻyicha yodlaymiz.","We do not work out the form after «5» by a rule: we learn ready words by groups.")}
${TBL([["Группа","Guruh","Group"],["Слова","Soʻzlar","Words"]],[[["-ов","-ов","-ов"],"стол → столов · билет → билетов · урок → уроков · студент → студентов · магазин → магазинов · час → часов"],[["-ей","-ей","-ей"],"рубль → рублей · день → дней · тетрадь → тетрадей"],[["без окончания","nol (tugallanma yoʻq)","zero (no ending)"],"книга → книг · школа → школ · комната → комнат · слово → слов · минута → минут · окно → окон"]])}
${HD("h3","","4. Особые слова","4. Istisnolar","4. Exceptions")}
${TBL([["Слово","Soʻz","Word"],["1","1","1"],["2–4","2–4","2–4"],["5+","5+","5+"]],[["год","1 год","2 года","5 лет"],["друг","1 друг","2 друга","5 друзей"],["человек","1 человек","2 человека","5 человек"]])}
${NOTE(BT("11–14","11–14","11–14"),MT("Помните: 11, 12, 13, 14 — всегда как 5+: 11 лет, 12 лет, 14 лет, 11 книг. Слово «люди» — «много людей», а с числом — «5 человек».","Esda tuting: 11, 12, 13, 14 — doim 5+ kabi: 11 лет, 12 лет, 14 лет, 11 книг. «Люди» soʻzi — «много людей», son bilan esa — «5 человек».","Remember: 11, 12, 13, 14 are always like 5+: 11 лет, 12 лет, 14 лет, 11 книг. The word «люди» — «много людей», but with a number — «5 человек»."))}
${compare}
${HD("h3","","5. Даты и год","5. Sanalar va yil","5. Dates and the year")}
${P("Число называем порядковым словом: «двадцать первое». На вопрос «Какое число?» — «первое»; на вопрос «Какого числа?» («Когда?») — «первого». Меняется последнее слово.","Sanani tartib soʻz bilan aytamiz: «двадцать первое». «Какое число?» savoliga — «первое»; «Какого числа?» («Когда?») savoliga — «первого». Oxirgi soʻz oʻzgaradi.","We name the day with an ordinal word: «двадцать первое». To «Какое число?» — «первое»; to «Какого числа?» («Когда?») — «первого». The last word changes.")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["Какое сегодня число?","Сегодня двадцать первое марта."],["Какого числа Навруз? Когда Навруз?","Двадцать первого марта."],["Когда Новый год?","Первого января."],["Когда День независимости?","Первого сентября."]])}
${TBL([["Какое число?","Какое число?","Какое число?"],["Какого числа? Когда?","Какого числа? Когда?","Какого числа? Когда?"]],[["первое","первого"],["третье","третьего"],["пятое","пятого"],["двенадцатое","двенадцатого"],["двадцать первое","двадцать первого"]])}
${P("-ое → -ого; -ье → -ьего. В числе из двух слов меняется последнее слово.","-ое → -ого; -ье → -ьего. Ikki soʻzli sonda oxirgi soʻz oʻzgaradi.","-ое → -ого; -ье → -ьего. In a number of two words the last word changes.")}
${P("Год пишем цифрами. «В каком году?» — «В 2026 году.» В дате после месяца — «года»: «21 марта 2026 года».","Yilni raqam bilan yozamiz. «В каком году?» — «В 2026 году.» Toʻliq sanada oydan keyin — «года»: «21 марта 2026 года».","We write the year with digits. «В каком году?» — «В 2026 году.» In a full date after the month — «года»: «21 марта 2026 года».")}
${NOTE(BT("Не читаем год словами","Yilni soʻz bilan oʻqimaymiz","We do not read the year in words"),MT("Так говорят: «в … году», «… года». Почему — не объясняем сейчас. Год вслух читают порядковым словом — это мы пока не учим: читайте цифры.","Shunday aytiladi: «в … году», «… года». Buni hozircha tushuntirmaymiz. Yil ogʻzaki tartib soʻz bilan aytiladi — buni hozircha oʻrganmaymiz: raqamlarni oʻqing.","This is how it is said: «в … году», «… года». We do not explain this yet. Aloud, a year is read with an ordinal word — we do not learn that yet: just read the digits."))}
${HD("h2","part","Часть 3. Итог модуля «Сколько?»","3-qism. «Сколько?» moduli yakuni","Part 3. Review of the module «Сколько?»")}
${P("Все пять уроков модуля — в одной таблице. Новых форм здесь нет.","Modulning barcha besh darsi bitta jadvalda. Bu yerda yangi shakllar yoʻq.","All five lessons of the module in one table. There are no new forms here.")}
${TBL([["Урок","Dars","Lesson"],["Тема","Mavzu","Topic"],["Модель","Model","Model"]],[["2.1",["Числа 100–1 000 000, цены","100–1 000 000 sonlar, narxlar","The numbers 100–1 000 000, prices"],"250 — двести пятьдесят. Чай стоит 120 рублей."],["2.2",["1 · 2–4 · 5+","1 · 2–4 · 5+","1 · 2–4 · 5+"],"1 билет · 2 билета · 5 билетов. 21 рубль, 22 рубля, 25 рублей."],["2.3",["Родительный мн.: -ов, -ей, ноль","Koʻplikdagi родительный: -ов, -ей, nol","The plural after 5+: -ов, -ей, zero"],"5 столов · 6 тетрадей · 30 книг."],["2.4",["Особые слова и 11–14","Istisnolar va 11–14","Exceptions and 11–14"],"5 лет · 5 друзей · 5 человек. 11 книг, 14 лет."],["2.5",["Даты и год","Sanalar va yil","Dates and the year"],"Двадцать первого марта. В 2026 году. 21 марта 2026 года."]])}
${HD("h2","part","Часть 4. Расскажите","4-qism. Gapirib bering","Part 4. Tell")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я могу прочитать: 200, 500, 1 000 и сказать цену: «Билет стоит 300 рублей».","Men oʻqiy olaman: 200, 500, 1 000 va narxni ayta olaman: «Билет стоит 300 рублей».","I can read 200, 500, 1 000 and say a price: «Билет стоит 300 рублей».")}</li>
<li>${NT("Я знаю формулу: 1 стол, 2 стола, 5 столов; 21 стол, 22 стола, 25 столов; 11 столов.","Men formulani bilaman: 1 стол, 2 стола, 5 столов; 21 стол, 22 стола, 25 столов; 11 столов.","I know the formula: 1 стол, 2 стола, 5 столов; 21 стол, 22 стола, 25 столов; 11 столов.")}</li>
<li>${NT("Я могу сказать дату: «Двадцать первого марта» и год: «В 2026 году».","Men sanani ayta olaman: «Двадцать первого марта» va yilni: «В 2026 году».","I can say a date: «Двадцать первого марта» and a year: «В 2026 году».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Слова: «${tabN("voc")}» → «Учить». «Тренажёр» → «Микс»: 20 заданий.`,`Soʻzlar: «${tabN("voc")}» → «Oʻrganish». «Trenajyor» → «Aralash»: 20 ta topshiriq.`,`Words: «${tabN("voc")}» → «Learn». «Trainer» → «Mix»: 20 tasks.`)}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT(`«Тест»: тест урока (весь модуль) и «Формат ТРКИ» — сначала читайте текст, потом отвечайте, без подсказок.`,`«Test»: dars testi (butun modul boʻyicha) va «TRKI formati» — avval matnni oʻqing, keyin javob bering, maslahatsiz.`,`«Test»: the lesson test (on the whole module) and the «TRKI format» — read the text first, then answer, without hints.`)}</li></ol>
`;
};
