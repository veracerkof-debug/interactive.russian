/* Теория урока A1-0.1: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,MT,BT,HD,yh,pl,P,findW,isCore,WORDS,ALL,TESTN,tabN,img}=E;
const {rdS,rdW,lname,lsnd}=LESSON.lib(E);
const TH=L.th,SYL1=L.syl1,SYL2=L.syl2,SYL3=L.syl3,SIGNS=L.signs,MENU=L.menu,PH=L.ph,TEXT=L.text,TEXTT=L.textT,LET=L.letters;
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3ti=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
const T3no=(k,arr)=>`<div class="note"><b>${MT(TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en)}.</b>${arr.map(T3p).join("")}</div>`;
function teor(){
 const nW=WORDS.length,nC=WORDS.filter(isCore).length,nX=nW-nC;
 const lang=S.lang;
 const letRows=LET.map((l,i)=>`<tr><td class="bl">${l[0]} ${l[1]}</td><td class="nm">${lname(l)}</td><td>${lsnd(l)}${lang==="ru"?"":`<span class="tr">${esc(lang==="uz"?TH.letHint[i][0]:TH.letHint[i][1])}</span>`}</td></tr>`).join("");
 const sylT=a=>`<div class="card tw"><table class="syt">${a.map(row=>`<tr>${row.map(s=>`<td>${s}<i>${rdS(s,true)}</i></td>`).join("")}</tr>`).join("")}</table></div>`;
 const CT=w=>isCore(w)?`<span class="tag core">${lang==="uz"?"asosiy":lang==="en"?"core":"основное"}</span>`:`<span class="tag">${lang==="uz"?"qoʻshimcha":lang==="en"?"extra":"дополнительное"}</span>`;
 const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b><em>${esc(rdW(w))} · ${fmt(w[5])}</em>${lang==="ru"?"":`<i>${esc(tl(w))}</i>`}<span>${CT(w)}</span></div>`).join("")}</div>`;
 const signs=(arr)=>`<div class="signs">${arr.map(s=>{const w=findW(s[0].toLowerCase());return `<div class="sg"><span class="sign">${s[0]}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const menu=`<div class="menu">${MENU.map(s=>{const w=findW(s[0].toLowerCase());return `<p><b>${s[0]}</b>${lang==="ru"||!w?"":`<span class="tr" style="display:inline">${esc(tl(w))}</span>`}</p>`}).join("")}</div>`;
 const phr=`<div class="card">${PH.map(x=>`<p><span class="ru">${fmt(x[0])}</span>${trF(x[1],x[2])}</p>`).join("")}</div>`;
 const caseRow=`<div class="cs">${LET.map(l=>`<span>${l[0]} ${l[1]}</span>`).join("")}</div>`;
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en))}.</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${esc(t).replace(/´/g,"́")}</p>`).join("")}</div>`;
 const gloss=lang==="ru"?"":`<div class="card tw"><table class="gl"><tr><th>Русский</th><th>${lang==="uz"?"Oʻzbekcha":"English"}</th></tr>${TH.gloss.map(g=>`<tr><td class="ru">${fmt(g[0])}</td><td>${esc(lang==="uz"?g[1]:g[2])}</td></tr>`).join("")}</table></div>`;
 const goalRu=`Прочитать шесть русских букв А, Е, К, М, О, Т; читать слоги и ${pl(nW,"слово","слова","слов")} из этих букв; писать эти буквы прописными и строчными; читать вывески и имена на бейджах.`;
 const goalUz=`Oltita rus harfini oʻqish: А, Е, К, М, О, Т; shu harflardan iborat boʻgʻinlar va ${nW} ta soʻzni oʻqish; bu harflarni bosh va kichik shaklda yozish; peshlavhalar va nishonlardagi ismlarni oʻqish.`;
 const goalEn=`To read six Russian letters А, Е, К, М, О, Т; to read syllables and ${nW} words made of these letters; to write these letters in capital and small forms; to read signs and names on badges.`;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+e.min,0);
 return `<h1>${esc(nat("Tanish harflar","Familiar letters","Знакомые буквы"))}</h1>
<div class="goal"><b>${esc(nat(TH.titles.goal.uz,TH.titles.goal.en,TH.titles.goal.ru))}.</b> ${MT(goalRu,goalUz,goalEn)}</div>
<div class="goal">${MT(`План на 45–60 минут: теория (слушайте и читайте), ${nC} основных слов в «Словаре», «Тренажёр», ${nR} обязательных упражнений (≈ ${mR} минут), тест. Остальное — по желанию.`,`45–60 daqiqalik reja: nazariya, «Lugʻat»da ${nC} ta asosiy soʻz, «Trenajyor», ${nR} ta majburiy mashq (≈ ${mR} daqiqa), test. Qolgani — ixtiyoriy.`,`A plan for 45–60 minutes: the theory, ${nC} core words in «Words», the «Trainer», ${nR} required exercises (≈ ${mR} minutes), the test. The rest is optional.`)}</div>
${img("cover")}
${E.preface()}
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}
${T3ti("why")}${TH.why.map(T3p).join("")}
${T3ti("letters")}
${img("klass")}
<div class="card tw"><table class="lt"><tr><th>${BT("Буква","Harf","Letter")}</th><th>${BT("Название","Nomi","Name")}</th><th>${BT("Звук (латиницей)","Tovush (lotincha)","Sound (in Latin script)")}</th></tr>${letRows}</table></div>
<p class="hint">${MT("Названия и звуки даны латиницей приблизительно: звука в курсе пока нет.","Nomlar va tovushlar lotin harflarida taxminan berilgan: kursda hozircha ovoz yoʻq.","Names and sounds are given approximately in Latin script: the course has no audio yet.")}</p>
${T3ti("syl")}${TH.syl.map(T3p).join("")}${sylT(SYL1)}${sylT(SYL2)}
<p class="hint">${MT("Под слогом — как он читается латиницей (приблизительно).","Boʻgʻin ostida — uning lotincha oʻqilishi (taxminan).","Under each syllable — how it is read in Latin script (approximately).")}</p>
${T3ti("closed")}${TH.closed.map(T3p).join("")}${sylT(SYL3)}
${T3ti("words")}
<p>${MT(`Слов: ${nW}. Основных (учите): ${nC}. Дополнительных (читайте, учить по желанию): ${nX}.`,`Soʻzlar: ${nW} ta. Asosiy (yodlang): ${nC} ta. Qoʻshimcha (oʻqing, xohlasangiz yodlang): ${nX} ta.`,`Words: ${nW}. Core (learn them): ${nC}. Extra (read them; learning is optional): ${nX}.`)}</p>
<div class="card">${grid}</div>
<p class="hint">${MT("Под словом: чтение латиницей и слоги; знак ´ — ударный слог. «кто» и «как» — вопросительные слова, «там» и «так» — маленькие слова, остальные — названия людей, животных и вещей.","Soʻz ostida: lotincha oʻqilishi va boʻgʻinlar; ´ belgisi — urgʻuli boʻgʻin. «кто» va «как» — soʻroq soʻzlar, «там» va «так» — kichik soʻzlar, qolganlari — odamlar, hayvonlar va narsalarning nomlari.","Under each word: the reading in Latin script and the syllables; the mark ´ is the stressed syllable. «кто» and «как» are question words, «там» and «так» are small words, the rest are names of people, animals and things.")}</p>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${T3ti("read")}${TH.read.map(T3p).join("")}
${T3ti("sit")}
<div class="card"><h3 style="margin-top:0">${MT("В классе","Sinfda","In the class")}</h3><p>${MT("На бейджах написаны имена.","Nishonlarda ismlar yozilgan.","Names are written on the badges.")}</p><p><span class="badge">ТОМ</span> <span class="badge">ТОМА</span></p>${img("bejdzhi")}<p>${MT("Том — имя мальчика, Тома — имя девочки. Слова для урока: тема, том (книга), атом, ток.","Том — oʻgʻil bolaning ismi, Тома — qiz bolaning ismi. Dars soʻzlari: тема (mavzu), том (kitob jildi), атом, ток.","Том is a boy, Тома is a girl. Words for a lesson: тема (topic), том (a volume of a book), атом, ток.")}</p></div>
<div class="card"><h3 style="margin-top:0">${MT("На улице","Koʻchada","In the street")}</h3><p>${MT("На улице вывески пишут заглавными буквами:","Koʻchada peshlavhalar bosh harflar bilan yoziladi:","In the street signs are written in capital letters:")}</p>${signs(SIGNS)}${img("vyveski")}</div>
<div class="card"><h3 style="margin-top:0">${MT("В кафе","Kafeda","In the café")}</h3><p>${MT("В меню слова тоже заглавными:","Menyuda soʻzlar ham bosh harflar bilan:","On the menu the words are in capital letters too:")}</p>${menu}${img("kafe")}</div>
${T3ti("phr")}${phr}
<div class="card"><h3 style="margin-top:0">${esc(nat(TEXTT[0],TEXTT[1],TEXT.t))}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${T3ti("stress")}${TH.stress.map(T3p).join("")}<p class="hint">${yh(TH.stressnote)}</p>
${T3ti("oe")}${TH.oe.map(T3p).join("")}${TH.e.map(T3p).join("")}
${T3ti("kt")}${TH.kt.map(T3p).join("")}
${T3ti("case")}${caseRow}${TH.caseTxt.map(T3p).join("")}${TH.hand.map(T3p).join("")}
${T3no("punct",[...TH.punct,...TH.into])}
${mother}
${HD("h2","part","Часть 3. Проверьте себя","3-qism. Oʻzingizni tekshiring","Part 3. Check yourself")}
<ul class="check">${TH.chk.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ul>
${T3ti("next")}<ol>${TH.next.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ol>
<div class="note"><b>${esc(nat(TH.titles.kbd.uz,TH.titles.kbd.en,TH.titles.kbd.ru))}.</b> ${MT(TH.kbd.ru,TH.kbd.uz,TH.kbd.en)}</div>
${T3no("nokb",TH.nokb)}
<p>${MT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
}
return teor();
};
