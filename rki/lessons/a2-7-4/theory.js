/* Теория урока A2-7.4 «Над, под, перед, за, между, рядом с» (модуль A2-7 «С кем? Чем?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, где что находится: «Лампа над столом», «Кошка под столом», «Машина перед домом», «Банк за парком», «Магазин между банком и школой», «Метро рядом с банком». Образовать форму после предлога: стол → над столом, школа → перед школой. Отличить «в парке», «на столе» от «за парком», «над столом».`;
const goalUz=`Nima qayerda turganini aytish: «Лампа над столом», «Кошка под столом», «Машина перед домом», «Банк за парком», «Магазин между банком и школой», «Метро рядом с банком». Predlogdan keyingi shaklni yasash: стол → над столом, школа → перед школой. «В парке», «на столе» ni «за парком», «над столом» dan farqlash.`;
const goalEn=`To say where things are: «Лампа над столом», «Кошка под столом», «Машина перед домом», «Банк за парком», «Магазин между банком и школой», «Метро рядом с банком». To make the form after the preposition: стол → над столом, школа → перед школой. To tell «в парке», «на столе» from «за парком», «над столом».`;
const compUz=[`Oʻzbek tilida joy soʻzi soʻzdan keyin keladi: «stol tepasida», «uy oldida», «park orqasida», «bank yonida». Ruscha predlog soʻzdan oldin turadi: «над столом», «перед домом», «за парком», «рядом с банком».`,`Ruscha predlogdan keyin soʻz oxiri oʻzgaradi: -ом, -ой. «Над стол» — xato. Toʻgʻrisi: «над столом».`,`«Рядом с метро» — «metro yonida». Bu yerda «с» — «bilan» emas, predlogning bir qismi.`,`«Между банком и школой» — «bank bilan maktab orasida». Ikkala soʻz ham oʻzgaradi: -ом, -ой.`];
const compEn=[`English also puts the preposition before the noun («above the table», «behind the park»), but the noun does not change. In Russian the noun changes: «над столом», «за парком».`,`Do not say «над стол» or «за парк». After these prepositions the ending is -ом or -ой.`,`«Рядом с метро» means «next to the metro». The «с» here is a part of the preposition, not «with».`,`«Между банком и школой» is «between the bank and the school». Both words change: -ом, -ой.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.";
const FORMULA_TR_UZ="„С кем? Чем?“ = kim bilan? nima bilan? — с подру́гой = doʻsti (f.) bilan, с бра́том = aka bilan, ру́чкой = ruchka bilan, с друзья́ми = doʻstlar bilan: -ой / -ом / -ем / -ами / -ями.";
const FORMULA_TR_EN="„С кем? Чем?“ = with whom? with what? — с подру́гой = with a friend (f.), с бра́том = with a brother, ру́чкой = with a pen, с друзья́ми = with friends: -ой / -ом / -ем / -ами / -ями.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Махалля","Mahalla","The mahalla"),NT("В узбекской махалле соседи хорошо знают друг друга. Гостя встречают словом «Marhamat!» и чаем.","Oʻzbek mahallasida qoʻshnilar bir-birini yaxshi biladi va nima qayerda ekanini doim aytib berishadi. Mehmonni «Marhamat!» soʻzi va choy bilan kutib olishadi.","In an Uzbek mahalla the neighbours know each other well and always tell you where things are. A guest is met with the word «Marhamat!» and with tea."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: столо́м, до́мом, па́рком, шко́лой, окно́м, магази́ном, ба́нком, пе́ред, ме́жду, ря́дом. Предлог читается вместе со следующим словом: «над столо́м», «за па́рком», «ря́дом с ба́нком» — как одно слово.","Urgʻu: столо́м, до́мом, па́рком, шко́лой, окно́м, магази́ном, ба́нком, пе́ред, ме́жду, ря́дом. Predlog keyingi soʻz bilan birga oʻqiladi: «над столо́м», «за па́рком», «ря́дом с ба́нком» — bitta soʻz kabi.","Stress: столо́м, до́мом, па́рком, шко́лой, окно́м, магази́ном, ба́нком, пе́ред, ме́жду, ря́дом. A preposition is read together with the next word: «над столо́м», «за па́рком», «ря́дом с ба́нком» sound like one word.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Где? Над, под, перед, за, между, рядом с","1. Где? Над, под, перед, за, между, рядом с","1. Где? Над, под, перед, за, между, рядом с")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке: предлоги места — над, под, перед, за, между, рядом с. Вопрос — «где?». После предлога слово стоит в форме «чем?»: -ом или -ой (творительный падеж). Предлог — перед словом, окончание меняется.","Bu darsda: joy predloglari — над, под, перед, за, между, рядом с. Savol — «где?». Predlogdan keyin soʻz «чем?» shaklida turadi: -ом yoki -ой (tvoritelnyy kelishigi). Predlog soʻzdan oldin turadi, oxiri oʻzgaradi.","In this lesson: prepositions of place — над, под, перед, за, между, рядом с. The question is «где?». After the preposition the word is in the «чем?» form: -ом or -ой (the instrumental case). The preposition stands before the word, and the ending changes.")}
${TBL([["Что?","Nima?","What?"],["Где?","Qayerda?","Where?"],["Окончание","Oxiri","The ending"]],[["стол","над столом","+ -ом"],["дом","перед домом","+ -ом"],["парк","за парком","+ -ом"],["окно","под окном","-о → -ом"],["магазин","рядом с магазином","+ -ом"],["банк","за банком","+ -ом"],["школа","перед школой","-а → -ой"],["метро","рядом с метро","не меняется"]])}
${P("Слово «метро» не меняется: рядом с метро. Другие слова после предлога в этом уроке не берём: учим эти готовые слова.","«Метро» soʻzi oʻzgarmaydi: рядом с метро. Bu darsda predlogdan keyin boshqa soʻzlarni olmaymiz: tayyor soʻzlarni oʻrganamiz.","The word «метро» does not change: рядом с метро. In this lesson we do not take other words after the preposition: we learn these ready words.")}
${HD("h3","","2. Над и под","2. Над и под","2. Над и под")}
${TBL([["Где?","Qayerda?","Where?"]],[["Лампа над столом."],["Картина над столом."],["Кошка под столом."],["Сумка под столом."],["Цветы под окном."]])}
${P("Над — наверху: лампа над столом (stol tepasida). Под — внизу: кошка под столом (stol tagida).","Над — tepada: лампа над столом (stol tepasida). Под — pastda: кошка под столом (stol tagida).","Над — higher up: лампа над столом (above the table). Под — lower down: кошка под столом (under the table).")}
${HD("h3","","3. Перед и за","3. Перед и за","3. Перед и за")}
${P("Вы идёте по улице: сначала банк, потом парк. Банк перед парком. Парк за банком.","Siz koʻchadan ketyapsiz: avval bank, keyin park. Bank park oldida. Park bank orqasida.","You walk along the street: first the bank, then the park. The bank is in front of the park. The park is behind the bank.")}
${TBL([["Сначала","Avval","First"],["Потом","Keyin","Then"],["Где?","Qayerda?","Where?"]],[["банк","парк","Банк перед парком. Парк за банком."],["школа","парк","Школа перед парком. Парк за школой."],["дом","магазин","Дом перед магазином. Магазин за домом."]])}
${P("Так же: «Машина перед домом», «Школа за парком». «Перед» и «за» не путайте: Банк за парком = Парк перед банком.","Xuddi shunday: «Машина перед домом», «Школа за парком». «Перед» va «за» ni aralashtirmang: Банк за парком = Парк перед банком.","The same way: «Машина перед домом», «Школа за парком». Do not mix «перед» and «за»: Банк за парком = Парк перед банком.")}
${HD("h3","","4. Между и рядом с","4. Между и рядом с","4. Между и рядом с")}
${P("Слева направо: банк, магазин, школа. Магазин в середине: между банком и школой. Слева — банк, справа — магазин: банк рядом с магазином.","Chapdan oʻngga: bank, doʻkon, maktab. Doʻkon oʻrtada: между банком и школой. Chapda — bank, oʻngda — doʻkon: банк рядом с магазином.","From left to right: bank, shop, school. The shop is in the middle: между банком и школой. On the left — a bank, on the right — a shop: банк рядом с магазином.")}
${TBL([["Где?","Qayerda?","Where?"]],[["Магазин между банком и школой."],["Школа между магазином и парком."],["Аптека рядом с банком."],["Метро рядом с банком."]])}
${P("После «между» два слова, оба в форме -ом / -ой, между ними «и»: между банком и школой.","«Между» dan keyin ikkita soʻz, ikkalasi -ом / -ой shaklida, ular orasida «и»: между банком и школой.","After «между» there are two words, both in -ом / -ой, with «и» between them: между банком и школой.")}
${P("Рядом с кем? Вы знаете: со мной, с тобой, с ним, с ней, с нами, с вами, с ними. «Нодира рядом со мной», «Алишер рядом с ней».","Рядом с kim? Siz bilasiz: со мной, с тобой, с ним, с ней, с нами, с вами, с ними. «Нодира рядом со мной», «Алишер рядом с ней».","Next to whom? You know: со мной, с тобой, с ним, с ней, с нами, с вами, с ними. «Нодира рядом со мной», «Алишер рядом с ней».")}
${HD("h3","","5. Где? В парке — за парком","5. Где? В парке — за парком","5. Где? В парке — за парком")}
${TBL([["Предлог","Predlog","Preposition"],["Форма","Shakl","Form"]],[["в, на","в парке, на столе, в школе"],["над, под, перед, за, между, рядом с","над столом, за парком, перед школой"]])}
${P("«В парке» и «за парком» — разные места: после «в, на» окончание -е, после «над, под, перед, за» — -ом / -ой.","«В парке» — ichida. «За парком» — tashqarida, orqada. Bu har xil joylar: «в, на» dan keyin oxiri -е, «над, под, перед, за» dan keyin — -ом / -ой.","«В парке» is inside. «За парком» is outside, behind. These are different places: after «в, на» the ending is -е, after «над, под, перед, за» — -ом / -ой.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Предлог пишется отдельно: «над столом», «за парком», «рядом с метро». Перед «где?» запятой нет.","Predlog alohida yoziladi: «над столом», «за парком», «рядом с метро». «Где?» dan oldin vergul qoʻyilmaydi.","The preposition is written separately: «над столом», «за парком», «рядом с метро». There is no comma before the «где?» word.")}</li>
<li>${NT("Столом, домом, парком, окном, магазином, банком — «ом». Школой — «ой». Метро — без окончания.","Столом, домом, парком, окном, магазином, банком — «ом». Школой — «ой». Метро — oxirisiz.","Столом, домом, парком, окном, магазином, банком — «ом». Школой — «ой». Метро has no ending.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Лампа над столом», «Кошка под столом», «Банк за парком», «Магазин между банком и школой».","Men aytaman: «Лампа над столом», «Кошка под столом», «Банк за парком», «Магазин между банком и школой».","I say: «Лампа над столом», «Кошка под столом», «Банк за парком», «Магазин между банком и школой».")}</li>
<li>${NT("Я знаю: + -ом (столом, домом, парком, банком), -о → -ом (окном), -а → -ой (школой).","Men bilaman: + -ом (столом, домом, парком, банком), -о → -ом (окном), -а → -ой (школой).","I know: + -ом (столом, домом, парком, банком), -о → -ом (окном), -а → -ой (школой).")}</li>
<li>${NT("Я отличаю: «перед парком» (Банк перед парком) — «за парком» (Парк за банком).","Men farqlayman: «перед парком» (Банк перед парком) — «за парком» (Парк за банком).","I tell apart: «перед парком» (Банк перед парком) — «за парком» (Парк за банком).")}</li>
<li>${NT("Я могу сказать: «рядом со мной», «рядом с ним», «рядом с ней».","Men ayta olaman: «рядом со мной», «рядом с ним», «рядом с ней».","I can say: «рядом со мной», «рядом с ним», «рядом с ней».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} ${mR%10===1&&mR%100!==11?"минуты":"минут"}): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the needed letters are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
