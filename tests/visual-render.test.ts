import test from 'node:test';
import assert from 'node:assert/strict';
import {createVisualState,changeParameter,resetFocus} from '../src/experiments/visual/state.ts';
import {scenes} from '../src/content/visual-scenes.ts';
const load=()=>import('../src/experiments/visual/renderer.ts');
const start=(scene=scenes[0])=>createVisualState(scene.id,scene.environmentId,'learn');
const view={width:640,height:640};
test('five_palette_roles_and_atomic_swap',async()=>{
 const {swapColors,resetParameter}=await load();let s=start();for(const [i,role] of ['background','primary','secondary','accent','text'].entries())s=changeParameter(s,'palette.'+role,['#abcdef','#123456','#fedcba','#881122','#334455'][i]);
 const before=s.values;const next=swapColors(s,'primary','accent');assert.equal(next.values['palette.primary'],'#881122');assert.equal(next.values['palette.accent'],'#123456');assert.deepEqual({...next.values,'palette.primary':before['palette.primary'],'palette.accent':before['palette.accent']},before);assert.throws(()=>swapColors(s,'primary','bogus'));assert.equal(resetParameter(next,'palette.accent').values['palette.accent'],'#b56d2e');assert.throws(()=>changeParameter(s,'palette.text','#abc'));
});
test('palette_geometry_uses_real_roles',async()=>{
 const {renderVisual}=await load();const m=renderVisual(start(),scenes[0],view);assert.equal(m.rects.filter(r=>r.role==='accent').length,1);assert.equal(m.rects.find(r=>r.role==='accent')?.fill,'#b56d2e');assert.ok(m.areas.primary>m.areas.accent&&m.areas.accent>0&&m.areas.secondary>0);assert.ok(Math.abs(Object.values(m.areas).reduce((a,b)=>a+b,0)-640*360)<1e-6);assert.equal(m.texts.find(t=>t.id==='total')?.text,'98.0');const bar=m.rects.find(r=>r.id==='Q4')!,value=m.texts.find(t=>t.id==='Q4-value')!;assert.equal(value.x,bar.x);assert.equal(value.y+value.height,bar.y);
});
test('all_fifteen_type_fields_independent_and_text_preserved',async()=>{
 const {renderVisual}=await load();for(const scene of scenes){let s=start(scene);const before=renderVisual(s,scene,view).texts.map(t=>[t.id,t.text]);for(const role of ['title','body','auxiliary'])for(const [key,val] of Object.entries({size:40,weight:900,spacing:8,lineHeight:2,align:'right'})){const field='typography.'+role+'.'+key,old=s.values;s=changeParameter(s,field,val);assert.deepEqual({...s.values,[field]:old[field]},old);}
 const m=renderVisual(s,scene,view);assert.deepEqual(m.texts.map(t=>[t.id,t.text]),before);for(const t of m.texts){assert.equal(t.style.size,40);assert.equal(t.style.weight,900);assert.equal(t.style.spacing,8);assert.equal(t.style.lineHeight,2);assert.equal(t.style.align,'right');assert.equal(t.lines.join(''),t.text);}assert.throws(()=>changeParameter(s,'typography.title.weight',450));assert.throws(()=>changeParameter(s,'typography.body.size',49));}
});
test('extreme_values_warn_without_changing_content',async()=>{
 const {validateVisual,renderVisual}=await load();let s=start(scenes[1]);s=changeParameter(s,'typography.body.size',48);s=changeParameter(s,'typography.body.spacing',8);s=changeParameter(s,'typography.body.lineHeight',2);assert.ok(validateVisual(s).some(o=>o.code==='text-overflow'));assert.equal(renderVisual(s,scenes[1],view).texts.find(t=>t.id==='body')?.text,scenes[1].text.body);assert.ok(validateVisual(changeParameter(s,'palette.text','#ffffff')).some(o=>o.code==='low-contrast'));
});
test('all_nine_ratio_strategies_uniform_geometry_and_same_content',async()=>{
 const {renderVisual}=await load();for(const scene of scenes){const original=renderVisual(start(scene),scene,view).texts.map(t=>[t.id,t.text]);for(const ratio of ['16:9','9:16','1:1'])for(const strategy of ['crop','letterbox','reflow']){let s=changeParameter(start(scene),'aspect.ratio',ratio);s=changeParameter(s,'aspect.strategy',strategy);const m=renderVisual(s,scene,view);const [w,h]=ratio.split(':').map(Number);assert.equal(m.frame.width/m.frame.height,w/h);assert.equal(m.transform.scaleX,m.transform.scaleY);assert.deepEqual(m.texts.map(t=>[t.id,t.text]),original);if(ratio==='9:16'&&strategy==='crop')assert.ok(m.loss>0);if(strategy==='letterbox'){assert.equal(m.loss,0);assert.ok(m.transform.x>=0&&m.transform.y>=0);}if(strategy==='reflow'){assert.equal(m.loss,0);assert.ok(m.rects.every(r=>r.x>=0&&r.y>=0&&r.x+r.width<=m.frame.width+1e-6&&r.y+r.height<=m.frame.height+1e-6));}}}
});
test('adoptable_fields_are_explicit_and_non_mutating',async()=>{
 const {getAdoptableFields}=await load();const s=start();assert.equal(getAdoptableFields('palette',s).length,5);assert.equal(getAdoptableFields('typography',s).length,15);const f=getAdoptableFields('aspect-ratio',s);assert.deepEqual(f.map(x=>x.key),['aspect.ratio','aspect.strategy']);assert.deepEqual(f[0],{key:'aspect.ratio',value:'16:9',unit:'width:height'});assert.equal(s.revision,0);assert.equal(resetFocus(s,'typography').values['aspect.ratio'],'16:9');
});
