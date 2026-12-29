/* Генераторы урока A2-6.5 «Друзьям, детям, студентам» (итог модуля A2-6 «Кому?»): тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов, весь модуль) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (именительный мн., родительный мн. = винительный у одушевлённых, дательный ед.), а не неслова. Глагол выбирает «кому?»: звонить, писать, помогать, давать, дарить, показывать, отправлять, объяснять, покупать.
   Год / года / лет — ТОЛЬКО по последней цифре числа (11–14 — лет). Нужен / нужна / нужно / нужны и нравится / нравятся — по числу и роду предмета (подлежащее — предмет, а не человек в дательном падеже).
   Не берутся: «к + дательный», «по», слова с подвижным или спорным ударением (гостям, учителям), имена в изолированных вопросах на ударение, омографы.
   Сцены — по базе героев: Нодира 21, Алишер 12, Ахмад 22, Анна 15, Кейт 24 (учительница), Мария 23; родители Нодиры и Алишера — только как «мама», «папа»; новых героев и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INFM=IN("Выберите форму «кому?» для многих.","Koʻp odam uchun «кому?» shaklini tanlang.","Choose the form «кому?» for many people.");
const INSN=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INV=IN("Вставьте слово в нужной форме. В скобках — слово «кто?».","Soʻzni kerakli shaklda yozing. Qavsda — «кто?» soʻzi.","Type the word in the right form. In brackets — the «кто?» word.");
const INK2=IN("Кого? или кому? Выберите вопрос к слову в «…».","Кого? yoki кому? «…» ichidagi soʻzga savolni tanlang.","Кого? or кому? Choose the question for the word in «…».");
const INNU=IN("Выберите форму. Смотрите на скобки.","Shaklni tanlang. Qavsga qarang.","Choose the form. Look at the brackets.");
const INPN=IN("Выберите слово вместо «кому?».","«Кому?» oʻrniga soʻzni tanlang.","Choose the word instead of «кому?».");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const INYR=IN("Выберите слово: год, года или лет?","Soʻzni tanlang: год, года yoki лет?","Choose the word: год, года or лет?");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
const ALLS=["Нодира","Алишер","Ахмад","Анна","Кейт","Мария"];
// получатели: ns — «кто?» ед., s — «кому?» ед., n — «кто?» мн., d — «кому?» мн., g — «кого?» мн. (= родительный), r — как меняется; who — кто может быть подлежащим («Я» — всегда); noSg — не брать единственное число; sx — пол единственного числа (m / f) для «ему / ей»
const NP=[
 {ns:"друг",s:"другу",n:"друзья",d:"друзьям",g:"друзей",r:"-я → -ям",who:ALLS,sx:"m"},
 {ns:"подруга",s:"подруге",n:"подруги",d:"подругам",g:"подруг",r:"-и → -ам",who:["Нодира","Анна","Кейт","Мария"],sx:"f"},
 {ns:"родитель",s:"родителю",n:"родители",d:"родителям",g:"родителей",r:"-и → -ям",who:["Ахмад","Анна","Мария","Кейт"],noSg:1},
 {ns:"ребёнок",s:"ребёнку",n:"дети",d:"детям",g:"детей",r:"готовое слово",who:["Нодира","Ахмад","Кейт","Мария","Анна"],noSg:1,kid:1},
 {ns:"человек",s:"человеку",n:"люди",d:"людям",g:"людей",r:"готовое слово",who:ALLS,noSg:1},
 {ns:"студент",s:"студенту",n:"студенты",d:"студентам",g:"студентов",r:"-ы → -ам",who:["Нодира","Ахмад","Кейт","Мария"],sx:"m"},
 {ns:"турист",s:"туристу",n:"туристы",d:"туристам",g:"туристов",r:"-ы → -ам",who:["Нодира","Ахмад","Кейт","Мария"],sx:"m"},
 {ns:"ученик",s:"ученику",n:"ученики",d:"ученикам",g:"учеников",r:"-и → -ам",who:["Кейт"],sx:"m",kid:1},
 {ns:"сосед",s:"соседу",n:"соседи",d:"соседям",g:"соседей",r:"-и → -ям",who:["Нодира","Ахмад","Анна","Мария","Кейт"],sx:"m"},
 {ns:"девочка",s:"девочке",n:"девочки",d:"девочкам",g:"девочек",r:"-и → -ам",who:["Нодира","Ахмад","Кейт","Мария","Анна"],sx:"f",kid:1},
 {ns:"мальчик",s:"мальчику",n:"мальчики",d:"мальчикам",g:"мальчиков",r:"-и → -ам",who:["Нодира","Ахмад","Кейт","Мария","Анна"],sx:"m",kid:1}
];
const byN=n=>NP.find(x=>x.n===n);
// глаголы: [инфинитив, «я», «он/она», дополнение «что?» (или null), допустимые получатели, кто не может быть подлежащим]
const V=[
 {inf:"звонить",f1:"звоню",f3:"звонит",obj:null,rc:["друзья","подруги","родители","соседи"],no:[]},
 {inf:"писать",f1:"пишу",f3:"пишет",obj:["письмо"],rc:["друзья","подруги","родители","соседи","ученики"],no:[]},
 {inf:"помогать",f1:"помогаю",f3:"помогает",obj:null,rc:NP.map(x=>x.n),no:[]},
 {inf:"давать",f1:"даю",f3:"даёт",obj:["чай","шоколад"],rc:["дети","девочки","мальчики","соседи","туристы","друзья","подруги","родители"],no:[]},
 {inf:"дарить",f1:"дарю",f3:"дарит",obj:["цветы","сувениры","шоколад","книги"],rc:["друзья","подруги","родители","соседи","туристы","дети","девочки","мальчики"],no:[]},
 {inf:"показывать",f1:"показываю",f3:"показывает",obj:["город","фотографии"],rc:["друзья","подруги","туристы","студенты","ученики","соседи","дети"],no:[]},
 {inf:"отправлять",f1:"отправляю",f3:"отправляет",obj:["письмо"],rc:["друзья","подруги","родители","соседи"],no:[]},
 {inf:"объяснять",f1:"объясняю",f3:"объясняет",obj:["правило"],rc:["ученики","студенты","дети","девочки","мальчики"],no:["Алишер","Анна"]},
 {inf:"покупать",f1:"покупаю",f3:"покупает",obj:["подарок"],rc:["родители","друзья","подруги","дети","девочки","мальчики"],no:["Алишер"]}
];
// какие дополнения подходят какому получателю
const objOk=(v,o,r)=>{
 if(v.inf==="дарить"){if(o==="цветы")return r.n!=="мальчики";if(o==="сувениры")return ["друзья","подруги","родители","соседи","туристы"].includes(r.n);return true}
 if(v.inf==="показывать"&&o==="город")return ["туристы","друзья","подруги","студенты"].includes(r.n);
 return true};
const SUBJ=["Я","Нодира","Алишер","Ахмад","Анна","Кейт","Мария"];
const okRec=(s,r,v)=>(s==="Я"||r.who.includes(s))&&!v.no.includes(s)&&v.rc.includes(r.n);
// предложение: возвращает {s,v,r,o,form,mk,full,hole,sg}
function sent(pk,opt){
 opt=opt||{};let v,s,r,o,t=0;
 do{
  v=pk(opt.obj?V.filter(x=>x.obj):V);s=pk(SUBJ);
  const pool=NP.filter(x=>okRec(s,x,v)&&!(opt.sg&&x.noSg));
  r=pool.length?pk(pool):null;
  o=null;if(r&&v.obj){const os=v.obj.filter(x=>objOk(v,x,r));o=os.length?pk(os):null;if(!o)r=null}
  t++}while(!r&&t<80);
 const form=s==="Я"?v.f1:v.f3;
 const mk=(dat,ord)=>{const parts=[s,form,...(o?(ord?[dat,o]:[o,dat]):[dat])];return parts.join(" ")+"."};
 return {s,v,r,o,form,mk,full:mk(r.d),hole:mk("…"),holeSg:mk("…")};
}
const rule=x=>Y(`«${x.v.inf}» → «кому?»: ${x.r.d}. ${x.r.n} → ${x.r.d}: ${x.r.r}.`,`${x.v.inf} → «кому?» (kimga?): ${x.r.d}. ${x.r.n} → ${x.r.d}: ${x.r.r}.`,`${x.v.inf} → «кому?» (to whom?): ${x.r.d}. ${x.r.n} → ${x.r.d}: ${x.r.r}.`);
// «кого?»: глаголы
const VA=[["вижу","видит"],["знаю","знает"],["люблю","любит"]];
// предметы для «нравится» и «нужен…»
const LIKE_S=["город","парк","урок","кафе","торт","суп"],LIKE_P=["сладости","цветы","уроки","книги","фильмы"];
const NEED_A=[["чай","m"],["билет","m"],["телефон","m"],["карта","f"],["сумка","f"],["письмо","n"],["окно","n"],["ключи","p"],["билеты","p"],["книги","p"]];
const NEED_C=[["чай","m"],["шоколад","m"],["урок","m"],["книга","f"],["молоко","n"],["сладости","p"],["книги","p"]];
const NEED_F={m:"нужен",f:"нужна",n:"нужно",p:"нужны"};
// возраст: «кому?», возраст (по базе героев и семье: мама 45, папа 48, бабушка 71, дедушка 80)
const AGES=[["Алишеру",12],["Нодире",21],["Ахмаду",22],["Марии",23],["Анне",15],["Кейт",24],["Ержану",30],["Данилу",6],["Саше",5],["маме",45],["папе",48],["бабушке",71],["дедушке",80]];
const yearW=n=>{const m100=n%100,m10=n%10;if(m100>=11&&m100<=14)return "лет";if(m10===1)return "год";if(m10>=2&&m10<=4)return "года";return "лет"};
// ударение: слова без омографов и без двух допустимых ударений (без имён)
const STRS=["друзья'м","де'тям","лю'дям","роди'телям","студе'нтам","тури'стам","учени'кам","подру'гам","сосе'дям","де'вочкам","ма'льчикам","сувени'ры","шокола'д","приезжа'ть"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- форма «кому?» для многих
 B.ed=()=>{const r=pk(NP);const two=!r.noSg&&pk([0,1])===1;const m=two?mk([r.d,r.s,r.g],r.d):mk([r.d,r.n,r.g],r.d);
  return {t:"choice",q:[INFM,two?`«${r.s}» (1) → кому? (много) …`:`«${r.n}» (много) → кому? …`],o:m.o,a:m.a,
   why:Y(`${r.n} → ${r.d}: ${r.r}.`,`${r.n} → ${r.d}: ${r.r}.`,`${r.n} → ${r.d}: ${r.r}.`)}};
 // --- слово в предложении
 B.sn=()=>{const x=sent(pk,{});const m=mk([x.r.d,x.r.n,x.r.g],x.r.d);
  return {t:"choice",q:[INSN,x.hole+" ("+x.r.n+")"],o:m.o,a:m.a,why:rule(x)}};
 // --- вставь форму (ввод)
 B.vf=()=>{const x=sent(pk,{});
  return {t:"type",q:[INV,`${x.hole} (${x.r.n})`],a:[x.r.d],why:rule(x)}};
 // --- кого? или кому?
 B.ky2=()=>{const dat=pk([0,1])===0;let txt,why,ans;
  if(dat){const x=sent(pk,{});txt=x.s+" "+x.form+" "+(x.o?x.o+" ":"")+"«"+x.r.d+"».";ans="кому?";why=Y(`«${x.v.inf}» → «кому?»: ${x.r.d}.`,`«${x.v.inf}» → «кому?» (kimga?): ${x.r.d}.`,`«${x.v.inf}» → «кому?» (to whom?): ${x.r.d}.`)}
  else{const s=pk(SUBJ);const pool=NP.filter(z=>(s==="Я"||z.who.includes(s)));const r=pk(pool);const va=pk(VA);const f=s==="Я"?va[0]:va[1];
   txt=s+" "+f+" «"+r.g+"».";ans="кого?";why=Y(`Видеть, знать, любить → «кого?»: ${r.g}.`,`Видеть, знать, любить → «кого?» (kimni?): ${r.g}.`,`To see, to know, to love → «кого?» (whom?): ${r.g}.`)}
  const m=mk(["кого?","кому?"],ans);return {t:"choice",q:[INK2,txt],o:m.o,a:m.a,why}};
 // --- один или много (по скобкам)
 B.nu=()=>{const x=sent(pk,{sg:1});const sg=pk([0,1])===0;const r=x.r;
  const sig=sg?"1 "+r.ns:"много "+r.g;const hole=x.mk("…")+" ("+sig+")";
  const right=sg?r.s:r.d;const m=mk([r.s,r.d,r.ns],right);
  return {t:"choice",q:[INNU,hole],o:m.o,a:m.a,
   why:sg?Y(`1 → -у / -е: ${r.s}.`,`1 → -у / -е: ${r.s}.`,`1 → -у / -е: ${r.s}.`):Y(`Много → -ам / -ям: ${r.d}.`,`Koʻp → -ам / -ям: ${r.d}.`,`Many → -ам / -ям: ${r.d}.`)}};
 // --- ему / ей / им
 B.pn=()=>{const pl=pk([0,1])===0;let txt,ans,why;
  if(pl){const x=sent(pk,{});txt=x.full+" → "+x.hole;ans="им";
   why=Y(`${x.r.d} — много людей: «им».`,`${x.r.d} — koʻp odam: «им».`,`${x.r.d} — many people: «им».`)}
  else{const x=sent(pk,{sg:1});const sx=x.r.sx;
   if(!sx){return B.pn()}
   const sd=x.mk(x.r.s);txt=sd+" → "+x.mk("…");ans=sx==="f"?"ей":"ему";
   why=ans==="ей"?Y(`${x.r.s} — женщина: «ей».`,`${x.r.s} — ayol: «ей».`,`${x.r.s} is a woman: «ей».`):Y(`${x.r.s} — мужчина: «ему».`,`${x.r.s} — erkak: «ему».`,`${x.r.s} is a man: «ему».`)}
  const m=mk(["ему","ей","им"],ans);return {t:"choice",q:[INPN,txt],o:m.o,a:m.a,why}};
 // --- нужен / нужна / нужно / нужны и нравится / нравятся
 B.nn=()=>{const r=pk(NP);const like=pk([0,1])===0;
  if(like){const pl=pk([0,1])===1;const th=pk(pl?LIKE_P:LIKE_S);const ans=pl?"нравятся":"нравится";const m=mk(["нравится","нравятся"],ans);
   return {t:"choice",q:[INSN,`${cap(r.d)} (нравится / нравятся) ${th}.`],o:m.o,a:m.a,
    why:pl?Y(`«${th}» — много: «нравятся».`,`«${th}» — koʻp: «нравятся».`,`«${th}» — many: «нравятся».`):Y(`«${th}» — одно: «нравится».`,`«${th}» — bitta: «нравится».`,`«${th}» — one: «нравится».`)}}
  const th=pk(r.kid?NEED_C:NEED_A);const ans=NEED_F[th[1]];const m=mk(["нужен","нужна","нужно","нужны"],ans);
  const gn={m:"м. р.",f:"ж. р.",n:"ср. р.",p:"мн. ч."};
  return {t:"choice",q:[INSN,`${cap(r.d)} (нужен / нужна / нужно / нужны) ${th[0]}.`],o:m.o,a:m.a,
   why:Y(`«${th[0]}» — ${gn[th[1]]}: «${ans}».`,`«${th[0]}» — ${({m:"erkak jinsi",f:"ayol jinsi",n:"oʻrta jins",p:"koʻplik"})[th[1]]}: «${ans}».`,`«${th[0]}» — ${({m:"masculine",f:"feminine",n:"neuter",p:"plural"})[th[1]]}: «${ans}».`)}};
 // --- год, года, лет
 B.yr=()=>{const p=pk(AGES);const w=yearW(p[1]);const m=mk(["год","года","лет"],w);
  return {t:"choice",q:[INYR,`${cap(p[0])} ${p[1]} …`],o:m.o,a:m.a,
   why:Y(`${p[1]} → ${w}: смотрим на последнюю цифру (1 — год, 2–4 — года, 5–0 и 11–14 — лет).`,`${p[1]} → ${w}: oxirgi raqamga qaraymiz (1 — год, 2–4 — года, 5–0 va 11–14 — лет).`,`${p[1]} → ${w}: look at the last digit (1 — год, 2–4 — года, 5–0 and 11–14 — лет).`)}};
 // --- порядок слов
 B.ord=()=>{const x=sent(pk,{});const tiles=[x.s,x.form,...(x.o?[x.o]:[]),x.r.d];
  const a1=[x.s,x.form,...(x.o?[x.o]:[]),x.r.d].join(" ");const a2=x.o?[x.s,x.form,x.r.d,x.o].join(" "):null;
  return {t:"order",q:INO,w:sh(tiles),a:a2?[a1,a2]:[a1],end:".",why:rule(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(265);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ed","Форма «кому?»","«Кому?» shakli","The form «кому?»"],["sn","Слово в предложении","Gapdagi soʻz","The word in the sentence"],["vf","Вставьте слово","Soʻzni yozing","Type the word"],["ky2","Кого? или кому?","Кого? yoki кому?","Кого? or кому?"],["nu","Один или много?","Bitta yoki koʻp?","One or many?"],["pn","Ему, ей, им","Ему, ей, им","Ему, ей, им"],["nn","Нужно и нравится","Нужно va нравится","Нужно and нравится"],["yr","Год, года, лет","Год, года, лет","Год, года, лет"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
// «кому?» в вопросе «Что значит …?»: вопросительный знак внутри не дублируем
const qw=w=>ac(w[0]).replace(/\?$/,"");
// отвлекающие варианты — слова того же класса (глагол / существительное / прочее)
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ed",14,()=>BT_.ed());
 addN("sn",14,()=>BT_.sn());
 addN("vf",14,()=>BT_.vf());
 addN("ky2",14,()=>BT_.ky2());
 addN("nu",14,()=>BT_.nu());
 addN("pn",14,()=>BT_.pn());
 addN("nn",14,()=>BT_.nn());
 addN("yr",13,()=>BT_.yr());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно, весь модуль) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(near(w),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.ed(),()=>B.ed(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.ky2(),()=>B.ky2(),()=>B.nu(),()=>B.nu(),()=>B.pn(),()=>B.nn(),()=>B.nn(),()=>B.yr(),()=>B.yr(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 0, 1
 tf("Нодира — студентка.",0,"В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка».");
 tf("Сегодня воскресенье.",1,"В тексте: «Сегодня суббота».","Matnda: «Сегодня суббота».","In the text: «Сегодня суббота».");
 tf("Алишер помогает родителям.",1,"В тексте: «Он помогает друзьям».","Matnda: «Он помогает друзьям».","In the text: «Он помогает друзьям».");
 tf("Нодира звонит подругам утром.",0,"В тексте: «Утром я звоню подругам».","Matnda: «Утром я звоню подругам».","In the text: «Утром я звоню подругам».");
 tf("Ахмад показывает город туристам.",0,"В тексте: «Ахмад показывает город туристам».","Matnda: «Ахмад показывает город туристам».","In the text: «Ахмад показывает город туристам».");
 tf("Нодира дарит туристам шоколад.",1,"В тексте: «Я дарю туристам сувениры».","Matnda: «Я дарю туристам сувениры».","In the text: «Я дарю туристам сувениры».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Нодира?",["Школьница.","Студентка.","Учительница."],1,"В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка».");
 c("Какой сегодня день?",["Суббота.","Воскресенье.","Понедельник."],0,"В тексте: «Сегодня суббота».","Matnda: «Сегодня суббота».","In the text: «Сегодня суббота».");
 c("Кому Нодира звонит утром?",["Родителям.","Соседям.","Подругам."],2,"В тексте: «Утром я звоню подругам».","Matnda: «Утром я звоню подругам».","In the text: «Утром я звоню подругам».");
 c("Кто Алишер?",["Ученик.","Студент.","Турист."],0,"В тексте: «Он ученик».","Matnda: «Он ученик».","In the text: «Он ученик».");
 c("Кому Алишер помогает?",["Туристам.","Подругам.","Друзьям."],2,"В тексте: «Он помогает друзьям».","Matnda: «Он помогает друзьям».","In the text: «Он помогает друзьям».");
 c("Когда в Самарканд приезжают туристы?",["Утром.","Вечером.","Ночью."],1,"В тексте: «Вечером в Самарканд приезжают туристы».","Matnda: «Вечером в Самарканд приезжают туристы».","In the text: «Вечером в Самарканд приезжают туристы».");
 c("Что Нодира дарит туристам?",["Сувениры.","Шоколад.","Цветы."],0,"В тексте: «Я дарю туристам сувениры».","Matnda: «Я дарю туристам сувениры».","In the text: «Я дарю туристам сувениры».");
 c("Кому нравится город?",["Детям.","Студентам.","Туристам."],2,"В тексте: «Туристам нравится город».","Matnda: «Туристам нравится город».","In the text: «Туристам нравится город».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${qw(q.w)}» nimani anglatadi?`,`What does «${qw(q.w)}» mean?`,`Что значит «${qw(q.w)}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${qw(q.tw)}» nimani anglatadi?`,`What does «${qw(q.tw)}» mean?`,`Что значит «${qw(q.tw)}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
 return q;
}
return {
 trainer:{modes:MODES,mixN:20,mixAll:false,build:buildTR,resolve},
 test:{shuffle:true,modes:[
  {id:"lesson",label:Y("Тест урока","Dars testi","Lesson test"),build:buildTE},
  {id:"trki",label:Y("Формат ТРКИ","TRKI formati","TRKI format"),build:buildTRKI,record:false,
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала читайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,buildTRKI,resolve,NP,V,STRS,sent}
};
});
