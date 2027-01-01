// Собрано tools/tg_sborka.js из kabinet/kalendar.js. Руками не править.
const window={};
// Учебный год: четверти и каникулы. Одни даты для кабинета учителя и страницы ученика.
// Зима 2026/27: каникулы с 21 декабря (слово владельца 01.01.2027) по 17 января включительно (приказ министерства № 128 от 16.12.2026,
// он касается и частных школ). Первый учебный день учитель может назвать сам («Ученики и расписание»): он хранится у групп (поле back)
// и приходит сюда через set(). Пока не назвал, дата считается примерной. Остальные границы четвертей угаданы, владелец их не называл.
(function(){'use strict';
const YEARS={2026:[['09-02','10-31'],['11-10','12-20'],['01-18','03-20'],['03-30','05-25']]},ANY=[['09-02','10-31'],['11-10','12-27'],['01-12','03-20'],['03-30','05-25']];
let back='';
const pad=n=>String(n).padStart(2,'0'),now=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const C={
// четверти того учебного года, в который попадает день; plain — без даты, названной учителем
quarters(d,plain){d=d||now();const y=+d.slice(0,4),y0=+d.slice(5,7)>=8?y:y-1,q=(YEARS[y0]||ANY).map(r=>r.map(x=>(+x.slice(0,2)>=8?y0:y0+1)+'-'+x));if(!plain&&C.fits(back,q))q[2][0]=back;return q},
fits:(b,q)=>/^\d{4}-\d{2}-\d{2}$/.test(b||'')&&b>q[1][1]&&b<q[2][1],
set(b){back=b||''},
// каникулы, в которые попадает день: from и to включительно, back — первый учебный день, sure — его назвал учитель
hol(d){d=d||now();const q=C.quarters(d);for(let i=0;i<3;i++)if(d>q[i][1]&&d<q[i+1][0])return{after:i,from:q[i][1],back:q[i+1][0],sure:i!==1||C.fits(back,q)};return null},
off:d=>!!C.hol(d),
// первый урок группы не раньше дня d: days — дни недели уроков
first(days,d){if(!days||!days.length)return null;const[y,m,x]=(d||now()).split('-').map(Number),t=new Date(y,m-1,x);for(let i=0;i<60;i++){const s=t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate());if(days.includes(t.getDay())&&!C.off(s))return s;t.setDate(t.getDate()+1)}return null}
};
window.KabCal=C})();
export const KabCal=window.KabCal;
