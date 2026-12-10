/* Теория урока A1-1.1: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,ac,stressify,nat,tl,trF,MT,BT,HD,tabN,img,WORDS,CORESET,HASCORE,isCore,ALL,TESTN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,LANGTIP=L.langtip,EXT=L.extra||{},DLGT=L.dlgT,SITT=L.sitT,TEXTT=L.textT,LL=L.LL||0;
const SITIMG=["klass","semya","gorod","dom"];   // сцены из img/index.json по ситуациям (SIT)
const BUILTIN_SVC=[["Это","Bu","This is"],["Кто?","Kim?","Who?"],["Что?","Nima?","What?"],["Да","Ha","Yes"],["Нет","Yoʻq","No"],["не","emas","not"],["и","va","and"],["а","esa","and / but"]];
function extItem(x){
 if(x==null)return "";
 if(typeof x==="string")return `<p>${fmt(x)}</p>`;
 if(Array.isArray(x))return `<p>${MT(x[0],x[1],x[2])}</p>`;
 if(typeof x==="object"){
  const ru=x.ru!=null?x.ru:(x.t!=null?x.t:"");
  return `<p>${x.h?`<b>${fmt(x.h)}</b> `:""}${MT(ru,x.uz,x.en)}</p>`;
 }
 return "";
}
function extBlock(x){
 if(x==null)return "";
 if(typeof x==="string")return extItem(x);
 if(Array.isArray(x)){
  if(x.length===3&&x.every(i=>typeof i==="string")&&/[А-Яа-я]/.test(x[0])&&!/[А-Яа-я]/.test(x[1]))return extItem(x);
  return x.map(extItem).join("");
 }
 if(typeof x==="object"){
  const parts=[];
  if(x.title||x.h){const t=x.title||x.h;parts.push(typeof t==="object"?HD("h3","",fmt(t.ru||""),t.uz||"",t.en||""):HD("h3","",fmt(t),"",""))}
  if(x.ru!=null&&!Array.isArray(x.items)&&!Array.isArray(x.rows))parts.push(extItem(x));
  const it=x.items||x.rows;if(Array.isArray(it))parts.push(it.map(extItem).join(""));
  return parts.join("");
 }
 return "";
}

const NOTE=(ru,uz,en)=>`<div class="note">${MT(ru,uz,en,h=>stressify(ac(h)))}</div>`;
function svcTable(){
 const rows=(Array.isArray(EXT.svc)&&EXT.svc.length?EXT.svc:BUILTIN_SVC);
 return `<div class="card tw"><table class="words">${rows.map(r=>`<tr><td>${fmt(r[0])}</td><td>${esc(nat(r[1],r[2],r[0]))}</td></tr>`).join("")}</table></div>`;
}
function teor(){
 const ti=(k,ru,uz,en)=>{const t=EXT.titles&&EXT.titles[k];return t?[t.ru,t.uz,t.en]:[ru,uz,en]};
 const H3=(k,ru,uz,en)=>{const t=ti(k,ru,uz,en);return HD("h3","",fmt(t[0]),t[1],t[2])};
 const BTITLE=(k,ru,uz,en)=>{const t=ti(k,ru,uz,en);return `<b>${LL>=1&&S.lang!=="ru"?fmt(t[0])+" · ":""}${fmt(nat(t[1],t[2],t[0]))}.</b> `};
 const tm=x=>x&&x.ru!=null?MT(x.ru,x.uz,x.en):"";
 const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
 const first=HASCORE?WORDS.filter(isCore):WORDS.filter(w=>w[4]===0);
 const grid=`<div class="wg">${first.map(w=>`<div><b>${fmt(w[0])}</b>${S.lang==="ru"?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
 const nCore=HASCORE?CORESET.size:first.length;
 const has=k=>{const v=EXT[k];return Array.isArray(v)?v.length>0:typeof v==="string"?v.length>0:!!(v&&typeof v==="object")};
 const lookT=EXT.look&&EXT.look.ru?`<p>${tm(EXT.look)}</p>${Array.isArray(EXT.look.rows)&&EXT.look.rows.length?`<div class="card tw"><table><tr><th>${BT("Слово","Soʻz","Word")}</th><th>${BT("Вопрос и ответ","Savol va javob","Question and answer")}</th></tr>${EXT.look.rows.map(r=>`<tr><td class="ru">${fmt(r[0])}${trF(r[2],r[3])}</td><td class="ru">${fmt(r[1]).replace(/^(Кто|Что)/,'<span class="mark">$1</span>')}</td></tr>`).join("")}</table></div>`:""}`:"";
 const chkList=has("chk")?EXT.chk:null,nextList=has("next")?EXT.next:null;
 const goalTxt=has("goal")&&EXT.goal.ru?tm(EXT.goal):"";
 const coreN=HASCORE?nat(`Avval ${nCore} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nCore} core words, then the rest (the «${tabN("voc")}» tab).`,`Сначала выучите ${nCore} основных слов, потом остальные (вкладка «${tabN("voc")}»).`):nat(`${WORDS.length} ta soʻzni oʻrganing («${tabN("voc")}» boʻlimi).`,`Learn ${WORDS.length} words (the «${tabN("voc")}» tab).`,`Выучите ${WORDS.length} слов (вкладка «${tabN("voc")}»).`);
 const L=(k)=>EXT.titles&&EXT.titles[k]?HD("h3","",fmt(EXT.titles[k].ru),EXT.titles[k].uz,EXT.titles[k].en):"";
 return `<h1>Это… Кто это? Что это?</h1>
<div class="goal">${BTITLE("goal","","","")}${goalTxt} ${esc(coreN)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
<p>${MT("Основные слова урока. Остальные — во вкладке «"+tabN("voc")+"».","Dars uchun asosiy soʻzlar. Qolganlari — «"+tabN("voc")+"» boʻlimida.","Core words of the lesson. The rest are in the «"+tabN("voc")+"» tab.")}</p>
<div class="card">${grid}</div>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
<p class="hint">${has("stressnote")&&EXT.stressnote.ru?tm(EXT.stressnote):""}</p>
${has("svc")?H3("svc","","","")+svcTable():""}
${has("phon")?`<div class="ext">${H3("phon","","","")}${extBlock(EXT.phon)}</div>`:""}
${HD("h3","","Текст","Matn","Text")}
<div class="card"><h3 style="margin-top:0">${fmt(nat(TEXTT[0],TEXTT[1],TEXT.t))}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${HD("h3","","Одна тема — четыре ситуации","Bir mavzu — toʻrt vaziyat","One topic — four situations")}
<p>${MT("Сначала примеры, правило — во второй части. Слова разные, правило одно: о людях и животных спрашивают «Кто?», обо всём остальном — «Что?».","Avval misollar, qoida — ikkinchi qismda. Soʻzlar boshqa-boshqa, qoida bitta: odamlar va hayvonlar haqida — «Кто?», qolgan hamma narsa haqida — «Что?».","Examples first, the rule is in part 2. The words differ, the rule is the same: people and animals — «Кто?», everything else — «Что?».")}</p>
${SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>${img(SITIMG[i])}`).join("")}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}${HD("h3","","Кто? Что?","Kim? Nima?","Who? What?")}
<div class="card tw"><table><tr><th>${BT("О ком или о чём","Kim yoki nima haqida","About whom or what")}</th><th>${BT("Вопрос","Savol","Question")}</th><th>${BT("Ответ","Javob","Answer")}</th></tr>
<tr><td>${MT("человек или животное","odam yoki hayvon","a person or an animal")}</td><td class="ru"><span class="mark">Кто</span> это?</td><td class="ru">${fmt("Это мама. Это кошка.")}</td></tr>
<tr><td>${MT("всё остальное: вещи, места, еда","qolgan hamma narsa: buyum, joy, ovqat","everything else: things, places, food")}</td><td class="ru"><span class="mark">Что</span> это?</td><td class="ru">${fmt("Это дом. Это вода.")}</td></tr></table></div>
${img("eda")}
<div class="note">${BTITLE("note","","","")}${has("note")&&EXT.note.ru?tm(EXT.note):""}<span style="display:block;margin-top:6px">${MT("Слово «это» не изменяется. В таких предложениях нет слова «есть».","«это» soʻzi oʻzgarmaydi. Bunday gaplarda «есть» soʻzi yoʻq.","The word «это» never changes. There is no word «есть» in such sentences.")}</span></div>
${has("anim")?`<div class="note">${BTITLE("anim","","","")}${extBlock(EXT.anim)}</div>`:""}
${img("zhivotnye")}
${lookT?H3("look","","","")+lookT:""}
${HD("h3","","Да и нет","Ha va yoʻq","Yes and no")}
<div class="card tw"><table><tr><th>${BT("Вопрос","Savol","Question")}</th><th>«Да»</th><th>«Нет»</th></tr>
<tr><td class="ru">${fmt("Это стол?")}</td><td class="ru">${fmt("Да, это стол.")}</td><td class="ru">${fmt("Нет, это")} <span class="mark">не</span> ${fmt("стол. Это окно.")}</td></tr></table></div>
${has("neg")?`<div class="note">${BTITLE("neg","","","")}${extBlock(EXT.neg)}</div>`:""}
${NOTE(`<b>Интонация.</b> В вопросе «Это дом?» голос поднимается на слове «дом». В ответе голос падает: «Да, это дом».`,`<b>Ohang.</b> «Это дом?» savolida ovoz «дом» soʻzida koʻtariladi. Javobda ovoz pasayadi: «Да, это дом».`,`<b>Intonation.</b> In the question «Это дом?» the voice rises on the word «дом». In the answer the voice falls: «Да, это дом».`)}
${has("punct")?`<div class="note">${BTITLE("punct","","","")}${extBlock(EXT.punct)}</div>`:""}
${LANGTIP[S.lang]?`<div class="note">${stressify(ac(LANGTIP[S.lang]))}</div>`:""}
${HD("h2","part","Часть 3. Проверьте себя","3-qism. Oʻzingizni tekshiring","Part 3. Check yourself")}
<ul class="check">${chkList?chkList.map(r=>`<li>${MT(r[0],r[1],r[2])}</li>`).join(""):""}</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>${nextList?nextList.map(r=>`<li>${MT(r[0],r[1],r[2])}</li>`).join(""):""}</ol>
${has("kbd")&&EXT.kbd.ru?`<div class="note">${BTITLE("kbd","","","")}${tm(EXT.kbd)}</div>`:""}
<p>${MT(`Сейчас в уроке: ${WORDS.length} слов, ${ALL.length} упражнений, ${TESTN} вопросов в тесте.`,`Darsda: ${WORDS.length} ta soʻz, ${ALL.length} ta mashq, testda ${TESTN} ta savol.`,`In the lesson: ${WORDS.length} words, ${ALL.length} exercises, ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
}


return teor();
};
