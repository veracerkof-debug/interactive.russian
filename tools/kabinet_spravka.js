#!/usr/bin/env node
// Справка для помощника в Telegram: kabinet/tg/spravka.json из тех же данных, что и книга в кабинете.
// Запуск после tools/kabinet_zadaniya.js (он собирает kabinet/zadanie/data и kabinet/kniga). Ответов к упражнениям здесь нет.
'use strict';
const fs=require('fs'),path=require('path'),ROOT=path.resolve(__dirname,'..'),K=path.join(ROOT,'kabinet'),rd=f=>JSON.parse(fs.readFileSync(path.join(K,f),'utf8'));
const course=require('./lib/course.js').load(),IX=rd('kniga/index.json');
const ent=s=>s.replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
// вырезать блоки со схемами и таблицами целиком (с вложенными)
function drop(h,re){for(;;){const m=re.exec(h);if(!m)return h;const tag=m[1];let d=0,i=m.index,t=new RegExp('<(/?)'+tag+'\\b[^>]*>','g');t.lastIndex=i;let x,e=h.length;while(x=t.exec(h)){d+=x[1]?-1:1;if(!d){e=t.lastIndex;break}}h=h.slice(0,i)+h.slice(e)}}
function text(h){h=drop(h||'',/<(div) class="klab[^>]*>/);h=drop(h,/<(table)\b[^>]*>/);
  h=h.replace(/<ol\b[^>]*>([\s\S]*?)<\/ol>/g,(x,b)=>{let n=0;return b.replace(/<li\b[^>]*>/g,()=>'\n'+(++n)+'. ')+'\n\n'}).replace(/<li\b[^>]*>/g,'\n• ').replace(/<\/(p|ul|h4|div)>/g,'\n\n').replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,'');
  return ent(h).replace(/[ \t\u00a0]+/g,' ').replace(/ *\n */g,'\n').replace(/\n{3,}/g,'\n\n').trim()}
// не больше n знаков, по границе предложения или пункта
function cut(s,n){if(s.length<=n)return s;const p=s.slice(0,n),i=Math.max(p.lastIndexOf('. '),p.lastIndexOf('.\n'),p.lastIndexOf(';\n'),p.lastIndexOf('!\n'));return (i>n/3?p.slice(0,i+1):p.replace(/\s\S*$/,'…')).replace(/\n(\d+\.|•)?\s*$/,'').trim()}
const ch={},les=[];
for(const p of IX.parts)for(const c of p.ch){const D=rd('zadanie/data/'+c.id+'.json');ch[c.id]={t:c.t,n:c.n,l:c.les.map(l=>l[0])};
  c.les.forEach(([id,t,,,nex],i)=>{const L=rd('kniga/'+id+'.json'),rep=/_r$/.test(id),hint=text((D.les[i]||{}).hint||'');if(rep)return;
    const own=x=>x.l===i+1,heads=[...L.h.matchAll(/<h4[^>]*>([\s\S]*?)<\/h4>/g)].map(m=>text(m[1]));
    // слова для поиска: заголовки, подтемы упражнений, термины урока (первые — главные)
    const k=[...new Set([...heads,...L.ex.map(e=>e.g),...Object.values(L.gl).slice(0,14).map(g=>g[0])].filter(Boolean))].join('; ');
    les.push({id,c:c.id,i:i+1,t,s:hint||cut(text(L.lite||L.h),420),k:cut(k,420),full:text(L.h).slice(0,2600).toLowerCase().replace(/[^а-яё ]+/g,' ').replace(/\s+/g,' '),ex:nex?1:0,tr:D.train.some(own)?1:0,te:D.tests.some(own)?1:0})})}
// для поиска по тексту правила хватает набора слов
for(const l of les){const w=[...new Set(l.full.split(' ').filter(x=>x.length>3))];l.w=w.slice(0,90).join(' ');delete l.full}
const gl=Object.entries(course.GLOSS).map(([id,g])=>({t:g.t,d:text(String(g.d).replace(/¤/g,'\u0301')),x:text(String(g.ex||'').replace(/¤/g,'\u0301')),f:g.f||'',at:les.some(l=>l.id===g.at)?g.at:'',c:g.ch&&ch[g.ch]?g.ch:''}));
fs.writeFileSync(path.join(K,'tg/spravka.json'),JSON.stringify({ch,les,gl}));
console.log('справка: уроков',les.length,'терминов',gl.length,'КБ',Math.round(fs.statSync(path.join(K,'tg/spravka.json')).size/1024));
