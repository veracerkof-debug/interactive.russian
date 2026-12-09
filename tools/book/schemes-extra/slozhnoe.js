'use strict';
const U = require('./_lib-g6/util');
// «Сложное предложение»: szparts (границы частей)
module.exports = h => ({
  drills: { szparts: C => { const P = C.SZ_PARTS; if (!P) return null; return { t: 'Разделить на части', items: U.partsItems(P.map(([s, cuts, , why]) => ({ s, cuts, why }))) }; } },
  tables: {}
});
