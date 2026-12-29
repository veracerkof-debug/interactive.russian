/* Теория урока A2-2.4 «Исключения и 11–14» (модуль A2-2 «Сколько?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Сказать правильно: «5 друзей», «11 детей», «25 человек», «22 года», «12 лет». Знать четыре слова-исключения: друг, ребёнок, человек, год. Знать правило 11–14 и выбирать форму по последней цифре числа.`;
const goalUz=`Toʻgʻri aytish: «5 друзей», «11 детей», «25 человек», «22 года», «12 лет». Toʻrtta istisno soʻzni bilish: друг, ребёнок, человек, год. 11–14 qoidasini bilish va shaklni sonning oxirgi raqami boʻyicha tanlash.`;
const goalEn=`To say it correctly: «5 друзей», «11 детей», «25 человек», «22 года», «12 лет». To know four exception words: друг, ребёнок, человек, год. To know the rule for 11–14 and to choose the form by the last digit of the number.`;
const compUz=[`Oʻzbek tilida son bilan ot birlikda turadi: «5 ta doʻst», «12 yosh», «25 kishi» — shakl oʻzgarmaydi. Ruscha shakl sonning oxirgi raqamiga bogʻliq. 11–14 ga alohida eʼtibor bering: «11 друзей», «12 лет».`];
const compEn=[`In English a noun is plural after every number except exactly 1: «21 friends», «22 friends». In Russian the last digit decides: 21 друг (like 1), 22 друга (like 2), 25 друзей (like 5). Pay special attention to 11–14: «11 друзей», «12 лет».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Смотрите","Qarang","Look"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Составьте","Tuzing","Make (a sentence)"],["Расставьте","Joylashtiring","Put in order"],["Ответьте","Javob bering","Answer"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Расскажите","Gapirib bering","Tell"],["Скажите","Ayting","Say"],["по образцу","namuna boʻyicha","by the model"],["по карточке","kartochka boʻyicha","by the card"],["формы готовы","shakllar tayyor","the forms are ready"],["каждое слово — один раз","har bir soʻz — bir marta","each word once"],["первое слово не меняйте","birinchi soʻzni oʻzgartirmang","do not change the first word"],["Да, так / Нет, не так","Ha, shunday / Yoʻq, unday emas","Yes, that is right / No, that is not right"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="После чисел: 1 → стол (именительный); 2, 3, 4 → стола (родительный ед.); 5 и больше → столов (родительный мн.)";
const FORMULA_UZ=FORMULA_RU;
const FORMULA_EN=FORMULA_RU;
const H3=(a,b,c)=>HD("h3","",a,b,c);
const HEAD3=[["1","1","1"],["2, 3, 4","2, 3, 4","2, 3, 4"],["5 …","5 …","5 …"]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Список слов: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Opa","Opa","Opa"),NT("Младший брат говорит старшей сестре «opa»; по-русски в диалоге просто имя: «Нодира».","Ukasi opasini «opa» deb chaqiradi; ruscha dialogda esa oddiy ism: «Нодира».","A younger brother calls his older sister «opa»; in the Russian dialogue it is just the name: «Нодира»."))}
${HD("h3","","Список слов","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: друг — дру́га — друзе́й; ребёнок (буква «ё» всегда под ударением) — ребёнка — дете́й; челове́к — челове́ка — люде́й; год — го́да — лет. В словах «друг», «год», «лет» гласная одна — знака ударения нет.","Urgʻu: друг — дру́га — друзе́й; ребёнок («ё» harfi doim urgʻuli) — ребёнка — дете́й; челове́к — челове́ка — люде́й; год — го́да — лет. «друг», «год», «лет» soʻzlarida unli bitta — urgʻu belgisi yoʻq.","The stress: друг — дру́га — друзе́й; ребёнок (the letter «ё» is always stressed) — ребёнка — дете́й; челове́к — челове́ка — люде́й; год — го́да — лет. The words «друг», «год», «лет» have one vowel — no stress mark.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Четыре слова: друг, ребёнок, человек, год","1. Toʻrtta soʻz: друг, ребёнок, человек, год","1. Four words: друг, ребёнок, человек, год")}
${P("Формула та же: после 1, после 2–4, после 5 и больше слово меняется. Но у этих четырёх слов форма после 5 — другая: просто запомните её.","Formula oʻsha: 1 dan, 2–4 dan va 5 dan keyin soʻz oʻzgaradi. Lekin shu toʻrtta soʻzda 5 dan keyingi shakl alohida — shunchaki yodlang: друг → друзей (г → з), ребёнок → детей (boshqa soʻz), год → лет (boshqa soʻz). «Человек» esa 5 dan keyin oʻzgarmaydi: 5 человек.","The formula is the same: after 1, after 2–4, after 5 and more the word changes. But these four words have a special form after 5 — just remember it: друг → друзей (г → з), ребёнок → детей (another word), год → лет (another word). «Человек» does not change after 5: 5 человек.")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${NT(FORMULA_RU,FORMULA_UZ,FORMULA_EN)}</div>
${ru?"":P("","Son 1 → oddiy shakl; 2, 3, 4 → birlikdagi qaratqich; 5 va undan katta → koʻplikdagi qaratqich.","Number 1 → the basic form; 2, 3, 4 → the genitive singular; 5 and more → the genitive plural.")}
${TBL([["Слово","Soʻz","Word"],...HEAD3],[["друг","1 друг","3 друга","5 друзей"],["ребёнок","1 ребёнок","3 ребёнка","5 детей"],["человек","1 человек","3 человека","5 человек"],["год","1 год","3 года","5 лет"]])}
${P("«Человек»: после числа — всегда «человек» (5 человек, 25 человек). «Людей» — только после «много» и «мало»: «В парке много людей.» «5 людей» говорить нельзя.","«Человек»: son bilan har doim «человек» (5 человек, 25 человек). «Людей» — faqat «много» va «мало» dan keyin: «В парке много людей.» «5 людей» deb boʻlmaydi.","«Человек»: after a number it is always «человек» (5 человек, 25 человек). «Людей» only after «много» and «мало»: «В парке много людей.» You cannot say «5 людей».")}
${HD("h3","","2. 11, 12, 13, 14 — как 5","2. 11, 12, 13, 14 — 5 kabi","2. 11, 12, 13, 14 — like 5")}
${P("Числа 11, 12, 13, 14 кончаются на 1, 2, 3, 4, но слово после них — как после 5: «11 друзей», «12 детей», «13 человек», «14 лет».","11, 12, 13, 14 sonlari 1, 2, 3, 4 bilan tugaydi, lekin ulardan keyingi soʻz 5 dan keyingidek: «11 друзей», «12 детей», «13 человек», «14 лет». «11 друг», «12 друга» deb boʻlmaydi.","The numbers 11, 12, 13, 14 end in 1, 2, 3, 4, but the word after them is the same as after 5: «11 друзей», «12 детей», «13 человек», «14 лет». Not «11 друг», not «12 друга».")}
${TBL([["Число","Son","Number"],["Слово","Soʻz","Word"],["Пример","Misol","Example"]],[["11, 12, 13, 14","друзей, детей, человек, лет","12 детей, 14 лет"],["1","друг · ребёнок · человек · год","1 друг, 1 год"],["2, 3, 4","друга · ребёнка · человека · года","3 друга, 2 года"]])}
${HD("h3","","3. 21, 22, 25 … — последняя цифра","3. 21, 22, 25 … — oxirgi raqam","3. 21, 22, 25 … — the last digit")}
${P("В числах 21, 22, 25 … смотрим только на последнюю цифру (кроме 11–14). 21 — как 1, 22 — как 2, 25 — как 5.","Katta sonlarda faqat oxirgi raqamga qaraymiz (11–14 dan tashqari). 21 — 1 kabi, 22 — 2 kabi, 25 — 5 kabi.","In big numbers look only at the last digit (except 11–14). 21 is like 1, 22 is like 2, 25 is like 5.")}
${TBL([["Число кончается на","Son oxiri","The number ends in"],["Слово","Soʻz","Word"],["Пример","Misol","Example"]],[[["1 (не 11)","1 (11 emas)","1 (not 11)"],"друг · год","21 друг, 31 год, 101 ребёнок"],[["2, 3, 4 (не 12–14)","2, 3, 4 (12–14 emas)","2, 3, 4 (not 12–14)"],"друга · года","22 года, 33 друга, 104 ребёнка"],["0, 5–9; 11–14","друзей · лет","25 лет, 40 детей, 111 друзей"]])}
${compare}
${HD("h3","","4. Сколько? Много, мало","4. Nechta? Много, мало","4. How many? Много, мало")}
${P("После «сколько», «много», «мало» — форма как после 5: «Сколько у тебя друзей?» «Сколько детей в классе?» «Сколько тебе лет?» «Много людей.»","«Сколько», «много», «мало» dan keyin — 5 dan keyingi shakl: «Сколько у тебя друзей?» «Сколько детей в классе?» «Сколько тебе лет?» «Много людей.»","After «сколько», «много», «мало» — the same form as after 5: «Сколько у тебя друзей?» «Сколько детей в классе?» «Сколько тебе лет?» «Много людей.»")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["— Сколько тебе лет?","— Мне 21 год."],["— Сколько у тебя друзей?","— У меня 14 друзей."],["— Сколько детей в классе?","— В классе 11 детей."],["— Сколько человек в классе?","— В классе 25 человек."]])}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Друг → друзей: «г» становится «з». Ребёнок → детей: другое слово. Человек: форма не меняется — пишем «человек».","Друг → друзей: «г» harfi «з» ga aylanadi. Ребёнок → детей: boshqa soʻz. Человек: shakl oʻzgarmaydi — «человек» deb yoziladi.","Друг → друзей: «г» becomes «з». Ребёнок → детей: another word. Человек: the form does not change — we write «человек».")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю четыре слова: друг — друзей, ребёнок — детей, человек — человек, год — лет.","Men toʻrtta soʻzni bilaman: друг — друзей, ребёнок — детей, человек — человек, год — лет.","I know the four words: друг — друзей, ребёнок — детей, человек — человек, год — лет.")}</li>
<li>${NT("Я знаю: 11, 12, 13, 14 — как 5 («12 детей», «14 лет»).","Men bilaman: 11, 12, 13, 14 — 5 kabi («12 детей», «14 лет»).","I know: 11, 12, 13, 14 are like 5 («12 детей», «14 лет»).")}</li>
<li>${NT("Я смотрю на последнюю цифру: 21 друг, 22 года, 25 лет.","Men oxirgi raqamga qarayman: 21 друг, 22 года, 25 лет.","I look at the last digit: 21 друг, 22 года, 25 лет.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the needed letters are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
