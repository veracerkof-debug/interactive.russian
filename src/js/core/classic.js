// ---------- упражнения в тетрадь ----------
// Ответы показываются только в версии для учителя (TEACHER, см. tools/build.py); в версии ученика их нет в файле.
// Навигация: карта номеров (по урокам), поле «Найти по номеру», ссылка на упражнения.
// Номер упражнения (e.n) постоянный: задан в данных главы и никогда не меняется.
// Задание от учителя («упр. 12–15») открывается отдельным видом: видны только эти упражнения,
// фильтры не действуют — так ученик не перепутает, что задано.
let CLF=0;      // фильтр по уроку (0 — все)
let CLG='';     // выбранная подтема «урок|подтема» (если у упражнений есть поле g); пусто — меню подтем
let CLR=null;   // показаны только эти номера (массив) — по полю номера или по ссылке
let CLX=null;   // только комплексные (null — по умолчанию: включено в «Углублённо», выключено в обычном режиме)
const clxOn=()=>CLX===null?!!S.adv&&!(typeof CC==='function'&&CC()&&(CC().classic||[]).some(e=>e.lv)):CLX;   // в главах с тремя уровнями (lv) сложный уровень показывается целиком
let CLU=false;  // только невыполненные
let CLO=false;  // только особые (диктант, сочинение, изложение, работа с текстом — длинные жанры, поле e.os)
const clKey=e=>'cl-'+CC().id+'-'+e.n;
const STARS=n=>`<span class="stars" title="Сложность: ${n} из 5">${'★'.repeat(n)}<span>${'★'.repeat(5-n)}</span></span>`;
const clLabel=(c,l)=>l<c.lnames.length-1?'Урок '+l:c.lnames[l];
// «12», «12-15», «12–15, 18», «упр. 12 и 14» → [12,13,14,15,18] (только существующие номера)
function clParse(c,v){
 const have=new Set(c.classic.map(e=>e.n)),out=new Set();
 String(v).toLowerCase().replace(/упр[а-яё]*\.?|№/g,' ').replace(/(^|\s)и(?=\s)/g,',').replace(/\s*[-–—]\s*/g,'-').split(/[,;\s]+/).forEach(part=>{
  const m=part.trim().match(/^(\d+)(?:-(\d+))?$/);if(!m)return;
  let a=+m[1],b=m[2]?+m[2]:a;if(b<a)[a,b]=[b,a];if(b-a>300)return;
  for(let k=a;k<=b;k++)if(have.has(k))out.add(k)});
 return [...out].sort((x,y)=>x-y);
}
// [12,13,14,15,18] → «12–15, 18» (для текста) или «12-15,18» (для ссылки)
function clFmt(list,link){
 const r=[];list.forEach(n=>{const g=r[r.length-1];if(g&&n===g[1]+1)g[1]=n;else r.push([n,n])});
 return r.map(([a,b])=>a===b?a:a+(link?'-':'–')+b).join(link?',':', ');
}
const clLink=(c,list)=>location.href.split('#')[0]+'#ex-'+c.id+'-'+clFmt(list,true);

// поле «Найти по номеру» и карта номеров — в главе, в боковой колонке и в шторке «Содержание»
function clFindHTML(side){
 return `<form class="clfind" data-clform><input name="q" type="text" enterkeyhint="go" autocomplete="off" placeholder="${side?'12 или 12–15':'Номер: 12 или 12–15'}" aria-label="Номера упражнений, например 12 или 12–15"><button type="submit">Показать</button></form>`;
}
function clMapHTML(c){
 const by={};c.classic.forEach(e=>(by[e.l]||(by[e.l]=[])).push(e));
 return `<div class="clmap" aria-label="Номера упражнений">${Object.keys(by).map(l=>`<div class="cmr"><span class="cml">${clLabel(c,+l)}</span><div class="cmn">${by[l].map(e=>{
  const dn=S.done['cl-'+c.id+'-'+e.n],on=CLR&&CLR.includes(e.n);
  return `<button class="cmb${dn?' dn':''}${on?' on':''}" data-clgo="${e.n}" title="Упражнение ${e.n} · сложность ${e.st} из 5${e.os?' · особое: '+e.os:''}${dn?' · выполнено':''}" aria-label="Упражнение ${e.n}${dn?', выполнено':''}">${e.n}</button>`}).join('')}</div></div>`).join('')}</div>
 <div class="cmleg"><span><i class="cmb dn"></i>выполнено</span><span><i class="cmb"></i>не выполнено</span></div>`;
}

