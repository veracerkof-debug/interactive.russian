/* Генераторы урока A1-3.5: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, его таблиц чисел и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ; неверные варианты — другие числа или явно неподходящие слова/формы.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на ввод и на ударение (ns:1) знаки стоят явно. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,idxW,tl,nat}=E;
/* ---------- числа ---------- */
const PL={1:"один",2:"два",3:"три",4:"четыре",5:"пять",6:"шесть",7:"семь",8:"восемь",9:"девять",10:"десять",11:"одиннадцать",12:"двенадцать",13:"тринадцать",14:"четырнадцать",15:"пятнадцать",16:"шестнадцать",17:"семнадцать",18:"восемнадцать",19:"девятнадцать",20:"двадцать",30:"тридцать",40:"сорок",50:"пятьдесят",60:"шестьдесят",70:"семьдесят",80:"восемьдесят",90:"девяносто",100:"сто"};
const MK={"одиннадцать":"оди'ннадцать","двенадцать":"двена'дцать","тринадцать":"трина'дцать","четырнадцать":"четы'рнадцать","пятнадцать":"пятна'дцать","шестнадцать":"шестна'дцать","семнадцать":"семна'дцать","восемнадцать":"восемна'дцать","девятнадцать":"девятна'дцать","двадцать":"два'дцать","тридцать":"три'дцать","сорок":"со'рок","пятьдесят":"пятьдеся'т","шестьдесят":"шестьдеся'т","семьдесят":"се'мьдесят","восемьдесят":"во'семьдесят","девяносто":"девяно'сто","десять":"де'сять"};
const W=n=>{if(PL[n])return PL[n];const t=Math.floor(n/10)*10,u=n%10;return PL[t]+" "+PL[u]};
const WM=n=>W(n).split(" ").map(x=>MK[x]||x).join(" ");              // со знаками ударения (для ns:1)
const YW=n=>{const d=n%10,t=n%100;return (t>=11&&t<=14)?"лет":d===1?"год":(d>=2&&d<=4)?"года":"лет"};
const Cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const TEENS=[11,12,13,14,15,16,17,18,19],TENS=[20,30,40,50,60,70,80,90,100];
const COMP=[];for(let t=2;t<=9;t++)for(let u=1;u<=9;u++)COMP.push(t*10+u);
const SIMT={11:10,12:20,13:30,14:40,15:50,16:60,17:70,18:80,19:90,20:12,30:13,40:14,50:15,60:16,70:17,80:18,90:19,100:10};
const rev=n=>parseInt(String(n).split("").reverse().join(""),10);
// буквы для пропусков: проверено словарём pymorphy3 — другая буква не даёт слова
const BL={"одиннадцать":[1,2,3,4,5,6,8,9],"двенадцать":[1,2,3,4,5,7,8],"тринадцать":[1,2,3,4,5,7,8],"четырнадцать":[1,2,3,4,5,6,7,9,10],"пятнадцать":[1,2,3,4,5,7,8],"шестнадцать":[1,2,3,4,5,6,8,9],"семнадцать":[1,2,3,4,5,7,8],"восемнадцать":[1,2,3,4,5,6,7,9,10],"девятнадцать":[1,2,3,4,5,6,7,9,10],"двадцать":[1,2,3],"тридцать":[1,2,3],"пятьдесят":[1,2,3,7,8],"шестьдесят":[1,2,3,4,6,8,9],"семьдесят":[1,2,3,7,8],"восемьдесят":[1,2,3,4,5,6,7,8,9,10]};
const STRESSW=["одиннадцать","двенадцать","четырнадцать","пятнадцать","двадцать","тридцать","пятьдесят","семьдесят","девяносто","восемнадцать","шестьдесят","восемьдесят"];
const TYPEN=[10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90,100];
// люди для вопросов «Сколько ему/ей лет?»
const MEN=["Алишер","Ахмад","папа","дедушка"],WOM=["Анна","Мария","Нодира","мама","бабушка"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const wyes=(n)=>Y(`${n} = ${W(n)}`,`${n} = ${W(n)}`,`${n} = ${W(n)}`);
 // --- цифра → слово
 B.d2w=(n0)=>{const n=n0||pk(TEENS.concat(TENS));const s=SIMT[n];const pool=(n<20?TEENS:TENS).filter(x=>x!==n&&x!==s);const o3=pk(pool);
  const m=mk([W(n),W(s),W(o3)],W(n));
  return {t:"choice",q:[I("Raqamga mos soʻzni tanlang.","Choose the word for the digits.","Выберите слово для цифр."),String(n)],o:m.o,a:m.a,why:wyes(n)}};
 // --- слово → цифра
 B.w2d=(n0)=>{const n=n0||pk(TEENS.concat(TENS));const s=SIMT[n];const pool=TEENS.concat(TENS).filter(x=>x!==n&&x!==s);const o3=pk(pool);
  const m=mk([String(n),String(s),String(o3)],String(n));
  return {t:"choice",q:[I("Soʻzga mos raqamlarni tanlang.","Choose the digits for the word.","Выберите цифры к слову."),W(n)],o:m.o,a:m.a,pl:1,why:wyes(n)}};
 // --- составное число: цифры → слова
 const other=(c)=>c+(c<90?10:-10);                                   // запасное «похожее» число
 const alt=(c,excl)=>{const u=c%10,c2=[];if(u<9)c2.push(c+1);if(u>1)c2.push(c-1);if(c+10<=99)c2.push(c+10);if(c-10>=21)c2.push(c-10);const f=c2.filter(x=>!excl.includes(x)&&x!==c);return pk(f.length?f:[u<9?c+1:c-1])};
 B.cd2w=(c0)=>{const c=c0||pk(COMP);const r=rev(c);const op=r===c?other(c):r;const a=alt(c,[op]);
  const m=mk([W(c),W(op),W(a)],W(c));
  return {t:"choice",q:[I("Raqamga mos soʻzlarni tanlang.","Choose the words for the digits.","Выберите слова для цифр."),String(c)],o:m.o,a:m.a,why:Y(`${c} = ${Math.floor(c/10)*10} + ${c%10} = ${W(c)}`,`${c} = ${Math.floor(c/10)*10} + ${c%10} = ${W(c)}`,`${c} = ${Math.floor(c/10)*10} + ${c%10} = ${W(c)}`)}};
 B.cw2d=(c0)=>{const c=c0||pk(COMP);const r=rev(c);const op=r===c?other(c):r;const a=alt(c,[op]);
  const m=mk([String(c),String(op),String(a)],String(c));
  return {t:"choice",q:[I("Soʻzlarga mos raqamlarni tanlang.","Choose the digits for the words.","Выберите цифры к словам."),W(c)],o:m.o,a:m.a,pl:1,why:Y(`${W(c)} = ${Math.floor(c/10)*10} + ${c%10} = ${c}`,`${W(c)} = ${Math.floor(c/10)*10} + ${c%10} = ${c}`,`${W(c)} = ${Math.floor(c/10)*10} + ${c%10} = ${c}`)}};
 // --- год / года / лет
 const RULE={"год":Y("…1 → «год» (21, 31, 41 …).","…1 → «год» (21, 31, 41 …).","…1 → «год» (21, 31, 41 …)."),"года":Y("…2, …3, …4 → «года» (22, 23, 24 …).","…2, …3, …4 → «года» (22, 23, 24 …).","…2, …3, …4 → «года» (22, 23, 24 …)."),"лет":Y("Остальные числа → «лет» (5–20, 25–30 …).","Qolgan sonlar → «лет» (5–20, 25–30 …).","All other numbers → «лет» (5–20, 25–30 …).")};
 B.yr=(n0,p0)=>{const n=n0||pk([1,2,3,4,5,6,11,12,13,14,15,20,21,22,23,24,25,30,31,33,40,41,52,100]);const p=p0||pk(["Мне","Ему","Ей"]);const y=YW(n);
  const m=mk(["год","года","лет"],y);
  const why=(n>=11&&n<=14)?Y(`${n} — всегда «лет» (11–14).`,`${n} — doim «лет» (11–14).`,`${n} is always «лет» (11–14).`):RULE[y];
  return {t:"choice",q:[`${p} ${n} ___.`,I("Soʻzni tanlang.","Choose the word.","Выберите слово.")],o:m.o,a:m.a,why}};
 // --- мне / ему / ей / тебе / вам
 B.pr=(k0)=>{const k=k0===undefined?pk([0,0,1,2,2,2]):k0;
  if(k===0){const male=pk([0,1]);const nm=pk(male?MEN:WOM);const m=mk(male?["ему","ей","вам"]:["ей","ему","вам"],male?"ему":"ей");
   return {t:"choice",q:[`Это ${nm}. Сколько ___ лет?`,I("Soʻzni tanlang.","Choose the word.","Выберите слово.")],o:m.o,a:m.a,why:Y(male?"Он → «ему».":"Она → «ей».",male?"U (erkak) → «ему».":"U (ayol) → «ей».",male?"He → «ему».":"She → «ей».")}}
  if(k===1){const fr=pk([0,1]);const cue=fr?["Друг (ты).",I("Doʻstingizga «ты» deysiz.","You say «ты» to a friend.","Другу говорят «ты».")]:["Учитель (вы).",I("Oʻqituvchiga «вы» deysiz.","You say «вы» to a teacher.","Учителю говорят «вы».")];
   const m=mk(["тебе","вам","мне"],fr?"тебе":"вам");
   return {t:"choice",q:[cue[0]+" Сколько ___ лет?",cue[1]],o:m.o,a:m.a,why:Y(fr?"Другу — «ты» → «тебе».":"Взрослому, вежливо — «вы» → «вам».",fr?"Doʻstga — «ты» → «тебе».":"Katta yoshliga, hurmat bilan — «вы» → «вам».",fr?"A friend — «ты» → «тебе».":"An adult, polite — «вы» → «вам».")}}
  const w=pk(["вам","тебе","ему","ей"]);const n=pk([12,14,16,17,18,19,20,25,30,33,35,40,45,50,60,70]);const ans={"вам":"Мне","тебе":"Мне","ему":"Ему","ей":"Ей"}[w];
  const m=mk(["Мне","Ему","Ей"],ans);
  return {t:"choice",q:[`— Сколько ${w} лет? — ___ ${n} ${YW(n)}.`,I("Soʻzni tanlang.","Choose the word.","Выберите слово.")],o:m.o,a:m.a,why:Y(w==="ему"?"Вопрос «ему» — ответ «Ему».":w==="ей"?"Вопрос «ей» — ответ «Ей».":"Вопрос «"+w+"» — ответ «Мне».",w==="ему"?"Savol «ему» — javob «Ему».":w==="ей"?"Savol «ей» — javob «Ей».":"Savol «"+w+"» — javob «Мне».",w==="ему"?"Question «ему» — answer «Ему».":w==="ей"?"Question «ей» — answer «Ей».":"Question «"+w+"» — answer «Мне».")}};
 // --- вопрос и ответ
 B.qa=(k0)=>{const k=k0===undefined?pk([0,1,1,2,2,2]):k0;const n=pk([12,14,17,19,20,25,30,33,40,44,50,63]);const y=YW(n);
  if(k===0){const m=mk(["Сколько вам лет?","Как вас зовут?","Откуда вы?"],"Сколько вам лет?");
   return {t:"choice",q:[`— ___ — Мне ${n} ${y}.`,I("Savolni tanlang.","Choose the question.","Выберите вопрос.")],o:m.o,a:m.a,why:Y("Ответ о возрасте — вопрос «Сколько … лет?».","Yosh haqidagi javob — «Сколько … лет?» savoli.","An answer about age — the question «Сколько … лет?».")}}
  if(k===1){const male=pk([0,1]);const m=mk(["Сколько ему лет?","Сколько ей лет?","Сколько вам лет?"],male?"Сколько ему лет?":"Сколько ей лет?");
   return {t:"choice",q:[`— ___ — ${male?"Ему":"Ей"} ${n} ${y}.`,I("Savolni tanlang.","Choose the question.","Выберите вопрос.")],o:m.o,a:m.a,why:Y(male?"«Ему» в ответе — «ему» в вопросе.":"«Ей» в ответе — «ей» в вопросе.",male?"Javobdagi «Ему» — savolda «ему».":"Javobdagi «Ей» — savolda «ей».",male?"«Ему» in the answer — «ему» in the question.":"«Ей» in the answer — «ей» in the question.")}}
  const q=pk([["Сколько ему лет?","Ему"],["Сколько ей лет?","Ей"],["Сколько вам лет?","Мне"],["Сколько тебе лет?","Мне"]]);
  const m=mk([`Ему ${n} ${y}.`,`Ей ${n} ${y}.`,`Мне ${n} ${y}.`],`${q[1]} ${n} ${y}.`);
  return {t:"choice",q:[`— ${q[0]} — ___`,I("Javobni tanlang.","Choose the answer.","Выберите ответ.")],o:m.o,a:m.a,why:Y(`Вопрос «${q[0].split(" ")[1]}» — ответ «${q[1]}».`,`Savol «${q[0].split(" ")[1]}» — javob «${q[1]}».`,`Question «${q[0].split(" ")[1]}» — answer «${q[1]}».`)}};
 // --- порядок слов: «Мне двадцать два года.»
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 B.ord=(i0)=>{const k=i0===undefined?pk([0,0,1,1,2]):i0%3;const p=pk(["Мне","Ему","Ей"]);
  if(k===0){const n=pk(COMP);const w=W(n).split(" ");return ord([p,...w,YW(n)],`${p} ${W(n)} ${YW(n)}`,".",Y("Порядок: кому — число (десятки, единицы) — «год / года / лет».","Tartib: kimga — son (oʻnlik, birlik) — «год / года / лет».","Order: to whom — number (tens, units) — «год / года / лет»."))}
  if(k===1){const n=pk(TEENS.concat(TENS));return ord([p,W(n),YW(n)],`${p} ${W(n)} ${YW(n)}`,".",Y("Порядок: кому — число — «год / года / лет».","Tartib: kimga — son — «год / года / лет».","Order: to whom — number — «год / года / лет»."))}
  const n=pk(TEENS.concat(TENS,COMP));return ord([p,String(n),YW(n)],`${p} ${n} ${YW(n)}`,".",Y("Порядок: кому — число — «год / года / лет».","Tartib: kimga — son — «год / года / лет».","Order: to whom — number — «год / года / лет»."))};
 // --- правильное предложение
 B.corr=()=>{const n=pk([1,2,3,4,5,11,12,13,14,17,21,22,24,25,31,40,41,53]);const p=pk(["Мне","Ему","Ей"]);const y=YW(n);const bad=["год","года","лет"].filter(x=>x!==y);
  const m=mk([`${p} ${n} ${y}.`,`${p} ${n} ${bad[0]}.`,`${p} ${n} ${bad[1]}.`],`${p} ${n} ${y}.`);
  return {t:"choice",q:[I("Toʻgʻri gapni tanlang.","Choose the correct sentence.","Выберите правильное предложение.")],o:m.o,a:m.a,why:Y(`${n} → «${y}».`,`${n} → «${y}».`,`${n} → «${y}».`)}};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);
  return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,why:Y((MK[x]||x)+".")}};
 B.stress=(x)=>{x=x||pk(STRESSW);const at=(MK[x]||"").indexOf("'")-1;
  const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 B.typ=(n0)=>{const n=n0||pk(TYPEN);return {t:"type",q:[I("Rus tilida soʻz bilan yozing:","Write it in Russian in words:","Напишите словами:"),String(n)],a:[W(n)],ns:1,why:Y(WM(n)+" = "+n+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(35);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["n1","Числа 11–19","11–19 sonlari","Numbers 11–19"],["n2","Десятки и сто","Oʻnliklar va yuz","The tens and 100"],["n3","Составные числа","Qoʻshma sonlar","Compound numbers"],["yr","Год, года, лет","Год, года, лет","Год, года, лет"],["pr","Мне, ему, ей, вам","Мне, ему, ей, вам","Мне, ему, ей, вам"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (15)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. числа 11–19: цифры → слово (9) + слово → цифры (5)
 shT(TEENS).forEach(n=>{const o=BT_.d2w(n);out.push(Object.assign({g:"n1"},o))});
 shT(TEENS).slice(0,5).forEach(n=>{const o=BT_.w2d(n);out.push(Object.assign({g:"n1"},o))});
 // 3. десятки и сто (9 + 5)
 shT(TENS).forEach(n=>out.push(Object.assign({g:"n2"},BT_.d2w(n))));
 shT(TENS).slice(0,5).forEach(n=>out.push(Object.assign({g:"n2"},BT_.w2d(n))));
 // 4. составные числа (14: семь цифры → слова, семь слова → цифры, все числа разные)
 {const cs=shT(COMP);cs.slice(0,7).forEach(c=>out.push(Object.assign({g:"n3"},BT_.cd2w(c))));cs.slice(7,14).forEach(c=>out.push(Object.assign({g:"n3"},BT_.cw2d(c))))}
 // 5. год / года / лет (14: каждое число один раз)
 {const ns=[1,2,3,4,5,11,12,14,21,22,25,31,40,100];shT(ns).forEach((n,i)=>out.push(Object.assign({g:"yr"},BT_.yr(n,["Мне","Ему","Ей"][i%3]))))}
 // 6. мне / ему / ей / вам (14)
 addN("pr",5,()=>BT_.pr(0));
 addN("pr",2,()=>BT_.pr(1));
 addN("pr",7,()=>BT_.pr(2));
 // 7. вопрос и ответ (12)
 addN("qa",12,i=>BT_.qa(i<3?0:i<7?1:2));
 // 8. порядок слов (12)
 addN("ord",12,i=>BT_.ord(i));
 // 9. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STRESSW).slice(0,7).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
const G1=[1,21,31,41,51,61,71,81,91],G2=[2,3,4,22,23,24,32,33,34,42,43,44,52,53,54],G3=[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,25,26,27,28,29,30,35,36,40,45,50,55,60,100];
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<40;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [()=>B.d2w(),()=>B.w2d(),()=>B.cd2w(),()=>B.cw2d(),()=>B.yr(rnd(G1)),()=>B.yr(rnd(G2)),()=>B.yr(rnd(G3)),()=>B.pr(0),()=>B.pr(2),()=>B.pr(1),()=>B.qa(1),()=>B.qa(2),()=>B.ord(0),()=>B.corr(),()=>B.blank(),()=>B.typ()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Мне двадцать один год. Я студентка. Это Алишер. Он мальчик. Ему двенадцать лет. Это Анна. Она девочка. Ей пятнадцать лет. Это папа. Он учитель. Ему сорок восемь лет. Это бабушка. Ей семьдесят один год.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Алишер — мальчик. Ему двенадцать лет.",0,Y("В тексте: «Он мальчик. Ему двенадцать лет».","Matnda: «Он мальчик. Ему двенадцать лет».","In the text: «Он мальчик. Ему двенадцать лет»."));
 tf("Анна — девочка. Ей двенадцать лет.",1,Y("В тексте: «Ей пятнадцать лет». Двенадцать лет — Алишеру.","Matnda: «Ей пятнадцать лет». 12 yosh — Alisherga.","In the text: «Ей пятнадцать лет». Twelve is Alisher's age."));
 tf("Нодира — студентка. Ей двадцать один год.",0,Y("В тексте: «Мне двадцать один год. Я студентка» (говорит Нодира).","Matnda: «Мне двадцать один год. Я студентка» (Nodira oʻzi aytadi).","In the text: «Мне двадцать один год. Я студентка» (Nodira speaks)."));
 tf("Папа — учитель. Ему сорок восемь лет.",0,Y("В тексте: «Он учитель. Ему сорок восемь лет».","Matnda: «Он учитель. Ему сорок восемь лет».","In the text: «Он учитель. Ему сорок восемь лет»."));
 tf("Это бабушка. Ей пятьдесят один год.",1,Y("В тексте: «Ей семьдесят один год».","Matnda: «Ей семьдесят один год».","In the text: «Ей семьдесят один год»."));
 tf("Папа — студент.",1,Y("В тексте: «Он учитель».","Matnda: «Он учитель».","In the text: «Он учитель»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Это Алишер. Сколько ему лет?"],["Ему двенадцать лет.","Ему пятнадцать лет.","Ему сорок восемь лет."],0,Y("В тексте: «Ему двенадцать лет».","Matnda: «Ему двенадцать лет».","In the text: «Ему двенадцать лет»."));
 c(["Это Анна. Сколько ей лет?"],["Ей двенадцать лет.","Ей пятнадцать лет.","Ей двадцать один год."],1,Y("В тексте: «Ей пятнадцать лет».","Matnda: «Ей пятнадцать лет».","In the text: «Ей пятнадцать лет»."));
 c(["Это папа. Сколько ему лет?"],["Ему семьдесят один год.","Ему двенадцать лет.","Ему сорок восемь лет."],2,Y("В тексте: «Ему сорок восемь лет».","Matnda: «Ему сорок восемь лет».","In the text: «Ему сорок восемь лет»."));
 c(["Это бабушка. Сколько ей лет?"],["Ей пятнадцать лет.","Ей семьдесят один год.","Ей сорок восемь лет."],1,Y("В тексте: «Ей семьдесят один год».","Matnda: «Ей семьдесят один год».","In the text: «Ей семьдесят один год»."));
 c(["Это Нодира. Сколько ей лет?"],["Ей двенадцать лет.","Ей пятнадцать лет.","Ей двадцать один год."],2,Y("В тексте: «Мне двадцать один год» (говорит Нодира).","Matnda: «Мне двадцать один год» (Nodira oʻzi aytadi).","In the text: «Мне двадцать один год» (Nodira speaks)."));
 c(["Кто студентка?"],["Анна","Бабушка","Нодира"],2,Y("В тексте: «Я студентка» — говорит Нодира.","Matnda: «Я студентка» — Nodira aytadi.","In the text: «Я студентка» — says Nodira."));
 c(["Кто учитель?"],["Папа","Алишер","Анна"],0,Y("В тексте: «Это папа. Он учитель».","Matnda: «Это папа. Он учитель».","In the text: «Это папа. Он учитель»."));
 c(["Кто мальчик?"],["Анна","Алишер","Нодира"],1,Y("В тексте: «Это Алишер. Он мальчик».","Matnda: «Это Алишер. Он мальчик».","In the text: «Это Алишер. Он мальчик»."));
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,BL,buildTRKI,resolve,W,YW,TYPEN}
};
});
