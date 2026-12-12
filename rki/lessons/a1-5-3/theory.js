/* Теория урока A1-5.3: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л1: родной язык + русские команды. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,isCore,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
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
const H3=[["Кто?","Kim?","Who?"],["Кого?","Кого?","Кого?"],["Пример","Misol","Example"],["Перевод","Tarjima","Translation"]];
const rowsOf=(a,mk)=>a.map(r=>[r[0],r[1],mk(r),[r[2],r[3]]]);
const goalRu=`Сказать, кого вы видите, знаете, ждёте, слушаете: «Я вижу брата», «Я знаю продавца», «Я жду друга». Запомнить: у людей слово меняется (брат → брата), у вещей — нет (стол → стол).`;
const goalUz=`Kimni koʻrayotganingiz, bilishingiz, kutayotganingiz, tinglayotganingizni ayta olish: «Я вижу брата», «Я знаю продавца», «Я жду друга». Esda tuting: odamda soʻz oʻzgaradi (брат → брата), narsada oʻzgarmaydi (стол → стол).`;
const goalEn=`To say whom you see, know, wait for and listen to: «Я вижу брата», «Я знаю продавца», «Я жду друга». To remember: with people the word changes (брат → брата), with things it does not (стол → стол).`;
const compUz=[`Oʻzbek tilida «-ni» qoʻshimchasi bor: «akani», «doʻstni». Ruscha «-а» ga oʻxshaydi: брат → брата. Lekin oʻzbek tilida narsaga ham «-ni» qoʻshiladi («stolni»); ruschada narsa oʻzgarmaydi: «Я вижу стол».`,`Oʻzbek tilida feʼl gap oxirida: «Men akani koʻraman». Ruschada feʼl oʻrtada: «Я вижу брата».`,`Xato: «Я вижу брат» («брат» oʻzgarmagan). Toʻgʻrisi: «Я вижу брата». «Кто?» (брат) va «Кого?» (брата) — ikkita shakl.`];
const compEn=[`In Uzbek there is the ending «-ni»: «akani», «doʻstni». The Russian «-а» is similar: брат → брата. But Uzbek puts «-ni» on things too («stolni»); in Russian a thing does not change: «Я вижу стол».`,`In English the nouns never change: «I see a brother». In Russian a person's word changes after the verb: «Я вижу брата». The pronouns in English do change (he — him); here the nouns change.`,`A common mistake: «Я вижу брат» (the word has not changed). Correct: «Я вижу брата». «Кто?» (брат) and «Кого?» (брата) are two forms.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const cmds=`<div class="card tw"><table>${[["Посмотрите","Qarang","Look, look at"]].map(c=>`<tr><td class="ru"><b>${fmt(c[0])}</b></td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`).join("")}</table></div>`;
const cmdsOld=`<div class="card tw"><table>${[["Читайте","Oʻqing","Read"],["Ответьте","Javob bering","Answer"],["Соедините","Bogʻlang","Match, connect"],["Повторите","Takrorlang","Repeat"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying, yozing","Insert, fill in"],["Напишите","Yozing","Write"],["Скажите","Ayting","Say"]].map(c=>`<tr><td class="ru">${fmt(c[0])}</td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`).join("")}</table></div>`;
const persons=["я","ты","он, она","мы","вы","они"];
const vTbl=(names)=>`<div class="card tw"><table><tr><th></th>${names.map(n=>`<th class="ru">${fmt(n)}</th>`).join("")}</tr>${persons.map((p,i)=>`<tr><td class="ru">${fmt(p)}</td>${names.map(n=>`<td class="ru">${fmt(L.verbs.find(v=>v[0]===n)[1][i])}</td>`).join("")}</tr>`).join("")}</table></div>`;
const recap=[["видеть","Я вижу брата."],["ждать","Я жду друга."],["спрашивать","Я спрашиваю продавца."]];
const stressRows=[["брат","брата","бра́та — как в «брат»"],["друг","друга","дру́га — как в «друг»"],["врач","врача","врача́ — на окончании"],["продавец","продавца","продавца́ — на окончании"],["отец","отца","отца́ — на окончании"],["сын","сына","сына́ — на окончании"]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Сначала выучите ${nC} основных слов, потом остальные (вкладка «${tabN("voc")}»).`,`Avval ${nC} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nC} core words, then the rest (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Это люди на рынке, в магазине и в кафе, три глагола и вопрос «Кого?». Они нужны, чтобы сказать, кого вы видите, ждёте, спрашиваете. Сначала учите основные слова.","Bu bozor, doʻkon va kafedagi odamlar, uchta feʼl va «Кого?» savoli. Ular kimni koʻrishingiz, kutishingiz, soʻrashingizni aytish uchun kerak. Avval asosiy soʻzlarni oʻrganing.","These are the people at a market, in a shop and in a café, three verbs and the question «Кого?». You need them to say whom you see, wait for or ask. Learn the core words first.")}
${P("Основные слова:","Asosiy soʻzlar:","Core words:")}${grid}
${P("Остальные слова — читаем и понимаем:","Qolgan soʻzlar — oʻqiymiz va tushunamiz:","The other words — we read and understand:")}${gridX}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("«Кого?» читаем «ка-во́». Буква «г» в слове «кого́» читается как «в».","«Кого?» «ka-vo» deb oʻqiladi. «кого́» soʻzidagi «г» harfi «в» kabi oʻqiladi.","We read «Кого?» as «ka-vo». The letter «г» in «кого́» sounds like «в».")}</li>
<li>${NT("В слове «ви́жу» буква «ж» читается твёрдо: «ви-жу». Это глагол «видеть»: я ви́жу, ты ви́дишь.","«ви́жу» soʻzida «ж» qattiq oʻqiladi: «vi-zhu». Bu «видеть» feʼli: я ви́жу, ты ви́дишь.","In «ви́жу» the letter «ж» is hard: «vi-zhu». It is the verb «видеть»: я ви́жу, ты ви́дишь.")}</li>
<li>${NT("Ударение (знак ́) обычно не двигается: бра́т → бра́та. Но в словах «врач», «продаве́ц», «оте́ц» оно переходит на окончание: врача́, продавца́, отца́.","Urgʻu (belgi ́) odatda koʻchmaydi: бра́т → бра́та. Lekin «врач», «продаве́ц», «оте́ц» soʻzlarida urgʻu oxirgi boʻgʻinga oʻtadi: врача́, продавца́, отца́.","The stress (the mark ́) usually does not move: бра́т → бра́та. But in «врач», «продаве́ц», «оте́ц» it moves to the ending: врача́, продавца́, отца́.")}</li>
</ul>
${HD("h3","","Команды урока","Dars buyruqlari","Commands of the lesson")}
${P("В заданиях рядом с вашим языком стоит короткая русская команда. Сегодня одна новая команда:","Topshiriqlarda ona tilingiz yonida qisqa ruscha buyruq turadi. Bugun bitta yangi buyruq:","In the tasks, a short Russian command stands next to your language. Today there is one new command:")}${cmds}
${P("Эти команды вы уже знаете:","Bu buyruqlarni siz allaqachon bilasiz:","You already know these commands:")}${cmdsOld}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${HD("h3","","Кто? → Кого?","Кто? → Кого?","Кто? → Кого?")}
<p class="ru"><b>${fmt("Посмотрите.")}</b></p>
${P("После глаголов «видеть», «знать», «ждать», «слушать» слово-человек меняется. Вопрос — «Кого?». Если слово кончается на согласную, добавляем -а:","«видеть», «знать», «ждать», «слушать» feʼllaridan keyin odamni bildiruvchi soʻz oʻzgaradi. Savol — «Кого?». Soʻz undosh bilan tugasa, -а qoʻshamiz:","After the verbs «видеть», «знать», «ждать», «слушать» the word for a person changes. The question is «Кого?». If the word ends in a consonant, we add -а:")}
${TBL(H3,rowsOf(L.nList,r=>"Я вижу "+r[1]+"."))}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("У слов «брат», «друг» ответ на вопрос «Кто?», а после глагола нужен вопрос «Кого?». Этой форме в русском языке нужно окончание -а. Так сложилось исторически: надо запомнить как готовую модель.","«брат», «друг» soʻzlari «Кто?» savoliga javob, feʼldan keyin esa «Кого?» savoli kerak. Rus tilida bu shakl uchun -а oxiri kerak. Bu tarixan shunday boʻlgan: tayyor model sifatida yodlang.","«брат» and «друг» answer the question «Кто?», but after the verb we need the question «Кого?». In Russian this form needs the ending -а. It came about historically: learn it as a ready model."))}
${HD("h3","","-ь → -я","-ь → -я","-ь → -я")}
${P("Если слово кончается на -ь, ь исчезает и пишем -я:","Soʻz -ь bilan tugasa, ь tushib qoladi va -я yoziladi:","If the word ends in -ь, the ь disappears and we write -я:")}
${TBL(H3,rowsOf(L.yList,r=>"Я вижу "+r[1]+"."))}
${HD("h3","","-ец → -ца","-ец → -ца","-ец → -ца")}
${P("У слов на -ец гласная «е» выпадает: продавец → продавца. Так же — «отец».","-ец bilan tugaydigan soʻzlarda «е» unlisi tushib qoladi: продавец → продавца. «отец» ham shunday.","In words ending in -ец the vowel «е» drops out: продавец → продавца. «отец» is the same.")}
${TBL(H3,rowsOf(L.sList,r=>"Я вижу "+r[1]+"."))}
${HD("h3","","Ударение","Urgʻu","Stress")}
${P("Ударение обычно остаётся на том же слоге. Но у нескольких слов оно переходит на окончание:","Urgʻu odatda oʻsha boʻgʻinda qoladi. Lekin bir necha soʻzda u oxirgi boʻgʻinga oʻtadi:","The stress usually stays on the same syllable. But in a few words it moves to the ending:")}
${TBL([["Кто?","Kim?","Who?"],["Кого?","Кого?","Кого?"],["Ударение","Urgʻu","Stress"]],stressRows)}
${HD("h3","","Кто? и Что?","Кто? va Что?","Кто? and Что?")}
${P("С вещами всё проще: слово не меняется. Сравните:","Narsalar bilan osonroq: soʻz oʻzgarmaydi. Solishtiring:","With things it is simpler: the word does not change. Compare:")}
${TBL([["Кто?","Kim?","Who?"],["Что?","Nima?","What?"],["Я вижу …","Я вижу …","Я вижу …"]],[["брат","стол","Я вижу брата. · Я вижу стол."],["продавец","дом","Я вижу продавца. · Я вижу дом."],["друг","автобус","Я вижу друга. · Я вижу автобус."],["учитель","парк","Я вижу учителя. · Я вижу парк."]])}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("«Живое» и «неживое» — это грамматика, а не биология: слова про людей и животных меняются (брат → брата, кот → кота), а слова про вещи — нет (стол → стол, цветок → цветок). Мы берём здесь только слова мужского рода. Слова на -а и -я (папа, Анна) — другая модель, их здесь нет.","«Jonli» va «jonsiz» — bu biologiya emas, grammatika: odam va hayvon soʻzlari oʻzgaradi (брат → брата, кот → кота), narsa soʻzlari esa oʻzgarmaydi (стол → стол, цветок → цветок). Bu yerda faqat erkak jinsidagi soʻzlarni olamiz. -а va -я bilan tugaydigan soʻzlar (папа, Анна) — boshqa model, ular bu darsda yoʻq.","«Living» and «non-living» is grammar, not biology: words for people and animals change (брат → брата, кот → кота), words for things do not (стол → стол, цветок → цветок). Here we take only masculine words. Words in -а and -я (папа, Анна) follow another model; they are not in this lesson."))}
${TBL([["Кто?","Kim?","Who?"],["Что?","Nima?","What?"],["Перевод","Tarjima","Translation"]],L.iList.map(r=>[r[0],r[1],[r[2],r[3]]]))}
${HD("h3","","Кто и кого в предложении","Gapda Кто va Кого","Кто and Кого in a sentence")}
${P("В предложении ищем, кто делает, и кого он видит:","Gapda kim qilayotganini va u kimni koʻrayotganini qidiramiz:","In the sentence we look for who does the action and whom he sees:")}
${TBL([["Предложение","Gap","Sentence"],["Кто?","Kim?","Who?"],["Кого?","Кого?","Кого?"]],[["Брат видит друга.","брат","друга"],["Продавец знает покупателя.","продавец","покупателя"],["Тимур ждёт официанта.","Тимур","официанта"]])}
${HD("h2","part","Часть 3. Глаголы и вопросы","3-qism. Feʼllar va savollar","Part 3. Verbs and questions")}
${HD("h3","","Три новых глагола","Uchta yangi feʼl","Three new verbs")}
${P("Эти глаголы часто стоят перед «Кого?»: «Я вижу друга», «Я жду официанта», «Я спрашиваю продавца». Учите формы как готовые.","Bu feʼllar koʻpincha «Кого?» dan oldin turadi: «Я вижу друга», «Я жду официанта», «Я спрашиваю продавца». Shakllarni tayyor holda yodlang.","These verbs often stand before «Кого?»: «Я вижу друга», «Я жду официанта», «Я спрашиваю продавца». Learn the forms as ready ones.")}
${vTbl(["видеть","ждать","спрашивать"])}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("В глаголе «видеть» с «я» буква «д» меняется на «ж»: «я вижу», но «ты видишь». У «ждать» — «жду, ждёшь, ждёт». Это не правило, а модель: выучите её.","«видеть» feʼlida «я» bilan «д» harfi «ж» ga oʻzgaradi: «я вижу», lekin «ты видишь». «ждать» da — «жду, ждёшь, ждёт». Bu qoida emas, model: uni yodlang.","In the verb «видеть» the letter «д» becomes «ж» with «я»: «я вижу», but «ты видишь». «ждать» has «жду, ждёшь, ждёт». It is not a rule but a model: learn it."))}
${P("С «Кого?» вы уже знаете эти глаголы:","«Кого?» bilan keladigan bu feʼllarni siz allaqachon bilasiz:","You already know these verbs with «Кого?»:")}
${vTbl(["знать","любить","слушать","слышать","понимать"])}
${HD("h3","","Вопрос «Кого?»","«Кого?» savoli","The question «Кого?»")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["Кого ты видишь?","Я вижу друга."],["Кого вы ждёте?","Мы ждём официанта."],["Кого она знает?","Она знает продавца."],["Что ты видишь?","Я вижу автобус."]])}
${P("Для человека — «Кого?», для вещи — «Что?».","Odam uchun — «Кого?», narsa uchun — «Что?».","For a person — «Кого?», for a thing — «Что?».")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Пишем «кого» с буквой «г»: «кого», не «каво».","«кого» ni «г» harfi bilan yozamiz: «кого», «каво» emas.","We write «кого» with the letter «г»: «кого», not «каво».")}</li>
<li>${NT("«вижу» — через «ж»: «я вижу». «видит», «видим» — через «д».","«вижу» — «ж» bilan: «я вижу». «видит», «видим» — «д» bilan.","«вижу» is written with «ж»: «я вижу». «видит», «видим» are written with «д».")}</li>
<li>${NT("Имена — с заглавной буквы: «Я вижу Тимура», «Мы ждём Ахмада».","Ismlar bosh harf bilan yoziladi: «Я вижу Тимура», «Мы ждём Ахмада».","Names have a capital letter: «Я вижу Тимура», «Мы ждём Ахмада».")}</li>
<li>${NT("Предложение начинаем с заглавной буквы и заканчиваем точкой: «Я знаю врача.»","Gapni bosh harf bilan boshlaymiz va nuqta bilan tugatamiz: «Я знаю врача.»","We begin a sentence with a capital letter and end it with a full stop: «Я знаю врача.»")}</li>
</ul>
${HD("h3","","Ситуации","Vaziyatlar","Situations")}${sit}
${HD("h2","part","Часть 4. Расскажи о себе","4-qism. Oʻzingiz haqingizda gapiring","Part 4. Tell about yourself")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${NT("Скажите, где вы сейчас: «Сейчас я в … / на …».","Hozir qayerdaligingizni ayting: «Сейчас я в … / на …».","Say where you are now: «Сейчас я в … / на …».")}</li>
<li>${NT("Скажите, кого вы часто видите: «Я часто вижу …».","Kimni tez-tez koʻrishingizni ayting: «Я часто вижу …».","Say whom you often see: «Я часто вижу …».")}</li>
<li>${NT("Скажите, кого вы знаете и любите: «Я знаю … Я люблю …».","Kimni bilishingiz va yaxshi koʻrishingizni ayting: «Я знаю … Я люблю …».","Say whom you know and love: «Я знаю … Я люблю …».")}</li>
<li>${NT("Скажите, кого вы ждёте: «Я жду …».","Kimni kutayotganingizni ayting: «Я жду …».","Say whom you are waiting for: «Я жду …».")}</li>
</ol>
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я говорю «Я вижу брата», «Я знаю друга» (+а) и «Я слушаю учителя» (-ь → -я).","Men «Я вижу брата», «Я знаю друга» (+а) va «Я слушаю учителя» (-ь → -я) deyman.","I say «Я вижу брата», «Я знаю друга» (+а) and «Я слушаю учителя» (-ь → -я).")}</li>
<li>${NT("Я говорю «продавца», «отца» (-ец → -ца) и ставлю ударение: врача́, продавца́, отца́.","Men «продавца», «отца» (-ец → -ца) deyman va urgʻuni qoʻyaman: врача́, продавца́, отца́.","I say «продавца», «отца» (-ец → -ца) and put the stress: врача́, продавца́, отца́.")}</li>
<li>${NT("Я не говорю «Я вижу стола»: у вещей слово не меняется: «Я вижу стол».","Men «Я вижу стола» demayman: narsada soʻz oʻzgarmaydi: «Я вижу стол».","I do not say «Я вижу стола»: with things the word does not change: «Я вижу стол».")}</li>
<li>${NT("Я знаю глаголы: я вижу, я жду, я спрашиваю, я знаю, я слушаю.","Men feʼllarni bilaman: я вижу, я жду, я спрашиваю, я знаю, я слушаю.","I know the verbs: я вижу, я жду, я спрашиваю, я знаю, я слушаю.")}</li>
<li>${NT("Я отличаю «Кто?» от «Кого?»: «Брат видит друга».","Men «Кто?» ni «Кого?» dan farqlayman: «Брат видит друга».","I tell «Кто?» from «Кого?»: «Брат видит друга».")}</li></ul>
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