// материал упражнения: каждое пронумерованное предложение — с новой строки, подпись автора — отдельно и мельче,
// «Пояснения: …» в конце (значения редких и старых слов в цитатах) — отдельной строкой
// материал упражнения: экранируется; <br> из данных — разрыв строки; «Ошибки:», «Предложения:» и т. п. в начале строки — подпись блока;
// перечни «А) … Б) …» — каждый пункт с новой строки
const clBody0=b=>esc(b).replace(/&lt;br\s*\/?&gt;/g,'<br>')
 .replace(/(^|<br>)\s*([А-ЯЁ][а-яё]+(?: [а-яё]+){0,3}):\s/g,'$1<b class="cllab">$2:</b> ')
 .replace(/ ([Б-Е])\) (?=\S)/g,(m,l)=>/(^|\s|>)А\) /.test(b)?'<br>'+l+') ':m)
 .replace(/ ([2-9]|1\d)\) (?=[А-ЯЁ(«])/g,(m,d)=>/(^|\s|>)1\) /.test(b)?'<br>'+d+') ':m)
 .replace(/ (\d{1,2})\. (?=[А-ЯЁ(])/g,'<br>$1. ')
 .replace(/ (\d{1,2})\. (?=[а-яё«])/g,(m,d)=>/^\s*1\. /.test(b)&&/ 2\. /.test(b)?'<br>'+d+'. ':m).replace(/\(([А-ЯЁ]\. [А-ЯЁ]\. [А-ЯЁа-яё-]+, «[^»]+»)\)/g,'<span class="clsrc">$1</span>').replace(/ Пояснения: (.*)$/,'<span class="clgl"><b>Пояснения:</b> $1</span>');

// выделяемые слова в заданиях (в источнике — «ёлочки») показываются жирным; названия произведений, прямая речь, источники в скобках и теги не трогаются (решение 58)
function clEmph(t){
 const keep=[];t=String(t).replace(/<[^>]*>|\([^()]*\)/g,m=>{keep.push(m);return '\u0001'+(keep.length-1)+'\u0001'});
 t=t.replace(/«([^«»\n\u0001]{1,40})»/g,(m,w,off,all)=>{
  if(/[.!?…:;—]/.test(w)||/^\s|\s$/.test(w))return m;
  const before=all.slice(Math.max(0,off-40),off);
  if(/(роман|повест|рассказ|поэм|стихотворени|басн|пьес|комеди|сказк|очерк|драм|трагеди|газет|журнал|фильм|картин|песн|оп[еи]р|балет|произведени|цикл|книг|баллад|стих)\S*\s*$/i.test(before))return m;
  return '<b class="clw">'+w+'</b>'});
 return t.replace(/\u0001(\d+)\u0001/g,(_,i)=>keep[+i]);
}
const clBody=b=>clItems(clEmph(clBody0(b)));
// пункты «1) … 2) …» с новой строки — нумерованный список с номером в отдельной колонке (навигация внутри упражнения, 17.12.2026);
// подпись блока перед первым пунктом («Задания:», «Слова:») остаётся над списком; «Задания:»/«Вопросы:» — список заданий, а не материала
function clItems(h){
 h=String(h||'');const RX=/^\s*(<b class="cllab">([^<]*)<\/b>\s*)?(\d{1,2})\)\s+([\s\S]*)$/;
 // «Опора: 1) … 2) … 3) …» в одной строке — разнести пункты по строкам, если номера идут подряд
 const L=[];h.split('<br>').forEach(x=>{const m=x.match(RX);if(!m){L.push(x);return}
  let k=+m[3],cur=x;for(;;){const i=cur.search(new RegExp('[;,.]?\\s'+(k+1)+'\\)\\s'));if(i<0)break;
   const cut=cur.slice(i).replace(/^[;,.]?\s/,'');L.push(cur.slice(0,i)+(cur[i]==='.'?'.':''));cur=cut;k++}
  L.push(cur)});
 if(!L.some(x=>RX.test(x)))return h;
 let out='',open=false,prev=0,txt=[];
 const flush=()=>{if(txt.length){out+=`<p>${txt.join('<br>')}</p>`;txt=[]}},close=()=>{if(open){out+='</ol>';open=false}};
 L.forEach(x=>{const m=x.match(RX),n=m?+m[3]:0;
  if(m&&(m[1]?n===1:(open?n===prev+1:n===1))){
   if(m[1]||!open){close();flush();if(m[1])out+=m[1];out+=`<ol class="clitems${m[1]&&/^(Задани|Вопрос)/.test(m[2])?' cltasks':''}">`;open=true}
   out+=`<li><span class="cin">${n})</span><span class="cit">${m[4]}</span></li>`;prev=n;return}
  close();txt.push(x)});
 close();flush();return out;
}
function clExHTML(c,e,pos,where){
 const dn=S.done[clKey(e)];
 return `<section class="clex ${dn?'is':''}" id="cl${e.n}">${where?`<div class="clwhere">${esc(clLabel(c,e.l))}${e.g?' · '+esc(e.g):''}</div>`:''}<div class="clh"><span class="cln">Упражнение ${e.n}</span>${pos?`<span class="clpos">${pos}</span>`:''}${STARS(e.st)}${e.cx?'<span class="clcx" title="Комплексное: связный текст, несколько правил, в конце — своё задание">комплексное</span>':''}${e.os?`<span class="clos" title="Особое упражнение: длинный жанр">особое · ${e.os}</span>`:''}${dn?'<span class="okm">✓ выполнено</span>':''}<button class="cllink" data-cllink="${e.n}" title="Скопировать ссылку на это упражнение">ссылка</button></div>
  <p class="task">${clEmph(e.task)}</p>${e.obr?(S.easy?`<div class="obr"><b>Образец.</b> ${clEmph(e.obr)}</div>`:`<details class="bkhelp clobr"><summary>Образец</summary><div class="body"><p>${clEmph(e.obr)}</p></div></details>`):''}<div class="cbody">${clBody(e.body)}</div>
  ${TEACHER&&e.key?`<details class="bkhelp tkey"><summary>Ответы (для учителя)</summary><div class="body">${clItems(e.key)}</div></details>`:''}
  <button class="pill ${dn?'done':''}" data-cldone="${e.n}">${dn?'✓ Выполнено':'Отметить: выполнено'}</button></section>`;
}
let clSubOn=false;
function clList(c,list,books){
 let h='',cur=0,lastG='';clSubOn=!CLR&&clHasG(c);
 if(clSubOn&&!CLG){const ord={};list.forEach(e=>{const k=e.l+'|'+(e.g||'');if(!(k in ord))ord[k]=Object.keys(ord).length});list=list.map((e,i)=>[e,i]).sort((a,b)=>a[0].l-b[0].l||ord[a[0].l+'|'+(a[0].g||'')]-ord[b[0].l+'|'+(b[0].g||'')]||a[1]-b[1]).map(x=>x[0])} // подтемы идут подряд, заголовок не повторяется
 list.forEach(e=>{
  if(e.l!==cur){cur=e.l;h+=`<h3>${clLabel(c,cur)}${cur<c.lnames.length-1?'. '+c.lnames[cur]:''}</h3>`;
   if(books&&c.bookref&&c.bookref[cur])h+=`<div class="clbook"><b>Ещё — в бумажной книге:</b> ${c.bookref[cur]}. <span>Номера там — по той книге, а не по этому учебнику.</span></div>`}
  if(!CLG&&e.g&&clSubOn&&e.l+'|'+e.g!==lastG){lastG=e.l+'|'+e.g;h+=`<h4 class="clsub">${esc(e.g)}</h4>`}
  h+=clExHTML(c,e,CLG&&list.length>1?(list.indexOf(e)+1)+' из '+list.length:'',!!CLR)});
 return h;
}

