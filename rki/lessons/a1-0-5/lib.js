/* Помощники урока A1-0.5: чтение слов и слогов латиницей (приблизительно) и подсказки словаря. LESSON.lib(E) вызывают теория и генераторы. */
LESSON.lib=function(E){
const {S,P,esc,fmt,norm,nat}=E;
const UZ=S.lang==="uz";
// слоги: согласная + гласная; ударное «о» в узбекском — «oʻ»
const CONS={м:"m",т:"t",л:"l",н:"n",п:"p",р:"r",б:"b",с:"s",к:"k",в:"v",д:"d",з:"z",г:"g",х:"kh",ч:"ch",ж:"zh",ш:"sh"};
const VOWL=(v,st)=>({а:"a",я:"ya",о:st&&UZ?"oʻ":"o",ё:st&&UZ?"yoʻ":"yo",у:UZ?"u":"oo",ю:"yu",э:"e",е:"ye"})[v];
const rdS=(s)=>{const a=[...s];return (CONS[a[0]]||"")+VOWL(a[1],true)};
// слова: чтение латиницей вручную (uz, en); в словах урока все гласные я, ю, ё, э, е — ударные
const RD={"я":["ya","ya"],"это":["e-to","e-to"],"мой":["moʻy","moy"],"моя":["mo-ya","mo-ya"],"эхо":["e-xo","e-kho"],"поэт":["po-et","po-et"],"юмор":["yu-mor","yu-mor"],
 "музей":["mu-zyey","moo-zyey"],"трамвай":["tram-vay","tram-vay"],"ёлка":["yoʻl-ka","yol-ka"],"полёт":["po-lyoʻt","po-lyot"],"чай":["chay","chay"],
 "меню":["mye-nyu","mye-nyu"],"мясо":["mya-so","mya-so"],"яблоко":["ya-blo-ko","ya-blo-ko"]};
const sylsOf=w=>w[5].split("-");
const rdW=w=>RD[P(w)]?RD[P(w)][UZ?0:1]:"";
const lname=l=>S.lang==="uz"?l[4]:l[2];
const lsnd=l=>S.lang==="uz"?l[5]:l[3];
// номер ударного слога: слог со знаком ' или с буквой ё; в односложных — 0
const stIdx=w=>{const sy=sylsOf(w);const i=sy.findIndex(s=>/['ё]/.test(s));return i<0?0:i};
return {rdS,rdW,sylsOf,lname,lsnd,stIdx,RD,CONS};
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
