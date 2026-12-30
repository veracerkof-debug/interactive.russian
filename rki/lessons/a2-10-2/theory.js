/* Теория урока A2-10.2 «Лучше, быстрее, больше» (модуль A2-10 «Какой? Лучше?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Говорить: «Поезд быстрее автобуса», «Поезд быстрее, чем автобус», «Нодира старше Алишера». Сказать «Это лучше», «Дайте дешевле». Знать слова: быстрее, интереснее, красивее, лучше, хуже, больше, меньше, дороже, дешевле, выше, ниже, старше.`;
const goalUz=`Solishtirish: «Поезд быстрее автобуса», «Поезд быстрее, чем автобус», «Нодира старше Алишера». «Это лучше», «Дайте дешевле» deb aytish. Soʻzlarni bilish: быстрее, интереснее, красивее, лучше, хуже, больше, меньше, дороже, дешевле, выше, ниже, старше.`;
const goalEn=`To compare: «Поезд быстрее автобуса», «Поезд быстрее, чем автобус», «Нодира старше Алишера». To say «Это лучше», «Дайте дешевле». To know the words: быстрее, интереснее, красивее, лучше, хуже, больше, меньше, дороже, дешевле, выше, ниже, старше.`;
const compUz=[`Oʻzbek tilida «-roq» bor: tez — tezroq. Rus tilida: быстрый — быстрее. Oʻzbekcha «avtobusdan» — ruscha «автобуса» (qaratqich kelishigi) yoki «чем автобус».`,`Oʻzbekcha «katta» — ham «большой», ham «старше». Ruscha: yosh — старше, kattalik va miqdor — больше, balandlik — выше.`,`Ruscha qiyoslash jinsga va songa moslashmaydi: он быстрее, она быстрее, они быстрее.`];
const compEn=[`English has -er and «more» (faster, more interesting). Russian has -ее: быстрее, интереснее. «Better», «worse» are special words, like лучше, хуже. «Than» is «чем» — or no word, with the genitive: faster than the bus = быстрее автобуса.`,`English «bigger» and «older» are different words in Russian: больше — size and quantity; старше — age; выше — height.`,`The Russian comparison does not change with gender or number: он быстрее, она быстрее, они быстрее.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Како́й? — но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше — сравне́ние. Са́мый большо́й — пе́рвый.";
const FORMULA_TR_UZ="Како́й? = qanday? но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше = solishtirish. Са́мый большо́й = eng katta.";
const FORMULA_TR_EN="Како́й? = what kind? но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше = comparison. Са́мый большо́й = the biggest.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение на первом слоге: лучше, хуже, больше, меньше, выше, ниже, старше. На втором: быстрее, красивее, дешевле. На последнем: дороже. В слове «интереснее» — на слоге «ре». В слове «чем» один слог: знака ударения нет.","Urgʻu birinchi boʻgʻinda: лучше, хуже, больше, меньше, выше, ниже, старше. Ikkinchida: быстрее, красивее, дешевле. Oxirgida: дороже. «Интереснее» soʻzida — «ре» boʻgʻinida. «Чем»da bitta boʻgʻin bor: urgʻu belgisi yoʻq.","Stress on the first syllable: лучше, хуже, больше, меньше, выше, ниже, старше. On the second: быстрее, красивее, дешевле. On the last: дороже. In «интереснее» — on the syllable «ре». The word «чем» has one syllable: no stress mark.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке — вторая часть формулы: «быстрее, лучше — сравнение». Как сказать, что один предмет или человек быстрее, дороже, старше другого.","Bu darsda — formulaning ikkinchi qismi: «быстрее, лучше — solishtirish». Bir narsa yoki odam ikkinchisidan tezroq, qimmatroq, kattaroq ekanini qanday aytish kerak.","This lesson is about the second part of the formula: «быстрее, лучше — comparison». How to say that one thing or person is faster, more expensive or older than another.")}
${HD("h3","","2. Слова на -ее","2. -ее bilan tugaydigan soʻzlar","2. Words with -ее")}
${TBL([["Слово","Soʻz","Word"],["Сравнение","Solishtirish","Comparison"],["Пример","Misol","Example"]],[["быстрый","быстрее","Поезд быстрее автобуса."],["интересный","интереснее","Книга интереснее журнала."],["красивый","красивее","Сад красивее двора."]])}
${P("-ый/-ий меняем на -ее: быстрый → быстрее. Эта форма не меняется: он быстрее, она быстрее, они быстрее.","Sifatning -ый/-ий oxiri tushadi, oʻrniga -ее qoʻshiladi: быстрый → быстрее. Bu shakl oʻzgarmaydi: он быстрее, она быстрее, они быстрее.","Replace -ый/-ий with -ее: быстрый → быстрее. This form does not change: он быстрее, она быстрее, они быстрее.")}
${HD("h3","","3. Особые слова","3. Alohida soʻzlar","3. Special words")}
${TBL([["Слово","Soʻz","Word"],["Сравнение","Solishtirish","Comparison"]],[["хороший","лучше"],["плохой","хуже"],["большой","больше"],["маленький","меньше"],["дорогой","дороже"],["дешёвый","дешевле"],["высокий","выше"],["низкий","ниже"],["старый","старше"]])}
${P("Эти слова нужно запомнить: правила здесь нет.","Bu soʻzlarni yodlash kerak: bu yerda qoida yoʻq.","You have to remember these words: there is no rule here.")}
${HD("h3","","4. «Чем» или родительный падеж","4. Ikki usul: «чем» yoki qaratqich kelishigi","4. Two ways: «чем» or the genitive")}
${TBL([["Без «чем»: родительный падеж","«Чем»siz: qaratqich kelishigi","Without «чем»: the genitive"],["С «чем»: в начальной форме","«Чем» bilan: boshlangʻich shaklda","With «чем»: in the base form"]],[["Поезд быстрее автобуса.","Поезд быстрее, чем автобус."],["Нодира старше Алишера.","Нодира старше, чем Алишер."],["Торт дороже хлеба.","Торт дороже, чем хлеб."]])}
${P("Родительный падеж вы уже знаете: автобус → автобуса, Алишер → Алишера, Нодира → Нодиры, хлеб → хлеба, машина → машины. После «чем» слово не меняется. Нельзя: быстрее, чем автобуса; быстрее автобус.","Qaratqich kelishigini bilasiz: автобус → автобуса, Алишер → Алишера, Нодира → Нодиры, хлеб → хлеба, машина → машины. «Чем»dan keyin soʻz oʻzgarmaydi. Boʻlmaydi: быстрее, чем автобуса; быстрее автобус.","You already know the genitive: автобус → автобуса, Алишер → Алишера, Нодира → Нодиры, хлеб → хлеба, машина → машины. After «чем» the word does not change. Wrong: быстрее, чем автобуса; быстрее автобус.")}
${HD("h3","","5. Это лучше. Дайте дешевле.","5. Это лучше. Дайте дешевле.","5. Это лучше. Дайте дешевле.")}
${P("Второго слова может не быть. Тогда всё понятно из ситуации: «Это лучше.» «Дайте, пожалуйста, дешевле.» «Говорите быстрее, пожалуйста.»","Ikkinchi soʻz boʻlmasligi mumkin. Unda vaziyatdan hammasi tushunarli: «Это лучше.» «Дайте, пожалуйста, дешевле» — arzonrogʻini bering. «Говорите быстрее, пожалуйста.»","The second word can be missing. Then it is clear from the situation: «Это лучше.» «Дайте, пожалуйста, дешевле» means «give me a cheaper one». «Говорите быстрее, пожалуйста.»")}
${HD("h3","","6. Слова для сравнения","6. Solishtirish soʻzlari","6. Words for comparing")}
${TBL([["Что?","Nima?","What?"],["Слово","Soʻz","Word"]],[[["возраст","yosh","age"],"старше"],[["размер, количество","kattalik, miqdor","size, quantity"],"больше, меньше"],[["высота","balandlik","height"],"выше, ниже"],[["цена","narx","price"],"дороже, дешевле"],[["скорость","tezlik","speed"],"быстрее"]])}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Перед «чем» всегда запятая: Поезд быстрее, чем автобус.","«Чем»dan oldin doim vergul: Поезд быстрее, чем автобус.","There is always a comma before «чем»: Поезд быстрее, чем автобус.")}</li>
<li>${NT("Без «чем» запятой нет: Поезд быстрее автобуса.","«Чем»siz vergul yoʻq: Поезд быстрее автобуса.","Without «чем» there is no comma: Поезд быстрее автобуса.")}</li>
<li>${NT("Нельзя: «более быстрее», «больше хорошо». Говорим: «быстрее», «лучше».","Boʻlmaydi: «более быстрее», «больше хорошо». Toʻgʻrisi: «быстрее», «лучше».","Wrong: «более быстрее», «больше хорошо». Right: «быстрее», «лучше».")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Поезд быстрее автобуса», «Нодира старше Алишера», «Торт дороже хлеба».","Men aytaman: «Поезд быстрее автобуса», «Нодира старше Алишера», «Торт дороже хлеба».","I say: «Поезд быстрее автобуса», «Нодира старше Алишера», «Торт дороже хлеба».")}</li>
<li>${NT("Я знаю: можно «быстрее автобуса» (родительный падеж) и «быстрее, чем автобус» (запятая и слово в начальной форме).","Men ikki usulni bilaman: «быстрее автобуса» (qaratqich kelishigi) va «быстрее, чем автобус» (vergul va boshlangʻich shakl).","I know two ways: «быстрее автобуса» (the genitive) and «быстрее, чем автобус» (a comma and the word in the base form).")}</li>
<li>${NT("Я помню особые слова: лучше, хуже, больше, меньше, дороже, дешевле, выше, ниже, старше.","Men alohida soʻzlarni eslayman: лучше, хуже, больше, меньше, дороже, дешевле, выше, ниже, старше.","I remember the special words: лучше, хуже, больше, меньше, дороже, дешевле, выше, ниже, старше.")}</li>
<li>${NT("Я могу сказать: «Это лучше. Дайте, пожалуйста, дешевле.»","Men ayta olaman: «Это лучше. Дайте, пожалуйста, дешевле.»","I can say: «Это лучше. Дайте, пожалуйста, дешевле.»")}</li>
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
