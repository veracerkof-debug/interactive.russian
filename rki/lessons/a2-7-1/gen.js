/* Генераторы урока A2-7.1 «С кем? С подругой, с братом» (модуль A2-7 «С кем? Чем?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (именительный, дательный, винительный), а не неслова. «С кем?» — совместность: гулять, обедать, жить, играть в футбол, дружить, здороваться, прощаться, путешествовать.
   Не берутся: «чем?» (предметы, инструменты), «кем?», «с чем?», предлоги места, «заниматься / интересоваться / знакомиться» (другие уроки модуля); множественное число — только готовые «с родителями»; изолированные вопросы на ударение — только однозначные слова без имён.
   Сцены — по базе героев: Нодира — брат Алишер; сестра — только у Алишера; родители — у Нодиры, Алишера и Анны; у Кейт родители в Англии (семья не берётся); новых родственников и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INKY=IN("Выберите вопрос к слову в «…».","Soʻzga savolni tanlang («…» ichida).","Choose the question for the word in «…».");
const INFM=IN("Выберите форму «с кем?».","«С кем?» shaklini tanlang.","Choose the form «с кем?».");
const INSN=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INV=IN("Вставьте слово в нужной форме. В скобках — слово «кто?».","Soʻzni kerakli shaklda yozing. Qavsda — «кто?» soʻzi.","Type the word in the right form. In brackets — the «кто?» word.");
const INK2=IN("Кого? кому? или с кем? Выберите вопрос к слову в «…».","Кого? кому? yoki с кем? «…» ichidagi soʻzga savolni tanlang.","Кого? кому? or с кем? Choose the question for the word in «…».");
const INPN=IN("Выберите слово вместо «с кем?».","«С кем?» oʻrniga soʻzni tanlang.","Choose the word instead of «с кем?».");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// с кем: n — «кто?», i — «с кем?» (после «с»), d — «кому?», a — «кого?» (если известны), x — неверные варианты, если d/a нет, g — род (f, m, p), who — кто может быть подлежащим («Я» — всегда), t — теги
const NN=[
 {n:"подруга",i:"подругой",d:"подруге",a:"подругу",g:"f",r:"-а → -ой",who:["Нодира","Алишер","Ахмад","Анна","Кейт","Мария"],t:["fr","fam0"]},
 {n:"сестра",i:"сестрой",d:"сестре",a:"сестру",g:"f",r:"-а → -ой",who:["Алишер"],t:["fam"]},
 {n:"мама",i:"мамой",d:"маме",a:"маму",g:"f",r:"-а → -ой",who:["Нодира","Алишер","Ахмад","Анна"],t:["fam"]},
 {n:"папа",i:"папой",d:"папе",a:"папу",g:"m",r:"-а → -ой",who:["Нодира","Алишер","Ахмад","Анна"],t:["fam","ft"]},
 {n:"Нодира",i:"Нодирой",d:"Нодире",a:"Нодиру",g:"f",r:"-а → -ой",who:["Ахмад"],t:["fr"]},
 {n:"Анна",i:"Анной",d:"Анне",a:"Анну",g:"f",r:"-а → -ой",who:["Нодира"],t:["fr"]},
 {n:"брат",i:"братом",d:"брату",a:"брата",g:"m",r:"+ -ом",who:["Нодира","Анна"],t:["fam","ft"]},
 {n:"друг",i:"другом",d:"другу",a:"друга",g:"m",r:"+ -ом",who:["Нодира","Алишер","Ахмад","Анна","Кейт","Мария"],t:["fr","ft"]},
 {n:"одноклассник",i:"одноклассником",d:"однокласснику",a:"одноклассника",g:"m",r:"+ -ом",who:["Алишер","Анна"],t:["fr","ft"]},
 {n:"Алишер",i:"Алишером",d:"Алишеру",a:"Алишера",g:"m",r:"+ -ом",who:["Нодира","Ахмад"],t:["fr","ft"]},
 {n:"Ахмад",i:"Ахмадом",d:"Ахмаду",a:"Ахмада",g:"m",r:"+ -ом",who:["Нодира","Алишер"],t:["fr","ft"]},
 {n:"учитель",i:"учителем",d:"учителю",a:"учителя",g:"m",r:"-ь → -ем",who:["Нодира","Алишер","Анна"],t:["tch"]},
 {n:"родители",i:"родителями",x:["родители","родителям"],g:"p",r:"готовое слово",who:["Нодира","Алишер","Анна"],t:["fam"]},
 {n:"семья",i:"семьёй",x:["семья","семье"],g:"f",r:"готовое слово",who:["Нодира","Алишер","Анна"],t:["fam"]}
];
// глаголы: inf, f1 («я»), f3 («он/она»), mid — слова между глаголом и «с», ok — теги получателей
const V=[
 {inf:"гулять",f1:"гуляю",f3:"гуляет",mid:[],ok:["fr","fam"]},
 {inf:"обедать",f1:"обедаю",f3:"обедает",mid:[],ok:["fr","fam"]},
 {inf:"жить",f1:"живу",f3:"живёт",mid:[],ok:["fam"]},
 {inf:"играть",f1:"играю",f3:"играет",mid:["в","футбол"],ok:["ft"]},
 {inf:"дружить",f1:"дружу",f3:"дружит",mid:[],ok:["fr"]},
 {inf:"здороваться",f1:"здороваюсь",f3:"здоровается",mid:[],ok:["fr","tch"]},
 {inf:"прощаться",f1:"прощаюсь",f3:"прощается",mid:[],ok:["fr","tch"]},
 {inf:"путешествовать",f1:"путешествую",f3:"путешествует",mid:[],ok:["fr","fam"]},
 {inf:"разговаривать",f1:"разговариваю",f3:"разговаривает",mid:[],ok:["fr","fam"]}
];
// глаголы «кому?» и «кого?» — только для сравнения падежей
const VD=[["звоню","звонит"],["помогаю","помогает"]];
const VA=[["люблю","любит"],["вижу","видит"],["знаю","знает"]];
const SUBJ=["Я","Нодира","Алишер","Ахмад","Анна","Кейт","Мария"];
const SIB=(s,n)=>(s==="Нодира"&&n==="Алишер")||(s==="Алишер"&&n==="Нодира");
const okRec=(s,r,v)=>{
 if(s!=="Я"&&!r.who.includes(s))return false;
 if(r.n===s)return false;
 if(v){if(!r.t.some(t=>v.ok.includes(t)))return false;if(r.t.includes("fam0")&&!v.ok.includes("fr"))return false;
  if(["дружить","здороваться","прощаться"].includes(v.inf)&&SIB(s,r.n))return false;
  if(v.inf==="дружить"&&((s==="Алишер"&&r.n==="Ахмад")||(s==="Ахмад"&&r.n==="Алишер")))return false;   // 12 и 22 года: дружба неправдоподобна
  if(s==="Кейт"&&r.t.includes("fam"))return false;
  if(s==="Кейт"&&r.t.includes("tch"))return false}
 return true;
};
const wrongs=r=>r.d?[r.d,r.a]:r.x;
// предложение: {s,v,r,form,full,hole,tiles}
function sent(pk){
 let v,s,r,t=0;
 do{v=pk(V);s=pk(SUBJ);const pool=NN.filter(x=>okRec(s,x,v));r=pool.length?pk(pool):null;t++}while(!r&&t<80);
 const form=s==="Я"?v.f1:v.f3;
 const mk=w=>[s,form,...v.mid,"с",w].join(" ")+".";
 return {s,v,r,form,full:mk(r.i),hole:mk("…"),mk};
}
const rule=x=>Y(`${x.v.inf} с кем? — с ${x.r.i}. ${x.r.n} → ${x.r.i}: ${x.r.r}.`,`${x.v.inf} с кем? (kim bilan?) — с ${x.r.i}. ${x.r.n} → ${x.r.i}: ${x.r.r}.`,`${x.v.inf} с кем? (with whom?) — с ${x.r.i}. ${x.r.n} → ${x.r.i}: ${x.r.r}.`);
// ударение: слова без омографов и без двух допустимых ударений (без имён)
const STRS=["подру'гой","сестро'й","ма'мой","па'пой","бра'том","дру'гом","учи'телем","роди'телями","однокла'ссником","гуля'ю","обе'даю","дружу'","здоро'ваюсь","проща'юсь","путеше'ствую"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- вопрос к слову: «кто?» или «с кем?»
 B.ky=()=>{const x=sent(pk);const sub=pk([0,1])===0;
  const txt=sub?`«${x.s}» ${[x.form,...x.v.mid,"с",x.r.i].join(" ")}.`:`${[x.s,x.form,...x.v.mid].join(" ")} «с ${x.r.i}».`;
  const m=mk(["кто?","с кем?"],sub?"кто?":"с кем?");
  return {t:"choice",q:[INKY,txt],o:m.o,a:m.a,
   why:sub?Y(`«${x.s}» — человек, который гуляет, обедает, играет: «кто?».`,`«${x.s}» — odam, harakat qiladi: «кто?» (kim?).`,`«${x.s}» is the person who acts: «кто?» (who?).`):Y(`«с ${x.r.i}» — вместе: «с кем?».`,`«с ${x.r.i}» — birga: «с кем?» (kim bilan?).`,`«с ${x.r.i}» is together: «с кем?» (with whom?).`)}};
 // --- форма «с кем?» по слову «кто?»
 B.fm=()=>{const r=pk(NN);const m=mk([r.i,...wrongs(r)],r.i);
  return {t:"choice",q:[INFM,`«${r.n}» → с кем? с …`],o:m.o,a:m.a,
   why:Y(`${r.n} → ${r.i}: ${r.r}.`,`${r.n} → ${r.i}: ${r.r}.`,`${r.n} → ${r.i}: ${r.r}.`)}};
 // --- слово в предложении после «с»
 B.sn=()=>{const x=sent(pk);const m=mk([x.r.i,...wrongs(x.r)],x.r.i);
  return {t:"choice",q:[INSN,x.hole+" ("+x.r.n+")"],o:m.o,a:m.a,why:rule(x)}};
 // --- вставь форму (ввод)
 B.vf=()=>{const x=sent(pk);
  return {t:"type",q:[INV,`${x.hole} (${x.r.n})`],a:[x.r.i],why:rule(x)}};
 // --- кого? кому? или с кем?
 B.ky2=()=>{const k=pk([0,1,2]);let txt,why,ans;
  if(k===0){const x=sent(pk);txt=[x.s,x.form,...x.v.mid].join(" ")+" «с "+x.r.i+"».";ans="с кем?";why=Y(`«с ${x.r.i}» — вместе: «с кем?».`,`«с ${x.r.i}» — birga: «с кем?» (kim bilan?).`,`«с ${x.r.i}» is together: «с кем?» (with whom?).`)}
  else{const s=pk(SUBJ);const pool=NN.filter(z=>z.d&&z.a&&okRec(s,z,null));const r=pk(pool);
   if(k===1){const vd=pk(VD);const f=s==="Я"?vd[0]:vd[1];txt=s+" "+f+" «"+r.d+"».";ans="кому?";why=Y(`Звонить, помогать → «кому?»: ${r.d}.`,`Звонить, помогать → «кому?» (kimga?): ${r.d}.`,`To call, to help → «кому?» (to whom?): ${r.d}.`)}
   else{const va=pk(VA);const f=s==="Я"?va[0]:va[1];txt=s+" "+f+" «"+r.a+"».";ans="кого?";why=Y(`Любить, видеть, знать → «кого?»: ${r.a}.`,`Любить, видеть, знать → «кого?» (kimni?): ${r.a}.`,`To love, to see, to know → «кого?» (whom?): ${r.a}.`)}}
  const m=mk(["кого?","кому?","с кем?"],ans);return {t:"choice",q:[INK2,txt],o:m.o,a:m.a,why}};
 // --- с ним / с ней / с ними
 B.pn=()=>{const x=sent(pk);const txt=x.full+" → "+x.hole;const ans=x.r.g==="p"?"с ними":x.r.g==="f"?"с ней":"с ним";
  const why=ans==="с ней"?Y(`${x.r.i} — женщина или семья (она): «с ней».`,`${x.r.i} — ayol yoki oila (u): «с ней».`,`${x.r.i} is a woman or a family (she): «с ней».`):ans==="с ними"?Y(`${x.r.i} — много людей: «с ними».`,`${x.r.i} — koʻp odam: «с ними».`,`${x.r.i} — many people: «с ними».`):Y(`${x.r.i} — мужчина: «с ним».`,`${x.r.i} — erkak: «с ним».`,`${x.r.i} is a man: «с ним».`);
  const m=mk(["с ним","с ней","с ними"],ans);return {t:"choice",q:[INPN,txt],o:m.o,a:m.a,why}};
 // --- порядок слов
 B.ord=()=>{const x=sent(pk);const base=[x.s,x.form,...x.v.mid];const tiles=[...base,"с",x.r.i];
  const a1=[...base,"с",x.r.i].join(" ");const a2=["с",x.r.i,...base].join(" ");const a3=[x.s,"с",x.r.i,x.form,...x.v.mid].join(" ");
  return {t:"order",q:INO,w:sh(tiles),a:[a1,a2,a3],end:".",why:rule(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(271);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ky","Кто? или с кем?","Kim? yoki kim bilan?","Кто? or с кем?"],["fm","Форма «с кем?»","«С кем?» shakli","The form «с кем?»"],["sn","Слово в предложении","Gapdagi soʻz","The word in the sentence"],["vf","Вставьте слово","Soʻzni yozing","Type the word"],["ky2","Кого'? Кому'? С кем?","Кого'? Кому'? С кем?","Кого'? Кому'? С кем?"],["pn","С ним, с ней, с ни'ми","С ним, с ней, с ни'ми","С ним, с ней, с ни'ми"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ky",14,()=>BT_.ky());
 addN("fm",14,()=>BT_.fm());
 addN("sn",14,()=>BT_.sn());
 addN("vf",14,()=>BT_.vf());
 addN("ky2",14,()=>BT_.ky2());
 addN("pn",14,()=>BT_.pn());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.ky(),()=>B.ky(),()=>B.fm(),()=>B.fm(),()=>B.sn(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.vf(),()=>B.ky2(),()=>B.ky2(),()=>B.pn(),()=>B.pn(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Нодира гуляет с подругой.",0,"В тексте: «Утром я гуляю с подругой».","Matnda: «Утром я гуляю с подругой».","In the text: «Утром я гуляю с подругой».");
 tf("Нодира обедает с братом.",1,"В тексте: «Днём я обедаю с мамой и с папой».","Matnda: «Днём я обедаю с мамой и с папой».","In the text: «Днём я обедаю с мамой и с папой».");
 tf("Алишер играет в футбол с одноклассником.",0,"В тексте: «Мой брат Алишер играет в футбол с одноклассником».","Matnda: «Мой брат Алишер играет в футбол с одноклассником».","In the text: «Мой брат Алишер играет в футбол с одноклассником».");
 tf("Нодира идёт в кино с Алишером.",1,"В тексте: «Вечером я иду в кино с Ахмадом».","Matnda: «Вечером я иду в кино с Ахмадом».","In the text: «Вечером я иду в кино с Ахмадом».");
 tf("Нодира живёт с подругой.",1,"В тексте: «Я живу с родителями и с братом».","Matnda: «Я живу с родителями и с братом».","In the text: «Я живу с родителями и с братом».");
 tf("Нодира живёт с родителями.",0,"В тексте: «Я живу с родителями и с братом».","Matnda: «Я живу с родителями и с братом».","In the text: «Я живу с родителями и с братом».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Нодира?",["Школьница.","Студентка.","Учительница."],1,"В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка».");
 c("С кем Нодира гуляет утром?",["С мамой.","С братом.","С подругой."],2,"В тексте: «Утром я гуляю с подругой».","Matnda: «Утром я гуляю с подругой».","In the text: «Утром я гуляю с подругой».");
 c("С кем Нодира обедает днём?",["С мамой и с папой.","С подругой.","С Ахмадом."],0,"В тексте: «Днём я обедаю с мамой и с папой».","Matnda: «Днём я обедаю с мамой и с папой».","In the text: «Днём я обедаю с мамой и с папой».");
 c("Какой сегодня день?",["Воскресенье.","Суббота.","Пятница."],1,"В тексте: «Сегодня суббота».","Matnda: «Сегодня суббота».","In the text: «Сегодня суббота».");
 c("С кем Алишер играет в футбол?",["С одноклассником.","С мамой.","С Ахмадом."],0,"В тексте: «Алишер играет в футбол с одноклассником».","Matnda: «Алишер играет в футбол с одноклассником».","In the text: «Алишер играет в футбол с одноклассником».");
 c("С кем Нодира идёт в кино?",["С Алишером.","С подругой.","С Ахмадом."],2,"В тексте: «Вечером я иду в кино с Ахмадом».","Matnda: «Вечером я иду в кино с Ахмадом».","In the text: «Вечером я иду в кино с Ахмадом».");
 c("Кто Алишер?",["Друг Нодиры.","Брат Нодиры.","Папа Нодиры."],1,"В тексте: «Мой брат Алишер».","Matnda: «Мой брат Алишер».","In the text: «Мой брат Алишер».");
 c("С кем Нодира живёт?",["С подругой.","С родителями и с братом.","С Ахмадом."],1,"В тексте: «Я живу с родителями и с братом».","Matnda: «Я живу с родителями и с братом».","In the text: «Я живу с родителями и с братом».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «кому?» в вопросе «Что значит «…»?»: без второго знака вопроса
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${hd(q.w[0])}» nimani anglatadi?`,`What does «${hd(q.w[0])}» mean?`,`Что значит «${hd(q.w[0])}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${hd(q.tw[0])}» nimani anglatadi?`,`What does «${hd(q.tw[0])}» mean?`,`Что значит «${hd(q.tw[0])}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,NN,V,STRS,sent}
};
});
