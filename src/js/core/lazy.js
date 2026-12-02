// ---------- постепенная загрузка ----------
// В сборке для сайта и приложения (build.py, lazy) тяжёлые данные вынесены из основного файла в chunks/*.js:
//  · «упражнения в тетрадь» каждой главы (<id>.classic), · режим «Углублённо» каждой главы (<id>.adv), · большой школьный словарь (big.big).
// Основной файл содержит всё для главной, содержания, теории, тренажёра и тестов. Нужный кусок запрашивается сразу, как только он понадобится
// (глава открыта — её упражнения и «Углублённо» идут первыми), остальное подгружается в фоне по порядку курса.
// KZ_META (создаёт build.py): {ch:{<id>:{nc:<число упражнений>,hc:<хэш>,adv:1,ha:<хэш>}},big:{n,h}}. В версии учителя (одним файлом) KZ_LAZY=false.
const KZ={st:{},q:[],act:0,subs:[],log:[]};
const KZ_EMPTY=Object.freeze([]);
const KZ_CONC=3;
const kzKey=(id,k)=>id+':'+k;
const kzHas=(id,k)=>{if(!KZ_LAZY)return false;if(k==='big')return !!KZ_META.big.n;const e=KZ_META.ch[id];return !!(e&&(k==='classic'?e.nc:e.adv))};
const kzReady=(id,k)=>!kzHas(id,k)||KZ.st[kzKey(id,k)]==='ok';
const kzFile=key=>{const [id,k]=key.split(':'),h=k==='big'?KZ_META.big.h:KZ_META.ch[id][k==='classic'?'hc':'ha'];return 'chunks/'+id+'.'+k+'.'+h+'.js'};
// запросить кусок; hi — срочно (поставить в начало очереди); true, если уже загружен
function kzNeed(id,k,hi,retry){
 if(!kzHas(id,k))return true;
 const key=kzKey(id,k),s=KZ.st[key];
 if(s==='ok')return true;
 KZ.log.push(key);
 if(s==='run')return false;
 if(s==='fail'&&!retry)return false;     // после сбоя заново — только по кнопке «Повторить» или когда вернулась сеть
 KZ.st[key]='q';KZ.q=KZ.q.filter(x=>x!==key);
 if(hi)KZ.q.unshift(key);else KZ.q.push(key);
 kzPump();return false;
}
function kzPump(){
 while(KZ.act<KZ_CONC&&KZ.q.length){const key=KZ.q.shift();KZ.st[key]='run';KZ.act++;kzFetch(key)}
}
function kzFetch(key){
 const sc=document.createElement('script');sc.async=true;sc.src=kzFile(key);
 sc.onload=()=>{KZ.act--;sc.remove();kzApply(key);kzPump()};
 sc.onerror=()=>{KZ.act--;sc.remove();KZ.st[key]='fail';kzNotify(key.split(':')[0],'fail');kzPump()};
 document.head.appendChild(sc);
}
function kzApply(key){
 const [id,k]=key.split(':'),w=window.__KZ||{},data=w[key];delete w[key];
 if(data===undefined){KZ.st[key]='fail';kzNotify(id,'fail');return}
 KZ.st[key]='ok';
 if(k==='classic')CHAPTERS[id]._cl=data;
 else if(k==='adv')CHAPTERS_ADV[id]=data;
 else if(k==='big')bigInit(data);
 if(k!=='big')advOne(id);
 kzNotify(id,k);
}
// после прихода куска: одноразовые подписчики (поиск, «ждать всё»), затем перерисовка экрана, которому кусок нужен
function kzNotify(id,k){
 const subs=KZ.subs;KZ.subs=[];subs.forEach(f=>{try{f(id,k)}catch(e){}});
 if(typeof route==='undefined')return;
 const ae=document.activeElement,typing=ae&&ae.tagName==='INPUT';
 if(k==='big'){if(route.v==='toc'&&S.view==='dict'&&!typing){const y=window.scrollY;render();window.scrollTo(0,y)}return}
 if((route.v==='ch'||route.v==='k')&&route.id===id&&!typing){const y=window.scrollY;render();window.scrollTo(0,y)}
}
// фоновая подгрузка: упражнения всех глав по порядку курса, затем (если включено «Углублённо») режим «Углублённо», затем большой словарь
function kzPrefetch(){
 if(!KZ_LAZY)return;
 const cn=navigator.connection;if(cn&&(cn.saveData||/(^|-)2g$/.test(cn.effectiveType||'')))return;
 const ids=(typeof COURSE_ORDER!=='undefined'?COURSE_ORDER:Object.keys(KZ_META.ch)).filter(id=>KZ_META.ch[id]);
 ids.forEach(id=>kzNeed(id,'classic',false));
 if(S.adv)ids.forEach(id=>kzNeed(id,'adv',false));
 kzNeed('big','big',false);
}
// дождаться всего (печатная книга, автоматические проверки: адрес с ?eager или window.__EAGER)
function kzAll(){
 return new Promise(res=>{
  if(!KZ_LAZY){res();return}
  const keys=[];for(const id in KZ_META.ch){const e=KZ_META.ch[id];if(e.nc)keys.push([id,'classic']);if(e.adv)keys.push([id,'adv'])}if(KZ_META.big.n)keys.push(['big','big']);
  const chk=()=>{
   if(keys.some(([i,k])=>KZ.st[kzKey(i,k)]==='fail')||keys.every(([i,k])=>kzReady(i,k)))res();
   else{keys.forEach(([i,k])=>kzNeed(i,k,false));KZ.subs.push(chk)}};
  chk();
 });
}
if(KZ_LAZY)window.addEventListener('online',()=>{Object.keys(KZ.st).forEach(k=>{if(KZ.st[k]==='fail'){const [i,kd]=k.split(':');kzNeed(i,kd,false,true)}})});
// экран «идёт загрузка» вместо раздела, которому ещё не пришли данные
const kzLoadingHTML=(what,key)=>KZ.st[key]==='fail'
 ?`<div class="kzload" role="alert">${yoHTML('oops',72)}<b>Не получилось загрузить: ${what}</b><small>Проверьте интернет и повторите.</small><button class="bkldone" data-kzretry="${key}">Повторить</button></div>`
 :`<div class="kzload" role="status">${yoHTML('think',72)}<b>${what} загружаются…</b><small>Это займёт несколько секунд.</small></div>`;
// режим «Углублённо» включён, а его данные главы ещё не пришли
const kzAdvPending=c=>!!(S.adv&&c&&kzHas(c.id,'adv')&&!CHAPTERS_ADV[c.id]);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-kzretry]');if(!b)return;
 const key=b.dataset.kzretry,[id,k]=key.split(':');kzNeed(id,k,true,true);if(typeof render==='function')render();
});
// упражнения: у главы свойство classic загружается по первому обращению (до загрузки — пустой список и срочный запрос); nclassic — число упражнений, известно сразу
for(const id in CHAPTERS){
 const c=CHAPTERS[id];
 if(!KZ_LAZY){c.nclassic=(c.classic||[]).length;continue}
 const e=KZ_META.ch[id];c.nclassic=e&&e.nc||0;
 if(e&&e.nc)Object.defineProperty(c,'classic',{configurable:true,enumerable:true,get(){if(this._cl)return this._cl;kzNeed(this.id,'classic',true);return KZ_EMPTY},set(v){this._cl=v}});
}
