import test from 'node:test';
import assert from 'node:assert/strict';
const load=()=>import('../src/experiments/visual/state.ts');
const a='business-report',b='science-illustration',ctx='learn';
test('same_scene_focus_keeps_palette',async()=>{
 const {createVisualState,changeParameter}=await load(); const s=createVisualState('S01',a,ctx);
 const x=changeParameter(s,'palette.accent','#ab1234'); const y=changeParameter(x,'typography.title.size',48);
 assert.equal(y.values['palette.accent'],'#ab1234');assert.equal(y.values['typography.title.size'],48);
 assert.notEqual(s.values['palette.accent'],'#ab1234');assert.throws(()=>changeParameter(y,'bad',1));assert.throws(()=>changeParameter(y,'typography.title.size',NaN));
});
test('switch_scene_retains_target',async()=>{
 const {createVisualSession,changeParameter}=await load();const session=createVisualSession();
 const x=session.get('S01',a,ctx);session.save(changeParameter(x,'palette.accent','#ff0000'));
 const y=session.get('S02',b,ctx);session.save(changeParameter(y,'palette.accent','#0000ff'));
 assert.equal(session.get('S01',a,ctx).values['palette.accent'],'#ff0000');assert.equal(session.get('S02',b,ctx).values['palette.accent'],'#0000ff');
 assert.notEqual(session.get('S01',a,'task:1').values['palette.accent'],'#ff0000');assert.throws(()=>session.get('S01',b,ctx));
});
test('readonly_baseline_not_mutated',async()=>{
 const {createVisualState,changeParameter,baseline}=await load();const s=createVisualState('S01',a,ctx),base=baseline('S01',a);
 assert.ok(Object.isFrozen(base));assert.ok(Object.isFrozen(s.values));assert.throws(()=>{(base as any)['palette.accent']='#000000'});
 const x=changeParameter(s,'palette.accent','#ff0000');assert.equal(base['palette.accent'],'#b56d2e');assert.notEqual(x.values,base);
});
test('reset_focus_only',async()=>{
 const {createVisualState,changeParameter,resetFocus,resetScene}=await load();let s=createVisualState('S01',a,ctx);
 s=changeParameter(changeParameter(s,'palette.accent','#ff0000'),'typography.title.size',48);
 const t=resetFocus(s,'palette');assert.equal(t.values['palette.accent'],'#b56d2e');assert.equal(t.values['typography.title.size'],48);
 assert.equal(resetScene(t).values['typography.title.size'],32);assert.throws(()=>resetFocus(t,'bad' as any));
});
test('transfer_rejects_incompatible_or_stale_target',async()=>{
 const {createVisualState,changeParameter,previewTransfer,applyTransfer}=await load();const source=changeParameter(createVisualState('S01',a,ctx),'palette.accent','#ff0000'),target=createVisualState('S02',b,ctx);
 const p=previewTransfer(source,target,['palette.accent','unknown']);assert.equal(p.entries.length,1);assert.equal(p.rejected.length,1);assert.equal(target.values['palette.accent'],'#7657a5');
 assert.equal(applyTransfer(target,p).ok,false);const valid=previewTransfer(source,target,['palette.accent']);const out=applyTransfer(target,valid);assert.ok(out.ok);if(out.ok)assert.equal(out.value.values['palette.accent'],'#ff0000');
 assert.equal(applyTransfer(changeParameter(target,'typography.title.size',45),valid).ok,false);
 assert.equal(applyTransfer({...target,revision:target.revision,values:{...target.values,'palette.accent':'#123456'}},valid).ok,false);
 assert.equal(applyTransfer({...target,version:2} as any,valid).ok,false);
 assert.equal(applyTransfer(createVisualState('S02',b,'task:1'),valid).ok,false);
 assert.equal(previewTransfer(source,createVisualState('S02',b,'task:1'),['palette.accent']).entries.length,0);
});
test('two_instances_independent',async()=>{
 const {createVisualState,changeParameter}=await load();const x=createVisualState('S01',a,ctx),y=createVisualState('S01',a,ctx);
 assert.notEqual(x.values,y.values);const changed=changeParameter(x,'palette.accent','#000000');assert.equal(y.values['palette.accent'],'#b56d2e');assert.equal(changed.values['palette.accent'],'#000000');
});
test('dispose_one_does_not_affect_other',async()=>{
 const {createVisualSession,changeParameter}=await load();const session=createVisualSession();const x=session.get('S01',a,ctx),y=session.get('S01',a,'task:1');session.save(changeParameter(y,'palette.accent','#000000'));
 session.dispose();assert.throws(()=>session.get('S01',a,ctx));assert.equal(x.values['palette.accent'],'#b56d2e');assert.equal(y.values['palette.accent'],'#b56d2e');
 const other=createVisualSession();assert.equal(other.get('S01',a,ctx).values['palette.accent'],'#b56d2e');
});
