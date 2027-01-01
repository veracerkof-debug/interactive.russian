/* Теория урока B1-3.3 «Вид с начать/кончить/продолжать и модальными» (модуль B1-3 «Вид глагола в контексте»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Знать: после «начал, закончил, продолжал, перестал» — только «что делать?» (начал читать). После «надо, нужно, можно, нельзя» вид зависит от смысла: один раз — «что сделать?» (надо позвонить), часто — «что делать?» (надо звонить каждый день), запрет — «что делать?» (нельзя курить).`;
const goalUz=`Bilish: «начал, закончил, продолжал, перестал» dan keyin faqat «что делать?» (начал читать). «надо, нужно, можно, нельзя» dan keyin shakl maʼnoga bogʻliq: bir marta — «что сделать?» (надо позвонить), tez-tez — «что делать?» (надо звонить каждый день), taqiq — «что делать?» (нельзя курить).`;
const goalEn=`To know: after «начал, закончил, продолжал, перестал» only «что делать?» (начал читать). After «надо, нужно, можно, нельзя» the form depends on the meaning: once — «что сделать?» (надо позвонить), often — «что делать?» (надо звонить каждый день), a ban — «что делать?» (нельзя курить).`;
const compUz=[`Oʻzbek tilida feʼlning turi alohida shaklda ifodalanmaydi, maʼno shakllar bilan beriladi: «oʻqiy boshladim» — jarayon, «oʻqib chiqdim» — natija. Rus tilida «начал» dan keyin faqat «читать» (jarayon) keladi: «начал прочитать» (natija) — xato.`,`«Kerak» — ikki xil: bir marta (menga bugun qoʻngʻiroq qilish kerak = «надо позвонить») va har kuni (menga har kuni qoʻngʻiroq qilish kerak = «надо звонить»).`];
const compEn=[`English has no aspect: «began to read» and «must read» are said in one way. Russian needs a choice: after «начал» only «читать» (never «прочитать»); after «надо» — «прочитать» for one result, «читать» for every day.`,`One English «must call» is two Russian forms: «надо позвонить» (once, today) and «надо звонить» (again and again, every day).`];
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
<li>${NT("Ударение: продолжа́ть, переста́ть, заря́дка, бе́гать, пла́вать, тренирова́ться, поле́зно, вре́дно, разрешено́, запрещено́, выключи́ть, включи́ть.","Urgʻu: продолжа́ть, переста́ть, заря́дка, бе́гать, пла́вать, тренирова́ться, поле́зно, вре́дно, разрешено́, запрещено́, выключи́ть, включи́ть.","Stress: продолжа́ть, переста́ть, заря́дка, бе́гать, пла́вать, тренирова́ться, поле́зно, вре́дно, разрешено́, запрещено́, выключи́ть, включи́ть.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Начал, продолжал, закончил, перестал — и «что делать?»","2. Начал, продолжал, закончил, перестал — va «что делать?»","2. Начал, продолжал, закончил, перестал — and «что делать?»")}
${P("Слова «начать, продолжать, закончить, перестать» говорят о начале, середине и конце процесса. Поэтому после них — только инфинитив «что делать?» (читать, писать, звонить). «Что сделать?» (прочитать, написать) нельзя.","«начать, продолжать, закончить, перестать» soʻzlari jarayonning boshi, oʻrtasi va oxirini bildiradi. Shuning uchun ulardan keyin faqat «что делать?» infinitivi keladi (читать, писать, звонить). «Что сделать?» (прочитать, написать) boʻlmaydi.","The words «начать, продолжать, закончить, перестать» speak about the beginning, the middle and the end of a process. So after them there is only the infinitive «что делать?» (читать, писать, звонить). «Что сделать?» (прочитать, написать) is not possible.")}
${TBL([["Глагол","Feʼl","Verb"],["Пример","Misol","Example"],["Значение","Maʼno","Meaning"]],[["начал, начала, начали","Я начал читать.",["boshladi","began"]],["начинаю, начинает","Я начинаю работать в девять.",["boshlayman, boshlaydi (odatda)","I begin (usually)"]],["закончил, закончила","Мы закончили работать.",["tugatdi","finished"]],["продолжаю, продолжал","Она продолжала читать.",["davom ettiryapman, davom ettirdi","I continue, continued"]],["перестал, перестала","Алишер перестал играть.",["toʻxtadi (bas qildi)","stopped"]]])}
${NOTE(BT("Не смешивайте","Aralashtirmang","Do not mix"),NT("✓ «Я начал читать книгу. Потом я прочитал её». ✗ «Я начал прочитать книгу». «Закончил читать» — конец процесса; «прочитал» — результат: книга прочитана.","✓ «Я начал читать книгу. Потом я прочитал её». ✗ «Я начал прочитать книгу». «Закончил читать» — jarayonning oxiri; «прочитал» — natija: kitob oʻqib boʻlindi.","✓ «Я начал читать книгу. Потом я прочитал её». ✗ «Я начал прочитать книгу». «Закончил читать» is the end of the process; «прочитал» is the result: the book has been read."))}
${HD("h3","","3. Надо, нужно: один раз или каждый день","3. Надо, нужно: bir marta yoki har kuni","3. Надо, нужно: once or every day")}
${P("«Надо, нужно» + инфинитив. Один результат, срок — «что сделать?». Процесс или привычка — «что делать?».","«Надо, нужно» + infinitiv. Bitta natija, muddat — «что сделать?». Jarayon yoki odat — «что делать?».","«Надо, нужно» + infinitive. One result, a deadline — «что сделать?». A process or a habit — «что делать?».")}
${TBL([["Вид","Shakl","Form"],["Пример","Misol","Example"],["Сигнал","Signal","Signal"]],[["что сделать?","Мне надо позвонить до обеда.",["bir marta, natija: один раз, «должен быть готов»","once, a result: один раз, «должен быть готов»"]],["что делать?","Мне надо звонить каждый день.",["takror, jarayon: каждый день, всегда, часто, весь день","again and again, a process: каждый день, всегда, часто, весь день"]]])}
${HD("h3","","4. Можно, нельзя","4. Можно, нельзя","4. Можно, нельзя")}
${P("Запрет и общее правило — «что делать?»: здесь нельзя курить, здесь можно фотографировать. Один раз — «что сделать?»: можно включить компьютер? Нельзя + «что сделать?» — обычно невозможно, есть причина: касса закрыта, билет нельзя купить.","Taqiq va umumiy qoida — «что делать?»: здесь нельзя курить, здесь можно фотографировать. Bir marta — «что сделать?»: можно включить компьютер? Нельзя + «что сделать?» — odatda imkonsiz, sabab bor: kassa yopiq, билет нельзя купить.","A ban and a general rule — «что делать?»: здесь нельзя курить, здесь можно фотографировать. One time — «что сделать?»: можно включить компьютер? Нельзя + «что сделать?» usually means impossible, there is a reason: the ticket office is closed, билет нельзя купить.")}
${TBL([["Слово","Soʻz","Word"],["Пример","Misol","Example"],["Значение","Maʼno","Meaning"]],[["нельзя + что делать?","Здесь нельзя курить.",["taqiq","a ban"]],["нельзя + что сделать?","Билет нельзя купить.",["odatda imkonsiz (sabab bor)","usually impossible (a reason)"]],["можно + что делать?","Здесь можно фотографировать.",["ruxsat, umumiy qoida","allowed, in general"]],["можно + что сделать?","Можно включить компьютер?",["bir marta ruxsat","permission for one action"]],["запрещено, разрешено","Курить запрещено.",["«нельзя» / «можно» (yozuvda)","like «нельзя» / «можно» (on signs)"]]])}
${compare}
${HD("h3","","5. Ошибки, которых надо избегать","5. Qochish kerak boʻlgan xatolar","5. Mistakes to avoid")}
${P("✗ «Я начал написать письмо» (нужно: начал писать); ✗ «Мы закончили прочитать» (нужно: закончили читать); ✗ «Он перестал позвонить» (нужно: перестал звонить); ✗ «Нам надо прочитать по-русски каждый день» (каждый день — надо читать).","✗ «Я начал написать письмо» (kerak: начал писать); ✗ «Мы закончили прочитать» (kerak: закончили читать); ✗ «Он перестал позвонить» (kerak: перестал звонить); ✗ «Нам надо прочитать по-русски каждый день» (har kuni — надо читать).","✗ «Я начал написать письмо» (you need: начал писать); ✗ «Мы закончили прочитать» (you need: закончили читать); ✗ «Он перестал позвонить» (you need: перестал звонить); ✗ «Нам надо прочитать по-русски каждый день» (every day — надо читать).")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю: после «начал, продолжал, закончил, перестал» — только «что делать?».","Men bilaman: «начал, продолжал, закончил, перестал» dan keyin faqat «что делать?».","I know: after «начал, продолжал, закончил, перестал» only «что делать?».")}</li>
<li>${NT("Я различаю: «надо позвонить до обеда» (один раз) и «надо звонить каждый день» (привычка).","Men ajrataman: «надо позвонить до обеда» (bir marta) va «надо звонить каждый день» (odat).","I tell apart «надо позвонить до обеда» (once) and «надо звонить каждый день» (a habit).")}</li>
<li>${NT("Я помню: нельзя курить — запрет; можно включить компьютер? — один раз.","Men eslayman: нельзя курить — taqiq; можно включить компьютер? — bir marta.","I remember: нельзя курить is a ban; можно включить компьютер? is one time.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
