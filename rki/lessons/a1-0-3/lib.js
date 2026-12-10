/* Общие помощники урока A1-0.3: чтение русских букв и слогов латиницей (приблизительно) и подсказки словаря.
   LESSON.lib(E) вызывают теория и генераторы. */
LESSON.lib=function(E){
const {S,P,esc,fmt,norm,nat}=E;
/* латиница: чтение русских букв (приблизительно); ударное «о» для узбекского — «oʻ» */
const LATV={а:"a",б:"b",в:"v",г:"g",д:"d",к:"k",л:"l",м:"m",н:"n",п:"p",р:"r",с:"s",т:"t",и:"i"};
const lat1=(c,st)=>c==="о"?(S.lang==="uz"&&st?"oʻ":"o"):c==="е"?"ye":c==="х"?(S.lang==="uz"?"x":"kh"):c==="у"?(S.lang==="uz"?"u":"oo"):LATV[c];
const rdS=(s,stressed)=>{const a=[...s];let o="";a.forEach((c,i)=>{if(c==="'")return;o+=lat1(c,stressed||a[i+1]==="'")});return o};
const sylsOf=w=>w[5].split("-");
// в конце слова буквы Г, В, Д читаются глухо (подробно — в уроке 0.9): показываем реальное чтение
const FIN={"друг":"druk","плов":"plof","город":"go-rot"};
const rdW=w=>{const p=P(w);if(FIN[p])return FIN[p];const sy=sylsOf(w);return sy.map(s=>rdS(s,sy.length===1)).join("-")};
const lname=l=>S.lang==="uz"?l[4]:l[2];
const lsnd=l=>S.lang==="uz"?l[5]:l[3];
const lib={rdS,rdW,sylsOf,lname,lsnd,lat1,FIN};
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
