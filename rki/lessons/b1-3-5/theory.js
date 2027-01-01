/* Теория урока B1-3.5 «Вид в отрицании» (модуль B1-3 «Вид глагола в контексте»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const TBL=(head,rows,compact=1)=>{const st=compact?' style="padding:5px 2px"':"";return `<div class="card tw"${compact?' style="padding:4px 4px"':""}><table${compact?` style="font-size:${compact===2?12:14}px"`:""}>${head?`<tr>${head.map(h=>`<th${st}>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>cell(c,st)).join("")}</tr>`).join("")}</table></div>`};
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w).replace(/\s*\(.*\)\s*$/,""))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Различать «не читал» (действия не было), «ещё не прочитал» (результата пока нет) и «так и не прочитал» (хотел, но результата не было). Выбирать форму по сигналу: никогда, весь день, целый вечер — не читал; ещё, так и — не прочитал.`;
const goalUz=`«не читал» (harakat boʻlmagan), «ещё не прочитал» (natija hozircha yoʻq) va «так и не прочитал» (xohlagan, lekin natija boʻlmagan) ni ajratish. Shaklni signal boʻyicha tanlash: никогда, весь день, целый вечер — не читал; ещё, так и — не прочитал.`;
const goalEn=`To tell apart «не читал» (the action did not happen), «ещё не прочитал» (there is no result yet) and «так и не прочитал» (wanted to, but there was no result). To choose the form by the signal: никогда, весь день, целый вечер — не читал; ещё, так и — не прочитал.`;
const compUz=[`Oʻzbek tilida feʼlning turi alohida shaklda ifodalanmaydi, inkor esa bitta: «oʻqimadim» — bu «не читал» ham, «не прочитал» ham boʻlishi mumkin. Maʼno soʻzlar bilan beriladi: «oʻqib chiqmadim» — natija yoʻq (= не прочитал); «oʻqimadim» — harakat boʻlmagan (= не читал). Rus tilida tanlash kerak: «hech qachon oʻqimaganman» — «никогда не читал»; «hali oʻqib chiqmadim» — «ещё не прочитал»; «oxiri oʻqib chiqmadim» — «так и не прочитал».`,`«Hali» = «ещё». «Ещё не» + tugagan natija: «ещё не прочитал» (oʻqib chiqmadim). «Hech qachon» = «никогда»: u bilan odatda «не читал» ishlatiladi.`];
const compEn=[`English has one verb for both “I was reading” and “I read it through”, and one negative: «I did not read it» / «I have not read it». Russian chooses: «I have never read it» = «никогда не читал»; «I have not read it yet» = «ещё не прочитал»; «I never got round to reading it» = «так и не прочитал».`,`«Yet» = «ещё не» + a result verb (прочитал); «never» = «никогда не» + a process verb (читал). «Never» usually does not go with «прочитал».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Что́ де́лал? — чита́л (проце́сс, повто́р). Что́ сде́лал? — прочита́л (результа́т). Бу́ду чита́ть — проце́сс, прочита́ю — результа́т.";
const FORMULA_TR_UZ="Что́ де́лал? = nima qilgan? — чита́л (jarayon, takror). Что́ сде́лал? = nima qilib boʻlgan? — прочита́л (natija). Бу́ду чита́ть = oʻqiyman (jarayon), прочита́ю = oʻqib chiqaman (natija).";
const FORMULA_TR_EN="Что́ де́лал? = what was he doing? — чита́л (process, repetition). Что́ сде́лал? = what did he do (and finish)? — прочита́л (result). Бу́ду чита́ть = I will be reading (process), прочита́ю = I will read through (result).";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: пропуска́ть — пропусти́ть, замеча́ть — заме́тить, дочита́ть, опла́чивать — оплати́ть, забира́ть — забра́ть, конве́рт, я́щик, зарпла́та, реце́пт, табле́тка.","Urgʻu: пропуска́ть — пропусти́ть, замеча́ть — заме́тить, дочита́ть, опла́чивать — оплати́ть, забира́ть — забра́ть, конве́рт, я́щик, зарпла́та, реце́пт, табле́тка.","Stress: пропуска́ть — пропусти́ть, замеча́ть — заме́тить, дочита́ть, опла́чивать — оплати́ть, забира́ть — забра́ть, конве́рт, я́щик, зарпла́та, реце́пт, табле́тка.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Три формы отрицания","2. Inkorning uch shakli","2. Three negative forms")}
${P("Отрицание в прошедшем времени бывает трёх видов. «Не + что делал?» — самого действия не было (нет опыта, не начинал). «Ещё не + что сделал?» — результата пока нет, но он будет. «Так и не + что сделал?» — хотел, но результата не было совсем.","Oʻtgan zamondagi inkor uch xil boʻladi. «Не + что делал?» — harakatning oʻzi boʻlmagan (tajriba yoʻq, boshlamagan). «Ещё не + что сделал?» — natija hozircha yoʻq, lekin boʻladi. «Так и не + что сделал?» — xohlagan, lekin natija umuman boʻlmagan.","The past negative has three kinds. «Не + что делал?» — the action itself did not happen (no experience, did not start). «Ещё не + что сделал?» — there is no result yet, but there will be. «Так и не + что сделал?» — wanted to, but there was no result at all.")}
${TBL([["Форма","Shakl","Form"],["Смысл","Maʼnosi","Meaning"],["Пример","Misol","Example"]],[["не читал",["harakat boʻlmagan","the action did not happen"],"Я не читал эту книгу."],["ещё не прочитал",["natija hozircha yoʻq","no result yet"],"Я ещё не прочитал письмо."],["так и не прочитал",["xohlagan, natija boʻlmagan","wanted to, no result"],"Я так и не прочитал письмо."]])}
${HD("h3","","3. Сигналы: как выбрать","3. Signallar: qanday tanlash","3. Signals: how to choose")}
${P("Смотрите на слово-сигнал. «Никогда», «весь день», «целый вечер» — действия не было: не читал. «Ещё» и «так и» — результата нет: не прочитал.","Signal soʻzga qarang. «Никогда», «весь день», «целый вечер» — harakat boʻlmagan: не читал. «Ещё» va «так и» — natija yoʻq: не прочитал.","Look at the signal word. «Никогда», «весь день», «целый вечер» — the action did not happen: не читал. «Ещё» and «так и» — there is no result: не прочитал.")}
${TBL([["Не + «что делал?»","Не + «что делал?»","Не + «что делал?»"],["Не + «что сделал?»","Не + «что сделал?»","Не + «что сделал?»"]],[["никогда не читал","ещё не прочитал"],["весь вечер не звонил","так и не позвонил"],["весь день не писал","ещё не написал"],["целый вечер не готовил","так и не приготовил"]])}
${NOTE(BT("Не смешивайте","Aralashtirmang","Do not mix"),NT("«Никогда», «весь день», «целый вечер» — обычно «не читал»: «никогда не прочитал» так не говорят. «Так и не» — обычно «не прочитал»: «так и не читал» — не наша модель.","«Никогда», «весь день», «целый вечер» — odatda «не читал»: «никогда не прочитал» deb aytilmaydi. «Так и не» — odatda «не прочитал»: «так и не читал» — bizning modelimiz emas.","«Никогда», «весь день», «целый вечер» — usually «не читал»: «никогда не прочитал» is not said. «Так и не» — usually «не прочитал»: «так и не читал» is not our model."))}
${HD("h3","","4. Вопрос и ответ","4. Savol va javob","4. Question and answer")}
${P("Вид ответа — как в вопросе. Вопрос «читал?» — ответ «не читал». Вопрос «уже прочитал?» — ответ «ещё не прочитал».","Javobning turi — savoldagidek. «Читал?» savoliga — «не читал». «Уже прочитал?» savoliga — «ещё не прочитал».","The aspect of the answer is the same as in the question. The question «читал?» — the answer «не читал». The question «уже прочитал?» — the answer «ещё не прочитал».")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["Ты читал эту книгу?","Нет, не читал."],["Ты уже прочитал книгу?","Нет, ещё не прочитал."],["Ты звонил маме?","Нет, не звонил."],["Ты уже позвонил маме?","Нет, ещё не позвонил."]])}
${NOTE(BT("Кроме этого","Bundan tashqari","Besides"),NT("На вопрос «уже?» в живой речи отвечают и «ещё не читал» (не начинал). В этом уроке берём вид вопроса: «уже прочитал?» — «ещё не прочитал».","«Уже?» savoliga jonli nutqda «ещё не читал» (boshlamagan) deb ham javob berishadi. Bu darsda savoldagi turni olamiz: «уже прочитал?» — «ещё не прочитал».","To the question «уже?» people also answer «ещё не читал» (did not start) in live speech. In this lesson we take the aspect of the question: «уже прочитал?» — «ещё не прочитал»."))}
${HD("h3","","5. Пары: не делал — не сделал","5. Juftliklar: не делал — не сделал","5. Pairs: не делал — не сделал")}
${P("Запомните готовые пары. Слева — процесс или опыт, справа — результат.","Tayyor juftliklarni eslab qoling. Chapda — jarayon yoki tajriba, oʻngda — natija.","Learn the ready pairs. On the left — a process or experience, on the right — a result.")}
${TBL([["Не делал","Не делал","Не делал"],["Не сделал","Не сделал","Не сделал"]],[["не читал","не прочитал"],["не писал","не написал"],["не звонил","не позвонил"],["не покупал","не купил"],["не открывал","не открыл"],["не закрывал","не закрыл"],["не забирал","не забрал"],["не оплачивал","не оплатил"],["не замечал","не заметил"],["не пропускал","не пропустил"]])}
${P("Слово «дочитать» — только результат: «не дочитал». Слова «говорить — сказать», «брать — взять»: «не говорил — не сказал», «не брал — не взял».","«Дочитать» — faqat natija: «не дочитал». «Говорить — сказать», «брать — взять»: «не говорил — не сказал», «не брал — не взял».","The word «дочитать» has only the result form: «не дочитал». The pairs «говорить — сказать», «брать — взять»: «не говорил — не сказал», «не брал — не взял».")}
${compare}
${HD("h3","","6. Ошибки, которых надо избегать","6. Qochish kerak boʻlgan xatolar","6. Mistakes to avoid")}
${P("В заданиях урока так не говорим: ✗ «Я никогда не прочитал эту книгу» (нужно: никогда не читал); ✗ «Я так и не звонил» (нужно: так и не позвонил); ✗ «Он весь день не позвонил» (нужно: весь день не звонил)","Darsning topshiriqlarida bunday demaymiz: ✗ «Я никогда не прочитал эту книгу» (kerak: никогда не читал); ✗ «Я так и не звонил» (kerak: так и не позвонил); ✗ «Он весь день не позвонил» (kerak: весь день не звонил)","In the tasks of this lesson we do not say: ✗ «Я никогда не прочитал эту книгу» (you need: никогда не читал); ✗ «Я так и не звонил» (you need: так и не позвонил); ✗ «Он весь день не позвонил» (you need: весь день не звонил)")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я различаю три формы: не читал, ещё не прочитал, так и не прочитал.","Men uch shaklni ajrataman: не читал, ещё не прочитал, так и не прочитал.","I tell apart three forms: не читал, ещё не прочитал, так и не прочитал.")}</li>
<li>${NT("Я помню сигналы: никогда, весь день, целый вечер — не читал; ещё, так и — не прочитал.","Men signallarni eslayman: никогда, весь день, целый вечер — не читал; ещё, так и — не прочитал.","I remember the signals: никогда, весь день, целый вечер — не читал; ещё, так и — не прочитал.")}</li>
<li>${NT("Я отвечаю в том же виде, как спрашивают: «Читал?» — «Не читал». «Уже прочитал?» — «Ещё не прочитал».","Men savoldagi turda javob beraman: «Читал?» — «Не читал». «Уже прочитал?» — «Ещё не прочитал».","I answer in the same aspect as the question: «Читал?» — «Не читал». «Уже прочитал?» — «Ещё не прочитал».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