// меню подтем (07.12.2026): вместо сетки номеров — уроки по названиям и подтемы с числом упражнений
const clHasG=c=>c.classic.some(e=>e.g);
const clGrp=e=>e.l+'|'+(e.g||'Прочее');
const clLes=(c,l)=>(c.lessons[l-1]&&c.lessons[l-1].t)||c.lnames[l]||('Урок '+l);
// подтемы главы по порядку (урок за уроком, в порядке первого появления) — для «предыдущая / следующая подтема»
const clGroups=c=>{const by={};c.classic.forEach(e=>{const a=by[e.l]||(by[e.l]=[]),k=clGrp(e);if(!a.includes(k))a.push(k)});return Object.keys(by).sort((a,b)=>a-b).flatMap(l=>by[l])};
// уровень упражнений (решение 66) — над списком, чтобы с телефона не листать к шапке главы
function clLvHTML(c){
 const b=c._b&&c._b.classic;if(!b||!b.some(e=>e.lv))return '';
 const A=typeof CHAPTERS_ADV!=='undefined'&&CHAPTERS_ADV[c.id],n=k=>b.filter(e=>!e.lv||e.lv.includes(k)).length+(k===3&&A?(A.classic||[]).length:0),cur=S.adv?3:S.easy?1:2;
 const B=(k,t,d,attr)=>`<button class="cllv" ${cur===k?'aria-current="true"':attr}><b>${t}</b><small>${d} · ${n(k)}</small></button>`;
 return `<div class="cllvs" role="group" aria-label="Уровень упражнений">${B(1,'Проще','по одному навыку','data-easy')}${B(2,'Обычно','2–3 навыка','data-norm')}${B(3,'Углублённо','комплексы','data-adv')}</div>`;
}
// вид одной подтемы: где я (урок, подтема i из k), номера упражнений подтемы, переход к соседним подтемам
function clGrpNavHTML(c,top){
 const G=clGroups(c),i=G.indexOf(CLG);if(i<0)return '';
 if(top){const l=+CLG.split('|')[0],inL=G.filter(k=>+k.split('|')[0]===l),L=c.classic.filter(e=>clGrp(e)===CLG);
  return `<div class="clgpos">${esc(clLabel(c,l))} · подтема ${inL.indexOf(CLG)+1} из ${inL.length} · ${L.length} ${plural(L.length,'упражнение','упражнения','упражнений')}</div><div class="cmn clgnums">${L.map(e=>{const dn=S.done[clKey(e)];return `<button class="cmb${dn?' dn':''}" data-clgo="${e.n}" aria-label="Упражнение ${e.n}${dn?', выполнено':''}">${e.n}</button>`}).join('')}</div>`}
 const B=(k,dir)=>k?`<button class="pill clpn${dir>0?' nx':''}" data-clg="${esc(k)}"><small>${dir<0?'‹ Назад':'Дальше ›'}${+k.split('|')[0]!==+CLG.split('|')[0]?' · '+esc(clLabel(c,+k.split('|')[0])):''}</small><span>${esc(k.split('|')[1])}</span></button>`:'<span></span>';
 return `<nav class="clpns" aria-label="Соседние подтемы">${B(G[i-1],-1)}${B(G[i+1],1)}</nav>`;
}
function clMenuHTML(c){
 const by={};c.classic.forEach(e=>{if(CLF&&e.l!==CLF)return;const o=by[e.l]||(by[e.l]=new Map()),k=clGrp(e);o.set(k,(o.get(k)||[]).concat(e))});
 return `<div class="clmenu">`+Object.keys(by).map(l=>`<section class="cgl"><h3>${c.lessons[l-1]?`<span>Урок ${l}</span>`:''}<b>${esc(clLes(c,+l))}</b></h3><ul>${[...by[l]].map(([k,L])=>{const dn=L.filter(e=>S.done[clKey(e)]).length;
  return `<li><button data-clg="${esc(k)}"><span class="g">${esc(k.split('|')[1])}</span><span class="k">${dn===L.length?'✓ ':''}${L.length} ${plural(L.length,'упражнение','упражнения','упражнений')}</span></button></li>`}).join('')}</ul></section>`).join('')+`</div>
 <details class="clbynum"><summary>Задали по номеру?</summary>${clFindHTML()}</details>`;
}
function classicHTML(){
 const c=CC();
 if(c.nclassic&&(!kzReady(c.id,'classic')||kzAdvPending(c)))return kzLoadingHTML('Упражнения',c.id+':'+(kzReady(c.id,'classic')?'adv':'classic'));
 const CL=c.classic,LN=c.lnames;
 const doneN=CL.filter(e=>S.done[clKey(e)]).length;
 // вид «задание»: только выбранные номера
 if(CLR&&CLR.length){
  const L=CL.filter(e=>CLR.includes(e.n)),dn=L.filter(e=>S.done[clKey(e)]).length,meta=chById(c.id);
  return `<div class="bktext"><div class="clset" id="clset"><div class="kick">Глава ${meta.part.n}.${meta.part.ch.indexOf(meta)+1} · ${meta.t}</div>
  <div class="t">${L.length>1?'Упражнения':'Упражнение'} ${clFmt(CLR)}</div>
  <div class="sub">Показаны только ${L.length>1?'эти упражнения':'это упражнение'}${L.length>1?`: ${L.length} шт., выполнено ${dn}`:dn?' · выполнено':''}.</div>
  <div class="row"><button class="pill" data-clcopy>Скопировать ссылку</button><button class="pill" data-clall>Все упражнения главы</button></div></div>
  ${clList(c,L,false)}
  <div class="row"><button class="pill" data-clall>‹ Все упражнения главы</button></div></div>`;
 }
 if(clHasG(c)&&!CLG&&!CLF)return `<div class="bktext">${clLvHTML(c)}${TEACHER?'<div class="bins bkey tnote"><div class="h">Версия для учителя</div><p>Ответы к упражнениям открыты.</p></div>':''}${clMenuHTML(c)}</div>`;
 let h=`<div class="bktext${CLG||clHasG(c)?' clgv':''}">${TEACHER?'<div class="bins bkey tnote"><div class="h">Версия для учителя</div><p>Ответы к упражнениям открыты. В версии для учеников ответов нет.</p></div>':''}<details class="bins btip clhow"${S.clhow?' open':''} data-clhow><summary class="h">Как работать с упражнениями</summary><p>Упражнения выполняются письменно, в тетради. Проверяет учитель; после выполнения — отметка «Выполнено».</p><p>У каждого упражнения <b>свой постоянный номер</b>. Задали, например, «упражнения 12–15» — ввести номера в поле ниже или открыть ссылку от учителя: на экране останутся только заданные упражнения.</p><p>Сложность — от одной до пяти звёзд: ${STARS(1)} по образцу, ${STARS(2)} простое применение правила, ${STARS(3)} с объяснением, ${STARS(4)} поиск ошибок и разбор, ${STARS(5)} самое сложное — с тонкостями и неочевидными случаями. Пометка <span class="clos">особое</span> — длинные жанры: диктант, сочинение, изложение, работа с текстом; на них уходит больше времени.</p></details>
 ${clHasG(c)?(CLG?`<div class="clgh"><button class="back" data-clg="">‹ Все темы</button><h3>${esc(CLG.split('|')[1])}</h3>${clGrpNavHTML(c,true)}</div>`:''):`<div class="clnav">${clFindHTML()}${clMapHTML(c)}</div>`}
 <div class="tl">Сложность</div><div class="chips">${[0,1,2,3,4,5].map(s=>`<button class="chipc" data-cls="${s}" aria-pressed="${(S.cls||0)===s}">${s?'★'.repeat(s):'Любая'}</button>`).join('')}${CL.some(e=>e.cx)?`<button class="chipc" data-clx aria-pressed="${clxOn()}">Комплексные</button>`:''}${CL.some(e=>e.os)?`<button class="chipc" data-clo aria-pressed="${CLO}">Особые</button>`:''}<button class="chipc" data-clu aria-pressed="${CLU}">Только невыполненные</button></div>
 <div class="prog"><span>Выполнено ${doneN} из ${CL.length}</span></div><div class="bar"><i style="width:${doneN/CL.length*100}%"></i></div>`;
 const L=CL.filter(e=>(!CLG||clGrp(e)===CLG)&&(!CLF||e.l===CLF)&&(!S.cls||e.st===S.cls)&&(!CLU||!S.done[clKey(e)])&&(!CLO||e.os)&&(!clxOn()||!CL.some(x=>x.cx)||e.cx)&&!(S.easy&&e.cx));
 h+=L.length?clList(c,L,true):'<p class="note">Под этот отбор упражнений нет.</p>';
 if(CLG)h+=clGrpNavHTML(c,false);
 return h+'</div>';
}

