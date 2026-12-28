/* Генераторы урока A1-8.3 «Вчера, давно, уже, ещё» (модуль A1-8 «Было»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — формы, которые ученик видел в уроке (был/была/были, раз/раза, уже/ещё не, давно/недавно); родительный, дательный, творительный не берутся.
   Герои — по базе docs/rki-geroi: Алишер (12) и Анна (15) не ходят в университет и не работают; в Ташкент ездят герои Самарканда; Кейт и Мария — в Ташкенте.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются.
   Ступень Л2: инструкции — по-русски из известных слов + перевод (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const ins2=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// герои: [имя, род (m / f / p — несколько), группа для подбора мест: a — взрослые, k — школьники, x — не герой (мы)]
const HER=[["Нодира","f","a"],["Ахмад","m","a"],["Алишер","m","k"],["Анна","f","k"],["Кейт","f","a"],["Мария","f","a"],["Кейт и Мария","p","a"],["Ахмад и Нодира","p","a"],["Нодира и Алишер","p","a"],["Он","m","x"],["Она","f","x"],["Они","p","x"],["Мы","p","x"]];
const HS=["Нодира","Ахмад","Алишер","Анна","Кейт","Мария"];            // отдельные герои (для заданий «кто был где»)
const PLACES=[["в парке","a k"],["в музее","a k"],["в библиотеке","a k"],["в школе","k"],["в университете","a"],["дома","a k"]];
// глаголы: [он, она, они, инфинитив, дополнение, кто может]; k — школьники, a — взрослые, x — «он/она/они/мы»
const VB=[["читал","читала","читали","читать","дома","a k x"],["гулял","гуляла","гуляли","гулять","в парке","a k x"],["отдыхал","отдыхала","отдыхали","отдыхать","дома","a k x"],["обедал","обедала","обедали","обедать","дома","a k x"],["ходил","ходила","ходили","ходить","в парк","a k x"],["рисовал","рисовала","рисовали","рисовать","дома","a k x"],["работал","работала","работали","работать","в пятницу","kate x"]];
const KATE=["Кейт","Он","Она","Они","Мы"];
const okV=(v,h)=>{const g=v[5];if(g==="kate x")return KATE.includes(h[0]);return g.split(" ").includes(h[2])};
const WAS=[["был","была","были"]];
const form=(h,v)=>v[h[1]==="m"?0:h[1]==="f"?1:2];
const wasF=h=>WAS[0][h[1]==="m"?0:h[1]==="f"?1:2];
// день: [им. п., после «в», был/была/было, номер 1–7]
const DAYS=[["понедельник","в понедельник","был",1],["вторник","во вторник","был",2],["среда","в среду","была",3],["четверг","в четверг","был",4],["пятница","в пятницу","была",5],["суббота","в субботу","была",6],["воскресенье","в воскресенье","было",7]];
const NUMW={1:"один",2:"два",3:"три",4:"четыре",5:"пять",6:"шесть",7:"семь",8:"восемь",9:"девять",10:"десять"};
const hf=n=>n===1?"час":n<=4?"часа":"часов";
const yf=n=>{const a=n%10,b=n%100;return (a===1&&b!==11)?"год":(a>=2&&a<=4&&(b<10||b>=20))?"года":"лет"};
const rf=n=>{const a=n%10,b=n%100;return (a>=2&&a<=4&&(b<10||b>=20))?"раза":"раз"};
const RZ=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,20];
const YRS=[5,6,7,8,9,10,11,12,13,14,15,20];
const STRS=["давно'","неда'вно","ра'ньше","наза'д","уже'","была'","бы'ли","бы'ло","чита'л","ходи'ла","рисова'л","гуля'ла","рабо'тал","отдыха'л","обе'дал","ра'за","вчера'"];
const whyR=n=>Y(`${n} → ${rf(n)} (1 → раз; 2–4 → раза; 5–20 → раз).`,`${n} → ${rf(n)} (1 → раз; 2–4 → раза; 5–20 → раз).`,`${n} → ${rf(n)} (1 → раз; 2–4 → раза; 5–20 → раз).`);
const whyForm=(h,v)=>Y(`${h[0]} — ${h[1]==="m"?"он":h[1]==="f"?"она":"они"}: ${v[3]} → ${form(h,v)} (-ть → -л / -ла / -ло / -ли).`,`${h[0]} — ${h[1]==="m"?"он (erkak)":h[1]==="f"?"она (ayol)":"они (ular)"}: ${v[3]} → ${form(h,v)} (-ть → -л / -ла / -ло / -ли).`,`${h[0]} — ${h[1]==="m"?"он (a man or boy)":h[1]==="f"?"она (a woman or girl)":"они (several people)"}: ${v[3]} → ${form(h,v)} (-ть → -л / -ла / -ло / -ли).`);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const insF=ins2("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
 const insW=ins2("Вы'берите сло'во.","Soʻzni tanlang.","Choose the word.");
 const insUE=ins2("Вы'берите: уже' и'ли ещё не. Расписа'ние: кто — глаго'л — день.","Tanlang: «уже'» yoki «ещё не». Jadval: kim — nima qilish — qaysi kun.","Choose: «уже'» or «ещё не». The schedule: who — what to do — which day.");
 const insV=ins2("Напиши'те сло'во в ну'жной фо'рме.","Soʻzni kerakli shaklda yozing.","Write the word in the right form.");
 const pick=(arr,i)=>i===undefined?pk(arr):arr[i%arr.length];
 const heroV=(i)=>{let h,v,k=0;do{h=i===undefined||k>0?pk(HER):HER[i%HER.length];v=i===undefined||k>0?pk(VB):VB[(i*3+Math.floor(i/HER.length))%VB.length];k++}while(!okV(v,h)&&k<80);return [h,v]};
 // --- давно / недавно
 B.nd=(i)=>{const k=i===undefined?pk(["v","h","y","y"]):["v","h","y","y","h","y","h","y","y","h"][i%10];let when,ans,why;
  if(k==="v"){when="Вчера";ans="недавно";why=Y("Вчера — это недавно.","Вчера — bu yaqinda.","Yesterday is recent.")}
  else if(k==="h"){const n=i===undefined?pk([1,2,3,4,5,6,7,8,9,10]):[1,2,3,4,5,6,8,9,10,7][(i*3+1)%10];when=`${n} ${hf(n)} назад`;ans="недавно";why=Y(`${when} — это недавно (часы).`,`${when} — bu yaqinda (soatlar).`,`${when} — recently (hours).`)}
  else{const n=i===undefined?pk(YRS):YRS[(i*5+2)%YRS.length];when=`${n} ${yf(n)} назад`;ans="давно";why=Y(`${when} — это давно (годы).`,`${when} — bu ancha oldin (yillar).`,`${when} — a long time ago (years).`)}
  const m=mk(["давно","недавно"],ans);
  return {t:"choice",q:[insW,`${when} — это … .`],o:m.o,a:m.a,ns:1,why}};
 // --- уже / ещё не: расписание (день дела раньше или позже сегодняшнего дня), подлежащее — человек, глагол — действие
 B.ue=(i)=>{let t,e,h,v,k=0;do{t=i===undefined||k>0?pk(DAYS):DAYS[i%7];e=i===undefined||k>0?pk(DAYS):DAYS[(i*3+2+Math.floor(i/7))%7];
   const hv=heroV(k>0||i===undefined?undefined:i+k);h=hv[0];v=hv[1];k++}while((e[3]===t[3]||Math.abs(e[3]-t[3])>3||h[2]==="x")&&k<300);
  const cm=v[3]==="работать"?"":" "+v[4];const early=e[3]<t[3];const m=mk(["уже","ещё не"],early?"уже":"ещё не");
  return {t:"choice",q:[insUE,`Сегодня ${t[0]}. ${h[0]}: ${v[3]}${cm} — ${e[0]}. ${h[0]} … ${form(h,v)}${cm}.`],o:m.o,a:m.a,ns:1,
   why:early?Y(`${e[0]} — раньше, чем ${t[0]}: уже.`,`${e[0]} — ${t[0]} dan oldin: «уже».`,`${e[0]} is before ${t[0]}: «уже».`):Y(`${e[0]} — позже, чем ${t[0]}: ещё не.`,`${e[0]} — ${t[0]} dan keyin: «ещё не».`,`${e[0]} is after ${t[0]}: «ещё не».`)}};
 // --- форма по подлежащему: читал / читала / читали
 B.sf=(i)=>{const [h,v]=heroV(i);const m=mk([v[0],v[1],v[2]],form(h,v));
  return {t:"choice",q:[insF,`${h[0]} … ${v[4]}.`],o:m.o,a:m.a,ns:1,why:whyForm(h,v)}};
 // --- был / была / было / были
 B.bw=(kind,i)=>{const k=kind||pk(["p","d","d","q"]);
  if(k==="p"){let h,pl,c=0;do{h=pick(HER,i);pl=i===undefined||c>0?pk(PLACES):PLACES[(i*2+c)%PLACES.length];c++}while(!pl[1].split(" ").includes(h[2]==="x"?"a":h[2])&&c<60);
   const m=mk(["был","была","были"],wasF(h));
   return {t:"choice",q:[insF,`${h[0]} … ${pl[0]}.`],o:m.o,a:m.a,ns:1,why:Y(`${h[0]} — ${h[1]==="m"?"он":h[1]==="f"?"она":"они"}: ${wasF(h)}.`,`${h[0]} — ${h[1]==="m"?"он (erkak)":h[1]==="f"?"она (ayol)":"они (ular)"}: ${wasF(h)}.`,`${h[0]} — ${h[1]==="m"?"он (a man or boy)":h[1]==="f"?"она (a woman or girl)":"они (several people)"}: ${wasF(h)}.`)}}
  if(k==="d"){const d=pick(DAYS,i);const m=mk(["был","была","было"],d[2]);
   return {t:"choice",q:[insF,`Вчера … ${d[0]}.`],o:m.o,a:m.a,ns:1,why:Y(`${d[0]} → ${d[2]} (понедельник, вторник, четверг — был; среда, пятница, суббота — была; воскресенье — было).`,`${d[0]} → ${d[2]} (понедельник, вторник, четверг — был; среда, пятница, суббота — была; воскресенье — было).`,`${d[0]} → ${d[2]} (понедельник, вторник, четверг — был; среда, пятница, суббота — была; воскресенье — было).`)}}
  const x=i===undefined?pk([0,1]):i%2;const m=mk(["был","была","было"],x?"было":"был");
  return {t:"choice",q:[insF,x?"Какое число … вчера?":"Какой день … вчера?"],o:m.o,a:m.a,ns:1,why:x?Y("«Число» — как «оно»: было.","«Число» — «оно» kabi: было.","«Число» is like «оно»: было."):Y("«День» — как «он»: был.","«День» — «он» kabi: был.","«День» is like «он»: был.")}};
 // --- раз / раза
 B.rz=(i)=>{const n=i===undefined?pk(RZ):RZ[(i*3+1)%RZ.length];const h=i===undefined?pk(HS):HS[i%HS.length];const hh=HER.find(x=>x[0]===h);const m=mk(["раз","раза"],rf(n));
  const pl=i===undefined?pk(["там","в парке","в музее"]):["там","в парке","в музее"][i%3];
  return {t:"choice",q:[insW,`${h} ${wasF(hh)} ${pl} ${n} … .`],o:m.o,a:m.a,ns:1,why:whyR(n)}};
 // --- впиши форму (ввод): kind "h" — час/год назад, "v" — глагол из инфинитива, "r" — раз / раза
 B.vf=(kind,i)=>{const k=kind||pk(["h","v","r"]);
  if(k==="h"){const y=i===undefined?pk([0,1]):i%2;if(y){const n=i===undefined?pk(YRS):YRS[(i*3)%YRS.length];return {t:"type",q:[insV,`${n} … назад (год)`],a:[yf(n)],ns:1,why:Y(`${n} → ${yf(n)} (1 → год; 2–4 → года; 5+ → лет).`,`${n} → ${yf(n)} (1 → год; 2–4 → года; 5+ → лет).`,`${n} → ${yf(n)} (1 → год; 2–4 → года; 5+ → лет).`)}}
   const n=i===undefined?pk([1,2,3,4,5,6,7,8,9,10,11,12]):[1,2,3,4,5,6,7,8,9,10,11,12][(i*5)%12];return {t:"type",q:[insV,`${n} … назад (час)`],a:[hf(n)],ns:1,why:Y(`${n} → ${hf(n)} (1 → час; 2–4 → часа; 5–12 → часов).`,`${n} → ${hf(n)} (1 → час; 2–4 → часа; 5–12 → часов).`,`${n} → ${hf(n)} (1 → час; 2–4 → часа; 5–12 → часов).`)}}
  if(k==="v"){const [h,v]=heroV(i);return {t:"type",q:[insV,`${h[0]} … (${v[3]}) ${v[4]}.`],a:[form(h,v)],ns:1,why:whyForm(h,v)}}
  const n=i===undefined?pk(RZ):RZ[(i*3+2)%RZ.length];const h=i===undefined?pk(HS):HS[i%HS.length];const hh=HER.find(x=>x[0]===h);
  return {t:"type",q:[insV,`${h} ${wasF(hh)} там ${n} … .`],a:[rf(n)],ns:1,why:whyR(n)}};
 // --- порядок слов
 const ordQ=ins2("Соста'вьте предложе'ние. Пе'рвое сло'во — с большо'й бу'квы.","Soʻzlardan gap tuzing. Birinchi soʻz — bosh harf bilan.","Make a sentence. The first word has a capital letter.");
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3,4]);
  if(k===0){const d=pk(DAYS);return {t:"order",q:ordQ,w:["Вчера",d[2],d[0]],a:[`Вчера ${d[2]} ${d[0]}`],end:".",why:Y(`Порядок: Вчера + ${d[2]} + ${d[0]}.`,`Tartib: Вчера + ${d[2]} + ${d[0]}.`,`Order: Вчера + ${d[2]} + ${d[0]}.`)}}
  if(k===1){const nm=pk(HS);const hr=HER.find(x=>x[0]===nm);const vv=VB.find(x=>okV(x,hr))||VB[0];const w=pk(["уже","ещё не"]);
   return {t:"order",q:ordQ,w:[nm,...w.split(" "),form(hr,vv)],a:[`${nm} ${w} ${form(hr,vv)}`],end:".",why:Y(`Порядок: кто + ${w} + глагол.`,`Tartib: kim + ${w} + fe'l.`,`Order: who + ${w} + the verb.`)}}
  if(k===2){const n=pk([2,3,4,5,6,7,8,9,10]);const g=pk(["был","была"]);return {t:"order",q:ordQ,w:["Я",g,"там",NUMW[n],rf(n)],a:[`Я ${g} там ${NUMW[n]} ${rf(n)}`,`Я там ${g} ${NUMW[n]} ${rf(n)}`],end:".",why:Y(`Порядок: Я + ${g} + там + число + ${rf(n)}.`,`Tartib: Я + ${g} + там + son + ${rf(n)}.`,`Order: Я + ${g} + там + number + ${rf(n)}.`)}}
  if(k===3){const nm=pk(["Нодира","Ахмад","Кейт","Мария","Анна"]);const hr=HER.find(x=>x[0]===nm);const ad=pk(["давно","недавно"]);const was=wasF(hr);
   return {t:"order",q:ordQ,w:[nm,ad,was,"в","музее"],a:[`${nm} ${ad} ${was} в музее`,`${nm} ${was} в музее ${ad}`,`${nm} ${was} ${ad} в музее`,`${cap(ad)} ${nm} ${was} в музее`],end:".",why:Y(`Порядок: кто + ${ad} + ${was} + в музее (можно и «${nm} ${was} в музее ${ad}»).`,`Tartib: kim + ${ad} + ${was} + в музее («${nm} ${was} в музее ${ad}» ham boʻladi).`,`Order: who + ${ad} + ${was} + в музее («${nm} ${was} в музее ${ad}» is also possible).`)}}
  const nm=pk(["Нодира","Ахмад","Анна","Кейт","Мария","Алишер"]);const hr=HER.find(x=>x[0]===nm);const vv=pk(VB.filter(x=>okV(x,hr)&&x[4].indexOf("в ")===0&&x[3]!=="работать"));const pre=vv[4].split(" ");
  return {t:"order",q:ordQ,w:["Вчера",nm,form(hr,vv),...pre],a:[`Вчера ${nm} ${form(hr,vv)} ${vv[4]}`,`${nm} вчера ${form(hr,vv)} ${vv[4]}`,`${nm} ${form(hr,vv)} ${vv[4]} вчера`,`${nm} ${form(hr,vv)} вчера ${vv[4]}`],end:".",why:Y(`Порядок: Вчера + кто + глагол + место (можно и «${nm} вчера …»).`,`Tartib: Вчера + kim + fe'l + joy («${nm} вчера …» ham boʻladi).`,`Order: Вчера + who + verb + place («${nm} вчера …» is also possible).`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(83);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["nd","Давно или недавно?","Ancha oldin yoki yaqinda?","Long ago or recently?"],["ue","Уже или ещё не?","Allaqachon yoki hali emas?","Already or not yet?"],["sf","Он, она, они","Он, она, они","Он, она, они"],["bw","Был, была, было, были","Был, была, было, были","Был, была, было, были"],["rz","Раз или раза?","Раз yoki раза?","Раз or раза?"],["vf","Впиши форму","Shaklni yozing","Type the form"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k,true);const sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"");if(seen.has(sg)){if(tries>2000)break;continue}seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("nd",14,()=>BT_.nd());
 addN("ue",14,()=>BT_.ue());
 addN("sf",14,()=>BT_.sf());
 addN("bw",14,i=>BT_.bw(["p","d","q","p","d","p","d","q","p","d","p","d","p","d"][i%14]));
 addN("rz",14,()=>BT_.rz());
 addN("vf",14,i=>BT_.vf(["h","v","r"][i%3]));
 addN("ord",14,i=>BT_.ord([0,1,2,3,4][i%5]));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const stem=q=>JSON.stringify(q.t==="order"?q.w.slice().sort():(q.q&&q.q.length?q.q[q.q.length-1]:q.tw));
 const add=fn=>{let o;for(let i=0;i<80;i++){o=fn();if(!T.some(x=>stem(x)===stem(o)))break}T.push(o)};
 [()=>B.nd(),()=>B.nd(),()=>B.ue(),()=>B.ue(),()=>B.sf(),()=>B.sf(),()=>B.bw("p"),()=>B.bw("d"),()=>B.bw("q"),()=>B.rz(),()=>B.rz(),()=>B.vf("v"),()=>B.vf("h"),()=>B.vf("r"),()=>B.ord(rnd([0,1,2])),()=>B.ord(rnd([3,4])),()=>B.st()].slice(0,16).forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Нодира живёт в Самарканде. Она студентка. Вчера была суббота. Утром Нодира была в университете. Потом она читала в библиотеке два часа. Днём она обедала дома. Вечером она рисовала. В музее Нодира была давно, один раз. Сегодня воскресенье. Нодира уже рисовала. Она ещё не гуляла в парке.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,ins2("Так в те'ксте?","Matnda shundaymi?","Is it so in the text?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Нодира живёт в Самарканде.",0,Y("В тексте: «Нодира живёт в Самарканде».","Matnda: «Нодира живёт в Самарканде».","In the text: «Нодира живёт в Самарканде»."));
 tf("Вчера была пятница.",1,Y("В тексте: «Вчера была суббота».","Matnda: «Вчера была суббота».","In the text: «Вчера была суббота»."));
 tf("Нодира читала в библиотеке два часа.",0,Y("В тексте: «читала в библиотеке два часа».","Matnda: «читала в библиотеке два часа».","In the text: «читала в библиотеке два часа»."));
 tf("Днём Нодира обедала в школе.",1,Y("В тексте: «Днём она обедала дома».","Matnda: «Днём она обедала дома».","In the text: «Днём она обедала дома»."));
 tf("В музее Нодира была недавно.",1,Y("В тексте: «В музее Нодира была давно».","Matnda: «В музее Нодира была давно».","In the text: «В музее Нодира была давно»."));
 tf("Нодира ещё не гуляла в парке.",0,Y("В тексте: «Она ещё не гуляла в парке».","Matnda: «Она ещё не гуляла в парке».","In the text: «Она ещё не гуляла в парке»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Какой день был вчера?"],["Пятница.","Суббота.","Воскресенье."],1,W("В тексте: «Вчера была суббота».","Matnda: «Вчера была суббота».","In the text: «Вчера была суббота»."));
 c(["Где Нодира была утром?"],["В университете.","В библиотеке.","В парке."],0,W("В тексте: «Утром Нодира была в университете».","Matnda: «Утром Нодира была в университете».","In the text: «Утром Нодира была в университете»."));
 c(["Сколько часов Нодира читала?"],["Один час.","Два часа.","Пять часов."],1,W("В тексте: «читала в библиотеке два часа».","Matnda: «читала в библиотеке два часа».","In the text: «читала в библиотеке два часа»."));
 c(["Когда Нодира рисовала?"],["Утром.","Днём.","Вечером."],2,W("В тексте: «Вечером она рисовала».","Matnda: «Вечером она рисовала».","In the text: «Вечером она рисовала»."));
 c(["Сколько раз Нодира была в музее?"],["Один раз.","Два раза.","Пять раз."],0,W("В тексте: «В музее Нодира была давно, один раз».","Matnda: «В музее Нодира была давно, один раз».","In the text: «В музее Нодира была давно, один раз»."));
 c(["Нодира была в музее давно или недавно?"],["Давно.","Недавно."],0,W("В тексте: «В музее Нодира была давно».","Matnda: «В музее Нодира была давно».","In the text: «В музее Нодира была давно»."));
 c(["Какой день сегодня?"],["Суббота.","Воскресенье.","Понедельник."],1,W("В тексте: «Сегодня воскресенье».","Matnda: «Сегодня воскресенье».","In the text: «Сегодня воскресенье»."));
 c(["Нодира уже рисовала?"],["Да, уже.","Нет, ещё не."],0,W("В тексте: «Нодира уже рисовала».","Matnda: «Нодира уже рисовала».","In the text: «Нодира уже рисовала»."));
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
 return q;
}
return {
 trainer:{modes:MODES,mixN:20,mixAll:false,build:buildTR,resolve},
 test:{shuffle:true,modes:[
  {id:"lesson",label:Y("Тест урока","Dars testi","Lesson test"),build:buildTE},
  {id:"trki",label:Y("Формат ТРКИ","TRKI formati","TRKI format"),build:buildTRKI,record:false,
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала прочитайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,buildTRKI,resolve,HER,VB,DAYS,STRS}
};
});
