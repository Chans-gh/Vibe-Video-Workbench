import {newId} from '../domain/task.ts';
import {catalog,findUnit,searchUnits} from '../content/catalog.ts';
import type {Catalog} from '../content/types.ts';
export type Route='learn'|'create';
type Position={moduleId:string;unitId:string|null};
export type RouteContext=Readonly<Position&{route:Route;taskId:string|null;taskName:string|null;navigationCollapsed:boolean;briefOpen:boolean;canResumeTaskUnit:boolean}>;
export type RouteTarget={route:Route;moduleId:string;unitId?:string|null;taskId?:string|null};
export function unitAccess(id:string,c:Catalog=catalog){const u=findUnit(id,c);return {knowledge:!!u?.knowledge&&u.coverage!=='candidate',experiment:u?.availability==='available'};}
export function unitPath(moduleId:string,unitId:string,c:Catalog=catalog):string[]|undefined{
  const m=c.modules.find(x=>x.id===moduleId);if(!m)return;
  const nodes=new Map(c.nodes.map(n=>[n.id,n]));const seen=new Set<string>();
  function visit(id:string):string[]|undefined{if(seen.has(id))return;seen.add(id);const n=nodes.get(id);if(!n)return;
    if(n.kind==='unit')return n.unitId===unitId?[n.title]:undefined;
    for(const child of n.children){const p=visit(child);if(p)return [n.title,...p];}
  }
  for(const root of m.rootIds){const p=visit(root);if(p)return [m.title,...p];}
}
export function lookupUnits(query:string,moduleId?:string,c:Catalog=catalog){
  return c.modules.filter(m=>!moduleId||m.id===moduleId).flatMap(m=>searchUnits(query,m.id,c).map(hit=>({...hit,moduleId:m.id,path:unitPath(m.id,hit.unitId,c)??[m.title,hit.title],...unitAccess(hit.unitId,c)})));
}
export function createNavigation(c:Catalog=catalog){
  const initial=c.modules[0]?.id;if(!initial)throw Error('No catalog module');
  let route:Route='learn';let positions:Record<Route,Position>={learn:{moduleId:initial,unitId:null},create:{moduleId:initial,unitId:null}};
  let task:Readonly<{id:string;name:string}>|null=null;let previousTaskUnit:Position|null=null;let collapsed=false;let brief=false;
  const listeners=new Set<()=>void>();
  const snapshot=():RouteContext=>Object.freeze({...positions[route],route,taskId:route==='create'?task?.id??null:null,taskName:route==='create'?task?.name??null:null,navigationCollapsed:collapsed,briefOpen:route==='create'&&!!task&&brief,canResumeTaskUnit:route==='create'&&!!task&&!!previousTaskUnit});
  let context=snapshot();function emit(){context=snapshot();listeners.forEach(fn=>fn());}
  function navigate(target:RouteTarget):boolean{
    if(target.route!=='learn'&&target.route!=='create')return false;
    if(target.taskId!==undefined&&target.taskId!==(target.route==='create'?task?.id??null:null))return false;
    if(!c.modules.some(m=>m.id===target.moduleId))return false;
    const id=target.unitId??null;if(id&&(!unitAccess(id,c).knowledge||!unitPath(target.moduleId,id,c)))return false;
    if(target.route==='create'&&id&&!task)return false;
    route=target.route;positions={...positions,[route]:{moduleId:target.moduleId,unitId:id}};
    if(route==='create'&&id)previousTaskUnit=positions.create;
    if(route==='create'&&!id)brief=false;emit();return true;
  }
  return {getContext:()=>context,subscribe(fn:()=>void){listeners.add(fn);return()=>{listeners.delete(fn);};},navigate,
    switchRoute(next:Route){return navigate({route:next,...positions[next]});},
    openUnit(id:string,moduleId=context.moduleId){return navigate({route,moduleId,unitId:id});},
    selectModule(moduleId:string){return navigate({route,moduleId});},
    createTask(name:string,fromLearning=false,id=newId()){const trimmed=name.trim();if((route!=='create'&&!fromLearning)||task||!trimmed||trimmed.length>100)return false;task=Object.freeze({id,name:trimmed});emit();return true;},
    returnToTask(){if(route!=='create'||!task)return false;return navigate({route,moduleId:context.moduleId});},
    resumeTaskUnit(){if(route!=='create'||!task||!previousTaskUnit)return false;return navigate({route,...previousTaskUnit});},
    toggleNavigation(){collapsed=!collapsed;emit();},
    toggleBrief(){if(route!=='create'||!task)return false;brief=!brief;emit();return true;}
  };
}
