/* Теория урока A1-4.4: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л1: родной язык + русские команды. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,isCore,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
// заголовки и подписи: в режиме «Русский» — русские, иначе — только родной язык (на Л1 русский метаязык не показываем; русские команды — отдельно)
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал) или [uz,en] (метаязык)
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:`<td>${ru?"":fmt(nat(c[0],c[1],""))}</td>`).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${title}${/[?!]$/.test(title)?"":"."}</b> ${body}</div>`;
const nW=WORDS.length,nC=WORDS.filter(isCore).length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.filter(isCore).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const gridX=`<div class="wg">${WORDS.filter(w=>!isCore(w)).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const sit=SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const ADJ=L.adj,PAIRS=L.pairs,GEN=L.gender;
const adjRows=ADJ.map(r=>r.slice());                         // [он, она, оно, они]
const pairRows=PAIRS.map(p=>[p[0],[p[1],p[2]]]);
const genRows=GEN.map(g=>[g[0],g[1],[g[2],g[3]]]);
const goalRu=`Описать вещь: какая она? Узнать, как прилагательное меняется: какой стол, какая комната, какое окно, какие столы. Запомнить окончания -ый, -ая, -ое, -ые и три особых случая: -ой, -ий, -ее.`;
const goalUz=`Narsani tasvirlash: u qanday? Sifat qanday oʻzgarishini bilish: какой стол, какая комната, какое окно, какие столы. -ый, -ая, -ое, -ые oxirlarini va uchta alohida holatni esda saqlash: -ой, -ий, -ее.`;
const goalEn=`To describe a thing: what is it like? To see how the adjective changes: какой стол, какая комната, какое окно, какие столы. To remember the endings -ый, -ая, -ое, -ые and three special cases: -ой, -ий, -ее.`;
const compUz=[`Oʻzbek tilida sifat oʻzgarmaydi: katta stol, katta xona, katta deraza, katta stollar. Rus tilida sifat otga mos keladi: большой стол, большая комната, большое окно, большие столы.`,`Shuning uchun har bir otni «он, она, оно, они» deb bilish kerak (A1-3, 4-dars). Ot — qaysi tur, sifat ham shunday.`,`Oʻzbek tilida «qanday?» savoli bitta. Ruscha — toʻrtta: какой, какая, какое, какие.`,`Rus tilida sifat odatda otdan oldin keladi: «красивая лампа». Gapning oxirida ham mumkin: «Лампа красивая.»`];
const compEn=[`In English the adjective never changes: a big table, a big room, a big window, big tables. In Russian the adjective matches the noun: большой стол, большая комната, большое окно, большие столы.`,`So you must know every noun as «он, она, оно, они» (the words you already know). The adjective takes the same type as the noun.`,`English has one question «what kind of?». Russian has four: какой, какая, какое, какие.`,`In Russian the adjective usually comes before the noun: «красивая лампа». It can also come at the end: «Лампа красивая.»`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const cmdRows=[["Выберите","Tanlang","Choose",0],["Вставьте","Qoʻying, yozing","Insert, fill in",0],["Напишите","Yozing","Write",0],["Скажите","Ayting","Say",0],["Найдите","Toping","Find",1],["Соедините","Bogʻlang","Match, connect",1],["Ответьте","Javob bering","Answer",0],["Читайте","Oʻqing","Read",0]];
const cmds=`<div class="card tw"><table>${cmdRows.map(c=>`<tr><td class="ru"><b>${fmt(c[0])}</b></td><td>${ru?"":esc(nat(c[1],c[2]))}${c[3]?` <span class="tag">${ru?"новая":esc(nat("yangi","new"))}</span>`:""}</td></tr>`).join("")}</table></div>`;
const H4=[["Он","Он","He / it"],["Она","Она","She / it"],["Оно","Оно","It"],["Они","Они","They"]];
return `<h1>${fmt(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Сначала выучите ${nC} основных слов, потом остальные (вкладка «${tabN("voc")}»).`,`Avval ${nC} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nC} core words, then the rest (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Это слова о том, какая вещь: большая или маленькая, новая или старая, светлая или тёмная. Все они — в форме «он» (какой?). Остальные формы — в части 2. Сначала учите основные слова.","Bu — narsa qanday ekanini bildiruvchi soʻzlar: katta yoki kichik, yangi yoki eski, yorugʻ yoki qorongʻi. Hammasi «он» shaklida (какой?). Qolgan shakllar — 2-qismda. Avval asosiy soʻzlarni oʻrganing.","These are words about what a thing is like: big or small, new or old, bright or dark. All of them are in the «он» form (какой?). The other forms are in part 2. Learn the core words first.")}
${P("Основные слова:","Asosiy soʻzlar:","Core words:")}${grid}
${P("Остальные слова — читаем и понимаем:","Qolgan soʻzlar — oʻqiymiz va tushunamiz:","The other words — we read and understand:")}${gridX}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение (знак ́) не двигается: но́вый → но́вая → но́вое → но́вые. У слов «большо́й», «плохо́й», «како́й» ударение на окончании: больша́я, большо́е, больши́е.","Urgʻu (belgi ́) koʻchmaydi: но́вый → но́вая → но́вое → но́вые. «большо́й», «плохо́й», «како́й» soʻzlarida urgʻu oxirida: больша́я, большо́е, больши́е.","The stress (the mark ́) does not move: но́вый → но́вая → но́вое → но́вые. In «большо́й», «плохо́й», «како́й» the stress is on the ending: больша́я, большо́е, больши́е.")}</li>
<li>${NT("Окончание -ый читаем как [ы] и [й]: но́вый. Окончание -ий в словах «ма́ленький», «хоро́ший» читаем [и] и [й].","-ый oxirini [ы] va [й] deb oʻqiymiz: но́вый. «ма́ленький», «хоро́ший» soʻzlaridagi -ий ni [и] va [й] deb oʻqiymiz.","We read the ending -ый as [ы] and [й]: но́вый. In «ма́ленький», «хоро́ший» we read -ий as [и] and [й].")}</li>
<li>${NT("Окончание -ое без ударения читаем неясно: «но́вое» ≈ [но́вае]. Это нормально, как в уроке про редукцию.","Urgʻusiz -ое oxirini aniq oʻqimaymiz: «но́вое» ≈ [но́вае]. Bu normal, qisqarish haqidagi darsdagidek.","The unstressed ending -ое is read unclearly: «но́вое» ≈ [но́вае]. That is normal, as in the lesson about reduction.")}</li>
</ul>
${HD("h3","","Команды урока","Dars buyruqlari","Commands of the lesson")}
${P("В заданиях рядом с вашим языком стоит короткая русская команда. Сегодня — восемь команд, две из них новые:","Topshiriqlarda ona tilingiz yonida qisqa ruscha buyruq turadi. Bugun — sakkizta buyruq, ulardan ikkitasi yangi:","In the tasks, a short Russian command stands next to your language. Today there are eight commands, two of them new:")}${cmds}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${HD("h3","","Повторим: он, она, оно, они","Takrorlaymiz: он, она, оно, они","Let us repeat: он, она, оно, они")}
${P("Вы уже знаете: у каждого слова есть своя группа. Слова с этот, эта, это, эти, и мой, моя, моё, мои тоже меняются по группам. Прилагательное — так же.","Siz allaqachon bilasiz: har bir soʻzning oʻz guruhi bor. «этот, эта, это, эти» va «мой, моя, моё, мои» ham guruhlarga qarab oʻzgaradi. Sifat ham shunday.","You already know: every word has its group. The words этот, эта, это, эти and мой, моя, моё, мои change by group too. The adjective does the same.")}
${TBL([["Группа","Guruh","Group"],["Какой?","Какой?","Какой?"],["Пример","Misol","Example"]],[["он","какой","большой стол"],["она","какая","большая комната"],["оно","какое","большое окно"],["они","какие","большие столы"]])}
${HD("h3","","Новое: окончания прилагательных","Yangilik: sifat oxirlari","New: adjective endings")}
${P("Вопрос «Какой?» меняется: какой, какая, какое, какие. Прилагательное отвечает на этот вопрос и берёт то же окончание, что и вопрос: -ой, -ая, -ое, -ие.","«Какой?» savoli oʻzgaradi: какой, какая, какое, какие. Sifat shu savolga javob beradi va savol bilan bir xil turda boʻladi.","The question «Какой?» changes: какой, какая, какое, какие. The adjective answers this question and takes the same type.")}
${TBL([["Группа","Guruh","Group"],["Окончание","Oxiri","Ending"],["Пример","Misol","Example"]],[["он","-ый","новый диван"],["она","-ая","новая лампа"],["оно","-ое","новое кресло"],["они","-ые","новые стулья"]])}
${HD("h3","","Все слова урока в четырёх формах","Dars soʻzlari — toʻrtta shaklda","All the words of the lesson in four forms")}
${TBL([["он","он","он"],["она","она","она"],["оно","оно","оно"],["они","они","они"]],adjRows)}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",NT("В русском языке прилагательное «согласуется» с существительным: оно всегда принимает тот же род и число. Слово «стол» — «он», поэтому «новый стол». Слово «лампа» — «она», поэтому «новая лампа». Так сложилось в русском языке: выучите четыре окончания вместе с группами «он, она, оно, они».","Rus tilida sifat otga mos keladi: u doim shu otning turi va soniga qarab oʻzgaradi. «стол» — «он», shuning uchun «новый стол». «лампа» — «она», shuning uchun «новая лампа». Rus tilida shunday shakllangan: toʻrtta oxirni «он, она, оно, они» guruhlari bilan birga yodlang.","In Russian the adjective «agrees» with the noun: it always takes the same type (он, она, оно, они). «Стол» is «он», so «новый стол». «Лампа» is «она», so «новая лампа». That is how Russian developed: learn the four endings together with the groups «он, она, оно, они»."))}
${HD("h3","","Три особых случая","Uchta alohida holat","Three special cases")}
${P("Большинство прилагательных — как «новый». Но есть три особых случая. Они не страшные: просто запомните примеры.","Koʻpchilik sifatlar «новый» kabi. Lekin uchta alohida holat bor. Ular qoʻrqinchli emas: faqat misollarni yodlang.","Most adjectives are like «новый». But there are three special cases. They are not scary: just remember the examples.")}
${TBL([["Случай","Holat","Case"],["Слово","Soʻz","Word"],["он, она, оно, они","он, она, оно, они","он, она, оно, они"]],[[["-ой: urgʻu oxirida","-ой: the stress is on the ending"],"большой","большой, большая, большое, большие"],[["-ий: к dan keyin","-ий: after к"],"маленький","маленький, маленькая, маленькое, маленькие"],[["-ий: ш dan keyin; -ее","-ий: after ш; -ее"],"хороший","хороший, хорошая, хорошее, хорошие"]])}
${NOTE(BT("Запомните","Esda tuting","Remember")+"",NT("После букв г, к, х, ж, ш не пишем «ы»: пишем «и». Поэтому «маленький», «хороший», «маленькие», «хорошие», «плохие». Вы уже знаете это правило: «книги», «ручки». А в слове «хорошее» после ш без ударения пишем «е», а не «о»: хорошее.","г, к, х, ж, ш dan keyin «ы» yozilmaydi: «и» yoziladi. Shuning uchun «маленький», «хороший», «маленькие», «хорошие», «плохие». Bu qoidani siz bilasiz: «книги», «ручки». «хорошее» soʻzida ш dan keyin urgʻusiz «о» emas, «е» yoziladi: хорошее.","After the letters г, к, х, ж, ш we do not write «ы»: we write «и». So «маленький», «хороший», «маленькие», «хорошие», «плохие». You already know this rule: «книги», «ручки». And in «хорошее» after ш, without stress, we write «е», not «о»: хорошее."))}
${HD("h3","","Какой? и Это …","Какой? va Это …","Какой? and Это …")}
${P("Прилагательное стоит перед существительным: «красивая лампа». Оно может стоять и после существительного, если мы говорим о предмете: «Лампа красивая.»","Sifat otdan oldin turadi: «красивая лампа». Narsa haqida gapirganda otdan keyin ham kelishi mumkin: «Лампа красивая.»","The adjective stands before the noun: «красивая лампа». It can also stand after the noun, when we speak about a thing: «Лампа красивая.»")}
${TBL([["Образец","Namuna","Pattern"],["Пример","Misol","Example"],["Перевод","Tarjima","Translation"]],[[["Это + sifat + ot","Это + adjective + noun"],"Это красивая лампа.",["Bu chiroyli lampa.","This is a beautiful lamp."]],[["ot + sifat","noun + adjective"],"Лампа красивая.",["Lampa chiroyli.","The lamp is beautiful."]],[["Этот, эта, это, эти + ot + sifat","Этот, эта, это, эти + noun + adjective"],"Этот стол новый.",["Bu stol yangi.","This table is new."]]])}
${P("Вопрос — по тому же образцу: «Какой это стол?» — «Это новый стол.» или «Стол новый.»","Savol ham shu namunada: «Какой это стол?» — «Это новый стол.» yoki «Стол новый.»","The question follows the same pattern: «Какой это стол?» — «Это новый стол.» or «Стол новый.»")}
${HD("h3","","Пары слов: наоборот","Juft soʻzlar: teskarisi","Word pairs: opposites")}
${TBL([["Слова","Soʻzlar","Words"],["Перевод","Tarjima","Translation"]],pairRows)}
${P("Слова «красивый», «чистый», «удобный» — без пары. «Не …, а …»: «Диван не старый, а новый.»","«красивый», «чистый», «удобный» soʻzlarining jufti yoʻq. «Не …, а …»: «Диван не старый, а новый.»","The words «красивый», «чистый», «удобный» have no pair here. «Не …, а …»: «Диван не старый, а новый.»")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Прилагательное пишем с маленькой буквы: «новая лампа». С заглавной — только первое слово предложения: «Новая лампа красивая.»","Sifat kichik harf bilan yoziladi: «новая лампа». Bosh harf — faqat gapning birinchi soʻzida: «Новая лампа красивая.»","We write an adjective with a small letter: «новая лампа». A capital letter is only for the first word of a sentence: «Новая лампа красивая.»")}</li>
<li>${NT("Окончание пишем по слову, к которому относится прилагательное: «новый шкаф», «новая лампа», «новое окно», «новые стулья».","Oxirni sifat tegishli boʻlgan soʻzga qarab yozamiz: «новый шкаф», «новая лампа», «новое окно», «новые стулья».","We write the ending by the word the adjective belongs to: «новый шкаф», «новая лампа», «новое окно», «новые стулья».")}</li>
<li>${NT("После г, к, х, ж, ш — «и»: «маленькие», «хорошие».","г, к, х, ж, ш dan keyin — «и»: «маленькие», «хорошие».","After г, к, х, ж, ш — «и»: «маленькие», «хорошие».")}</li>
<li>${NT("В конце вопроса — знак «?», в конце ответа — точка.","Savol oxirida — «?», javob oxirida — nuqta.","At the end of a question — «?», at the end of an answer — a full stop.")}</li>
</ul>
${HD("h3","","Ситуации","Vaziyatlar","Situations")}${sit}
${HD("h2","part","Часть 3. Расскажи о себе","3-qism. Oʻzingiz haqingizda gapiring","Part 3. Tell about yourself")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${NT("Выберите комнату или вещь и скажите: «Это моя комната. Она …» Возьмите два-три слова из урока.","Xona yoki narsani tanlang va ayting: «Это моя комната. Она …» Darsdan ikki-uchta soʻz oling.","Choose a room or a thing and say: «Это моя комната. Она …» Take two or three words from the lesson.")}</li>
<li>${NT("Для каждой вещи спросите себя: он, она, оно или они? Выберите окончание.","Har bir narsa uchun oʻzingizdan soʻrang: он, она, оно yoki они? Oxirni tanlang.","For each thing ask yourself: он, она, оно or они? Choose the ending.")}</li>
<li>${NT("Скажите, какие стены, какое окно, какая мебель.","Devorlar, deraza, mebel qanday ekanini ayting.","Say what the walls, the window, the furniture are like.")}</li>
</ol>
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю четыре вопроса: какой, какая, какое, какие.","Men toʻrtta savolni bilaman: какой, какая, какое, какие.","I know the four questions: какой, какая, какое, какие.")}</li>
<li>${NT("Я говорю «новый стол», «новая лампа», «новое окно», «новые стулья».","Men «новый стол», «новая лампа», «новое окно», «новые стулья» deyman.","I say «новый стол», «новая лампа», «новое окно», «новые стулья».")}</li>
<li>${NT("Я помню особые слова: «большой», «маленький», «хороший», «плохой».","Men alohida soʻzlarni eslayman: «большой», «маленький», «хороший», «плохой».","I remember the special words: «большой», «маленький», «хороший», «плохой».")}</li>
<li>${NT("Я не пишу «ы» после г, к, х, ж, ш: «маленькие», «хорошие».","Men г, к, х, ж, ш dan keyin «ы» yozmayman: «маленькие», «хорошие».","I do not write «ы» after г, к, х, ж, ш: «маленькие», «хорошие».")}</li>
<li>${NT("Я знаю пары: большой — маленький, новый — старый, светлый — тёмный, хороший — плохой, белый — чёрный.","Men juftliklarni bilaman: большой — маленький, новый — старый, светлый — тёмный, хороший — плохой, белый — чёрный.","I know the pairs: большой — маленький, новый — старый, светлый — тёмный, хороший — плохой, белый — чёрный.")}</li></ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Выучите слова: «${tabN("voc")}» → «Учить» (10 минут в день). Сначала ${nC} основных.`,`Soʻzlarni oʻrganing: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa). Avval ${nC} ta asosiy soʻz.`,`Learn the words: «${tabN("voc")}» → «Learn» (10 minutes a day). First the ${nC} core words.`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (≈ ${mR} minutes): ${reqNums}. The key is under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li>
<li>${NT("Следующий урок модуля «Где?» продолжает эту тему.","«Где?» modulining keyingi darsi shu mavzuni davom ettiradi.","The next lesson of the module «Где?» continues this topic.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berish mumkin.","In the trainer and the test the needed letters are on the screen. For notebook exercises you do not need a keyboard. If you want to type, add a Russian keyboard: Settings → Language and input → Add keyboard → «Русский». You can also answer aloud.")}</div>
<p>${NT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
