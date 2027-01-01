#!/usr/bin/env node
// Учебник для книги в кабинете (kabinet/kniga.js): из тех же исходников, что и сайт, при каждой выкладке. Правка главы на сайте сразу видна и в книге.
// node tools/kabinet_kniga.js → kabinet/kniga/index.json (содержание с номерами страниц), <урок>.json (правило, упражнения, схемы, термины), site.css и шрифты сайта.
// Ответов к упражнениям (key) в данных нет: берутся только перечисленные поля, в конце это проверяется.
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..'),rd=f=>fs.readFileSync(path.join(ROOT,f),'utf8'),OUT=path.join(ROOT,'kabinet/kniga');
const course=require('./lib/course.js').load(),schemes=require('./book/schemes.js');
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),acc=s=>String(s||'').replace(/¤/g,'\u0301');
// вид материала упражнения — теми же функциями, что на сайте
const cj=rd('src/js/core/classic.js'),cut=cj.slice(cj.indexOf('const clBody0='),cj.indexOf('function clExHTML('));
const CL=vm.runInNewContext(cut+';({clBody,clEmph})',{esc});
// главы
function load(id){const d='src/chapters/'+id+'/',b={CHAPTERS:{},CHAPTERS_ADV:{},LABS:{},console:{log(){},warn(){},error(){}},shuffle:a=>a,esc};vm.createContext(b);
  for(const f of ['lessons.js','bank.js','classic.js','index.js','adv.js'])if(fs.existsSync(path.join(ROOT,d+f)))try{vm.runInContext(rd(d+f),b,{filename:f})}catch(e){if(f==='lessons.js')throw e}
  let c=b.CHAPTERS[id];const src=rd(d+'lessons.js'),n=/^const\s+([\w$]+)\s*=\s*\{/m.exec(src)[1];if(!c)c=vm.runInContext(n,b);
  const cn=/^const (\w*CLASSIC\w*)=\[/m.exec(rd(d+'classic.js'));return{c,cl:vm.runInContext(cn[1],b),adv:b.CHAPTERS_ADV[id]||Object.values(b.CHAPTERS_ADV)[0]}}
// термины и ссылки на уроки и главы в тексте (как enhance() и termsIn() на сайте)
const GL=Object.entries(course.GLOSS).filter(([,g])=>g.f).map(([id,g])=>({id,re:new RegExp('(^|[^а-яёА-ЯЁ])('+g.f+')(?![а-яёА-ЯЁ])','gi')})),byT={};Object.values(course.CH).forEach(c=>byT[c.t]=c);
const NO=/^(button|h4|summary|input|label|thead|a|mark)$/,NC=/(^|\s)(ex|m|lab|xref|bterm|cbody)(\s|$)/,VOID=/^(br|hr|img|input)$/;
function enhance(h,les,used,links){const st=[];let out='',k=0;
  for(const t of h.split(/(<[^>]+>)/)){if(!t)continue;if(t[0]==='<'){const m=/^<(\/?)(\w+)/.exec(t);if(m){if(m[1])st.pop();else if(!VOID.test(m[2])&&!/\/>$/.test(t))st.push(NO.test(m[2])||NC.test((/class="([^"]*)"/.exec(t)||[])[1]||''))}out+=t;continue}
    if(st.some(Boolean)){out+=t;continue}
    const hits=[];let m;
    if(links){const re=/(урок[аеуи]?|уроках|уроками)\s(\d)(?:\s?[–-]\s?(\d))?|глав[аеуыой]{1,2}\s«([^»]+)»/g;while(m=re.exec(t)){const go=m[2]?les[+m[2]-1]&&les[+m[2]-1].id:byT[m[4]]&&byT[m[4]].ready?'@'+byT[m[4]].id:'';if(go)hits.push([m.index,m.index+m[0].length,`<span class="xref" role="link" tabindex="0" data-kgo="${go}">`])}}
    for(const g of GL){g.re.lastIndex=0;while(m=g.re.exec(t)){const a=m.index+m[1].length,b=a+m[2].length;if(!hits.some(x=>a<x[1]&&b>x[0]))hits.push([a,b,`<span class="bterm" data-kt="${g.id}">`]),used.add(g.id);if(g.re.lastIndex===m.index)g.re.lastIndex++}}
    hits.sort((a,b)=>a[0]-b[0]);let l=0;for(const[a,b,o]of hits){out+=t.slice(l,a)+o+t.slice(a,b)+'</span>';l=b}out+=t.slice(l)}
  return out}
const fm=s=>esc(String(s)).replace(/\{(m\d?|ex)\|([^}]*)\}/g,(x,k,w)=>k==='ex'?`<span class="ex">${w}</span>`:`<b class="${k}">${w}</b>`).replace(/\\(.)/g,'$1');
// схема: таблица с вариантами или «выбери верное» по шагам; всё лежит в странице сразу, поэтому высота не меняется
function lab(name){const b=schemes.convert(name,{});if(!b)return '';
  if(b.type==='scheme')return `<div class="klab" data-klab><b class="klt">${fm(b.title)}</b>${b.variants.length>1?`<div class="klv">${b.variants.map((v,i)=>`<button data-kv="${i}" aria-pressed="${!i}">${fm(v.label)}</button>`).join('')}</div>`:''}<div class="klx">${b.variants.map((v,i)=>`<table class="bktbl${i?'':' on'}"><thead><tr>${v.head.map(x=>`<th>${fm(x)}</th>`).join('')}</tr></thead><tbody>${v.rows.map(r=>`<tr>${r.map(x=>`<td>${fm(typeof x==='string'?x:x.text)}</td>`).join('')}</tr>`).join('')}</tbody></table>`).join('')}</div>${b.note?`<p class="kln">${fm(b.note)}</p>`:''}</div>`;
  const it=b.items.slice(0,8);return `<div class="klab kdr" data-klab><b class="klt">${fm(b.title)}</b><div class="klx">${it.map((x,i)=>`<div class="kit${i?'':' on'}"><p class="kw">${fm(x.w)}</p>${x.steps.map(s=>`<p class="kq">${fm(s.q)}</p><div class="klv">${s.options.map(o=>`<button data-ka="${o===s.answer?1:0}">${fm(o)}</button>`).join('')}</div>`).join('')}<p class="kwhy">${fm(x.why||'')}</p></div>`).join('')}</div>${it.length>1?`<div class="klf"><button data-kn="-1" aria-label="Предыдущий пример">‹</button><span>1 из ${it.length}</span><button data-kn="1" aria-label="Следующий пример">›</button></div>`:''}</div>`}
// номер страницы ставится на абзац каждые ~1800 знаков: он один и тот же на любом экране
const PAGE=1800;let P=0;
function marks(h){let n=0;P++;let first=1;return h.replace(/<(h4|p|li|tr|div)\b([^>]*)>|<[^>]+>|[^<]+/g,(t,g,a)=>{if(t[0]!=='<'){n+=t.length;return t}if(!g)return t;if(first){first=0;n=0;return `<${g}${a} data-p="${P}">`}if(n>(g==='h4'?PAGE-250:PAGE)&&g!=='div'){n=0;P++;return `<${g}${a} data-p="${P}">`}return t})}
const flat=h=>h.replace(/\{\{[^}]*\}\}/g,'').replace(/\s+on\w+="[^"]*"/g,'');
const idx={parts:[]},G={};let keys=0;P=4;
for(const pt of course.PARTS){const A=[];idx.parts.push({t:pt.t,n:pt.n,ch:A});
  for(const m of pt.ch){const dir=path.join(ROOT,'src/chapters',m.id,'lessons.js');if(!fs.existsSync(dir))continue;const{c,cl,adv}=load(m.id),num=course.CH[m.id].num,L=c.lessons,labs=x=>x.replace(/(?:<p>\s*)?\{\{lab:(\w+)\}\}(?:\s*<\/p>)?/g,(y,n)=>lab(n));
    let used;const tp=++P,body=h=>enhance(labs(acc(h).replace('{{table}}',c.table?`<div class="tblw">${acc(c.table)}</div>`:'')).replace(/\[\[(\w+)\|([^\]]+)\]\]/g,(y,id,w)=>{used.add(id);return `<span class="bterm" data-kt="${id}">${w}</span>`}).replace(/<button class="linkbtn[\s\S]*?<\/button>/g,'').replace(/<button([^>]*class="xref"[^>]*)>([\s\S]*?)<\/button>/g,'<span role="link" tabindex="0"$1>$2</span>').replace(/data-jump="(\w+)"/g,'data-kgo="$1"').replace(/data-ch="(\w+)"/g,'data-kgo="@$1"'),L,used,1);
    const pages=[],more=e=>e.l>L.length;   // упражнения ко всей главе («Повторение») — отдельным уроком без правила
    const LL=cl.concat(adv&&adv.classic||[]).some(more)?L.concat({id:m.id+'_r',t:(c.lnames||[])[L.length+1]||'Повторение',h:'',r:1}):L;
    LL.forEach((l,i)=>{used=new Set();const th=l.r?'':marks(flat(body(l.h))),p=l.r?P+1:+/data-p="(\d+)"/.exec(th)[1],o={id:l.id,c:m.id,i:i+1,t:l.t,p,h:th};
      if(l.lite)o.lite=flat(body(l.lite));o.easy=body(l.easy||'');o.fix=body(l.fix||'');if(l.deep)o.deep=flat(body(l.deep));const at=adv&&adv.theory&&adv.theory[l.id];if(at)o.adv=flat(body(at));
      // упражнения урока: по подтемам подряд, как в списке на сайте; m — в каких режимах видны: 1 обычно, 2 проще, 4 углублённо
      const at_=e=>l.r?more(e):e.l===i+1,own=cl.filter(at_),lv=cl.some(e=>e.lv),all=own.map(e=>[e,lv?(!e.lv||e.lv.includes(2)?1:0)|((!e.lv||e.lv.includes(1))&&!e.cx?2:0)|(!e.lv||e.lv.includes(3)?4:0):1|(e.cx?0:2)|(e.st>=4?4:0)]).concat((adv&&adv.classic||[]).filter(at_).map(e=>[e,4])),ord=[];all.forEach(([e])=>{const k=e.g||'';if(!ord.includes(k))ord.push(k)});
      let n=0;if(all.length)P++;const pe=all.length?P:0;o.ex=all.map((x,j)=>[x,j]).sort((a,b)=>ord.indexOf(a[0][0].g||'')-ord.indexOf(b[0][0].g||'')||a[1]-b[1]).map(([[e,m2]])=>{const b=CL.clBody(acc(e.body)),t=CL.clEmph(acc(e.task));if(m2&1){n+=(b+t).replace(/<[^>]+>/g,'').length;if(n>PAGE){P++;n=0}}return{n:e.n,g:e.g||'',st:e.st,m:m2,p:P,cx:e.cx?1:0,os:e.os||'',t,o:e.obr?CL.clEmph(acc(e.obr)):'',b}});
      o.pe=pe;o.gl={};used.forEach(id=>{const g=course.GLOSS[id];if(g)o.gl[id]=[g.t,acc(g.d),acc(g.ex||'')]});
      fs.writeFileSync(path.join(OUT,l.id+'.json'),JSON.stringify(o));pages.push([l.id,l.t,p,o.pe,o.ex.filter(e=>e.m&1).length])});
    // глава начинается с новой страницы; источники — в конце
    A.push({id:m.id,n:num,t:c.t,s:c.s||'',src:c.src||'',p:tp,les:pages})}}
idx.total=P;fs.writeFileSync(path.join(OUT,'index.json'),JSON.stringify(idx));
// оформление сайта: правила для теории и упражнений, под приставкой .kn
const KEEP=new Set('bktext bins h ul ol ex m m2 m3 bkey bnorm btip tblw bktbl wide tbl tagN tagNN bterm xref bkhelp advbox body clex clh cln stars clcx clos task obr cbody clitems cltasks cin cit cllab clw clsrc clgl clsub clobr deep bkhint bsrc kick t fix'.split(' '));
let css='';for(const f of ['base','nav','home','steps','shell','novyj']){let s=rd('src/css/'+f+'.css').replace(/\/\*[\s\S]*?\*\//g,''),i=0;
  while(i<s.length){const a=s.indexOf('{',i);if(a<0)break;const sel=s.slice(i,a).trim();let d=1,j=a+1;for(;j<s.length&&d;j++)d+=s[j]==='{'?1:s[j]==='}'?-1:0;const bd=s.slice(a+1,j-1);i=j;if(sel[0]==='@')continue;
    if(sel===':root'){css+='.kn{'+bd+'}\n';continue}
    const ok=sel.split(',').map(x=>x.trim()).filter(x=>{const c=[...x.matchAll(/\.([\w-]+)/g)].map(y=>y[1]);return c.length&&c.every(y=>KEEP.has(y))&&!/#|\[|:root|:hover/.test(x)});if(ok.length)css+=ok.map(x=>'.kn '+x).join(',')+'{'+bd.trim()+'}\n'}}
css=[['ost-normal-400',400,'normal'],['ost-normal-700',700,'normal'],['ost-italic-400',400,'italic']].map(([f,w,y])=>{fs.copyFileSync(path.join(ROOT,'assets/fonts',f+'.woff2'),path.join(OUT,f+'.woff2'));return `@font-face{font-family:"Old Standard TT";src:url(${f}.woff2) format("woff2");font-weight:${w};font-style:${y};font-display:swap}`}).join('\n')+'\n'+css;
fs.writeFileSync(path.join(OUT,'site.css'),css);
for(const f of fs.readdirSync(OUT))if(/json$/.test(f)&&/"key"\s*:/.test(fs.readFileSync(path.join(OUT,f),'utf8')))throw new Error('ответы в '+f);
if(require.main===module||process.env.V)console.log('книга: страниц',P,'КБ',Math.round(fs.readdirSync(OUT).reduce((a,f)=>a+fs.statSync(path.join(OUT,f)).size,0)/1024));
