/* Общие помощники урока A1-0.10: чтение слов латиницей (по правилам модуля A1-0), слоги и ударение, пары звонких и глухих, мелодия ИК-1/2/3, накопленные слова уроков 0.1–0.9. */
LESSON.lib=function(E){
const {S,P,esc,fmt,norm,nat}=E;
const UZ=S.lang==="uz";
/* чтение слов: латиница для английского; для узбекского выводится из неё: ударное «о» — «oʻ» (в английской записи «o» стоит только на месте ударного о или ё), «oo» (у) — «u». ′ — мягкость; ï — [ы] */
const RDE={"мама":"ma-ma","кот":"kot","тема":"tye-ma","комета":"ka-mye-ta","какао":"ka-ka-o","рука":"roo-ka","нос":"nos","ухо":"oo-kha","урок":"oo-rok","утро":"oo-tra","метро":"mit-ro","ресторан":"ris-ta-ran","ветер":"vye-tir","сок":"sok","папа":"pa-pa","брат":"brat","друг":"drook","город":"go-rat","дом":"dom","билет":"bi-lyet","банк":"bank","плов":"plof","молоко":"ma-la-ko","школа":"shko-la","час":"chas","ручка":"rooch-ka","фото":"fo-ta","зоопарк":"za-a-park","плащ":"plashch","зима":"zi-ma","жара":"zha-ra","жук":"zhook","борщ":"borshch","чашка":"chash-ka","фрукт":"frookt","огурец":"a-goo-ryets","шапка":"shap-ka","поэт":"pa-et","музей":"moo-zyey","трамвай":"tram-vay","ёлка":"yol-ka","полёт":"pa-lyot","чай":"chay","меню":"mi-nyu","мясо":"mya-sa","яблоко":"ya-bla-ka","вода":"va-da","яйцо":"yiy-tso","улица":"oo-li-tsa","дорога":"da-ro-ga","собака":"sa-ba-ka","трава":"tra-va","река":"ri-ka","весна":"vis-na","окно":"ak-no","голова":"ga-la-va","сестра":"sis-tra","день":"dyen′","мать":"mat′","дочь":"doch′","мальчик":"mal′-chik","учитель":"oo-chi-til′","словарь":"sla-var′","письмо":"pis′-mo","угол":"oo-gal","уголь":"oo-gal′","соль":"sol′","лук":"look","сын":"sïn","сыр":"sïr","рыба":"rï-ba","ужин":"oo-zhïn","машина":"ma-shï-na","цирк":"tsïrk","лыжи":"lï-zhï","дым":"dïm","крыша":"krï-sha","цифра":"tsï-fra","жираф":"zhï-raf","мыло":"mï-la","год":"got","сказка":"ska-ska","хлеб":"khlyep","завтрак":"zaf-trak","ложка":"losh-ka","нож":"nosh","зуб":"zoop","глаз":"glas","сад":"sat","лодка":"lot-ka","подъезд":"pad-yest","въезд":"v-yest","объект":"ab-yekt","объём":"ab-yom","что":"shto","где":"gdye","здесь":"zdyes′","вопрос":"va-pros","ответ":"at-vyet","хорошо":"kha-ra-sho","слово":"slo-va","буква":"boo-kva","обед":"a-byet","щи":"shchi","цветок":"tsvi-tok","дерево":"dye-ri-va","ёж":"yosh","кто":"kto","там":"tam","это":"e-ta","да":"da","нет":"nyet","вот":"vot","он":"on","она":"a-na","и":"i","как":"kak","так":"tak","пять":"pyat′","семь":"syem′","восемь":"vo-sim′"};
const toUz=s=>s.replace(/oo/g,"u").replace(/o/g,"oʻ");
const rdP=p=>{const e=RDE[p];return e===undefined?p:(UZ?toUz(e):e)};
const rdW=w=>rdP(P(w));
const sylsOf=w=>w[5].split("-");
/* накопленные слова уроков A1-0.1–0.9: [слово со знаком ударения, uz, en] — только существительные и подобные слова, которые можно переводить */
/* какао не включено: в уроках 0.1, 0.2, 0.6 ударение дано на 2-м слоге, словари дают какао́ (на последнем) — расхождение, пока не исправлены те уроки, слово здесь не используется */
const OLD=[
["ма'ма","ona (oyi)","mum (mom)"],
["кот","mushuk","cat"],
["те'ма","mavzu","topic"],
["коме'та","kometa","comet"],
["рука'","qoʻl","hand, arm"],
["нос","burun","nose"],
["у'хо","quloq","ear"],
["уро'к","dars","lesson"],
["у'тро","ertalab","morning"],
["метро'","metro","metro, subway"],
["рестора'н","restoran","restaurant"],
["ве'тер","shamol","wind"],
["сок","sharbat (meva sharbati)","juice"],
["па'па","dada (ota)","dad"],
["брат","aka yoki uka","brother"],
["друг","doʻst (erkak)","friend (male)"],
["го'род","shahar","city, town"],
["дом","uy","house, home"],
["биле'т","bilet (chipta)","ticket"],
["банк","bank","bank"],
["плов","palov (osh)","plov (rice dish)"],
["молоко'","sut","milk"],
["шко'ла","maktab","school"],
["час","soat (60 daqiqa)","hour (60 minutes)"],
["ру'чка","ruchka","pen"],
["фо'то","fotosurat","photo"],
["зоопа'рк","hayvonot bogʻi","zoo"],
["плащ","plash (yomgʻirdan himoya kiyimi)","raincoat"],
["зима'","qish","winter"],
["жара'","jazirama issiq","hot weather, heat"],
["жук","qoʻngʻiz","beetle"],
["борщ","borsh (lavlagili shoʻrva)","borscht (beetroot soup)"],
["ча'шка","piyola","cup"],
["фрукт","meva","fruit"],
["огуре'ц","bodring","cucumber"],
["ша'пка","qalpoq","hat"],
["поэ'т","shoir","poet"],
["музе'й","muzey","museum"],
["трамва'й","tramvay","tram"],
["ёлка","archa (yolka)","fir tree, New Year tree"],
["полёт","parvoz","flight"],
["чай","choy","tea"],
["меню'","menyu","menu"],
["мя'со","goʻsht","meat"],
["я'блоко","olma","apple"],
["вода'","suv","water"],
["яйцо'","tuxum","egg"],
["у'лица","koʻcha","street"],
["дорога'","yoʻl","road"],
["соба'ка","it","dog"],
["трава'","oʻt","grass"],
["река'","daryo","river"],
["весна'","bahor","spring (the season)"],
["окно'","deraza","window"],
["голова'","bosh","head"],
["сестра'","opa yoki singil","sister"],
["день","kun","day"],
["мать","ona","mother"],
["дочь","qiz (farzand)","daughter"],
["ма'льчик","oʻgʻil bola","boy"],
["учи'тель","oʻqituvchi","teacher"],
["слова'рь","lugʻat","dictionary"],
["письмо'","xat","letter (a message)"],
["у'гол","burchak","corner"],
["у'голь","koʻmir","coal"],
["соль","tuz","salt"],
["лук","piyoz","onion"],
["сын","oʻgʻil (farzand)","son"],
["сыр","pishloq","cheese"],
["ры'ба","baliq","fish"],
["у'жин","kechki ovqat","dinner"],
["маши'на","mashina","car"],
["цирк","sirk","circus"],
["лы'жи","changʻi","skis"],
["дым","tutun","smoke"],
["кры'ша","tom","roof"],
["ци'фра","raqam","digit"],
["жира'ф","jirafa","giraffe"],
["мы'ло","sovun","soap"],
["год","yil","year"],
["ска'зка","ertak","fairy tale"],
["хлеб","non","bread"],
["за'втрак","nonushta","breakfast"],
["ло'жка","qoshiq","spoon"],
["нож","pichoq","knife"],
["зуб","tish","tooth"],
["глаз","koʻz","eye"],
["сад","bogʻ","garden"],
["ло'дка","qayiq","boat"],
["подъе'зд","podyezd (uyning kirish qismi)","entrance (of a block of flats)"],
["въезд","kirish (transport uchun)","way in (for vehicles)"],
["объе'кт","obyekt","site, facility, object"],
["объём","hajm","volume (amount)"]
];
const plainW=s=>s.replace(/'/g,"");
const VOWS="аеёиоуыэюя";
/* слоги и ударение по записи со знаком ударения: число слогов = число гласных; ударный слог — со знаком или ё (одна гласная — ударная) */
const nSyl=s=>[...plainW(s)].filter(c=>VOWS.includes(c)).length;
const stNo=s=>{let n=0,k=0;const a=[...s];for(let i=0;i<a.length;i++){const c=a[i];if(c==="'"){return n}if(VOWS.includes(c)){n++;if(c==="ё")k=n}}return k||1};
/* пары: звонкая → глухая */
const PAIR=[["б","п"],["в","ф"],["г","к"],["д","т"],["ж","ш"],["з","с"]];
const ALPHA="А Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я".split(" ");
const KIND={А:1,Е:1,Ё:1,И:1,О:1,У:1,Ы:1,Э:1,Ю:1,Я:1,Ъ:3,Ь:3};ALPHA.forEach(c=>{if(!KIND[c])KIND[c]=2});
/* мелодия: рисунок голоса (SVG). kind 1, 2, 3; syl — слоги; peak — номер слога с пиком (с нуля); низ/верх задаёт высота */
const melody=(kind,syl,peak,label)=>{
 const W=Math.max(150,syl.length*62+20),H=96,x0=34,dx=(W-2*x0)/Math.max(1,syl.length-1);
 /* высоты (0 — верх, 1 — низ) для трёх моделей */
 const lo=0.78,mid=0.5,hi=0.12;
 const pts=syl.map((s,i)=>{let y;
  if(kind===1){y=i<peak?mid:lo}                     /* ИК-1: ровно, на ударном слоге голос падает вниз */
  else if(kind===2){y=i<peak?mid:i===peak?hi:lo}    /* ИК-2: высокий пик на слове с вопросом, потом вниз */
  else{y=i<peak?lo:i===peak?hi:mid}                 /* ИК-3: подъём на ударном слоге, потом немного вниз */
  return [x0+i*dx,12+y*52]});
 const line=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
 const dots=pts.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i===peak?5:3.5}" fill="currentColor"/>`).join("");
 const txt=syl.map((s,i)=>`<text x="${pts[i][0].toFixed(1)}" y="88" text-anchor="middle" font-size="15" font-weight="${i===peak?700:400}" fill="currentColor" font-family="Georgia,serif">${esc(s)}</text>`).join("");
 const arrow=kind===3?"↗":"↘";
 return `<svg class="mel" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${esc(label)}"><path d="${line}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>${dots}${txt}<text x="${W-10}" y="16" text-anchor="end" font-size="16" fill="currentColor">${arrow}</text></svg>`};
const lib={rdW,rdP,sylsOf,RDE,OLD,PAIR,ALPHA,KIND,melody,nSyl,stNo,plainW,VOWS};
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
