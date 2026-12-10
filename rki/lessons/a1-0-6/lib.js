/* Общие помощники урока A1-0.6: слоги, ударный слог, чтение слов по правилам редукции, латинская запись. LESSON.lib(E) вызывают теория и генераторы. */
LESSON.lib=function(E){
const {S,esc,fmt,plain}=E;
const sylsRaw=w=>w[5].split("-");                           // слоги со знаком ударения
const syls=w=>sylsRaw(w).map(plain);                        // слоги без знака
const stIdx=w=>sylsRaw(w).findIndex(s=>/'/.test(s));        // номер ударного слога (с нуля); -1 — знака нет
const P=w=>plain(w[0]).toLowerCase();
const RD=w=>LESSON.rd[P(w)];
const rdCyr=w=>RD(w)?RD(w).c:"";
const rdLat=w=>RD(w)?(S.lang==="uz"?RD(w).u:RD(w).e):"";
// чтение слова по правилам урока (проверка таблицы LESSON.rd и источник «неверных чтений» в заданиях): о → а, е и я → и без ударения; я в начале слова → йи
const VOW="аеёиоуэюя";
const reduceCh=(ch,first)=>ch==="о"?"а":ch==="е"?"и":ch==="я"?(first?"йи":"и"):ch;
const readWith=(w,stress)=>{                                 // stress — номер ударного слога
 const sy=syls(w);let out="";
 sy.forEach((s,i)=>{
  let t="";const a=[...s];
  a.forEach((ch,k)=>{
   if(VOW.includes(ch)){
    if(i===stress){t+=ch+"'"}
    else t+=reduceCh(ch,i===0&&k===0)
   }else t+=ch;
  });
  out+=t;
 });
 return out;
};
const readOk=w=>readWith(w,stIdx(w));                        // верное чтение
const readAsWritten=w=>{const sy=syls(w),s=stIdx(w);return sy.map((t,i)=>i===s?t.replace(/[аеёиоуэюя]/,m=>m+"'"):t).join("")};
const lib={sylsRaw,syls,stIdx,P,rdCyr,rdLat,readWith,readOk,readAsWritten};
return lib;
};
/* словарь: что показывать в строке, карточке и поиске */
(function(){
 const V=LESSON.vocab;
 V.extraTag=true;V.newPer=9;
 const exTr=(E,ru)=>{const x=LESSON.ph.find(p=>p[0]===ru);return x?(E.S.lang==="uz"?x[1]:E.S.lang==="en"?x[2]:""):""};
 const rl=(w,E)=>LESSON.lib(E).rdLat(w)||"";
 V.tags=(w,E)=>`<span class="tag">${E.esc(rl(w,E))}</span>`;
 V.search=(w,E)=>[rl(w,E)];
 V.example=(w,E)=>`${E.fmt(w[5])}${w[6]?` · ${E.fmt(w[6])}`:""}${exTr(E,w[6]||"")?`<span class="tr">${E.esc(exTr(E,w[6]||""))}</span>`:""}`;
 V.card=(w,E)=>`<p class="tag-line"><span class="tag">${E.esc(rl(w,E))}</span> <span class="tag">${E.fmt(w[5])}</span> <span class="tag">${E.esc(E.sitN(w[3]))}</span></p>${w[6]?`<p class="ru">${E.fmt(w[6])}</p>${exTr(E,w[6])?`<p class="tr" style="display:block">${E.esc(exTr(E,w[6]))}</p>`:""}`:""}`;
})();
