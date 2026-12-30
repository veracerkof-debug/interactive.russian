/* Теория урока A2-8.3 «Что где стоит, лежит, висит?» (модуль A2-8 «Где и как?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, что где стоит, лежит и висит: «Ваза стоит на столе», «Книга лежит на столе», «Картина висит на стене». Сказать, что вы делаете и куда: «Я ставлю вазу на стол», «Я кладу книгу на стол», «Я вешаю куртку в шкаф». Попросить: «Поставь вазу на стол», «Положи книгу на стол».`;
const goalUz=`Nima qayerda turishini, yotishini va osilib turishini aytish: «Ваза стоит на столе», «Книга лежит на столе», «Картина висит на стене». Nimani qayerga qoʻyishingiz, solishingiz va osishingizni aytish: «Я ставлю вазу на стол», «Я кладу книгу на стол», «Я вешаю куртку в шкаф». Iltimos qilish: «Поставь вазу на стол», «Положи книгу на стол».`;
const goalEn=`To say what stands, lies and hangs where: «Ваза стоит на столе», «Книга лежит на столе», «Картина висит на стене». To say what you put, lay and hang up and where: «Я ставлю вазу на стол», «Я кладу книгу на стол», «Я вешаю куртку в шкаф». To ask someone: «Поставь вазу на стол», «Положи книгу на стол».`;
const compUz=[`Oʻzbek tilida «stolda» (qayerda?) va «stolga» (qayerga?) soʻzning oxiri bilan farqlanadi. Ruscha ham shunday: «на столе» (где?) va «на стол» (куда?).`,`Oʻzbekcha «qoʻymoq» koʻp narsaga ishlatiladi. Ruscha esa narsaning holatiga qarab tanlanadi: «ставить» — tik, «класть» — yotqizib, «вешать» — osib.`,`Ruscha «в» — ichida («в шкафу»), «на» — ustida («на столе»). «На шкафу» deyilsa, shkafning ustida degani.`];
const compEn=[`English says «on the table» both for lying and for putting. Russian changes the ending: «на столе» (where?) and «на стол» (where to?).`,`English «put» is one verb. Russian chooses by position: «ставить» — upright, «класть» — flat, «вешать» — hang up.`,`«В» is «in» («в шкафу»), «на» is «on» («на столе»). «На шкафу» means on top of the wardrobe.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="О ком? О чём? Где? — о маме, в доме, на столе, в саду, в городах: -е / -и / -у / -ах / -ях.";
const FORMULA_TR_UZ="„О ком? О чём? Где?“ = kim haqida? nima haqida? qayerda? — о ма́ме = ona haqida, в до́ме = uyda, на столе́ = stolda, в саду́ = bogʻda, в города́х = shaharlarda: -е / -и / -у / -ах / -ях.";
const FORMULA_TR_EN="„О ком? О чём? Где?“ = about whom? about what? where? — о ма́ме = about mom, в до́ме = in the house, на столе́ = on the table, в саду́ = in the garden, в города́х = in the cities: -е / -и / -у / -ах / -ях.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("В узбекском доме","Oʻzbek uyida","In an Uzbek home"),NT("Обувь стоит у двери. Гостю говорят «Пожалуйста!» и дают чай. Поэтому в уроке «обувь стоит у двери» и «вот чай».","Poyabzal eshik oldida qoldiriladi. Mehmonga «Marhamat!» deyishadi va choy berishadi. Shuning uchun darsda «обувь стоит у двери» va «вот чай» bor.","Shoes are left by the door. A guest hears «Marhamat!» and gets tea. That is why the lesson has «обувь стоит у двери» and «вот чай»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: стои́т, лежи́т, виси́т; ста́влю, кладу́, ве́шаю; поста́вь, положи́, пове́сь. Слово «в» или «на» читается вместе со следующим словом: «на столе́» — как одно слово.","Urgʻu: стои́т, лежи́т, виси́т; ста́влю, кладу́, ве́шаю; поста́вь, положи́, пове́сь. «В» yoki «на» keyingi soʻz bilan birga oʻqiladi: «на столе́» — bitta soʻz kabi.","Stress: стои́т, лежи́т, виси́т; ста́влю, кладу́, ве́шаю; поста́вь, положи́, пове́сь. The word «в» or «на» is read together with the next word: «на столе́» sounds like one word.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Где? Стоит, лежит, висит","1. Где? Стоит, лежит, висит","1. Где? Стоит, лежит, висит")}
${P("Русский глагол показывает, как предмет находится: стоит (ваза, лампа), лежит (книга, телефон), висит (картина, куртка). Один предмет — «стоит, лежит, висит», много предметов — «стоят, лежат, висят».","Ruscha feʼl narsaning qanday turishini koʻrsatadi: стоит — tik, лежит — yotgan holda, висит — devorda yoki shkafda. Bitta narsa — «стоит, лежит, висит», koʻp narsa — «стоят, лежат, висят».","The Russian verb shows how a thing is placed: стоит — upright, лежит — flat, висит — on a wall or in a wardrobe. One thing — «стоит, лежит, висит», many things — «стоят, лежат, висят».")}
${TBL([["Глагол","Feʼl","The verb"],["Что?","Nima?","What?"],["Пример","Misol","Example"]],[["стоит, стоят","ваза, лампа, цветы, обувь","Ваза стоит на столе. Цветы стоят в вазе."],["лежит, лежат","книга, телефон, мяч, ключи","Мяч лежит на полу. Ключи лежат в сумке."],["висит, висят","картина, часы, куртка","Картина висит на стене. Часы висят на стене."]])}
${P("По-русски нужно выбрать глагол: книга лежит, ваза стоит, картина висит.","Oʻzbekcha «turibdi» hamma narsa uchun ishlatiladi: «kitob stolda turibdi», «vaza stolda turibdi». Ruscha esa glagolni tanlash kerak: kitob — лежит, vaza — стоит, rasm — висит.","In English «is» fits everything: «the book is on the table», «the vase is on the table». In Russian you must choose the verb: книга лежит, ваза стоит, картина висит.")}
${HD("h3","","2. «Где?»: в, на + -е, -и, -у","2. «Где?»: в, на + -е, -и, -у","2. «Где?»: в, на + -е, -и, -у")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке: «где?» после «стоит, лежит, висит»: в (внутри́) или на (на пове́рхности) + слово с окончанием -е, -и или -у. Слово «в» или «на» стоит перед словом, а окончание меняется.","Bu darsda: «стоит, лежит, висит» dan keyin «где?»: в (ichida) yoki на (yuzasida: ustida, devorda) + oxiri -е, -и yoki -у boʻlgan soʻz. «В» yoki «на» soʻzdan oldin turadi, oxiri oʻzgaradi.","In this lesson: «где?» after «стоит, лежит, висит»: в (inside) or на (on a surface: on a table, on a wall) + a word with the ending -е, -и or -у. The word «в» or «на» stands before the noun, and the ending changes.")}
${TBL([["Что?","Nima?","What?"],["Где?","Qayerda?","Where?"],["Окончание","Oxiri","The ending"]],[["стол","на столе","+ -е"],["диван","на диване","+ -е"],["полка","на полке","-а → -е"],["сумка","в сумке","-а → -е"],["стена","на стене","-а → -е"],["комната","в комнате","-а → -е"],["ваза","в вазе","-а → -е"],["кровать","на кровати","-ь → -и"],["шкаф","в шкафу","+ -у"],["пол","на полу","+ -у"],["угол","в углу","-ол → -у"]])}
${P("Три слова с -у: в шкафу, на полу, в углу. Запомните их как готовые формы: ударение — на окончании.","-у bilan uchta soʻz: в шкафу, на полу, в углу. Ularni tayyor shakl sifatida yodlang: urgʻu oxirida.","Three words with -у: в шкафу, на полу, в углу. Learn them as ready forms: the stress is on the ending.")}
${HD("h3","","3. «Куда?»: ставлю, кладу, вешаю","3. «Куда?»: ставлю, кладу, вешаю","3. «Куда?»: ставлю, кладу, вешаю")}
${P("Если я ставлю, кладу или вешаю предмет, вопрос другой — «куда?». Слово после «в» или «на» — как в словаре или с окончанием -у.","Narsani qoʻysangiz, solsangiz yoki osib qoʻysangiz, savol boshqa — «куда?» (qayerga?). «В» yoki «на» dan keyin soʻz lugʻatdagidek yoki -у bilan keladi.","When you put, lay or hang something, the question is different — «куда?» (where to?). The word after «в» or «на» is as in the dictionary or has the ending -у.")}
${TBL([["Глагол","Feʼl","The verb"],["Куда?","Qayerga?","Where to?"]],[["ставлю, ставит","Я ставлю вазу на стол. Нодира ставит цветы в вазу."],["кладу, кладёт","Я кладу книгу на диван. Алишер кладёт мяч на пол."],["вешаю, вешает","Я вешаю куртку в шкаф. Мария вешает куртку в шкаф."]])}
${TBL([["Где?","Qayerda?","Where?"],["Куда?","Qayerga?","Where to?"]],[["на столе","на стол"],["на диване","на диван"],["на полке","на полку"],["в сумке","в сумку"],["на кровати","на кровать"],["в шкафу","в шкаф"],["на полу","на пол"],["в углу","в угол"],["в вазе","в вазу"]])}
${P("В заданиях: если в скобках стоит «(куда?)», берите форму «куда?» (на стол, в шкаф). Если «(где?)» — форму «где?» (на столе, в шкафу).","Mashqlarda: qavsda «(куда?)» boʻlsa, «куда?» shaklini oling (на стол, в шкаф). «(где?)» boʻlsa — «где?» shaklini (на столе, в шкафу).","In the exercises: if the brackets say «(куда?)», use the form «куда?» (на стол, в шкаф). If «(где?)», use the form «где?» (на столе, в шкафу).")}
${HD("h3","","4. Поставь, положи, повесь","4. Поставь, положи, повесь","4. Поставь, положи, повесь")}
${P("Просьба: «Поставь вазу на стол. Положи книгу на стол. Повесь куртку в шкаф.» С «вы» — «Поставьте, положите, повесьте». Слова после «в» и «на» — как после «ставлю, кладу, вешаю».","Iltimos: «Поставь вазу на стол. Положи книгу на стол. Повесь куртку в шкаф.» «Вы» bilan — «Поставьте, положите, повесьте». «В» va «на» dan keyingi soʻzlar — «ставлю, кладу, вешаю» dagidek.","A request: «Поставь вазу на стол. Положи книгу на стол. Повесь куртку в шкаф.» With «вы» — «Поставьте, положите, повесьте». The words after «в» and «на» are the same as after «ставлю, кладу, вешаю».")}
${HD("h3","","5. Где или куда?","5. Где или куда?","5. Где или куда?")}
${TBL([["Где?","Qayerda?","Where?"],["Куда?","Qayerga?","Where to?"]],[["Ваза стоит на столе.","Я ставлю вазу на стол."],["Книга лежит на столе.","Я кладу книгу на стол."],["Куртка висит в шкафу.","Я вешаю куртку в шкаф."],["Лампа стоит в углу.","Ахмад ставит лампу в угол."]])}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«В» и «на» пишутся отдельно: «на столе», «в шкафу». Ударение: на столе́, на дива́не, на по́лке — на корне или на окончании; в углу́, в шкафу́, на полу́ — всегда на окончании.","«В» va «на» alohida yoziladi: «на столе», «в шкафу». Urgʻu: на столе́, на дива́не, на по́лке — ildizda yoki oxirida; в углу́, в шкафу́, на полу́ — doim oxirida.","«В» and «на» are written separately: «на столе», «в шкафу». Stress: на столе́, на дива́не, на по́лке — on the root or on the ending; в углу́, в шкафу́, на полу́ — always on the ending.")}</li>
<li>${NT("Сравните: «в углу́» (где?) — «в у́гол» (куда?); «на полу́» (где?) — «на пол» (куда?). Ударение другое!","Solishtiring: «в углу́» (где?) — «в у́гол» (куда?); «на полу́» (где?) — «на пол» (куда?). Urgʻu boshqa!","Compare: «в углу́» (где?) — «в у́гол» (куда?); «на полу́» (где?) — «на пол» (куда?). The stress is different!")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Ваза стоит на столе», «Книга лежит на столе», «Куртка висит в шкафу».","Men aytaman: «Ваза стоит на столе», «Книга лежит на столе», «Куртка висит в шкафу».","I say: «Ваза стоит на столе», «Книга лежит на столе», «Куртка висит в шкафу».")}</li>
<li>${NT("Я знаю: «где?» — на столе, на полке, на кровати, в шкафу, на полу, в углу; «куда?» — на стол, на полку, на кровать, в шкаф, на пол, в угол.","Men bilaman: «где?» — на столе, на полке, на кровати, в шкафу, на полу, в углу; «куда?» — на стол, на полку, на кровать, в шкаф, на пол, в угол.","I know: «где?» — на столе, на полке, на кровати, в шкафу, на полу, в углу; «куда?» — на стол, на полку, на кровать, в шкаф, на пол, в угол.")}</li>
<li>${NT("Я различаю: стоит, лежит, висит — «где?»; ставлю, кладу, вешаю — «куда?».","Men farqlayman: стоит, лежит, висит — «где?»; ставлю, кладу, вешаю — «куда?».","I tell apart: стоит, лежит, висит — «где?»; ставлю, кладу, вешаю — «куда?».")}</li>
<li>${NT("Я могу попросить: «Поставь вазу на стол», «Положи книгу на диван», «Повесь куртку в шкаф».","Men iltimos qila olaman: «Поставь вазу на стол», «Положи книгу на диван», «Повесь куртку в шкаф».","I can ask: «Поставь вазу на стол», «Положи книгу на диван», «Повесь куртку в шкаф».")}</li>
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
