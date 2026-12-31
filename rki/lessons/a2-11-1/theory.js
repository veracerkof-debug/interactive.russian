/* Теория урока A2-11.1 «Потому что / поэтому» (модуль A2-11 «Потому что, чтобы, если»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Спросить «Почему?» и ответить «Потому что…». Сказать результат со словом «поэтому»: «Идёт дождь, поэтому я дома». Поставить запятую перед «потому что» и перед «поэтому».`;
const goalUz=`«Почему?» deb soʻrash va «Потому что…» deb javob berish. Natijani «поэтому» bilan aytish: «Идёт дождь, поэтому я дома». «Потому что» va «поэтому» dan oldin vergul qoʻyish.`;
const goalEn=`To ask «Почему?» and to answer «Потому что…». To say the result with «поэтому»: «Идёт дождь, поэтому я дома». To put a comma before «потому что» and before «поэтому».`;
const compUz=[`Oʻzbek tilida «chunki» va «shuning uchun» bor: «Men uydaman, chunki yomgʻir yogʻyapti» = «Я дома, потому что идёт дождь»; «Yomgʻir yogʻyapti, shuning uchun men uydaman» = «Идёт дождь, поэтому я дома». Tartib ham shunday.`,`Oʻzbek tilida sabab koʻpincha «yogʻgani uchun» shaklida aytiladi. Rus tilida bunday shakl yoʻq: «потому что» dan keyin alohida qism keladi: «потому что идёт дождь».`,`Diqqat: sababni oldin aytsangiz, «поэтому» ishlating: «Идёт дождь, поэтому я дома». «Потому что идёт дождь, я дома» demang: «потому что» natijadan keyin keladi: «Я дома, потому что идёт дождь».`];
const compEn=[`English has «because» and «so»: «I am at home because it is raining» = «Я дома, потому что идёт дождь»; «It is raining, so I am at home» = «Идёт дождь, поэтому я дома». The order of the parts is the same.`,`In English the comma before «because» and «so» is often not needed. In Russian the comma before «потому что» and «поэтому» is always needed.`,`Do not begin with «Потому что идёт дождь, я дома». Say the reason first with «поэтому» («Идёт дождь, поэтому я дома»), or the result first with «потому что» («Я дома, потому что идёт дождь»).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.";
const FORMULA_TR_UZ="Почему́? = nega? — потому́ что = chunki. Заче́м? = nima uchun? — что́бы = ... uchun. Когда́? Е́сли? = qachon? agar? — когда́, е́сли = qachon, agar.";
const FORMULA_TR_EN="Почему́? = why? — потому́ что = because. Заче́м? = what for? — что́бы = in order to. Когда́? Е́сли? = when? if? — когда́, е́сли = when, if.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("«Потому что» — два слова, ударение на «му»: потому что. «Что» здесь читается [што]: [патаму што]. «Поэтому» — одно слово, ударение на «э»: поэтому. Перед «потому что» и «поэтому» — небольшая пауза: это запятая.","«Потому что» — ikkita soʻz, urgʻu «му» da: потому что. Bu yerda «что» [што] deb oʻqiladi: [патаму што]. «Поэтому» — bitta soʻz, urgʻu «э» da: поэтому. «Потому что» va «поэтому» dan oldin qisqa pauza qiling: bu vergul.","«Потому что» is two words, the stress is on «му»: потому что. Here «что» is read [што]: [патаму што]. «Поэтому» is one word, the stress is on «э»: поэтому. Make a short pause before «потому что» and «поэтому»: this is the comma.")}</li>
<li>${NT("«Почему» и «потому» — разные слова: «Почему?» — вопрос, «потому что» — ответ.","«Почему» va «потому» — har xil soʻz: «Почему?» — savol, «потому что» — javob.","«Почему» and «потому» are different words: «Почему?» is a question, «потому что» is the answer.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Почему? — Потому что","1. Почему? — Потому что","1. Почему? — Потому что")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("«Почему?» спрашивает о причине. Причина — это ответ на вопрос «почему?»: «Почему ты дома? — Потому что идёт дождь». После «потому что» идёт отдельная часть: «потому что я болею», «потому что идёт дождь», а также короткая: «потому что поздно», «потому что темно».","«Почему?» sabab haqida soʻraydi. Sabab — «nega?» degan savolga javob: «Почему ты дома? — Потому что идёт дождь». «Потому что» dan keyin alohida qism keladi: «потому что я болею», «потому что идёт дождь» va qisqa qism: «потому что поздно», «потому что темно».","«Почему?» asks about the reason. The reason is the answer to «why?»: «Почему ты дома? — Потому что идёт дождь». After «потому что» comes a separate part: «потому что я болею», «потому что идёт дождь», and also a short one: «потому что поздно», «потому что темно».")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[
["Почему Нодира дома?","Потому что она болеет."],
["Почему магазин закрыт?","Потому что уже поздно."],
["Почему вы не пришли?","Потому что мы заняты."]])}
${HD("h3","","2. Поэтому — результат","2. Поэтому — natija","2. Поэтому — the result")}
${P("«Поэтому» говорит о результате. Сначала — причина, потом — «поэтому» и результат: «Идёт дождь, поэтому я дома». Причина слева, результат справа.","«Поэтому» natija haqida gapiradi. Avval — sabab, keyin — «поэтому» va natija: «Идёт дождь, поэтому я дома». Sabab chapda, natija oʻngda.","«Поэтому» speaks about the result. First comes the reason, then «поэтому» and the result: «Идёт дождь, поэтому я дома». The reason is on the left, the result is on the right.")}
${TBL([["Причина","Sabab","Reason"],["Результат","Natija","Result"]],[
["Идёт дождь,","поэтому я дома."],
["Магазин закрыт,","поэтому мы идём домой."],
["Нодира устала,","поэтому она идёт спать."]])}
${HD("h3","","3. Два порядка","3. Ikki tartib","3. Two orders")}
${P("Есть два порядка. «Потому что» ставим перед причиной, «поэтому» — перед результатом.","Ikki tartib bor. «Потому что» ni sababdan oldin, «поэтому» ni natijadan oldin qoʻyamiz.","There are two orders. We put «потому что» before the reason and «поэтому» before the result.")}
${TBL([["Порядок","Tartib","Order"],["Пример","Misol","Example"]],[
[["результат, потому что причина","natija, потому что sabab","the result, потому что the reason"],"Я дома, потому что идёт дождь."],
[["причина, поэтому результат","sabab, поэтому natija","the reason, поэтому the result"],"Идёт дождь, поэтому я дома."]])}
<div class="card"><p class="ru">${fmt("Автобус опоздал, потому что на дороге была пробка. = На дороге была пробка, поэтому автобус опоздал.")}</p></div>
${NOTE(BT("Не путайте","Adashtirmang","Do not mix up"),NT("Причину нельзя поставить после «поэтому»: не «Я дома, поэтому идёт дождь», а «Я дома, потому что идёт дождь». Спросите себя: что было сначала? Это причина.","Sababni «поэтому» dan keyin qoʻyib boʻlmaydi: «Я дома, поэтому идёт дождь» emas, «Я дома, потому что идёт дождь». Oʻzingizdan soʻrang: avval nima boʻldi? Bu — sabab.","The reason cannot stand after «поэтому»: not «Я дома, поэтому идёт дождь», but «Я дома, потому что идёт дождь». Ask yourself: what came first? That is the reason."))}
${HD("h3","","4. Запятая и написание","4. Vergul va yozilishi","4. The comma and the spelling")}
${P("Перед «потому что» и перед «поэтому» всегда ставим запятую: «Я дома, потому что идёт дождь». «Потому что» пишем в два слова, не «потомучто». Если «потому что» стоит в начале ответа, запятой нет: «— Почему ты дома? — Потому что идёт дождь».","«Потому что» dan oldin va «поэтому» dan oldin doim vergul qoʻyamiz: «Я дома, потому что идёт дождь». «Потому что» ikkita soʻz boʻlib yoziladi, «потомучто» emas. Agar «потому что» javobning boshida tursa, vergul yoʻq: «— Почему ты дома? — Потому что идёт дождь».","We always put a comma before «потому что» and before «поэтому»: «Я дома, потому что идёт дождь». «Потому что» is written as two words, not «потомучто». If «потому что» is at the beginning of an answer, there is no comma: «— Почему ты дома? — Потому что идёт дождь».")}
${TBL([["Верно","Toʻgʻri","Right"],["Неверно","Notoʻgʻri","Wrong"]],[
["Я дома, потому что идёт дождь.","Я дома потому что идёт дождь."],
["Идёт дождь, поэтому я дома.","Идёт дождь поэтому я дома."],
["Реза ждёт, потому что чай горячий.","Реза ждёт, потомучто чай горячий."]])}
${HD("h3","","5. Три слова вместе","5. Uchta soʻz birga","5. Three words together")}
${TBL([["Слово","Soʻz","Word"],["Что это","Bu nima","What it is"],["Пример","Misol","Example"]],[
["Почему?",["вопрос","savol","question"],"Почему ты дома?"],
["потому что",["причина","sabab","the reason"],"Я дома, потому что идёт дождь."],
["поэтому",["результат","natija","the result"],"Идёт дождь, поэтому я дома."]])}
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я спрашиваю «Почему?» и отвечаю «Потому что…»: «Почему ты дома? — Потому что идёт дождь».","Men «Почему?» deb soʻrayman va «Потому что…» deb javob beraman: «Почему ты дома? — Потому что идёт дождь».","I ask «Почему?» and answer «Потому что…»: «Почему ты дома? — Потому что идёт дождь».")}</li>
<li>${NT("Я говорю результат со словом «поэтому»: «Магазин закрыт, поэтому мы идём домой».","Men natijani «поэтому» bilan aytaman: «Магазин закрыт, поэтому мы идём домой».","I say the result with «поэтому»: «Магазин закрыт, поэтому мы идём домой».")}</li>
<li>${NT("Я знаю, где причина: после «потому что» и перед «поэтому».","Sabab qayerda ekanini bilaman: «потому что» dan keyin va «поэтому» dan oldin.","I know where the reason is: after «потому что» and before «поэтому».")}</li>
<li>${NT("Я ставлю запятую и пишу «потому что» в два слова.","Men vergul qoʻyaman va «потому что» ni ikkita soʻz qilib yozaman.","I put the comma and write «потому что» as two words.")}</li>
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
