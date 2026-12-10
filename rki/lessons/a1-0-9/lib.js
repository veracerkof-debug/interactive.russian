/* Общие помощники урока A1-0.9: чтение слогов и слов латиницей (приблизительно), пары звонких и глухих. */
LESSON.lib=function(E){
const {S,P,esc,fmt,norm,nat}=E;
const UZ=S.lang==="uz";
const CV={т:"t",н:"n",л:"l",д:"d",р:"r",п:"p",с:"s",м:"m",к:"k",в:"v",б:"b",г:"g",ч:"ch",ж:"zh",ш:"sh",з:"z",ф:"f",х:"kh"};
const VW={а:"a",о:"o",у:UZ?"u":"oo",э:"e",и:"i",я:"ya",ё:"yo",ю:"yu",е:"ye"};
/* чтение слога: ударное «о» и «ё» для узбекского — «oʻ», «yoʻ» (как в уроках 0.5–0.7) */
const rdS=(s,stressed)=>[...s].map(c=>c==="'"?"":c==="о"&&UZ&&stressed?"oʻ":c==="ё"&&UZ&&stressed?"yoʻ":(CV[c]||VW[c]||c)).join("");
/* чтение слов [uz, en]: так, как слышим (оглушение, редукция по уроку A1-0.6); y после согласной — мягкость или [й] */
const RD={"друг":["druk","drook"],"год":["goʻt","got"],"сказка":["ska-ska","ska-ska"],"хлеб":["khlyep","khlyep"],
"завтрак":["zaf-trak","zaf-trak"],"ложка":["loʻsh-ka","losh-ka"],"нож":["noʻsh","nosh"],"зуб":["zup","zoop"],"глаз":["glas","glas"],
"сад":["sat","sat"],"лодка":["loʻt-ka","lot-ka"],"подъезд":["pad-yest","pad-yest"],"въезд":["v-yest","v-yest"],"объект":["ab-yekt","ab-yekt"],"объём":["ab-yoʻm","ab-yom"]};
const sylsOf=w=>w[5].split("-");
const rdP=p=>(RD[p]||[p,p])[UZ?0:1];
const rdW=w=>rdP(P(w));
/* пары: звонкая → глухая */
const PAIR=[["б","п"],["в","ф"],["г","к"],["д","т"],["ж","ш"],["з","с"]];
const lib={rdS,rdW,rdP,sylsOf,RD,PAIR};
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
