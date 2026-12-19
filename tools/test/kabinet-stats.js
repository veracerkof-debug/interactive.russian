// Чистые функции статистики и состав групп (без браузера): расчёты, старые попытки без полей разбора, CSV, демо-данные, аудит состава.
global.self=global;const N=require('../../kabinet/core/natija-core.js');global.Natija=N;
const SX=require('../../kabinet/stats/stats.js'),DEMO=require('../../kabinet/stats/demo.js'),RO=(()=>{global.window=undefined;return require('../../kabinet/stats/roster.js')})();
let bad=0,n=0;const ok=(c,...a)=>{n++;if(!c){bad++;console.log('ОШИБКА',...a)}};
const stu=[];for(let i=0;i<20;i++)stu.push({id:'s'+i,name:'Ученик '+i,group:i<10?'Б':'Ц',ab:.3+.035*i,eff:.5+.02*i,slope:0});
const a=DEMO.build({students:stu}),b=DEMO.build({students:stu});
ok(JSON.stringify(a)===JSON.stringify(b),'демо детерминировано');ok(a.assignments.length===6&&a.groups.length===2,'демо: 6 заданий, 2 группы');
const D=SX.prep(a),o=SX.overview(D,'');ok(o.nAsg===6&&o.pairs===60&&o.done<=o.opened&&o.opened<=o.pairs,'обзор: согласованные числа',JSON.stringify(o));
ok(o.avgPct>45&&o.avgPct<90,'демо: средний результат правдоподобен',o.avgPct);
// старые попытки (без l, sl, q) не ломают расчёты
const old={today:'2026-12-18',groups:[{name:'Б',students:[{id:1,name:'Ёлка Старая'}]}],assignments:[{code:'AAAAAA1',title:'Т',chapter:'zvuki',group_name:'Б',created:'2026-12-10T00:00:00Z',steps:{test:true}}],
 attempts:[{id:'o1',code:'AAAAAA1',name:'елка  старая',status:'done',score:3,max:4,answers:[{i:0,a:'x',ok:1,ms:1}],violations:[],steps:{},started_at:'2026-12-11T10:00:00Z',finished_at:'2026-12-11T10:05:00Z'}]};
const P=SX.prep(old),c=SX.studentCard(P,'елка старая');ok(c&&c.avgPct===75&&c.rows[0].grade===4,'ё/е и пробелы в имени не мешают сопоставлению',JSON.stringify(c&&c.avgPct));
ok(SX.assignmentCard(P,'AAAAAA1').q.list.length===0&&SX.assignmentCard(P,'AAAAAA1').q.old===1,'старые попытки: разбора нет, но не падает');
ok(SX.weakMap(P,'Б').cols.length===0,'карта пуста без данных по урокам');
ok(SX.csv(P,'').charCodeAt(0)===0xFEFF&&SX.csv(P,'').includes(';'),'CSV с BOM и «;»');
// состав: аудит, мягкое удаление, дубли, перенос
RO.open({adapter:N.adapters.memory(),fresh:true});
ok(RO.addMany('Б','Аня\nБоря\nаня\n- Вера').added===3&&RO.students('Б').length===3,'вставка списка без повторов');
const id=RO.students('Б')[0].id;ok(RO.move(id,'Ц')&&RO.students('Ц').length===1&&RO.students('Б').length===2,'перенос');
ok(RO.remove(id)&&RO.students('Ц').length===0&&RO.deleted().length===1,'мягкое удаление');ok(RO.restore(id)&&RO.students('Ц').length===1,'восстановление');
ok(RO.rename(id,'Аня Новая')&&RO.students('Ц')[0].name==='Аня Новая','переименование');ok(RO.open().history().length>=8,'аудит состава');
console.log(bad?`kabinet-stats: ОШИБОК ${bad}`:`kabinet-stats: всё в порядке (${n} проверок)`);process.exit(bad?1:0);
