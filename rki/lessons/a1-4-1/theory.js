/* Теория урока A1-4.1 (ступень Л1): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория».
   Л1: метаязык — родной (uz / en); рядом с заголовками и в таблице команд — короткие русские команды (Читайте, Выберите, Вставьте).
   Режим «Русский» (S.lang==="ru") показывает русский метаязык целиком (для преподавателя). */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,isCore,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
// метаязык: родной; русский — только в режиме «Русский»
const M=(r,u,e)=>ru?fmt(r):fmt(nat(u,e));
// русская команда рядом с родным текстом (Л1)
const CM=c=>ru?"":`<b class="ru">${esc(c)}</b> — `;
const P=(r,u,e)=>`<p>${M(r,u,e)}</p>`;
const HD=(tag,cls,r,u,e,cmd)=>`<${tag}${cls?` class="${cls}"`:""}>${cmd&&!ru?`<span class="ru">${esc(cmd)}</span> · `:""}${M(r,u,e)}</${tag}>`;
const BTn=(r,u,e)=>M(r,u,e);
const TBL=(head,rows)=>{
 const n=(head||rows[0]).length;
 // в режиме «Русский» столбец перевода (все ячейки — [uz, en, ""]) скрываем
 const drop=ru?Array.from({length:n},(_,j)=>rows.every(r=>Array.isArray(r[j])&&!r[j][2])):[];
 const keep=j=>!drop[j];
 return `<div class="card tw"><table>${head?`<tr>${head.map((h,j)=>keep(j)?`<th>${BTn(h[0],h[1],h[2])}</th>`:"").join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map((c,j)=>keep(j)?(typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:`<td>${ru?esc(c[2]||""):esc(nat(c[0],c[1]))}</td>`):"").join("")}</tr>`).join("")}</table></div>`;
};
const EXL=(lines)=>`<div class="card">${lines.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`;
const NOTE=(title,body)=>`<div class="note"><b>${title}.</b> ${body}</div>`;
const nW=WORDS.length,nC=WORDS.filter(isCore).length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.filter(isCore).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const gridX=`<div class="wg">${WORDS.filter(w=>!isCore(w)).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const sit=SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
const phr=a=>`<div class="wg">${a.map(x=>`<div><b>${fmt(x)}</b></div>`).join("")}</div>`;
// сравнение с родным языком
const compUz=[
 `Oʻzbek tilida bitta qoʻshimcha: maktabda, kafeda, stolda. Rus tilida ikkita belgi kerak: oldinda kichik soʻz («в» yoki «на») va soʻz oxirida -е: в школе. Ikkalasi ham kerak.`,
 `Oʻzbekcha «-da» ham «ichida», ham «ustida» degani: stolda, sumkada. Rus tilida ikki xil soʻz bor: «в» — ichida, «на» — ustida va ochiq joylarda. Qaysi biri kerakligini juftlik sifatida yodlang: на кухне (oshxonada), на вокзале (vokzalda), на уроке (darsda).`,
 `Oʻzbek tilida «Men maktabdaman». Rus tilida «Я в школе»: «man» ga oʻxshash qoʻshimcha yoʻq, feʼl ham yoʻq.`,
 `Oʻzbekcha «maktabda emas», ruscha «не в школе»: «emas» soʻzdan keyin, «не» esa «в» dan oldin turadi.`
];
const compEn=[
 `English has three small words: in, at, on. Russian has two: «в» and «на». The word after them also changes: it ends in -е. Both parts are needed: в школе.`,
 `English «at school» is «в школе», «at the station» is «на вокзале», «at the lesson» is «на уроке», «at work» is «на работе». English «in the kitchen» is «на кухне», not «в кухне». Learn these pairs.`,
 `English says «I am at school». Russian says «Я в школе»: there is no verb «am» in Russian.`,
 `English «not at school» is «не в школе»: «не» stands before «в».`
];
const compare=ru?"":NOTE(BTn("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const AQ=L.askRows,RR=L.ruleRows,FX=L.fixed,PR=L.pairs,ER=L.errRows;
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BTn("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${M("Научиться говорить, где кто или что находится: «Анна в школе», «Мама на кухне», «Книга на столе». Для этого нужны слова «в» и «на» и окончание -е: школа → в школе.","Kim yoki nima qayerdaligini aytishni oʻrganamiz: «Анна в школе», «Мама на кухне», «Книга на столе». Buning uchun «в» va «на» soʻzlari hamda -е oxirligi kerak: школа → в школе.","We learn to say where somebody or something is: «Анна в школе», «Мама на кухне», «Книга на столе». For this we need the words «в» and «на» and the ending -е: школа → в школе.")} ${M(`Сначала выучите ${nC} основных слов, потом остальные (вкладка «${tabN("voc")}»).`,`Avval ${nC} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nC} core words, then the rest (the «${tabN("voc")}» tab).`)}</div>
${P("В уроке A1-2.6 вы уже видели «в парке» и «на уроке» как готовые слова. Теперь мы разберём, как они устроены: «в» или «на», а после них слово с окончанием -е. Таблицы падежей не нужны: запомните группы слов и пары.","A1-2.6 darsida «в парке» va «на уроке» ni tayyor soʻz sifatida koʻrgansiz. Endi ularning tuzilishini koʻramiz: «в» yoki «на», keyin -е bilan tugaydigan soʻz. Kelishik jadvallari kerak emas: soʻzlar guruhi va juftliklarni yodlang.","In lesson A1-2.6 you saw «в парке» and «на уроке» as ready-made phrases. Now we see how they work: «в» or «на», and after them a word with the ending -е. You do not need case tables: remember the groups of words and the pairs.")}
${HD("h3","","Три русские команды","Uchta rus buyrugʻi","Three Russian commands")}
${P("С этого урока рядом с заданием стоит короткая русская команда. Вот три команды урока:","Shu darsdan boshlab topshiriq yonida qisqa rus buyrugʻi turadi. Darsning uchta buyrugʻi:","From this lesson a short Russian command stands next to a task. Here are the three commands of the lesson:")}
${TBL([["Команда","Buyruq","Command"],["Перевод","Tarjima","Translation"],["Пример","Misol","Example"]],[["Читайте",["oʻqing","read",""],"Читайте диалог."],["Выберите",["tanlang","choose",""],"Выберите «в» или «на»."],["Вставьте",["qoʻying, kiriting","insert, fill in",""],"Вставьте слово."]])}
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading","Читайте")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Основные слова — места: почта, аптека, вокзал, библиотека, спальня, коридор, балкон, работа и «в / на». Остальные слова — театр, остановка, стадион, стена, кабинет — читайте и понимайте. Весь словарь — во вкладке «"+tabN("voc")+"».","Asosiy soʻzlar — joylar: почта, аптека, вокзал, библиотека, спальня, коридор, балкон, работа va «в / на». Qolgan soʻzlar — театр, остановка, стадион, стена, кабинет — oʻqing va tushuning. Butun lugʻat — «"+tabN("voc")+"» boʻlimida.","The core words are places: почта, аптека, вокзал, библиотека, спальня, коридор, балкон, работа and «в / на». The other words — театр, остановка, стадион, стена, кабинет — read and understand. The whole word list is in the «"+tabN("voc")+"» tab.")}
<div class="card">${grid}</div>
<p class="hint">${M("Дополнительные слова (читайте и понимайте):","Qoʻshimcha soʻzlar (oʻqing va tushuning):","Extra words (read and understand):")}</p>
<div class="card">${gridX}</div>
<p><button class="btn sec" data-go="voc">${BTn("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
<p class="hint">${M("Знак ´ показывает ударную гласную. Нет знака — в слове один слог; в слове с «ё» ударение всегда на «ё».","´ belgisi urgʻuli unlini koʻrsatadi. Belgi yoʻq — soʻzda bitta boʻgʻin bor; «ё» li soʻzda urgʻu doim «ё» da boʻladi.","The mark ´ shows the stressed vowel. No mark — the word has one syllable; in a word with «ё» the stress is always on «ё».")}</p>
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
${P("«В» и «на» читаются вместе со следующим словом, как одно слово: «в школе», «на кухне». Говорите без паузы после «в» и «на». Окончание -е слабое, но его нужно сказать и написать.","«В» va «на» keyingi soʻz bilan birga, bitta soʻzdek oʻqiladi: «в школе», «на кухне». «в» va «на» dan keyin pauza qilmang. -е oxirligi kuchsiz aytiladi, lekin uni aytish va yozish kerak.","«В» and «на» are read together with the next word, like one word: «в школе», «на кухне». Do not pause after «в» and «на». The ending -е is weak, but you must say it and write it.")}
${HD("h3","","Текст","Matn","Text")}
<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${HD("h3","","Одна тема — четыре ситуации","Bir mavzu — toʻrt vaziyat","One topic — four situations")}
${P("Сначала примеры, правила — во второй части. Слова разные, схема одна: «Кто или что + в (на) + слово с -е».","Avval misollar, qoidalar — ikkinchi qismda. Soʻzlar boshqa-boshqa, sxema bitta: «Kim yoki nima + в (на) + -е bilan tugagan soʻz».","Examples first, the rules are in part 2. The words differ, the scheme is the same: «Who or what + в (на) + a word with -е».")}
${sit}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Вопрос «Где?»","1. «Где?» savoli","1. The question «Где?»")}
${P("Чтобы спросить о месте, говорим «Где?»: «Где мама?» «Где книга?» В ответе — «в» или «на» и слово с -е.","Joy haqida soʻrash uchun «Где?» deymiz va odam yoki narsani aytamiz. Javobda — «в» yoki «на» va -е bilan tugagan soʻz.","To ask about a place we say «Где?» and name the person or the thing. The answer has «в» or «на» and a word with -е.")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"],["Перевод","Tarjima","Translation"]],AQ.map(r=>[r[0],r[1],[r[2],r[3],""]]))}
${HD("h3","","2. Слово + -е","2. Soʻz + -е","2. Word + -е")}
${P("После «в» и «на» слово получает окончание -е. Смотрите на конец слова в словаре:","«в» va «на» dan keyin soʻz -е oxirligini oladi. Lugʻatdagi soʻzning oxiriga qarang:","After «в» and «на» the word gets the ending -е. Look at the end of the word in the dictionary:")}
${TBL([["Слово в словаре","Lugʻatdagi soʻz","Word in the dictionary"],["Слово","Soʻz","Word"],["Где?","Qayerda?","Where?"],["Перевод","Tarjima","Translation"]],RR.map(r=>[r[0],r[1],r[2],[r[3],r[4],""]]))}
<ul class="check">
<li>${M("Согласная в конце слова: добавить -е (парк → парке).","Oxirida undosh boʻlsa: -е qoʻshing (парк → парке).","A consonant at the end: add -е (парк → парке).")}</li>
<li>${M("Конец -а или -я: заменить на -е (школа → школе, кухня → кухне).","Oxiri -а yoki -я boʻlsa: -е ga almashtiring (школа → школе, кухня → кухне).","The end -а or -я: replace with -е (школа → школе, кухня → кухне).")}</li>
<li>${M("Конец -о: заменить на -е (кресло → кресле).","Oxiri -о boʻlsa: -е ga almashtiring (кресло → кресле).","The end -о: replace with -е (кресло → кресле).")}</li>
<li>${M("Остальные буквы не меняются: аптека → аптеке (к — к), почта → почте (ч — ч).","Qolgan harflar oʻzgarmaydi: аптека → аптеке (к — к), почта → почте (ч — ч).","The other letters do not change: аптека → аптеке (к — к), почта → почте (ч — ч).")}</li></ul>
${NOTE(BTn("Три слова не меняются","Uchta soʻz oʻzgarmaydi","Three words do not change"),M("Слова «кафе», «метро», «кино» всегда одинаковые: в кафе, в метро, в кино.","«кафе», «метро», «кино» soʻzlari doim bir xil: в кафе, в метро, в кино.","The words «кафе», «метро», «кино» are always the same: в кафе, в метро, в кино."))}
${NOTE(BTn("Без «в» и «на»","«в» va «на» siz","Without «в» and «на»"),M("Слова «дома», «здесь», «там» стоят без «в» и «на»: Я дома. Я здесь. Он там.","«дома», «здесь», «там» soʻzlari «в» va «на» siz keladi: Я дома. Я здесь. Он там.","The words «дома», «здесь», «там» stand without «в» and «на»: Я дома. Я здесь. Он там."))}
${TBL([["Слово","Soʻz","Word"],["Где?","Qayerda?","Where?"],["Перевод","Tarjima","Translation"]],FX.map(r=>[r[0],r[1],[r[2],r[3],""]]))}
<p class="hint">${M("Ударение: обычно остаётся на том же слоге (школа → в школе, вокзал → на вокзале). У слова «стол» один слог, поэтому ударение переходит на -е: на столе. Знак ударения смотрите в словаре.","Urgʻu: odatda oʻsha boʻgʻinda qoladi (школа → в школе, вокзал → на вокзале). «стол» soʻzida bitta boʻgʻin bor, shuning uchun urgʻu -е ga oʻtadi: на столе. Urgʻu belgisini lugʻatdan qarang.","Stress: it usually stays on the same syllable (школа → в школе, вокзал → на вокзале). The word «стол» has one syllable, so the stress moves to -е: на столе. See the stress mark in the dictionary.")}</p>
${HD("h3","","3. В или на?","3. В yoki на?","3. В or на?")}
${P("«В» — внутри, как в коробке. «На» — на поверхности, на открытом месте и в деле (урок, работа).","«В» — ichida, quti ichidagidek. «На» — sirt ustida, ochiq joyda va faoliyatda (dars, ish).","«В» means inside, like in a box. «На» means on a surface, in an open place and in an activity (lesson, work).")}
${TBL([["Что","Nima","What"],["Слово","Soʻz","Word"],["Примеры","Misollar","Examples"]],[[["Ichida","Inside","Внутри"],"в","в комнате, в сумке, в школе"],[["Sirt ustida","On a surface","На поверхности"],"на","на столе, на стене"],[["Ochiq joy, faoliyat","An open place, an activity","Открытое место, дело"],"на","на улице, на стадионе, на уроке, на работе"]])}
${P("Слова с «в»:","«в» bilan keladigan soʻzlar:","Words with «в»:")}
<div class="card">${phr(L.vList)}</div>
${P("Слова с «на»:","«на» bilan keladigan soʻzlar:","Words with «на»:")}
<div class="card">${phr(L.naList)}</div>
${NOTE(BTn("Почему так","Nega bunday","Why is it so"),M("Исторически сложилось: некоторые слова нужно запомнить парой. Русские говорят «на почте», «на вокзале», «на кухне», «на остановке», хотя там можно быть и внутри. Здесь нет правила: учите пару целиком.","Tarixan shunday boʻlgan: baʼzi soʻzlarni juftlik sifatida yodlash kerak. Ruslar «на почте», «на вокзале», «на кухне», «на остановке» deydi, garchi u yerda ichkarida ham boʻlish mumkin. Bu yerda qoida yoʻq: juftlikni butunicha yodlang.","It happened historically: some words must be remembered as pairs. Russians say «на почте», «на вокзале», «на кухне», «на остановке», although one can be inside there too. There is no rule here: learn the whole pair."))}
${TBL([["Слово","Soʻz","Word"],["Пара","Juftlik","Pair"]],PR.map(r=>[r[0],r[1]]))}
${HD("h3","","4. Не в …, а в …","4. Не в …, а в …","4. Не в …, а в …")}
${P("Если место неверное, ставим «не» перед «в» или «на». Правильное место — после «а». Перед «а» стоит запятая (как в уроке A1-2.7).","Joy notoʻgʻri boʻlsa, «в» yoki «на» dan oldin «не» qoʻyamiz. Toʻgʻri joy — «а» dan keyin. «а» dan oldin vergul qoʻyiladi (A1-2.7 darsidagidek).","If the place is wrong, we put «не» before «в» or «на». The right place comes after «а». Before «а» there is a comma (as in lesson A1-2.7).")}
${EXL([["Анна не в школе, а в библиотеке.","Anna maktabda emas, kutubxonada.","Anna is not at school, she is in the library."],["Папа не в аптеке, а на почте.","Dadam dorixonada emas, pochtada.","Dad is not at the pharmacy, he is at the post office."]])}
${HD("h3","","5. Частые ошибки","5. Koʻp uchraydigan xatolar","5. Common mistakes")}
${TBL([["Неверно","Notoʻgʻri","Wrong"],["Верно","Toʻgʻri","Right"]],ER.map(r=>["✗ "+r[0],"✓ "+r[1]]))}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul class="check">
<li>${M("«В» и «на» пишутся отдельно от слова: в школе, на кухне. Не «вшколе», не «накухне».","«В» va «на» soʻzdan alohida yoziladi: в школе, на кухне. «вшколе», «накухне» deb yozilmaydi.","«В» and «на» are written apart from the word: в школе, на кухне. Not «вшколе», not «накухне».")}</li>
<li>${M("Имя и первое слово предложения — с заглавной буквы: Анна, Мама на кухне. В конце — точка или «?».","Ism va gapning birinchi soʻzi bosh harf bilan yoziladi: Анна, Мама на кухне. Oxirida — nuqta yoki «?».","A name and the first word of a sentence start with a capital letter: Анна, Мама на кухне. At the end — a full stop or «?».")}</li>
<li>${M("Перед «а» в конструкции «не … , а …» ставим запятую: Папа не в аптеке, а на почте.","«не … , а …» konstruksiyasida «а» dan oldin vergul qoʻyamiz: Папа не в аптеке, а на почте.","In the «не … , а …» construction we put a comma before «а»: Папа не в аптеке, а на почте.")}</li></ul>
${HD("h2","part","Часть 3. Говорим и пишем","3-qism. Gapiramiz va yozamiz","Part 3. Speaking and writing")}
${P("Итоговая задача: пять-шесть предложений о том, где вы и где ваша семья.","Yakuniy vazifa: siz va oilangiz qayerdaligi haqida beshta-oltita gap.","The final task: five or six sentences about where you are and where your family is.")}
${EXL(MODELS.map(m=>[m.ru,m.uz,m.en]))}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${M("Прочитайте образец вслух два раза.","Namunani ikki marta ovoz chiqarib oʻqing.","Read a model aloud twice.")}</li>
<li>${M("Замените места своими: где вы, где мама, где папа. Для каждого места выберите «в» или «на».","Joylarni oʻzingiznikiga almashtiring: siz qayerdasiz, onangiz qayerda, dadangiz qayerda. Har bir joy uchun «в» yoki «на» ni tanlang.","Replace the places with your own: where you are, where mum is, where dad is. For each place choose «в» or «на».")}</li>
<li>${M("Напишите слово с окончанием -е и проверьте по спискам в части 2.","Soʻzni -е oxirligi bilan yozing va 2-qismdagi roʻyxatlar boʻyicha tekshiring.","Write the word with the ending -е and check it by the lists in part 2.")}</li>
<li>${M("Напишите рассказ (упражнение 27). Проверьте по списку: заглавные буквы, точки, запятая в «не … , а …».","Hikoyani yozing (27-mashq). Roʻyxat boʻyicha tekshiring: bosh harflar, nuqtalar, «не … , а …» dagi vergul.","Write the story (exercise 27). Check by the list: capital letters, full stops, the comma in «не … , а …».")}</li>
<li>${M("Расскажите вслух без текста (упражнения 22, 24) и партнёру (23, 25).","Matnsiz ovoz chiqarib ayting (22, 24-mashqlar) va sherigingizga gapirib bering (23, 25).","Say it aloud without the text (exercises 22, 24) and to your partner (23, 25).")}</li></ol>
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul class="check">
<li>${M("Я знаю слова: почта, аптека, вокзал, библиотека, спальня, коридор, балкон, работа.","Men soʻzlarni bilaman: почта, аптека, вокзал, библиотека, спальня, коридор, балкон, работа.","I know the words: почта, аптека, вокзал, библиотека, спальня, коридор, балкон, работа.")}</li>
<li>${M("Я спрашиваю «Где?» и отвечаю «в» или «на» и словом с -е.","Men «Где?» deb soʻrayman va «в» yoki «на» va -е bilan tugagan soʻz bilan javob beraman.","I ask «Где?» and answer with «в» or «на» and a word with -е.")}</li>
<li>${M("Я говорю: в школе, в парке, на кухне, на столе, на окне.","Men aytaman: в школе, в парке, на кухне, на столе.","I say: в школе, в парке, на кухне, на столе.")}</li>
<li>${M("Я помню пары: на почте, на вокзале, на кухне, на уроке, на работе.","Men juftliklarni bilaman: на почте, на вокзале, на кухне, на уроке, на работе.","I remember the pairs: на почте, на вокзале, на кухне, на уроке, на работе.")}</li>
<li>${M("Я знаю: «кафе», «метро», «кино» не меняются.","Men bilaman: «кафе», «метро», «кино» oʻzgarmaydi.","I know: «кафе», «метро», «кино» do not change.")}</li>
<li>${M("Я могу сказать «не в … , а в …».","Men «не в … , а в …» deb ayta olaman.","I can say «не в … , а в …».")}</li></ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${M(`Выучите слова: «${tabN("voc")}» → «Учить» (10 минут в день). Сначала ${nC} основных.`,`Soʻzlarni oʻrganing: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa). Avval ${nC} ta asosiy soʻz.`,`Learn the words: «${tabN("voc")}» → «Learn» (10 minutes a day). First the ${nC} core words.`)}</li>
<li>${M("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${M(`«Упражнения»: обязательные — ${nR} (≈ ${mR} мин): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (≈ ${mR} minutes): ${reqNums}. The key is under each one.`)}</li>
<li>${M("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li>
<li>${M("Дальше в модуле A1-4 «Где?» вы узнаете больше слов для места и вопросов о предметах.","A1-4 «Qayerda?» modulida joy uchun koʻproq soʻzlarni oʻrganasiz.","Next in module A1-4 «Where?» you will learn more words for places.")}</li></ol>
<div class="note"><b>${BTn("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${M("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berish mumkin.","In the trainer and the test the needed letters are on the screen. For notebook exercises you do not need a keyboard. If you want to type, add a Russian keyboard: Settings → Language and input → Add keyboard → «Русский». You can also answer aloud.")}</div>
<p>${M(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BTn("К словарю","Lugʻatga","To the words")}</button></p>`;
};
