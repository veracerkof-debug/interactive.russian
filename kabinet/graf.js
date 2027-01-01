// Графика данных кабинета говорит знаками школьного журнала, поэтому ей не нужна легенда:
//   5 4 3 2 — отметки, н — пропуск, ✓ — сдано, ✗ — не сдано. Знаки ✓, ✗ и кружок нарисованы «от руки», как пометка учителя.
//   Бронза значит одно: «нужно внимание» (двойка, не сдано, средний ниже 3). Больше нигде в кабинете её нет.
// Подробность по нажатию — data-tip: нажатие, наведение или фокус пишет её в строку [data-tipout] ближайшего [data-graf].
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>v.toFixed(1).replace('.',',');
const pl=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<11||n%100>14)?b:c;
const pen=k=>`<svg class="pm ${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${k==='y'?'M3.5 13.4c2.3 1.4 4 3.4 5.2 6.1C11 13.2 15.2 7.6 21 3.8':'M5 5.2c4.7 3.9 9.3 8.4 14 13.8M18.6 4.6C13.8 9 9.3 14 5.6 19.4'}"/></svg>`;
// обводка пером: число или имя, на которое стоит посмотреть
const ringed=h=>`<span class="rgd">${h}<svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M64 4C30-1 4 11 4 31c0 17 21 26 48 25 28-1 45-12 44-29C95 11 72 3 42 8"/></svg></span>`;
const avg=v=>v?(v<3?ringed(num(v)):num(v)):'–';
// отметки волной: каждая цифра стоит на высоте своего значения; под ней вид работы, если это не обычный урок
function wave(c,o){o=o||{};const a=c.filter(x=>x.m||x.ab);let mon='';if(!a.length)return '';
  return `<div class="wv${o.big?' big':''}"${o.big?` role="group" aria-label="${esc(o.label||'')}"`:' aria-hidden="true"'}>${a.map((x,i)=>{const nm=o.big&&x.mon&&x.mon!==mon?(mon=x.mon):'',
    d=`<b class="${x.ab?'ab':x.m<=2?'lo':''}" style="--v:${x.ab?1:x.m-2};--i:${i}">${x.ab?'н':x.m}</b><small>${esc(x.w||'')}</small>${o.big?`<small class="mo">${nm}</small>`:''}`;
    return o.big?`<button type="button" data-tip="${esc(x.tip)}" aria-label="${esc(x.tip)}">${d}</button>`:`<span>${d}</span>`}).join('')}</div>`}
// прошлые отметки строкой у имени
const line=(a,cap)=>a.length?`<span class="ln">${cap?esc(cap)+' ':''}${a.map(m=>`<b class="${m<=2?'lo':''}">${m}</b>`).join(' ')}</span>`:'';
// счёт: по знаку на человека или на работу; '' — ещё не проверено
const tally=(a,label)=>`<div class="tl" role="img" aria-label="${esc(label||'')}">${a.map(v=>v==='y'||v==='n'?pen(v):'<i></i>').join('')}</div>`;
// каких отметок больше: размер цифры растёт с их числом, число подписано
function sizes(c,label){const mx=Math.max(1,...c.map(x=>x.n));
  return `<div class="sz" role="img" aria-label="${esc(label)}">${c.map(x=>`<div><b class="${x.n?(x.k===2?'lo':''):'no'}" style="--z:${(.3+.7*Math.sqrt(x.n/mx)).toFixed(3)}">${x.k}</b><small>${x.n} ${pl(x.n,'раз','раза','раз')}</small></div>`).join('')}</div>`}
// кто на какой оценке: фамилии стоят над цифрой
const stand=(c,label)=>`<div class="sd4" role="group" aria-label="${esc(label||'')}">${c.map(x=>`<div><ul>${x.a.map(p=>`<li><button type="button" data-tip="${esc(p.tip)}" aria-label="${esc(p.tip)}">${esc(p.n)}</button></li>`).join('')}</ul><b class="${x.a.length?(x.k===2?'lo':''):'no'}">${x.k}</b></div>`).join('')}</div>`;
// путь по плану: номера тем подряд, нынешняя крупно
const path=(a,label)=>`<div class="ph" role="img" aria-label="${esc(label)}">${a.map((s,i)=>`<b class="${s}">${i+1}</b>`).join(' ')}</div>`;
// фамилии; у однофамильцев добавлена буква имени, у полных тёзок по букве — имя целиком
function short(names){const p=names.map(n=>String(n).trim().split(/\s+/)),c=(f,t)=>p.filter(x=>f(x)===t).length,f0=x=>x[0],f1=x=>x[0]+' '+(x[1]||'')[0];
  return p.map(x=>c(f0,x[0])<2||!x[1]?x[0]:c(f1,f1(x))<2?f1(x)+'.':x.join(' '))}
// четверть ученика: c — уроки {d,mon,m,ab,w,wl,hw,hwt,tip}; одинаково у учителя и у самого ученика
function quarter(c,o){o=o||{};const ms=c.filter(x=>x.m),hw=c.filter(x=>x.hw),no=hw.filter(x=>x.hw==='n'),ab=c.filter(x=>x.ab),last=ms[ms.length-1];
  let h=`<section data-graf><h3>Отметки</h3>${ms.length||ab.length?wave(c,{big:true,label:'Отметки по урокам'})+`<p data-tipout>${last?'Последняя отметка: '+esc(last.tip):''}</p>`:'<p class="mut">В этой четверти отметок пока нет.</p>'}</section>`;
  if(hw.length)h+=`<section><h3>Домашнее: сдано ${hw.length-no.length} из ${hw.length}</h3>${tally(hw.map(x=>x.hw),'Сдано '+(hw.length-no.length)+', не сдано '+no.length)}${no.length?`<p>Не сдано:</p><ul class="ow">${no.slice().reverse().map(x=>`<li>${pen('n')}<span>${esc(x.hwt||'Домашнее')}<small>задано ${esc(x.d)}</small></span></li>`).join('')}</ul>`:''}</section>`;
  if(c.length)h+=`<section><h3>${ab.length?'Пропусков: '+ab.length:'Без пропусков'}</h3>${ab.length?`<p class="mut">${ab.map(x=>esc(x.d)).join(', ')}</p>`:''}</section>`;
  return h}
// округлённый балл и сколько пятёрок до следующего: чистый счёт, без обещаний
function up(m){const n=m.length,s=m.reduce((a,b)=>a+b,0),v=n?s/n:0;if(!n)return '';if(v>=4.5)return 'Округлённо это 5.';const r='Округлённо это '+Math.round(v+1e-9)+'.',t=v>=3.5?4.5:v>=2.5?3.5:2.5,k=Math.ceil((t*n-s)/(5-t)-1e-9);if(k<1||k>9)return r;
  return `${r} Ещё ${k===1?'одна пятёрка':k+' '+pl(k,'пятёрка','пятёрки','пятёрок')}, и будет ${t+.5}.`}
function tip(e){const b=e.target.closest&&e.target.closest('[data-tip]');if(!b)return;const g=b.closest('[data-graf]'),o=g&&g.querySelector('[data-tipout]');if(!o)return;
  if(e.type==='pointerover'&&e.pointerType!=='mouse')return;
  g.querySelectorAll('.cur').forEach(x=>x.classList.remove('cur'));b.classList.add('cur');o.textContent=b.dataset.tip;o.classList.add('on')}
['click','focusin','pointerover'].forEach(t=>document.addEventListener(t,tip));
window.KabGraf={num,pl,pen,ringed,avg,wave,line,tally,sizes,stand,path,short,quarter,up};
})();
