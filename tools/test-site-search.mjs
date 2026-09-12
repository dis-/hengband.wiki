// Exercise the generated browser script without external test dependencies.
// Usage: node tools/test-site-search.mjs /path/to/site/app.js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const app = readFileSync(process.argv[2], 'utf8');
const entries = [
  { ja: 'ドラゴン', en: 'Dragon', url: 'dragon.html', t: 'モンスター' },
  { ja: 'どらごん', en: 'Hiragana', url: 'hiragana.html', t: 'ページ' },
  { ja: 'ヴァンパイア', en: 'Vampire', url: 'vampire.html', t: 'モンスター' },
  { ja: '魔法の書', en: 'Magic Book', url: 'magic.html', t: 'アイテム' },
];
const listeners = {};
const input = { value: 'どらごん', addEventListener: (name, fn) => { listeners[name] = fn; } };
const box = { innerHTML: '', className: '', contains: () => false };
let loadIndex;
runInNewContext(app, {
  document: {
    getElementById: id => id === 'search' ? input : box,
    querySelectorAll: () => [],
    addEventListener: () => {},
  },
  location: { pathname: '/index.html', hash: '' },
  fetch: () => new Promise(resolve => { loadIndex = resolve; }),
  setTimeout: fn => { fn(); return 1; },
  clearTimeout: () => {},
});
loadIndex({ json: async () => entries });
await new Promise(resolve => setImmediate(resolve));
assert.match(box.innerHTML, /dragon.html/, 'input before index loading must be searched');
const search = query => {
  input.value = query;
  listeners.input();
  return box.innerHTML;
};
const dragons = search('ドラゴン');
assert.match(dragons, /dragon.html/);
assert.match(dragons, /hiragana.html/);
assert.match(dragons, />ドラゴン</, 'preserve original display labels');
assert.match(dragons, />どらごん</);
for (const q of ['どらごん', 'ﾄﾞﾗｺﾞﾝ', 'ト\u3099ラコ\u3099ン', '　どらゴン　']) {
  assert.equal(search(q), dragons, q);
}
for (const q of ['ゔぁんぱいあ', 'ｳﾞｧﾝﾊﾟｲｱ', 'う\u3099ぁんぱいあ']) {
  assert.match(search(q), /vampire.html/, q);
}
assert.equal(search('DRAGON'), search('dragon'));
assert.match(search('魔法'), /magic.html/);
assert.equal(search('とらこん'), '', 'do not discard voicing distinctions');
assert.equal(search('存在しない名前'), '');
assert.equal(box.className, 'results');
assert.equal(search('　 '), '');
console.log('PASS: kana variants, labels, case, kanji, empty/missing queries and async loading');
