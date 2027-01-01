/* Теория урока B1-2.4 «Управление глагола» (модуль B1-2 «Предлоги и значения падежей»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
const cell=(c,st)=>typeof c==="string"?`<td class="ru"${st}>${fmt(c)}</td>`:c.length===3?`<td${st}>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td${st}>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows,compact=1)=>{const st=compact?' style="padding:5px 2px"':"";const sd=compact?' style="padding:5px 2px;font-size:14px"':"";return `<div class="card tw"${compact?' style="padding:4px 4px"':""}><table${compact?` style="font-size:${compact===2?12:12.5}px"`:""}>${head?`<tr>${head.map(h=>`<th${st}>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>cell(c,sd)).join("")}</tr>`).join("")}</table></div>`};
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w).replace(/\s*\(.*\)\s*$/,""))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Выбрать падеж после глагола: у каждого глагола свой вопрос. Читать таблицу «глагол → вопрос → падеж»: интересоваться чем? зависеть от чего? нуждаться в чём? помогать кому?`;
const goalUz=`Feʼldan keyin kelishikni tanlash: har bir feʼlning oʻz savoli bor. «Feʼl → savol → kelishik» jadvalini oʻqish: интересоваться чем? зависеть от чего? нуждаться в чём? помогать кому?`;
const goalEn=`To choose the case after a verb: every verb has its own question. To read the table «verb → question → case»: интересоваться чем? зависеть от чего? нуждаться в чём? помогать кому?`;
const compUz=[`Oʻzbek tilida ham feʼl kelishik talab qiladi, lekin kelishiklar mos kelmaydi: «sportga qiziqaman» (-ga) — ruscha «интересуюсь спортом» (творительный); «itdan qoʻrqaman» (-dan) — ruscha «боюсь собаки» (родительный, predlogsiz); «ob-havoga bogʻliq» (-ga) — ruscha «зависит от погоды» (от + родительный); «yordamga muhtoj» (-ga) — ruscha «нуждается в помощи» (в + предложный); «doʻstimga yordam beraman» (-ga) — ruscha «помогаю другу» (дательный); «oʻgʻlimdan faxrlanaman» (-dan) — ruscha «горжусь сыном» (творительный, predlogsiz).`,`Xulosa: oʻzbekcha qoʻshimchaga qarab ruscha kelishikni tanlab boʻlmaydi. Feʼlni savoli bilan birga yodlang: интересоваться + чем?, бояться + чего?, помогать + кому?`];
const compEn=[`English verbs take other prepositions: interested IN, proud OF, afraid OF, depend ON, think ABOUT; «need» and «help» take no preposition. Russian does not translate the preposition: each verb has its own case. интересоваться, заниматься, увлекаться, гордиться — the instrumental (no preposition); бояться — the genitive (no preposition); зависеть от — the genitive; нуждаться в, думать о — the prepositional; помогать — the dative.`,`So the English preposition does not help: learn the verb together with its question: интересоваться + чем?, бояться + чего?, помогать + кому?`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Где́? Куда́? Отку́да? — в, на, из, с, у, к, от. Когда́? — че́рез, за, до, по́сле. Почему́? — из-за́, благодаря́, для.";
const FORMULA_TR_UZ="Где́? Куда́? Отку́да? = qayerda? qayerga? qayerdan? — в, на, из, с, у, к, от. Когда́? = qachon? — че́рез, за, до, по́сле. Почему́? = nega? — из-за́, благодаря́, для.";
const FORMULA_TR_EN="Где́? Куда́? Отку́да? = where? where to? from where? — в, на, из, с, у, к, от. Когда́? = when? — че́рез, за, до, по́сле. Почему́? = why? — из-за́, благодаря́, для.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Глагол и его вопрос","2. Feʼl va uning savoli","2. The verb and its question")}
${P("Глагол выбирает падеж. Это называется «управление». Учите глагол сразу с вопросом.","Feʼl kelishikni oʻzi tanlaydi. Bunga «boshqaruv» (управление) deyiladi. Feʼlni darrov savoli bilan yodlang.","The verb chooses the case. This is called «government» (управление). Learn the verb together with its question.")}
${TBL([["Глагол","Feʼl","Verb"],["Вопрос","Savol","Question"],["Пример","Misol","Example"]],[["интересоваться","чем?","Я интересуюсь спортом."],["заниматься","чем?","Он занимается музыкой."],["увлекаться","чем?","Она увлекается фотографией."],["гордиться","кем? чем?","Мы гордимся сыном."],["зависеть","от чего?","Всё зависит от погоды."],["бояться","чего?","Я боюсь темноты."],["помогать","кому?","Я помогаю другу."],["нуждаться","в чём?","Он нуждается в помощи."],["думать","о ком? о чём?","Я думаю о семье."]])}
${P("чем? кем? — творительный; чего? от чего? — родительный; кому? — дательный; в чём? о чём? — предложный.","чем? кем? — творительный («bilan» — vosita maʼnosi); чего? от чего? — родительный (qaratqich); кому? — дательный (joʻnalish); в чём? о чём? — предложный (oʻrin-payt).","чем? кем? — instrumental; чего? от чего? — genitive; кому? — dative; в чём? о чём? — prepositional.")}
${compare}
${HD("h3","","3. Слова для моделей","3. Modellar uchun soʻzlar","3. Words for the models")}
${TBL([["Кто? Что?","Кто? Что?","Кто? Что?"],["Кем? Чем?","Кем? Чем?","Кем? Чем?"],["Чего?","Чего?","Чего?"],["Кому?","Кому?","Кому?"],["В чём? О ком?","В чём? О ком?","В чём? О ком?"]],[["спорт","спортом","спорта","спорту","спорте"],["музыка","музыкой","музыки","музыке","музыке"],["помощь","помощью","помощи","помощи","помощи"],["друг","другом","друга","другу","друге"],["сын","сыном","сына","сыну","сыне"],["родители","родителями","родителей","родителям","родителях"]])}
${P("Ещё: фотография — фотографией, фотографии. Окончание — по вопросу: чем? — -ом, -ой, -ей, -ью; чего? — -а, -ы, -и; кому? — -у, -е, -и; в чём? о чём? — -е, -и.","Yana: фотография — фотографией, фотографии. Oxiri savolga qarab tanlanadi: чем? — -ом, -ой, -ей, -ью; чего? — -а, -ы, -и; кому? — -у, -е, -и; в чём? о чём? — -е, -и.","Also: фотография — фотографией, фотографии. The ending follows the question: чем? — -ом, -ой, -ей, -ью; чего? — -а, -ы, -и; кому? — -у, -е, -и; в чём? о чём? — -е, -и.")}
${HD("h3","","4. Предлог или без предлога","4. Predlog yoki predlogsiz","4. A preposition or none")}
${P("Без предлога: интересоваться, заниматься, увлекаться, гордиться, бояться, помогать. С предлогом: зависеть от, нуждаться в, думать о (об: об успехе, об экзамене).","Predlogsiz: интересоваться, заниматься, увлекаться, гордиться, бояться, помогать. Predlog bilan: зависеть от, нуждаться в, думать о (об — unlidan oldin: об успехе, об экзамене).","No preposition: интересоваться, заниматься, увлекаться, гордиться, бояться, помогать. With a preposition: зависеть от, нуждаться в, думать о (об before a vowel: об успехе, об экзамене).")}
${HD("h3","","5. Формы глагола","5. Feʼl shakllari","5. Verb forms")}
${TBL([["Глагол","Feʼl","Verb"],["я, ты","men, sen","I, you"],["он, она, они","u, ular","he, she, they"]],[["интересоваться","интересуюсь, интересуешься","интересуется, интересуются"],["заниматься","занимаюсь, занимаешься","занимается, занимаются"],["увлекаться","увлекаюсь, увлекаешься","увлекается, увлекаются"],["гордиться","горжусь, гордишься","гордится, гордятся"],["зависеть","—","зависит, зависят"],["бояться","боюсь, боишься","боится, боятся"],["нуждаться","нуждаюсь, нуждаешься","нуждается, нуждаются"]])}
${HD("h3","","6. Ошибки, которых надо избегать","6. Qochish kerak boʻlgan xatolar","6. Mistakes to avoid")}
${P("✗ «Я интересуюсь спорт» (нужно: спортом — чем?); ✗ «Она увлекается музыку» (музыкой); ✗ «Он боится собаку» (собаки — чего?); ✗ «Я помогаю друга» (другу — кому?); ✗ «Результат зависит погоды» (от погоды); ✗ «Он нуждается помощь» (в помощи); ✗ «Я горжусь сына» (сыном — кем?). После глагола слово не стоит в именительном падеже.","✗ «Я интересуюсь спорт» (kerak: спортом — чем?); ✗ «Она увлекается музыку» (музыкой); ✗ «Он боится собаку» (собаки — чего?); ✗ «Я помогаю друга» (другу — кому?); ✗ «Результат зависит погоды» (от погоды); ✗ «Он нуждается помощь» (в помощи); ✗ «Я горжусь сына» (сыном — кем?). Feʼldan keyin soʻz bosh kelishikda turmaydi.","✗ «Я интересуюсь спорт» (you need: спортом — чем?); ✗ «Она увлекается музыку» (музыкой); ✗ «Он боится собаку» (собаки — чего?); ✗ «Я помогаю друга» (другу — кому?); ✗ «Результат зависит погоды» (от погоды); ✗ «Он нуждается помощь» (в помощи); ✗ «Я горжусь сына» (сыном — кем?). After the verb the word is not in the nominative.")}
${HD("h2","part","Часть 3. Проверьте себя","3-qism. Oʻzingizni tekshiring","Part 3. Check yourself")}
<ul>
<li>${NT("Я знаю вопрос к глаголу: интересоваться чем? бояться чего? помогать кому? нуждаться в чём?","Men feʼlga savolni bilaman: интересоваться чем? бояться чего? помогать кому? нуждаться в чём?","I know the question for the verb: интересоваться чем? бояться чего? помогать кому? нуждаться в чём?")}</li>
<li>${NT("Я помню, где нужен предлог: зависеть от, нуждаться в, думать о.","Qayerda predlog kerakligini eslayman: зависеть от, нуждаться в, думать о.","I remember where a preposition is needed: зависеть от, нуждаться в, думать о.")}</li>
<li>${NT("Я ставлю слово в нужную форму: спортом, собаки, другу, в помощи, о семье.","Soʻzni kerakli shaklga qoʻyaman: спортом, собаки, другу, в помощи, о семье.","I put the word in the right form: спортом, собаки, другу, в помощи, о семье.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
