import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const load=()=>import('../src/content/catalog.ts');
const fixture=()=>readFileSync(new URL('../docs/reused_source/T-029/quarterly_ops.csv',import.meta.url),'utf8');

test('catalog_rejects_duplicate_ids_and_cycles',async()=>{
  const {catalog,validateCatalog}=await load();
  assert.equal(validateCatalog(catalog).ok,true);
  const duplicate={...catalog,units:[...catalog.units,catalog.units[0]]};
  assert.equal(validateCatalog(duplicate).ok,false);
  const group=catalog.nodes.find(n=>n.kind==='group')!;
  const cycle={...catalog,nodes:catalog.nodes.map(n=>n.id===group.id?{...group,children:[...group.children,group.id]}:n)};
  assert.equal(validateCatalog(cycle).ok,false);
  const dangling={...catalog,nodes:catalog.nodes.map(n=>n.id===group.id?{...group,children:['missing']}:n)};
  assert.equal(validateCatalog(dangling).ok,false);
});
test('catalog_rejects_unadmitted_media',async()=>{
  const {catalog,validateCatalog}=await load();
  const bad={...catalog,units:catalog.units.map((u,i)=>i===0?{...u,mediaIds:['C-210']}:u)};
  assert.equal(validateCatalog(bad).ok,false);
});
test('catalog_has_62_candidate_units_only_two_complete_and_one_partial',async()=>{
  const {catalog}=await load();
  const expected=[...readFileSync(new URL('../docs/P1_TEACHING_UNITS.md',import.meta.url),'utf8').matchAll(/^### (U\d{2}-\d{2}) (.+)$/gm)].map(m=>[m[1],m[2]]);
  assert.equal(expected.length,62);assert.deepEqual(catalog.units.map(u=>[u.id,u.title]),expected);
  assert.deepEqual(catalog.units.filter(u=>u.coverage==='complete').map(u=>u.id),['U06-05','U06-07']);
  assert.deepEqual(catalog.units.filter(u=>u.coverage==='partial').map(u=>u.id),['U11-01']);
  assert.deepEqual(catalog.units.filter(u=>u.availability==='available').map(u=>u.id),['U06-05','U06-07','U11-01']);assert.ok(catalog.units.filter(u=>u.coverage==='candidate').every(u=>u.availability==='not-built'));
});
test('search_same_unit_across_entries',async()=>{
  const {catalog,findUnit,searchUnits}=await load();
  const u=findUnit('U06-05');assert.ok(u);assert.equal(searchUnits('色板')[0].unitId,u.id);
  assert.equal(searchUnits('U06-05','professional-expression')[0].unitId,u.id);
  assert.equal(searchUnits('色板','unknown').length,0);
  assert.equal(searchUnits('   ').length,0);
  assert.equal(findUnit('unknown'),undefined);
  assert.equal(catalog.nodes.filter(n=>n.kind==='unit'&&n.unitId===u.id).length,1);
});
test('quarterly_data_totals_98',async()=>{
  const {catalog}=await load();const {parseQuarterlyRevenue,quarterlyCsv}=await import('../src/content/visual-scenes.ts');
  assert.equal(quarterlyCsv,fixture());const rows=parseQuarterlyRevenue(quarterlyCsv);
  assert.deepEqual(rows.map(r=>r.revenue),[18.4,22.1,25.6,31.9]);assert.equal(rows.reduce((s,r)=>s+r.revenue,0),98);
  assert.deepEqual(catalog.scenes.find(s=>s.id==='S01')?.quarters,rows);
  assert.throws(()=>parseQuarterlyRevenue('quarter,revenue_m\nQ1,5'));
});
test('second_test_module_no_shell_change',async()=>{
  const {catalog,validateCatalog,searchUnits,findUnit}=await load();
  const second={...catalog,modules:[...catalog.modules,{id:'test-module',title:'测试模块',rootIds:['test-root']}],nodes:[...catalog.nodes,{id:'test-root',kind:'group' as const,title:'测试',children:['test-entry']},{id:'test-entry',kind:'unit' as const,title:'色板角色',unitId:'U06-05'}]};
  assert.equal(validateCatalog(second).ok,true);
  const hit=searchUnits('色板','test-module',second)[0];assert.equal(hit.unitId,'U06-05');assert.deepEqual(hit.entryIds,['test-entry']);assert.equal(findUnit(hit.unitId,second),findUnit('U06-05'));
  assert.equal(catalog.modules.length,1);
});
