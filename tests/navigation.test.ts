import test from 'node:test';
import assert from 'node:assert/strict';
const load=()=>import('../src/app/navigation.ts');
test('learn_without_task',async()=>{
  const {createNavigation}=await load(); const nav=createNavigation();
  assert.equal(nav.getContext().route,'learn'); assert.equal(nav.getContext().taskId,null);
  assert.equal(nav.openUnit('U06-05'),true); assert.equal(nav.getContext().unitId,'U06-05');
  assert.equal(nav.getContext().taskId,null); assert.equal(nav.getContext().taskName,null);
  nav.switchRoute('create'); assert.equal(nav.getContext().taskId,null);
});
test('task_route_preserved_when_opening_unit',async()=>{
  const {createNavigation}=await load();const nav=createNavigation();nav.openUnit('U06-07');nav.switchRoute('create');
  assert.equal(nav.createTask('   '),false); assert.equal(nav.createTask('季度经营汇报'),true);
  const task=nav.getContext().taskId;assert.ok(task);nav.openUnit('U06-05');nav.toggleBrief();
  assert.equal(nav.getContext().route,'create');assert.equal(nav.getContext().taskId,task);assert.equal(nav.getContext().briefOpen,true);
  nav.switchRoute('learn');assert.equal(nav.getContext().unitId,'U06-07');assert.equal(nav.getContext().taskId,null);assert.equal(nav.getContext().briefOpen,false);
  nav.switchRoute('create');assert.equal(nav.getContext().unitId,'U06-05');assert.equal(nav.getContext().taskId,task);assert.equal(nav.getContext().taskName,'季度经营汇报');
  nav.returnToTask();assert.equal(nav.getContext().unitId,null);assert.equal(nav.getContext().taskId,task);nav.resumeTaskUnit();assert.equal(nav.getContext().unitId,'U06-05');
  assert.equal(nav.createTask('其他任务'),false);
});
test('search_returns_same_unit',async()=>{
  const {createNavigation,lookupUnits}=await load();const nav=createNavigation();
  const hit=lookupUnits('色板').find(x=>x.unitId==='U06-05')!;assert.ok(hit);assert.ok(hit.path.includes('视觉风格与画面设计'));
  nav.openUnit('U06-05');const id=nav.getContext().unitId;nav.openUnit(hit.unitId,hit.moduleId);assert.equal(nav.getContext().unitId,id);
  assert.equal(lookupUnits('不存在的单元').length,0);assert.equal(lookupUnits('色板','missing').length,0);
});
test('collapsed_navigation_has_return',async()=>{
  const {createNavigation}=await load();const nav=createNavigation();nav.openUnit('U11-01');nav.toggleNavigation();
  assert.equal(nav.getContext().navigationCollapsed,true);nav.toggleNavigation();assert.equal(nav.getContext().navigationCollapsed,false);assert.equal(nav.getContext().unitId,'U11-01');
});
test('unavailable_unit_has_no_fake_experiment',async()=>{
  const {createNavigation,unitAccess}=await load();const nav=createNavigation();nav.openUnit('U06-05');const before=nav.getContext();
  assert.equal(nav.openUnit('U06-01'),false);assert.deepEqual(nav.getContext(),before);assert.equal(nav.openUnit('unknown'),false);
  assert.deepEqual(unitAccess('U06-01'),{knowledge:false,experiment:false});assert.deepEqual(unitAccess('U06-05'),{knowledge:true,experiment:false});
});
