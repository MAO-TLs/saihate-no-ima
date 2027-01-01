import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {scriptDataHref} from '../app/script/reader-data.mjs';
const read = name => JSON.parse(readFileSync(new URL('../public/script-data/'+name,import.meta.url)));
const sha = value=>createHash('sha256').update(value).digest('hex');
const index=read('index.json');
const refs=new Map(),rows=new Map();
for(const route of index.routes)for(const s of route.scripts)for(const r of read(s.file).lines){
 assert(!refs.has(r.ref));refs.set(r.ref,r);
 if(r.sourceId){assert(!rows.has(r.sourceId));rows.set(r.sourceId,r);}
}
test('every v2 English field matches the manuscript, including line breaks',()=>{
 assert.equal(rows.size,46618);
 for(const row of rows.values())assert.doesNotMatch(row.english,/<\/?(?:i|em|b|strong)>/i,row.ref);
 const digest=sha([...rows.keys()].sort().map(id=>id+'\t'+sha(rows.get(id).english)+'\n').join(''));
 assert.equal(digest,readFileSync(new URL('fixtures/v2.sha256',import.meta.url),'utf8').trim());
 assert.equal(new URL(scriptDataHref('index.json'),'https://example.org/script/').searchParams.get('rev'),'v'+index.version+'-'+digest.slice(0,16));
});
test('reader, search, and preview rows agree in both languages',()=>{
 const search=read('concordance.json'), previews=read('hyperlink-entries.json');
 for(const doc of [index,search,previews])assert.equal(doc.version,'2.0.0');
 const seen=new Set();
 for(const route of search.routes)for(const script of route.scripts)for(const line of script.lines){
  const r=refs.get(line[0]);assert(r&&!seen.has(r.ref));seen.add(r.ref);
  for(const [i,k] of search.fields.entries())if(k in r)assert.deepEqual(line[i],r[k],r.ref+' '+k);
 }
 assert.equal(seen.size,46629);assert.equal(seen.size,refs.size);
 assert.equal(Object.keys(previews.entries).length,161);
 for(const [dest,entry] of Object.entries(previews.entries)){
  assert.equal(entry.targetRef,dest);assert(refs.has(dest));
  for(const r of entry.lines)assert.deepEqual(r,refs.get(r.ref),r.ref);
 }
});
test('ballistics objectives keep the lead-in and two distinct items',()=>{
 assert.match(rows.get('0135:000110').english,/two objectives:$/);
 assert.deepEqual(rows.get('0135:000112').english.split('\n'),[
  '1. Prevent backflow (Anti-Access)',
  '2. Neutralize the target or prevent further action (Stopping Power)']);
 assert.match(rows.get('0135:000114').english,/^The first is straightforward/);
});
test('book title and A Fund anchors retain full wording and destinations',()=>{
 for(const [id,label,destination] of [
  ['0013:002100','Rational Methods for Approaching the Opposite Sex','saihate:hyperlinks:0085:000009'],
  ['0010:005633','A Fund','saihate:story:0010:010600']]){
   const r=rows.get(id),link=r.hyperlinks[0];
   assert.equal(r.english.slice(link.start,link.end),label);
   assert.equal(link.targetRef,destination);
   assert.equal(link.preview,refs.get(destination).english);
 }
});
