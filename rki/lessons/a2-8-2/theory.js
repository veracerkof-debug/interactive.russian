/* Теория урока A2-8.2 «О ком? О чём?» (модуль A2-8 «Где и как?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, о ком и о чём вы думаете, говорите, читаете и рассказываете: «Я думаю о маме», «Мы говорим о работе», «Он рассказывает о Самарканде». Образовать форму «о ком? о чём?»: подруга → о подруге, школа → о школе. Выбрать «о», «об» или «обо»: об Алишере, об отпуске, обо мне. Отличить «о чём?» (тема) от «где?» (место).`;
const goalUz=`Kim va nima haqida oʻylashingiz, gapirishingiz, oʻqishingiz va gapirib berishingizni aytish: «Я думаю о маме», «Мы говорим о работе», «Он рассказывает о Самарканде». «О ком? о чём?» shaklini yasash: подруга → о подруге, школа → о школе. «О», «об» yoki «обо» ni tanlash: об Алишере, об отпуске, обо мне. «О чём?» (mavzu) va «где?» (joy) ni farqlash.`;
const goalEn=`To say whom and what you think, speak, read and talk about: «Я думаю о маме», «Мы говорим о работе», «Он рассказывает о Самарканде». To make the form «о ком? о чём?»: подруга → о подруге, школа → о школе. To choose «о», «об» or «обо»: об Алишере, об отпуске, обо мне. To tell «о чём?» (a topic) from «где?» (a place).`;
const compUz=[`Oʻzbek tilida «haqida» soʻzdan keyin keladi va soʻz oʻzgarmaydi: «ona haqida». Ruscha «о» soʻzdan oldin turadi, soʻzning oxiri oʻzgaradi: «о маме».`,`«Haqida» ni «о» bilan almashtirib, soʻzni oʻzgartirmay qoʻymang: «о мама» — xato. Toʻgʻri: «о маме».`,`«Kim haqida?» = «о ком?», «nima haqida?» = «о чём?». Odam haqida — «о ком?», narsa va mavzu haqida — «о чём?».`,`Ruscha «в Самарканде» — «Samarqandda» (joy), «о Самарканде» — «Samarqand haqida» (mavzu). Oxiri bir xil: -е.`];
const compEn=[`English says «about mom», and the noun does not change. Russian says «о маме»: the preposition «о» comes before the noun, and the noun gets an ending.`,`Do not say «о мама» or «о работа». After «о» (the topic) the ending is -е: «о маме», «о работе».`,`«About whom?» = «о ком?», «about what?» = «о чём?». A person — «о ком?», a thing or a topic — «о чём?».`,`«В Самарканде» is «in Samarkand» (a place), «о Самарканде» is «about Samarkand» (a topic). The ending is the same: -е.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="О ком? О чём? Где? — о маме, в доме, на столе, в саду, в городах: -е / -и / -у / -ах / -ях.";
const FORMULA_TR_UZ="„О ком? О чём? Где?“ = kim haqida? nima haqida? qayerda? — о ма́ме = ona haqida, в до́ме = uyda, на столе́ = stolda, в саду́ = bogʻda, в города́х = shaharlarda: -е / -и / -у / -ах / -ях.";
const FORMULA_TR_EN="„О ком? О чём? Где?“ = about whom? about what? where? — о ма́ме = about mom, в до́ме = in the house, на столе́ = on the table, в саду́ = in the garden, в города́х = in the cities: -е / -и / -у / -ах / -ях.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Вы и ты","Siz va sen","Вы and ты"),NT("В гостинице администратору и гостю удобно говорить на «вы»; друзьям и школьнику — на «ты»: «О чём вы хотите спросить?» — «О чём ты думаешь?»","Mehmonxonada administrator va mehmon bir-biriga «вы» deydi; doʻstlarga va maktab oʻquvchisiga — «ты»: «О чём вы хотите спросить?» — «О чём ты думаешь?»","In a hotel the administrator and the guest use «вы»; friends and a schoolboy use «ты»: «О чём вы хотите спросить?» — «О чём ты думаешь?»"))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: о ма́ме, о подру́ге, о бра́те, о рабо́те, о шко́ле, о го́роде, о кни́ге, о пого́де, об о́тпуске, о ша́хматах, о друзья́х, о роди́телях. Слово «о» читается вместе со следующим словом: «о ма́ме» — как одно слово.","Urgʻu: о ма́ме, о подру́ге, о бра́те, о рабо́те, о шко́ле, о го́роде, о кни́ге, о пого́де, об о́тпуске, о ша́хматах, о друзья́х, о роди́телях. «О» keyingi soʻz bilan birga oʻqiladi: «о ма́ме» — bitta soʻz kabi.","Stress: о ма́ме, о подру́ге, о бра́те, о рабо́те, о шко́ле, о го́роде, о кни́ге, о пого́де, об о́тпуске, о ша́хматах, о друзья́х, о роди́телях. The word «о» is read together with the next word: «о ма́ме» sounds like one word.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. О ком? О чём?","1. О ком? О чём?","1. О ком? О чём?")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке: «о» + человек или тема — «о ком? о чём?» (содержание речи и мысли): окончание -е (о маме, о работе), в мн. ч. -ах / -ях (о друзьях, о шахматах). Это предложный падеж: вы уже знаете его по «где?» (в доме, на столе). Слово «о» стоит перед словом, а окончание меняется.","Bu darsda: «о» + odam yoki mavzu — «о ком? о чём?» (nutq va fikr mazmuni): oxiri -е (о маме, о работе), koʻplikda -ах / -ях (о друзьях, о шахматах). Bu — «предложный падеж» (predlog kelishigi): siz uni «где?» (в доме, на столе) dan bilasiz. «О» soʻzdan oldin turadi, oxiri oʻzgaradi.","In this lesson: «о» + a person or a topic — «о ком? о чём?» (what we say or think about): the ending is -е (о маме, о работе), in the plural -ах / -ях (о друзьях, о шахматах). This is the prepositional case: you already know it from «где?» (в доме, на столе). The word «о» stands before the noun, and the ending changes.")}
${TBL([["Кто? Что?","Kim? Nima?","Who? What?"],["О ком? О чём?","Kim haqida? Nima haqida?","About whom? About what?"],["Окончание","Oxiri","The ending"]],[["подруга","о подруге","-а → -е"],["мама","о маме","-а → -е"],["школа","о школе","-а → -е"],["погода","о погоде","-а → -е"],["брат","о брате","+ -е"],["город","о городе","+ -е"],["фильм","о фильме","+ -е"],["письмо","о письме","-о → -е"],["семья","о семье","-я → -е"],["Мария","о Марии","готовое слово"],["друзья","о друзьях","мн. ч. -ях"],["шахматы","о шахматах","мн. ч. -ах"]])}
${P("«Мария» — готовая форма: «о Марии». «Друзья», «родители», «дети», «люди» — готовые слова: «о друзьях», «о родителях», «о детях», «о людях». Запомните их как слова.","«Мария» — tayyor shakl: «о Марии». «Друзья», «родители», «дети», «люди» — tayyor soʻzlar: «о друзьях», «о родителях», «о детях», «о людях». Ularni soʻz kabi yodlang.","«Мария» is a ready form: «о Марии». «Друзья», «родители», «дети», «люди» are ready words: «о друзьях», «о родителях», «о детях», «о людях». Learn them as words.")}
${HD("h3","","2. О, об, обо","2. О, об, обо","2. О, об, обо")}
${P("Перед гласной вместо «о» говорим «об»: «об Алишере», «об Анне», «об отпуске», «об учёбе». «Обо мне» — особая готовая форма.","Unli tovushdan oldin «о» oʻrniga «об» deymiz: «об Алишере», «об Анне», «об отпуске», «об учёбе». «Обо мне» — maxsus tayyor shakl.","Before a vowel we say «об» instead of «о»: «об Алишере», «об Анне», «об отпуске», «об учёбе». «Обо мне» is a special ready form.")}
${TBL([["Слово","Soʻz","The word"],["Как говорим","Qanday aytamiz","How we say it"]],[["Алишер","об Алишере"],["Анна","об Анне"],["отпуск","об отпуске"],["мама","о маме"],["брат","о брате"],["я","обо мне"]])}
${HD("h3","","3. Что делаем — о ком? о чём?","3. Что делаем — о ком? о чём?","3. Что делаем — о ком? о чём?")}
${TBL([["Что делаем?","Nima qilamiz?","What do we do?"],["О ком? О чём?","Kim haqida? Nima haqida?","About whom? About what?"]],[["говорить","Мы говорим о работе."],["думать","Я думаю о маме."],["рассказывать","Он рассказывает о Самарканде."],["спрашивать","Кейт спрашивает о погоде."],["мечтать","Ахмад мечтает о поездке."],["читать","Нодира читает о городе."],["вспоминать","Я вспоминаю о детстве."]])}
${P("Вопрос: «О чём ты думаешь?» Ответ: «О поездке.» Можно коротко: «О поездке.» Слово «о» всегда стоит перед словом «о ком? о чём?».","Savol: «О чём ты думаешь?» Javob: «О поездке.» Qisqa aytish mumkin: «О поездке.» «О» doim «о ком? о чём?» soʻzidan oldin turadi.","The question: «О чём ты думаешь?» The answer: «О поездке.» A short answer is fine: «О поездке.» The word «о» always stands before the «о ком? о чём?» word.")}
${HD("h3","","4. О нём, о ней, о них","4. О нём, о ней, о них","4. О нём, о ней, о них")}
${TBL([["О ком?","Kim haqida?","About whom?"],["Вместо слова","Soʻz oʻrniga","Instead of the word"]],[["Я думаю об Алишере.","Я думаю о нём."],["Я думаю о подруге.","Я думаю о ней."],["Я думаю о родителях.","Я думаю о них."],["Мама думает обо мне."]])}
${HD("h3","","5. О чём? Где?","5. О чём? Где?","5. О чём? Где?")}
${TBL([["Где?","Qayerda?","Where?"],["О чём?","Nima haqida?","About what?"]],[["Нодира живёт в Самарканде.","Нодира рассказывает о Самарканде."],["Нодира гуляет в парке.","Нодира рассказывает о парке."],["Администратор работает в гостинице.","Администратор рассказывает о гостинице."]])}
${P("«В Самарканде» — место, «о Самарканде» — тема. Окончание одно и то же, но слово «в» или «о» и глагол разные. После «о» всегда -е: «в саду́» — особая форма, а «о са́де» — как обычно.","«В Самарканде» — joy, «о Самарканде» — mavzu. Oxiri bir xil, lekin «в» yoki «о» va feʼl boshqa. «О» dan keyin doim -е: «в саду́» — maxsus shakl, «о са́де» — odatdagidek.","«В Самарканде» is a place, «о Самарканде» is a topic. The ending is the same, but «в» or «о» and the verb are different. After «о» always -е: «в саду́» is a special form, while «о са́де» is as usual.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«О» и «об» пишутся отдельно: «о маме», «об Алишере». Ударение: о ма́ме, о подру́ге, о шко́ле — на корне; о семье́, о письме́ — на окончании.","«О» va «об» alohida yoziladi: «о маме», «об Алишере». Urgʻu: о ма́ме, о подру́ге, о шко́ле — ildizda; о семье́, о письме́ — oxirida.","«О» and «об» are written separately: «о маме», «об Алишере». Stress: о ма́ме, о подру́ге, о шко́ле — on the root; о семье́, о письме́ — on the ending.")}</li>
<li>${NT("Перед гласной «об»: об Алишере, об Анне, об отпуске, об учёбе. Перед согласной «о»: о маме, о брате, о работе.","Unlidan oldin «об»: об Алишере, об Анне, об отпуске, об учёбе. Undoshdan oldin «о»: о маме, о брате, о работе.","Before a vowel «об»: об Алишере, об Анне, об отпуске, об учёбе. Before a consonant «о»: о маме, о брате, о работе.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я думаю о маме», «Мы говорим о работе», «Алишер рассказывает о футболе».","Men aytaman: «Я думаю о маме», «Мы говорим о работе», «Алишер рассказывает о футболе».","I say: «Я думаю о маме», «Мы говорим о работе», «Алишер рассказывает о футболе».")}</li>
<li>${NT("Я знаю: -а → -е (о подруге, о школе), + -е (о брате, о городе), -я → -е (о семье); в мн. ч. -ах / -ях (о друзьях, о шахматах).","Men bilaman: -а → -е (о подруге, о школе), + -е (о брате, о городе), -я → -е (о семье); koʻplikda -ах / -ях (о друзьях, о шахматах).","I know: -а → -е (о подруге, о школе), + -е (о брате, о городе), -я → -е (о семье); in the plural -ах / -ях (о друзьях, о шахматах).")}</li>
<li>${NT("Я выбираю «о», «об» или «обо»: о маме, об Алишере, об отпуске, обо мне.","Men «о», «об» yoki «обо» ni tanlayman: о маме, об Алишере, об отпуске, обо мне.","I choose «о», «об» or «обо»: о маме, об Алишере, об отпуске, обо мне.")}</li>
<li>${NT("Я могу заменить «о подруге» на «о ней», «об Алишере» на «о нём», «о родителях» на «о них».","Men «о подруге» ni «о ней» ga, «об Алишере» ni «о нём» ga, «о родителях» ni «о них» ga almashtira olaman.","I can replace «о подруге» with «о ней», «об Алишере» with «о нём», «о родителях» with «о них».")}</li>
<li>${NT("Я отличаю: «где?» (в Самарканде) и «о чём?» (о Самарканде).","Men farqlayman: «где?» (в Самарканде) va «о чём?» (о Самарканде).","I tell apart: «где?» (в Самарканде) and «о чём?» (о Самарканде).")}</li>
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
