/* Генераторы урока A1-2.3: тренажёр (7 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
const VB=LESSON.VB,VB1=LESSON.VB1,STEM=LESSON.STEM;
const pl=f=>f.replace("'","");
const frm=(v,i)=>pl(v.f[i]);
const PRONL=["я","ты","он / она","мы","вы","они"];
const PRONC=["Я","Ты","Он / она","Мы","Вы","Они"];
const PU=["men","sen","u","biz","siz","ular"],PE=["I","you (to a friend)","he / she","we","you (polite)","they"];
const endOf=(vi,i)=>STEM[vi][1+i];
const END1=["ю","ешь","ет","ем","ете","ют"];
/* ---------- данные ---------- */
const SUBJ=[["Я",0],["Ты",1],["Он",2],["Она",2],["Анна",2],["Ахмад",2],["Мама",2],["Алишер",2],["Мы",3],["Вы",4],["Они",5],["Мама и папа",5],["Анна и Ахмад",5]];
const PRED=[[0,["по-русски","по-узбекски","по-английски"]],[1,["слова","русский язык"]],[2,["телевизор","фильм"]],[3,[""]],[4,["","телефон"]],[5,["здесь","там"]],[6,[""]]];
/* канон героев: языки героев из docs/rki-geroi (Анна — русский, Алишер и Ахмад — узбекский; Мария — любой из трёх) */
const LGN={"Анна":"по-русски","Алишер":"по-узбекски","Ахмад":"по-узбекски","Анна и Ахмад":"по-русски"};
const fixLg=(n,c)=>(c==="по-английски"&&LGN[n])?LGN[n]:c;
const NAMES=["Анна","Ахмад","Мария","Алишер","Нодира","Кейт"];
const BL={"говорить":[0,1,2,3,4,5],"смотреть":[0,1,2,3,4,5,6,7],"звонить":[0,1,2,3,4],"слышать":[0,1,4,6],"стоять":[0,1,4,5],"молчать":[0,1,2,3,4,5,6],"учить":[0,2],"телевизор":[0,1,2,3,4,5,6,7,8],"фильм":[0,1,2,4]};   // проверено словарём pymorphy3: другая буква не даёт слова
const STRESSW=["говорить","учить","смотреть","звонить","слышать","стоять","молчать","телевизор","по-русски","по-узбекски","по-английски"];
const LANGS=[["по-русски","Здравствуйте!"],["по-узбекски","Assalomu alaykum!"],["по-английски","Hello!"]];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const pickPred=()=>{const pr=pk(PRED);return [pr[0],pk(pr[1])]};
 const subjFor=(vi,comp)=>{let s=pk(SUBJ);if(vi===3&&pk([0,0,0,1])===1)s=["Телефон",2];return s};
 const markOf=s=>(s[1]===1||s[1]===4)?"?":".";
 const whyForm=(s,vi,p)=>Y(`«${s[0]}» — «${PRONL[p]}»: «${frm(VB[vi],p)}» (-${endOf(vi,p)}).`,`«${s[0]}» — «${PU[p]}»: «${frm(VB[vi],p)}» (-${endOf(vi,p)}).`,`«${s[0]}» — «${PE[p]}»: «${frm(VB[vi],p)}» (-${endOf(vi,p)}).`);
 // --- предложение: выберите форму глагола
 B.sent=()=>{const [vi,comp0]=pickPred();const s=subjFor(vi,comp0);const comp=fixLg(s[0],comp0);const p=s[1];
  const others=sh([0,1,2,3,4,5].filter(x=>x!==p)).slice(0,2);
  const m=mk([frm(VB[vi],p),...others.map(x=>frm(VB[vi],x))],frm(VB[vi],p));
  return {t:"choice",q:`${s[0]} ___${comp?" "+comp:""}${markOf(s)}`,o:m.o,a:m.a,why:whyForm(s,vi,p)}};
 // --- какое местоимение подходит к форме
 B.pron=()=>{const vi=pk([0,1,2,3,4,5,6]);const p=pk([0,1,3,4,5]);const comp=pk(PRED.find(x=>x[0]===vi)[1]);
  const others=sh([0,1,2,3,4,5].filter(x=>x!==p&&x!==2)).slice(0,2);
  const m=mk([p,...others].map(x=>PRONC[x]),PRONC[p]);
  return {t:"choice",q:`___ ${frm(VB[vi],p)}${comp?" "+comp:""}${markOf([0,p])}`,o:m.o,a:m.a,why:Y(`«${frm(VB[vi],p)}» (-${endOf(vi,p)}) — «${PRONL[p]}».`,`«${frm(VB[vi],p)}» (-${endOf(vi,p)}) — «${PU[p]}».`,`«${frm(VB[vi],p)}» (-${endOf(vi,p)}) — «${PE[p]}».`)}};
 // --- вставьте окончание (ввод)
 B.ending=()=>{const vi=pk([0,2,3,5,1,4,6]);const comp0=pk(PRED.find(x=>x[0]===vi)[1]);const s=pk(SUBJ.filter(x=>x[0]!=="Он"&&x[0]!=="Она"&&x[0]!=="Телефон"));const p=s[1];const comp=fixLg(s[0],comp0);
  const stem=STEM[vi][0];const e=endOf(vi,p);
  return {t:"type",q:[I("Qoʻshimchani yozing:","Type the ending:","Впишите окончание:"),`${s[0]} ${stem}__${comp?" "+comp:""}${markOf(s)}`],a:[e],ns:1,why:Y(`«${s[0]}» — «${PRONL[p]}»: ${frm(VB[vi],p)} (-${e}).`,`«${s[0]}» — «${PU[p]}»: ${frm(VB[vi],p)} (-${e}).`,`«${s[0]}» — «${PE[p]}»: ${frm(VB[vi],p)} (-${e}).`)}};
 // --- I или II? по окончанию
 B.group=()=>{const g1=pk([true,false]);const p=pk([1,2,3,4,5]);let form,end,vname;
  if(g1){form=pl(VB1.f[p]);end=END1[p]}else{const vi=pk([0,1,2,3,4,5,6]);form=frm(VB[vi],p);end=endOf(vi,p)}
  const subj=["","ты","он","мы","вы","они"][p];const m=mk(["I","II"],g1?"I":"II");
  return {t:"choice",q:[I("Qaysi guruh?","Which group?","Какая группа?"),`«${subj} ${form}»`],o:m.o,a:m.a,why:Y(`Окончание «-${end}» — группа ${g1?"I":"II"}.`,`«-${end}» qoʻshimchasi — ${g1?"I":"II"} guruh.`,`The ending «-${end}» — group ${g1?"I":"II"}.`)}};
 // --- учу / учусь
 B.uch=()=>{const who=pk([0,4]);const k=pk([["слова",0],["русский язык",0],["в университете",1],["в школе",1]]);
  const ans=k[1]===0?(who===0?"учу":"учите"):(who===0?"учусь":"учитесь");
  const opts=who===0?["учу","учусь","учишь"]:["учите","учитесь","учат"];const m=mk(opts,ans);
  return {t:"choice",q:`${who===0?"Я":"Вы"} ___ ${k[0]}${who===0?".":"?"}`,o:m.o,a:m.a,why:k[1]===0?Y(`«учить» + что? (${k[0]}): «${ans}».`,`«учить» + nimani? (${k[0]}): «${ans}».`,`«учить» + what? (${k[0]}): «${ans}».`):Y(`«учиться» + где? (${k[0]}): «${ans}».`,`«учиться» + qayerda? (${k[0]}): «${ans}».`,`«учиться» + where? (${k[0]}): «${ans}».`)}};
 // --- вопрос и ответ
 B.qa=()=>{const k=pk([0,1,2]);
  if(k===0){const [vi,comp]=pickPred();const c2=(vi===3||vi===6)?"":comp;const q=`Ты ${frm(VB[vi],1)}${c2?" "+c2:""}?`;
   const good=`Да, я ${frm(VB[vi],0)}${c2?" "+c2:""}.`;const m=mk([good,`Да, ты ${frm(VB[vi],1)}${c2?" "+c2:""}.`,`Да, я ${frm(VB[vi],1)}${c2?" "+c2:""}.`],good);
   return {t:"choice",q,o:m.o,a:m.a,why:Y(`Вопрос с «ты» — отвечаем «я»: «${good}».`,`«ты» bilan savolga «я» bilan javob beramiz: «${good}».`,`A question with «ты» — we answer with «я»: «${good}».`)}}
  if(k===1){const [vi,comp]=pickPred();const n=pk(["Анна","Ахмад","Мария","Алишер"]);const c2=(vi===3||vi===6)?"":fixLg(n,comp);
   const good=`${n} ${frm(VB[vi],2)}${c2?" "+c2:""}.`;const m=mk([good,`${n} ${frm(VB[vi],5)}${c2?" "+c2:""}.`,`${n} ${frm(VB[vi],1)}${c2?" "+c2:""}.`],good);
   return {t:"choice",q:`Кто ${frm(VB[vi],2)}${c2?" "+c2:""}?`,o:m.o,a:m.a,why:Y(`После «Кто» глагол такой же, как после «он»: «${good}»`,`«Кто» dan keyin feʼl «он» dagidek: «${good}»`,`After «Кто» the verb is as after «он»: «${good}»`)}}
  const k2=pk([[1,"телевизор"],[1,"фильм"],[0,"слова"],[0,"русский язык"]]);const vi=k2[0]===1?2:1;
  const good=`Я ${frm(VB[vi],0)} ${k2[1]}.`;const m=mk([good,`Я ${frm(VB[vi],1)} ${k2[1]}.`,`Ты ${frm(VB[vi],0)} ${k2[1]}.`],good);
  return {t:"choice",q:`— Что ты ${frm(VB[vi],1)}?`,o:m.o,a:m.a,why:Y(`Ты — «${frm(VB[vi],1)}», я — «${frm(VB[vi],0)}»: «${good}»`,`ты — «${frm(VB[vi],1)}», я — «${frm(VB[vi],0)}»: «${good}»`,`ты — «${frm(VB[vi],1)}», я — «${frm(VB[vi],0)}»: «${good}»`)}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 const Wo=Y("Порядок: кто — глагол — остальное.","Tartib: kim — feʼl — qolgani.","Order: who — verb — the rest.");
 const Wq=Y("Вопрос: слово «Что» или «Кто» стоит первым.","Savol: «Что» yoki «Кто» soʻzi birinchi turadi.","A question: «Что» or «Кто» stands first.");
 const QQ=I("Savol tuzing.","Make a question.","Составьте вопрос.");
 B.ord=(i)=>{const k=(i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11]):i)%12;const lg=pk(["по-русски","по-узбекски","по-английски"]);const tv=pk(["телевизор","фильм"]);const w=pk(["слова","русский язык"]);const n=pk(["Анна","Ахмад","Алишер","Мария"]);
  switch(k){
   case 0:return ord(["Я","говорю",lg],[`Я говорю ${lg}`,`Я ${lg} говорю`],".",Wo);
   case 1:return ord([n,frm(VB[2],2),tv],[`${n} смотрит ${tv}`,`${n} ${tv} смотрит`],".",Wo);
   case 2:return ord(["Мы","учим",w],[`Мы учим ${w}`,`Мы ${w} учим`],".",Wo);
   case 3:{const wh=pk(["здесь","там"]);return ord(["Они","стоят",wh],[`Они стоят ${wh}`,`Они ${wh} стоят`],".",Wo)}
   case 4:return ord(["Вы","слышите","телефон"],"Вы слышите телефон","?",Wo,QQ);
   case 5:return ord(["Ты","говоришь",lg],[`Ты говоришь ${lg}`,`Ты ${lg} говоришь`],"?",Wo,QQ);
   case 6:return ord(["Кто","звонит"],"Кто звонит","?",Wq,QQ);
   case 7:return ord(["Что","вы","смотрите"],["Что вы смотрите","Вы что смотрите"],"?",Wq,QQ);
   case 8:return ord(["Я","не","говорю",lg],[`Я не говорю ${lg}`,`Я ${lg} не говорю`],".",Y("«не» — перед глаголом.","«не» — feʼldan oldin.","«не» goes before the verb."));
   case 9:return ord(["Мы","смотрим",tv],[`Мы смотрим ${tv}`,`Мы ${tv} смотрим`],".",Wo);
   case 10:return ord(["Они","не","слышат","телефон"],"Они не слышат телефон",".",Y("«не» — перед глаголом.","«не» — feʼldan oldin.","«не» goes before the verb."));
   default:return ord(["Что","вы","учите"],["Что вы учите","Вы что учите"],"?",Wq,QQ);
  }};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);const w=findW(x);
  return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,hi:idxW(x),why:Y(ac(w[0])+".")}};
 B.stress=(x)=>{x=x||pk(STRESSW);const w=findW(x);const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));const at=w[0].indexOf("'")-1;
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 // --- как писать
 B.writ=()=>{const k=pk([0,1]);
  if(k===0){const lg=pk(["по-русски","по-узбекски","по-английски"]);const m=mk([`Я говорю ${lg}.`,`Я говорю ${lg.replace("-"," ")}.`],`Я говорю ${lg}.`);
   return {t:"choice",q:I("Toʻgʻri yozilgan gapni tanlang.","Choose the correctly written sentence.","Выберите правильно написанное предложение."),o:m.o,a:m.a,ns:1,why:Y("Пишем «по-…» через дефис.","«по-…» defis bilan yoziladi.","We write «по-…» with a hyphen.")}}
  const n=pk(["Анна","Ахмад","Мария","Алишер"]);const m=mk([`Меня зовут ${n}.`,`Меня зовут ${n.toLowerCase()}.`],`Меня зовут ${n}.`);
  return {t:"choice",q:I("Toʻgʻri yozilgan gapni tanlang.","Choose the correctly written sentence.","Выберите правильно написанное предложение."),o:m.o,a:m.a,ns:1,why:Y("Имя пишем с заглавной буквы.","Ism bosh harf bilan yoziladi.","A name is written with a capital letter.")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(23);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["form","Я, ты, он, мы, вы, они","Я, ты, он, мы, вы, они","Я, ты, он, мы, вы, они"],["end","Окончания","Qoʻshimchalar","Endings"],["grp","I или II?","I yoki II?","I or II?"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (14)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. я, ты, он, мы, вы, они (14): 9 предложений, 5 местоимений
 addN("form",9,()=>BT_.sent());addN("form",5,()=>BT_.pron());
 // 3. окончания (14)
 addN("end",14,()=>BT_.ending());
 // 4. I или II? (14)
 addN("grp",14,()=>BT_.group());
 // 5. вопрос и ответ (14): 10 вопросов и ответов, 4 «учу или учусь»
 addN("qa",10,()=>BT_.qa());addN("qa",4,()=>BT_.uch());
 // 6. порядок слов (12: все двенадцать схем)
 addN("ord",12,i=>BT_.ord(i));
 // 7. буквы и ударение (14)
 addN("let",5,()=>BT_.blank());
 shT(STRESSW).slice(0,6).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 addN("let",3,()=>BT_.writ());
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<40;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [B.sent,B.sent,B.sent,B.sent,B.pron,B.pron,B.ending,B.ending,B.group,B.group,B.uch,B.qa,B.qa].forEach(add);
 add(()=>B.ord(rnd([0,1,2,3,4,5,6,7,8,9])));
 {const x=rnd(Object.keys(BL).filter(k=>BL[k]&&k!=="фильм"));const w=findW(x);T.push({t:"type",q:[I("Rus tilida yozing (maslahat — tarjima):","Write it in Russian (hint — the translation):","Напишите по-русски (подсказка — перевод):"),"___"],a:[x],hi:idxW(x),ns:1,why:Y(ac(w[0])+".")})}
 T.push(B.writ());
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ахмад. Я студент. Я учу слова. Я говорю по-узбекски и по-русски. Меня зовут Кейт. Я учительница. Я говорю по-английски. Я смотрю телевизор. Я не говорю по-узбекски. Меня зовут Нодира. Я студентка. Я говорю по-узбекски и по-русски. Я не смотрю телевизор.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Ахмад студент.",0,Y("В тексте: «Меня зовут Ахмад. Я студент».","Matnda: «Меня зовут Ахмад. Я студент».","In the text: «Меня зовут Ахмад. Я студент»."));
 tf("Кейт говорит по-узбекски.",1,Y("В тексте: «Я не говорю по-узбекски».","Matnda: «Я не говорю по-узбекски».","In the text: «Я не говорю по-узбекски»."));
 tf("Нодира смотрит телевизор.",1,Y("В тексте: «Я не смотрю телевизор».","Matnda: «Я не смотрю телевизор».","In the text: «Я не смотрю телевизор»."));
 tf("Кейт смотрит телевизор.",0,Y("В тексте: «Я смотрю телевизор» (Кейт).","Matnda: «Я смотрю телевизор» (Keyt).","In the text: «Я смотрю телевизор» (Kate)."));
 tf("Нодира говорит по-русски.",0,Y("В тексте: «Я говорю по-узбекски и по-русски» (Нодира).","Matnda: «Я говорю по-узбекски и по-русски» (Nodira).","In the text: «Я говорю по-узбекски и по-русски» (Nodira)."));
 tf("Ахмад врач.",1,Y("В тексте: «Я студент» (Ахмад).","Matnda: «Я студент» (Ahmad).","In the text: «Я студент» (Ahmad)."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const WHO=I("Bu kim?","Who is this?","Кто это?");
 c(["«Я говорю по-английски.»",WHO],["Кейт","Ахмад","Нодира"],0,Y("По-английски говорит Кейт.","Inglizcha Keyt gapiradi.","Kate speaks English."));
 c(["«Я учу слова.»",WHO],["Кейт","Ахмад","Нодира"],1,Y("Слова учит Ахмад.","Soʻzlarni Ahmad oʻrganadi.","Ahmad learns words."));
 c(["«Я смотрю телевизор.»",WHO],["Нодира","Ахмад","Кейт"],2,Y("Телевизор смотрит Кейт.","Televizorni Keyt koʻradi.","Kate watches TV."));
 c(["«Я не говорю по-узбекски.»",WHO],["Нодира","Ахмад","Кейт"],2,Y("По-узбекски не говорит Кейт.","Oʻzbekcha Keyt gapirmaydi.","Kate does not speak Uzbek."));
 c(["Кто учит слова?"],["Нодира","Кейт","Ахмад"],2,Y("Слова учит Ахмад.","Soʻzlarni Ahmad oʻrganadi.","Ahmad learns words."));
 c(["Кто смотрит телевизор?"],["Кейт","Нодира","Ахмад"],0,Y("Телевизор смотрит Кейт.","Televizorni Keyt koʻradi.","Kate watches TV."));
 c(["Кто говорит по-английски?"],["Ахмад","Кейт","Нодира"],1,Y("По-английски говорит Кейт.","Inglizcha Keyt gapiradi.","Kate speaks English."));
 c(["Нодира — ___."],["студент","студентка","врач"],1,Y("Нодира — студентка.","Nodira — talaba (qiz).","Nodira is a student."));
 return T;
}
/* задания «слово → перевод» строятся при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${P(q.w)}» nimani anglatadi?`,`What does «${P(q.w)}» mean?`,`Что значит «${P(q.w)}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${P(q.w)} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`«${P(q.tw)}» nimani anglatadi?`,`What does «${P(q.tw)}» mean?`,`Что значит «${P(q.tw)}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${P(q.tw)} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,BL,buildTRKI}
};
});
