/* Теория урока A2-7.5 «Интересоваться, заниматься, знакомиться» (итог модуля A2-7 «С кем? Чем?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Сказать, чем вы интересуетесь и занимаетесь («Я интересуюсь музыкой», «Алишер занимается спортом»), и с кем знакомитесь («Я знакомлюсь с туристами»). Образовать форму «с кем?» для многих: друзья → с друзьями, дети → с детьми. Повторить весь модуль: с кем? чем? кем? где?`;
const goalUz=`Nimaga qiziqishingiz va nima bilan shugʻullanishingizni aytish («Я интересуюсь музыкой», «Алишер занимается спортом») hamda kim bilan tanishishingizni aytish («Я знакомлюсь с туристами»). Koʻp odam uchun «с кем?» shaklini yasash: друзья → с друзьями, дети → с детьми. Butun modulni takrorlash: с кем? чем? кем? где?`;
const goalEn=`To say what you are interested in and what you do («Я интересуюсь музыкой», «Алишер занимается спортом»), and whom you get acquainted with («Я знакомлюсь с туристами»). To make the form «с кем?» for many: друзья → с друзьями, дети → с детьми. To review the whole module: с кем? чем? кем? где?`;
const compUz=[`Oʻzbek tilida «qiziqmoq» -ga qoʻshimchasi bilan keladi: «musiqaga qiziqaman». Ruscha: «интересуюсь музыкой» — «чем?» shakli; «с» ham, -ga ham yoʻq.`,`«Sport bilan shugʻullanaman» — ruscha «занимаюсь спортом». «Bilan» ni «с» deb tarjima qilmang: «с спортом» deb boʻlmaydi.`];
const compEn=[`English says «interested in music». Russian uses the form «чем?» with no preposition: «Я интересуюсь музыкой».`,`English says «I do sport». Russian says «Я занимаюсь спортом». Do not add «с»: not «с спортом».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.";
const FORMULA_TR_UZ="„С кем? Чем?“ = kim bilan? nima bilan? — с подру́гой = doʻsti (f.) bilan, с бра́том = aka bilan, ру́чкой = ruchka bilan, с друзья́ми = doʻstlar bilan: -ой / -ом / -ем / -ами / -ями.";
const FORMULA_TR_EN="„С кем? Чем?“ = with whom? with what? — с подру́гой = with a friend (f.), с бра́том = with a brother, ру́чкой = with a pen, с друзья́ми = with friends: -ой / -ом / -ем / -ами / -ями.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Познакомьтесь!","Tanishuv","Meeting people"),NT("Так говорят: «Познакомьтесь: это Реза». Ответ: «Очень приятно!» По-узбекски: «Tanishing: bu Reza» — «Tanishganimdan xursandman».","Ikki kishini tanishtirishda aytiladi: «Познакомьтесь: это Реза». Javob: «Очень приятно!» Oʻzbekcha: «Tanishing: bu Reza» — «Tanishganimdan xursandman».","When you introduce two people, you say: «Познакомьтесь: это Реза». The answer: «Очень приятно!» This is like «Meet Reza» — «Nice to meet you»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Интересоваться и заниматься — чем?","1. Интересоваться и заниматься — чем?","1. Интересоваться и заниматься — чем?")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("После глаголов «интересоваться» и «заниматься» слово стоит в форме «чем?» (творительный падеж) — без «с»: «интересоваться музыкой», «заниматься спортом».","«Интересоваться» va «заниматься» feʼllaridan keyin soʻz «чем?» shaklida turadi (tvoritelnyy kelishigi) — «с» siz: «интересоваться музыкой», «заниматься спортом».","After the verbs «интересоваться» and «заниматься» the word is in the form «чем?» (the instrumental case) — without «с»: «интересоваться музыкой», «заниматься спортом».")}
${TBL([["Что?","Nima?","What?"],["Чем?","Nima bilan?","With what?"],["Окончание","Oxiri","The ending"]],[["музыка","музыкой","-а → -ой"],["литература","литературой","-а → -ой"],["фотография","фотографией","-ия → -ией"],["спорт","спортом","+ -ом"],["русский язык","русским языком",["готовое выражение","tayyor ibora","a ready phrase"]]])}
${TBL([["Кто?","Kim?","Who?"],["интересоваться","интересоваться","интересоваться"],["заниматься","заниматься","заниматься"],["знакомиться","знакомиться","знакомиться"]],[["я","интересуюсь","занимаюсь","знакомлюсь"],["ты","интересуешься","занимаешься","знакомишься"],["он, она","интересуется","занимается","знакомится"],["мы","интересуемся","занимаемся","знакомимся"],["вы","интересуетесь","занимаетесь","знакомитесь"],["они","интересуются","занимаются","знакомятся"]])}
${HD("h3","","2. Знакомиться — с кем?","2. Знакомиться — с кем?","2. Знакомиться — с кем?")}
${P("После «знакомиться» нужно «с» + форма «с кем?»: «Я знакомлюсь с Алишером», «Ахмад знакомится с туристами». «Познакомьтесь: это Реза» — после «это» имя не меняется.","«Знакомиться» dan keyin «с» + «с кем?» shakli kerak: «Я знакомлюсь с Алишером», «Ахмад знакомится с туристами». «Познакомьтесь: это Реза» — «это» dan keyin ism oʻzgarmaydi.","After «знакомиться» you need «с» + the form «с кем?»: «Я знакомлюсь с Алишером», «Ахмад знакомится с туристами». «Познакомьтесь: это Реза» — after «это» the name does not change.")}
${TBL([["Глагол","Feʼl","The verb"],["Что дальше?","Keyin nima?","What next?"]],[["интересоваться","фотографией (чем?, без «с»)"],["заниматься","спортом (чем?, без «с»)"],["знакомиться","с туристами (с кем?, с «с»)"]])}
${HD("h3","","3. Много людей: -ами / -ями","3. Koʻp odam: -ами / -ями","3. Many people: -ами / -ями")}
${P("Когда людей много, окончание — -ами или -ями. Эти слова удобно учить готовыми: «с друзьями», «с детьми», «с людьми».","Odamlar koʻp boʻlsa, oxiri -ами yoki -ями. Bu soʻzlarni tayyor holda yodlash qulay: «с друзьями», «с детьми», «с людьми».","When there are many people, the ending is -ами or -ями. It is easy to learn these words as ready phrases: «с друзьями», «с детьми», «с людьми».")}
${TBL([["Кто? (много)","Kim? (koʻp)","Who? (many)"],["С кем? (много)","Kim bilan? (koʻp)","With whom? (many)"],["Окончание","Oxiri","The ending"]],[["туристы","с туристами","-ы → -ами"],["студенты","со студентами","-ы → -ами"],["коллеги","с коллегами","-и → -ами"],["родители","с родителями","-и → -ями"],["друзья","с друзьями","-я → -ями"],["дети","с детьми",["готовое слово","tayyor soʻz","a ready word"]],["люди","с людьми",["готовое слово","tayyor soʻz","a ready word"]]])}
${P("Перед «студентами» — «со»: «со студентами» (как «со мной»).","«Студентами» dan oldin — «со»: «со студентами» («со мной» kabi).","Before «студентами» — «со»: «со студентами» (like «со мной»).")}
${compare}
${HD("h2","part","Часть 3. Итог модуля «С кем? Чем?»","3-qism. «С кем? Чем?» moduli yakuni","Part 3. The module «С кем? Чем?» in a nutshell")}
${P("Вот всё, что вы узнали в этом модуле. Одна формула — пять окончаний: -ой / -ом / -ем / -ами / -ями.","Bu modulda oʻrganganlaringiz shu. Bitta formula — beshta oxir: -ой / -ом / -ем / -ами / -ями.","This is everything you learned in this module. One formula — five endings: -ой / -ом / -ем / -ами / -ями.")}
${TBL([["Урок","Dars","Lesson"],["Вопрос","Savol","Question"],["Пример","Misol","Example"]],[["7.1",["С кем? (вместе)","С кем? (birga)","С кем? (together)"],"Я гуляю с подругой. Я живу с родителями."],["7.2",["Чем? (инструмент)","Чем? (vosita)","Чем? (a tool)"],"Я пишу ручкой. Мы едем поездом."],["7.3",["Кем? (профессия)","Кем? (kasb)","Кем? (a job)"],"Он работает врачом. Она будет учительницей."],["7.4",["Где? (место)","Qayerda? (joy)","Where? (a place)"],"Лампа над столом. Машина перед домом."],["7.5",["Интересоваться, заниматься, знакомиться","Интересоваться, заниматься, знакомиться","Интересоваться, заниматься, знакомиться"],"Я интересуюсь музыкой. Я знакомлюсь с туристами."]])}
${TBL([["Слово","Soʻz","The word"],["Окончание","Oxiri","The ending"],["Пример","Misol","Example"]],[["подруга, сестра, музыка, Нодира","-а → -ой","с подругой, сестрой, музыкой, Нодирой"],["брат, друг, спорт, Алишер","+ -ом","с братом, другом, спортом, Алишером"],["учитель","-ь → -ем","с учителем"],["друзья, студенты, коллеги","-ями / -ами","с друзьями, студентами, коллегами"]])}
${P("«Нужен ли предлог?» — «Чем?» без «с» после «интересоваться», «заниматься» и для инструмента (ручкой, поездом). «С кем?» с «с» — для людей (с подругой, с друзьями). «Кем?» — только после «работать», «быть», «стать» (врачом, учителем).","«Predlog kerakmi?» — «Чем?» «с» siz: «интересоваться», «заниматься» dan keyin va vosita uchun (ручкой, поездом). «С кем?» «с» bilan — odamlar uchun (с подругой, с друзьями). «Кем?» — faqat «работать», «быть», «стать» dan keyin (врачом, учителем).","«Is a preposition needed?» — «Чем?» without «с» after «интересоваться», «заниматься» and for a tool (ручкой, поездом). «С кем?» with «с» — for people (с подругой, с друзьями). «Кем?» — only after «работать», «быть», «стать» (врачом, учителем).")}
${HD("h2","part","Часть 4. Образцы","4-qism. Namunalar","Part 4. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я интересуюсь музыкой», «Алишер занимается спортом», «Ахмад знакомится с туристами».","Men aytaman: «Я интересуюсь музыкой», «Алишер занимается спортом», «Ахмад знакомится с туристами».","I say: «Я интересуюсь музыкой», «Алишер занимается спортом», «Ахмад знакомится с туристами».")}</li>
<li>${NT("Я знаю: -а → -ой (музыкой), + -ом (спортом), -ы / -и → -ами (туристами, коллегами), -я → -ями (друзьями); готовые слова: детьми, людьми.","Men bilaman: -а → -ой (музыкой), + -ом (спортом), -ы / -и → -ами (туристами, коллегами), -я → -ями (друзьями); tayyor soʻzlar: детьми, людьми.","I know: -а → -ой (музыкой), + -ом (спортом), -ы / -и → -ами (туристами, коллегами), -я → -ями (друзьями); ready words: детьми, людьми.")}</li>
<li>${NT("Я могу сказать: «Познакомьтесь: это Реза», «Очень приятно».","Men ayta olaman: «Познакомьтесь: это Реза», «Очень приятно».","I can say: «Познакомьтесь: это Реза», «Очень приятно».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока (весь модуль) и «Формат ТРКИ» — без подсказок.","«Test»: dars testi (butun modul) va «TRKI formati» — maslahatsiz.","«Test»: the lesson test (the whole module) and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
