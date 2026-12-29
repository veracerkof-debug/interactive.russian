/* Теория урока A2-4.2 «Хочу, начал, нельзя» (модуль A2-4 «Делаю и сделал»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,TEXT=L.text,DLGT=L.dlgT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c);
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:c.length===3?`<td>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// в сетке слов перевод показан только у новых слов (остальные — повторение)
const REPK=["люблю' чита'ть","ка'ждый день","чита'ть — прочита'ть","де'лать — сде'лать"];
const isNew=w=>!REPK.some(k=>w[0].indexOf(k)===0);
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru||!isNew(w)?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${fmt(r[0])}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

// единая формула модуля A2-4 (вид глагола), дословно
const FRM=`Что делать? — процесс, повторение: читал, читаю, буду читать. Что сделать? — результат: прочитал, прочитаю.`;
const FRM_UZ=`Что делать? — jarayon, takrorlanish: читал, читаю, буду читать. Что сделать? — natija: прочитал, прочитаю.`;
const FRM_EN=`Что делать? — process, repetition: читал, читаю, буду читать. Что сделать? — result: прочитал, прочитаю.`;
const CMD=[["Читайте","Oʻqing","Read"],["Прочитайте","Oʻqib chiqing","Read through"],["Выберите","Tanlang","Choose"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Составьте","Tuzing","Make (a sentence)"],["Ответьте","Javob bering","Answer"],["Смотрите","Qarang","Look at"],["Расскажите","Gapirib bering","Tell"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Замените","Almashtiring","Replace"],["Устно","Ogʻzaki","Orally"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const goalRu="Понять вид глагола в инфинитиве: «Что делать?» и «Что сделать?». Сказать: «Я люблю читать», «Я начал читать», «Я хочу прочитать эту книгу», «Здесь нельзя курить», «Билет нельзя купить».";
const goalUz="Feʼl turini infinitivda tushunish: «Что делать?» va «Что сделать?». Ayta olish: «Я люблю читать», «Я начал читать», «Я хочу прочитать эту книгу», «Здесь нельзя курить», «Билет нельзя купить».";
const goalEn="To understand the aspect of the infinitive: «Что делать?» and «Что сделать?». To say: «Я люблю читать», «Я начал читать», «Я хочу прочитать эту книгу», «Здесь нельзя курить», «Билет нельзя купить».";
const compUz=["Oʻzbek tilida «oʻqimoq» ham, «oʻqib chiqmoq» ham bor: ikkinchisi natijani koʻrsatadi. Rus tilida bu — juft feʼl: «читать — прочитать». Juftlarni tayyor holda yodlang.","Oʻzbekcha «chekish mumkin emas» (qoida) va «sotib olish imkonsiz» (sabab) boshqa-boshqa aytiladi. Rus tilida ikkalasi ham «нельзя», lekin feʼl turi boshqa: «нельзя курить» — «нельзя купить».","Diqqat: oʻzbekcha «-ib boʻlmaydi» — «mumkin emas, imkonsiz» (ochib boʻlmaydi = нельзя открыть), «-ib boʻldi» esa — «tugadi» (yozib boʻldi = написал). Ruscha ikkalasida ham feʼlning juft shakli: «нельзя открыть» (imkonsiz), «написал» (tugadi)."];
const compEn=["English often says it with extra words: «read» — «read it through», «write» — «write it out». Russian uses a pair of verbs: «читать — прочитать». Learn the pairs as ready words.","English often says «you must not» for a rule and «it is not possible» for a reason: «you must not smoke here» — «it is not possible to buy a ticket». Russian says «нельзя» in both cases; only the verb differs: «нельзя курить» (a rule) — «нельзя купить» (a reason, it is not possible now)."];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Новое: «хочу читать · хочу прочитать», «начал, закончил», «нельзя», пары «открывать — открыть», «брать — взять», «пить — выпить», «есть — съесть», «учить — выучить», слово «вид». Остальное вы уже знаете (в том числе пары из прошлого урока) (перевод — во вкладке «Слова»).","Yangi: «хочу читать · хочу прочитать», «начал, закончил», «нельзя», «открывать — открыть», «брать — взять», «пить — выпить», «есть — съесть», «учить — выучить» juftlari, «вид» soʻzi. Qolganini siz bilasiz (oldingi darsdagi juftlar ham) (tarjimasi — «Lugʻat» boʻlimida).","New: «хочу читать · хочу прочитать», «начал, закончил», «нельзя», the pairs «открывать — открыть», «брать — взять», «пить — выпить», «есть — съесть», «учить — выучить», the word «вид». You already know the rest (also the pairs from the last lesson) (the translations are in the «Words» tab).")}
${grid}
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FRM)}${ru?"":`<br>${fmt(S.lang==="uz"?FRM_UZ:FRM_EN)}`}</div>
${HD("h3","","1. Пары: что делать? — что сделать?","1. Juftlar: что делать? — что сделать?","1. Pairs: что делать? — что сделать?")}
${P("У многих глаголов две формы: «что делать?» (процесс) и «что сделать?» (результат). Это пара. Пары учим готовыми, как слова: читать — прочитать, писать — написать.","Koʻp feʼllarning ikki shakli bor: «что делать?» (jarayon) va «что сделать?» (natija). Bu — juftlik. Juftlarni tayyor holda, soʻz sifatida yodlaymiz: читать — прочитать, писать — написать.","Many verbs have two forms: «что делать?» (a process) and «что сделать?» (a result). This is a pair. We learn the pairs as ready words: читать — прочитать, писать — написать.")}
${TBL([["Что делать?","Что делать?","Что делать?"],["Что сделать?","Что сделать?","Что сделать?"]],[["читать","прочитать"],["писать","написать"],["делать","сделать"],["смотреть","посмотреть"],["покупать","купить"],["открывать","открыть"],["брать","взять"],["пить","выпить"],["есть","съесть"],["учить","выучить"]])}
${HD("h3","","2. После «люблю, начал, закончил» — только «что делать?»","2. «люблю, начал, закончил» dan keyin — faqat «что делать?»","2. After «люблю, начал, закончил» — only «что делать?»")}
${P("После «люблю», «начал», «закончил» говорим только «что делать?»: «Я люблю читать», «Алишер начал делать задание», «Нодира закончила писать письмо». «Люблю прочитать» и «начал прочитать» не говорим.","«люблю», «начал», «закончил» dan keyin faqat «что делать?» deymiz: «Я люблю читать», «Алишер начал делать задание», «Нодира закончила писать письмо». «Люблю прочитать» va «начал прочитать» demaymiz.","After «люблю», «начал», «закончил» we say only «что делать?»: «Я люблю читать», «Алишер начал делать задание», «Нодира закончила писать письмо». We do not say «люблю прочитать» or «начал прочитать».")}
${TBL([["Говорим","Aytamiz","We say"],["Не говорим","Aytmaymiz","We do not say"]],[["Я люблю смотреть фильмы.","Я люблю посмотреть фильмы."],["Алишер начал делать задание.","Алишер начал сделать задание."],["Нодира закончила читать.","Нодира закончила прочитать."]])}
${HD("h3","","3. «Хочу»: по смыслу","3. «Хочу»: maʼnosiga koʻra","3. «Хочу»: depends on the meaning")}
${P("После «хочу» вид зависит от смысла. Процесс — «что делать?»: «каждый день», «весь вечер», «часто». Результат — «что сделать?»: один раз, до конца — «за час», «за три дня», «эту книгу», «окно», «билет».","«хочу» dan keyin feʼl turi maʼnoga bogʻliq. Jarayon — «что делать?»: «каждый день», «весь вечер», «часто». Natija — «что сделать?»: bir marta, oxirigacha — «за час», «за три дня», «эту книгу», «окно», «билет».","After «хочу» the aspect depends on the meaning. A process — «что делать?»: «каждый день», «весь вечер», «часто». A result — «что сделать?»: once, to the end — «за час», «за три дня», «эту книгу», «окно», «билет».")}
${TBL([["Процесс","Jarayon","Process"],["Результат","Natija","Result"]],[["Я хочу читать каждый день.","Я хочу прочитать эту книгу."],["Я хочу смотреть фильмы весь вечер.","Я хочу посмотреть этот фильм."],["Я хочу писать письма часто.","Я хочу написать письмо за час."]])}
${HD("h3","","4. «Нельзя»: правило и причина","4. «Нельзя»: qoida va sabab","4. «Нельзя»: a rule and a reason")}
${P("«Нельзя» + «что делать?» — правило, всегда нельзя: «Здесь нельзя курить», «На уроке нельзя разговаривать». «Нельзя» + «что сделать?» — сейчас невозможно, есть причина: «Билетов нет. Билет нельзя купить», «Ключа нет. Дверь нельзя открыть».","«Нельзя» + «что делать?» — qoida, hamisha mumkin emas: «Здесь нельзя курить», «На уроке нельзя разговаривать». «Нельзя» + «что сделать?» — hozir imkonsiz, sabab bor: «Билетов нет. Билет нельзя купить», «Ключа нет. Дверь нельзя открыть».","«Нельзя» + «что делать?» is a rule, never allowed: «Здесь нельзя курить», «На уроке нельзя разговаривать». «Нельзя» + «что сделать?» is not possible now, there is a reason: «Билетов нет. Билет нельзя купить», «Ключа нет. Дверь нельзя открыть».")}
${TBL([["Правило","Qoida","A rule"],["Причина","Sabab","A reason"]],[["Здесь нельзя курить.","Билетов нет. Билет нельзя купить."],["В офисе нельзя открывать окна.","Ключа нет. Дверь нельзя открыть."],["Здесь нельзя фотографировать.","Денег нет. Книгу нельзя купить."]])}
${NOTE(BT("Важно","Esda tuting","Note"),NT("Это упрощение для начального уровня: бывают исключения; в упражнениях их нет.","Bu — boshlangʻich daraja uchun soddalashtirish: istisnolar bor (masalan, «нельзя забыть»); mashqlarda ular yoʻq.","This is a simplification for beginners: there are exceptions (for example «нельзя забыть»); the exercises have none."))}
${compare}
${HD("h2","part","Часть 3. Коротко","3-qism. Qisqacha","Part 3. In short")}
${TBL([["Слова","Soʻzlar","Words"],["Вид","Feʼl turi","Aspect"],["Пример","Misol","Example"]],[["люблю · начал · закончил",["что делать?","что делать?"],"Я люблю читать. Я начал писать."],["хочу",["по смыслу","by meaning"],"Я хочу читать каждый день. Я хочу прочитать эту книгу."],["нельзя + правило",["что делать?","что делать?"],"Здесь нельзя курить."],["нельзя + причина",["что сделать?","что сделать?"],"Билет нельзя купить."]])}
${HD("h2","part","Часть 4. Расскажите","4-qism. Gapirib bering","Part 4. Tell")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я могу сказать: «Я люблю читать», «Я начал писать», «Я закончил делать».","Men ayta olaman: «Я люблю читать», «Я начал писать», «Я закончил делать».","I can say: «Я люблю читать», «Я начал писать», «Я закончил делать».")}</li>
<li>${NT("Я могу сказать: «Я хочу читать каждый день» и «Я хочу прочитать эту книгу».","Men ayta olaman: «Я хочу читать каждый день» va «Я хочу прочитать эту книгу».","I can say: «Я хочу читать каждый день» and «Я хочу прочитать эту книгу».")}</li>
<li>${NT("Я знаю: «Здесь нельзя курить» — правило; «Билет нельзя купить» — причина.","Men bilaman: «Здесь нельзя курить» — qoida; «Билет нельзя купить» — sabab.","I know: «Здесь нельзя курить» is a rule; «Билет нельзя купить» is a reason.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Слова: «${tabN("voc")}» → «Учить». «Тренажёр» → «Микс»: 20 заданий.`,`Soʻzlar: «${tabN("voc")}» → «Oʻrganish». «Trenajyor» → «Aralash»: 20 ta topshiriq.`,`Words: «${tabN("voc")}» → «Learn». «Trainer» → «Mix»: 20 tasks.`)}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT(`«Тест»: тест урока и «Формат ТРКИ» — сначала читайте текст, потом отвечайте, без подсказок.`,`«Test»: dars testi va «TRKI formati» — avval matnni oʻqing, keyin javob bering, maslahatsiz.`,`«Test»: the lesson test and the «TRKI format» — read the text first, then answer, without hints.`)}</li></ol>
`;
};
