/* Общие для урока A1-0.1 помощники: чтение русских букв и слогов латиницей (приблизительно) и подсказки словаря.
   LESSON.lib(E) вызывают теория и генераторы. */
LESSON.lib=function(E){
const {S,P,esc,fmt,norm,nat}=E;
/* латиница: чтение русских букв и слогов (приблизительно); ударное «о» для узбекского — «oʻ» */
const LATV={а:"a",к:"k",м:"m",т:"t"};
const lat1=(c,st)=>c==="о"?(S.lang==="uz"&&st?"oʻ":"o"):c==="е"?"ye":LATV[c];
const rdS=(s,stressed)=>{const a=[...s];let o="";a.forEach((c,i)=>{if(c==="'")return;o+=lat1(c,stressed||a[i+1]==="'")});return o};
const sylsOf=w=>w[5].split("-");
const rdW=w=>{const sy=sylsOf(w);return sy.map(s=>rdS(s,sy.length===1)).join("-")};
const lname=l=>S.lang==="uz"?l[4]:l[2];
const lsnd=l=>S.lang==="uz"?l[5]:l[3];
const lib={rdS,rdW,sylsOf,lname,lsnd,lat1};
return lib;
};
/* словарь: что показывать в строке, карточке и поиске */
(function(){
 const V=LESSON.vocab;
 V.extraTag=true;V.newPer=9;
 const exTr=(E,ru)=>{const x=LESSON.ph.find(p=>p[0]===ru);return x?(E.S.lang==="uz"?x[1]:E.S.lang==="en"?x[2]:""):""};
 V.tags=(w,E)=>`<span class="tag">${E.esc(LESSON.lib(E).rdW(w))}</span>`;
 V.search=(w,E)=>[LESSON.lib(E).rdW(w)];
 V.example=(w,E)=>`${E.fmt(w[5])}${w[6]?` · ${E.fmt(w[6])}`:""}${exTr(E,w[6]||"")?`<span class="tr">${E.esc(exTr(E,w[6]||""))}</span>`:""}`;
 V.card=(w,E)=>{const lib=LESSON.lib(E);return `<p class="tag-line"><span class="tag">${E.esc(lib.rdW(w))}</span> <span class="tag">${E.fmt(w[5])}</span> <span class="tag">${E.esc(E.sitN(w[3]))}</span></p>${w[6]?`<p class="ru">${E.fmt(w[6])}</p>${exTr(E,w[6])?`<p class="tr" style="display:block">${E.esc(exTr(E,w[6]))}</p>`:""}`:""}`};
})();
