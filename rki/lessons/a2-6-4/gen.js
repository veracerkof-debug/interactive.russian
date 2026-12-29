/* Генераторы урока A2-6.4 «К кому? К врачу, к другу; по» (модуль A2-6 «Кому?»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. «К кому?» — только готовые формы людей из словаря (врачу, другу, подруге, учителю, бабушке, дедушке, начальнику, соседу, Нодире, Алишеру, Ахмаду, Ержану, Анне).
   Сцены реалистичны: у каждого героя свой список «к кому идёт» (ребёнок — к учителю, к врачу, к соседу; взрослый — к начальнику и т. д.). Герои — по базе docs/rki-geroi (Алишер 12, Анна 15, Нодира 21, Ахмад 22, Мария 23, Ержан 30; Самарканд: Алишер, Нодира, Ахмад; Ташкент: Анна, Мария, Ержан).
   «По» — только четыре готовых сочетания (по телефону, по почте, по работе, по субботам / по воскресеньям); в каждом задании ложные варианты исключены самим предложением («сейчас», «каждую субботу», «о работе»).
   Не берутся: слова с двумя допустимыми ударениями (хлеба, слова, года…), имена в изолированных вопросах на ударение; Кейт (не склоняется); Мария как цель «к кому?» (Марии = род. п.).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INKK=IN("Вы'берите сло'во. Смотри'те: к кому'?","Soʻzni tanlang. Qarang: к кому? (kimning oldiga?).","Choose the word. Look: к кому? (to whom?).");
const INEX=IN("Напиши'те сло'во в фо'рме «к кому'?».","Soʻzni «к кому?» shaklida yozing.","Write the word in the form «к кому?».");
const INVK=IN("Вы'берите сло'во: в, на и'ли к?","Soʻzni tanlang: в, на yoki к?","Choose the word: в, на or к?");
const INUK=IN("Вы'берите сло'во: у, к и'ли в?","Soʻzni tanlang: у, к yoki в?","Choose the word: у, к or в?");
const INPR=IN("Вы'берите сло'во. Смотри'те на ско'бки.","Soʻzni tanlang. Qavsga qarang.","Choose the word. Look at the brackets.");
const INPO=IN("Вы'берите сочета'ние с «по».","«По» bilan birikmani tanlang.","Choose the phrase with «по».");
const INSC=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// люди-цели: nom — «кто?», gen — родительный (для «у …»), dat — «кому?», g — род (для «он / она»)
const D={
 vrach:{nom:"врач",gen:"врача",dat:"врачу",g:"m"},drug:{nom:"друг",gen:"друга",dat:"другу",g:"m"},podr:{nom:"подруга",gen:"подруги",dat:"подруге",g:"f"},
 uch:{nom:"учитель",gen:"учителя",dat:"учителю",g:"m"},bab:{nom:"бабушка",gen:"бабушки",dat:"бабушке",g:"f"},ded:{nom:"дедушка",gen:"дедушки",dat:"дедушке",g:"m"},
 nach:{nom:"начальник",gen:"начальника",dat:"начальнику",g:"m"},sos:{nom:"сосед",gen:"соседа",dat:"соседу",g:"m"},
 nod:{nom:"Нодира",gen:"Нодиры",dat:"Нодире",g:"f"},ali:{nom:"Алишер",gen:"Алишера",dat:"Алишеру",g:"m"},ahm:{nom:"Ахмад",gen:"Ахмада",dat:"Ахмаду",g:"m"},
 erj:{nom:"Ержан",gen:"Ержана",dat:"Ержану",g:"m"},ann:{nom:"Анна",gen:"Анны",dat:"Анне",g:"f"}
};
// кто к кому ходит: s — подлежащее, v — глагол (в той же форме для «идёт» / «едет»), to — ключи из D (реалистично для героя)
const TR=[
 {s:"Алишер",v:"идёт",g:"m",to:["vrach","uch","drug","sos","bab","ded"]},
 {s:"Нодира",v:"идёт",g:"f",to:["vrach","podr","bab","ded","ahm"]},
 {s:"Ахмад",v:"идёт",g:"m",to:["vrach","drug","sos","nod"]},
 {s:"Ержан",v:"идёт",g:"m",to:["vrach","nach","drug","sos"]},
 {s:"Мария",v:"идёт",g:"f",to:["vrach","podr","drug"]},
 {s:"Анна",v:"идёт",g:"f",to:["vrach","uch","podr","sos"]},
 {s:"Ахмад",v:"едет",g:"m",to:["erj"]},{s:"Нодира",v:"едет",g:"f",to:["ann"]},{s:"Ержан",v:"едет",g:"m",to:["ahm"]},
 {s:"Я",v:"иду",g:"p",to:["vrach","drug","podr","uch","bab","ded","sos"]},{s:"Мы",v:"идём",g:"p",to:["vrach","drug","podr","uch","bab","ded","sos"]},
 {s:"Мы",v:"едем",g:"p",to:["bab","ded","drug","podr"]},{s:"Ты",v:"идёшь",g:"p",to:["vrach","drug","podr","uch","sos"]},{s:"Вы",v:"идёте",g:"p",to:["vrach","drug","podr","uch","sos"]}
];
// места: в или на + винительный; kids — для детей, adult — для взрослых
const PL={
 kids:[["школу","в"],["больницу","в"],["аптеку","в"],["магазин","в"],["парк","в"]],
 adult:[["почту","на"],["вокзал","на"],["магазин","в"],["аптеку","в"],["парк","в"],["больницу","в"]],
 erj:[["работу","на"],["банк","в"],["почту","на"],["вокзал","на"],["магазин","в"]]
};
const PLS=[{s:"Алишер",v:"идёт",pl:"kids"},{s:"Анна",v:"идёт",pl:"kids"},{s:"Нодира",v:"идёт",pl:"adult"},{s:"Ахмад",v:"идёт",pl:"adult"},{s:"Мария",v:"идёт",pl:"adult"},{s:"Ержан",v:"идёт",pl:"erj"},
 {s:"Я",v:"иду",pl:"adult"},{s:"Мы",v:"идём",pl:"adult"},{s:"Ты",v:"идёшь",pl:"adult"}];
// люди для «ко мне, к тебе, к нему…»: dat — «кому?», g — род
const PP={nod:{n:"Нодира",dat:"Нодире",g:"f"},ali:{n:"Алишер",dat:"Алишеру",g:"m"},ahm:{n:"Ахмад",dat:"Ахмаду",g:"m"},erj:{n:"Ержан",dat:"Ержану",g:"m"},ann:{n:"Анна",dat:"Анне",g:"f"},mar:{n:"Мария",dat:"Марии",g:"f"}};
const PRN=["ко мне","к тебе","к вам","к нему","к ней","к ним","к нам"];
// (говорящий, адресат на «ты») — друзья или семья
const FR=[["nod","ahm"],["ahm","nod"]];   // друзья из Самарканда (на «ты»; ходят пешком)
const FORM=[["nod","vrach"],["ahm","uch"],["erj","nach"],["mar","vrach"],["nod","uch"],["erj","vrach"]];   // на «вы»
const WHEN=["в воскресенье","вечером"];   // по субботам Нодира у бабушки, по воскресеньям она дома: звать к себе можно в воскресенье
// ударение: слова без омографов, без имён и без двух допустимых ударений
const STRS=["врачу'","подру'ге","ба'бушке","де'душке","нача'льнику","сосе'ду","учи'телю","телефо'ну","по'чте","рабо'те","суббо'там","воскресе'ньям","приходи'","приходи'те","го'сти"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const trip=()=>{const t=pk(TR);const k=pk(t.to);return {s:t.s,v:t.v,d:D[k],k}};
 // --- к кому? (выбор формы)
 B.kk=()=>{const x=trip();const d=x.d;const m=mk([d.nom,d.gen,d.dat],d.dat);
  return {t:"choice",q:[INKK,`${x.s} ${x.v} к … .`],o:m.o,a:m.a,why:Y(`После «к» — «кому?»: ${d.dat}, а не «${d.nom}», «${d.gen}».`,`«К» dan keyin — «кому?»: ${d.dat}, «${d.nom}» va «${d.gen}» emas.`,`After «к» — «кому?»: ${d.dat}, not «${d.nom}» or «${d.gen}».`)}};
 // --- к кому? (ввод)
 B.ex=()=>{const x=trip();const d=x.d;
  return {t:"type",q:[INEX,`${x.s} ${x.v} к … . (${d.nom})`],a:[d.dat],why:Y(`«К кому?» — ${d.dat}.`,`«К кому?» — ${d.dat}.`,`«К кому?» — ${d.dat}.`)}};
 // --- в, на или к
 B.vk=()=>{let q;
  if(pk([0,1])){const x=trip();q={w:x.d.dat,p:"к",s:x.s,v:x.v,pers:1}}
  else{const c=pk(PLS);const pl=pk(PL[c.pl]);q={w:pl[0],p:pl[1],s:c.s,v:c.v,pers:0}}
  const m=mk(["в","на","к"],q.p);
  return {t:"choice",q:[INVK,`${q.s} ${q.v} … ${q.w}.`],o:m.o,a:m.a,why:q.pers?Y(`Человек — «к» и «кому?»: к ${q.w}.`,`Odam — «к» va «кому?»: к ${q.w}.`,`A person — «к» and «кому?»: к ${q.w}.`):Y(`Место — «${q.p}»: ${q.p} ${q.w}.`,`Joy — «${q.p}»: ${q.p} ${q.w}.`,`A place — «${q.p}»: ${q.p} ${q.w}.`)}};
 // --- у или к
 B.uk=()=>{const x=trip();const d=x.d;const here=pk([0,1]);
  const fr=here?`${x.s} сейчас … ${d.gen}.`:`${x.s} ${x.v} … ${d.dat}.`;
  const m=mk(["у","к","в"],here?"у":"к");
  return {t:"choice",q:[INUK,fr],o:m.o,a:m.a,why:here?Y(`Где сейчас? — «у» и родительный: у ${d.gen}.`,`Hozir qayerda? — «у» va qaratqich: у ${d.gen}.`,`Where now? — «у» and the genitive: у ${d.gen}.`):Y(`Куда идёт? — «к» и «кому?»: к ${d.dat}.`,`Qayerga boryapti? — «к» va «кому?»: к ${d.dat}.`,`Where to? — «к» and «кому?»: к ${d.dat}.`)}};
 // --- ко мне, к тебе, к нему …
 const gp=(k)=>PP[k];
 B.pr=()=>{const kind=pk(["me","you","vy","he","she","they","we"]);let fr,c;
  const wh=pk(WHEN);
  if(kind==="me"){const f=pk(FR);const a=gp(f[0]),b=gp(f[1]);c="ко мне";fr=`${a.n} → ${b.n}: «Приходи … ${wh}!» (к ${a.dat})`}
  else if(kind==="you"){const f=pk(FR);const a=gp(f[0]),b=gp(f[1]);c="к тебе";fr=`${a.n} → ${b.n}: «Я иду … ${wh}.» (к ${b.dat})`}
  else if(kind==="vy"){const f=pk(FORM);const a=gp(f[0]);const d=D[f[1]];c="к вам";fr=`${a.n} → ${d.nom}: «Можно … ?» (к ${d.dat})`}
  else if(kind==="he"){const f=pk(FR);const a=gp(f[0]),b=gp(f[1]);const x=gp(pk(["ali","erj"]));c="к нему";fr=`${a.n} → ${b.n}: «Я иду … .» (к ${x.dat})`}
  else if(kind==="she"){const f=FR[0];const a=gp(f[0]),b=gp(f[1]);const x=gp(pk(["ann","mar"]));c="к ней";fr=`${a.n} → ${b.n}: «Я еду … .» (к ${x.dat})`}
  else if(kind==="they"){const f=pk(FR.filter(f=>f[0]==="nod"));const a=gp(f[0]),b=gp(f[1]);c="к ним";fr=`${a.n} → ${b.n}: «Я иду … .» (к бабушке и дедушке)`}
  else{c="к нам";fr=`Нодира и Алишер → Ахмад: «Приходи … ${wh}!» (к Нодире и Алишеру)`}
  const excl=c==="к тебе"?"к вам":c==="к вам"?"к тебе":"";   // ты / вы различает отношение героев, поэтому в ложных вариантах парной формы нет
  const wr=sh(PRN.filter(x=>x!==c&&x!==excl)).slice(0,2);const m=mk([c,...wr],c);
  return {t:"choice",q:[INPR,fr],o:m.o,a:m.a,why:Y(`Правильно: «${c}». «Ко мне» — это я; «к тебе» — ты; «к вам» — вы; «к нему, к ней, к ним» — он, она, они; «к нам» — мы.`,`Toʻgʻrisi: «${c}». «Ко мне» — men; «к тебе» — sen; «к вам» — siz; «к нему, к ней, к ним» — u, ular; «к нам» — biz.`,`Correct: «${c}». «Ко мне» — I; «к тебе» — you; «к вам» — you (polite); «к нему, к ней, к ним» — he, she, they; «к нам» — we.`)}};
 // --- по телефону, по почте, по работе, по субботам
 const PH=[["Нодира","f"],["Ахмад","m"],["Ержан","m"],["Мария","f"],["Анна","f"]];
 // кто к кому ходит в субботу (sat) и в воскресенье (sun): по субботам Нодира у бабушки (с Алишером) и дедушки, по воскресеньям она дома; Ержан по субботам дома
 const SAT=[["Алишер","m",{sat:["bab","ded","drug"],sun:["sos","drug"]}],["Нодира","f",{sat:["bab","ded"],sun:[]}],["Ахмад","m",{sat:["drug","sos"],sun:["drug","sos"]}],["Ержан","m",{sat:[],sun:["drug","sos"]}],["Анна","f",{sat:["podr","uch"],sun:["podr"]}],["Мария","f",{sat:["podr"],sun:["podr"]}]];
 const SATOK=day=>SAT.filter(p=>p[2][day].length);
 B.po=()=>{const kind=pk(["ph","ph","ml","ml","sat","sat","sun","wk"]);let st,c,wr;
  if(kind==="ph"){const p=pk(PH);st=pk([`Алло! ${p[0]} сейчас говорит … .`,`${p[0]} сейчас звонит другу … .`]);c="по телефону";wr=["по почте","по субботам"]}
  else if(kind==="ml"){const p=pk(PH);st=`Сейчас ${p[0]} отправляет письмо … .`;c="по почте";wr=["по телефону","по субботам"]}
  else if(kind==="sat"||kind==="sun"){const dk=kind==="sat"?"sat":"sun";const p=pk(SATOK(dk));const d=D[pk(p[2][dk])];const day=kind==="sat"?"каждую субботу":"каждое воскресенье";const pr=p[1]==="m"?"Он":"Она";st=`${p[0]} ${day} идёт к ${d.dat}. ${pr} идёт … .`;c=kind==="sat"?"по субботам":"по воскресеньям";wr=sh([kind==="sat"?"по воскресеньям":"по субботам",pk(["по телефону","по почте"])])}
  else{st="Ержан идёт к начальнику. Ему нужно говорить о работе. Он идёт … .";c="по работе";wr=["по почте","по телефону"]}
  const m=mk([c,...wr],c);
  return {t:"choice",q:[INPO,st],o:m.o,a:m.a,why:Y(`Правильно: «${c}».`,`Toʻgʻrisi: «${c}».`,`Correct: «${c}».`)}};
 // --- выберите правильное предложение
 B.sc=()=>{const kind=pk([0,1,2,3,4]);let c,w1,w2,why;
  if(kind===0||kind===1){const x=trip();const d=x.d;c=`${x.s} ${x.v} к ${d.dat}.`;
   w1=kind===0?`${x.s} ${x.v} в ${d.dat}.`:`${x.s} ${x.v} ${d.dat}.`;w2=kind===0?`${x.s} ${x.v} у ${d.gen}.`:`${x.s} ${x.v} к ${d.gen}.`;
   why=Y(`Правильно: «${c}» (к + кому?).`,`Toʻgʻrisi: «${c}» (к + кому?).`,`Correct: «${c}» (к + кому?).`)}
  else if(kind===2){const k=pk([["ко мне",["к мне","мне"],"Приходи"],["к тебе",["ко тебе","тебе"],"Я иду"],["к нему",["к ему","ему"],"Я иду"],["к ней",["ко ней","ней"],"Я иду"],["к ним",["к им","им"],"Мы идём"]]);
   c=`${k[2]} ${k[0]}.`;w1=`${k[2]} ${k[1][0]}.`;w2=`${k[2]} ${k[1][1]}.`;why=Y(`Правильно: «${c}»`,`Toʻgʻrisi: «${c}»`,`Correct: «${c}»`)}
  else if(kind===3){const k=pk([["по телефону","по телефон","по телефона","Нодира говорит"],["по почте","по почту","по почта","Мария отправляет письмо"],["по субботам","на субботам","в субботам","Алишер играет в футбол"],["по работе","на работе","в работе","Ержан идёт к начальнику"]]);
   // ложные варианты — явно неверные формы (не «на работе», «на почте»: это самостоятельные выражения)
   const bad=k[0]==="по работе"?["по работа","по работу"]:[k[1],k[2]];
   c=`${k[3]} ${k[0]}.`;w1=`${k[3]} ${bad[0]}.`;w2=`${k[3]} ${bad[1]}.`;why=Y(`Правильно: «${c}»`,`Toʻgʻrisi: «${c}»`,`Correct: «${c}»`)}
  else{const q=pk(PLS);const pl=pk(PL[q.pl]);c=`${q.s} ${q.v} ${pl[1]} ${pl[0]}.`;w1=`${q.s} ${q.v} к ${pl[0]}.`;w2=`${q.s} ${q.v} ${pl[1]==="в"?"на":"в"} ${pl[0]}.`;
   why=Y(`Место — «${pl[1]}»: «${c}»`,`Joy — «${pl[1]}»: «${c}»`,`A place — «${pl[1]}»: «${c}»`)}
  const m=mk([c,w1,w2],c);
  return {t:"choice",q:INSC,o:m.o,a:m.a,why}};
 // --- порядок слов
 B.ord=()=>{const kind=pk([0,1,2,3,4]);let w,a,end;
  if(kind===0){const x=trip();const S=x.s,V=x.v,Dt=x.d.dat;w=[S,V,"к",Dt];a=[`${S} ${V} к ${Dt}`,`К ${Dt} ${S} ${V}`,`К ${Dt} ${V} ${S}`,`${S} к ${Dt} ${V}`];end="."}
  else if(kind===1){const d=pk(["ко мне","к тебе"]);const v=d==="ко мне"?"Приходи":"Я иду";const dd=pk(["в воскресенье","вечером"]).split(" ");w=[...v.split(" "),...d.split(" "),...dd];
   a=[`${v} ${d} ${dd.join(" ")}`,`${cap(dd.join(" "))} ${v.charAt(0).toLowerCase()+v.slice(1)} ${d}`];end="!";if(v==="Я иду")end="."}
  else if(kind===2){const p=pk(PH);const d=D[pk(["drug","podr","ahm","nod"].filter(k=>D[k].nom!==p[0]))];w=[p[0],"звонит",d.dat,"по","телефону"];a=[`${p[0]} звонит ${d.dat} по телефону`,`${p[0]} звонит по телефону ${d.dat}`,`По телефону ${p[0]} звонит ${d.dat}`];end="."}
  else if(kind===3){w=["К","кому","ты","идёшь"];a=["К кому ты идёшь","К кому идёшь ты"];end="?"}
  else{const dk=pk(["sat","sun"]);const day=dk==="sat"?"субботам":"воскресеньям";const sp=pk(SATOK(dk));const s=sp[0];const d=D[pk(sp[2][dk])];w=["По",day,s,"идёт","к",d.dat];a=[`По ${day} ${s} идёт к ${d.dat}`,`${s} идёт к ${d.dat} по ${day}`,`${s} по ${day} идёт к ${d.dat}`];end="."}
  return {t:"order",q:INO,w:sh(w),a,end,why:Y(`Порядок: ${a[0]}${end}`,`Tartib: ${a[0]}${end}`,`The order: ${a[0]}${end}`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(264);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 зада'ний","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["kk","К кому'?","К кому'? (kimning oldiga?)","К кому'? (to whom?)"],["ex","Вста'вьте сло'во","Soʻzni yozing","Type the word"],["vk","В, на и'ли к?","В, на yoki к?","В, на or к?"],["uk","У и'ли к?","У yoki к?","У or к?"],["pr","Ко мне, к тебе', к нему'","Ко мне, к тебе', к нему'","Ко мне, к тебе', к нему'"],["po","По телефо'ну, по по'чте","По телефо'ну, по по'чте","По телефо'ну, по по'чте"],["sc","Пра'вильное предложе'ние","Toʻgʻri gap","The correct sentence"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]].map(m=>[m[0],A(m[1]),A(m[2]),A(m[3])]);
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
// класс слова: отвлекающие варианты перевода берём из того же класса (имя не путаем с глаголом)
const cls=w=>/^по /.test(w[0])?"po":/^ко? |^к /.test(w[0])?"k":"o";
const nm=w=>ac(w[0]).replace(/\?$/,"");
const pickOthers=(w,shf)=>{const rest=TRW.filter(v=>v!==w&&tg(v)!==tg(w));const same=rest.filter(v=>cls(v)===cls(w));const dif=rest.filter(v=>cls(v)!==cls(w));return shf(same).concat(shf(dif)).slice(0,2)};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*12){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"")+(o.o?o.o.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=pickOthers(w,shT);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("kk",14,()=>BT_.kk());
 addN("ex",14,()=>BT_.ex());
 addN("vk",14,()=>BT_.vk());
 addN("uk",14,()=>BT_.uk());
 addN("pr",14,()=>BT_.pr());
 addN("po",14,()=>BT_.po());
 addN("sc",14,()=>BT_.sc());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=pickOthers(w,shuffle);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.kk(),()=>B.kk(),()=>B.ex(),()=>B.vk(),()=>B.vk(),()=>B.uk(),()=>B.uk(),()=>B.pr(),()=>B.pr(),()=>B.pr(),()=>B.po(),()=>B.po(),()=>B.po(),()=>B.sc(),()=>B.sc(),()=>B.ord()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ахмад. Я студент. Я живу в Самарканде. Сегодня пятница. Утром я иду к врачу. Потом я иду к другу. Вечером мне звонит Нодира. Она говорит по телефону: «Приходи ко мне в воскресенье!» Я говорю: «Хорошо! В воскресенье я иду к тебе.»";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 0, 1
 tf("Ахмад живёт в Самарканде.",0,"В тексте: «Я живу в Самарканде».","Matnda: «Я живу в Самарканде».","In the text: «Я живу в Самарканде».");
 tf("Утром Ахмад идёт к учителю.",1,"В тексте: «Утром я иду к врачу».","Matnda: «Утром я иду к врачу».","In the text: «Утром я иду к врачу».");
 tf("Сегодня суббота.",1,"В тексте: «Сегодня пятница».","Matnda: «Сегодня пятница».","In the text: «Сегодня пятница».");
 tf("Нодира звонит Ахмаду по телефону.",0,"В тексте: «Вечером мне звонит Нодира … по телефону».","Matnda: «Вечером мне звонит Нодира … по телефону».","In the text: «Вечером мне звонит Нодира … по телефону».");
 tf("В воскресенье Ахмад идёт к Нодире.",0,"В тексте: «В воскресенье я иду к тебе».","Matnda: «В воскресенье я иду к тебе».","In the text: «В воскресенье я иду к тебе».");
 tf("Нодира говорит: «Я иду к тебе!»",1,"В тексте: «Приходи ко мне в воскресенье!»","Matnda: «Приходи ко мне в воскресенье!»","In the text: «Приходи ко мне в воскресенье!»");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("К кому Ахмад идёт утром?",["К врачу.","К другу.","К учителю."],0,"В тексте: «Утром я иду к врачу».","Matnda: «Утром я иду к врачу».","In the text: «Утром я иду к врачу».");
 c("К кому Ахмад идёт потом?",["К Нодире.","К другу.","К врачу."],1,"В тексте: «Потом я иду к другу».","Matnda: «Потом я иду к другу».","In the text: «Потом я иду к другу».");
 c("Кто звонит Ахмаду вечером?",["Друг.","Нодира.","Врач."],1,"В тексте: «Вечером мне звонит Нодира».","Matnda: «Вечером мне звонит Нодира».","In the text: «Вечером мне звонит Нодира».");
 c("Как Нодира говорит с Ахмадом?",["По почте.","По работе.","По телефону."],2,"В тексте: «Она говорит по телефону».","Matnda: «Она говорит по телефону».","In the text: «Она говорит по телефону».");
 c("Что говорит Нодира?",["«Приходи ко мне в воскресенье!»","«Я иду к тебе в воскресенье!»","«Можно к вам?»"],0,"В тексте: «Приходи ко мне в воскресенье!»","Matnda: «Приходи ко мне в воскресенье!»","In the text: «Приходи ко мне в воскресенье!»");
 c("Когда Ахмад идёт к Нодире?",["В пятницу.","В воскресенье.","В субботу."],1,"В тексте: «В воскресенье я иду к тебе».","Matnda: «В воскресенье я иду к тебе».","In the text: «В воскресенье я иду к тебе».");
 c("Где живёт Ахмад?",["В Ташкенте.","В Самарканде.","В Лондоне."],1,"В тексте: «Я живу в Самарканде».","Matnda: «Я живу в Самарканде».","In the text: «Я живу в Самарканде».");
 c("Какой сегодня день?",["Пятница.","Суббота.","Воскресенье."],0,"В тексте: «Сегодня пятница».","Matnda: «Сегодня пятница».","In the text: «Сегодня пятница».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${nm(q.w)}» nimani anglatadi?`,`What does «${nm(q.w)}» mean?`,`Что значит «${nm(q.w)}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${nm(q.tw)}» nimani anglatadi?`,`What does «${nm(q.tw)}» mean?`,`Что значит «${nm(q.tw)}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,D,TR,PL,PLS,PP,STRS}
};
});
