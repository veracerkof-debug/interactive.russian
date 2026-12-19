// «Natija» — кликабельное демо (без сервера). Все данные вымышлены и порождаются из seed: одни и те же при каждом открытии.
// Содержание ДЗ и плана берётся из настоящих глав учебника (uchebnik.js, tools/kabinet_uchebnik.py).
(()=>{
const NT=window.Natija,CALC=NT.calc,SET=NT.defaultSettings(); // ядро: kabinet/core/natija-core.js (расчёты, настройки, CSV, хранилище)
const TODAY='2026-12-18';
const hs=s=>{s=String(s);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let a=hs(seed);return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const gauss=r=>(r()+r()+r()+r()-2)/0.577;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const D=s=>new Date(s+'T00:00:00Z'), iso=d=>d.toISOString().slice(0,10);
const addDays=(s,n)=>{const d=D(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)};
const dow=s=>D(s).getUTCDay();
const MON=['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];
const fd=s=>{const d=D(s);return d.getUTCDate()+' '+MON[d.getUTCMonth()]};
const fds=s=>s.slice(8,10)+'.'+s.slice(5,7);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f1=CALC.f1;
const BREAKS=[['2026-10-26','2026-11-01'],['2026-12-28','2027-01-10'],['2027-03-15','2027-03-21']];
const HOLI=new Set(['2026-10-01','2026-12-08','2026-12-31','2027-03-08','2027-03-21','2027-03-22']);
const isHol=s=>HOLI.has(s)||BREAKS.some(([a,b])=>s>=a&&s<=b);
const slotDates=(days,from,to)=>{const o=[];for(let d=from;d<=to;d=addDays(d,1))if(days.includes(dow(d))&&!isHol(d))o.push(d);return o};
const qOf=d=>d<='2026-10-25'?1:d<='2026-12-27'?2:d<='2027-03-14'?3:4;
const QN={1:'I четверть',2:'II четверть',3:'III четверть',4:'IV четверть'};

// ── предметы
const SUBJ=[['rus','Русский язык'],['lit','Литература'],['mat','Математика'],['eng','Английский язык'],['his','История'],['fiz','Физика'],['bio','Биология'],['him','Химия'],['inf','Информатика']];
const SUBJN=Object.fromEntries(SUBJ);
const STUB={lit:['Лирика Пушкина','Басни Крылова','Повесть Гоголя','Рассказ Чехова','Поэма Лермонтова'],mat:['Дроби','Уравнения','Пропорции','Многоугольники','Степени'],eng:['Present Perfect','My town','Modal verbs','Travelling','Reading'],his:['Древний мир','Великий шёлковый путь','Эпоха Тимуридов','Новое время','Реформы'],fiz:['Механика','Давление','Тепловые явления','Электричество','Оптика'],bio:['Клетка','Растения','Животные','Человек','Экосистемы'],him:['Атомы','Оксиды','Кислоты','Растворы','Реакции'],inf:['Алгоритмы','Таблицы','Python','Сети','Графика']};

// ── учебник: последовательность глав, уроков и упражнений
const CHSEQ=['sostav','koren','pristavki','prichastie','deeprich','nn','ne','slitno','slovosoch','glavn','vtor','obos','ssp','spp','bsp'].filter(c=>UCH[c]);
const REVT={sostav:'контрольная',koren:'диктант',pristavki:'контрольная',prichastie:'тест',deeprich:'сочинение',nn:'диктант',ne:'тест',slitno:'диктант',slovosoch:'контрольная',glavn:'контрольная',vtor:'тест',obos:'диктант',ssp:'контрольная',spp:'тест',bsp:'контрольная'};
const DIFF={sostav:.3,koren:.35,pristavki:.35,prichastie:.65,deeprich:.5,nn:.7,ne:.55,slitno:.6,slovosoch:.4,glavn:.5,vtor:.5,obos:.7,ssp:.5,spp:.65,bsp:.7};
const TYP={'ответ':.15,'самостоятельная':0,'контрольная':-.3,'диктант':-.25,'тест':-.05,'сочинение':-.2,'диагностика':-.1};
const PLAN=(()=>{const a=[{k:'rev',title:'Повторение: входная диагностика',type:'диагностика'}];
 CHSEQ.forEach(c=>{const u=UCH[c];u.les.forEach(([n,t])=>a.push({k:'les',ch:c,l:n,title:t}));a.push({k:'rev',ch:c,title:'Повторение и проверка: '+u.t,type:REVT[c]||'контрольная'})});return a})();
const chT=c=>UCH[c]?UCH[c].t:c;

// ── люди (вымышленные)
const POOLS=[
 {w:48,m:['Азиз','Жасур','Бекзод','Достон','Сардор','Мирзо','Рустам','Шохрух','Умар','Хасан','Нодир','Фарход','Отабек','Зафар','Алишер','Эльдор'],f:['Мадина','Малика','Зарина','Лола','Нигора','Дилноза','Шахноза','Мохира','Гулнора','Севара','Фарида','Феруза','Саида','Камила'],s:['Каримов','Рахимов','Абдуллаев','Юсупов','Исмаилов','Хасанов','Турсунов','Мирзаев','Сафаров','Расулов','Назаров','Умаров','Саидов','Курбанов']},
 {w:14,m:['Фируз','Рустам','Парвиз','Сухроб','Анвар'],f:['Нилуфар','Мехри','Зулфия','Гулрухсор','Ширин'],s:['Рахмонов','Шарипов','Саидов','Бобоев','Назаров']},
 {w:16,m:['Артём','Максим','Кирилл','Даниил','Андрей','Егор','Владимир'],f:['Ольга','Анастасия','Елена','Вера','Полина','Дарья','Ксения'],s:['Соколов','Орлов','Васильев','Морозов','Кузнецов','Лебедев','Фёдоров']},
 {w:8,m:['Игорь','Денис','Виктор','Эдуард'],f:['Лилия','Эльвира','Алина','Яна'],s:['Цой','Пак','Ли','Тен','Хан','Ан']},
 {w:6,m:['Арам','Ашот','Левон','Грант'],f:['Нарине','Ануш','Лилит','Седа'],s:['Саркисян','Акопян','Геворкян','Мкртчян']},
 {w:5,m:['Ильдар','Рамиль','Булат','Тимур'],f:['Альбина','Гузель','Розалия','Лейла'],s:['Гафуров','Хакимов','Закиров','Салихов']},
 {w:3,m:['Нурлан','Бахтияр','Серик'],f:['Айгуль','Динара','Асель'],s:['Омаров','Сулейменов','Бектуров']}];
const fem=s=>/(ов|ев|ин)$/.test(s)?s+'а':s;
const SPECIAL={'0-0':{n:'Мадина Тургунова',sex:'f',ab:.58,slope:-.62,stab:.55,abs:.03,eff:.62,win:['2026-12-07','2026-12-18']},
 '0-1':{n:'Азиз Расулов',sex:'m',ab:.42,slope:.85,stab:.5,abs:.02,eff:.95}};
const initials='АБВГДЕИКЛМНОРСТ';
const stCache={};
function student(gi,si){const key=gi+'-'+si;if(stCache[key])return stCache[key];
 const r=rng('st'+key);const sp=SPECIAL[key];
 let pool=POOLS[0],x=r()*100;for(const p of POOLS){if(x<p.w){pool=p;break}x-=p.w}
 const sex=sp?sp.sex:r()<.5?'m':'f';
 const first=(sex==='m'?pool.m:pool.f)[Math.floor(r()*(sex==='m'?pool.m:pool.f).length)];
 const sn=pool.s[Math.floor(r()*pool.s.length)];
 const name=sp?sp.n:first+' '+(sex==='f'?fem(sn):sn);
 const ab=sp?sp.ab:clamp(.5+gauss(r)*.2,.05,.97),eff=sp?sp.eff:clamp(.8+(ab-.5)*.4+gauss(r)*.1,.3,.99);
 const st={id:'g'+gi+'s'+si,gi,si,name,sex,first:name.split(' ')[0],ab,eff,stab:sp?sp.stab:.3+.6*r(),slope:sp?sp.slope:gauss(r)*.25,abs:sp?sp.abs:.01+.1*r()*r(),win:sp&&sp.win||null,pseudo:PSEUDO[hs(key)%PSEUDO.length]+' '+(hs(key+'p')%90+10)};
 return stCache[key]=st}
const PSEUDO=['Колибри','Тюльпан','Сокол','Айва','Ласточка','Барс','Гранат','Дельфин','Кедр','Орёл','Лотос','Рубин','Тополь','Яхонт','Зебра','Лис'];
const absent=(st,d)=>{if(st.win&&d>=st.win[0]&&d<=st.win[1]&&dow(d)!==0)return true;return hs(st.id+d)/4294967296<st.abs};

// ── группы по масштабам
const LET='БСАДЕЖКЛМНОПРТ';
const SCALES={bs:'Группы Б и С (20 учеников)',center:'Репетиторский центр (≈ 220 учеников, 14 групп)',school:'Школа (≈ 800 учеников, 30 классов)'};
const SCH_LAB=['8 «Б»','8 «В»'];for(let g=5;g<=11;g++)['А','Б','В','Г'].forEach(l=>{const lab=g+' «'+l+'»';if(!SCH_LAB.includes(lab)&&SCH_LAB.length<30)SCH_LAB.push(lab)});
const TEACH=['Л. Р. Каримова','Е. С. Лим','Д. А. Юсупова','М. К. Орлов','Н. Т. Саидова'];
function groupsFor(sc){const n=sc==='bs'?2:sc==='center'?14:30;const o=[];
 for(let gi=0;gi<n;gi++){const r=rng('gr'+gi);const size=gi<2?(sc==='school'?26:10):(sc==='center'?12+Math.floor(r()*8):24+Math.floor(r()*7));
  const grade=gi===0?8:gi===1?9:5+Math.floor(r()*7);
  o.push({gi,id:'g'+gi,size,label:sc==='school'?SCH_LAB[gi]:'Группа '+LET[gi],grade,teacher:TEACH[gi%TEACH.length],days:gi===0?[1,3,5]:gi===1?[2,4,6]:[[1,3,5],[2,4,6],[1,4,5],[2,3,6]][gi%4],off:gi<2?0:(hs('off'+gi)%7)-3})}
 return o}
const CF={bs:{noun:'группа',nouns:'группы'},center:{noun:'группа',nouns:'группы'},school:{noun:'класс',nouns:'классы'}};

// ── работы и оценки
const wCache={};
function slotsOf(g){const k='sl'+g.id;return wCache[k]||(wCache[k]=slotDates(g.days,'2026-09-01','2027-05-25'))}
function planAt(g,i){const j=i+g.off;return PLAN[Math.max(0,Math.min(PLAN.length-1,j))]}
function worksOf(g,subj){const k='w'+g.id+subj;if(wCache[k])return wCache[k];
 const sl=slotsOf(g),w=[];
 if(subj==='rus'){sl.forEach((d,i)=>{if(d>TODAY)return;const p=planAt(g,i);
   const type=p.k==='rev'?p.type:i%6===5?'самостоятельная':'ответ';
   w.push({id:g.id+'r'+i,date:d,type,ch:p.ch||null,l:p.l||null,title:p.title,q:qOf(d)})})}
 else{const si=SUBJ.findIndex(x=>x[0]===subj),days=g.days.map(x=>((x+si)%6)+1),ds=slotDates(days,'2026-09-01',TODAY);
   ds.forEach((d,i)=>{if(i%2)return;const type=i%10===8?'контрольная':i%5===4?'самостоятельная':'ответ';w.push({id:g.id+subj+i,date:d,type,ch:null,l:null,title:STUB[subj][Math.floor(i/6)%5],q:qOf(d)})})}
 return wCache[k]=w}
const DIFFD=c=>c in DIFF?DIFF[c]:.45;
function gradeFor(st,w,subj){if(absent(st,w.date))return 'н';
 const r=rng(st.id+'|'+w.id);if(w.type==='ответ'&&r()>.38)return null;
 const si=SUBJ.findIndex(x=>x[0]===subj),bias=si?gauss(rng(st.id+subj))*.35:0;
 const prog=(D(w.date)-D('2026-09-01'))/(108*864e5);
 const v=3.9+(st.ab-.5)*3.5+bias+st.slope*(prog-.5)*2-(DIFFD(w.ch)-.45)*1.4+(TYP[w.type]||0)+(r()+r()-1)*(1.2-st.stab)*1.4;
 return clamp(Math.round(v),2,5)}
const gcache={};
function students(g){const k='st'+g.id+g.size;return wCache[k]||(wCache[k]=Array.from({length:g.size},(_,i)=>student(g.gi,i)))}
function gradesRow(st,g,subj){const k='gr'+st.id+subj+g.size;return gcache[k]||(gcache[k]=worksOf(g,subj).map(w=>gradeFor(st,w,subj)))}
const S0={role:'me',mod:{funnel:false,billing:false,access:false,notify:false,multiorg:false},pcard:null,pgrp:null,pq:'',pf:'all',crmTab:'x',mark:null,scale:'bs',tab:{me:'today',dir:'svod',tea:'jour',stu:'today',par:'child'},vis:{mode:'own',pseudo:false,journal:false},ed:{},addW:{},hw:{},done:{},grp:'g0',subj:'rus',stu:'g0s1',kid:'g0s0',qtr:2,hours:3,att:'g0',dirSubj:'rus',guide:true,kg:'g0',kq:2};
let S=JSON.parse(JSON.stringify(S0));
const STORE=NT.adapters.localStorage('natija-demo-v1'); // тот же ключ и формат {v:1,s}, что и раньше
{const x=STORE.load();if(x)S=Object.assign(S,x)}
const save=()=>STORE.save(S);
let GR=groupsFor(S.scale);
const gById=id=>GR.find(g=>g.id===id)||GR[0];
function stG(id){const m=/^g(\d+)s(\d+)$/.exec(id);const g=gById('g'+m[1]);return {g,st:student(+m[1],+m[2])}}
// итоговые оценки с учётом правок учителя
function cell(st,g,subj,wi){const w=worksOf(g,subj)[wi];const k=subj+'|'+g.id+'|'+st.id+'|'+w.id;return k in S.ed?S.ed[k]:gradesRow(st,g,subj)[wi]}
function items(st,g,subj,filter){const w=worksOf(g,subj),o=[];w.forEach((x,i)=>{if(filter&&!filter(x))return;const v=cell(st,g,subj,i);if(typeof v==='number')o.push({value:v,type:x.type})});return o}
function nums(st,g,subj,filter){const w=worksOf(g,subj),o=[];w.forEach((x,i)=>{if(filter&&!filter(x))return;const v=cell(st,g,subj,i);if(typeof v==='number')o.push(v)});return o}
const mean=CALC.mean;
const avg=(st,g,subj,q)=>CALC.weightedMean(items(st,g,subj,q?x=>x.q===q:null),SET.weights);
const fin=v=>CALC.finalGrade(v,SET.scale);
function hwPct(st,g){const hw=hwList(g).filter(h=>h.due<=TODAY);if(!hw.length)return st.eff;return hw.filter(h=>hwDone(h,st)).length/hw.length}
function hwDone(h,st){const k=h.id+'|'+st.id;if(k in S.done)return S.done[k];if(h.fresh)return false;
 const p=h.due>TODAY?.12:h.due===TODAY?st.eff*.7:st.eff;return rng(k)()<p}
const attPct=(st,g)=>{const ds=slotsOf(g).filter(d=>d<=TODAY);return 1-ds.filter(d=>absent(st,d)).length/ds.length};
// ── домашние задания из учебника
function runs(a){a=[...a].sort((x,y)=>x-y);const o=[];let s=a[0],p=a[0];for(let i=1;i<=a.length;i++){if(i<a.length&&a[i]===p+1){p=a[i];continue}o.push(s===p?String(s):s+'-'+p);s=a[i];p=a[i]}return o}
const numsLabel=a=>runs(a).map(x=>x.replace('-','–')).join(', ');
const hwT=h=>esc(h.topic)+(h.ch?` <span class="small mut">(${esc(chT(h.ch))})</span>`:'');
const hwLink=h=>h.ch&&h.nums.length?'../#ex-'+h.ch+'-'+runs(h.nums).join(','):h.ch?'../#ch-'+h.ch:'';
function pickNums(ch,l,seed,k){const ex=(UCH[ch]?UCH[ch].ex:[]).filter(e=>e[1]===l&&e[3]<=4&&e[0]<300).map(e=>e[0]).sort((a,b)=>a-b);if(!ex.length)return [];
 const st=hs(seed)%Math.max(1,ex.length-k+1);return ex.slice(st,st+k)}
function hwList(g){const k='hw'+g.id;let base=wCache[k];
 if(!base){base=[];const sl=slotsOf(g);sl.forEach((d,i)=>{if(d>TODAY||i<sl.filter(x=>x<=TODAY).length-9)return;const p=planAt(g,i);if(p.k!=='les')return;
   const nx=sl[i+1]||addDays(d,3);base.push({id:g.id+'h'+i,date:d,due:nx,ch:p.ch,l:p.l,topic:p.title,nums:pickNums(p.ch,p.l,g.id+i,3+(i%2)),test:i%4===3})});wCache[k]=base}
 return base.concat(S.hw[g.id]||[])}
// ── пропуски, внимание
const lastN=(st,g,n)=>{const ds=slotsOf(g).filter(d=>d<=TODAY).slice(-n);return ds.filter(d=>absent(st,d)).length};
function weakTopic(st,g){const m={};worksOf(g,'rus').forEach((w,i)=>{if(w.q!==2||!w.ch)return;const v=cell(st,g,'rus',i);if(typeof v==='number')(m[w.ch]=m[w.ch]||[]).push(v)});
 let best=null,bv=9;for(const c in m){const a=mean(m[c]);if(m[c].length>=2&&a<bv){bv=a;best=c}}return best&&bv<3.6?best:null}
function attention(g,subj){const sts=students(g);
  const ent=sts.map(st=>{const a1=avg(st,g,subj,1),a2=avg(st,g,subj,2),wt=weakTopic(st,g);return {st,g,a1,a2,miss:lastN(st,g,8),hw:hwPct(st,g),topic:wt&&subj==='rus'?chT(wt):null}});
  return CALC.attention(ent,SET).map(x=>({st:x.st,g:x.g,score:x.score,d:x.d,why:x.why,a2:x.a2}))}
// ── рейтинги
function scoreList(subj){const o=[];GR.forEach(g=>students(g).forEach(st=>{const a=avg(st,g,subj,2);if(a!=null)o.push({st,g,a,e:CALC.effort(hwPct(st,g),attPct(st,g),SET)})}));return o}
function rankAt(list,sid,key,desc=true){return CALC.rank(list.map(x=>Object.assign({id:x.st.id},x)),sid,key,desc)}
function avgBefore(st,g,date){const a=[];worksOf(g,'rus').forEach((w,i)=>{if(w.date<=date){const v=cell(st,g,'rus',i);if(typeof v==='number')a.push(v)}});return mean(a)}
function growth(st,g){const list=students(g).map(s=>({id:s.id,a:avg(s,g,'rus',2)||0}));
 const old=students(g).map(s=>({id:s.id,a:avgBefore(s,g,'2026-11-18')||0}));return CALC.growth(list,old,st.id)}
const nm=(x,me,pseudo)=>x.st.id===me?'<b>Вы</b>':esc(pseudo?x.st.pseudo:x.st.name);
function ratingHTML(st,g,vis){const sc=S.scale,mode=vis.mode,ps=vis.pseudo;let h='';
 const a1=avg(st,g,'rus',1),a2=avg(st,g,'rus',2),gr=growth(st,g);
 h+=`<div class="card"><h3>Мой прогресс</h3><div class="grid g4"><div class="kpi"><b>${f1(a1)} → ${f1(a2)}</b><span>средний балл, I → II четверть</span></div><div class="kpi"><b class="${gr>=0?'up':'dn'}">${gr>0?'+':''}${gr}</b><span>мест в группе за месяц</span></div><div class="kpi"><b>${Math.round(hwPct(st,g)*100)}%</b><span>домашки сдано</span></div><div class="kpi"><b>${Math.round(attPct(st,g)*100)}%</b><span>посещаемость</span></div></div></div>`;
 if(mode==='own')return h+`<div class="card mut small">Школа выбрала режим «только свой прогресс»: рейтингов других учеников здесь нет.</div>`;
 const gl=students(g).map(s=>({st:s,g,a:avg(s,g,'rus',2)||0,e:CALC.effort(hwPct(s,g),attPct(s,g),SET)}));
 const top=(l,key,n,title,flip)=>{const r=rankAt(l,st.id,key,!flip);const rows=r.s.slice(0,n).map((x,i)=>`<tr><td>${i+1}</td><td>${nm(x,st.id,ps)}</td><td>${key==='a'?f1(x[key]):Math.round(x[key]*100)+'%'}</td></tr>`).join('');
  const mine=r.i>n?`<tr><td>${r.i}</td><td><b>Вы</b></td><td>${key==='a'?f1(l.find(x=>x.st.id===st.id)[key]):Math.round(l.find(x=>x.st.id===st.id)[key]*100)+'%'}</td></tr>`:'';
  return `<div class="card"><h3>${title}</h3><table><tbody>${rows}${mine}</tbody></table><div class="small mut">Ваше место: ${r.i} из ${r.n}</div></div>`};
 h+=`<div class="grid g2">`+top(gl,'a',5,'Рейтинг '+(sc==='school'?'класса':'группы')+': по оценкам')+top(gl,'e',5,'Рейтинг '+(sc==='school'?'класса':'группы')+': по старанию')+`</div>`;
 if(mode==='school_best'||mode==='school_both'){const all=scoreList('rus');h+=`<div class="grid g2">`+top(all,'a',10,'Лучшие '+(sc==='school'?'школы':'центра'))+(mode==='school_both'?top(all,'a',10,'Зона внимания: самые низкие средние баллы',true).replace('Ваше место: ','Ваше место с конца: '):'')+`</div>`;
  if(mode==='school_both')h+=`<div class="card small" style="border-color:var(--g2)">⚠ Этот список видят все ученики. Режим включает школа: решение директора и совета, не системы.</div>`}
 if(vis.journal)h+=`<div class="card"><h3>Журнал ${g.label} (открыт участникам)</h3>${journalTable(g,'rus',2,true,st.id)}</div>`;
 return h}

// ── интерфейс
const $=s=>document.querySelector(s);
const toast=t=>{let e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2800)};
const gcl=v=>v==null?'g0':v==='н'?'gn':'g'+v;
const gcell=(v,attrs='')=>`<span class="gr ${gcl(v)}" ${attrs}>${v==null?'·':v}</span>`;
const spark=(a,w=120,h=34)=>{if(a.length<2)return '';const p=a.map((v,i)=>(i/(a.length-1)*(w-6)+3).toFixed(1)+','+(h-3-(v-2)/3*(h-6)).toFixed(1)).join(' ');return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline fill="none" stroke="var(--acc)" stroke-width="2" points="${p}"/></svg>`};
const TABS={me:[['today','Сегодня'],['groups','Мои группы'],['people','Люди'],['set','Настройки']],dir:[['svod','Сводка'],['vis','Как показывать успехи?'],['rate','Рейтинги'],['safe','Данные и безопасность'],['kund','Выгрузка в Kundalik']],tea:[['jour','Журнал'],['hw','Домашка'],['ktp','План (КТП)'],['mat','Материалы'],['rep','Отчёт по группе']],stu:[['today','Сегодня'],['grades','Мои оценки'],['rank','Рейтинг']],par:[['child','Мой ребёнок'],['tg','Telegram']]};
const ROLES={me:'Мой кабинет',dir:'Директор',tea:'Учитель',stu:'Ученик',par:'Родитель'};
const tabsFor=r=>r==='dir'&&(S.mod.funnel||S.mod.billing)?TABS.dir.concat([['crm','CRM']]):TABS[r];
const GUIDE={
 'me.today':'Личный режим: <b>что у меня сегодня?</b> Занятия дня с темой и номерами из учебника, отметка посещаемости в одно касание, мои задачи и те, кому пора позвонить.',
 'me.groups':'Мои группы Б и С: ученики, баллы, посещаемость, план и ДЗ из учебника.',
 'me.people':'Ученики и родители с историей общения: заметки, звонки, задачи. Откройте карточку.',
 'me.set':'Воронка, деньги, права, уведомления и несколько школ — выключены по умолчанию. Включите, чтобы показать директору.',
 'dir.crm':'Для директора/владельца: воронка, контакты, задачи, долги. Появляется, когда включены модули.',
 'dir.svod':'Вопрос 1: <b>что я вижу о школе утром за 30 секунд?</b> Покажите сводку и «Список внимания»: нажмите на Мадину Т. — видно причину (провал по теме, пропуски), можно написать родителю.',
 'dir.vis':'Вопрос директору: <b>как показывать успехи?</b> Переключайте варианты — справа сразу видно, что увидит ученик (возьмите Мадину: так виден смысл «топа худших»). Решение за школой.',
 'dir.rate':'Рейтинги школы целиком — только директору. Ученики видят лишь то, что школа включила.',
 'dir.safe':'Вопрос 4: <b>безопасно ли это для данных детей?</b> Где хранятся, когда копия, кто и что менял, согласия родителей, «что будет без интернета».',
 'dir.kund':'Не заменяем Kundalik: итоговые оценки — одной таблицей. Нажмите «Скачать» — откроется в Excel.',
 'tea.jour':'Вопрос 2: <b>как учитель тратит меньше времени?</b> Нажмите на ячейку — оценка меняется (5→4→3→2→н). Итог четверти считается сам. Внизу можно переключить предмет.',
 'tea.hw':'ДЗ за 20 секунд: глава → урок → «Подобрать упражнения» → «Задать». Номера — настоящие из учебника; ученик откроет их ссылкой.',
 'tea.ktp':'План (КТП) строится из структуры учебника. Поменяйте часы в неделю — будущие даты пересчитаются.',
 'tea.mat':'Материалы: главы учебника и свои файлы привязываются к группе.',
 'tea.rep':'Отчёт по группе: где проседают (данные тренажёра) и кто нуждается во внимании.',
 'stu.today':'Вопрос 3: <b>что видит ученик?</b> ДЗ на завтра с кнопкой «Открыть в учебнике» — сразу на нужных упражнениях.',
 'stu.grades':'Оценки по всем предметам, динамика, посещаемость.',
 'stu.rank':'Вид зависит от выбора школы. Смените режим у директора — здесь всё изменится.',
 'par.child':'Родитель видит оценки, ДЗ, замечания. Данные о ребёнке прозрачны: можно выгрузить или удалить.',
 'par.tg':'Личные оценки приходят только в личный чат бота; в общем канале группы — ДЗ и объявления, без оценок.'};

function render(){S.mod=Object.assign({funnel:false,billing:false,access:false,notify:false,multiorg:false},S.mod);S.tab=Object.assign({me:'today'},S.tab);if(!S.mod.multiorg)S.scale='bs';GR=groupsFor(S.scale);
 if(!GR.find(g=>g.id===S.grp))S.grp='g0';if(!GR.find(g=>g.id===S.att))S.att='g0';if(!GR.find(g=>g.id===S.kg))S.kg='g0';
 for(const k of ['stu','kid']){const m=/^g(\d+)s(\d+)$/.exec(S[k]);if(!GR.find(g=>g.id==='g'+m[1])||+m[2]>=gById('g'+m[1]).size)S[k]=k==='stu'?'g0s1':'g0s0'}
 $('#roles').innerHTML=Object.entries(ROLES).map(([k,v])=>`<button data-role="${k}" aria-pressed="${S.role===k}">${v}</button>`).join('');
 $('#scale').innerHTML=Object.entries(SCALES).map(([k,v])=>`<option value="${k}" ${S.scale===k?'selected':''}>${v}</option>`).join('');
 const tl=tabsFor(S.role);if(!tl.some(x=>x[0]===S.tab[S.role]))S.tab[S.role]=tl[0][0];const t=S.tab[S.role];
 $('#scale').classList.toggle('hide',!S.mod.multiorg);
 $('#tabs').innerHTML=tl.map(([k,v])=>`<button data-tab="${k}" aria-selected="${t===k}">${v}</button>`).join('');
 $('#view').innerHTML=VIEWS[S.role+'.'+t]();
 const gd=GUIDE[S.role+'.'+t];$('#guide').innerHTML=S.guide?`<div class="sp"><b>Подсказка показа</b><button class="btn sec right" data-act="guide0" style="padding:2px 8px">×</button></div><div>${gd||''}</div>`:`<button class="btn sec" data-act="guide1" style="padding:2px 8px">Подсказка</button>`;
 save()}

// журнал
function journalTable(g,subj,q,ro,hl){const ws=worksOf(g,subj).map((w,i)=>({w,i})).filter(x=>x.w.q===q);const add=(S.addW[g.id+subj]||[]).filter(a=>a.q===q);
 const rows=students(g).map(st=>{const cells=ws.map(({w,i})=>{const v=cell(st,g,subj,i);return `<td style="text-align:center">${ro?gcell(v):gcell(v,`data-act="cyc" data-k="${subj}|${g.id}|${st.id}|${w.id}" data-i="${i}" data-s="${st.id}"`)}</td>`}).join('');
  const extra=add.map(a=>{const k='x|'+a.id+'|'+st.id;return `<td style="text-align:center">${ro?gcell(S.ed[k]):gcell(S.ed[k],`data-act="cycx" data-k="${k}"`)}</td>`}).join('');
  const a=avg(st,g,subj,q),f=fin(a);return `<tr${hl===st.id?' style="background:var(--tint)"':''}><td style="position:sticky;left:0;background:var(--card)"><a href="#" data-act="stud" data-id="${st.id}" style="color:inherit;text-decoration:none">${esc(st.name)}</a></td>${cells}${extra}<td><b>${f1(a)}</b></td><td><b>${f?gcell(f):'—'}</b></td></tr>`}).join('');
 const hd=ws.map(({w})=>`<th title="${esc(w.title)}" style="text-align:center">${fds(w.date)}<br><span style="font-weight:400">${w.type.slice(0,5)}.</span></th>`).join('')+add.map(a=>`<th style="text-align:center">${fds(a.date)}<br><span style="font-weight:400">${a.type.slice(0,5)}.</span></th>`).join('');
 return `<div class="scroll"><table><thead><tr><th style="position:sticky;left:0;background:var(--card)">Ученик</th>${hd}<th>Средн.</th><th>Итог</th></tr></thead><tbody>${rows}</tbody></table></div>`}
const grpSel=(id,act)=>`<select data-sel="${act}">${GR.map(g=>`<option value="${g.id}" ${g.id===id?'selected':''}>${esc(g.label)}</option>`).join('')}</select>`;
const stuSel=(id,act)=>{const g=stG(id).g;return grpSel(g.id,act+'g')+`<select data-sel="${act}">${students(g).map(s=>`<option value="${s.id}" ${s.id===id?'selected':''}>${esc(s.name)}</option>`).join('')}</select>`};
function studCard(id){const {g,st}=stG(id);const a1=avg(st,g,'rus',1),a2=avg(st,g,'rus',2),ser=nums(st,g,'rus').slice(-14);const al=attention(g,'rus').find(x=>x.st.id===id);
 const wk=weakTopic(st,g);
 return `<div class="card"><div class="sp"><h3 style="margin:0">${esc(st.name)}</h3><span class="chip">${esc(g.label)}</span>${al?'<span class="chip w">нужно внимание</span>':'<span class="chip ok">в норме</span>'}<button class="btn sec right" data-act="close">Закрыть</button></div>
 <div class="grid g4" style="margin-top:10px"><div class="kpi"><b>${f1(a1)} → ${f1(a2)}</b><span>русский, I → II четверть</span></div><div class="kpi"><b>${Math.round(hwPct(st,g)*100)}%</b><span>ДЗ сдано</span></div><div class="kpi"><b>${lastN(st,g,8)} из 8</b><span>пропуски, последние занятия</span></div><div class="kpi">${spark(ser)}<span>динамика оценок</span></div></div>
 <p>${al?'<b>Причины:</b> '+al.why.join('; ')+'.':'Без тревожных признаков.'}${wk?' Повторить: <a href="../#ch-'+wk+'">глава «'+esc(chT(wk))+'»</a>.':''}</p>
 <div class="sp"><button class="btn" data-act="msg" data-id="${id}">Написать родителю</button><button class="btn sec" data-act="toastp">Печать табеля</button></div></div>`}

const VIEWS={
'dir.svod'(){const sub=S.dirSubj;let all=[];GR.forEach(g=>students(g).forEach(st=>all.push({st,g})));
 const a2=all.map(x=>avg(x.st,x.g,sub,2)).filter(v=>v!=null),a1=all.map(x=>avg(x.st,x.g,sub,1)).filter(v=>v!=null);
 const q=a=>a.filter(v=>v>=3.5).length/a.length,ok=a=>a.filter(v=>v>=2.5).length/a.length;
 const present=all.filter(x=>!absent(x.st,TODAY)).length;const hw=all.reduce((s,x)=>s+hwPct(x.st,x.g),0)/all.length;
 const att=[];GR.forEach(g=>attention(g,sub).forEach(x=>att.push(x)));att.sort((x,y)=>y.score-x.score);
 const grows=GR.map(g=>{const ss=students(g);const m=mean(ss.map(s=>avg(s,g,sub,2)).filter(v=>v!=null));const m1=mean(ss.map(s=>avg(s,g,sub,1)).filter(v=>v!=null));const qq=ss.map(s=>avg(s,g,sub,2)).filter(v=>v!=null);
  return `<tr><td>${esc(g.label)}</td><td>${esc(g.teacher)}</td><td>${ss.length}</td><td>${f1(m)}</td><td class="${m-m1<-.2?'dn':m-m1>.2?'up':''}">${m-m1>0?'+':''}${f1(m-m1)}</td><td>${Math.round(q(qq)*100)}%</td><td>${Math.round(ss.reduce((s,x)=>s+hwPct(x,g),0)/ss.length*100)}%</td></tr>`}).join('');
 return `<div class="sp"><h2 style="margin:0">Школа сегодня · пт, 18 декабря</h2><select data-sel="dsub" class="right">${SUBJ.map(([k,v])=>`<option value="${k}" ${k===sub?'selected':''}>${v}</option>`).join('')}</select></div>
 <div class="grid g4" style="margin:12px 0"><div class="kpi"><b>${f1(mean(a2))}</b><span>средний балл, ${SUBJN[sub].toLowerCase()} <span class="${mean(a2)-mean(a1)<0?'dn':'up'}">(${mean(a2)-mean(a1)>0?'+':''}${f1(mean(a2)-mean(a1))} к I четв.)</span></span></div><div class="kpi"><b>${Math.round(q(a2)*100)}%</b><span>качество знаний (4 и 5)</span></div><div class="kpi"><b>${Math.round(ok(a2)*100)}%</b><span>успеваемость (без двоек)</span></div><div class="kpi"><b>${Math.round(present/all.length*100)}%</b><span>на занятиях сегодня (${present} из ${all.length})</span></div><div class="kpi"><b>${Math.round(hw*100)}%</b><span>домашних заданий сдано</span></div></div>
 <div class="card"><h3>Список внимания <span class="chip">${att.length}</span></h3><p class="small mut">Чей балл падает, растут пропуски, не сдаётся ДЗ. Нажмите на ученика.</p>
 ${att.slice(0,8).map(x=>`<div class="sp" style="padding:8px 0;border-top:1px solid var(--sep)"><a href="#" data-act="stud" data-id="${x.st.id}"><b>${esc(x.st.name)}</b></a><span class="chip">${esc(x.g.label)}</span><span class="small mut">${esc(x.why.join(' · '))}</span><span class="right ${x.d<0?'dn':''}">${x.d?((x.d>0?'+':'')+f1(x.d)):''}</span></div>`).join('')||'<span class="mut">Все в норме</span>'}</div>
 <div id="sc">${S.card?studCard(S.card):''}</div>
 <div class="card"><h3>По ${S.scale==='school'?'классам':'группам'}</h3><div class="scroll" style="max-height:340px"><table><thead><tr><th>${S.scale==='school'?'Класс':'Группа'}</th><th>Учитель</th><th>Учеников</th><th>Средн.</th><th>Δ к I четв.</th><th>Качество</th><th>ДЗ</th></tr></thead><tbody>${grows}</tbody></table></div></div>`},
'dir.vis'(){const v=S.vis;const opt=(k,t,d)=>`<label class="opt"><input type="radio" name="vm" value="${k}" ${v.mode===k?'checked':''}><span><b>${t}</b><br><span class="small mut">${d}</span></span></label>`;
 const {g,st}=stG(S.stu);
 return `<h2>Как показывать успехи?</h2><p class="mut">Школа вправе выбрать. Одни считают, что открытый рейтинг мотивирует, другие — что видимость двоек стыдит. Система поддерживает оба подхода; выбор за вами. Справа — что увидит ученик.</p>
 <div class="grid g2"><div>${opt('own','Только свой прогресс','Ученик видит свой путь: балл, рост, цели. Чужих оценок нет.')}${opt('group','Рейтинг группы','Топ группы по оценкам и по старанию; своё место.')}${opt('school_best','Рейтинг школы: топ лучших','Публично чествуем лучших; худших не показываем.')}${opt('school_both','Рейтинг школы: лучшие и самые низкие','Максимальная открытость; риск стыда у слабых учеников.')}
 <label class="opt"><input type="checkbox" data-opt="pseudo" ${v.pseudo?'checked':''}><span><b>Показывать без имён (псевдонимы)</b><br><span class="small mut">Ученик видит своё место, чужие — как «Колибри 12».</span></span></label>
 <label class="opt"><input type="checkbox" data-opt="journal" ${v.journal?'checked':''}><span><b>Журнал группы открыт участникам группы</b><br><span class="small mut">Каждый видит оценки всех в своей группе.</span></span></label>
 <div class="card small" style="background:var(--tint)"><b>За и против.</b> Открытость: прозрачно, соревновательно, «двойка видна — значит, её хочется исправить». Закрытость: меньше стресса, но слабым не видно ориентира. Компромисс: рейтинг по старанию, а не по оценкам; псевдонимы; «зона внимания» только классному руководителю. Выбор можно менять в любой момент.</div></div>
 <div><div class="sp small"><span>Показать как у:</span>${stuSel(S.stu,'stu')}<button class="btn sec" data-act="stuset" data-id="g0s0">Мадина (балл падает)</button><button class="btn sec" data-act="stuset" data-id="g0s1">Азиз (растёт)</button></div><div style="margin-top:10px">${ratingHTML(st,g,v)}</div></div></div>`},
'dir.rate'(){const all=scoreList('rus');const ps=S.vis.pseudo;const s=[...all].sort((x,y)=>y.a-x.a);
 const tbl=(l,key)=>`<table><tbody>${l.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(ps?x.st.pseudo:x.st.name)}</td><td class="mut small">${esc(x.g.label)}</td><td>${key==='a'?f1(x.a):Math.round(x.e*100)+'%'}</td></tr>`).join('')}</tbody></table>`;
 return `<h2>Рейтинги ${S.scale==='school'?'школы':S.scale==='center'?'центра':'групп'} (видны директору)</h2><p class="mut small">Ученики видят только то, что включено во вкладке «Как показывать успехи?».</p>
 <div class="grid g2"><div class="card"><h3>Топ-10 по оценкам</h3>${tbl(s.slice(0,10),'a')}</div><div class="card"><h3>Зона внимания: 10 самых низких</h3>${tbl(s.slice(-10).reverse(),'a')}</div><div class="card"><h3>Топ-10 по старанию</h3>${tbl([...all].sort((x,y)=>y.e-x.e).slice(0,10),'e')}</div></div>`},
'dir.safe'(){const n=GR.reduce((s,g)=>s+g.size,0);const lg=[['08:12','Директор','вход','ноутбук в школе'],['08:31','Л. Р. Каримова','вход','телефон'],['08:47','Л. Р. Каримова','журнал: оценка ставит','Группа Б, диктант'],['09:05','Родитель','вход','телефон, дом'],['09:20','Е. С. Лим','журнал: оценка изменена','4 → 5, комментарий'],['09:41','Система','резервная копия','на второй сервер'],['10:02','Ученик','ДЗ сдано','тренажёр'],['10:15','Неизвестный','вход отклонён','3 неверных пароля']];
 return `<h2>Данные и безопасность</h2><div class="grid g2">
 <div class="card"><h3>Где хранятся данные</h3><p>Основной сервер — <b>в здании школы</b>, в защищённом помещении. Резервная копия — второй сервер (дома у администратора), <b>шифруется до отправки</b>. Данные детей не покидают страну.</p><div class="sp"><span class="chip ok">диск зашифрован</span><span class="chip ok">HTTPS</span><span class="chip ok">пароли — только хеши</span></div></div>
 <div class="card"><h3>Резервные копии</h3><p>Последняя: <b>18.12 · 03:00</b>, 412 МБ, проверена. Тест восстановления: 12.12 ✓. Хранится 30 дней.</p></div>
 <div class="card"><h3>Согласия родителей</h3><div class="bar"><i style="width:97%"></i></div><p class="small">${Math.round(n*.97)} из ${n} получено. <span class="mut">Без согласия — только имя и класс.</span></p><div class="sp"><button class="btn sec" data-act="t" data-m="Выгрузка данных ребёнка: файл JSON с оценками, посещаемостью и сообщениями.">Выгрузить данные ребёнка</button><button class="btn sec" data-act="t" data-m="Удаление: данные ребёнка удаляются в течение 30 дней, копии — в следующем цикле.">Удалить</button></div></div>
 <div class="card"><h3>Что будет без интернета</h3><p>Сайт работает в локальной сети школы: журнал и ДЗ открываются с телефонов в школьном Wi-Fi. Когда интернет вернётся, родители увидят всё. Свет отключили — ИБП держит сервер ~ 30 минут и корректно выключает его.</p></div>
 <div class="card" style="grid-column:1/-1"><h3>Журнал действий (кто и что менял)</h3><div class="scroll"><table><tbody>${lg.map(r=>`<tr><td>${r[0]}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="mut small">${esc(r[3])}</td></tr>`).join('')}</tbody></table></div><p class="small mut">Любое изменение оценки сохраняется: кто, когда, что было. Откатить можно.</p></div></div>`},
'dir.kund'(){const g=gById(S.att),q=S.kq;const rows=students(g).map((st,i)=>[i+1,st.name,...SUBJ.map(([k])=>{const f=fin(avg(st,g,k,q));return f==null?'':f})]);
 return `<h2>Выгрузка для Kundalik</h2><p class="mut">Natija не заменяет официальный журнал, а помогает его вести. Итоговые оценки четверти — одной таблицей: вставьте в Kundalik или загрузите в Excel.</p>
 <div class="sp">${grpSel(g.id,'att')}<select data-sel="kq">${[1,2].map(x=>`<option value="${x}" ${q===x?'selected':''}>${QN[x]}</option>`).join('')}</select><button class="btn" data-act="csv">Скачать CSV</button><button class="btn sec" data-act="tsv">Копировать таблицу</button></div>
 <div class="card scroll" style="margin-top:12px"><table><thead><tr><th>№</th><th>ФИО</th>${SUBJ.map(s=>`<th>${s[1]}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td>${i>1&&c?gcell(c):c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`},
'tea.jour'(){const g=gById(S.grp),subj=S.subj,q=S.qtr;
 return `<div class="sp"><h2 style="margin:0">Журнал</h2>${grpSel(g.id,'grp')}<select data-sel="subj">${SUBJ.map(([k,v])=>`<option value="${k}" ${k===subj?'selected':''}>${v}</option>`).join('')}</select><select data-sel="qtr">${[1,2].map(x=>`<option value="${x}" ${q===x?'selected':''}>${QN[x]}</option>`).join('')}</select><button class="btn right" data-act="addw">+ Работа сегодня</button></div>
 <p class="small mut">Нажмите на оценку: 5 → 4 → 3 → 2 → н → пусто. Итог четверти пересчитывается. ${subj==='rus'?'Темы — из плана по учебнику (наведите на дату).':'Другие предметы — для примера.'}</p>
 <div class="card">${journalTable(g,subj,q,false)}</div><div id="sc">${S.card?studCard(S.card):''}</div>`},
'tea.hw'(){const g=gById(S.grp),L=hwList(g).slice().reverse();const ch=S.hch||'prichastie',u=UCH[ch],l=S.hl||1;const picked=S.hn!=null?S.hn:numsLabel(pickNums(ch,l,'p'+(S.hs||0),4));
 const ss=students(g);
 return `<div class="sp"><h2 style="margin:0">Домашка из учебника</h2>${grpSel(g.id,'grp')}</div>
 <div class="card"><h3>Задать новое</h3><div class="grid g2"><div class="sp"><label>Глава<br><select data-sel="hch" style="max-width:100%">${CHSEQ.map(c=>`<option value="${c}" ${c===ch?'selected':''}>${esc(UCH[c].t)}</option>`).join('')}</select></label>
 <label>Урок<br><select data-sel="hl" style="max-width:100%">${u.les.map(([n,t])=>`<option value="${n}" ${n===l?'selected':''}>${n}. ${esc(t)}</option>`).join('')}</select></label></div>
 <div class="sp"><label>Упражнения (номера)<br><input type="text" id="hn" value="${esc(picked)}" size="14"></label><button class="btn sec" data-act="pick">Подобрать упражнения</button><label>Срок<br><input type="date" id="hd" value="${addDays(TODAY,3)}"></label><label><input type="checkbox" id="ht"> + тест главы</label><button class="btn" data-act="giveHw">Задать группе</button></div></div></div>
 <div id="tgp"></div>
 <div class="card"><h3>Выдано (последние)</h3><div class="scroll"><table><thead><tr><th>Дата</th><th>Тема</th><th>Упражнения</th><th>Срок</th><th>Сдали</th></tr></thead><tbody>${L.slice(0,9).map(h=>{const d=ss.filter(s=>hwDone(h,s)).length,no=ss.filter(s=>!hwDone(h,s)&&rng(h.id+s.id)()<.6);return `<tr><td>${fds(h.date)}</td><td>${hwT(h)}</td><td>${h.nums.length?`<a href="${hwLink(h)}" target="_blank">${numsLabel(h.nums)}</a>`:'—'}${h.test?' + тест':''}</td><td>${fds(h.due)}</td><td><div class="bar" style="width:90px"><i style="width:${d/ss.length*100}%"></i></div><span class="small">${d} из ${ss.length}</span>${no.length?`<details class="small"><summary>не открывали (${no.length})</summary>${no.map(s=>esc(s.name)).join(', ')}</details>`:''}</td></tr>`}).join('')}</tbody></table></div></div>`},
'tea.ktp'(){const g=gById(S.grp),h=S.hours,days=h===2?[2,4]:h===4?[1,2,4,5]:[1,3,5];
 const past=slotsOf(g).map((d,i)=>({d,i})).filter(x=>x.d<=TODAY);const fut=slotDates(days,'2026-12-21','2027-05-25');
 const n0=past.length;const rows=[];past.slice(-4).forEach(x=>rows.push({d:x.d,p:planAt(g,x.i),past:1}));fut.slice(0,28).forEach((d,j)=>rows.push({d,p:planAt(g,n0+j),past:0}));
 return `<div class="sp"><h2 style="margin:0">Календарно-тематический план</h2>${grpSel(g.id,'grp')}<label class="small">Часов в неделю <select data-sel="hours">${[2,3,4].map(x=>`<option ${x===h?'selected':''}>${x}</option>`).join('')}</select></label></div>
 <p class="small mut">План собирается автоматически из структуры учебника: темы уроков и упражнения подставлены. ${fut.length>=100?'':''}Учитель может править. Сегодня — урок №${n0}. Год заканчивается на теме «${esc(planAt(g,n0+fut.length-1).title)}».</p>
 <div class="card scroll"><table><thead><tr><th>Дата</th><th>Тема урока</th><th>Глава</th><th>Задание</th></tr></thead><tbody>${rows.map(r=>{const nm=r.p.ch?pickNums(r.p.ch,r.p.l,g.id+r.d,3):[];return `<tr style="${r.past?'opacity:.6':''}"><td>${fd(r.d)} ${['вс','пн','вт','ср','чт','пт','сб'][dow(r.d)]}</td><td>${esc(r.p.title)}</td><td class="small mut">${r.p.ch?esc(chT(r.p.ch)):'—'}</td><td class="small">${nm.length?`<a href="../#ex-${r.p.ch}-${runs(nm).join(',')}" target="_blank">упр. ${numsLabel(nm)}</a>`:r.p.type?esc(r.p.type):''}</td></tr>`}).join('')}</tbody></table></div>`},
'tea.mat'(){const g=gById(S.grp);const mats=S.mats||['prichastie','deeprich'];
 return `<div class="sp"><h2 style="margin:0">Материалы</h2>${grpSel(g.id,'grp')}</div>
 <div class="card"><h3>Прикреплено к ${esc(g.label)}</h3>${mats.map(c=>`<div class="sp" style="padding:6px 0;border-top:1px solid var(--sep)"><b>Глава «${esc(chT(c))}»</b><span class="chip">учебник</span><a class="right" href="../#ch-${c}" target="_blank">Открыть</a></div>`).join('')}
 <div class="sp" style="padding:6px 0;border-top:1px solid var(--sep)"><b>Памятка: причастный оборот</b><span class="chip">файл PDF</span><span class="right mut small">пример</span></div>
 <div class="sp" style="margin-top:12px"><select data-sel="mat">${CHSEQ.map(c=>`<option value="${c}">${esc(UCH[c].t)}</option>`).join('')}</select><button class="btn" data-act="addmat">Прикрепить главу</button><button class="btn sec" data-act="t" data-m="В рабочей версии: загрузка своих файлов (PDF, фото).">Загрузить файл</button></div></div>`},
'tea.rep'(){const g=gById(S.grp),ss=students(g);const ch=['prichastie','deeprich','nn'];
 const tp=ch.map(c=>{const a=[];ss.forEach(st=>worksOf(g,'rus').forEach((w,i)=>{if(w.ch===c){const v=cell(st,g,'rus',i);if(typeof v==='number')a.push(v)}}));return [c,mean(a)]}).filter(x=>x[1]!=null);
 const at=attention(g,'rus').slice(0,5);
 return `<div class="sp"><h2 style="margin:0">Отчёт по группе</h2>${grpSel(g.id,'grp')}</div>
 <div class="grid g2"><div class="card"><h3>Где проседают (по оценкам и тренажёру)</h3>${tp.map(([c,m])=>`<div style="margin:8px 0"><div class="sp"><b>${esc(chT(c))}</b><span class="right small">${f1(m)}</span></div><div class="bar"><i style="width:${(m-2)/3*100}%;background:${m<3.4?'var(--g2)':'var(--acc2)'}"></i></div></div>`).join('')}<p class="small mut">Тренажёр показывает, на каком шаге ошибаются чаще: есть данные об ошибках по орфограммам.</p></div>
 <div class="card"><h3>Кому помочь</h3>${at.map(x=>`<div style="padding:6px 0;border-top:1px solid var(--sep)"><a href="#" data-act="stud" data-id="${x.st.id}"><b>${esc(x.st.name)}</b></a><br><span class="small mut">${esc(x.why.join(' · '))}</span></div>`).join('')||'Все в норме'}</div></div><div id="sc">${S.card?studCard(S.card):''}</div>`},
'stu.today'(){const {g,st}=stG(S.stu);const H=hwList(g).filter(h=>h.due>=TODAY).sort((a,b)=>a.due<b.due?-1:1);const ser=nums(st,g,'rus').slice(-12);const last=[];worksOf(g,'rus').forEach((w,i)=>{const v=cell(st,g,'rus',i);if(typeof v==='number')last.push([w,v])});
 return `<div class="sp"><h2 style="margin:0">Привет, ${esc(st.first)}!</h2><span class="right small">Показать как у: ${stuSel(S.stu,'stu')}</span></div>
 <div class="card"><h3>Домашка на ближайшие дни</h3>${H.map(h=>{const d=hwDone(h,st);return `<div class="sp" style="padding:8px 0;border-top:1px solid var(--sep)"><input type="checkbox" data-act="tgl" data-k="${h.id}|${st.id}" ${d?'checked':''}><div><b>${esc(h.topic)}</b> <span class="small mut">(${esc(chT(h.ch))})</span><br><span class="small mut">${h.nums.length?'Упражнения '+numsLabel(h.nums):'Прочитать тему'}${h.test?' + тест':''} · до ${fd(h.due)}</span></div>${h.ch?`<a class="btn right" href="${hwLink(h)}" target="_blank">Открыть в учебнике</a>`:''}</div>`}).join('')||'<span class="mut">Домашки нет</span>'}</div>
 <div class="grid g2"><div class="card"><h3>Последние оценки</h3>${last.slice(-6).reverse().map(([w,v])=>`<div class="sp" style="padding:4px 0">${gcell(v)}<span>${esc(w.type)} · ${esc(w.title)}</span><span class="right small mut">${fds(w.date)}</span></div>`).join('')}</div>
 <div class="card"><h3>Динамика</h3>${spark(ser,260,60)}<p class="small mut">Средний балл за II четверть: <b>${f1(avg(st,g,'rus',2))}</b></p></div></div>`},
'stu.grades'(){const {g,st}=stG(S.stu);
 return `<div class="sp"><h2 style="margin:0">Мои оценки</h2><span class="right small">${stuSel(S.stu,'stu')}</span></div><div class="card scroll"><table><thead><tr><th>Предмет</th><th>I чт.</th><th>II чт.</th><th>Последние</th></tr></thead><tbody>${SUBJ.map(([k,v])=>{const n=nums(st,g,k).slice(-8);return `<tr><td>${v}</td><td>${f1(avg(st,g,k,1))}</td><td><b>${f1(avg(st,g,k,2))}</b></td><td>${n.map(x=>gcell(x)).join(' ')}</td></tr>`}).join('')}</tbody></table></div>`},
'stu.rank'(){const {g,st}=stG(S.stu);return `<div class="sp"><h2 style="margin:0">Рейтинг</h2><span class="right small">${stuSel(S.stu,'stu')}</span></div><p class="small mut">Режим выбирает школа (сейчас: «${{own:'только свой прогресс',group:'рейтинг группы',school_best:'топ лучших школы',school_both:'лучшие и самые низкие'}[S.vis.mode]}»).</p>`+ratingHTML(st,g,S.vis)},
'par.child'(){const {g,st}=stG(S.kid);const L=[];worksOf(g,'rus').forEach((w,i)=>{const v=cell(st,g,'rus',i);if(v!=null)L.push([w,v])});const a1=avg(st,g,'rus',1),a2=avg(st,g,'rus',2);const H=hwList(g).filter(h=>h.due>=addDays(TODAY,-3));const miss=lastN(st,g,8),al=attention(g,'rus').find(x=>x.st.id===st.id);
 return `<div class="sp"><h2 style="margin:0">${esc(st.name)}</h2><span class="right small">Мой ребёнок: ${stuSel(S.kid,'kid')}</span></div>
 <div class="grid g4" style="margin:12px 0"><div class="kpi"><b>${f1(a2)}</b><span>русский, II четверть (${f1(a1)} в I)</span></div><div class="kpi"><b>${Math.round(attPct(st,g)*100)}%</b><span>посещаемость</span></div><div class="kpi"><b>${Math.round(hwPct(st,g)*100)}%</b><span>ДЗ сдано</span></div><div class="kpi"><b>${miss} из 8</b><span>пропуски недавно</span></div></div>
 ${al?`<div class="card" style="border-color:var(--g3)"><b>Сообщение учителя (Л. Р. Каримова):</b> «${esc(st.first)} ${al.d<-.4?'стала хуже справляться с причастиями и пропустила несколько занятий. Давайте обсудим: предлагаю дополнительные упражнения (глава «Причастие», урок 4).':'нуждается в поддержке по ДЗ.'}»</div>`:''}
 <div class="grid g2"><div class="card"><h3>Последние оценки</h3>${L.slice(-7).reverse().map(([w,v])=>`<div class="sp" style="padding:4px 0">${gcell(v)}<span>${esc(w.type)} · ${esc(w.title)}</span><span class="right small mut">${fds(w.date)}</span></div>`).join('')}</div>
 <div class="card"><h3>Домашнее задание</h3>${H.map(h=>`<div style="padding:5px 0;border-top:1px solid var(--sep)"><b>${esc(h.topic)}</b><br><span class="small mut">${h.nums.length?'Упр. '+numsLabel(h.nums):'—'} · до ${fd(h.due)} · ${hwDone(h,st)?'<span class="up">сдано</span>':'не сдано'}</span></div>`).join('')}</div></div>
 <div class="card small"><h3>Какие данные о ребёнке хранятся</h3>Имя, группа, оценки, посещаемость, результаты тренажёра. Без паспортных данных, адресов и фото. <a href="#" data-act="t" data-m="Файл с данными ребёнка будет создан и отправлен вам.">Скачать данные</a> · <a href="#" data-act="t" data-m="Запрос на удаление данных отправлен администратору.">Запросить удаление</a>.</div>`},
'par.tg'(){const {g,st}=stG(S.kid);const ms=[];worksOf(g,'rus').forEach((w,i)=>{const v=cell(st,g,'rus',i);if(typeof v==='number'&&w.type!=='ответ')ms.push([w,v])});const mes=ms.slice(-3);
 const H=hwList(g).slice(-3);
 return `<div class="sp"><h2 style="margin:0">Telegram</h2><span class="right small">${stuSel(S.kid,'kid')}</span></div><p class="mut small">Система + бот: личные оценки — только в личном чате; в общем канале группы — ДЗ и объявления, без оценок.</p>
 <div class="grid g2"><div class="card"><h3>Личный чат с ботом (родитель)</h3><div class="grid">${mes.map(([w,v])=>`<div class="tg">${v>=4?'🟢':v===3?'🟡':'🔴'} <b>${esc(st.name)}</b>: ${esc(w.type)} — <b>${v}</b><br><span class="small">Русский язык · ${fds(w.date)} · ${esc(w.title)}</span></div>`).join('')}<div class="tg">📚 ДЗ: ${esc(H[H.length-1].topic)}${H[H.length-1].nums.length?', упр. '+numsLabel(H[H.length-1].nums):''}, до ${fds(H[H.length-1].due)}</div></div></div>
 <div class="card"><h3>Общий канал группы (все видят)</h3><div class="grid"><div class="tg">📣 <b>Объявление:</b> в пятницу контрольная по теме «${esc(chT(planAt(g,slotsOf(g).filter(d=>d<=TODAY).length+2).ch||'prichastie'))}»</div>${H.map(h=>`<div class="tg">📚 ДЗ на ${fds(h.due)}: ${esc(h.topic)}${h.nums.length?', упр. '+numsLabel(h.nums):''}</div>`).join('')}</div><p class="small mut">Оценок и имён нет.</p></div></div>`}};

// ═══ Личный режим (по умолчанию): «Сегодня», «Мои группы», «Люди», карточка. Данные — личное хранилище на ядре (crm/schedule/attendance), тот же seed.
// Модули funnel/billing/access/notify/multiorg выключены по умолчанию (S.mod) и включаются в «Настройках».
const MODS=NT.modules.NAMES;
const MODDESC={funnel:'Лиды и стадии: лид → пробное → ученик → пауза → выбыл; вкладка «Воронка».',billing:'Абонементы, оплаты, долги; в карточке — платежи, в «Людях» — долги.',access:'Права по ролям (ученик — себя, родитель — своих детей, учитель — свои группы, финансы — владельцу).',notify:'Очередь сообщений родителям (ru/uz) с предпросмотром; реальной отправки нет.',multiorg:'Переключатель масштаба («Репетиторский центр», «Школа») и все группы.'};
const myGroups=()=>GR.slice(0,2);
const PSC={};
const PHONE=k=>'+998 9'+(hs(k)%10)+' '+String(100+hs(k+'a')%900)+'-'+String(10+hs(k+'b')%90)+'-'+String(10+hs(k+'c')%90);
function pstore(){const key=S.scale;if(PSC[key])return PSC[key];
 let n=0;const store=NT.createStore({adapter:NT.adapters.memory(),now:()=>new Date(Date.UTC(2026,10,30,8,0,0)+(n++)*1000).toISOString()});const A='seed';
 const gs=myGroups();store.add('orgs',{id:'main',name:'Мои группы'},A);store.add('subjects',{id:'rus',name:'Русский язык'},A);
 store.add('people',{id:'me',name:'Вы (учитель)',roles:[{role:'teacher'},{role:'owner'}]},A);
 gs.forEach(g=>{const ss=students(g);ss.forEach(st=>store.add('people',{id:st.id,name:st.name,roles:[{role:'student',groupId:g.id}]},A));
  store.add('groups',{id:g.id,name:g.label,grade:9,teacherId:'me',days:[1,3,5],studentIds:ss.map(s=>s.id)},A);
  [1,3,5].forEach(d=>{const start=g.gi===0?'09:00':'10:30',end=g.gi===0?'10:00':'11:30';const sl=NT.schedule.addSlot(store,{groupId:g.id,dow:d,start,end,teacherId:'me',room:'1'},A);NT.schedule.generateLessons(store,sl.id,'2026-12-01','2026-12-31',A)})});
 const CR=NT.crm;
 gs.forEach(g=>students(g).forEach(st=>{const sc=CR.ensureStudentContact(store,st.id,A);const sn=st.name.split(' ')[1];const mom=(st.sex==='f'||!/(ов|ев|ин)$/.test(sn)?sn:fem(sn));
  const pn=['Гулнора','Дилором','Шахло','Нигина','Ольга','Елена','Мунира','Зухра','Лола','Мехри'][hs(st.id+'m')%10]+' '+mom;
  const pc=CR.addContact(store,{name:pn,phone:PHONE(st.id),telegram:'',tags:['родитель'],stage:null},A);CR.addLink(store,pc.id,'parent_of',sc.id,A);
  CR.updateContact(store,sc.id,{phone:PHONE(st.id+'s')},A);
  // история общения: у ≈ 35 % — давно ничего (пора позвонить), у остальных звонок/сообщение в декабре
  const r=rng('ev'+st.id);if(r()>.35){const d=2+Math.floor(r()*14);const txts=['Позвонила маме: договорились о ДЗ','Написал в Telegram: напомнил о контрольной','Мама сообщила, что ребёнок болел','Обсудили оценки: просит больше упражнений'];{const ty=r()<.5?'call':'message',tx=txts[Math.floor(r()*4)],at='2026-12-'+String(d).padStart(2,'0')+'T10:00:00Z';CR.logEvent(store,pc.id,ty,tx,A,{at});CR.logEvent(store,sc.id,ty,tx+' ('+pn.split(' ')[0]+')',A,{at})}}
  if(r()>.6)CR.logEvent(store,sc.id,'note',['Хорошо читает вслух, пишет с ошибками в безударных','Нужна помощь с запятыми при причастных оборотах','Быстро решает, но торопится — внимательнее с условием','Стесняется отвечать у доски'][Math.floor(r()*4)],A,{at:'2026-12-0'+(2+Math.floor(r()*7))+'T11:00:00Z'});
  const dl=CR.addDeal(store,{contactId:sc.id,title:'Абонемент, декабрь',amount:g.gi===0?600000:800000,from:'2026-12-01',to:'2026-12-31'},A);const q=r();
  if(q<.65)CR.addPayment(store,{dealId:dl.id,date:'2026-12-0'+(1+Math.floor(r()*5)),amount:dl.amount,method:['cash','card','payme'][Math.floor(r()*3)]},A);else if(q<.85)CR.addPayment(store,{dealId:dl.id,date:'2026-12-10',amount:dl.amount/2,method:'transfer'},A)}));
 // посещаемость до сегодняшнего дня (сегодняшние занятия — не отмечены; по модели демо пропуски совпадают с журналом)
 store.list('lessons').forEach(l=>{if(l.date>=TODAY)return;const g=gById(l.groupId);students(g).forEach(st=>{const a=absent(st,l.date);NT.attendance.mark(store,{lessonId:l.id,studentId:st.id,status:a?'absent':'present'},A,{feed:a})})});
 // задачи: по ученикам из «списка внимания», по группам
 gs.forEach(g=>{attention(g,'rus').slice(0,3).forEach((x,i)=>{const sc=CR.contactForPerson(store.state,x.st.id);const par=CR.parentsOf(store.state,sc.id)[0];
   CR.addTask(store,{contactId:sc.id,title:'Написать родителю ('+(par?par.name:'—')+'): '+x.why[0],due:i===0?'2026-12-17':TODAY,assignee:'me'},A);
   CR.logEvent(store,sc.id,'note','Обратить внимание: '+x.why.join('; '),A,{at:'2026-12-14T12:00:00Z'})});
  CR.addTask(store,{title:'Проверить ДЗ группы «'+g.label+'»',due:TODAY,assignee:'me',org:'main'},A)});
 CR.addTask(store,{title:'Подобрать упражнения на понедельник',due:'2026-12-21',assignee:'me'},A);
 // лиды — видны, если включена воронка
 const nL=S.scale==='bs'?5:S.scale==='center'?30:60;const POOL=POOLS[0];
 for(let i=0;i<nL;i++){const r=rng('lead'+i);const sex=r()<.5?'m':'f';const fn=(sex==='m'?POOL.m:POOL.f)[Math.floor(r()*(sex==='m'?POOL.m:POOL.f).length)],sn=POOL.s[Math.floor(r()*POOL.s.length)];
  const c=CR.addContact(store,{name:fn+' '+(sex==='f'?fem(sn):sn),phone:PHONE('l'+i),source:['Рекомендация','Instagram','Telegram','Сайт'][Math.floor(r()*4)],stage:r()<.6?'lead':'trial',tags:['9 класс'],cls:''},A);
  if(r()<.7)CR.logEvent(store,c.id,'call','Первый звонок: интересуется подготовкой к сертификату',A,{at:'2026-12-1'+(Math.floor(r()*8))+'T09:30:00Z'})}
 return PSC[key]=store}
const PS=()=>{const st=pstore();if(JSON.stringify(st.settings().modules)!==JSON.stringify(S.mod)){NT.modules.NAMES&&Object.keys(S.mod).forEach(k=>{if(st.settings().modules[k]!==S.mod[k])NT.modules.set(st,k,S.mod[k],'me')})}return st};
const ST=()=>PS().state;
const CRM=()=>NT.crm;
const EVN=NT.crm.EVENT_NAMES;
const fdt=a=>fd(a.slice(0,10));
const moneyF=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0сум';
const stOfContact=c=>c&&c.personId?student(...c.personId.slice(1).split('s').map(Number)):null;
const gOfContact=c=>{const p=ST().people.find(x=>x.id===c.personId);const gid=p&&p.roles[0].groupId;return gid?gById(gid):null};
function feedHTML(cid,n){const ev=CRM().feed(ST(),cid,{limit:n||12,types:S.mod.billing?null:CRM().EVENT_TYPES.filter(t=>t!=='payment')});return ev.length?ev.map(e=>`<div class="sp" style="padding:5px 0;border-top:1px solid var(--sep);align-items:flex-start"><span class="chip">${EVN[e.type]}</span><span style="flex:1;min-width:150px">${esc(e.text)}</span><span class="small mut">${fdt(e.at)}</span></div>`).join(''):'<span class="mut small">Пока ничего нет.</span>'}
function taskRows(list){return list.map(t=>{const c=t.contactId?ST().contacts.find(x=>x.id===t.contactId):null;const over=t.due<TODAY;
 return `<div class="sp" style="padding:7px 0;border-top:1px solid var(--sep)"><button class="btn sec" style="padding:2px 9px" data-act="taskdone" data-id="${t.id}">Готово</button><span style="flex:1;min-width:150px">${esc(t.title)}${c?` · <a href="#" data-act="pcard" data-id="${c.id}">${esc(c.name)}</a>`:''}</span><span class="chip ${over?'w':''}">${over?'просрочено · ':''}${fd(t.due)}</span></div>`}).join('')||'<span class="mut small">Задач нет.</span>'}
const SNAME={present:'был',absent:'нет',late:'опоздал',excused:'уваж.'};
function lessonBlock(l){const g=gById(l.groupId),ss=students(g);const idx=slotsOf(g).filter(d=>d<l.date).length,p=planAt(g,idx);const nm=p.ch?pickNums(p.ch,p.l,g.id+l.date,3):[];
 const marked=ss.filter(s=>ST().attendance.some(a=>!a.deletedAt&&a.lessonId===l.id&&a.studentId===s.id)).length;const open=S.mark===l.id;
 return `<div class="card" style="margin:0"><div class="sp"><b>${l.start}–${l.end}</b><span class="chip">${esc(g.label)}</span><span class="chip ${marked===ss.length?'ok':''}">отмечено ${marked} из ${ss.length}</span><button class="btn sec right" data-act="mark" data-id="${l.id}" style="padding:3px 10px">${open?'Свернуть':'Отметить'}</button></div>
 <div style="margin:6px 0"><b>${esc(p.title)}</b>${p.ch?` <span class="small mut">(${esc(chT(p.ch))})</span>`:''}</div>
 <div class="small">${nm.length?`ДЗ-кандидаты: <a href="../#ex-${p.ch}-${runs(nm).join(',')}" target="_blank">упр. ${numsLabel(nm)}</a>`:p.type?esc(p.type):''}</div>
 ${open?`<div class="sp" style="margin-top:10px;gap:6px">${ss.map(s=>{const a=ST().attendance.find(x=>!x.deletedAt&&x.lessonId===l.id&&x.studentId===s.id);const v=a?a.status:null;return `<button class="chip" style="cursor:pointer;border:1px solid var(--sep);${v==='absent'?'background:#f8d9d3;color:#8a2b20':v==='present'?'background:#d6ecdf;color:#1f6b40':v?'background:#fbe9b7;color:#6b4a00':''}" data-act="cyc2" data-l="${l.id}" data-s="${s.id}">${esc(s.name.split(' ')[0])}: ${v?SNAME[v]:'—'}</button>`}).join('')}</div><div class="small mut" style="margin-top:6px">Нажмите на имя: был → нет → опоздал → уважительная → был. Пропуск попадёт в историю ученика.</div>`:''}</div>`}

VIEWS['me.today']=function(){const ls=NT.schedule.timetable(ST(),'main',{from:TODAY,to:TODAY});const me=NT.crm.tasks(ST(),'main',{status:'open',assignee:'me'}).filter(t=>t.due<=addDays(TODAY,7));
 const call=NT.crm.whoToCall(ST(),'main',TODAY).filter(x=>x.contact.personId&&(x.why.some(w=>w.kind==='stale'||w.kind==='overdue')||(S.mod.billing&&x.why.some(w=>w.kind==='debt')))).slice(0,6);
 return `<div class="sp"><h2 style="margin:0">Сегодня · пт, 18 декабря</h2></div>
 <h3 style="margin-top:12px">Занятия</h3><div class="grid g2">${ls.map(lessonBlock).join('')||'<div class="card mut">Сегодня занятий нет.</div>'}</div>
 <div class="card" style="margin-top:14px"><h3>Мои задачи <span class="chip">${me.length}</span></h3>${taskRows(me)}
 <div class="sp" style="margin-top:10px"><input type="text" id="tnew" placeholder="Новая задача" style="flex:1;min-width:150px"><input type="date" id="tdue" value="${addDays(TODAY,1)}"><button class="btn" data-act="taskadd">Добавить</button></div></div>
 <div class="card"><h3>Кому пора напомнить или перезвонить <span class="chip">${call.length}</span></h3><p class="small mut">Давно не было разговора с родителем, просроченная задача${S.mod.billing?', долг':''}.</p>
 ${call.map(x=>{const c=x.contact,par=NT.crm.parentsOf(ST(),c.id)[0];return `<div class="sp" style="padding:7px 0;border-top:1px solid var(--sep)"><a href="#" data-act="pcard" data-id="${c.id}"><b>${esc(c.name)}</b></a><span class="chip">${esc(c.cls)}</span><span class="small mut" style="flex:1;min-width:140px">${par?esc(par.name)+' · '+esc(par.phone):''}</span>${x.why.filter(w=>w.kind!=='debt'||S.mod.billing).map(w=>`<span class="chip w">${w.kind==='stale'?(w.never?'не общались':w.days+' дн. без связи'):w.kind==='overdue'?'просрочено: '+w.count:'долг '+moneyF(w.amount)}</span>`).join('')}${par?`<button class="btn sec" style="padding:2px 9px" data-act="callnow" data-id="${par.id}">Записать звонок</button>`:''}</div>`}).join('')||'<span class="mut small">Всем недавно писали.</span>'}</div>`};

function grpStats(g){const ss=students(g);const a=mean(ss.map(s=>avg(s,g,'rus',2)).filter(v=>v!=null));const att=mean(ss.map(s=>NT.attendance.stats(ST(),s.id,{groupId:g.id}).pct).filter(v=>v!=null));return{n:ss.length,a,att}}
VIEWS['me.groups']=function(){if(S.pgrp&&myGroups().some(g=>g.id===S.pgrp))return groupDetail(gById(S.pgrp));
 return `<h2>Мои группы</h2><div class="grid g2">${myGroups().map(g=>{const s=grpStats(g);const nx=NT.schedule.timetable(ST(),'main',{groupId:g.id,from:TODAY}).slice(0,1)[0];
 return `<div class="card" style="margin:0"><div class="sp"><h3 style="margin:0">${esc(g.label)}</h3><span class="chip">${g.gi===0?'слабее':'сильнее'}</span></div>
 <div class="grid g4" style="margin:10px 0"><div class="kpi"><b>${s.n}</b><span>учеников</span></div><div class="kpi"><b>${f1(s.a)}</b><span>средний, II четверть</span></div><div class="kpi"><b>${s.att==null?'—':Math.round(s.att*100)+'%'}</b><span>посещаемость</span></div></div>
 <div class="small mut">Пн · Ср · Пт, ${g.gi===0?'09:00–10:00':'10:30–11:30'}${nx?' · ближайшее: '+fd(nx.date):''}</div><div class="sp" style="margin-top:10px"><button class="btn" data-act="pgrp" data-id="${g.id}">Открыть группу</button></div></div>`}).join('')}</div>`};
function groupDetail(g){const ss=students(g);const idx=slotsOf(g).filter(d=>d<=TODAY).length;const plan=[0,1,2,3,4].map(j=>planAt(g,idx+j));const H=hwList(g).slice().reverse().slice(0,3);const al=attention(g,'rus').map(x=>x.st.id);
 return `<div class="sp"><button class="btn sec" data-act="pgrp0">‹ Все группы</button><h2 style="margin:0">${esc(g.label)}</h2><span class="chip">Пн · Ср · Пт, ${g.gi===0?'09:00':'10:30'}</span></div>
 <div class="card" style="margin-top:12px"><h3>Ученики</h3><div class="scroll" style="max-height:360px"><table><thead><tr><th>Ученик</th><th>Балл</th><th>Посещ.</th><th>ДЗ</th><th></th></tr></thead><tbody>${ss.map(s=>{const c=NT.crm.contactForPerson(ST(),s.id),a=avg(s,g,'rus',2),at=NT.attendance.stats(ST(),s.id,{groupId:g.id}).pct;
 return `<tr><td><a href="#" data-act="pcard" data-id="${c.id}">${esc(s.name)}</a></td><td>${f1(a)}</td><td>${at==null?'—':Math.round(at*100)+'%'}</td><td>${Math.round(hwPct(s,g)*100)}%</td><td>${al.includes(s.id)?'<span class="chip w">внимание</span>':''}</td></tr>`}).join('')}</tbody></table></div></div>
 <div class="grid g2"><div class="card"><h3>План и темы</h3>${plan.map((p,j)=>{const nm=p.ch?pickNums(p.ch,p.l,g.id+'plan'+j,3):[];return `<div style="padding:6px 0;border-top:1px solid var(--sep)"><b>${esc(p.title)}</b><br><span class="small mut">${p.ch?esc(chT(p.ch))+' · ':''}${nm.length?`<a href="../#ex-${p.ch}-${runs(nm).join(',')}" target="_blank">упр. ${numsLabel(nm)}</a>`:p.type||''}</span></div>`}).join('')}</div>
 <div class="card"><h3>Домашка из учебника</h3>${H.map(h=>`<div style="padding:6px 0;border-top:1px solid var(--sep)"><b>${hwT(h)}</b><br><span class="small mut">${h.nums.length?`<a href="${hwLink(h)}" target="_blank">упр. ${numsLabel(h.nums)}</a>`:'прочитать тему'} · до ${fd(h.due)}</span></div>`).join('')}
 <div class="sp" style="margin-top:10px"><button class="btn sec" data-act="goto" data-tab="hw" data-g="${g.id}">Задать ДЗ</button><button class="btn sec" data-act="goto" data-tab="jour" data-g="${g.id}">Журнал оценок</button><button class="btn sec" data-act="goto" data-tab="ktp" data-g="${g.id}">План (КТП)</button></div></div></div>`}

function peopleList(opts){opts=opts||{};const st=ST(),f=S.pf||'all',q=S.pq||'';const flt={q};
 let list=NT.crm.search(st,'main',flt,TODAY).filter(c=>c.type==='person');
 if(!S.mod.funnel&&!opts.all)list=list.filter(c=>c.stage!=='lead'&&c.stage!=='trial');
 if(f==='students')list=list.filter(c=>c.personId);else if(f==='parents')list=list.filter(c=>c.tags.includes('родитель'));else if(f!=='all'&&f[0]==='g')list=list.filter(c=>c.personId&&c.cls===gById(f).label);else if(f.indexOf('st:')===0)list=list.filter(c=>c.stage===f.slice(3));
 const stages=NT.crm.cfg(st).pipeline;
 return `<div class="sp"><input type="text" data-sel="pq" value="${esc(q)}" placeholder="Поиск: имя, телефон" style="flex:1;min-width:160px"><select data-sel="pf"><option value="all">Все</option><option value="students" ${f==='students'?'selected':''}>Ученики</option><option value="parents" ${f==='parents'?'selected':''}>Родители</option>${myGroups().map(g=>`<option value="${g.id}" ${f===g.id?'selected':''}>${esc(g.label)}</option>`).join('')}${S.mod.funnel?stages.map(s=>`<option value="st:${s.id}" ${f==='st:'+s.id?'selected':''}>Стадия: ${esc(s.name)}</option>`).join(''):''}</select></div>
 <div class="small mut" style="margin:6px 0">Найдено: ${list.length}</div>
 <div class="card" style="padding:4px 14px">${list.slice(0,60).map(c=>{const s=NT.crm.summary(st,c,TODAY);const kids=NT.crm.childrenOf(st,c.id);
 return `<div class="sp" style="padding:8px 0;border-top:1px solid var(--sep)"><a href="#" data-act="pcard" data-id="${c.id}"><b>${esc(c.name)}</b></a>${c.cls?`<span class="chip">${esc(c.cls)}</span>`:''}${kids.length?`<span class="chip">родитель: ${esc(kids[0].name.split(' ')[0])}</span>`:''}${S.mod.funnel&&c.stage?`<span class="chip">${esc((stages.find(x=>x.id===c.stage)||{}).name||'')}</span>`:''}${S.mod.billing&&s.debt>0?`<span class="chip w">долг ${moneyF(s.debt)}</span>`:''}${s.overdue?'<span class="chip w">задача просрочена</span>':''}<span class="small mut right">${esc(c.phone||'')}</span></div>`}).join('')||'<span class="mut small">Никого не нашлось.</span>'}${list.length>60?'<div class="small mut" style="padding:8px 0">Показаны первые 60 — уточните поиск.</div>':''}</div>`}
VIEWS['me.people']=function(){return `<h2>Люди</h2><p class="small mut">Ученики и родители: история общения, заметки, задачи. ${S.mod.funnel?'':'Лиды и воронка выключены (Настройки).'}</p>`+peopleList()+`<div id="sc">${S.pcard?contactCard(S.pcard):''}</div>`};

function contactCard(id){const st=ST(),c=st.contacts.find(x=>x.id===id&&!x.deletedAt);if(!c)return '';const sObj=stOfContact(c);const g=c.personId?gOfContact(c):null;const stages=NT.crm.cfg(st).pipeline;
 const parents=NT.crm.parentsOf(st,c.id),kids=NT.crm.childrenOf(st,c.id);const tasks=NT.crm.tasks(st,'main',{status:'open',contactId:c.id});
 let h=`<div class="card"><div class="sp"><h3 style="margin:0">${esc(c.name)}</h3>${c.cls?`<span class="chip">${esc(c.cls)}</span>`:''}${c.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join('')}<button class="btn sec right" data-act="pclose">Закрыть</button></div>
 <div class="small mut" style="margin-top:4px">${esc(c.phone||'нет телефона')}</div>`;
 if(S.mod.funnel&&c.stage!=null)h+=`<div class="sp" style="margin-top:8px"><span class="small">Стадия:</span><select data-sel="cstage" data-id="${c.id}">${stages.map(s=>`<option value="${s.id}" ${s.id===c.stage?'selected':''}>${esc(s.name)}</option>`).join('')}</select></div>`;
 if(sObj&&g){const a=avg(sObj,g,'rus',2),a1=avg(sObj,g,'rus',1),at=NT.attendance.stats(st,sObj.id,{groupId:g.id}),al=attention(g,'rus').find(x=>x.st.id===sObj.id),wk=weakTopic(sObj,g);const last=[];worksOf(g,'rus').forEach((w,i)=>{const v=cell(sObj,g,'rus',i);if(typeof v==='number')last.push([w,v])});
  h+=`<div class="grid g4" style="margin:10px 0"><div class="kpi"><b>${f1(a1)} → ${f1(a)}</b><span>русский, I → II четверть</span></div><div class="kpi"><b>${at.pct==null?'—':Math.round(at.pct*100)+'%'}</b><span>посещаемость (${at.absent} пропусков)</span></div><div class="kpi"><b>${Math.round(hwPct(sObj,g)*100)}%</b><span>ДЗ сдано</span></div><div class="kpi">${spark(nums(sObj,g,'rus').slice(-14))}<span>динамика оценок</span></div></div>
  <p><b>На что обратить внимание:</b> ${al?esc(al.why.join('; ')):'тревожных признаков нет'}${wk?` · повторить <a href="../#ch-${wk}" target="_blank">«${esc(chT(wk))}»</a>`:''}</p>
  <p><b>Что сдал:</b> ${last.slice(-8).reverse().map(([w,v])=>`<span title="${esc(w.type+' · '+w.title)}">${gcell(v)}</span>`).join(' ')||'—'}</p>`}
 if(parents.length)h+=`<div style="margin:6px 0"><b>Родители:</b> ${parents.map(p=>`<a href="#" data-act="pcard" data-id="${p.id}">${esc(p.name)}</a> <span class="small mut">${esc(p.phone)}</span> <button class="btn sec" style="padding:1px 8px" data-act="callnow" data-id="${p.id}">Записать звонок</button>`).join('<br>')}</div>`;
 if(kids.length)h+=`<div style="margin:6px 0"><b>Дети:</b> ${kids.map(k=>`<a href="#" data-act="pcard" data-id="${k.id}">${esc(k.name)}</a>`).join(', ')}</div>`;
 if(S.mod.billing){const d=NT.crm.debt(st,c.id,TODAY);const deals=st.deals.filter(x=>!x.deletedAt&&x.contactId===c.id);
  if(deals.length)h+=`<div class="card" style="background:var(--tint)"><b>Оплата:</b> ${deals.map(x=>{const b=NT.crm.dealBalance(st,x.id);return `${esc(x.title)} — ${moneyF(x.amount)}, оплачено ${moneyF(b.paid)}`}).join('; ')}<div class="sp" style="margin-top:6px">${d.debt>0?`<span class="chip w">долг ${moneyF(d.debt)}</span><button class="btn sec" data-act="payfull" data-id="${c.id}">Принять оплату целиком</button>`:'<span class="chip ok">долга нет</span>'}</div></div>`}
 h+=`<div class="sp" style="margin-top:8px"><input type="text" id="nt" placeholder="Заметка или итог разговора" style="flex:1;min-width:160px"><button class="btn" data-act="addnote" data-id="${c.id}">Заметка</button><button class="btn sec" data-act="addcall" data-id="${c.id}">Звонок</button><button class="btn sec" data-act="addmsg" data-id="${c.id}">Сообщение</button></div>
 <h3 style="margin-top:14px">Задачи</h3>${taskRows(tasks)}<div class="sp" style="margin-top:8px"><input type="text" id="tt" placeholder="Напомнить: что сделать" style="flex:1;min-width:160px"><input type="date" id="td" value="${addDays(TODAY,1)}"><button class="btn sec" data-act="addtask" data-id="${c.id}">Добавить задачу</button></div>
 <h3 style="margin-top:14px">История</h3>${feedHTML(c.id,15)}</div>`;return h}

VIEWS['me.set']=function(){const q=NT.notify.queue(ST(),'main');
 return `<h2>Настройки</h2><p class="mut small">Кабинет работает как личный инструмент одного учителя. Дополнительные возможности ядра выключены — включайте по мере надобности.</p>
 <div class="card"><h3>Модули</h3>${Object.keys(MODS).map(k=>`<label class="opt"><input type="checkbox" data-act="mod" data-m="${k}" ${S.mod[k]?'checked':''}><span><b>${MODS[k]}</b><br><span class="small mut">${MODDESC[k]}</span></span></label>`).join('')}</div>
 <div class="card"><h3>Где хранятся данные</h3><p class="small">Только у вас: в браузере этого устройства (позже — на вашем сервере). Без сторонней аналитики и без сети. В демо данные вымышлены.</p></div>
 ${S.mod.notify?`<div class="card"><h3>Очередь уведомлений</h3><p class="small mut">Сообщения родителям по правилам (пропуск, напоминание о занятии${S.mod.billing?', долг':''}). Реально ничего не отправляется — только очередь и предпросмотр.</p><div class="sp"><button class="btn" data-act="scan">Подготовить за 16–18 декабря</button><button class="btn sec" data-act="dispatch">«Отправить» (заглушки)</button></div>
 <div class="scroll" style="max-height:300px;margin-top:8px"><table><tbody>${q.slice(-30).reverse().map(n=>`<tr><td><span class="chip ${n.status==='failed'?'w':n.status==='sent'?'ok':''}">${n.status==='sent'?'отправлено (заглушка)':n.status==='queued'?'в очереди':n.status==='failed'?'ошибка':'отменено'}</span></td><td class="small">${esc(n.recipientName)} · ${n.channel} · ${n.lang}</td><td class="small">${esc(n.text)}${n.error?` <span class="dn">(${esc(n.error)})</span>`:''}</td></tr>`).join('')||'<tr><td class="mut small">Очередь пуста</td></tr>'}</tbody></table></div></div>`:''}
 ${S.mod.access?`<div class="card"><h3>Права по ролям</h3><p class="small mut">Таблица хранится в настройках; здесь — что каждая роль может читать.</p><div class="scroll" style="max-height:260px"><table><thead><tr><th>Роль</th><th>Читает</th></tr></thead><tbody>${['owner','director','deputy','teacher','homeroom','parent','student'].map(r=>`<tr><td>${NT.ROLE_NAMES[r]}</td><td class="small">${NT.access.ENTITIES.filter(e=>{const v=NT.access.defaultAccess()[r][e].read;return v}).map(e=>NT.access.ENTITY_NAMES[e]+(NT.access.defaultAccess()[r][e].read==='own'?' (свои)':'')).join(', ')}</td></tr>`).join('')}</tbody></table></div></div>`:''}`};

VIEWS['dir.crm']=function(){const st=ST(),tab=S.crmTab&&S.crmTab!=='x'?S.crmTab:(S.mod.funnel?'funnel':'list');const tabs=[...(S.mod.funnel?[['funnel','Воронка']]:[]),['list','Контакты'],['tasks','Задачи'],...(S.mod.billing?[['debts','Долги']]:[])];
 const cur=tabs.some(x=>x[0]===tab)?tab:tabs[0][0];let body='';
 if(cur==='funnel'){const f=NT.crm.funnel(st,'main');body=`<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))">${f.map(x=>`<div class="card" style="margin:0"><div class="sp"><b>${esc(x.stage.name)}</b><span class="chip right">${x.count}</span></div>${x.ids.slice(0,6).map(id=>{const c=st.contacts.find(k=>k.id===id);return `<div class="small" style="padding:3px 0;border-top:1px solid var(--sep)"><a href="#" data-act="pcard" data-id="${id}">${esc(c.name)}</a></div>`}).join('')}${x.count>6?`<div class="small mut">ещё ${x.count-6}</div>`:''}</div>`).join('')}</div>`}
 else if(cur==='list')body=peopleList({all:true});
 else if(cur==='tasks'){const t=NT.crm.tasks(st,'main',{status:'open'}).filter(x=>x.due<=TODAY);body=`<div class="card"><h3>Задачи на сегодня и просроченные <span class="chip">${t.length}</span></h3>${taskRows(t)}</div>`}
 else{const d=NT.crm.debtors(st,'main',TODAY);body=`<div class="card"><h3>Долги <span class="chip">${d.length}</span></h3>${d.slice(0,40).map(x=>`<div class="sp" style="padding:6px 0;border-top:1px solid var(--sep)"><a href="#" data-act="pcard" data-id="${x.contact.id}"><b>${esc(x.contact.name)}</b></a><span class="chip">${esc(x.contact.cls)}</span><span class="right dn"><b>${moneyF(x.debt)}</b></span></div>`).join('')||'<span class="mut small">Долгов нет.</span>'}</div>`}
 return `<div class="sp"><h2 style="margin:0">CRM</h2><div class="seg right">${tabs.map(([k,v])=>`<button data-act="crmtab" data-k="${k}" aria-pressed="${cur===k}">${v}</button>`).join('')}</div></div><div style="margin-top:12px">${body}</div><div id="sc">${S.pcard?contactCard(S.pcard):''}</div>`};

let evSeq=0;const evAt=()=>TODAY+'T18:'+String(Math.min(59,++evSeq)).padStart(2,'0')+':00Z';
function logTalk(cid,type,text){const st=PS(),kids=NT.crm.childrenOf(st.state,cid);NT.crm.logEvent(st,cid,type,text,'me',{at:evAt()});kids.forEach(k=>NT.crm.logEvent(st,k.id,type,text+' ('+(st.state.contacts.find(c=>c.id===cid).name.split(' ')[0])+')','me',{at:evAt()}))}

// ── события
document.addEventListener('click',e=>{const el=e.target.closest('[data-role],[data-tab],[data-act]');if(!el)return;
 if(el.dataset.role){S.role=el.dataset.role;S.card=null;S.pcard=null;render();return}
 if(el.dataset.tab){S.tab[S.role]=el.dataset.tab;S.card=null;S.pcard=null;render();return}
 const a=el.dataset.act;if(a!=='tgl')e.preventDefault();
 if(a==='guide0'){S.guide=false;render()}else if(a==='guide1'){S.guide=true;render()}
 else if(a==='stud'){S.card=el.dataset.id;render();setTimeout(()=>{const s=$('#sc');s&&s.scrollIntoView({behavior:'smooth',block:'center'})},50)}
 else if(a==='stuset'){S.stu=el.dataset.id;render()}
 else if(a==='close'){S.card=null;render()}
 else if(a==='msg'){const {st}=stG(el.dataset.id);toast('Родителю: «'+st.first+' — обратите внимание на причастия. Предлагаем доп. упражнения.» (Telegram, личное сообщение)')}
 else if(a==='toastp')toast('В рабочей версии: печать табеля / PDF.');
 else if(a==='t')toast(el.dataset.m);
 else if(a==='cyc'){const k=el.dataset.k,i=+el.dataset.i,g=gById(S.grp),st=student(...el.dataset.s.slice(1).split('s').map(Number));const cur=cell(st,g,S.subj,i);const nx=cur==null?5:cur===5?4:cur===4?3:cur===3?2:cur===2?'н':null;S.ed[k]=nx;render()}
 else if(a==='cycx'){const k=el.dataset.k,cur=S.ed[k];S.ed[k]=cur==null?5:cur===5?4:cur===4?3:cur===3?2:cur===2?'н':null;render()}
 else if(a==='addw'){const g=gById(S.grp),key=g.id+S.subj;(S.addW[key]=S.addW[key]||[]).push({id:'a'+Date.now(),date:TODAY,type:'самостоятельная',q:2});render();toast('Добавлена колонка «сегодня». Нажимайте на ячейки, чтобы поставить оценки.')}
 else if(a==='pick'){S.hs=(S.hs||0)+1;S.hn=null;render()}
 else if(a==='giveHw'){const g=gById(S.grp),ch=S.hch||'prichastie',l=S.hl||1,txt=$('#hn').value;const ns=[];txt.split(',').forEach(p=>{const m=/^\s*(\d+)\s*[–-]\s*(\d+)\s*$/.exec(p);if(m)for(let i=+m[1];i<=+m[2];i++)ns.push(i);else if(/^\s*\d+\s*$/.test(p))ns.push(+p)});
  const u=UCH[ch];const rec={id:g.id+'new'+Date.now(),date:TODAY,due:$('#hd').value||addDays(TODAY,3),ch,l,topic:u.les.find(x=>x[0]===l)[1],nums:ns,test:$('#ht').checked,fresh:1};(S.hw[g.id]=S.hw[g.id]||[]).push(rec);save();render();
  $('#tgp').innerHTML=`<div class="card"><b>✓ Отправлено группе ${esc(g.label)}.</b> Ученики и родители получили сообщение:<div class="tg" style="margin-top:8px">📚 Новое ДЗ: ${esc(rec.topic)}${ns.length?', упр. '+numsLabel(ns):''}${rec.test?' + тест':''}, до ${fds(rec.due)}</div></div>`}
 else if(a==='tgl'){S.done[el.dataset.k]=el.checked;save()}
 else if(a==='addmat'){const sel=$('[data-sel=mat]').value;S.mats=(S.mats||['prichastie','deeprich']).concat(sel);render()}
 else if(a==='pcard'){S.pcard=el.dataset.id;render();setTimeout(()=>{const x=$('#sc');x&&x.scrollIntoView({behavior:'smooth',block:'start'})},50)}
 else if(a==='pclose'){S.pcard=null;render()}
 else if(a==='pgrp'){S.pgrp=el.dataset.id;render()}else if(a==='pgrp0'){S.pgrp=null;render()}
 else if(a==='goto'){S.grp=el.dataset.g;S.role='tea';S.tab.tea=el.dataset.tab;S.pcard=null;render()}
 else if(a==='mark'){S.mark=S.mark===el.dataset.id?null:el.dataset.id;render()}
 else if(a==='cyc2'){const O=['present','absent','late','excused'],st=PS(),cur=st.state.attendance.find(x=>!x.deletedAt&&x.lessonId===el.dataset.l&&x.studentId===el.dataset.s);const nx=cur?O[(O.indexOf(cur.status)+1)%4]:'present';NT.attendance.mark(st,{lessonId:el.dataset.l,studentId:el.dataset.s,status:nx},'me',{feed:nx!=='present'});render()}
 else if(a==='taskdone'){NT.crm.doneTask(PS(),el.dataset.id,'me');render()}
 else if(a==='taskadd'){const v=$('#tnew').value.trim();if(!v){toast('Напишите, что нужно сделать.');return}NT.crm.addTask(PS(),{title:v,due:$('#tdue').value||addDays(TODAY,1),assignee:'me',org:'main'},'me');render()}
 else if(a==='addtask'){const v=$('#tt').value.trim();if(!v){toast('Напишите, что нужно сделать.');return}NT.crm.addTask(PS(),{contactId:el.dataset.id,title:v,due:$('#td').value||addDays(TODAY,1),assignee:'me'},'me');render()}
 else if(a==='addnote'||a==='addcall'||a==='addmsg'){const v=$('#nt').value.trim(),ty=a==='addnote'?'note':a==='addcall'?'call':'message';if(!v&&ty==='note'){toast('Напишите заметку.');return}logTalk(el.dataset.id,ty,v||(ty==='call'?'Звонок':'Сообщение'));render()}
 else if(a==='callnow'){logTalk(el.dataset.id,'call','Позвонил: договорились (записано из «Сегодня»)');render();toast('Звонок записан в историю.')}
 else if(a==='payfull'){const st=PS(),d=st.state.deals.find(x=>!x.deletedAt&&x.contactId===el.dataset.id&&NT.crm.dealBalance(st.state,x.id).debt>0);if(d)NT.crm.addPayment(st,{dealId:d.id,date:TODAY,amount:NT.crm.dealBalance(st.state,d.id).debt,method:'cash'},'me');render()}
 else if(a==='mod'){const m=el.dataset.m;S.mod[m]=!S.mod[m];if(m==='multiorg'&&!S.mod[m])S.scale='bs';render()}
 else if(a==='scan'){let n=0;['2026-12-16','2026-12-17','2026-12-18'].forEach(d=>{n+=NT.notify.scan(PS(),d,'me').length});render();toast('В очередь добавлено: '+n)}
 else if(a==='dispatch'){const r=NT.notify.dispatch(PS(),'me');render();toast('Заглушки: «отправлено» '+r.sent+', ошибок '+r.failed+'. Реально ничего не отправлено.')}
 else if(a==='crmtab'){S.crmTab=el.dataset.k;S.pcard=null;render()}
 else if(a==='csv'||a==='tsv'){const g=gById(S.att),q=S.kq;const rows=[['№','ФИО',...SUBJ.map(s=>s[1])],...students(g).map((st,i)=>[i+1,st.name,...SUBJ.map(([k])=>{const f=fin(avg(st,g,k,q));return f==null?'':f})])];
  if(a==='csv'){const csv=NT.csv.toCSV(rows);const b=new Blob([csv],{type:'text/csv'}),u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='natija-'+g.label.replace(/[^\wА-я]+/g,'_')+'-'+q+'.csv';l.click();toast('Файл скачан: откройте в Excel.')}
  else{const t=rows.map(r=>r.join('\t')).join('\n');navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>toast('Таблица скопирована — вставьте в Kundalik или Excel.'),()=>toast('Не удалось скопировать.'))}}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='scale'){S.scale=t.value;S.card=null;render();return}
 if(t.name==='vm'){S.vis.mode=t.value;render();return}
 if(t.dataset.opt){S.vis[t.dataset.opt]=t.checked;render();return}
 const s=t.dataset.sel;if(!s)return;const v=t.value;
 if(s==='cstage'){NT.crm.setStage(PS(),t.dataset.id,v,'me');render();return}
 const map={grp:()=>{S.grp=v},subj:()=>{S.subj=v},qtr:()=>{S.qtr=+v},stu:()=>{S.stu=v},stug:()=>{S.stu=v+'s0'},kid:()=>{S.kid=v},kidg:()=>{S.kid=v+'s0'},att:()=>{S.att=v},kq:()=>{S.kq=+v},hch:()=>{S.hch=v;S.hl=1;S.hn=null},hl:()=>{S.hl=+v;S.hn=null},hours:()=>{S.hours=+v},dsub:()=>{S.dirSubj=v},mat:()=>{},pq:()=>{S.pq=v},pf:()=>{S.pf=v}};
 if(map[s]){map[s]();if(s!=='mat')render()}});
function init(){$('#reset').onclick=()=>{STORE.clear();S=JSON.parse(JSON.stringify(S0));render();toast('Демо начато заново.')};render()}
if(typeof document!=='undefined'&&document.getElementById('view'))init();
window.NAT={pstore:()=>PS(),student,groupsFor,students,worksOf,avg:(a,b,c,d)=>avg(a,b,c,d),gradesRow,attention,PLAN,pickNums,SCALES,S:()=>S,setScale:s=>{S.scale=s;GR=groupsFor(s)},scoreList,hwList,fin};
})();
