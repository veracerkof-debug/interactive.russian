/* Теория урока B1-3.1 «Вид в прошедшем: процесс, результат, повторяемость» (модуль B1-3 «Вид глагола в контексте»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Выбирать вид глагола в прошедшем по смыслу: процесс (читал весь вечер), результат (прочитал книгу), повтор (читал каждый день). Знать сигналы и готовые пары: читал — прочитал, писал — написал, делал — сделал, смотрел — посмотрел, готовил — приготовил, решал — решил.`;
const goalUz=`Oʻtgan zamonda feʼl turini maʼnoga qarab tanlash: jarayon (читал весь вечер), natija (прочитал книгу), takror (читал каждый день). Signal soʻzlarni va tayyor juftlarni bilish: читал — прочитал, писал — написал, делал — сделал, смотрел — посмотрел, готовил — приготовил, решал — решил.`;
const goalEn=`To choose the verb aspect in the past by meaning: process (читал весь вечер), result (прочитал книгу), repetition (читал каждый день). To know the signals and the ready pairs: читал — прочитал, писал — написал, делал — сделал, смотрел — посмотрел, готовил — приготовил, решал — решил.`;
const compUz=[`Oʻzbek tilida feʼl turi alohida grammatik shaklda ifodalanmaydi: rus tilidagi kabi «juft» yoʻq. Maʼno soʻzlar va shakllar bilan beriladi: «oʻqib chiqdim» (natija) = прочита́л; «oʻqidim», «oʻqirdim» (jarayon, takror) = чита́л. Rus tilida ikkita shakl bor: «читал» va «прочитал». Signalga qarang, oʻzbekcha soʻzga emas.`,`«Nima qilib boʻlgan?» — «nima tugatilgan, natija bormi?» degani. Uni «qilib boʻlmaydi» (= «нельзя», «невозможно») bilan aralashtirmang.`];
const compEn=[`English «I read the book» can mean both. Russian chooses: «читал» — I was reading, I used to read (no end, or again and again); «прочитал» — I read it through, it is finished. Look at the signal, not at the English verb.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Что́ де́лал? — чита́л (проце́сс, повто́р). Что́ сде́лал? — прочита́л (результа́т). Бу́ду чита́ть — проце́сс, прочита́ю — результа́т.";
const FORMULA_TR_UZ="Что́ де́лал? = nima qilgan? — чита́л (jarayon, takror). Что́ сде́лал? = nima qilib boʻlgan? — прочита́л (natija). Бу́ду чита́ть = oʻqiyman (jarayon), прочита́ю = oʻqib chiqaman (natija).";
const FORMULA_TR_EN="Что́ де́лал? = what was he doing? — чита́л (process, repetition). Что́ сде́лал? = what did he do (and finish)? — прочита́л (result). Бу́ду чита́ть = I will be reading (process), прочита́ю = I will read through (result).";
const H3=[["Значение","Maʼno","Meaning"],["Сигналы","Signal soʻzlar","Signals"],["Пример","Misol","Example"]];
const HP=[["Что делал?","Nima qilgan?","What was he doing?"],["Что сделал?","Nima qilib boʻlgan?","What did he do (and finish)?"]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: проверя́ть — прове́рить, исправля́ть — испра́вить, убира́ть — убра́ть, стира́ть — постира́ть, повторя́ть — повтори́ть, переводи́ть — перевести́, заполня́ть — запо́лнить. Прошедшее: убра́л — убрала́ — убра́ли; перевёл — перевела́ — перевели́.","Urgʻu: проверя́ть — прове́рить, исправля́ть — испра́вить, убира́ть — убра́ть, стира́ть — постира́ть, повторя́ть — повтори́ть, переводи́ть — перевести́, заполня́ть — запо́лнить. Oʻtgan zamon: убра́л — убрала́ — убра́ли; перевёл — перевела́ — перевели́.","Stress: проверя́ть — прове́рить, исправля́ть — испра́вить, убира́ть — убра́ть, стира́ть — постира́ть, повторя́ть — повтори́ть, переводи́ть — перевести́, заполня́ть — запо́лнить. Past: убра́л — убрала́ — убра́ли; перевёл — перевела́ — перевели́.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Три значения: процесс, повтор, результат","2. Uchta maʼno: jarayon, takror, natija","2. Three meanings: process, repetition, result")}
${P("У многих глаголов две формы. «Читал» — действие шло долго или повторялось. «Прочитал» — действие закончено, результат есть. Смотрите на сигнал в предложении.","Koʻp feʼllarning ikki shakli bor. «Читал» — harakat uzoq davom etdi yoki takrorlandi. «Прочитал» — harakat tugadi, natija bor. Gapdagi signalga qarang.","Many verbs have two forms. «Читал» — the action went on for a long time or was repeated. «Прочитал» — the action is finished, there is a result. Look at the signal in the sentence.")}
${TBL(H3,[[["Процесс — что делала?","Jarayon — что делала?","Process — что делала?"],"весь вечер, целый день, долго, два часа","Нодира читала статью весь вечер."],[["Повтор — что делала?","Takror — что делала?","Repetition — что делала?"],"каждый день, часто, редко, всегда, обычно","Нодира каждый день читала статьи."],[["Результат — что сделала?","Natija — что сделала?","Result — что сделала?"],"за час, за два дня, наконец","Нодира прочитала статью за час."]])}
${NOTE(BT("Один сигнал — один вид","Bitta signal — bitta tur","One signal — one aspect"),NT("«За час» — только результат: прочитал за час. «Весь вечер» — только процесс: читал весь вечер. Слова «вчера», «потом» и «уже» вид не показывают: «Я уже читал эту книгу» (был такой опыт) и «Я уже прочитал книгу» (закончил) — разные значения.","«За час» — faqat natija: прочитал за час. «Весь вечер» — faqat jarayon: читал весь вечер. «Вчера», «потом» va «уже» soʻzlari turni koʻrsatmaydi: «Я уже читал эту книгу» (oʻqiganman, tajriba) va «Я уже прочитал книгу» (oʻqib chiqdim) — har xil maʼno.","«За час» means a result only: прочитал за час. «Весь вечер» means a process only: читал весь вечер. The words «вчера», «потом» and «уже» do not show the aspect: «Я уже читал эту книгу» (I have read it before) and «Я уже прочитал книгу» (I have finished it) mean different things."))}
${HD("h3","","3. Готовые пары","3. Tayyor juftlar","3. Ready pairs")}
${P("Пары учим готовыми: правила образования нет.","Juftlarni tayyor holda oʻrganamiz: yasalish qoidasi yoʻq.","We learn the pairs ready-made: there is no rule of formation.")}
${TBL(HP,[["читал","прочитал"],["писал","написал"],["делал","сделал"],["смотрел","посмотрел"],["готовил","приготовил"],["решал","решил"],["проверял","проверил"],["исправлял","исправил"],["убирал","убрал"],["стирал","постирал"],["повторял","повторил"],["переводил","перевёл"],["заполнял","заполнил"]])}
${HD("h3","","4. Род и число — как всегда","4. Jins va son — odatdagidek","4. Gender and number — as always")}
${P("Вид не меняет окончания: он читал — он прочитал, она читала — она прочитала, они читали — они прочитали. У «убрать» и «перевести» ударение в женском роде на окончании: убрала, перевела.","Tur qoʻshimchalarni oʻzgartirmaydi: он читал — он прочитал, она читала — она прочитала, они читали — они прочитали. «Убрать» va «перевести» da ayol jinsida urgʻu qoʻshimchada: убрала́, перевела́.","The aspect does not change the endings: он читал — он прочитал, она читала — она прочитала, они читали — они прочитали. With «убрать» and «перевести» the stress in the feminine is on the ending: убрала́, перевела́.")}
${compare}
${HD("h3","","5. Ошибки, которых надо избегать","5. Qochish kerak boʻlgan xatolar","5. Mistakes to avoid")}
${P("✗ «Вчера я весь вечер прочитал книгу» (нужно: читал — весь вечер); ✗ «Я каждый день прочитал письмо» (нужно: читал — каждый день); ✗ «За час я читал статью» (нужно: прочитал — за час); ✗ «Наконец он переводил статью» (нужно: перевёл — наконец).","✗ «Вчера я весь вечер прочитал книгу» (kerak: читал — весь вечер); ✗ «Я каждый день прочитал письмо» (kerak: читал — каждый день); ✗ «За час я читал статью» (kerak: прочитал — за час); ✗ «Наконец он переводил статью» (kerak: перевёл — наконец).","✗ «Вчера я весь вечер прочитал книгу» (you need: читал — весь вечер); ✗ «Я каждый день прочитал письмо» (you need: читал — каждый день); ✗ «За час я читал статью» (you need: прочитал — за час); ✗ «Наконец он переводил статью» (you need: перевёл — наконец).")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю три значения: процесс (читал весь вечер), повтор (читал каждый день), результат (прочитал за час).","Men uchta maʼnoni bilaman: jarayon (читал весь вечер), takror (читал каждый день), natija (прочитал за час).","I know the three meanings: process (читал весь вечер), repetition (читал каждый день), result (прочитал за час).")}</li>
<li>${NT("Я смотрю на сигнал: весь вечер, целый день, долго, каждый день, часто — читал; за час, за два дня, наконец — прочитал.","Men signalga qarayman: весь вечер, целый день, долго, каждый день, часто — читал; за час, за два дня, наконец — прочитал.","I look at the signal: весь вечер, целый день, долго, каждый день, часто — читал; за час, за два дня, наконец — прочитал.")}</li>
<li>${NT("Я помню пары: писал — написал, делал — сделал, смотрел — посмотрел, готовил — приготовил, решал — решил.","Men juftlarni eslayman: писал — написал, делал — сделал, смотрел — посмотрел, готовил — приготовил, решал — решил.","I remember the pairs: писал — написал, делал — сделал, смотрел — посмотрел, готовил — приготовил, решал — решил.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
