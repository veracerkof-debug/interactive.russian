/* Теория урока B1-3.2 «Вид в будущем: обещания и планы» (модуль B1-3 «Вид глагола в контексте»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Выбрать вид глагола в будущем по смыслу: «буду делать» — процесс или повторение (весь вечер, каждый день), «сделаю» — результат (к пяти часам, за час). Говорить: «Я позвоню завтра» и «Я буду звонить каждый день».`;
const goalUz=`Kelasi zamonda feʼl turini maʼnosiga qarab tanlash: «буду делать» — jarayon yoki takror (весь вечер, каждый день), «сделаю» — natija (к пяти часам, за час). Aytish: «Я позвоню завтра» va «Я буду звонить каждый день».`;
const goalEn=`To choose the aspect of the verb in the future by meaning: «буду делать» — a process or repetition (весь вечер, каждый день), «сделаю» — a result (к пяти часам, за час). To say: «Я позвоню завтра» and «Я буду звонить каждый день».`;
const compUz=[`Oʻzbek tilida bitta shakl ikkala maʼnoni beradi: «oʻqiyman» (jarayon), «oʻqib chiqaman» (natija). Rus tilida ikkita alohida shakl bor: «буду читать» — jarayon, takror («oʻqib turaman»); «прочитаю» — natija («oʻqib chiqaman», «tayyorlab qoʻyaman»).`,`«Boʻladi» kabi yordamchi soʻz faqat jarayonda: «буду» + инфинитив. Natijada «буду» yoʻq: «позвоню», «напишу». «Буду позвоню» — xato.`];
const compEn=[`English «I will read» covers both meanings. Russian chooses: «буду читать» = «I will be reading» (a process or repetition); «прочитаю» = «I will read it through» (a result).`,`«Буду» goes only with the infinitive of the process verb. A result verb has no «буду»: «позвоню», «напишу». «Буду позвоню» is a mistake.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Что́ дела́л? — чита́л (проце́сс, повто́р). Что́ сде́лал? — прочита́л (результа́т). Бу́ду чита́ть — проце́сс, прочита́ю — результа́т.";
const FORMULA_TR_UZ="Что́ дела́л? = nima qilgan? — чита́л (jarayon, takror). Что́ сде́лал? = nima qilib boʻlgan? — прочита́л (natija). Бу́ду чита́ть = oʻqiyman (jarayon), прочита́ю = oʻqib chiqaman (natija).";
const FORMULA_TR_EN="Что́ дела́л? = what was he doing? — чита́л (process, repetition). Что́ сде́лал? = what did he do (and finish)? — прочита́л (result). Бу́ду чита́ть = I will be reading (process), прочита́ю = I will read through (result).";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: обеща́ние, плани́ровать, перезвони́ть, отпра́вить, сообщи́ть, напо́мнить, договори́ться, оформи́ть, подгото́вить, прове́рить, зая́вка. Я позвоню́, я напишу́, я куплю́, я сообщу́.","Urgʻu: обеща́ние, плани́ровать, перезвони́ть, отпра́вить, сообщи́ть, напо́мнить, договори́ться, оформи́ть, подгото́вить, прове́рить, зая́вка. Я позвоню́, я напишу́, я куплю́, я сообщу́.","Stress: обеща́ние, плани́ровать, перезвони́ть, отпра́вить, сообщи́ть, напо́мнить, договори́ться, оформи́ть, подгото́вить, прове́рить, зая́вка. Я позвоню́, я напишу́, я куплю́, я сообщу́.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Два пути в будущее","2. Kelajakka ikki yoʻl","2. Two ways into the future")}
${P("Что делать? — процесс или повторение: «буду» + инфинитив. Что сделать? — результат: одно слово, без «буду».","Что делать? — jarayon yoki takror: «буду» + инфинитив. Что сделать? — natija: bitta soʻz, «буду» siz.","Что делать? — a process or repetition: «буду» + the infinitive. Что сделать? — a result: one word, no «буду».")}
${TBL([["Что делать?","Что делать?","Что делать?"],["Что сделать?","Что сделать?","Что сделать?"]],[["буду звонить","позвоню"],["буду писать","напишу"],["буду читать","прочитаю"],["буду делать","сделаю"],["буду готовить","приготовлю"],["буду решать","решу"],["буду покупать","куплю"],["буду отправлять","отправлю"],["буду проверять","проверю"]])}
${HD("h3","","3. Слова-сигналы","3. Signal soʻzlar","3. Signal words")}
${P("Смотрите на слова рядом: они показывают, процесс это или результат.","Yonidagi soʻzlarga qarang: ular jarayon yoki natija ekanini koʻrsatadi.","Look at the words nearby: they show whether it is a process or a result.")}
${TBL([["Процесс, повтор","Jarayon, takror","Process, repetition"],["Результат","Natija","Result"]],[["весь вечер, весь день","к пяти часам"],["долго","за час"],["каждый день, каждое утро","сразу (после работы)"],["Я буду готовить весь вечер.","Я приготовлю обед к пяти часам."],["Он будет звонить каждый день.","Он позвонит сразу."]])}
${NOTE(BT("Два слова «час»","Ikki «час»","Two «час»"),NT("«Два часа» — процесс: буду готовить два часа. «За два часа» — результат: приготовлю за два часа. Слово «за» показывает срок результата.","«Два часа» — jarayon: буду готовить два часа. «За два часа» — natija: приготовлю за два часа. «За» — natija muddatini koʻrsatadi.","«Два часа» — a process: буду готовить два часа. «За два часа» — a result: приготовлю за два часа. The word «за» shows the time limit of a result."))}
${HD("h3","","4. Формы по лицам","4. Shaxslar boʻyicha shakllar","4. Forms by person")}
${P("У процесса «буду» меняется, инфинитив — нет. У результата меняется окончание слова.","Jarayonda «буду» oʻzgaradi, infinitiv — yoʻq. Natijada soʻzning oxiri oʻzgaradi.","In a process «буду» changes, the infinitive does not. In a result the ending of the word changes.")}
${TBL([["","",""],["звонить","звонить","звонить"],["позвонить","позвонить","позвонить"],["написать","написать","написать"]],[["я","буду звонить","позвоню","напишу"],["ты","будешь звонить","позвонишь","напишешь"],["он, она","будет звонить","позвонит","напишет"],["мы","будем звонить","позвоним","напишем"],["вы","будете звонить","позвоните","напишете"],["они","будут звонить","позвонят","напишут"]])}
${HD("h3","","5. Обещания и просьбы","5. Vaʼdalar va iltimoslar","5. Promises and requests")}
${P("Одна просьба — один раз: «Позвони мне» — «Я позвоню». Просьба на каждый день: «Звони мне каждый день» — «Буду звонить». Так же и в плане: «На этой неделе» + «буду работать».","Bitta iltimos — bir marta: «Позвони мне» — «Я позвоню». Har kunlik iltimos: «Звони мне каждый день» — «Буду звонить». Rejada ham shunday: «На этой неделе» + «буду работать».","One request — once: «Позвони мне» — «Я позвоню». A request for every day: «Звони мне каждый день» — «Буду звонить». The same in a plan: «На этой неделе» + «буду работать».")}
${TBL([["Просьба","Iltimos","Request"],["Обещание","Vaʼda","Promise"]],[["Позвони мне завтра.","Я позвоню."],["Звони мне каждый день.","Буду звонить."],["Напиши мне письмо.","Я напишу."],["Пиши мне каждый день.","Буду писать."]])}
${compare}
${HD("h3","","6. Ошибки, которых надо избегать","6. Qochish kerak boʻlgan xatolar","6. Mistakes to avoid")}
${P("✗ «Завтра я буду позвоню» (нужно: позвоню или буду звонить); ✗ «Я напишу письмо весь вечер» (нужно: буду писать весь вечер); ✗ «Я буду приготовить обед к пяти» (нужно: приготовлю к пяти); ✗ «Я буду читать книгу за час» (нужно: прочитаю за час).","✗ «Завтра я буду позвоню» (kerak: позвоню yoki буду звонить); ✗ «Я напишу письмо весь вечер» (kerak: буду писать весь вечер); ✗ «Я буду приготовить обед к пяти» (kerak: приготовлю к пяти); ✗ «Я буду читать книгу за час» (kerak: прочитаю за час).","✗ «Завтра я буду позвоню» (you need: позвоню or буду звонить); ✗ «Я напишу письмо весь вечер» (you need: буду писать весь вечер); ✗ «Я буду приготовить обед к пяти» (you need: приготовлю к пяти); ✗ «Я буду читать книгу за час» (you need: прочитаю за час).")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю два пути: «буду делать» — процесс, повторение; «сделаю» — результат.","Men ikki yoʻlni bilaman: «буду делать» — jarayon, takror; «сделаю» — natija.","I know the two ways: «буду делать» — a process, repetition; «сделаю» — a result.")}</li>
<li>${NT("Я вижу сигналы: весь вечер, каждый день — процесс; к пяти часам, за час, сразу — результат.","Men signallarni koʻraman: весь вечер, каждый день — jarayon; к пяти часам, за час, сразу — natija.","I see the signals: весь вечер, каждый день — a process; к пяти часам, за час, сразу — a result.")}</li>
<li>${NT("Я могу обещать: «Я позвоню», «Я буду звонить каждый день».","Men vaʼda bera olaman: «Я позвоню», «Я буду звонить каждый день».","I can promise: «Я позвоню», «Я буду звонить каждый день».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
