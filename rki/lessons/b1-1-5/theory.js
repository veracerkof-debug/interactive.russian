/* Теория урока B1-1.5 «Контроль: все падежи в одном тексте» (итог модуля B1-1 «Падежи: система»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал) или [ru,uz,en] (метаязык)
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:`<td>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${typeof h==="string"?fmt(h):BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Повторить таблицу падежей и прочитать, написать, проверить текст, где есть все падежи: объявление, заявление, письмо. Пройти контрольный тест модуля B1-1 (36 вопросов).`;
const goalUz=`Kelishiklar jadvalini takrorlash va barcha kelishiklar qatnashgan matnni oʻqish, yozish, tekshirish: eʼlon, ariza, xat. B1-1 modulining nazorat testini (36 ta savol) topshirish.`;
const goalEn=`To review the table of cases and to read, write and check a text with all the cases: a notice, an application, a letter. To take the control test of module B1-1 (36 questions).`;
const compUz=[`Oʻzbek tilida kelishik qoʻshimchasi soʻzga yopishadi (doʻst-lar bilan). Rus tilida predlog (к, с, о, у, около) alohida, soʻzning oxiri esa oʻzgaradi: «к студенту», «с друзьями», «около двадцати человек». Faqat predlog yetmaydi: «с друзья» deb boʻlmaydi.`];
const compEn=[`In English the preposition does the work: “with friends”, “about twenty people”. In Russian the word changes too: «с друзьями», «около двадцати человек», «о трёх друзьях». The preposition alone is not enough: not «с друзья».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Кто́? Кого́? Кому́? Кем? О ком? — шесть падежей. Мой, э́тот, весь, все меняются, как существи́тельное. Двадцать, пятьдеся́т, сто тоже склоняются.";
const FORMULA_TR_UZ="Кто́? Кого́? Кому́? Кем? О ком? = kim? kimni? kimga? kim bilan? kim haqida? — oltita kelishik. Мой, э́тот, весь, все = ot kabi o‘zgaradi. Двадцать, пятьдеся́т, сто = ular ham o‘zgaradi.";
const FORMULA_TR_EN="Кто́? Кого́? Кому́? Кем? О ком? = who? whom? to whom? with whom? about whom? — six cases. Мой, э́тот, весь, все = change like a noun. Двадцать, пятьдеся́т, сто = also change.";
const H4=[["Вопрос","Savol","Question"]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Таблица модуля","2-qism. Modul jadvali","Part 2. The table of the module")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Это последний урок модуля B1-1. В тексте письма́ есть все падежи, поэтому сначала повторим таблицу, потом разберём текст.","Bu B1-1 modulining oxirgi darsi. Xat matnida barcha kelishiklar bor, shuning uchun avval jadvalni takrorlaymiz, keyin matnni tahlil qilamiz.","This is the last lesson of module B1-1. The text of a letter has all the cases, so first we review the table and then we analyse the text.")}
${HD("h3","","2. Урок 1.1: шесть падежей","2. 1.1-dars: oltita kelishik","2. Lesson 1.1: six cases")}
${TBL([H4[0],"стол","окно","неделя"],[["Кто? Что?","стол","окно","неделя"],["Кого? Чего?","стола","окна","недели"],["Кому? Чему?","столу","окну","неделе"],["Кого? Что?","стол","окно","неделю"],["Кем? Чем?","столом","окном","неделей"],["О ком? О чём?","о столе","об окне","о неделе"]])}
${TBL([H4[0],"студент","подруга","дверь"],[["Кто? Что?","студент","подруга","дверь"],["Кого? Чего?","студента","подруги","двери"],["Кому? Чему?","студенту","подруге","двери"],["Кого? Что?","студента","подругу","дверь"],["Кем? Чем?","студентом","подругой","дверью"],["О ком? О чём?","о студенте","о подруге","о двери"]])}
${P("Живое: «кого?» как в родительном — вижу студента. Неживое: «что?» как в именительном — вижу стол. Предлоги и падежи:","Jonli: «кого?» родительный kabi — вижу студента. Jonsiz: «что?» именительный kabi — вижу стол. Predloglar kelishiklar boʻyicha:","A person: «кого?» like the genitive — вижу студента. A thing: «что?» like the nominative — вижу стол. Prepositions by case:")}
${TBL([["Падеж","Kelishik","Case"],["Предлоги","Predloglar","Prepositions"]],[[["Родительный","Qaratqich, чего? кого?","Genitive"],"у, от, до, из, без, для, около"],[["Дательный","Joʻnalish, кому? чему?","Dative"],"к, по"],[["Винительный","Tushum, куда?","Accusative"],"в, на, за (куда?)"],[["Творительный","Vosita, с кем? чем?","Instrumental"],"с, над, под, перед, за (где?), между"],[["Предложный","Oʻrin, где? о ком?","Prepositional"],"в, на, о"]])}
${HD("h3","","3. Урок 1.2: мой, этот, который","3. 1.2-dars: мой, этот, который","3. Lesson 1.2: мой, этот, который")}
${TBL([H4[0],"мой друг","моя подруга","моё окно"],[["Кто? Что?","мой друг","моя подруга","моё окно"],["Кого? Чего?","моего друга","моей подруги","моего окна"],["Кому? Чему?","моему другу","моей подруге","моему окну"],["Кого? Что?","моего друга","мою подругу","моё окно"],["Кем? Чем?","моим другом","моей подругой","моим окном"],["О ком? О чём?","о моём друге","о моей подруге","о моём окне"]])}
<p class="ru">${fmt("этот → этого, этому, этим, об этом; эта → этой, эту. Весь → всего, всему, всем. Который → которого, которому, которым, о котором; которая → которой, которую. Наш → нашего, нашему, нашей. Новый дом → нового дома, новому дому, новым домом, в новом доме.")}</p>
${HD("h3","","4. Урок 1.3: друзья, дети, люди","4. 1.3-dars: друзья, дети, люди","4. Lesson 1.3: друзья, дети, люди")}
${TBL([["Кто?","Kim?","Who?"],["Кого? · Кому? · Кем? · О ком?","Kimni? · Kimga? · Kim bilan? · Kim haqida?","Whom? · To whom? · With whom? · About whom?"]],[["друзья","друзей · друзьям · друзьями · о друзьях"],["дети","детей · детям · детьми · о детях"],["люди","людей · людям · людьми · о людях"],["братья","братьев · братьям · братьями · о братьях"],["сёстры","сестёр · сёстрам · сёстрами · о сёстрах"],["родители","родителей · родителям · родителями · о родителях"],["соседи","соседей · соседям · соседями · о соседях"],["города","городов · городам · городами · о городах"]])}
${HD("h3","","5. Урок 1.4: числа в падежах","5. 1.4-dars: sonlar kelishiklarda","5. Lesson 1.4: numbers in cases")}
${TBL([["Падеж","Kelishik","Case"],["Готовые формы","Tayyor shakllar","Ready forms"]],[[["Родительный","Qaratqich","Genitive"],"около двадцати человек · до ста · около двухсот рублей"],[["Творительный","Vosita","Instrumental"],"с двумя братьями · с двумя подругами"],[["Предложный","Oʻrin","Prepositional"],"о трёх друзьях · о трёх сёстрах"],[["Именительный","Bosh","Nominative"],"пятьсот рублей · два брата · пять студентов"]])}
${HD("h3","","6. Как выбрать падеж: вопрос → предлог → глагол","6. Kelishikni qanday tanlash: savol → predlog → feʼl","6. How to choose the case: question → preposition → verb")}
${P("Сначала вопрос к слову, потом предлог (к → кому?; у → кого?; с → с кем?), потом глагол (звоню → кому?; вижу → кого?). Предложение из письма́:","Avval soʻzga savol, keyin predlog (к → кому?; у → кого?; с → с кем?), keyin feʼl (звоню → кому?; вижу → кого?). Xatdan gap:","First the question to the word, then the preposition (к → кому?; у → кого?; с → с кем?), then the verb (звоню → кому?; вижу → кого?). A sentence from the letter:")}
<p class="ru">${fmt("Я прочитала объявление о курсах русского языка в Самарканде.")}</p>
${TBL([["Слово","Soʻz","Word"],["Вопрос","Savol","Question"],["Падеж","Kelishik","Case"]],[["объявление","прочитала что?",[ "винительный","tushum","accusative"]],["о курсах","о чём?",["предложный","oʻrin","prepositional"]],["русского языка","курсы чего?",["родительный","qaratqich","genitive"]],["в Самарканде","где?",["предложный","oʻrin","prepositional"]]])}
${compare}
${P("Ошибки, которых надо избегать: ✗ «Я звоню друг» (нужно: другу); ✗ «около двадцать человек» (нужно: двадцати); ✗ «с двумя братья» (нужно: братьями); ✗ «о мой друге» (нужно: о моём друге).","Qochish kerak boʻlgan xatolar: ✗ «Я звоню друг» (kerak: другу); ✗ «около двадцать человек» (kerak: двадцати); ✗ «с двумя братья» (kerak: братьями); ✗ «о мой друге» (kerak: о моём друге).","Mistakes to avoid: ✗ «Я звоню друг» (you need: другу); ✗ «около двадцать человек» (you need: двадцати); ✗ «с двумя братья» (you need: братьями); ✗ «о мой друге» (you need: о моём друге).")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я задаю вопрос к слову и выбираю падеж: «к студенту», «у подруги», «с друзьями», «о собрании».","Men soʻzga savol beraman va kelishikni tanlayman: «к студенту», «у подруги», «с друзьями», «о собрании».","I ask a question to the word and choose the case: «к студенту», «у подруги», «с друзьями», «о собрании».")}</li>
<li>${NT("Я знаю формы: «моему другу», «этой подруге», «друзей», «детьми», «около двадцати человек», «с двумя братьями».","Men shakllarni bilaman: «моему другу», «этой подруге», «друзей», «детьми», «около двадцати человек», «с двумя братьями».","I know the forms: «моему другу», «этой подруге», «друзей», «детьми», «около двадцати человек», «с двумя братьями».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока, «Контрольный тест модуля» (36 вопросов по урокам 1.1 … 1.4) и «Формат ТРКИ» — без подсказок.","«Test»: dars testi, «Контрольный тест модуля» (1.1 … 1.4 darslari boʻyicha 36 ta savol) va «TRKI formati» — maslahatsiz.","«Test»: the lesson test, the «Control test of the module» (36 questions on lessons 1.1 … 1.4) and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
