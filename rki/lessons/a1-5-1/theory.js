/* Теория урока A1-5.1: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л1: родной язык + русские команды. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,isCore,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал) или [uz,en] (метаязык)
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:`<td>${ru?"":esc(nat(c[0],c[1],""))}</td>`).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length,nC=WORDS.filter(isCore).length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.filter(isCore).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const gridX=`<div class="wg">${WORDS.filter(w=>!isCore(w)).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const sit=SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const H3=[["Кто? Что?","Kim? Nima?","Who? What?"],["В предложении","Gapda","In a sentence"],["Перевод","Tarjima","Translation"]];
const HW=[["Кто? Что?","Kim? Nima?","Who? What?"],["Где?","Где?","Где?"],["Перевод","Tarjima","Translation"]];
const rowsOf=a=>a.map(r=>[r[0],r[1],[r[2],r[3]]]);
const mRows=rowsOf(L.mList),nRows=rowsOf(L.nList),pRows=rowsOf(L.pList),wRows=rowsOf(L.wList);
const PERS=["я","ты","он, она","мы","вы","они"];
const vTbl=(names)=>`<div class="card tw"><table><tr><th></th>${names.map(n=>`<th class="ru">${fmt(n)}</th>`).join("")}</tr>${PERS.map((p,i)=>`<tr><td class="ru">${fmt(p)}</td>${names.map(n=>`<td class="ru">${fmt(L.verbs.find(v=>v[0].replace(/'/g,"")===n)[1][i])}</td>`).join("")}</tr>`).join("")}</table></div>`;
const goalRu=`Сказать, что вы читаете, пьёте, едите, пишете и покупаете: «Я читаю журнал», «Я пью чай», «Я покупаю подарок». Запомнить: после глагола слово не меняется (журнал, чай, письмо, цветы). Купить в магазине: «Я хочу хлеб, пожалуйста».`;
const goalUz=`Nima oʻqiyotganingiz, ichayotganingiz, yeyotganingiz, yozayotganingiz va sotib olayotganingizni aytish: «Я читаю журнал», «Я пью чай», «Я покупаю подарок». Esda tuting: feʼldan keyin soʻz oʻzgarmaydi (журнал, чай, письмо, цветы). Doʻkonda xarid qilish: «Я хочу хлеб, пожалуйста».`;
const goalEn=`To say what you read, drink, eat, write and buy: «Я читаю журнал», «Я пью чай», «Я покупаю подарок». To remember: after the verb the word does not change (журнал, чай, письмо, цветы). To shop: «Я хочу хлеб, пожалуйста».`;
const compUz=[`Oʻzbek tilida toʻldiruvchi koʻpincha «-ni» bilan keladi: «jurnalni oʻqiyman». Rus tilida bunday qoʻshimcha yoʻq: Я читаю журнал.`,`Feʼl oʻzbek tilida gap oxirida: «Men choy ichaman». Rus tilida feʼl oʻrtada: Я пью чай. Tartib: kim — nima qiladi — nima.`,`Rus tilida «bir», «shu» (artikl) yoʻq: «jurnal» — bu журнал, «bir jurnal» ham журнал.`,`«в журнале» — «jurnalda» («Где?»). «журнал» — «jurnalni» («Что?»). Ikkalasini aralashtirmang: «Я читаю в журнале» — boshqa maʼno.`];
const compEn=[`In English the object also stands after the verb and does not change: «I read a magazine» = Я читаю журнал. Russian words have no «a» or «the».`,`Your own language may add a little word or an ending to the object. Russian adds nothing for these words: Я читаю журнал, Я пью чай.`,`Do not copy English «in»: «I read in a magazine» — «Я читаю в журнале» means something different from «Я читаю журнал».`,`«в журнале» answers «Где?» (-е). «журнал» answers «Что?» (no change). Do not mix them.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const cmdRow=c=>`<tr><td class="ru"><b>${fmt(c[0])}</b></td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`;
const cmds=`<div class="card tw"><table>${[["Найдите","Toping","Find"],["Составьте","Tuzing (gap tuzing)","Make (a sentence)"]].map(cmdRow).join("")}</table></div>`;
const cmdsOld=`<div class="card tw"><table>${[["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying, yozing","Insert, fill in"],["Напишите","Yozing","Write"],["Ответьте","Javob bering","Answer"],["Скажите","Ayting","Say"],["Соедините","Bogʻlang","Connect"],["Повторите","Takrorlang","Repeat"]].map(cmdRow).join("")}</table></div>`;
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Сначала выучите ${nC} основных слов, потом остальные (вкладка «${tabN("voc")}»).`,`Avval ${nC} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nC} core words, then the rest (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Это слова для магазина, еды и подарков и глагол «покупать». Все слова — неживые предметы, поэтому после глагола они не меняются: «Я покупаю подарок». Сначала учите основные слова.","Bu doʻkon, ovqat va sovgʻalar uchun soʻzlar hamda «покупать» feʼli. Hamma soʻz — jonsiz narsa, shuning uchun feʼldan keyin ular oʻzgarmaydi: «Я покупаю подарок». Avval asosiy soʻzlarni oʻrganing.","These are words for the shop, food and presents and the verb «покупать». All of them are things, so after a verb they do not change: «Я покупаю подарок». Learn the core words first.")}
${P("Основные слова:","Asosiy soʻzlar:","Core words:")}${grid}
${P("Остальные слова — читаем и понимаем:","Qolgan soʻzlar — oʻqiymiz va tushunamiz:","The other words — we read and understand:")}${gridX}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение (знак ́) не двигается: пода́рок, пода́рки; сала́т, сала́ты.","Urgʻu (belgi ́) koʻchmaydi: пода́рок, пода́рки; сала́т, сала́ты.","The stress (the mark ́) does not move: пода́рок, пода́рки; сала́т, сала́ты.")}</li>
<li>${NT("«пожа́луйста» читаем: пожа́ласта (букву «й» почти не слышно). «спаси́бо» — безударное «о» как «а»: спаси́ба.","«пожа́луйста» oʻqiladi: пожа́ласта («й» deyarli eshitilmaydi). «спаси́бо» — urgʻusiz «о» «а» kabi: спаси́ба.","«пожа́луйста» is read: пожа́ласта (the «й» is hardly heard). «спаси́бо» — an unstressed «о» sounds like «а»: спаси́ба.")}</li>
<li>${NT("Конец слова: пиро́г читаем «пирок» («г» в конце звучит как «к»).","Soʻz oxiri: пиро́г «пирок» deb oʻqiladi (oxiridagi «г» «к» kabi eshitiladi).","Word end: пиро́г is read «пирок» (a final «г» sounds like «к»).")}</li>
</ul>
${HD("h3","","Команды урока","Dars buyruqlari","Commands of the lesson")}
${P("В заданиях рядом с вашим языком стоит короткая русская команда. Сегодня — две новые команды:","Topshiriqlarda ona tilingiz yonida qisqa ruscha buyruq turadi. Bugun — ikkita yangi buyruq:","In the tasks, a short Russian command stands next to your language. Today there are two new commands:")}${cmds}
${P("Эти команды вы уже знаете:","Bu buyruqlarni siz allaqachon bilasiz:","You already know these commands:")}${cmdsOld}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${HD("h3","","Повторим: «Где?» = в / на + -е","Takrorlaymiz: «Где?» = в / на + -е","Let us repeat: «Где?» = в / на + -е")}
${P("Вы уже знаете: где человек или предмет. После «в» и «на» слово получает окончание -е (станция → -ии).","Siz allaqachon bilasiz: odam yoki narsa qayerda. «в» va «на» dan keyin soʻz -е oxirini oladi (станция → -ии).","You already know where a person or thing is. After «в» and «на» the word gets the ending -е (станция → -ии).")}
${TBL(HW,wRows)}
${HD("h3","","Новое: «Что?» — слово не меняется","Yangilik: «Что?» — soʻz oʻzgarmaydi","New: «Что?» — the word does not change")}
${P("Теперь мы говорим не «где», а «что»: что человек читает, пьёт, ест, пишет или покупает. Вопрос — «Что?». Слово после глагола остаётся таким же, как в словаре:","Endi biz «qayerda» emas, «nima» deymiz: odam nima oʻqiydi, ichadi, yeydi, yozadi yoki sotib oladi. Savol — «Что?». Feʼldan keyingi soʻz lugʻatdagidek qoladi:","Now we do not say «where» but «what»: what a person reads, drinks, eats, writes or buys. The question is «Что?». The word after the verb stays as in the dictionary:")}
${HD("h3","","Мужской род: журнал, чай, шарф","Erkak jins: журнал, чай, шарф","Masculine: журнал, чай, шарф")}
${TBL(H3,mRows)}
${HD("h3","","Средний род: письмо, молоко","Oʻrta jins: письмо, молоко","Neuter: письмо, молоко")}
${TBL(H3,nRows)}
${HD("h3","","Много предметов: журналы, цветы","Koʻp narsa: журналы, цветы","Many things: журналы, цветы")}
${TBL(H3,pRows)}
<div class="card" style="text-align:center"><p class="ru"><span class="mark">${fmt("Что? = слово не меняется")}</span></p><p class="ru">${fmt("Я читаю журнал. Я пью чай. Я читаю письмо. Я покупаю цветы.")}</p></div>
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("В русском языке слово может менять окончание, когда у него другая роль в предложении. Но неживые слова мужского и среднего рода и слова во множественном числе в роли «Что?» выглядят так же, как в словаре. Так сложилось в языке. Не пишите «Я читаю журнале»: это «в журнале» (где?). Не пишите и «журналу».","Rus tilida soʻz gapdagi roliga qarab oxirini oʻzgartirishi mumkin. Lekin jonsiz erkak va oʻrta jinsdagi soʻzlar hamda koʻplikdagi soʻzlar «Что?» rolida lugʻatdagidek turadi. Til shunday shakllangan. «Я читаю журнале» deb yozmang: bu «в журнале» (qayerda?). «журналу» ham deb yozmang.","In Russian a word can change its ending when it has another role in the sentence. But non-living masculine and neuter words, and plural words, look the same as in the dictionary in the role of «Что?». That is how the language developed. Do not write «Я читаю журнале»: that is «в журнале» (where?). Do not write «журналу» either."))}
${HD("h3","","Где? и Что?: сравним","Где? va Что?: solishtiramiz","Где? and Что?: compare")}
${TBL([["Где?","Где?","Где?"],["Что?","Что?","Что?"]],[["Анна в парке.","Анна читает журнал."],["Папа в магазине.","Папа покупает хлеб."],["Нодира на станции.","Нодира пишет письмо."]])}
${NOTE(BT("Внимание","Eʼtibor bering","Attention"),MT("В этом уроке мы берём только такие слова. Слова на -а, -я (книга, вода, газета) тоже меняют окончание — об этом следующие уроки модуля. Слова о людях (брат, папа) — тоже позже.","Bu darsda faqat shunday soʻzlarni olamiz. -а, -я bilan tugaydigan soʻzlar (книга, вода, газета) ham oxirini oʻzgartiradi — bu haqida modulning keyingi darslari. Odamlar haqidagi soʻzlar (брат, папа) — ham keyinroq.","In this lesson we take only such words. Words ending in -а, -я (книга, вода, газета) also change their ending — that is for the next lessons of the module. Words for people (брат, папа) come later too."))}
${HD("h3","","Глаголы урока: готовые формы","Dars feʼllari: tayyor shakllar","Verbs of the lesson: ready forms")}
${P("Вот формы шести глаголов. Учите их как готовые модели; ударение уже стоит.","Mana oltita feʼlning shakllari. Ularni tayyor namuna sifatida yodlang; urgʻu belgilangan.","Here are the forms of six verbs. Learn them as ready models; the stress is marked.")}
${vTbl(["покупать","читать","писать"])}
${vTbl(["пить","есть","хотеть"])}
${P("«любить» вы знаете: я люблю чай, он любит мороженое.","«любить» ni bilasiz: я люблю чай, он любит мороженое.","You know «любить»: я люблю чай, он любит мороженое.")}
${HD("h3","","«Я хочу» + что? или + глагол","«Я хочу» + что? yoki + feʼl","«Я хочу» + what? or + verb")}
${TBL([["Я хочу + что?","Я хочу + что?","Я хочу + what?"],["Я хочу + глагол","Я хочу + feʼl","Я хочу + verb"]],[["Я хочу чай.","Я хочу пить."],["Я хочу хлеб.","Я хочу есть."],["Я хочу журнал.","Я хочу читать."]])}
${P("После «хочу» может стоять слово («что?» — оно не меняется) или глагол в форме «-ть» (инфинитив), как в уроке о глаголах.","«хочу» dan keyin soʻz («что?» — u oʻzgarmaydi) yoki «-ть» shaklidagi feʼl (infinitiv) kelishi mumkin, feʼllar darsidagidek.","After «хочу» there can be a word («что?», it does not change) or a verb in the «-ть» form (infinitive), as in the lesson about verbs.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«пожалуйста»: после «жа» — «луй» с буквой «й», в конце «ста».","«пожалуйста»: «жа» dan keyin «луй» — «й» harfi bilan, oxirida «ста».","«пожалуйста»: after «жа» comes «луй» with the letter «й», and «ста» at the end.")}</li>
<li>${NT("«мороженое», «печенье» — одна «н». «подарок» — «р» в середине, не «д».","«мороженое», «печенье» — bitta «н». «подарок» — oʻrtasida «р», «д» emas.","«мороженое», «печенье» — one «н». «подарок» — «р» in the middle, not «д».")}</li>
<li>${NT("Слова в конце пишем по словарю: пирог (не «пирок»), салат, шарф.","Soʻz oxirini lugʻat boʻyicha yozamiz: пирог («пирок» emas), салат, шарф.","We write the end of a word as in the dictionary: пирог (not «пирок»), салат, шарф.")}</li>
<li>${NT("Предложение начинаем с заглавной буквы, в конце — точка: «Я читаю журнал.»","Gapni bosh harf bilan boshlaymiz, oxirida — nuqta: «Я читаю журнал.»","We start a sentence with a capital letter and put a full stop at the end: «Я читаю журнал.»")}</li>
</ul>
${HD("h3","","Ситуации","Vaziyatlar","Situations")}${sit}
${HD("h2","part","Часть 3. Расскажи о себе","3-qism. Oʻzingiz haqingizda gapiring","Part 3. Tell about yourself")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${NT("Скажите, что вы пьёте и едите утром: «Утром я пью … и ем …».","Ertalab nima ichishingiz va yeyishingizni ayting: «Утром я пью … и ем …».","Say what you drink and eat in the morning: «Утром я пью … и ем …».")}</li>
<li>${NT("Скажите, что вы читаете и пишете: «Я читаю … Я пишу …».","Nima oʻqishingiz va yozishingizni ayting: «Я читаю … Я пишу …».","Say what you read and write: «Я читаю … Я пишу …».")}</li>
<li>${NT("Скажите, что вы хотите купить: «Я хочу … Я покупаю …».","Nima sotib olmoqchi ekaningizni ayting: «Я хочу … Я покупаю …».","Say what you want to buy: «Я хочу … Я покупаю …».")}</li>
</ol>
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю «Я читаю журнал», «Я пью чай», «Я покупаю подарок»: слово после глагола не меняется.","Men «Я читаю журнал», «Я пью чай», «Я покупаю подарок» deyman: feʼldan keyin soʻz oʻzgarmaydi.","I say «Я читаю журнал», «Я пью чай», «Я покупаю подарок»: the word after the verb does not change.")}</li>
<li>${NT("Я говорю «Я читаю журналы», «Я покупаю цветы»: во множественном числе тоже без изменений.","Men «Я читаю журналы», «Я покупаю цветы» deyman: koʻplikda ham oʻzgarmaydi.","I say «Я читаю журналы», «Я покупаю цветы»: the plural does not change either.")}</li>
<li>${NT("Я различаю «в магазине» («Где?», -е) и «покупаю журнал» («Что?»).","Men «в магазине» («Где?», -е) va «покупаю журнал» («Что?») ni farqlayman.","I tell «в магазине» («Где?», -е) from «покупаю журнал» («Что?»).")}</li>
<li>${NT("Я знаю формы: покупаю, читаю, пишу, пью, ем, хочу.","Men shakllarni bilaman: покупаю, читаю, пишу, пью, ем, хочу.","I know the forms: покупаю, читаю, пишу, пью, ем, хочу.")}</li>
<li>${NT("Я говорю в магазине: «Я хочу …, пожалуйста», «Спасибо!»","Men doʻkonda ayta olaman: «Я хочу …, пожалуйста», «Спасибо!»","In a shop I can say: «Я хочу …, пожалуйста», «Спасибо!»")}</li></ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Выучите слова: «${tabN("voc")}» → «Учить» (10 минут в день). Сначала ${nC} основных.`,`Soʻzlarni oʻrganing: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa). Avval ${nC} ta asosiy soʻz.`,`Learn the words: «${tabN("voc")}» → «Learn» (10 minutes a day). First the ${nC} core words.`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (≈ ${mR} minutes): ${reqNums}. The key is under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li>
<li>${NT("Следующий урок модуля «Что? Кого?» продолжает эту тему.","«Что? Кого?» modulining keyingi darsi shu mavzuni davom ettiradi.","The next lesson of the module «Что? Кого?» continues this topic.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berish mumkin.","In the trainer and the test the needed letters are on the screen. For notebook exercises you do not need a keyboard. If you want to type, add a Russian keyboard: Settings → Language and input → Add keyboard → «Русский». You can also answer aloud.")}</div>
<p>${NT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
