/* Генераторы урока A1-8.1 «Был, была, было, были»: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Подлежащее подбирается так, чтобы род и число были ясны (имена героев, «мы / вы / они», предметы с понятным родом).
   Неверные варианты — другие формы «был / была / было / были», форма «куда?» (в парк) и неверный предлог (на парке); родительный, дательный, творительный не используются.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и ударение (ns:1) знаки не подставляются.
   Ступень Л2: инструкция — русская команда с переводом (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
// инструкция: русская фраза + перевод на родной (Л2)
const ins2=(ru,uz,en)=>I(A(ru)+" · "+uz,A(ru)+" · "+en,A(ru));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const FORMS=["был","была","было","были"];
/* ---------- данные ---------- */
// человек: [имя в им. п., форма «был…», винительный (кого спросили), места, где человек мог быть]
const PL={парке:["в парке","в парк","на парке"],школе:["в школе","в школу","на школе"],библиотеке:["в библиотеке","в библиотеку","на библиотеке"],музее:["в музее","в музей","на музее"],театре:["в театре","в театр","на театре"],университете:["в университете","в университет","на университете"],магазине:["в магазине","в магазин","на магазине"],стадионе:["на стадионе","на стадион","в стадионе"],рынке:["на рынке","на рынок","в рынке"],работе:["на работе","на работу","в работе"],матче:["на матче","на матч","в матче"],прогулке:["на прогулке","на прогулку","в прогулке"]};
// кафе и дома — без формы «куда?»: в тренажёр «Где?» не берутся
const HUM=[
 ["Ахмад","был","Ахмада",["парке","библиотеке","университете","театре","магазине","рынке","матче","дома","в кафе"]],
 ["Алишер","был","Алишера",["парке","школе","стадионе","магазине","рынке","матче","дома"]],
 ["брат","был","брата",["парке","школе","дома","магазине","стадионе"]],
 ["папа","был","папу",["парке","работе","магазине","дома","рынке"]],
 ["Нодира","была","Нодиру",["парке","библиотеке","университете","музее","театре","дома","в кафе"]],
 ["Мария","была","Марию",["парке","университете","магазине","театре","дома","в кафе"]],
 ["Кейт","была","Кейт",["парке","работе","школе","музее","магазине","дома","в кафе"]],
 ["Анна","была","Анну",["парке","школе","театре","магазине","дома","в кафе"]],
 ["мама","была","маму",["работе","магазине","рынке","дома","парке"]],
 ["сестра","была","сестру",["парке","школе","дома","магазине"]]
];
const PLU=[
 ["Мы","были",["парке","музее","театре","школе","магазине","дома","в кафе"]],
 ["Вы","были",["парке","музее","театре","магазине","дома","в кафе"]],
 ["Они","были",["парке","школе","музее","театре","дома","в кафе"]],
 ["Ахмад и Нодира","были",["парке","библиотеке","университете","дома"]],
 ["Мария и Кейт","были",["парке","театре","магазине","в кафе"]],
 ["Анна и её брат","были",["парке","магазине","дома"]]
];
const NOM={парке:"парк",школе:"школа",библиотеке:"библиотека",музее:"музей",театре:"театр",университете:"университет",магазине:"магазин",стадионе:"стадион",рынке:"рынок",работе:"работа",матче:"матч",прогулке:"прогулка"};   // слово-подсказка в скобках для режима «Где?»
// предметы и явления: [начало, форма, конец]
const THG=[["Кафе","было","новое"],["Кино","было","хорошее"],["Окно","было","большое"],["Парк","был","большой"],["Музей","был","красивый"],["Магазин","был","новый"],["Школа","была","новая"],["Библиотека","была","большая"],["Улица","была","красивая"],["Комната","была","светлая"]];
const WEA=[["Вчера","был","дождь"],["Вчера","был","снег"],["Вчера","была","жара"],["Вчера","было","жарко"],["Вчера","было","холодно"],["В парке","было","весело"],["Там","было","интересно"],["Дома","было","хорошо"],["На матче","было","интересно"],["В гостях","было","весело"]];
// дни недели: [название, форма «был…»]
const DAYS=[["понедельник","был"],["вторник","был"],["среда","была"],["четверг","был"],["пятница","была"],["суббота","была"],["воскресенье","было"]];
const GROUND=[["Раньше здесь","была","школа"],["Раньше здесь","был","парк"],["Раньше здесь","было","кафе"],["Раньше здесь","был","стадион"],["Раньше здесь","была","библиотека"],["Раньше здесь","было","кино"],["Раньше здесь","был","музей"]];
const STRS=["была'","бы'ло","бы'ли","ра'ньше","позавчера'","выходны'е","пое'здка","прогу'лка","жа'рко","хо'лодно","интере'сно","ве'село","вчера'","сего'дня"];
const reasonOf=f=>f==="был"?Y("он, мужчина или «он»-слово","он, erkak yoki «он» soʻz","he, a man or an «он» word"):f==="была"?Y("она, женщина или «она»-слово","она, ayol yoki «она» soʻz","she, a woman or an «она» word"):f==="было"?Y("оно или слово «жарко, холодно …»","оно yoki «жарко, холодно …» bilan","it, or with «жарко, холодно …»"):Y("мы, вы, они, несколько человек","мы, вы, они, bir necha kishi","we, you, they, several people");
const why=(f,subj)=>{const r=reasonOf(f);const mk=l=>`${subj} → ${f}: ${l}.`;return {ru:mk(r.ru),uz:mk(r.uz),en:mk(r.en)}};
const PL_OF=k=>PL[k]?PL[k][0]:k;
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const insF=ins2("Вы'берите фо'рму.","Shaklni tanlang.","Choose the form.");
 const insP=ins2("Вы'берите сло'во.","Soʻzni tanlang.","Choose the word.");
 const insV=ins2("Вста'вьте сло'во.","Soʻzni yozing.","Write the word.");
 // подлежащее: кортеж [текст-подлежащее, форма, места[]]
 const subj=(i)=>{const all=HUM.map(h=>[h[0],h[1],h[3]]).concat(PLU.map(p=>[p[0],p[1],p[2]]));return i===undefined?pk(all):all[i%all.length]};
 const sent=(s,form,pi,tmpl)=>{ // предложение с пропуском вместо формы
  const ps=s[2];const k=pi===undefined?pk(ps):ps[pi%ps.length];const pw=PL_OF(k);const t=tmpl===undefined?pk([0,1,2]):tmpl%3;
  const name=s[0];
  const body=t===0?`Вчера ${name} … ${pw}.`:t===1?`${cap(name)} … ${pw}.`:`Позавчера ${name} … ${pw}.`;
  return {text:body.replace(/^Вчера (Мы|Вы|Они)/,(m,x)=>"Вчера "+x.toLowerCase()).replace(/^Позавчера (Мы|Вы|Они)/,(m,x)=>"Позавчера "+x.toLowerCase()),k};
 };
 // --- bf: был / была / было / были
 B.bf=(i)=>{const kind=i===undefined?pk([0,0,0,1,2]):[0,0,1,0,2,0,0,1,0,2,0,0,1,2][i%14];
  if(kind===0){const s=subj(i===undefined?undefined:i*3+(i>6?1:0));const o=sent(s,s[1],i===undefined?undefined:Math.floor(i/3),i===undefined?undefined:i);
   const m=mk(FORMS,s[1]);return {t:"choice",q:[insF,o.text],o:m.o,a:m.a,ns:1,why:why(s[1],s[0])}}
  if(kind===1){const x=i===undefined?pk(THG):THG[(i*3)%THG.length];const m=mk(FORMS,x[1]);
   return {t:"choice",q:[insF,`${x[0]} … ${x[2]}.`],o:m.o,a:m.a,ns:1,why:why(x[1],x[0])}}
  const w=i===undefined?pk(WEA):WEA[(i*3+1)%WEA.length];const m=mk(FORMS,w[1]);
  return {t:"choice",q:[insF,`${w[0]} … ${w[2]}.`],o:m.o,a:m.a,ns:1,why:why(w[1],w[2])}};
 // --- td: вчера / позавчера был … (день недели)
 B.td=(i)=>{const j=i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11,12,13]):i%14;const d=j%7;const back=j>=7;
  const today=DAYS[d][0];const ans=DAYS[(d+(back?5:6))%7];const m=mk(FORMS,ans[1]);const w=back?"Позавчера":"Вчера";
  return {t:"choice",q:[insF,`Сегодня ${today}. ${w} … ${ans[0]}.`],o:m.o,a:m.a,ns:1,why:why(ans[1],ans[0])}};
 // --- vp: впиши форму
 B.vp=(i)=>{const kind=i===undefined?pk([0,0,1,2]):[0,1,0,2,0,0,1,0,2,0,1,0,2,0][i%14];
  if(kind===0){const s=subj(i===undefined?undefined:i*3+2);const o=sent(s,s[1],i===undefined?undefined:Math.floor(i/2),i===undefined?undefined:i+1);
   return {t:"type",q:[insV,o.text],a:[s[1]],ns:1,why:why(s[1],s[0])}}
  if(kind===1){const x=i===undefined?pk(THG):THG[(i*3+1)%THG.length];return {t:"type",q:[insV,`${x[0]} … ${x[2]}.`],a:[x[1]],ns:1,why:why(x[1],x[0])}}
  const g=i===undefined?pk(GROUND):GROUND[i%GROUND.length];
  return {t:"type",q:[insV,`${g[0]} … ${g[2]}.`],a:[g[1]],ns:1,why:why(g[1],g[2])}};
 // --- ng: не был / не была / не были
 B.ng=(i)=>{const pool=HUM.map(h=>[h[0],h[1],h[3]]).concat(PLU.filter(p=>!["Вы"].includes(p[0])).map(p=>[p[0],p[1],p[2]]));
  const s=i===undefined?pk(pool):pool[(i*2)%pool.length];const ps=s[2].filter(k=>k!=="в кафе");
  const a=i===undefined?pk(ps):ps[i%ps.length];const rest=ps.filter(x=>x!==a);const b=i===undefined?pk(rest):rest[(i+1)%rest.length];
  const f=s[1];const pron=f==="был"?"Он":f==="была"?"Она":"Они";const nm=s[0];
  const lead=/^(Мы|Вы|Они)$/.test(nm)?nm.toLowerCase():nm;
  const m=mk(["не был","не была","не были"],"не "+f);
  const first=/^(Мы|Вы|Они)$/.test(nm)?`Вчера ${lead} … ${PL_OF(a)}. ${nm} были ${PL_OF(b)}.`:`Вчера ${lead} … ${PL_OF(a)}. ${pron} ${f} ${PL_OF(b)}.`;
  return {t:"choice",q:[insF,first],o:m.o,a:m.a,ns:1,why:Y(`${nm} → не ${f}: «не» стоит перед «${f}».`,`${nm} → не ${f}: «не» «${f}» dan oldin turadi.`,`${nm} → не ${f}: «не» goes before «${f}».`)}};
 // --- wh: где? (в парке, а не в парк)
 B.wh=(i)=>{const hum=i===undefined?pk(HUM.map(h=>[h[0],h[1],h[3]])):HUM.map(h=>[h[0],h[1],h[3]])[i%HUM.length];
  const ks=hum[2].filter(k=>PL[k]);const k=i===undefined?pk(ks):ks[Math.floor(i/2)%ks.length];const p=PL[k];
  const m=mk([p[0],p[1],p[2]],p[0]);
  return {t:"choice",q:[insP,`Вчера ${hum[0]} ${hum[1]} … (${NOM[k]}).`],o:m.o,a:m.a,ns:1,why:Y(`«Где был?» — ${p[0]} (не «${p[1]}»: это «куда?»).`,`«Qayerda edi?» — ${p[0]} («${p[1]}» emas: bu «qayerga?»).`,`«Where was he?» — ${p[0]} (not «${p[1]}»: that is «where to?»).`)}};
 // --- qa: где ты был / была / вы были
 B.qa=(i)=>{
  // пары [кто спрашивает, кого (вин. п.), форма, «ты/вы»]; Анна (15) — только с девушками и Алишером
  const pairs=[["Нодира","Алишера","был","ты"],["Алишер","Нодиру","была","ты"],["Кейт","Марию","была","ты"],["Мария","Кейт","была","ты"],["Кейт","Анну","была","ты"],["Анна","Марию","была","ты"],["Нодира","Анну","была","ты"],["Алишер","Анну","была","ты"],["Ахмад","Нодиру","была","ты"],["Нодира","Ахмада","был","ты"],["Мария","Ахмада","был","ты"],["Мария","Кейт и Анну","были","вы"],["Алишер","Ахмада и Нодиру","были","вы"],["Кейт","Марию и Анну","были","вы"],["Нодира","Анну и Алишера","были","вы"]];
  const x=i===undefined?pk(pairs):pairs[i%pairs.length];
  const m=mk(["был","была","были"],x[2]);const when=i===undefined?pk(["вчера","позавчера","в субботу"]):["вчера","позавчера","в субботу"][i%3];
  return {t:"choice",q:[insF,`${x[0]} спрашивает ${x[1]}: «Где ${x[3]} … ${when}?»`],o:m.o,a:m.a,ns:1,why:Y(`Спросили ${x[1]} → «${x[3]} ${x[2]}».`,`${x[1]} dan soʻrashdi → «${x[3]} ${x[2]}».`,`They asked ${x[1]} → «${x[3]} ${x[2]}».`)}};
 // --- порядок слов
 const ordQ=ins2("Соста'вьте предложе'ние.","Gap tuzing.","Make a sentence.");
 B.ord=(k0,i)=>{const k=k0!==undefined?k0:pk([0,1,2,3,4]);
  if(k===0){const h=i===undefined?pk(HUM):HUM[i%HUM.length];const ks=h[3].filter(x=>PL[x]);const key=i===undefined?pk(ks):ks[i%ks.length];const pw=PL[key][0].split(" ");
   const base=`${h[0]} ${h[1]} ${PL[key][0]}`;
   return {t:"order",q:ordQ,w:["Вчера",h[0],h[1],...pw],a:[`Вчера ${base}`,`${h[0]} вчера ${h[1]} ${PL[key][0]}`,`${h[0]} ${h[1]} вчера ${PL[key][0]}`,`${base} вчера`],end:".",why:Y("Порядок: когда — кто — был — где (вчера можно поставить и в другое место).","Tartib: qachon — kim — был — qayerda («вчера» ni boshqa joyga ham qoʻyish mumkin).","Order: when — who — был — where («вчера» can go to another place too).")}}
  if(k===1){const isF=i===undefined?pk([0,1,2]):i%3;const f=isF===0?"был":isF===1?"была":"были";const y=isF===2?"вы":"ты";
   return {t:"order",q:ordQ,w:["Где",y,f,"вчера"],a:[`Где ${y} ${f} вчера`,`Где ${y} вчера ${f}`,`Где ${f} ${y} вчера`],end:"?",why:Y(`Вопрос: «Где ${y} ${f} вчера?».`,`Savol: «Где ${y} ${f} вчера?».`,`A question: «Где ${y} ${f} вчера?».`)}}
  if(k===2){const w=i===undefined?pk(WEA.filter(x=>x[0]==="Вчера")):WEA.filter(x=>x[0]==="Вчера")[i%5];
   return {t:"order",q:ordQ,w:["Вчера",w[1],w[2]],a:[`Вчера ${w[1]} ${w[2]}`,`${cap(w[2])} ${w[1]} вчера`],end:".",why:Y(`Порядок: Вчера + ${w[1]} + ${w[2]}.`,`Tartib: Вчера + ${w[1]} + ${w[2]}.`,`Order: Вчера + ${w[1]} + ${w[2]}.`)}}
  if(k===3){const h=i===undefined?pk(HUM):HUM[(i*2)%HUM.length];const ks=h[3].filter(x=>PL[x]);const key=i===undefined?pk(ks):ks[i%ks.length];const pw=PL[key][0].split(" ");const f=h[1];
   return {t:"order",q:ordQ,w:[h[0],"не",f,...pw],a:[`${h[0]} не ${f} ${PL[key][0]}`],end:".",why:Y(`Порядок: кто + не + ${f} + где.`,`Tartib: kim + не + ${f} + qayerda.`,`Order: who + не + ${f} + where.`)}}
  const g=i===undefined?pk(GROUND):GROUND[i%GROUND.length];
  return {t:"order",q:ordQ,w:["Раньше","здесь",g[1],g[2]],a:[`Раньше здесь ${g[1]} ${g[2]}`,`Здесь раньше ${g[1]} ${g[2]}`,`Здесь ${g[1]} ${g[2]} раньше`],end:".",why:Y(`Порядок: Раньше здесь + ${g[1]} + ${g[2]}.`,`Tartib: Раньше здесь + ${g[1]} + ${g[2]}.`,`Order: Раньше здесь + ${g[1]} + ${g[2]}.`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(81);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["bf","Был, была, было, были","Был, была, было, были","Был, была, было, были"],["td","Вчера был, была, было","Вчера был, была, было","Вчера был, была, было"],["vp","Впиши форму","Shaklni yozing","Type the form"],["ng","Не был, не была, не были","Не был, не была, не были","Не был, не была, не были"],["wh","Где был? В парке","Где был? В парке","Где был? В парке"],["qa","Где ты был? Где ты была?","Где ты был? Где ты была?","Где ты был? Где ты была?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(tries-1);const sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"");if(seen.has(sg)){if(tries>2000)break;continue}seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("bf",14,i=>BT_.bf(i));
 addN("td",14,i=>BT_.td(i));
 addN("vp",14,i=>BT_.vp(i));
 addN("ng",14,i=>BT_.ng(i));
 addN("wh",14,i=>BT_.wh(i));
 addN("qa",14,i=>BT_.qa(i));
 addN("ord",14,i=>BT_.ord([0,1,2,3,4,0,1,2,3,4,0,1,3,0][i%14],i));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.bf(),()=>B.bf(),()=>B.bf(),()=>B.td(),()=>B.td(),()=>B.vp(),()=>B.vp(),()=>B.ng(),()=>B.ng(),()=>B.wh(),()=>B.wh(),()=>B.qa(),()=>B.qa(),()=>B.ord(rnd([0,1])),()=>B.ord(rnd([2,3,4])),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Кейт. Я учительница. Я живу в Ташкенте. Позавчера была суббота. Утром я была на работе. Днём я была в парке. Там была Мария. Вечером я была дома. Было хорошо! Вчера было воскресенье. Я не была на работе. Я была в гостях. Там было весело.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,ins2("Так ли в те'ксте?","Matnda shundaymi?","Is it so in the text?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Позавчера была суббота.",0,Y("В тексте: «Позавчера была суббота».","Matnda: «Позавчера была суббота».","In the text: «Позавчера была суббота»."));
 tf("Утром Кейт была дома.",1,Y("В тексте: «Утром я была на работе».","Matnda: «Утром я была на работе».","In the text: «Утром я была на работе»."));
 tf("Вечером Кейт была в парке.",1,Y("В тексте: «Днём я была в парке. Вечером я была дома».","Matnda: «Днём я была в парке. Вечером я была дома».","In the text: «Днём я была в парке. Вечером я была дома»."));
 tf("Мария была в парке.",0,Y("В тексте: «Там была Мария».","Matnda: «Там была Мария».","In the text: «Там была Мария»."));
 tf("Вчера Кейт была на работе.",1,Y("В тексте: «Вчера было воскресенье. Я не была на работе».","Matnda: «Вчера было воскресенье. Я не была на работе».","In the text: «Вчера было воскресенье. Я не была на работе»."));
 tf("В гостях было весело.",0,Y("В тексте: «Там было весело».","Matnda: «Там было весело».","In the text: «Там было весело»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Где живёт Кейт?"],["В Самарканде.","В Ташкенте.","В Лондоне."],1,W("В тексте: «Я живу в Ташкенте».","Matnda: «Я живу в Ташкенте».","In the text: «Я живу в Ташкенте»."));
 c(["Какой день был вчера?"],["Пятница.","Суббота.","Воскресенье."],2,W("В тексте: «Вчера было воскресенье».","Matnda: «Вчера было воскресенье».","In the text: «Вчера было воскресенье»."));
 c(["Где Кейт была утром?"],["Дома.","В парке.","На работе."],2,W("В тексте: «Утром я была на работе».","Matnda: «Утром я была на работе».","In the text: «Утром я была на работе»."));
 c(["Где Кейт была днём?"],["В парке.","Дома.","В гостях."],0,W("В тексте: «Днём я была в парке».","Matnda: «Днём я была в парке».","In the text: «Днём я была в парке»."));
 c(["Кто был в парке?"],["Ахмад.","Мария.","Нодира."],1,W("В тексте: «Там была Мария».","Matnda: «Там была Мария».","In the text: «Там была Мария»."));
 c(["Где Кейт была вечером?"],["Дома.","В гостях.","На работе."],0,W("В тексте: «Вечером я была дома».","Matnda: «Вечером я была дома».","In the text: «Вечером я была дома»."));
 c(["Где Кейт была вчера?"],["В парке.","Дома.","В гостях."],2,W("В тексте: «Вчера было воскресенье… Я была в гостях».","Matnda: «Вчера было воскресенье… Я была в гостях».","In the text: «Вчера было воскресенье… Я была в гостях»."));
 c(["Как было в гостях?"],["Жарко.","Весело.","Холодно."],1,W("В тексте: «Там было весело».","Matnda: «Там было весело».","In the text: «Там было весело»."));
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
 debug:{bank,buildTRKI,resolve,HUM,PLU,THG,WEA,DAYS,GROUND,PL,STRS}
};
});
