/* Теория урока A2-12.1 «Кто'-то, что'-нибудь, где'-нибудь» (модуль A2-12 «Кто'-то и никто»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать «Кто'-то звонил — не знаю кто» (-то). Спросить и попросить: «Кто'-нибудь знает?», «Купи что'-нибудь!» (-нибудь). Выбрать -то или -нибудь по сигналу. Сказать готовые формы: кому'-то, кого'-нибудь, с ке'м-то.`;
const goalUz=`«Кто'-то звонил — не знаю кто» (-то) deb aytish. Soʻrash va iltimos qilish: «Кто'-нибудь знает?», «Купи что'-нибудь!» (-нибудь). Signal boʻyicha -то yoki -нибудь ni tanlash. Tayyor shakllarni aytish: кому'-то, кого'-нибудь, с ке'м-то.`;
const goalEn=`To say «Кто'-то звонил — не знаю кто» (-то). To ask and to request: «Кто'-нибудь знает?», «Купи что'-нибудь!» (-нибудь). To choose -то or -нибудь by the signal. To say the ready forms: кому'-то, кого'-нибудь, с ке'м-то.`;
const compUz=[`Oʻzbek tilida «kimdir», «nimadir», «qayerdadir» — rus tilida -то: kimligini bilmayman, lekin bor yoki boʻlgan: «Кто'-то звонил» = «Kimdir qoʻngʻiroq qildi». «Biror kim», «biror narsa», «biror joyga», «kim boʻlsa ham» — rus tilida -нибудь: istalgan: «Купи что'-нибудь» = «Biror narsa sotib ol».`,`Diqqat: oʻzbek tilidagi «-dir» koʻpincha ikkala maʼnoni ham beradi («kimdir keladi»). Rus tilida tanlash kerak: fakt — -то; savol, iltimos, «если», kelasi zamon — -нибудь.`,`«Hech kim» («hech kim kelmadi») — «кто'-то» emas: bu inkor, boshqa mavzu. Bu darsda faqat -то va -нибудь.`];
const compEn=[`English «some-» is usually -то (someone called = «Кто'-то звонил»), and «any-» in questions is -нибудь (Is anyone here? = «Кто'-нибудь здесь?»).`,`Careful: in English requests also use «some-»: «Buy something!» In Russian it is -нибудь: «Купи что'-нибудь!». A request or a question needs -нибудь, a fact needs -то.`,`«Nobody», «nothing» are not «кто'-то» and «что'-то»: that is a negation, another topic. In this lesson there are only -то and -нибудь.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Кто́-то — не зна́ю кто. Никто́ не зна́ет — нет никого́. Мне на́до, мне хо́лодно.";
const FORMULA_TR_UZ="Кто́-то = kimdir. Никто́ не зна́ет = hech kim bilmaydi. Мне на́до, мне хо́лодно = menga kerak, menga sovuq.";
const FORMULA_TR_EN="Кто́-то = someone. Никто́ не зна́ет = nobody knows. Мне на́до, мне хо́лодно = I need to, I am cold.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение — на первой части: кто'-то, что'-нибудь, где'-то, куда'-нибудь. «-то» и «-нибудь» без ударения. «Что» в «что'-то» и «что'-нибудь» читается [што].","Urgʻu birinchi qismda: кто'-то, что'-нибудь, где'-то, куда'-нибудь. «-то» va «-нибудь» urgʻusiz. «что'-то» va «что'-нибудь» dagi «что» — [што] deb oʻqiladi.","The stress is on the first part: кто'-то, что'-нибудь, где'-то, куда'-нибудь. «-то» and «-нибудь» are unstressed. «Что» in «что'-то» and «что'-нибудь» is read [што].")}</li>
<li>${NT("Слово пишем через дефис: кто'-то, не «кто то». Дефис — перед «-то» и перед «-нибудь».","Soʻzni defis bilan yozamiz: кто'-то, «кто то» emas. Defis «-то» va «-нибудь» dan oldin.","We write the word with a hyphen: кто'-то, not «кто то». The hyphen is before «-то» and before «-нибудь».")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Кто'-то — не знаю кто","1. Кто'-то — kimligini bilmayman","1. Кто'-то — I do not know who")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Слово с «-то» говорит: это есть или было, но я не знаю, кто, что, где, куда или когда. Я не называю: «Кто'-то звонил — не знаю кто».","«-то» bilan soʻz: bu bor yoki boʻlgan, lekin kim, nima, qayer, qayerga yoki qachon ekanini bilmayman. Men nomini aytmayman: «Кто'-то звонил — не знаю кто».","A word with «-то» says: it exists or it happened, but I do not know who, what, where, where to or when. I do not name it: «Кто'-то звонил — не знаю кто».")}
${TBL([["Слово","Soʻz","Word"],["Значение","Maʼnosi","Meaning"],["Пример","Misol","Example"]],[
["кто'-то",["kimdir","someone"],"Кто'-то звонил."],
["что'-то",["nimadir","something"],"Я что'-то слышу."],
["где'-то",["qayerdadir","somewhere"],"Мой ключ где'-то лежит."],
["куда'-то",["qayergadir","to somewhere"],"Ахмад куда'-то ушёл."],
["когда'-то",["qachondir, bir paytlar","once, at some time"],"Нодира когда'-то читала эту книгу."],
["како'й-то",["qandaydir","some"],"Како'й-то человек ждёт у двери."]])}
${HD("h3","","2. Кто'-нибудь — любой","2. Кто'-нибудь — istalgan","2. Кто'-нибудь — anyone")}
${P("Слово с «-нибудь» говорит: любой человек, любой предмет, любое место — всё равно какой. Такое слово нужно в вопросе, в просьбе, после «если» (обычно) и когда это будет потом.","«-нибудь» bilan soʻz: istalgan odam, istalgan narsa, istalgan joy — farqi yoʻq. Bunday soʻz savolda, iltimosda, «если» dan keyin (odatda) va keyin boʻladigan ishda kerak.","A word with «-нибудь» says: any person, any thing, any place — it does not matter which. We need it in a question, in a request, after «если» (usually) and when it will happen later.")}
${TBL([["Слово","Soʻz","Word"],["Значение","Maʼnosi","Meaning"],["Пример","Misol","Example"]],[
["кто'-нибудь",["birov","anyone"],"Кто'-нибудь знает ответ?"],
["что'-нибудь",["biror narsa","something, anything"],"Купи что'-нибудь."],
["где'-нибудь",["biror joyda","somewhere, anywhere"],"Посмотри где'-нибудь!"],
["куда'-нибудь",["biror joyga","anywhere"],"Давай куда'-нибудь пойдём!"],
["когда'-нибудь",["qachon boʻlsa ham","some day, ever"],"Когда'-нибудь я поеду в Бухару."]])}
${HD("h3","","3. Как выбрать","3. Qanday tanlash kerak","3. How to choose")}
${P("Ищите сигнал в предложении. Спросите себя: это уже есть или было? Тогда -то. Это вопрос, просьба, «если» или потом? Тогда -нибудь.","Gapda signalni qidiring. Oʻzingizdan soʻrang: bu allaqachon bor yoki boʻlganmi? Unda -то. Bu savol, iltimos, «если» yoki kelasi zamonmi? Unda -нибудь.","Look for the signal in the sentence. Ask yourself: does it already exist or did it happen? Then -то. Is it a question, a request, «если» or something in the future? Then -нибудь.")}
${TBL([["Сигнал","Signal","Signal"],["Слово","Soʻz","Word"],["Пример","Misol","Example"]],[
[["было, не знаю кто","boʻlgan, kimligini bilmayman","it happened, I do not know who"],"-то","Кто'-то звонил."],
[["есть сейчас, не знаю где","hozir bor, qayerdaligini bilmayman","it is here, I do not know where"],"-то","Мой ключ где'-то лежит."],
[["вопрос","savol","a question"],"-нибудь","Кто'-нибудь знает ответ?"],
[["просьба, «давай»","iltimos, «давай»","a request, «давай»"],"-нибудь","Купи что'-нибудь."],
[["«если» (обычно)","«если» (odatda)","«если» (usually)"],"-нибудь","Если кто'-нибудь позвонит, скажи мне."],
[["потом, будущее","keyin, kelasi zamon","later, the future"],"-нибудь","Когда'-нибудь я поеду в Бухару."]])}
<div class="card"><p class="ru">${fmt("Кто'-то звонил в дверь. Если кто'-нибудь позвонит, скажи мне.")}</p></div>
${HD("h3","","4. Готовые формы","4. Tayyor shakllar","4. Ready forms")}
${P("Правила для форм «кому, кого, с кем» учить не нужно: запомните готовые формы. Вопрос задаёт глагол: звонить кому? говорить с кем?","«кому, кого, с кем» shakllari uchun qoida oʻrganish shart emas: tayyor shakllarni yodlang. Savolni feʼl beradi: звонить кому? говорить с кем?","You do not need to learn a rule for the forms «кому, кого, с кем»: remember the ready forms. The verb gives the question: звонить кому? говорить с кем?")}
${TBL([["Форма","Shakl","Form"],["Пример","Misol","Example"]],[
["кому'-то, кому'-нибудь","Нодира кому'-то звонит. Позвони кому'-нибудь."],
["кого'-то, кого'-нибудь","Он кого'-то ждёт. Спроси кого'-нибудь."],
["с ке'м-то, с ке'м-нибудь","Он с ке'м-то говорит. Говори с ке'м-нибудь!"],
["о ко'м-то","Они говорят о ко'м-то."],
["че'м-нибудь","Вам че'м-нибудь помочь?"]])}
${NOTE(BT("Не путайте","Adashtirmang","Do not mix up"),NT("«Кто'-то звонил» — это факт. «Позвони кому'-нибудь» — просьба. После «Давай» и «Купи» «-то» не ставим (это просьба). После «Если» обычно «-нибудь». Если уже было — «-нибудь» не ставим.","«Кто'-то звонил» — fakt. «Позвони кому'-нибудь» — iltimos. «Давай» va «Купи» dan keyin «-то» qoʻymaymiz (bu iltimos). «Если» dan keyin odatda «-нибудь». Agar boʻlgan boʻlsa — «-нибудь» qoʻymaymiz.","«Кто'-то звонил» is a fact. «Позвони кому'-нибудь» is a request. After «Давай» and «Купи» we do not use «-то» (it is a request). After «Если» it is usually «-нибудь». If it already happened, we do not use «-нибудь»."))}
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю «Кто'-то звонил», когда не знаю кто.","Kimligini bilmaganimda «Кто'-то звонил» deyman.","I say «Кто'-то звонил» when I do not know who.")}</li>
<li>${NT("Я говорю «Купи что'-нибудь» и «Кто'-нибудь знает?»: просьба и вопрос — «-нибудь».","Men «Купи что'-нибудь» va «Кто'-нибудь знает?» deyman: iltimos va savol — «-нибудь».","I say «Купи что'-нибудь» and «Кто'-нибудь знает?»: a request and a question take «-нибудь».")}</li>
<li>${NT("Если это просьба или «давай», я ставлю «-нибудь».","Iltimos yoki «давай» boʻlsa, «-нибудь» qoʻyaman.","If it is a request or «давай», I use «-нибудь».")}</li>
<li>${NT("Я знаю готовые формы: кому'-то, кого'-нибудь, с ке'м-то.","Tayyor shakllarni bilaman: кому'-то, кого'-нибудь, с ке'м-то.","I know the ready forms: кому'-то, кого'-нибудь, с ке'м-то.")}</li>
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
