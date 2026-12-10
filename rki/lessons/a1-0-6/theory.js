/* Теория урока A1-0.6: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,MT,BT,HD,yh,pl,P,findW,isCore,WORDS,ALL,TESTN}=E;
const {sylsRaw,stIdx,rdCyr,rdLat}=LESSON.lib(E);
const TH=L.th,PH=L.ph;
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3ti=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
const T3no=(k,arr)=>`<div class="note"><b>${MT(TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en)}.</b>${arr.map(T3p).join("")}</div>`;
const wd=id=>findW(id)||L.rev.find(r=>P(r)===id);                 // слово урока или слово урока 1
const viz=w=>{const sy=sylsRaw(w),s=stIdx(w);return `<span class="sv">${sy.map((x,i)=>i===s?`<b>${fmt(x)}</b>`:`<i>${fmt(x)}</i>`).join("")}</span>`};
// иллюстрации: показываем, только если сцена подключена в LESSON.scenes
const pic=k=>(Array.isArray(L.scenes)?L.scenes.includes(k):L.scenes&&L.scenes[k])?E.img(k):"";
function teor(){
 const lang=S.lang;
 const nW=WORDS.length,nC=WORDS.filter(isCore).length;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+e.min,0);
 const whereRows=TH.whereRows.map(r=>`<tr><th class="wh">${MT(r[0].ru,r[0].uz,r[0].en)}</th><td>${r[1].map(x=>{const w=wd(x.replace(/'/g,""));return `<div class="wv">${viz(w)}${lang==="ru"?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</td></tr>`).join("");
 const ruleRows=TH.ruleRows.map(r=>`<tr><td class="bl">${r[0]}</td><td class="ru">${esc(r[1])}</td><td class="ru">${fmt(r[2]+" "+r[3])}</td></tr>`).join("");
 const WR=["молоко","вода","голова","окно","дорога","собака","весна","река","сестра","яйцо","школа","трава"].map(id=>wd(id));
 const wordRows=WR.map(w=>`<tr><td class="ru">${fmt(w[0])}${isCore(w)?"":`<span class="tr" style="display:inline"> *</span>`}</td><td class="ru">[${fmt(rdCyr(w))}]</td>${lang==="ru"?"":`<td class="la">${esc(rdLat(w))}</td>`}${lang==="ru"?"":`<td>${esc(tl(w))}</td>`}</tr>`).join("");
 const revRows=TH.revRows.map(x=>{const w=wd(x.replace(/'/g,""));return `<tr><td class="ru">${fmt(w[0])}</td><td class="ru">[${fmt(rdCyr(w))}]</td>${lang==="ru"?"":`<td class="la">${esc(rdLat(w))}</td>`}</tr>`}).join("");
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en))}.</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${fmt(t)}</p>`).join("")}</div>`;
 const phr=`<div class="card">${PH.slice(0,6).map(x=>`<p><span class="ru">${fmt(x[0])}</span>${E.trF(x[1],x[2])}</p>`).join("")}</div>`;
 const TEXT=L.text;
 const hd=(a,b,c)=>HD("h2","part",a,b,c);
 return `<h1>${esc(nat("Urgʻu va urgʻusiz unlilar","Stress and weak vowels","Ударение и редукция гласных"))}</h1>
<div class="goal"><b>${esc(nat(TH.titles.goal.uz,TH.titles.goal.en,TH.titles.goal.ru))}.</b> ${MT(TH.goalRu(nW),TH.goalUz(nW),TH.goalEn(nW))}</div>
<div class="goal">${MT(`План на два захода (≈ 105 минут): теория и слова — 25 минут, тренажёр — 10, обязательные упражнения — ${mR} минут, тест — 10. Остальное — по желанию.`,`Ikki marta bajarish rejasi (≈ 105 daqiqa): nazariya va soʻzlar — 25 daqiqa, trenajyor — 10, majburiy mashqlar — ${mR} daqiqa, test — 10. Qolgani — ixtiyoriy.`,`A plan for two sittings (≈ 105 minutes): theory and words — 25 minutes, the trainer — 10, required exercises — ${mR} minutes, the test — 10. The rest is optional.`)}</div>
${E.preface()}
${hd("Часть 1. Ударение","1-qism. Urgʻu","Part 1. Stress")}
${T3ti("stress")}${TH.stressIntro.map(T3p).join("")}
${pic("klass")}${T3ti("where")}<p>${MT(TH.whereIntro.ru,TH.whereIntro.uz,TH.whereIntro.en)}</p>
<div class="card tw"><table class="wt">${whereRows}</table></div>
<p class="hint">${MT("Слог с ударением — крупно и жирно.","Urgʻuli boʻgʻin — yirik va qalin shriftda.","The stressed syllable is big and bold.")}</p>
${T3ti("free")}${TH.free.map(T3p).join("")}
${T3ti("how")}${TH.how.map(T3p).join("")}<p class="hint">${yh(TH.stressnote)}</p>
${T3no("meaning",TH.meaning)}
${hd("Часть 2. Безударные гласные","2-qism. Urgʻusiz unlilar","Part 2. Unstressed vowels")}
${T3ti("weak")}${TH.weak.map(T3p).join("")}${pic("ulica")}
${T3ti("rule")}
<div class="card tw"><table class="lt"><tr>${TH.ruleHead.map(h=>`<th>${MT(h.ru,h.uz,h.en)}</th>`).join("")}</tr>${ruleRows}</table></div>
${TH.ruleNote.map(T3p).join("")}<p class="hint">${MT(TH.ruleWhy.ru,TH.ruleWhy.uz,TH.ruleWhy.en)}</p>
${T3ti("words")}<p>${MT(TH.wordsNote.ru,TH.wordsNote.uz,TH.wordsNote.en)}</p>
<div class="card tw"><table class="wr"><tr><th>${BT("Слово","Soʻz","Word")}</th><th>${BT("Читается","Oʻqiladi","Is read")}</th>${lang==="ru"?"":`<th>${BT("Латиницей","Lotincha","In Latin letters")}</th><th>${BT("Перевод","Tarjima","Translation")}</th>`}</tr>${wordRows}</table></div>
<p class="hint">${MT("Звёздочка — дополнительное слово (читайте и учите по желанию).","Yulduzcha — qoʻshimcha soʻz (xohlasangiz oʻqing va yodlang).","An asterisk marks an extra word (read it; learning is optional).")}</p>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${T3no("write",TH.write)}${pic("kafe")}
${T3ti("rev")}<p>${MT(TH.revIntro.ru,TH.revIntro.uz,TH.revIntro.en)}</p>
<div class="card tw"><table class="wr"><tr><th>${BT("Слово","Soʻz","Word")}</th><th>${BT("Читается","Oʻqiladi","Is read")}</th>${lang==="ru"?"":`<th>${BT("Латиницей","Lotincha","In Latin letters")}</th>`}</tr>${revRows}</table></div>
${T3no("trap",TH.trap)}
<div class="card"><h3 style="margin-top:0">${esc(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${E.trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${pic("semya")}${phr}
${mother}
${hd("Часть 3. Проверьте себя","3-qism. Oʻzingizni tekshiring","Part 3. Check yourself")}
<ul class="check">${TH.chk.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ul>
${T3ti("next")}<ol>${TH.next.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ol>
<div class="note"><b>${esc(nat(TH.titles.kbd.uz,TH.titles.kbd.en,TH.titles.kbd.ru))}.</b> ${MT(TH.kbd.ru,TH.kbd.uz,TH.kbd.en)}</div>
${T3no("nokb",TH.nokb)}
<p>${MT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
}
return teor();
};
