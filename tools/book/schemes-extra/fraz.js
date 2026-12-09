'use strict';
const U = require('./_lib-g6/util');
// «Фразеологизмы»: frfix (слово, искажающее фразеологизм)
module.exports = h => ({
  drills: {
    frfix: C => { const F = C.FR_FIX; if (!F) return null;
      return { t: 'Найди слово-ошибку', items: U.wordStep(F.map(([s, idx, right, why]) => ({ s, idx, why: why + ' Правильно: ' + right + '.' })), 'Какое слово искажает фразеологизм?') };
    }
  },
  tables: {}
});
