import type {Catalog,Node,ValidationResult,UnitHit} from './types.ts';
import {units,dimensions} from './units.ts';
import {scenes} from './visual-scenes.ts';
const nodes:Node[]=dimensions.flatMap(([id,title])=>{
  const children=units.filter(u=>u.id.slice(1,3)===id.slice(1));
  return [{id,title,kind:'group',children:children.map(u=>'entry-'+u.id)} as Node,...children.map(u=>({id:'entry-'+u.id,title:u.title,kind:'unit',unitId:u.id} as Node))];
});
export const catalog:Catalog={modules:[{id:'professional-expression',title:'专业需求表达',rootIds:dimensions.map(([id])=>id)}],nodes,units,scenes,sources:[{id:'P1-UNITS',path:'docs/P1_TEACHING_UNITS.md',license:'research-reference'},{id:'P4-DESIGN',path:'docs/P4_SLICE_DESIGN.md',license:'project-design'},{id:'T-029',path:'docs/reused_source/T-029/quarterly_ops.csv',license:'MIT; docs/reused_source/LICENSE'}]};
export function validateCatalog(c:Catalog):ValidationResult{
  const errors:string[]=[];const ids=new Set<string>();
  for(const item of [...c.modules,...c.nodes,...c.units,...c.scenes,...c.sources]){if(!item.id.trim()||ids.has(item.id))errors.push('duplicate/empty id '+item.id);ids.add(item.id);}
  const nodeMap=new Map(c.nodes.map(n=>[n.id,n]));const unitMap=new Map(c.units.map(u=>[u.id,u]));const sceneMap=new Map(c.scenes.map(s=>[s.id,s]));const sourceIds=new Set(c.sources.map(s=>s.id));const reached=new Set<string>();const usedUnits=new Set<string>();const active=new Set<string>();
  function walk(id:string){if(active.has(id)){errors.push('cycle '+id);return;}if(reached.has(id))return;const n=nodeMap.get(id);if(!n){errors.push('missing node '+id);return;}active.add(id);if(n.kind==='group'){if(new Set(n.children).size!==n.children.length)errors.push('duplicate child '+id);n.children.forEach(walk);}else{if(!unitMap.has(n.unitId))errors.push('missing unit '+n.unitId);usedUnits.add(n.unitId);}active.delete(id);reached.add(id);}
  for(const m of c.modules){if(new Set(m.rootIds).size!==m.rootIds.length)errors.push('duplicate root '+m.id);m.rootIds.forEach(walk);}
  for(const n of c.nodes)if(!reached.has(n.id)){errors.push('unreachable node '+n.id);walk(n.id);}
  for(const u of c.units){if(!usedUnits.has(u.id))errors.push('unreachable unit '+u.id);if(!sourceIds.has(u.sourceId))errors.push('missing source '+u.sourceId);if(u.mediaIds.length)errors.push('unadmitted media '+u.id);if(u.coverage==='candidate'){if(u.focus||u.sceneIds.length||u.availability==='available')errors.push('candidate cannot be opened '+u.id);}else if(!u.focus||!u.knowledge||!u.sceneIds.length)errors.push('missing focus/scene/knowledge '+u.id);for(const id of u.sceneIds){const s=sceneMap.get(id);if(!s||!u.focus||!s.focuses.includes(u.focus))errors.push('invalid scene binding '+u.id+' '+id);}}
  for(const s of c.scenes){if(s.version!==1||!s.environmentId||!s.sourceIds.length||s.sourceIds.some(id=>!sourceIds.has(id)))errors.push('invalid scene/source '+s.id);}
  return {ok:errors.length===0,errors};
}
export function findUnit(id:string,c:Catalog=catalog){return c.units.find(u=>u.id===id);}
export function searchUnits(query:string,moduleId?:string,c:Catalog=catalog):UnitHit[]{
  const q=query.trim().toLowerCase();if(!q)return [];const matches=new Map<string,Set<string>>();const map=new Map(c.nodes.map(n=>[n.id,n]));const seen=new Set<string>();
  function walk(id:string){if(seen.has(id))return;seen.add(id);const n=map.get(id);if(!n)return;if(n.kind==='group'){n.children.forEach(walk);return;}const u=findUnit(n.unitId,c);if(!u||![u.id,u.title,n.title,u.knowledge?.core??''].some(s=>s.toLowerCase().includes(q)))return;const entries=matches.get(u.id)??new Set<string>();entries.add(n.id);matches.set(u.id,entries);}
  c.modules.filter(m=>moduleId===undefined||m.id===moduleId).forEach(m=>m.rootIds.forEach(walk));
  return c.units.filter(u=>matches.has(u.id)).map(u=>({unitId:u.id,title:u.title,coverage:u.coverage,availability:u.availability,entryIds:[...matches.get(u.id)!]}));
}
