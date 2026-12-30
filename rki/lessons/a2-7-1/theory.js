/* Теория урока A2-7.1 «С кем? С подругой, с братом» (модуль A2-7 «С кем? Чем?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, с кем вы гуляете, обедаете, живёте и играете: «Я гуляю с подругой», «Я обедаю с мамой», «Я живу с родителями». Образовать форму «с кем?»: подруга → с подругой, брат → с братом. Отличить «кого?», «кому?» и «с кем?».`;
const goalUz=`Kim bilan sayr qilishingiz, tushlik qilishingiz, yashashingiz, oʻynashingiz va doʻst boʻlishingizni aytish: «Я гуляю с подругой», «Я обедаю с мамой», «Я живу с родителями». «С кем?» shaklini yasash: подруга → с подругой, брат → с братом. «Кого?», «кому?» va «с кем?» ni farqlash.`;
const goalEn=`To say whom you walk, have lunch, live and play with: «Я гуляю с подругой», «Я обедаю с мамой», «Я живу с родителями». To make the form «с кем?»: подруга → с подругой, брат → с братом. To tell «кого?», «кому?» and «с кем?» apart.`;
const compUz=[`Oʻzbek tilida «bilan» soʻzdan keyin keladi va oʻzgarmaydi: «dugonam bilan». Ruscha «с» soʻzdan oldin turadi, soʻzning oxiri oʻzgaradi: «с подругой».`,`«Bilan» ni «с» bilan almashtirib, soʻzni oʻzgartirmay qoʻymang: «с подруга» — xato. Toʻgʻri: «с подругой».`,`Ruscha «с» ham «bilan», ham «birga» maʼnosida: «Я гуляю с подругой» = «Men dugonam bilan sayr qilaman». «С» dan keyin -ой, -ом, -ем.`,`«Salomlashmoq» — ruscha «здороваться с учителем»: «с» + -ем.`];
const compEn=[`English says «with a friend» and the noun does not change. Russian says «с подругой»: the preposition «с» comes before the noun, and the noun gets an ending.`,`In English you «say hello to the teacher». In Russian you say hello «with» the teacher: «здороваться с учителем», «прощаться с подругой».`,`Do not say «с подруга» or «с брат». After «с» (together with someone) the ending is -ой, -ом or -ем.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.";
const FORMULA_TR_UZ="„С кем? Чем?“ = kim bilan? nima bilan? — с подру́гой = dugonasi bilan, с бра́том = aka bilan, ру́чкой = ruchka bilan, с друзья́ми = doʻstlar bilan: -ой / -ом / -ем / -ами / -ями.";
const FORMULA_TR_EN="„С кем? Чем?“ = with whom? with what? — с подру́гой = with a friend (f.), с бра́том = with a brother, ру́чкой = with a pen, с друзья́ми = with friends: -ой / -ом / -ем / -ами / -ями.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("В узбекской семье","Oʻzbek oilasida","In an Uzbek family"),NT("Семья часто обедает вместе, старших уважают. Поэтому в уроке так много «с мамой и с папой», «с родителями».","Oila koʻpincha birga tushlik qiladi, kattalarni hurmat qilishadi. Shuning uchun darsda «с мамой и с папой», «с родителями» koʻp uchraydi.","A family often has lunch together, and elders are respected. That is why the lesson has so many «с мамой и с папой» and «с родителями»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: подру́гой, сестро́й, ма́мой, па́пой, бра́том, дру́гом, учи́телем, Ноди́рой, Алише́ром, Ахма́дом, роди́телями. Слово «с» читается вместе со следующим словом: «с подру́гой» — как одно слово.","Urgʻu: подру́гой, сестро́й, ма́мой, па́пой, бра́том, дру́гом, учи́телем, Ноди́рой, Алише́ром, Ахма́дом, роди́телями. «С» keyingi soʻz bilan birga oʻqiladi: «с подру́гой» — bitta soʻz kabi.","Stress: подру́гой, сестро́й, ма́мой, па́пой, бра́том, дру́гом, учи́телем, Ноди́рой, Алише́ром, Ахма́дом, роди́телями. The word «с» is read together with the next word: «с подру́гой» sounds like one word.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. С кем? С подругой, с братом","1. С кем? С подругой, с братом","1. С кем? С подругой, с братом")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке: «с» + человек — «с кем?» (вместе): -ой (с подругой), -ом (с братом), -ем (с учителем). Это творительный падеж. Слово «с» стоит перед словом, а окончание меняется.","Bu darsda: «с» + odam — «с кем?» (birga): -ой (с подругой), -ом (с братом), -ем (с учителем). Bu — tvoritelnyy kelishigi. «С» soʻzdan oldin turadi, oxiri oʻzgaradi.","In this lesson: «с» + a person — «с кем?» (together): -ой (с подругой), -ом (с братом), -ем (с учителем). This is the instrumental case. The word «с» stands before the noun, and the ending changes.")}
${P("Вы уже знаете «со мной, с тобой, с ним, с ней, с нами, с вами, с ними». Теперь так же — с именами и словами: «с подругой», «с Алишером». Вопрос — «с кем?».","Siz «со мной, с тобой, с ним, с ней, с нами, с вами, с ними» ni bilasiz. Endi shunday — ismlar va soʻzlar bilan: «с подругой», «с Алишером». Savol — «с кем?».","You already know «со мной, с тобой, с ним, с ней, с нами, с вами, с ними». Now the same with names and words: «с подругой», «с Алишером». The question is «с кем?».")}
${TBL([["Кто?","Kim?","Who?"],["С кем?","Kim bilan?","With whom?"],["Окончание","Oxiri","The ending"]],[["подруга","с подругой","-а → -ой"],["сестра","с сестрой","-а → -ой"],["мама","с мамой","-а → -ой"],["папа","с папой","-а → -ой"],["Нодира","с Нодирой","-а → -ой"],["брат","с братом","+ -ом"],["друг","с другом","+ -ом"],["Алишер","с Алишером","+ -ом"],["однокла́ссник","с однокла́ссником","+ -ом"],["учитель","с учителем","-ь → -ем"]])}
${P("«Папа» — мужчина, но слово на -а: с папой. «Семья» и «родители» — готовые формы: «с семьёй», «с родителями». Запомните их как слова.","«Папа» — erkak, lekin soʻz -а bilan tugaydi: с папой. «Семья» va «родители» — tayyor shakllar: «с семьёй», «с родителями». Ularni soʻz kabi yodlang.","«Папа» is a man, but the word ends in -а: с папой. «Семья» and «родители» are ready forms: «с семьёй», «с родителями». Learn them as words.")}
${HD("h3","","2. Что делаем — с кем?","2. Что делаем — с кем?","2. Что делаем — с кем?")}
${TBL([["Что делаем?","Nima qilamiz?","What do we do?"],["С кем?","Kim bilan?","With whom?"]],[["гулять","Я гуляю с подругой."],["обедать","Нодира обедает с мамой."],["жить","Я живу с родителями."],["играть","Алишер играет в футбол с одноклассником."],["дружить","Я дружу с Нодирой."],["здороваться","Я здороваюсь с учителем."],["прощаться","Я прощаюсь с подругой."],["путешествовать","Ахмад путешествует с другом."],["разговаривать","Нодира разговаривает с подругой."]])}
${P("Вопрос: «С кем ты гуляешь?» Ответ: «С подругой.» Можно коротко: «С подругой.» Слово «с» всегда стоит перед словом «с кем?».","Savol: «С кем ты гуляешь?» Javob: «С подругой.» Qisqa aytish mumkin: «С подругой.» «С» doim «с кем?» soʻzidan oldin turadi.","The question: «С кем ты гуляешь?» The answer: «С подругой.» A short answer is fine: «С подругой.» The word «с» always stands before the «с кем?» word.")}
${HD("h3","","3. Со мной, с ним, с ней, с ними","3. Со мной, с ним, с ней, с ними","3. Со мной, с ним, с ней, с ними")}
${TBL([["С кем?","Kim bilan?","With whom?"],["Вместо слова","Soʻz oʻrniga","Instead of the word"]],[["Я гуляю с подругой.","Я гуляю с ней."],["Алишер играет с одноклассником.","Он играет с ним."],["Я живу с родителями.","Я живу с ними."],["Ты идёшь со мной? — Да, я иду с тобой."]])}
${HD("h3","","4. Кого? Кому? С кем?","4. Кого? Кому? С кем?","4. Кого? Кому? С кем?")}
${TBL([["Кого?","Kimni?","Whom?"],["Кому?","Kimga?","To whom?"],["С кем?","Kim bilan?","With whom?"]],[["Я вижу брата.","Я звоню брату.","Я гуляю с братом."],["Я вижу подругу.","Я звоню подруге.","Я гуляю с подругой."],["Я вижу учителя.","Я говорю учителю.","Я здороваюсь с учителем."]])}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«С» пишется отдельно: «с подругой», «с братом». Ударение: подру́гой, бра́том, учи́телем — на корне; сестро́й — на окончании.","«С» alohida yoziladi: «с подругой», «с братом». Urgʻu: подру́гой, бра́том, учи́телем — ildizda; сестро́й — oxirida.","«С» is written separately: «с подругой», «с братом». Stress: подру́гой, бра́том, учи́телем — on the root; сестро́й — on the ending.")}</li>
<li>${NT("Подругой, сестрой, мамой — в конце «ой». Братом, другом, Алишером — «ом». Учителем — «ем».","Подругой, сестрой, мамой — oxirida «ой». Братом, другом, Алишером — «ом». Учителем — «ем».","Подругой, сестрой, мамой — «ой» at the end. Братом, другом, Алишером — «ом». Учителем — «ем».")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я гуляю с подругой», «Я обедаю с мамой», «Алишер играет с одноклассником».","Men aytaman: «Я гуляю с подругой», «Я обедаю с мамой», «Алишер играет с одноклассником».","I say: «Я гуляю с подругой», «Я обедаю с мамой», «Алишер играет с одноклассником».")}</li>
<li>${NT("Я знаю: -а → -ой (с подругой, с мамой), + -ом (с братом, с другом), -ь → -ем (с учителем).","Men bilaman: -а → -ой (с подругой, с мамой), + -ом (с братом, с другом), -ь → -ем (с учителем).","I know: -а → -ой (с подругой, с мамой), + -ом (с братом, с другом), -ь → -ем (с учителем).")}</li>
<li>${NT("Я отличаю: «кого?» (брата), «кому?» (брату), «с кем?» (с братом).","Men farqlayman: «кого?» (брата), «кому?» (брату), «с кем?» (с братом).","I tell apart: «кого?» (брата), «кому?» (брату), «с кем?» (с братом).")}</li>
<li>${NT("Я могу заменить «с подругой» на «с ней», «с братом» на «с ним».","Men «с подругой» ni «с ней» ga, «с братом» ni «с ним» ga almashtira olaman.","I can replace «с подругой» with «с ней», «с братом» with «с ним».")}</li>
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
