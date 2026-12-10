/* Теория урока A1-0.4: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,MT,BT,HD,yh,pl,P,findW,isCore,WORDS,ALL,TESTN}=E;
const {rdS,rdW,lname,lsnd}=LESSON.lib(E);
const TH=L.th,SYL1=L.syl1,SYL3=L.syl3,SIGNS=L.signs,MENU=L.menu,PH=L.ph,TEXT=L.text,TEXTT=L.textT,LET=L.letters;
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3N=y=>`<p>${MT(y.ru.replace("{N}",L.prevLetters.length),y.uz.replace("{N}",L.prevLetters.length),y.en.replace("{N}",L.prevLetters.length))}</p>`;
const T3ti=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
const T3no=(k,arr)=>`<div class="note"><b>${MT(TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en)}.</b>${arr.map(T3p).join("")}</div>`;
// иллюстрации: показываем, только если сцена подключена в LESSON.scenes
const pic=k=>(Array.isArray(L.scenes)?L.scenes.includes(k):L.scenes&&L.scenes[k])?E.img(k):"";
function teor(){
 const nW=WORDS.length,nC=WORDS.filter(isCore).length,nX=nW-nC;
 const lang=S.lang;
 const letRows=LET.map((l,i)=>`<tr><td class="bl">${l[0]} ${l[1]}</td><td class="nm">${lname(l)}</td><td>${lsnd(l)}${lang==="ru"?"":`<span class="tr">${esc(lang==="uz"?TH.letHint[i][0]:TH.letHint[i][1])}</span>`}</td></tr>`).join("");
 const sylT=a=>`<div class="card tw"><table class="syt">${a.map(row=>`<tr>${row.map(s=>`<td>${s}<i>${rdS(s,true)}</i></td>`).join("")}</tr>`).join("")}</table></div>`;
 const CT=w=>isCore(w)?`<span class="tag core">${lang==="uz"?"asosiy":lang==="en"?"core":"основное"}</span>`:`<span class="tag">${lang==="uz"?"qoʻshimcha":lang==="en"?"extra":"дополнительное"}</span>`;
 const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b><em>${esc(rdW(w))} · ${fmt(w[5])}</em>${lang==="ru"?"":`<i>${esc(tl(w))}</i>`}<span>${CT(w)}</span></div>`).join("")}</div>`;
 const signs=(arr)=>`<div class="signs">${arr.map(s=>{const w=findW(s[0].toLowerCase());return `<div class="sg"><span class="sign">${s[0]}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const menu=`<div class="menu">${MENU.map(s=>{const w=findW(s[0].toLowerCase());return `<p><b>${s[0]}</b>${lang==="ru"||!w?"":`<span class="tr" style="display:inline">${esc(tl(w))}</span>`}</p>`}).join("")}</div>`;
 const badges=`<p>${L.badges.map(b=>`<span class="badge">${b}</span>`).join(" ")}</p>`;
 const phr=`<div class="card">${PH.map(x=>`<p><span class="ru">${fmt(x[0])}</span>${trF(x[1],x[2])}</p>`).join("")}</div>`;
 const caseRow=`<div class="cs">${LET.map(l=>`<span>${l[0]} ${l[1]}</span>`).join("")}</div>`;
 const hsTab=`<div class="card tw"><table class="lt"><tr><td class="bl" style="font-size:24px">Ж ж · Ш ш · Ц ц</td><td>${BT("всегда твёрдые","har doim qattiq","always hard")}</td></tr><tr><td class="bl" style="font-size:24px">Ч ч · Щ щ</td><td>${BT("всегда мягкие","har doim yumshoq","always soft")}</td></tr></table></div>`;
 const clus=`<div class="card tw"><table class="gl">${L.clusL.map(c=>`<tr><td class="bl" style="font:700 22px var(--serif)">${c[0]}</td><td class="ru">${fmt(c[1])}</td></tr>`).join("")}</table></div>`;
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en))}.</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${esc(t).replace(/´/g,"́")}</p>`).join("")}</div>`;
 const goalRu=`Прочитать семь новых букв Ж, З, Ф, Ц, Ч, Ш, Щ; знать, какие из них всегда твёрдые, а какие всегда мягкие; читать слоги и ${pl(nW,"слово","слова","слов")} из изученных букв; писать эти буквы прописными и строчными; читать вывески, меню и имена на бейджах.`;
 const goalUz=`Yettita yangi harfni oʻqish: Ж, З, Ф, Ц, Ч, Ш, Щ; ulardan qaysilari har doim qattiq, qaysilari har doim yumshoq ekanini bilish; oʻrganilgan harflardan iborat boʻgʻinlarni va ${nW} ta soʻzni oʻqish; bu harflarni bosh va kichik shaklda yozish; peshlavhalar, menyu va nishonlardagi ismlarni oʻqish.`;
 const goalEn=`To read seven new letters Ж, З, Ф, Ц, Ч, Ш, Щ; to know which of them are always hard and which are always soft; to read syllables and ${nW} words made of the letters learned; to write these letters in capital and small forms; to read signs, menus and names on badges.`;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+e.min,0),tot=Math.round((25+10+mR+10)/5)*5;
 return `<h1>${esc(nat("Yangi harflar: Ж З Ф Ц Ч Ш Щ","New letters: Ж З Ф Ц Ч Ш Щ","Новые буквы: Ж З Ф Ц Ч Ш Щ"))}</h1>
<div class="goal"><b>${esc(nat(TH.titles.goal.uz,TH.titles.goal.en,TH.titles.goal.ru))}.</b> ${MT(goalRu,goalUz,goalEn)}</div>
<div class="goal">${MT(`План на два захода (≈ ${tot} минут): теория и слова — 25 минут, «Тренажёр» — 10, ${nR} обязательных упражнений — ≈ ${mR} минут, тест — 10. Основных слов в «Словаре»: ${nC}. Остальное — по желанию.`,`Ikki bosqichli reja (≈ ${tot} daqiqa): nazariya va soʻzlar — 25 daqiqa, «Trenajyor» — 10, ${nR} ta majburiy mashq — ≈ ${mR} daqiqa, test — 10. «Lugʻat»da ${nC} ta asosiy soʻz. Qolgani — ixtiyoriy.`,`A plan in two sittings (≈ ${tot} minutes): theory and words — 25 minutes, the «Trainer» — 10, ${nR} required exercises — ≈ ${mR} minutes, the test — 10. Core words in «Words»: ${nC}. The rest is optional.`)}</div>
${pic("cover")}
${E.preface()}
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}
${T3ti("why")}${TH.why.map(T3N).join("")}
${T3ti("letters")}
<div class="card tw"><table class="lt"><tr><th>${BT("Буква","Harf","Letter")}</th><th>${BT("Название","Nomi","Name")}</th><th>${BT("Звук (латиницей)","Tovush (lotincha)","Sound (in Latin script)")}</th></tr>${letRows}</table></div>
<p class="hint">${MT("Названия и звуки даны латиницей приблизительно: звука в курсе пока нет.","Nomlar va tovushlar lotin harflarida taxminan berilgan: kursda hozircha ovoz yoʻq.","Names and sounds are given approximately in Latin script: the course has no audio yet.")}</p>
${T3ti("hs")}${hsTab}${TH.hs.map(T3p).join("")}
${T3ti("syl")}${TH.syl.map(T3p).join("")}${sylT(SYL1)}
${T3ti("closed")}${TH.closed.map(T3p).join("")}${sylT(SYL3)}
${T3ti("clus")}${TH.clus.map(T3p).join("")}${clus}
${T3ti("words")}
<p>${MT(`Слов: ${nW}. Основных (учите): ${nC}. Дополнительных (читайте, учить по желанию): ${nX}.`,`Soʻzlar: ${nW} ta. Asosiy (yodlang): ${nC} ta. Qoʻshimcha (oʻqing, xohlasangiz yodlang): ${nX} ta.`,`Words: ${nW}. Core (learn them): ${nC}. Extra (read them; learning is optional): ${nX}.`)}</p>
<div class="card">${grid}</div>
<p class="hint">${MT("Под словом: чтение латиницей и слоги; знак ´ — ударный слог. Все семь новых букв есть в основных словах. Латиница — чтение по буквам; о безударных «о» и «е» — урок A1-0.6.","Soʻz ostida: lotincha oʻqilishi va boʻgʻinlar; ´ belgisi — urgʻuli boʻgʻin. Yettita yangi harfning hammasi asosiy soʻzlarda bor. Lotincha yozuv — harflar boʻyicha oʻqilishi; urgʻusiz «о» va «е» haqida — A1-0.6 darsida.","Under each word: the reading in Latin script and the syllables; the mark ´ is the stressed syllable. All seven new letters are in the core words. The Latin is a letter-by-letter reading; about unstressed «о» and «е» — lesson A1-0.6.")}</p>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${T3ti("read")}${TH.read.map(T3p).join("")}
${T3ti("sit")}
<div class="card"><h3 style="margin-top:0">${MT("В классе","Sinfda","In the class")}</h3><p>${MT("На бейджах написаны имена.","Nishonlarda ismlar yozilgan.","Names are written on the badges.")}</p>${badges}<p>${MT("Зина и Жанна — имена девочек, Фома — имя мальчика. Слова для урока: школа, час, ручка, фото.","Зина va Жанна — qiz bolalarning ismlari, Фома — oʻgʻil bolaning ismi. Dars soʻzlari: школа (maktab), час (soat), ручка, фото.","Зина and Жанна are girls, Фома is a boy. Words for a lesson: школа (school), час (hour), ручка (pen), фото (photo).")}</p>${pic("klass")}</div>
<div class="card"><h3 style="margin-top:0">${MT("На улице","Koʻchada","In the street")}</h3><p>${MT("На улице вывески пишут заглавными буквами:","Koʻchada peshlavhalar bosh harflar bilan yoziladi:","In the street signs are written in capital letters:")}</p>${signs(SIGNS)}<p>${MT("Ещё на улице: плащ, зима, жара, жук.","Koʻchada yana: плащ (plash), зима (qish), жара (jazirama issiq), жук (qoʻngʻiz).","Also in the street: плащ (raincoat), зима (winter), жара (hot weather), жук (beetle).")}</p>${pic("ulica")}</div>
<div class="card"><h3 style="margin-top:0">${MT("В кафе","Kafeda","In the café")}</h3><p>${MT("В меню слова тоже заглавными:","Menyuda soʻzlar ham bosh harflar bilan:","On the menu the words are in capital letters too:")}</p>${menu}<p>${MT("На столе: чашка. На голове — шапка (в классе она не нужна).","Stolda: чашка (piyola). Bosh kiyim — шапка (sinfda kerak emas).","On the table: чашка (cup). A hat — шапка — is for the head (not needed in class).")}</p>${pic("kafe")}</div>
${T3ti("phr")}${phr}
<div class="card"><h3 style="margin-top:0">${esc(nat(TEXTT[0],TEXTT[1],TEXT.t))}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${T3ti("stress")}${TH.stress.map(T3p).join("")}<p class="hint">${yh(TH.stressnote)}</p>
${T3ti("case")}${caseRow}${TH.caseTxt.map(T3p).join("")}
${T3ti("hand")}${TH.hand.map(T3p).join("")}
${T3no("punct",TH.punct)}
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