// переходы
function clShow(list){CLR=list.length?list:null;recentEx(CC().id,list);S.tab='classic';save();go({v:'ch',id:CC().id});setTimeout(()=>{const t=document.getElementById('clset');if(t)t.scrollIntoView({block:'start'})},30)}
function clJump(n){ // к одному упражнению в общем списке: снять мешающие фильтры
 const c=CC(),e=c.classic.find(x=>x.n===n);if(!e)return;
 const hidden=(CLF&&e.l!==CLF)||(S.cls&&e.st!==S.cls)||(CLU&&S.done[clKey(e)])||(CLO&&!e.os)||(clxOn()&&c.classic.some(x=>x.cx)&&!e.cx)||(CLG&&clGrp(e)!==CLG);
 if(CLR||hidden||(S.tab||'theory')!=='classic'){CLR=null;CLG='';CLF=0;S.cls=0;CLU=false;CLO=false;CLX=false;S.tab='classic';save();go({v:'ch',id:c.id},true)}
 setTimeout(()=>{const el=document.getElementById('cl'+n);if(!el)return;el.scrollIntoView({behavior:RM()?'auto':'smooth',block:'start'});el.classList.add('clhl');setTimeout(()=>el.classList.remove('clhl'),1600)},40);
}
function clCopy(text){
 const done=()=>toast('Ссылка скопирована');
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,()=>prompt('Скопировать ссылку:',text));
 else prompt('Скопировать ссылку:',text);
}
function toast(t){const o=document.querySelector('.toast');if(o)o.remove();const el=document.createElement('div');el.className='toast';el.setAttribute('role','status');el.textContent=t;document.body.append(el);setTimeout(()=>el.remove(),1800)}
document.addEventListener('submit',e=>{const f=e.target;if(!f.matches('[data-clform]'))return;e.preventDefault();
 const v=f.q.value,list=clParse(CC(),v);
 if(!list.length){toast(v.trim()?'Таких номеров в этой главе нет':'Введите номер упражнения');return}
 closeSheet();clShow(list)});
document.addEventListener('toggle',e=>{if(e.target.dataset&&'clhow' in e.target.dataset){S.clhow=e.target.open;save()}},true);
