// «Natija» — состав групп Б и Ц (настоящие имена). Живёт в отдельном хранилище ядра (ключ natija-roster-v1), не смешивается с демо:
// каждая правка пишется в журнал аудита, удаление мягкое (можно вернуть). Хранится только имя и группа.
(function(root){
'use strict';
const NT=root.Natija,KEY='natija-roster-v1',GROUPS=[['gB','Б'],['gC','Ц']];
let store=null;
function open(opts){opts=opts||{};if(store&&!opts.fresh)return store;
 let storage;try{storage=root.localStorage}catch(e){}
 const ad=opts.adapter||NT.adapters.localStorage(KEY,{storage});
 store=NT.createStore({adapter:ad});
 if(!store.find('orgs','roster'))store.add('orgs',{id:'roster',name:'Группы Б и Ц'},'me');
 GROUPS.forEach(([id,name])=>{if(!store.find('groups',id))store.add('groups',{id,org:'roster',name,grade:9,studentIds:[]},'me')});
 return store}
const clean=n=>String(n==null?'':n).replace(/\s+/g,' ').trim().slice(0,80);
const nn=n=>clean(n).toLowerCase().replace(/ё/g,'е');
const groups=()=>open().list('groups','roster');
const gByName=name=>groups().find(g=>g.name===name);
function students(name){const s=open(),g=gByName(name);if(!g)return[];
 return g.studentIds.map(id=>s.find('people',id)).filter(p=>p&&!p.deletedAt).map(p=>({id:p.id,name:p.name,group:name}))}
function all(){return groups().map(g=>({id:g.id,name:g.name,students:students(g.name)}))}
function has(group,name){return students(group).some(p=>nn(p.name)===nn(name))}
function add(group,name){const s=open(),g=gByName(group);name=clean(name);if(!g||!name)return null;if(has(group,name))return null;
 const p=s.add('people',{org:'roster',name,roles:[{role:'student',groupId:g.id}]},'me');s.update('groups',g.id,{studentIds:g.studentIds.concat(p.id)},'me');return p}
function addMany(group,text){let n=0,d=0;String(text||'').split(/[\r\n;]+/).map(x=>x.replace(/^\s*(\d+[.)]\s*|[-–•*]\s*)/,'')).map(clean).filter(Boolean).forEach(x=>{if(add(group,x))n++;else d++});return {added:n,dup:d}}
function rename(id,name){const s=open();name=clean(name);const p=s.find('people',id);if(!p||!name)return false;
 const g=s.list('groups','roster').find(x=>x.studentIds.includes(id));if(g&&students(g.name).some(x=>x.id!==id&&nn(x.name)===nn(name)))return false;s.update('people',id,{name},'me');return true}
function groupOf(id){return open().list('groups','roster').find(x=>x.studentIds.includes(id))}
function move(id,toName){const s=open(),from=groupOf(id),to=gByName(toName),p=s.find('people',id);if(!p||!to||(from&&from.id===to.id))return false;
 if(has(toName,p.name))return false;
 if(from)s.update('groups',from.id,{studentIds:from.studentIds.filter(x=>x!==id)},'me');
 s.update('groups',to.id,{studentIds:to.studentIds.concat(id)},'me');s.update('people',id,{roles:[{role:'student',groupId:to.id}]},'me');return true}
function remove(id){const s=open(),g=groupOf(id);if(!s.find('people',id))return false;s.remove('people',id,'me');if(g)s.update('groups',g.id,{studentIds:g.studentIds.filter(x=>x!==id)},'me');return true}
function deleted(){const s=open();return s.list('people','roster',true).filter(p=>p.deletedAt).sort((a,b)=>String(b.deletedAt).localeCompare(a.deletedAt)).slice(0,10)
 .map(p=>{const gid=(p.roles[0]||{}).groupId,g=s.find('groups',gid);return {id:p.id,name:p.name,group:g?g.name:'',gid}})}
function restore(id){const s=open(),p=s.find('people',id);if(!p||!p.deletedAt)return false;const gid=(p.roles[0]||{}).groupId,g=s.find('groups',gid);if(!g)return false;
 if(has(g.name,p.name))return false;s.restore('people',id,'me');s.update('groups',g.id,{studentIds:g.studentIds.concat(id)},'me');return true}
// замена состава (загрузка из базы): добавляет недостающих, никого не удаляет
function merge(list){let n=0;(list||[]).forEach(g=>(g.students||[]).forEach(x=>{if(add(g.name,x.name||x))n++}));return n}
const api={open,groups,students,all,add,addMany,rename,move,remove,deleted,restore,merge,has,GROUPS:GROUPS.map(x=>x[1]),reset(){store=null}};
root.NatijaRoster=api;
if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof self!=='undefined'?self:this);
