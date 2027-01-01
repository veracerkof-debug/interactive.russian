/* Теория урока B1-2.1 «Где? Куда? Откуда?» (модуль B1-2 «Предлоги и значения падежей»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const TBL=(head,rows,compact=1)=>{const st=compact?' style="padding:5px 2px"':"";return `<div class="card tw"${compact?' style="padding:4px 4px"':""}><table${compact?` style="font-size:${compact===2?12:12.5}px"`:""}>${head?`<tr>${head.map(h=>`<th${st}>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>cell(c,st)).join("")}</tr>`).join("")}</table></div>`};
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w).replace(/\s*\(.*\)\s*$/,""))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Выбрать «в» или «на», «из» или «с», «у», «к», «от» по вопросу: где? куда? откуда? Знать три формы: в школе — в школу — из школы; на работе — на работу — с работы; у врача — к врачу — от врача.`;
const goalUz=`«в» yoki «на», «из» yoki «с», «у», «к», «от» ni savol boʻyicha tanlash: qayerda? qayerga? qayerdan? Uch shaklni bilish: в школе — в школу — из школы; на работе — на работу — с работы; у врача — к врачу — от врача.`;
const goalEn=`To choose «в» or «на», «из» or «с», «у», «к», «от» by the question: where? where to? where from? To know the three forms: в школе — в школу — из школы; на работе — на работу — с работы; у врача — к врачу — от врача.`;
const compUz=[`Oʻzbek tilida bitta qoʻshimcha: maktabda, maktabga, maktabdan; ishda, ishga, ishdan. Rus tilida predlog ham, oxiri ham oʻzgaradi: «в школе — в школу — из школы», lekin «на работе — на работу — с работы». «в» yoki «на» ni soʻz bilan birga eslang.`];
const compEn=[`English says «at school — to school — from school»: the words do not change. In Russian both the preposition and the ending change: «в школе — в школу — из школы». One English «at» is two Russian words, «в» or «на»: learn it with the word (в школе, но на работе).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Где́? Куда́? Отку́да? — в, на, из, с, у, к, от. Когда́? — че́рез, за, до, по́сле. Почему́? — из-за́, благодаря́, для.";
const FORMULA_TR_UZ="Где́? Куда́? Отку́да? = qayerda? qayerga? qayerdan? — в, на, из, с, у, к, от. Когда́? = qachon? — че́рез, за, до, по́сле. Почему́? = nega? — из-за́, благодаря́, для.";
const FORMULA_TR_EN="Где́? Куда́? Отку́да? = where? where to? from where? — в, на, из, с, у, к, от. Когда́? = when? — че́рез, за, до, по́сле. Почему́? = why? — из-за́, благодаря́, для.";
const H3=[["Где?","Qayerda?","Where?"],["Куда?","Qayerga?","Where to?"],["Откуда?","Qayerdan?","Where from?"]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: командиро́вка, конфере́нция, дере́вня, факульте́т, лаборато́рия, регистрату́ра, перекрёсток, автовокза́л, приём, пляж, возвраща́ться.","Urgʻu: командиро́вка, конфере́нция, дере́вня, факульте́т, лаборато́рия, регистрату́ра, перекрёсток, автовокза́л, приём, пляж, возвраща́ться.","Stress: командиро́вка, конфере́нция, дере́вня, факульте́т, лаборато́рия, регистрату́ра, перекрёсток, автовокза́л, приём, пляж, возвраща́ться.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Три вопроса — три формы","2. Uchta savol — uchta shakl","2. Three questions — three forms")}
${P("Где? — «в, на» + предложный (в школе). Куда? — «в, на» + винительный (в школу). Откуда? — «из, с» + родительный (из школы). Пары: «в» — «из», «на» — «с». Человек: у (где?), к (куда?), от (откуда?).","Где? — «в, на» + предложный (в школе). Куда? — «в, на» + винительный (в школу). Откуда? — «из, с» + родительный (из школы). Juftliklar: «в» — «из», «на» — «с». Odam: у (qayerda?), к (qayerga?), от (qayerdan?).","Где? — «в, на» + prepositional (в школе). Куда? — «в, на» + accusative (в школу). Откуда? — «из, с» + genitive (из школы). The pairs: «в» — «из», «на» — «с». A person: у (where?), к (where to?), от (where from?).")}
${TBL(H3,[["в школе","в школу","из школы"],["на работе","на работу","с работы"],["у врача","к врачу","от врача"],["в Ташкенте","в Ташкент","из Ташкента"],["дома","домой","из дома"]])}
${compare}
${HD("h3","","3. «В» — школа, банк, город","3. «В» — школа, банк, город","3. «В» — school, bank, city")}
${P("«В» — место внутри: здание, школа, банк, город. Пара — «из».","«В» — ichki joy: bino, maktab, bank, shahar. Juftligi — «из».","«В» — a place inside: a building, a school, a bank, a city. Its pair is «из».")}
${TBL(H3,[["в школе","в школу","из школы"],["в университете","в университет","из университета"],["в банке","в банк","из банка"],["в магазине","в магазин","из магазина"],["в больнице","в больницу","из больницы"],["в офисе","в офис","из офиса"],["в библиотеке","в библиотеку","из библиотеки"],["в гостинице","в гостиницу","из гостиницы"],["в центре","в центр","из центра"],["в деревне","в деревню","из деревни"],["в лаборатории","в лабораторию","из лаборатории"],["в регистратуре","в регистратуру","из регистратуры"],["в командировке","в командировку","из командировки"]])}
${HD("h3","","4. «На» — работа, почта, вокзал","4. «На» — работа, почта, вокзал","4. «На» — work, post office, station")}
${P("«На» — открытое место, событие, станция. Пара — «с». Это надо запомнить по списку; правила нет.","«На» — ochiq joy, tadbir, bekat. Juftligi — «с». Buni roʻyxat boʻyicha eslab qoling; qoida yoʻq.","«На» — an open place, an event, a station. Its pair is «с». You learn it from the list; there is no rule.")}
${TBL(H3,[["на работе","на работу","с работы"],["на почте","на почту","с почты"],["на вокзале","на вокзал","с вокзала"],["на автовокзале","на автовокзал","с автовокзала"],["на рынке","на рынок","с рынка"],["на улице","на улицу","с улицы"],["на площади","на площадь","с площади"],["на перекрёстке","на перекрёсток","с перекрёстка"],["на пляже","на пляж","с пляжа"],["на факультете","на факультет","с факультета"],["на уроке","на урок","с урока"],["на концерте","на концерт","с концерта"],["на собрании","на собрание","с собрания"],["на конференции","на конференцию","с конференции"],["на приёме","на приём","с приёма"]])}
${NOTE(BT("Не смешивайте","Aralashtirmang","Do not mix"),NT("«Из» — только со словами на «в», «с» — только со словами на «на»: из школы, с работы. Нельзя: «из работы», «с школы».","«Из» — faqat «в» bilan keladigan soʻzlarga, «с» — faqat «на» bilan keladigan soʻzlarga: из школы, с работы. Boʻlmaydi: «из работы», «с школы».","«Из» goes only with words that take «в», «с» only with words that take «на»: из школы, с работы. Wrong: «из работы», «с школы»."))}
${HD("h3","","5. Города' и стра'ны","5. Shaharlar va mamlakatlar","5. Cities and countries")}
${P("Город и страна — только «в» и «из»: в Ташкенте, в Ташкент, из Ташкента.","Shahar va mamlakat — faqat «в» va «из»: в Ташкенте, в Ташкент, из Ташкента.","A city and a country take only «в» and «из»: в Ташкенте, в Ташкент, из Ташкента.")}
${TBL(H3,[["в Ташкенте","в Ташкент","из Ташкента"],["в Самарканде","в Самарканд","из Самарканда"],["в Бухаре","в Бухару","из Бухары"],["в Москве","в Москву","из Москвы"],["в России","в Россию","из России"],["в Узбекистане","в Узбекистан","из Узбекистана"],["в Лондоне","в Лондон","из Лондона"],["в Тегеране","в Тегеран","из Тегерана"]])}
${HD("h3","","6. Люди: у, к, от","6. Odamlar: у, к, от","6. People: у, к, от")}
${P("Если место — человек, «в» и «на» не нужны. Где? — у + родительный. Куда? — к + дательный. Откуда? — от + родительный.","Agar joy — odam boʻlsa, «в» va «на» kerak emas. Qayerda? — у + родительный. Qayerga? — к + дательный. Qayerdan? — от + родительный.","If the place is a person, «в» and «на» are not needed. Где? — у + genitive. Куда? — к + dative. Откуда? — от + genitive.")}
${TBL([["Где? У …","Qayerda? У …","Where? У …"],["Куда? К …","Qayerga? К …","Where to? К …"],["Откуда? От …","Qayerdan? От …","Where from? От …"]],[["у врача","к врачу","от врача"],["у друга","к другу","от друга"],["у подруги","к подруге","от подруги"],["у мамы","к маме","от мамы"],["у бабушки","к бабушке","от бабушки"],["у коллеги","к коллеге","от коллеги"]])}
${HD("h3","","7. Дома, домой, из дома","7. Дома, домой, из дома","7. Дома, домой, из дома")}
${P("Три готовых слова: я дома (где?), я иду домой (куда?), я иду из дома (откуда?). В этих фразах «дом» особый.","Uchta tayyor soʻz: я дома (qayerda?), я иду домой (qayerga?), я иду из дома (qayerdan?). Bu iboralarda «дом» alohida.","Three ready words: я дома (where?), я иду домой (where to?), я иду из дома (where from?). In these phrases «дом» is special.")}
${HD("h3","","8. Ошибки, которых надо избегать","8. Qochish kerak boʻlgan xatolar","8. Mistakes to avoid")}
${P("✗ «Я иду в работу» (нужно: на работу — куда?); ✗ «Я иду из почты» (нужно: с почты — откуда?); ✗ «Я живу в Ташкент» (нужно: в Ташкенте — где?); ✗ «Я иду с школы» (нужно: из школы — откуда?). После «в», «на» на вопрос «где?» — предложный, на вопрос «куда?» — винительный.","✗ «Я иду в работу» (kerak: на работу — куда?); ✗ «Я иду из почты» (kerak: с почты — откуда?); ✗ «Я живу в Ташкент» (kerak: в Ташкенте — где?); ✗ «Я иду с школы» (kerak: из школы — откуда?). «в», «на» dan keyin «где?» savoliga — предложный, «куда?» savoliga — винительный.","✗ «Я иду в работу» (you need: на работу — куда?); ✗ «Я иду из почты» (you need: с почты — откуда?); ✗ «Я живу в Ташкент» (you need: в Ташкенте — где?); ✗ «Я иду с школы» (you need: из школы — откуда?). After «в», «на» the question «где?» takes the prepositional, «куда?» takes the accusative.")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю три вопроса: где? куда? откуда? — и пары «в» — «из», «на» — «с».","Men uchta savolni bilaman: где? куда? откуда? — va «в» — «из», «на» — «с» juftliklarini.","I know the three questions: где? куда? откуда? — and the pairs «в» — «из», «на» — «с».")}</li>
<li>${NT("Я помню слова на «на»: работа, почта, вокзал, рынок, улица, площадь, урок, концерт, собрание.","Men «на» bilan keladigan soʻzlarni eslayman: работа, почта, вокзал, рынок, улица, площадь, урок, концерт, собрание.","I remember the words with «на»: работа, почта, вокзал, рынок, улица, площадь, урок, концерт, собрание.")}</li>
<li>${NT("Я говорю о людях: у врача, к врачу, от врача.","Men odamlar haqida gapiraman: у врача, к врачу, от врача.","I speak about people: у врача, к врачу, от врача.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
