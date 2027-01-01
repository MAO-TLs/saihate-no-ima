import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {scriptDataHref} from '../app/script/reader-data.mjs';

const read = name => JSON.parse(readFileSync(new URL('../public/script-data/' + name, import.meta.url)));
test('v1.1.5 corrections carried into the revised reader and search corpus', () => {
  const corpus = read('concordance.json').routes.flatMap(r => r.scripts.flatMap(s => s.lines));
  for (const [id, expected] of [
    ['0008:005406', '(I don’t know what you’d call it. But just a second ago I was definitely...)'],
    ['0013:013418', /^She pushed her tongue inside/],
    ['0169:000023', /^“Surely you've wanted to understand/],
    ['0170:000022', 'Without warning he heard himself named. The voice seemed very far away.'],
  ]) {
    const row = read(id.slice(0,4)+'.json').lines.find(r => r.sourceId === id);
    if (typeof expected === 'string') assert.equal(row.english, expected);
    else assert.match(row.english, expected);
    assert.equal(corpus.find(r => r[0] === row.ref)[5], row.english);
  }
});

test('v1.1.5 exact recurrences remain exact', () => {
  const rows = new Map();
  for (const file of ['0007.json', '0013.json', '0169.json', '0170.json']) {
    for (const row of read(file).lines) rows.set(row.sourceId, row);
  }
  for (const [left, right] of [
    ['0013:013418', '0169:000111'],
    ['0169:000023', '0013:013807'],
    ['0170:000022', '0007:000036'],
  ]) {
    assert.equal(rows.get(left).japanese, rows.get(right).japanese);
    assert.equal(rows.get(left).english, rows.get(right).english);
  }
});

test('current reader metadata and cache revision match', () => {
  assert.equal(read('index.json').version, '2.0.0');
  assert.equal(
    new URL(scriptDataHref('0008.json'), 'https://example.com/script/').searchParams.get('rev'),
    'v2.0.0-af9624b2f585f809',
  );
});
