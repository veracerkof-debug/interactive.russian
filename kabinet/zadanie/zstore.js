// «Natija» — хранилище заданий и результатов. Общее для страницы ученика (zadanie.js) и экрана «Задания» кабинета (app.js).
// Два режима: «База» (Supabase, чистый fetch к REST/PostgREST, без SDK; включается, если в kabinet/config.js вписаны url и anonKey)
// и «Заглушка» (всё в localStorage устройства; результат ученика можно скопировать кодом-строкой и вставить учителю).
// Ключа service_role здесь быть не может: страница ученика знает только публичный anon-ключ.
(function(root){
'use strict';
const KEY='natija-zad-v1',RUN='natija-zad-run-',TOK='natija-zad-tok';
const cfg=()=>root.NATIJA_CFG||{};
const remoteOn=()=>!!(cfg().url&&cfg().anonKey);
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const lsKeys=()=>{try{return Object.keys(localStorage)}catch(e){return[]}};
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=t=>JSON.parse(decodeURIComponent(escape(atob(String(t).replace(/-/g,'+').replace(/_/g,'/')))));
const nname=s=>String(s||'').trim().toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');
const ALPHA='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode=()=>{let s='';const a=new Uint8Array(7);(root.crypto||{getRandomValues:x=>x.forEach((_,i)=>x[i]=Math.random()*256)}).getRandomValues(a);for(const b of a)s+=ALPHA[b%ALPHA.length];return s};
const newId=()=>{const a=new Uint8Array(12);(root.crypto||{getRandomValues:x=>x.forEach((_,i)=>x[i]=Math.random()*256)}).getRandomValues(a);return Array.from(a,b=>b.toString(16).padStart(2,'0')).join('')};
const gradeOf=(sc,mx)=>{if(!mx)return null;const p=sc/mx;return p>=.9?5:p>=.75?4:p>=.5?3:2};

// ── обращение к базе ──
async function api(path,o){o=o||{};const c=cfg();if(!remoteOn())throw new Error('no-remote');
 const r=await fetch(c.url.replace(/\/$/,'')+path,{method:o.method||'GET',headers:Object.assign({apikey:c.anonKey,Authorization:'Bearer '+(o.token||c.anonKey),'Content-Type':'application/json'},o.headers||{}),body:o.body!==undefined?JSON.stringify(o.body):undefined});
 if(!r.ok){let t='';try{t=await r.text()}catch(e){}throw new Error('http '+r.status+' '+t.slice(0,200))}
 const tx=await r.text();return tx?JSON.parse(tx):null}
const rpc=(fn,body,token)=>api('/rest/v1/rpc/'+fn,{method:'POST',body,token});

// ── задания (учитель) ──
const db=()=>lsGet(KEY,{asg:{},res:{}});
const dbSave=d=>lsSet(KEY,d);
function normAsg(a){a=Object.assign({title:'',chapter:'',lessons:[],steps:{theory:true,train:true,test:true},rules:{},due:'',group_name:'',students:[]},a);
 a.rules=Object.assign({qSec:45,totalMin:0,nTrain:10,nTest:8,cheat:'warn',maxWarn:2,fs:false,accessible:false},a.rules||{});return a}
function saveAsg(a){a=normAsg(a);if(!a.code)a.code=newCode();a.created=a.created||new Date().toISOString();const d=db();d.asg[a.code]=a;dbSave(d);return a}
const listAsg=()=>Object.values(db().asg).sort((x,y)=>String(y.created).localeCompare(String(x.created)));
function delAsg(code){const d=db();delete d.asg[code];dbSave(d)}
// ссылка: с базой — короткая (…/zadanie/#КОД), без базы — задание «вшито» в ссылку (…/zadanie/#~…)
function linkFor(a,base){a=normAsg(a);base=base||(root.location?root.location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'')+'zadanie/':'zadanie/');
 if(remoteOn())return base+'#'+a.code;
 const o={code:a.code,title:a.title,chapter:a.chapter,lessons:a.lessons,steps:a.steps,rules:a.rules,due:a.due,group_name:a.group_name,students:a.students};return base+'#~'+enc(o)}
function parseHash(h){h=String(h||'').replace(/^#/,'');if(!h)return null;if(h[0]==='~'){try{return {inline:normAsg(dec(h.slice(1)))}}catch(e){return {bad:true}}}return /^[A-Za-z0-9]{6,8}$/.test(h)?{code:h}:{bad:true}}
async function getAssignment(p){ // p — результат parseHash
 if(p.inline)return p.inline;
 const loc=db().asg[p.code];if(loc&&!remoteOn())return normAsg(loc);
 if(remoteOn()){let sc=null;try{sc=(JSON.parse(localStorage.getItem('kab_student')||'null')||{}).code||null}catch(e){}   // вошедший ученик: база отдаёт только его имя
  let a;try{a=await rpc('get_assignment',sc?{c:p.code,s:sc}:{c:p.code})}catch(e){if(!sc)throw e;a=await rpc('get_assignment',{c:p.code})}if(a){a.students=a.students||[];if(a.group_name&&!a.students.length){try{a.students=await rpc('group_students',{gname:a.group_name})||[]}catch(e){}}
   return normAsg(a)}}
 if(loc)return normAsg(loc);return null}

// ── попытки ученика (на устройстве) ──
const runKey=(code,name)=>RUN+code+'-'+nname(name).replace(/[^a-zа-я0-9]+/g,'_');
const getRun=(code,name)=>lsGet(runKey(code,name),null);
const saveRun=r=>lsSet(runKey(r.code,r.name),r);
const lastName=code=>lsGet(RUN+'last-'+code,'');
const setLastName=(code,n)=>lsSet(RUN+'last-'+code,n);
function summary(r){const t=r.test||{};return {id:r.id,code:r.code,name:r.name,status:r.status,score:t.score==null?null:t.score,max:t.max==null?null:t.max,grade:t.grade==null?null:t.grade,
 time_ms:t.time_ms||null,answers:t.answers||[],violations:t.violations||[],steps:r.steps||{},started_at:r.started_at,finished_at:t.finished_at||null}}
// отправка: очередь (по одной), события — только новые
let chain=Promise.resolve();
function sync(r){const done=()=>{};
 if(!remoteOn()){return Promise.resolve({ok:false,local:true})}
 const job=async()=>{const evs=(r.events||[]).slice(r.evSynced||0);const ne=(r.events||[]).length;
  await rpc('sync_run',{p:{attempt:summary(r),events:evs.map(e=>({type:e.type,q:e.q==null?null:e.q,data:e.data||{},at:e.at}))}});r.evSynced=ne;r.synced=r.status;saveRun(r);return {ok:true}};
 const p=chain.then(job,job).catch(e=>({ok:false,err:String(e.message||e)}));chain=p.then(done,done);return p}
const pack=r=>'NR1.'+enc({a:summary(r),ev:(r.events||[]).slice(0,300)});
function unpack(s){s=String(s||'').trim();if(s.indexOf('NR1.')!==0)throw new Error('Это не код результата');return dec(s.slice(4))}
function importResult(s){const o=unpack(s);if(!o.a||!o.a.id||!o.a.code)throw new Error('Код повреждён');const d=db();d.res[o.a.id]=o;dbSave(d);return o.a}

// ── результаты для учителя: с этого устройства + вставленные коды + (с входом) из базы ──
function localResults(code){const out={};
 lsKeys().filter(k=>k.indexOf(RUN)===0&&k.indexOf(RUN+'last-')!==0).forEach(k=>{const r=lsGet(k,null);if(r&&r.code===code)out[r.id]={a:summary(r),ev:r.events||[]}});
 const d=db();Object.values(d.res).forEach(o=>{if(o.a.code===code&&!out[o.a.id])out[o.a.id]=o});return Object.values(out)}
// вход учителя (Supabase Auth, e-mail + пароль)
const teacher={
 session(){const t=lsGet(TOK,null);return t&&t.exp>Date.now()?t:null},
 async login(email,pw){const c=cfg();const r=await fetch(c.url.replace(/\/$/,'')+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:c.anonKey,'Content-Type':'application/json'},body:JSON.stringify({email,password:pw})});
  const j=await r.json();if(!r.ok)throw new Error(j.error_description||j.msg||'Не удалось войти');
  const t={token:j.access_token,email:(j.user&&j.user.email)||email,exp:Date.now()+(j.expires_in||3600)*1000-60000};lsSet(TOK,t);return t},
 logout(){try{localStorage.removeItem(TOK)}catch(e){}},
 async publish(a){const s=teacher.session();if(!s)throw new Error('Сначала войдите');a=normAsg(a);
  const H={Prefer:'resolution=merge-duplicates,return=minimal'};
  if(a.group_name){await api('/rest/v1/groups?on_conflict=name',{method:'POST',body:[{name:a.group_name}],token:s.token,headers:H});
   const g=await api('/rest/v1/groups?select=id&name=eq.'+encodeURIComponent(a.group_name),{token:s.token});
   if(g&&g[0]&&a.students.length)await api('/rest/v1/students?on_conflict=name,group_id',{method:'POST',body:a.students.map(n=>({name:n,group_id:g[0].id})),token:s.token,headers:H})}
  await api('/rest/v1/assignments?on_conflict=code',{method:'POST',token:s.token,headers:H,body:[{code:a.code,title:a.title,chapter:a.chapter,lessons:a.lessons,steps:a.steps,rules:a.rules,due:a.due||null,group_name:a.group_name||null}]})},
 // ── для панели статистики (все функции — RPC, доступны только учителю: см. supabase/rls.sql) ──
 _t(){const s=teacher.session();if(!s)throw new Error('Сначала войдите');return s.token},
 async listAssignments(g){return (await rpc('teacher_assignments',{g:g||null},teacher._t()))||[]},
 async listResults(o){o=o||{};const r=await rpc('teacher_results',{c:o.code||null,g:o.group||null,since:o.since||null},teacher._t());
  return (r||[]).map(x=>({a:{id:x.id,code:x.code,name:x.name,status:x.status,score:x.score,max:x.max,grade:x.grade,time_ms:x.time_ms,answers:x.answers||[],violations:x.violations||[],steps:x.steps||{},started_at:x.started_at,finished_at:x.finished_at},ev:x.ev||[]}))},
 async questionStats(code){return (await rpc('teacher_question_stats',{acode:code},teacher._t()))||[]},
 async listGroups(){return (await rpc('teacher_groups',{},teacher._t()))||[]},
 async upsertStudent(group,name){return rpc('teacher_upsert_student',{g:group,n:name},teacher._t())},
 async renameStudent(id,name){return rpc('teacher_rename_student',{sid:id,n:name},teacher._t())},
 async moveStudent(id,group){return rpc('teacher_move_student',{sid:id,g:group},teacher._t())},
 async deleteStudent(id){return rpc('teacher_delete_student',{sid:id},teacher._t())},
 async pushRoster(groups){let n=0;for(const g of groups)for(const st of g.students){await teacher.upsertStudent(g.name,st.name);n++}return n},
 async results(code){const s=teacher.session();if(!s)throw new Error('Сначала войдите');
  const at=await api('/rest/v1/attempts?select=*&assignment_code=eq.'+encodeURIComponent(code)+'&order=started_at.asc',{token:s.token});
  return (at||[]).map(x=>({a:{id:x.id,code:x.assignment_code,name:x.student_name,status:x.status,score:x.score,max:x.max_score,grade:x.grade,time_ms:x.time_ms,answers:x.answers||[],violations:x.violations||[],steps:x.steps||{},started_at:x.started_at,finished_at:x.finished_at},ev:[]}))}
};
root.ZS={remoteOn,cfg,enc,dec,nname,newCode,newId,gradeOf,normAsg,saveAsg,listAsg,delAsg,linkFor,parseHash,getAssignment,getRun,saveRun,lastName,setLastName,summary,sync,pack,unpack,importResult,localResults,teacher,rpc,db,lsGet,lsSet};
if(typeof module==='object'&&module.exports)module.exports=root.ZS;
})(typeof self!=='undefined'?self:this);
