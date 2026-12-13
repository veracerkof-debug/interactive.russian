/* Теория урока A1-5.5: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л1: родной язык + русские команды. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,isCore,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const ac=s=>s.replace(/'/g,"́");
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:c.length===3?`<td>${ru?fmt(c[0]):esc(nat(c[1],c[2],""))}</td>`:`<td>${ru?"":esc(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length,nC=WORDS.filter(isCore).length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.filter(isCore).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const gridX=`<div class="wg">${WORDS.filter(w=>!isCore(w)).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const sit=SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const HF=[["Какая?","Qanday?","Which?"],["Какую?","Какую?","Какую?"],["Перевод","Tarjima","Translation"]];
const HA=[["Какой?","Qanday?","Which?"],["Какого?","Какого?","Какого?"],["Перевод","Tarjima","Translation"]];
const HM=[["Какой? Какое?","Qanday?","Which?"],["Я вижу … (не меняется)","Я вижу … (oʻzgarmaydi)","Я вижу … (no change)"],["Перевод","Tarjima","Translation"]];
const goalRu=`Сказать, какую вещь или какого человека вы видите, хотите, знаете: «Я вижу красивую девушку», «Я хочу новый дом», «Я знаю доброго продавца». Запомнить: у женского рода меняется и прилагательное, и слово (красивая девушка → красивую девушку); у вещей мужского и среднего рода — ничего (новый дом); у людей мужского рода — окончание -ого (новый брат → нового брата).`;
const goalUz=`Qanday narsani yoki qanday odamni koʻrayotganingiz, xohlayotganingiz, bilishingizni ayta olish: «Я вижу красивую девушку», «Я хочу новый дом», «Я знаю доброго продавца». Esda tuting: ayol jinsida sifat ham, soʻz ham oʻzgaradi (красивая девушка → красивую девушку); erkak va oʻrta jinsdagi narsalarda hech narsa oʻzgarmaydi (новый дом); erkak jinsidagi odamlarda -ого oxiri qoʻshiladi (новый брат → нового брата).`;
const goalEn=`To say what thing or which person you see, want or know: «Я вижу красивую девушку», «Я хочу новый дом», «Я знаю доброго продавца». To remember: in the feminine both the adjective and the word change (красивая девушка → красивую девушку); with masculine and neuter things nothing changes (новый дом); with masculine people the ending is -ого (новый брат → нового брата).`;
const compUz=[`Oʻzbek tilida sifat oʻzgarmaydi: «chiroyli qiz», «chiroyli qizni». Ruschada sifat soʻzga moslashadi: красивая девушка → красивую девушку.`,`Oʻzbek tilida «-ni» qoʻshimchasi hamma narsaga qoʻshiladi («uyni», «qizni»). Ruschada faqat ayol jinsidagi soʻzlar (-а → -у) va erkak jinsidagi odamlar (-ого) oʻzgaradi; narsa («дом») oʻzgarmaydi.`,`Xato: «Я вижу красивая девушка» (sifat oʻzgarmagan). Toʻgʻrisi: «Я вижу красивую девушку».`];
const compEn=[`In English the adjective never changes: «a beautiful girl», «a new house». In Russian the adjective agrees with the word: красивая девушка → красивую девушку.`,`In English the noun is the same after the verb. In Russian only feminine words (-а → -у) and masculine people (-ого) change; a masculine thing («дом») does not.`,`A common mistake: «Я вижу красивая девушка» (the adjective has not changed). Correct: «Я вижу красивую девушку».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const cmds=`<div class="card tw"><table>${[["Переведите","Tarjima qiling","Translate"],["Исправьте","Toʻgʻrilang","Correct (fix)"]].map(c=>`<tr><td class="ru"><b>${fmt(c[0])}</b></td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`).join("")}</table></div>`;
const cmdsOld=`<div class="card tw"><table>${[["Читайте","Oʻqing","Read"],["Ответьте","Javob bering","Answer"],["Соедините","Bogʻlang","Match, connect"],["Повторите","Takrorlang","Repeat"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying, yozing","Insert, fill in"],["Напишите","Yozing","Write"],["Скажите","Ayting","Say"],["Посмотрите","Qarang","Look, look at"],["Найдите","Toping","Find"],["Составьте","Tuzing","Compose, make"]].map(c=>`<tr><td class="ru">${fmt(c[0])}</td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`).join("")}</table></div>`;
const persons=["я","ты","он, она","мы","вы","они"];
const vTbl=(names)=>`<div class="card tw"><table><tr><th></th>${names.map(n=>`<th class="ru">${fmt(n)}</th>`).join("")}</tr>${persons.map((p,i)=>`<tr><td class="ru">${fmt(p)}</td>${names.map(n=>`<td class="ru">${fmt(L.verbs.find(v=>v[0]===n)[1][i])}</td>`).join("")}</tr>`).join("")}</table></div>`;
const stressRows=[["большая","большую",ac("больша'я → большу'ю: ударение на окончании")],["большой","большого",ac("большо'й → большо'го: ударение на окончании")],["молодой","молодого",ac("молодо'й → молодо'го: ударение на окончании")],["красивая","красивую",ac("краси'вая → краси'вую: ударение то же")],["новый","нового",ac("но'вый → но'вого: ударение то же")]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Сначала выучите ${nC} основных слов, потом остальные (вкладка «${tabN("voc")}»).`,`Avval ${nC} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nC} core words, then the rest (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Это цвета и качества (красный, синий, вкусный, добрый), несколько слов про людей и вещи и вопрос «Какую?». Они нужны, чтобы сказать, какую вещь или какого человека вы видите и хотите. Сначала учите основные слова.","Bu ranglar va sifatlar (красный, синий, вкусный, добрый), odamlar va narsalar haqida bir necha soʻz va «Какую?» savoli. Ular qanday narsani yoki qanday odamni koʻrishingiz va xohlashingizni aytish uchun kerak. Avval asosiy soʻzlarni oʻrganing.","These are colours and qualities (красный, синий, вкусный, добрый), a few words about people and things and the question «Какую?». You need them to say which thing or which person you see and want. Learn the core words first.")}
${P("Основные слова:","Asosiy soʻzlar:","Core words:")}${grid}
${P("Остальные слова — читаем и понимаем:","Qolgan soʻzlar — oʻqiymiz va tushunamiz:","The other words — we read and understand:")}${gridX}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Окончание «-ого» читаем «-ово»: «нового» — «но-во-во», «доброго» — «до-бро-во». Буква «г» здесь читается как «в».","«-ого» oxirini «-ово» deb oʻqiymiz: «нового» — «no-vo-vo», «доброго» — «do-bro-vo». Bu yerda «г» harfi «в» kabi oʻqiladi.","We read the ending «-ого» as «-ово»: «нового» — «no-vo-vo», «доброго» — «do-bro-vo». Here the letter «г» sounds like «в».")}</li>
<li>${NT("Окончание «-ую» читаем «-у-ю»: «красную» — «крас-ну-ю». Мужское «-ый» (красный) и женское «-ая» (красная) — разные окончания.","«-ую» oxirini «-u-yu» deb oʻqiymiz: «красную» — «kras-nu-yu». Erkak «-ый» (красный) va ayol «-ая» (красная) — turli oxirlar.","We read the ending «-ую» as «-u-yu»: «красную» — «kras-nu-yu». The masculine «-ый» (красный) and the feminine «-ая» (красная) are different endings.")}</li>
<li>${NT("В слове «синюю» после «н» стоит «ю»: «си-ню-ю». «Синяя» (она) — «синюю» (вижу).","«синюю» soʻzida «н» dan keyin «ю» turadi: «si-nyu-yu». «Синяя» (u) — «синюю» (koʻraman).","In «синюю» there is «ю» after «н»: «si-nyu-yu». «Синяя» (she) — «синюю» (I see).")}</li>
</ul>
${HD("h3","","Команды урока","Dars buyruqlari","Commands of the lesson")}
${P("В заданиях рядом с вашим языком стоит короткая русская команда. Сегодня две новые команды:","Topshiriqlarda ona tilingiz yonida qisqa ruscha buyruq turadi. Bugun ikkita yangi buyruq:","In the tasks, a short Russian command stands next to your language. Today there are two new commands:")}${cmds}
${P("Эти команды вы уже знаете:","Bu buyruqlarni siz allaqachon bilasiz:","You already know these commands:")}${cmdsOld}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${HD("h3","","Какая? → Какую?","Какая? → Какую?","Какая? → Какую?")}
<p class="ru"><b>${fmt("Посмотрите.")}</b></p>
${P("Слова женского рода (девушка, куртка, сумка) в предложении «Я вижу …» меняются: -а → -у, -я → -ю. Прилагательное меняется тоже: -ая → -ую, -яя → -юю.","Ayol jinsidagi soʻzlar (девушка, куртка, сумка) «Я вижу …» gapida oʻzgaradi: -а → -у, -я → -ю. Sifat ham oʻzgaradi: -ая → -ую, -яя → -юю.","Feminine words (девушка, куртка, сумка) change in the sentence «Я вижу …»: -а → -у, -я → -ю. The adjective changes too: -ая → -ую, -яя → -юю.")}
${TBL(HF,L.fList.map(r=>[r[0],r[1],[r[2],r[3]]]))}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("Слово «девушка» отвечает на вопрос «Кто?» (красивая девушка), а после глагола («вижу», «хочу», «знаю») нужен вопрос «Какую? — Кого?». Русскому слову и прилагательному нужны новые окончания: -ую и -у. Так сложилось исторически: запомните как готовую модель. Это правило одинаково для людей и вещей: красивую девушку, красную сумку.","«девушка» soʻzi «Кто?» savoliga javob beradi (красивая девушка), feʼldan keyin («вижу», «хочу», «знаю») esa «Какую? — Кого?» savoli kerak. Rus soʻziga va sifatga yangi oxirlar kerak: -ую va -у. Bu tarixan shunday boʻlgan: tayyor model sifatida yodlang. Bu qoida odamlar va narsalar uchun bir xil: красивую девушку, красную сумку.","The word «девушка» answers the question «Кто?» (красивая девушка), but after the verb («вижу», «хочу», «знаю») we need the question «Какую? — Кого?». The Russian word and adjective need new endings: -ую and -у. It came about historically: learn it as a ready model. The rule is the same for people and things: красивую девушку, красную сумку."))}
${HD("h3","","Вещь: ничего не меняется","Narsa: hech narsa oʻzgarmaydi","A thing: nothing changes")}
${P("Мужской и средний род, вещи: слово и прилагательное остаются такими же. Сравните «Что? — красивый дом» и «Я вижу красивый дом».","Erkak va oʻrta jins, narsalar: soʻz va sifat oʻsha-oʻsha qoladi. Solishtiring: «Что? — красивый дом» va «Я вижу красивый дом».","Masculine and neuter, things: the word and the adjective stay the same. Compare «Что? — красивый дом» and «Я вижу красивый дом».")}
${TBL(HM,L.mList.map(r=>[r[0],"Я вижу "+r[0]+".",[r[1],r[2]]]))}
${HD("h3","","Человек (он): -ого","Odam (u, erkak): -ого","A man (he): -ого")}
${P("Если это мужчина, мальчик, брат, друг, врач, учитель (люди мужского рода), прилагательное меняется: -ый, -ой → -ого. Слово — как в уроке A1-5.3: брат → брата.","Agar bu erkak, bola, aka, doʻst, shifokor, oʻqituvchi boʻlsa (erkak jinsidagi odamlar), sifat oʻzgaradi: -ый, -ой → -ого. Soʻz — A1-5.3 darsidagidek: брат → брата.","If it is a boy, a brother, a friend, a doctor, a teacher (masculine people), the adjective changes: -ый, -ой → -ого. The word is as in lesson A1-5.3: брат → брата.")}
${TBL(HA,L.aList.map(r=>[r[0],r[1],[r[2],r[3]]]))}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("«Живое» и «неживое» — это грамматика, а не биология: мужской род — человек (новый брат → нового брата), но вещь — без изменений (новый дом → новый дом). Для женского рода различия нет: «красивую девушку» и «красивую куртку». Слова «папа» и «дедушка» и множественное число — позже, в других уроках.","«Jonli» va «jonsiz» — bu biologiya emas, grammatika: erkak jinsida odam oʻzgaradi (новый брат → нового брата), narsa esa oʻzgarmaydi (новый дом → новый дом). Ayol jinsida farq yoʻq: «красивую девушку» va «красивую куртку». «папа» va «дедушка» soʻzlari hamda koʻplik — keyinroq, boshqa darslarda.","«Living» and «non-living» is grammar, not biology: with masculine, a person changes (новый брат → нового брата), a thing does not (новый дом → новый дом). With the feminine there is no difference: «красивую девушку» and «красивую куртку». The words «папа» and «дедушка» and the plural come later, in other lessons."))}
${HD("h3","","Все окончания","Barcha oxirlar","All the endings")}
${TBL([["Какой? Какая?","Qanday?","Which?"],["Какую? Какого?","Какую? Какого?","Какую? Какого?"],["Пример","Misol","Example"]],L.endRows)}
${HD("h3","","Сводка","Xulosa","Summary")}
${TBL([["Кто или что","Kim yoki nima","Who or what"],["Как меняется","Qanday oʻzgaradi","How it changes"],["Пример","Misol","Example"]],[[["Девушка, женщина, сумка (она)","ayol jinsi (u)","feminine (she)"],["-ая → -ую; -а → -у","-ая → -ую; -а → -у","-ая → -ую; -а → -у"],"красивую девушку"],[["Дом, город, платье (он, оно, вещь)","narsa (u, erkak/oʻrta)","a thing (he, it)"],["не меняется","oʻzgarmaydi","no change"],"новый дом, красное платье"],[["Брат, друг, врач (он, человек)","odam (u, erkak)","a man (he)"],["-ый → -ого","-ый → -ого","-ый → -ого"],"нового брата"],[["Маленький, хороший (человек)","kichkina, yaxshi (odam)","small, good (a person)"],["-кий → -кого; -ший → -шего","-кий → -кого; -ший → -шего","-кий → -кого; -ший → -шего"],"маленького мальчика, хорошего учителя"]])}
${HD("h3","","Ударение","Urgʻu","Stress")}
${P("Ударение обычно остаётся на том же слоге. Но у слов на «-ой» (большой, молодой) оно стоит на окончании и в форме «Какую?»/«Какого?»:","Urgʻu odatda oʻsha boʻgʻinda qoladi. Lekin «-ой» bilan tugaydigan soʻzlarda (большой, молодой) urgʻu oxirda turadi va «Какую?»/«Какого?» shaklida ham:","The stress usually stays on the same syllable. But in words in «-ой» (большой, молодой) the stress is on the ending, and also in the form «Какую?»/«Какого?»:")}
${TBL([["Какой? Какая?","Qanday?","Which?"],["Какую? Какого?","Какую? Какого?","Какую? Какого?"],["Ударение","Urgʻu","Stress"]],stressRows)}
${HD("h2","part","Часть 3. Глаголы и вопросы","3-qism. Feʼllar va savollar","Part 3. Verbs and questions")}
${HD("h3","","Глаголы перед «Какую? Какого?»","«Какую? Какого?» dan oldingi feʼllar","Verbs before «Какую? Какого?»")}
${P("С такими глаголами мы говорим «красивую девушку», «новый дом», «доброго продавца». Часть форм вы уже знаете.","Bunday feʼllar bilan biz «красивую девушку», «новый дом», «доброго продавца» deymiz. Shakllarning bir qismini siz allaqachon bilasiz.","With these verbs we say «красивую девушку», «новый дом», «доброго продавца». You already know some of the forms.")}
${vTbl(["хотеть","покупать","читать","смотреть"])}
${vTbl(["видеть","любить","знать","ждать"])}
${vTbl(["слушать","слышать","спрашивать","заказывать"])}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("У глагола «хотеть» формы «я хочу, ты хочешь, он хочет, мы хотим, вы хотите, они хотят» — не как у других. «Видеть»: «я вижу, ты видишь». «Ждать»: «жду, ждёшь, ждёт». Это не правило, а модель: выучите формы как готовые.","«хотеть» feʼlining shakllari «я хочу, ты хочешь, он хочет, мы хотим, вы хотите, они хотят» — boshqalardan farq qiladi. «Видеть»: «я вижу, ты видишь». «Ждать»: «жду, ждёшь, ждёт». Bu qoida emas, model: shakllarni tayyor holda yodlang.","The verb «хотеть» has the forms «я хочу, ты хочешь, он хочет, мы хотим, вы хотите, они хотят» — unlike the others. «Видеть»: «я вижу, ты видишь». «Ждать»: «жду, ждёшь, ждёт». It is not a rule but a model: learn the forms as ready ones."))}
${HD("h3","","Вопросы","Savollar","Questions")}
${P("Вопрос «Какой?» зависит от рода слова. Ответ показывает форму:","«Какой?» savoli soʻzning jinsiga bogʻliq. Javob shaklni koʻrsatadi:","The question «Какой?» depends on the gender of the word. The answer shows the form:")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["Какой дом ты видишь?","Я вижу новый дом."],["Какое платье вы хотите?","Я хочу красное платье."],["Какую куртку вы хотите?","Я хочу синюю куртку."],["Какого мальчика ты видишь?","Я вижу доброго мальчика."]])}
${P("Какой дом? Какое платье? — не меняется. Какую куртку? Какого мальчика? — меняется.","Какой дом? Какое платье? — oʻzgarmaydi. Какую куртку? Какого мальчика? — oʻzgaradi.","Какой дом? Какое платье? — no change. Какую куртку? Какого мальчика? — changes.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«-ого» пишем с буквой «г»: «нового», не «новово».","«-ого» ni «г» harfi bilan yozamiz: «нового», «новово» emas.","We write «-ого» with the letter «г»: «нового», not «новово».")}</li>
<li>${NT("«красивая» → «красивую»: окончание «-ую», не «-юю». «Синяя» → «синюю»: «-юю» только после мягкого «н».","«красивая» → «красивую»: oxiri «-ую», «-юю» emas. «Синяя» → «синюю»: «-юю» faqat yumshoq «н» dan keyin.","«красивая» → «красивую»: the ending is «-ую», not «-юю». «Синяя» → «синюю»: «-юю» only after the soft «н».")}</li>
<li>${NT("Слово «куртка» → «куртку», «платье» не меняется (это вещь, средний род).","«куртка» → «куртку», «платье» oʻzgarmaydi (bu narsa, oʻrta jins).","«куртка» → «куртку», «платье» does not change (a thing, neuter).")}</li>
<li>${NT("Имена — с заглавной буквы: «Я вижу доброго Ахмада».","Ismlar bosh harf bilan yoziladi: «Я вижу доброго Ахмада».","Names have a capital letter: «Я вижу доброго Ахмада».")}</li>
</ul>
${HD("h3","","Ситуации","Vaziyatlar","Situations")}${sit}
${HD("h3","","Культура","Madaniyat","Culture")}
${P("В Узбекистане хлеб (нон, по-русски «хлеб») уважают: его не выбрасывают и не кладут вверх дном. Дома Ахмад говорит по-таджикски «нон», а на базаре и в магазине — по-русски «хлеб»: «Я хочу белый хлеб».","Oʻzbekistonda nonni hurmat qilishadi: uni tashlab yubormaydilar va teskari qoʻymaydilar. Uyda Ahmad tojikcha «нон» deydi, bozorda va doʻkonda esa ruscha «хлеб» deydi: «Я хочу белый хлеб».","In Uzbekistan bread (non, in Russian «хлеб») is respected: it is not thrown away or put upside down. At home Ahmad says the Tajik «нон», and at the market and in the shop he says the Russian «хлеб»: «Я хочу белый хлеб».")}
${HD("h2","part","Часть 4. Расскажи о себе","4-qism. Oʻzingiz haqingizda gapiring","Part 4. Tell about yourself")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${NT("Скажите, где вы сейчас: «Сейчас я в … / на …».","Hozir qayerdaligingizni ayting: «Сейчас я в … / на …».","Say where you are now: «Сейчас я в … / на …».")}</li>
<li>${NT("Скажите, какую вещь вы хотите: «Я хочу красивую … / новый …».","Qanday narsa xohlayotganingizni ayting: «Я хочу красивую … / новый …».","Say what thing you want: «Я хочу красивую … / новый …».")}</li>
<li>${NT("Скажите, какого человека вы знаете: «Я знаю доброго … / умного …».","Qanday odamni bilishingizni ayting: «Я знаю доброго … / умного …».","Say what kind of person you know: «Я знаю доброго … / умного …».")}</li>
<li>${NT("Скажите, что вы любите: «Я люблю вкусный … / красивую …».","Nimani yaxshi koʻrishingizni ayting: «Я люблю вкусный … / красивую …».","Say what you like: «Я люблю вкусный … / красивую …».")}</li>
</ol>
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я говорю «красивую девушку», «синюю куртку» (-ая → -ую, -а → -у).","Men «красивую девушку», «синюю куртку» deyman (-ая → -ую, -а → -у).","I say «красивую девушку», «синюю куртку» (-ая → -ую, -а → -у).")}</li>
<li>${NT("Я не меняю вещи мужского и среднего рода: «новый дом», «красное платье».","Men erkak va oʻrta jinsdagi narsalarni oʻzgartirmayman: «новый дом», «красное платье».","I do not change masculine and neuter things: «новый дом», «красное платье».")}</li>
<li>${NT("Я говорю «нового брата», «доброго продавца» (-ого) и «маленького мальчика» (-кого).","Men «нового брата», «доброго продавца» (-ого) va «маленького мальчика» (-кого) deyman.","I say «нового брата», «доброго продавца» (-ого) and «маленького мальчика» (-кого).")}</li>
<li>${NT("Я знаю вопросы: «Какой? Какое? Какую? Какого?».","Men savollarni bilaman: «Какой? Какое? Какую? Какого?».","I know the questions: «Какой? Какое? Какую? Какого?».")}</li>
<li>${NT("Я читаю «-ого» как «-ово».","Men «-ого» ni «-ово» deb oʻqiyman.","I read «-ого» as «-ово».")}</li></ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Выучите слова: «${tabN("voc")}» → «Учить» (10 минут в день). Сначала ${nC} основных.`,`Soʻzlarni oʻrganing: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa). Avval ${nC} ta asosiy soʻz.`,`Learn the words: «${tabN("voc")}» → «Learn» (10 minutes a day). First the ${nC} core words.`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (≈ ${mR} minutes): ${reqNums}. The key is under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li>
<li>${NT("Дальше — продолжение модуля «Что? Кого?».","Keyin — «Что? Кого?» modulining davomi.","Next — the rest of the module «Что? Кого?».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berishingiz mumkin.","In the trainer and the test the letters you need are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language and input → Add keyboard → «Русский». You can also answer aloud.")}</div>
<p>${NT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
