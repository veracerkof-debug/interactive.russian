/* Генераторы урока A2-7.5 «Интересоваться, заниматься, знакомиться» (итог модуля A2-7 «С кем? Чем?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов, весь модуль) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (именительный, родительный, творительный другого числа), а не неслова.
   Интересоваться и заниматься — «чем?» без «с»; знакомиться — «с кем?» (с «с»); студент — «со студентами». «Увлекаться» и «гордиться» не берутся. Имена героев в творительном падеже не берутся (Кейт не склоняется).
   «Где?» (7.4) — только готовые фразы: над столом, перед домом, за парком, рядом с банком.
   Сцены — по базе героев: Нодира 21, Алишер 12, Ахмад 22, Анна 15, Кейт 24 (учительница), Реза 34 (переводчик); новых героев и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INIC=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INVB=IN("Выберите форму глагола.","Feʼlning shaklini tanlang.","Choose the form of the verb.");
const INSK=IN("Выберите форму «с кем?».","«С кем?» shaklini tanlang.","Choose the form «с кем?».");
const INPL=IN("Выберите форму. Смотрите на скобки.","Shaklni tanlang. Qavsga qarang.","Choose the form. Look at the brackets.");
const INQS=IN("Выберите вопрос к слову в «…».","«…» ichidagi soʻzga savolni tanlang.","Choose the question for the word in «…».");
const INFT=IN("Выберите слово в нужной форме.","Soʻzni kerakli shaklda tanlang.","Choose the word in the right form.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
const HER=["Нодира","Алишер","Ахмад","Анна","Кейт","Реза"];
// лица: 0 я, 1 ты, 2 он/она, 3 мы, 4 вы, 5 они
const SUBJ=[["Я",0],["Ты",1],["Нодира",2],["Алишер",2],["Ахмад",2],["Анна",2],["Кейт",2],["Реза",2],["Мы",3],["Вы",4],["Они",5]];
const VF={
 интересоваться:["интересуюсь","интересуешься","интересуется","интересуемся","интересуетесь","интересуются"],
 заниматься:["занимаюсь","занимаешься","занимается","занимаемся","занимаетесь","занимаются"],
 знакомиться:["знакомлюсь","знакомишься","знакомится","знакомимся","знакомитесь","знакомятся"],
 гулять:["гуляю","гуляешь","гуляет","гуляем","гуляете","гуляют"],
 обедать:["обедаю","обедаешь","обедает","обедаем","обедаете","обедают"],
 работать:["работаю","работаешь","работает","работаем","работаете","работают"]
};
// увлечения: n — «что?», i — «чем?»; кто из героев может быть подлежащим (местоимения — всегда)
const IO=[
 {n:"музыка",i:"музыкой",who:["Анна"]},
 {n:"спорт",i:"спортом",who:["Алишер","Анна","Ахмад"]},
 {n:"фотография",i:"фотографией",who:["Ахмад","Кейт","Реза","Алишер"]},
 {n:"литература",i:"литературой",who:["Нодира","Реза"]},
 {n:"русский язык",i:"русским языком",who:["Кейт","Реза","Нодира","Ахмад"]}
];
const ioFor=s=>IO.filter(x=>s[1]>=3||s[1]<=1||HER.indexOf(s[0])<0||x.who.includes(s[0]));
// люди: ns — «кто?» ед., i — «с кем?» ед., n — «кто?» мн., ip — «с кем?» мн., g — «много …» (родительный мн.), r — окончание; pp — предлог (с / со)
const NP=[
 {ns:"друг",i:"другом",n:"друзья",ip:"друзьями",g:"друзей",r:"-я → -ями",who:HER},
 {ns:"подруга",i:"подругой",n:"подруги",ip:"подругами",g:"подруг",r:"-и → -ами",who:["Нодира","Анна","Кейт"]},
 {ns:"коллега",i:"коллегой",n:"коллеги",ip:"коллегами",g:"коллег",r:"-и → -ами",who:["Кейт","Реза"]},
 {ns:"турист",i:"туристом",n:"туристы",ip:"туристами",g:"туристов",r:"-ы → -ами",who:["Ахмад","Кейт","Реза"]},
 {ns:"студент",i:"студентом",n:"студенты",ip:"студентами",g:"студентов",r:"-ы → -ами",who:["Нодира","Ахмад"],pp:"со"},
 {ns:"ребёнок",i:"ребёнком",n:"дети",ip:"детьми",g:"детей",r:"готовое слово",who:["Кейт","Нодира"]},
 {ns:"человек",i:"человеком",n:"люди",ip:"людьми",g:"людей",r:"готовое слово",who:HER},
 {ns:"одноклассник",i:"одноклассником",n:"одноклассники",ip:"одноклассниками",g:"одноклассников",r:"-и → -ами",who:["Алишер","Анна"]},
 {ns:"родитель",i:"",n:"родители",ip:"родителями",g:"родителей",r:"-и → -ями",who:["Нодира","Алишер"],noSg:1}
];
const byN=n=>NP.find(x=>x.ns===n);
// глаголы с «с»: какие люди подходят; кто не может быть подлежащим
const VP=[
 {inf:"гулять",rc:["друг","подруга","студент","ребёнок","родитель","одноклассник","коллега","человек"],no:[]},
 {inf:"обедать",rc:["друг","подруга","коллега","родитель","турист","одноклассник"],no:[]},
 {inf:"работать",rc:["коллега","ребёнок","турист","человек"],no:["Алишер","Анна"]},
 {inf:"знакомиться",rc:["турист","студент","человек","ребёнок","коллега","одноклассник","друг","подруга"],no:[]}
];
const okS=(s,r)=>s[1]>=3||s[1]<=1||r.who.includes(s[0]);
const prep=r=>r.pp||"с";
// предложение «с кем?»: {s,v,r,sg,form,mk}
function sent(pk,opt){
 opt=opt||{};let v,s,r,t=0;
 do{v=pk(VP);s=pk(SUBJ);const pool=NP.filter(x=>v.rc.includes(x.ns)&&okS(s,x)&&!v.no.includes(s[0])&&!(opt.sg&&x.noSg));r=pool.length?pk(pool):null;t++}while(!r&&t<120);
 const form=VF[v.inf][s[1]];
 const sg=opt.sg===1?true:(r.noSg?false:undefined);
 return {s:s[0],v,r,form,mk:(w,p)=>`${s[0]} ${form} ${p||prep(r)} ${w}.`};
}
const rule=(r,w,sg)=>Y(`«с кем?»: ${prep(r)} ${w}. ${sg?`${r.ns} → ${r.i}: -ом / -ой / -ем.`:`${r.n} → ${r.ip}: ${r.r}.`}`,`«с кем?» (kim bilan?): ${prep(r)} ${w}. ${sg?`${r.ns} → ${r.i}: -ом / -ой / -ем.`:`${r.n} → ${r.ip}: ${r.r}.`}`,`«с кем?» (with whom?): ${prep(r)} ${w}. ${sg?`${r.ns} → ${r.i}: -ом / -ой / -ем.`:`${r.n} → ${r.ip}: ${r.r}.`}`);
// предметы «чем?»: [рамка, «что?», «чем?», родительный]
const TL=[
 ["Я пишу …","ручка","ручкой","ручки"],["Нодира пишет …","ручка","ручкой","ручки"],["Я пишу …","карандаш","карандашом","карандаша"],
 ["Мама ест суп …","ложка","ложкой","ложки"],["Я ем салат …","вилка","вилкой","вилки"],["Мама режет сыр …","нож","ножом","ножа"],
 ["Я открываю дверь …","ключ","ключом","ключа"],["Мы едем в Самарканд …","поезд","поездом","поезда"],["Ахмад едет домой …","автобус","автобусом","автобуса"],
 ["Алишер фотографирует …","телефон","телефоном","телефона"]
];
// профессии: [рамка, «кто?», «кем?», родительный]
const PR=[
 ["Он работает …","врач","врачом","врача"],["Он работает …","водитель","водителем","водителя"],["Он работает …","повар","поваром","повара"],
 ["Он работает …","продавец","продавцом","продавца"],["Он работает …","официант","официантом","официанта"],["Он работает …","инженер","инженером","инженера"],
 ["Она работает …","медсестра","медсестрой","медсестры"],["Она работает …","учительница","учительницей","учительницы"],["Кейт работает …","учительница","учительницей","учительницы"]
];
// место (7.4): только готовые фразы
const PL=[["Лампа над …","стол","столом","стола"],["Машина перед …","дом","домом","дома"],["Кафе за …","парк","парком","парка"],["Кафе рядом с …","банк","банком","банка"]];
// ударение: слова без омографов и без двух допустимых ударений, не меньше трёх гласных
const STRS=["интересова'ться","занима'ться","знако'миться","литерату'ра","фотогра'фия","колле'ги","тури'сты","студе'нты","роди'тели","му'зыкой","друзья'ми","колле'гами","тури'стами","студе'нтами"];
const QW=["кого?","кому?","с кем?","чем?","кем?"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- чем? после интересоваться / заниматься
 B.ic=()=>{const inf=pk(["интересоваться","заниматься"]);const s=pk(SUBJ);const io=pk(ioFor(s));const f=VF[inf][s[1]];
  const m=mk([io.i,io.n,"с "+io.i],io.i);
  return {t:"choice",q:[INIC,`${s[0]} ${f} … (${io.n}).`],o:m.o,a:m.a,
   why:Y(`«${inf}» → «чем?» без «с»: ${io.i}.`,`«${inf}» → «чем?» («с» siz): ${io.i}.`,`«${inf}» → «чем?» (no «с»): ${io.i}.`)}};
 // --- форма глагола
 B.vb=()=>{const inf=pk(["интересоваться","заниматься","знакомиться"]);const s=pk(SUBJ);let tail;
  if(inf==="знакомиться"){const r=pk(NP.filter(x=>okS(s,x)&&x.ns!=="одноклассник"&&x.ns!=="подруга"||x.ns==="человек"));tail=prep(r)+" "+r.ip}
  else{const io=pk(ioFor(s));tail=io.i}
  const right=VF[inf][s[1]];const others=sh(VF[inf].filter((x,i)=>i!==s[1])).slice(0,2);const m=mk([right,...others],right);
  return {t:"choice",q:[INVB,`${s[0]} … ${tail}. (${inf})`],o:m.o,a:m.a,
   why:Y(`${s[0]} → ${right}.`,`${s[0]} → ${right}.`,`${s[0]} → ${right}.`)}};
 // --- «с кем?»: одно или много
 B.sk=()=>{const x=sent(pk,{});const r=x.r;const sg=r.noSg?false:pk([0,1])===0;
  const right=sg?r.i:r.ip,nom=sg?r.ns:r.n,oth=sg?r.ip:r.i;
  const o=oth?[right,nom,oth]:[right,nom,r.g];const m=mk(o,right);
  return {t:"choice",q:[INSK,`${x.s} ${x.form} ${prep(r)} … (${nom})`],o:m.o,a:m.a,why:rule(r,right,sg)}};
 // --- один или много (по скобкам)
 B.pl=()=>{const x=sent(pk,{sg:0});const r=x.r;const sg=r.noSg?false:pk([0,1])===0;
  const sig=sg?"1 "+r.ns:"много "+r.g;const right=sg?r.i:r.ip;const o=r.i?[r.i,r.ip,r.ns]:[r.ip,r.n,r.g];const m=mk(o,right);
  return {t:"choice",q:[INPL,`${x.s} ${x.form} ${prep(r)} … (${sig}).`],o:m.o,a:m.a,
   why:sg?Y(`1 → -ом / -ой / -ем: ${r.i}.`,`1 → -ом / -ой / -ем: ${r.i}.`,`1 → -ом / -ой / -ем: ${r.i}.`):Y(`Много → -ами / -ями: ${r.ip}.`,`Koʻp → -ами / -ями: ${r.ip}.`,`Many → -ами / -ями: ${r.ip}.`)}};
 // --- вопрос к слову: кого? кому? с кем? чем? кем?
 B.qs=()=>{const k=pk([0,1,2,3,4,5]);let txt,ans,why;
  if(k===0){const x=sent(pk,{});txt=`${x.s} ${x.form} «${prep(x.r)} ${x.r.ip}».`;ans="с кем?";why=Y(`«с» + творительный: «с кем?»`,`«с» + tvoritelnyy: «с кем?» (kim bilan?)`,`«с» + instrumental: «с кем?» (with whom?)`)}
  else if(k===1){const s=pk(SUBJ.filter(z=>z[1]!==0&&z[1]!==1));const io=pk(ioFor(s));const inf=pk(["интересоваться","заниматься"]);txt=`${s[0]} ${VF[inf][s[1]]} «${io.i}».`;ans="чем?";why=Y(`«${inf}» → «чем?»: ${io.i}.`,`«${inf}» → «чем?» (nima bilan?): ${io.i}.`,`«${inf}» → «чем?» (with what?): ${io.i}.`)}
  else if(k===2){const t=pk(PR);txt=`${t[0].replace("…","«"+t[2]+"»")}`;ans="кем?";why=Y(`«работает» → «кем?»: ${t[2]}.`,`«работает» → «кем?» (kim boʻlib?): ${t[2]}.`,`«работает» → «кем?» (as whom?): ${t[2]}.`)}
  else if(k===3){const t=pk(TL);txt=`${t[0].replace("…","«"+t[2]+"»")}`;ans="чем?";why=Y(`Инструмент → «чем?»: ${t[2]}.`,`Vosita → «чем?» (nima bilan?): ${t[2]}.`,`A tool → «чем?» (with what?): ${t[2]}.`)}
  else if(k===4){const s=pk(["Я","Нодира","Алишер","Ахмад"]);const f=s==="Я"?"звоню":"звонит";const w=s==="Я"?pk(["другу","подруге","брату"]):pk(["другу","подруге","брату","сестре"]);txt=`${s} ${f} «${w}».`;ans="кому?";why=Y(`«звонить» → «кому?»: ${w}.`,`«звонить» → «кому?» (kimga?): ${w}.`,`«звонить» → «кому?» (to whom?): ${w}.`)}
  else{const s=pk(["Я","Нодира","Алишер","Ахмад"]);const f=s==="Я"?"вижу":"видит";const w=pk(["друга","подругу","брата","сестру"]);txt=`${s} ${f} «${w}».`;ans="кого?";why=Y(`«видеть» → «кого?»: ${w}.`,`«видеть» → «кого?» (kimni?): ${w}.`,`«видеть» → «кого?» (whom?): ${w}.`)}
  const rest=sh(QW.filter(z=>z!==ans)).slice(0,3);const m=mk([ans,...rest],ans);return {t:"choice",q:[INQS,txt],o:m.o,a:m.a,why}};
 // --- форма в предложении: с кем / чем / кем / где
 B.ft=()=>{const k=pk([0,1,2,3]);
  if(k===0){const x=sent(pk,{});const r=x.r;const sg=r.noSg?false:pk([0,1])===0;const right=sg?r.i:r.ip;const nom=sg?r.ns:r.n;const m=mk([right,nom,sg?r.g:r.g],right);
   return {t:"choice",q:[INFT,`${x.s} ${x.form} ${prep(r)} … (${nom}).`],o:m.o,a:m.a,why:rule(r,right,sg)}}
  const T=k===1?TL:k===2?PR:PL;const t=pk(T);const m=mk([t[2],t[1],t[3]],t[2]);
  const why=k===1?Y(`Инструмент → «чем?»: ${t[2]}.`,`Vosita → «чем?» (nima bilan?): ${t[2]}.`,`A tool → «чем?» (with what?): ${t[2]}.`):k===2?Y(`Профессия → «кем?»: ${t[2]}.`,`Kasb → «кем?» (kim boʻlib?): ${t[2]}.`,`A job → «кем?» (as whom?): ${t[2]}.`):Y(`«где?»: ${t[0].replace("…","")}${t[2]}. Готовая фраза.`,`«где?» (qayerda?): ${t[0].replace("…","")}${t[2]}. Tayyor ibora.`,`«где?» (where?): ${t[0].replace("…","")}${t[2]}. A ready phrase.`);
  return {t:"choice",q:[INFT,`${t[0]} (${t[1]})`],o:m.o,a:m.a,why}};
 // --- порядок слов
 B.ord=()=>{const k=pk([0,1,2]);let tiles,a1,a2=null;
  if(k===0){const inf=pk(["интересоваться","заниматься"]);const s=pk(SUBJ);const io=pk(ioFor(s));const w=io.i.split(" ");tiles=[s[0],VF[inf][s[1]],...w];a1=tiles.join(" ")}
  else{const x=sent(pk,{});const r=x.r;const sg=r.noSg?false:pk([0,1])===0;const w=sg?r.i:r.ip;tiles=[x.s,x.form,prep(r),w];a1=tiles.join(" ");a2=null}
  return {t:"order",q:INO,w:sh(tiles),a:a2?[a1,a2]:[a1],end:".",why:Y("Кто — глагол — «чем?» или «с кем?».","Kim — feʼl — «чем?» yoki «с кем?».","Who — verb — «чем?» or «с кем?».")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(275);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ic","Интересоваться, заниматься","Интересоваться, заниматься","Интересоваться, заниматься"],["vb","Форма глагола","Feʼl shakli","The verb form"],["sk","Форма «с кем?»","«С кем?» shakli","The form «с кем?»"],["pl","Один или много?","Bitta yoki koʻp?","One or many?"],["qs","Вопрос к слову","Soʻzga savol","A question to the word"],["ft","Форма в предложении","Gapdagi shakl","The form in the sentence"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ic",14,()=>BT_.ic());
 addN("vb",14,()=>BT_.vb());
 addN("sk",14,()=>BT_.sk());
 addN("pl",14,()=>BT_.pl());
 addN("qs",14,()=>BT_.qs());
 addN("ft",14,()=>BT_.ft());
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
 [()=>B.vb(),()=>B.vb(),()=>B.ic(),()=>B.ic(),()=>B.ic(),()=>B.sk(),()=>B.sk(),()=>B.pl(),()=>B.pl(),()=>B.ft(),()=>B.ft(),()=>B.ft(),()=>B.ft(),()=>B.qs(),()=>B.qs(),()=>B.ord()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 0, 1
 tf("Кейт интересуется фотографией.",0,"В тексте: «Я тоже интересуюсь фотографией».","Matnda: «Я тоже интересуюсь фотографией».","In the text: «Я тоже интересуюсь фотографией».");
 tf("Реза занимается спортом.",1,"В тексте: «Реза занимается русским языком».","Matnda: «Реза занимается русским языком».","In the text: «Реза занимается русским языком».");
 tf("Кейт обедает с детьми.",1,"В тексте: «Вечером я обедаю с Резой и с гидом».","Matnda: «Вечером я обедаю с Резой и с гидом».","In the text: «Вечером я обедаю с Резой и с гидом».");
 tf("Реза занимается русским языком.",0,"В тексте: «Реза занимается русским языком».","Matnda: «Реза занимается русским языком».","In the text: «Реза занимается русским языком».");
 tf("Кейт обедает с гидом.",0,"В тексте: «Вечером я обедаю с Резой и с гидом».","Matnda: «Вечером я обедаю с Резой и с гидом».","In the text: «Вечером я обедаю с Резой и с гидом».");
 tf("Сегодня Кейт в Ташкенте.",1,"В тексте: «Сегодня я на экскурсии в Самарканде».","Matnda: «Сегодня я на экскурсии в Самарканде».","In the text: «Сегодня я на экскурсии в Самарканде».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Кейт?",["Студентка.","Гид.","Учительница."],2,"В тексте: «Я учительница».","Matnda: «Я учительница».","In the text: «Я учительница».");
 c("С кем Кейт работает?",["С детьми.","С туристами.","С друзьями."],0,"В тексте: «Я работаю с детьми».","Matnda: «Я работаю с детьми».","In the text: «Я работаю с детьми».");
 c("Где Кейт сегодня?",["В Самарканде.","В кафе.","В Ташкенте."],0,"В тексте: «Сегодня я на экскурсии в Самарканде».","Matnda: «Сегодня я на экскурсии в Самарканде».","In the text: «Сегодня я на экскурсии в Самарканде».");
 c("Кто говорит: «Познакомьтесь, это Реза»?",["Гид.","Кейт.","Реза."],0,"В тексте: «Гид говорит: «Познакомьтесь, это Реза»».","Matnda: «Гид говорит: «Познакомьтесь, это Реза»».","In the text: «Гид говорит: «Познакомьтесь, это Реза»».");
 c("Чем интересуется Реза?",["Музыкой.","Литературой.","Фотографией."],2,"В тексте: «Реза интересуется фотографией».","Matnda: «Реза интересуется фотографией».","In the text: «Реза интересуется фотографией».");
 c("Чем занимается Реза?",["Спортом.","Русским языком.","Музыкой."],1,"В тексте: «Реза занимается русским языком».","Matnda: «Реза занимается русским языком».","In the text: «Реза занимается русским языком».");
 c("С кем Кейт обедает вечером?",["С Резой и с гидом.","С детьми.","С друзьями."],0,"В тексте: «Вечером я обедаю с Резой и с гидом».","Matnda: «Вечером я обедаю с Резой и с гидом».","In the text: «Вечером я обедаю с Резой и с гидом».");
 c("С кем Кейт знакомится?",["С детьми.","С друзьями.","С людьми."],2,"В тексте: «Я знакомлюсь с людьми».","Matnda: «Я знакомлюсь с людьми».","In the text: «Я знакомлюсь с людьми».");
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
 debug:{bank,buildTRKI,resolve,NP,VP,STRS,sent}
};
});
