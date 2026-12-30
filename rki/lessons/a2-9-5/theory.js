/* Теория урока A2-9.5 «Куда? Откуда? Где?» (модуль A2-9 «Идти и ехать»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, куда вы идёте или едете, откуда вы идёте и где вы: «Я иду в школу», «Я иду из школы», «Я в школе». Знать пары «в — из» и «на — с». Сказать о людях: «у врача», «к врачу», «от врача».`;
const goalUz=`Qayerga borayotganingizni, qayerdan kelayotganingizni va qayerdaligingizni aytish: «Я иду в школу», «Я иду из школы», «Я в школе». «в — из» va «на — с» juftliklarini bilish. Odamlar haqida aytish: «у врача», «к врачу», «от врача».`;
const goalEn=`To say where you are going, where you are coming from and where you are: «Я иду в школу», «Я иду из школы», «Я в школе». To know the pairs «в — из» and «на — с». To speak about people: «у врача», «к врачу», «от врача».`;
const compUz=[`Oʻzbek tilida uchta savol uchta qoʻshimcha bilan: maktabda, maktabga, maktabdan. Rus tilida predlog ham, soʻz oxiri ham oʻzgaradi: в школе — в школу — из школы.`,`«В» yoki «на» ni soʻz bilan birga yodlang: oʻzbekcha «ishda», ruscha «на работе», lekin «maktabda» — «в школе».`,`Uyda ham uch shakl: дома, домой, из дома. «Qayerdan?» — «из» yoki «с»: «из школы», «с работы»; «из работы» yoki «с школы» deb boʻlmaydi.`];
const compEn=[`Uzbek has three questions with three endings: maktabda, maktabga, maktabdan. Russian changes the preposition and the ending: в школе — в школу — из школы.`,`Learn «в» or «на» together with the word: «на работе», but «в школе». English «at, to, from» are separate words; in Russian the question decides the form.`,`«Home» has three forms too: дома, домой, из дома. For «from» use «из» or «с»: not «из работы», but «с работы».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.";
const FORMULA_TR_UZ="Иду́, е́ду = hozir, bir tomonga. Хожу́, е́зжу = doim, borib-kelaman. Пошёл, пое́хал = yoʻlga chiqdi.";
const FORMULA_TR_EN="Иду́, е́ду = now, one direction. Хожу́, е́зжу = regularly, there and back. Пошёл, пое́хал = set off.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("В Самарканде","Samarqandda","In Samarkand"),NT("Утром люди идут в школу, в университет, на работу. На рынке тоже говорят «Здравствуйте».","Ertalab odamlar maktabga, universitetga, ishga ketadi. Bozorda ham «Здравствуйте» deyiladi.","In the morning people go to school, to the university, to work. At the market people also say «Здравствуйте»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Предлог и слово читаются вместе: «в шко́лу», «из шко́лы», «с рабо́ты» — как одно слово. Ударение: рабо́ту — на рабо́те — с рабо́ты; врачу́ — у врача́ — от врача́.","Predlog va soʻz birga oʻqiladi: «в шко́лу», «из шко́лы», «с рабо́ты» — bitta soʻz kabi. Urgʻu: рабо́ту — на рабо́те — с рабо́ты; врачу́ — у врача́ — от врача́.","The preposition and the word are read together: «в шко́лу», «из шко́лы», «с рабо́ты» sound like one word. Stress: рабо́ту — на рабо́те — с рабо́ты; врачу́ — у врача́ — от врача́.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Три вопроса: где? куда? откуда?","1. Uchta savol: где? куда? откуда?","1. Three questions: где? куда? откуда?")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Эта формула — для всего модуля. В этом уроке — места: у вопроса «где? куда? откуда?» три формы слова. Глаголы — те же: «иду, еду» (сейчас) и «хожу, езжу» (всегда).","Bu formula — butun modul uchun. Bu darsda — joylar: «где? куда? откуда?» savollarining uchta shakli bor. Feʼllar oldingidek: «иду, еду» (hozir) va «хожу, езжу» (doim).","This formula is for the whole module. This lesson is about places: the questions «где? куда? откуда?» have three forms of the word. The verbs are the same: «иду, еду» (now) and «хожу, езжу» (always).")}
${TBL([["Вопрос","Savol","Question"],["Предлог и окончание","Predlog va oxiri","Preposition and ending"],["Пример","Misol","Example"]],[[["Где?","Qayerda?","Where?"],"в / на + -е","в школе, на работе"],[["Куда?","Qayerga?","Where to?"],"в / на + -у","в школу, на работу"],[["Откуда?","Qayerdan?","Where from?"],"из / с + -а / -ы / -и","из школы, с работы"]])}
${P("Эти три формы вы уже знаете: «где?» — предложный падеж, «куда?» — винительный, «откуда?» — родительный. Новое — как их соединить.","Bu uch shaklni siz bilasiz: «где?» — предложный падеж (-е), «куда?» — винительный (-у), «откуда?» — родительный (-а / -ы / -и). Yangisi — ularni bogʻlash.","You already know these three forms: «где?» — the prepositional, «куда?» — the accusative, «откуда?» — the genitive. What is new is how to put them together.")}
${TBL([["Где?","Qayerda?","Where?"],["Куда?","Qayerga?","Where to?"],["Откуда?","Qayerdan?","Where from?"]],[["в школе","в школу","из школы"],["в парке","в парк","из парка"],["в магазине","в магазин","из магазина"],["в музее","в музей","из музея"],["на работе","на работу","с работы"],["на почте","на почту","с почты"],["на рынке","на рынок","с рынка"],["на вокзале","на вокзал","с вокзала"],["на уроке","на урок","с урока"],["на улице","на улицу","с улицы"],["на площади","на площадь","с площади"]])}
${HD("h3","","2. В — из, на — с","2. В — из, на — с","2. В — из, на — с")}
${P("«Откуда?» — пара к слову «куда?»: слово с «в» берёт «из», слово с «на» берёт «с». «В» или «на» учим вместе со словом.","«Откуда?» — «куда?» ga juft: «в» li soʻz «из» ni, «на» li soʻz «с» ni oladi. «В» yoki «на» ni soʻz bilan birga yodlang.","«Откуда?» is the pair of «куда?»: a word with «в» takes «из», a word with «на» takes «с». Learn «в» or «на» together with the word.")}
${TBL([["В → из","В → из","В → из"],["На → с","На → с","На → с"]],[["в школу → из школы","на работу → с работы"],["в парк → из парка","на почту → с почты"],["в музей → из музея","на урок → с урока"]])}
${NOTE(BT("Почему так","Nima uchun shunday","Why"),NT("«В» и «на» нужно запомнить вместе со словом. Поэтому «из работы» и «с школы» — ошибки.","«В» va «на» ni soʻz bilan birga yodlash kerak. Shuning uchun «из работы» va «с школы» — xato.","«В» and «на» have to be remembered together with the word. So «из работы» and «с школы» are mistakes."))}
${HD("h3","","3. О людях: у — к — от","3. Odamlar haqida: у — к — от","3. About people: у — к — от")}
${P("Если вы идёте не в место, а к человеку, говорят: «у кого?», «к кому?», «от кого?».","Agar siz joyga emas, odam oldiga borsangiz, shunday deyiladi: «у кого?», «к кому?», «от кого?».","If you go not to a place but to a person, you say: «у кого?», «к кому?», «от кого?».")}
${TBL([["Вопрос","Savol","Question"],["Предлог","Predlog","Preposition"],["Пример","Misol","Example"]],[[["У кого? (где?)","Kimda? (qayerda?)","At whose? (where?)"],"у + -а","у врача, у друга"],[["К кому? (куда?)","Kimning oldiga? (qayerga?)","To whom? (where to?)"],"к + -у","к врачу, к другу"],[["От кого? (откуда?)","Kimdan? (qayerdan?)","From whom? (where from?)"],"от + -а","от врача, от друга"]])}
${P("После «у» и «от» форма одна: «у врача», «от врача». После «к» — другая: «к врачу».","«У» va «от» dan keyin shakl bir xil: «у врача», «от врача». «К» dan keyin boshqa: «к врачу».","After «у» and «от» the form is the same: «у врача», «от врача». After «к» it is different: «к врачу».")}
${HD("h3","","4. Дома, домой, из дома","4. Дома, домой, из дома","4. Дома, домой, из дома")}
${P("Слово «дом» здесь особое: три готовых слова.","«Дом» soʻzi bu yerda alohida: uchta tayyor soʻz.","The word «дом» is special here: three ready words.")}
${TBL([["Где?","Qayerda?","Where?"],["Куда?","Qayerga?","Where to?"],["Откуда?","Qayerdan?","Where from?"]],[["Я дома.","Я иду домой.","Я иду из дома."]])}
${HD("h3","","5. Откуда вы?","5. Откуда вы?","5. Откуда вы?")}
${P("На вопрос «Откуда вы?» отвечают «Я из …» и называют город: «Я из Самарканда», «Я из Ташкента».","«Откуда вы?» savoliga «Я из …» deb javob beriladi va shahar nomi aytiladi: «Я из Самарканда», «Я из Ташкента».","To the question «Откуда вы?» people answer «Я из …» and name a city: «Я из Самарканда», «Я из Ташкента».")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«В», «на», «из», «с», «у», «к», «от» пишутся отдельно: «в школу», «с работы», «от врача». Слово «домой» — одно слово.","«В», «на», «из», «с», «у», «к», «от» alohida yoziladi: «в школу», «с работы», «от врача». «Домой» — bitta soʻz.","«В», «на», «из», «с», «у», «к», «от» are written separately: «в школу», «с работы», «от врача». The word «домой» is one word.")}</li>
<li>${NT("Не пишите «из работы», «с школы», «из врача». Правильно: с работы, из школы, от врача.","«из работы», «с школы», «из врача» deb yozmang. Toʻgʻrisi: с работы, из школы, от врача.","Do not write «из работы», «с школы», «из врача». Correct: с работы, из школы, от врача.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я в школе», «Я иду в школу», «Я иду из школы».","Men aytaman: «Я в школе», «Я иду в школу», «Я иду из школы».","I say: «Я в школе», «Я иду в школу», «Я иду из школы».")}</li>
<li>${NT("Я знаю пары: в → из, на → с: «на работу — с работы», «в парк — из парка».","Men juftliklarni bilaman: в → из, на → с: «на работу — с работы», «в парк — из парка».","I know the pairs: в → из, на → с: «на работу — с работы», «в парк — из парка».")}</li>
<li>${NT("Я говорю о людях: «у врача», «к врачу», «от врача».","Men odamlar haqida aytaman: «у врача», «к врачу», «от врача».","I speak about people: «у врача», «к врачу», «от врача».")}</li>
<li>${NT("Я знаю: дома, домой, из дома.","Men bilaman: дома, домой, из дома.","I know: дома, домой, из дома.")}</li>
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
