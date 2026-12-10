/* Общие помощники урока A1-0.7: чтение слогов и слов латиницей (приблизительно: soft = y после согласной, ′ = мягкий знак). */
LESSON.lib=function(E){
const {S,P,esc,fmt,norm,nat}=E;
const CV={т:"t",н:"n",л:"l",д:"d",р:"r",п:"p",с:"s",м:"m",к:"k",в:"v",б:"b",г:"g",ч:"ch",ж:"zh",ш:"sh"};
const VW={а:"a",о:"o",у:"u",э:"e",и:"i",я:"ya",ё:"yo",ю:"yu",е:"ye"};
/* чтение слога: ударное «о» и «ё» для узбекского — «oʻ», «yoʻ»; «у» для английского — «oo» (как в уроках 0.2–0.5) */
const rdS=(s,stressed)=>[...s].map(c=>c==="'"?"":c==="ь"?"′":c==="о"&&S.lang==="uz"&&stressed?"oʻ":c==="ё"&&S.lang==="uz"&&stressed?"yoʻ":c==="у"&&S.lang!=="uz"?"oo":(CV[c]||VW[c]||c)).join("");
/* чтение слов: [uz, en] — с учётом редукции из урока A1-0.6 (безударные о → а, е → и); ′ — мягкий знак (согласная перед ним мягкая) */
const RD={"день":["dyen′","dyen′"],"пять":["pyat′","pyat′"],"семь":["syem′","syem′"],"восемь":["voʻ-sim′","vo-sim′"],
"мать":["mat′","mat′"],"дочь":["doʻch′","doch′"],"брат":["brat","brat"],"мальчик":["mal′-chik","mal′-chik"],
"учитель":["u-chi-til′","oo-chi-til′"],"словарь":["sla-var′","sla-var′"],"письмо":["pis′-moʻ","pis′-mo"],
"угол":["u-gal","oo-gal"],"уголь":["u-gal′","oo-gal′"],"соль":["soʻl′","sol′"],"лук":["luk","look"],
"вес":["vyes","vyes"],"весь":["vyes′","vyes′"],"люк":["lyuk","lyuk"]};
const sylsOf=w=>w[5].split("-");
const rdP=p=>(RD[p]||[p,p])[S.lang==="uz"?0:1];
const rdW=w=>rdP(P(w));
const lib={rdS,rdW,rdP,sylsOf,RD};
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
