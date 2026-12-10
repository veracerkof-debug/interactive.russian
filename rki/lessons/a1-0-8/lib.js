/* Общие помощники урока A1-0.8: чтение слогов и слов латиницей (приблизительно): ï = [ы], ′ = мягкий знак.
   Буква И после Ж, Ш, Ц читается [ы] (параметр zv: "ы" — верно, "и" и "е" — типичные ошибки для вариантов ответа). */
LESSON.lib=function(E){
const {S,P,esc,fmt,norm,nat}=E;
const CV={т:"t",н:"n",л:"l",д:"d",р:"r",п:"p",с:"s",м:"m",к:"k",в:"v",б:"b",г:"g",ч:"ch",ж:"zh",ш:"sh",ц:"ts",ф:"f",з:"z",х:"kh",щ:"shch",й:"y"};
const VW={а:"a",о:"o",у:"u",э:"e",и:"i",ы:"ï",я:"ya",ё:"yo",ю:"yu",е:"ye"};
const HARD3="жшц";
/* чтение слога: ударное «о» для узбекского — «oʻ»; «у» для английского — «oo»; безударное «о» — «a» (урок A1-0.6) */
const rdS=(s,stressed,zv)=>{const a=[...s];let o="",prev="";
 a.forEach(c=>{
  if(c==="'")return;
  if(c==="ь")o+="′";
  else if(c==="и"&&HARD3.includes(prev))o+=(zv==="и"?"i":zv==="е"?"e":"ï");
  else if(c==="о")o+=(stressed?(S.lang==="uz"?"oʻ":"o"):"a");
  else if(c==="у")o+=(S.lang==="uz"?"u":"oo");
  else o+=(CV[c]||VW[c]||c);
  prev=c;
 });
 return o};
const sylsOf=w=>w[5].split("-");
const rdWv=(w,zv)=>{const sy=sylsOf(w);return sy.map(s=>rdS(s,s.includes("'")||sy.length===1,zv)).join("-")};
/* слова-пары вне словаря: [uz, en] */
const PD={"быть":["bït′","bït′"],"бить":["bit′","bit′"],"был":["bïl","bïl"],"бил":["bil","bil"],"мило":["mi-la","mi-la"]};
const rdW=w=>rdWv(w);
const rdP=p=>{const w=E.WORDS.find(x=>P(x)===p);return w?rdWv(w):PD[p][S.lang==="uz"?0:1]};
const lib={rdS,rdW,rdWv,rdP,sylsOf,PD};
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
