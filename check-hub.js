// 허브 예시 숫자가 계산기 모듈 결과와 같은지 확인: node root-site/check-hub.js
const assert = require('assert'), fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const a = require('../site/calc.js'), s = require('../severance-site/sev.js');
const won = n => Math.round(n).toLocaleString('en-US');
const p20 = a.calcPay(10700, 20), p40 = a.calcPay(10700, 40);
const sev = s.calcSeverance({ join: '2024-03-01', leave: '2027-02-28', monthPay: 3000000, bonus: 0, leavePay: 0 });
for (const v of [won(p20.holidayPay), won(p20.weekPay), won(p20.monthPay), won(p40.monthPay), won(10320 * 209), won(sev.severance), won(sev.avgDaily), won(sev.serviceDays)])
  assert(html.includes(v), '허브에 없는 값: ' + v);
assert.strictEqual(p40.monthPay, 2236300); // 고용노동부 공식 월 환산액
// 분야별 재배열 뒤에도 도구 카드가 빠지거나 겹치지 않는지: tool-nav.py 목록 = 허브 카드(무료 서식 제외)
const navSlugs = [...fs.readFileSync(path.join(__dirname, '../tool-nav.py'), 'utf8').matchAll(/^\s+\("([a-z0-9-]+)",/gm)].map(m => m[1]);
const cardSlugs = [...html.matchAll(/<a class="card" href="\/([^/"]+)\/">/g)].map(m => m[1]).filter(s => s !== 'free-templates');
assert.deepStrictEqual([...cardSlugs].sort(), [...navSlugs].sort(), '허브 카드와 내비 목록이 다름');
console.log('허브 예시값 검증 통과');
