import {scenes} from '../../content/visual-scenes.ts';
import type {Focus,Value,ParameterSpec,Identity,VisualState,TransferPlan,TransferEntry,Result} from './types.ts';
const specs:readonly ParameterSpec[]=Object.freeze([
 Object.freeze({semanticKey:'palette.accent',focus:'palette',type:'color',unit:'hex-rgb',version:1}),
 Object.freeze({semanticKey:'typography.title.size',focus:'typography',type:'number',unit:'logical-px',version:1,min:16,max:72}),
 Object.freeze({semanticKey:'aspect.ratio',focus:'aspect-ratio',type:'enum',unit:'width:height',version:1,options:Object.freeze(['16:9','9:16','1:1'])})
]);
export function sceneFor(sceneId:string,environmentId:string){const s=scenes.find(x=>x.id===sceneId&&x.environmentId===environmentId);if(!s)throw Error('Unknown scene/environment');return s;}
export function schema(sceneId:string,environmentId:string){sceneFor(sceneId,environmentId);return specs;}
export function baseline(sceneId:string,environmentId:string):Readonly<Record<string,Value>>{
 sceneFor(sceneId,environmentId);return Object.freeze({'palette.accent':sceneId==='S01'?'#b56d2e':'#7657a5','typography.title.size':32,'aspect.ratio':'16:9'});
}
function identity(s:Identity):Identity{return Object.freeze({sceneId:s.sceneId,environmentId:s.environmentId,contextId:s.contextId,version:s.version});}
export function sameIdentity(a:Identity,b:Identity){return a.sceneId===b.sceneId&&a.environmentId===b.environmentId&&a.contextId===b.contextId&&a.version===b.version;}
function spec(s:Identity,key:string){return schema(s.sceneId,s.environmentId).find(x=>x.semanticKey===key);}
function valid(p:ParameterSpec|undefined,v:unknown):v is Value{return !!p&&(p.type==='color'?typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v):p.type==='number'?typeof v==='number'&&Number.isFinite(v)&&v>=p.min!&&v<=p.max!:typeof v==='string'&&!!p.options?.includes(v));}
export function validateState(s:VisualState){const fields=schema(s.sceneId,s.environmentId);if(s.version!==1||!s.contextId.trim()||!Number.isSafeInteger(s.revision)||s.revision<0||Object.keys(s.values).length!==fields.length||fields.some(p=>!Object.prototype.hasOwnProperty.call(s.values,p.semanticKey)||!valid(p,s.values[p.semanticKey])))throw Error('Invalid visual state');}
function make(s:Identity,revision:number,values:Readonly<Record<string,Value>>):VisualState{const x=Object.freeze({...identity(s),revision,values:Object.freeze({...values})});validateState(x);return x;}
export function createVisualState(sceneId:string,environmentId:string,contextId:string):VisualState{return make({sceneId,environmentId,contextId,version:1},0,baseline(sceneId,environmentId));}
export function changeParameter(s:VisualState,key:string,value:Value):VisualState{validateState(s);if(!valid(spec(s,key),value))throw Error('Invalid parameter '+key);return make(s,s.revision+1,{...s.values,[key]:value});}
export function resetFocus(s:VisualState,focus:Focus):VisualState{validateState(s);const fields=schema(s.sceneId,s.environmentId).filter(p=>p.focus===focus);if(!fields.length)throw Error('Unknown focus');const values={...s.values},base=baseline(s.sceneId,s.environmentId);for(const p of fields)values[p.semanticKey]=base[p.semanticKey];return make(s,s.revision+1,values);}
export function resetScene(s:VisualState):VisualState{validateState(s);return make(s,s.revision+1,baseline(s.sceneId,s.environmentId));}
function compatible(a:ParameterSpec|undefined,b:ParameterSpec|undefined){return !!a&&!!b&&a.semanticKey===b.semanticKey&&a.type===b.type&&a.unit===b.unit&&a.version===b.version;}
export function previewTransfer(source:VisualState,target:VisualState,keys:readonly string[]):TransferPlan{
 validateState(source);validateState(target);const entries:TransferEntry[]=[],rejected:string[]=[];
 for(const key of new Set(keys)){const a=spec(source,key),b=spec(target,key);if(source.contextId!==target.contextId||sameIdentity(source,target)||!compatible(a,b)||!valid(b,source.values[key]))rejected.push(key);else entries.push(Object.freeze({key,before:target.values[key],after:source.values[key]}));}
 return Object.freeze({source:identity(source),target:identity(target),targetRevision:target.revision,entries:Object.freeze(entries),rejected:Object.freeze(rejected)});
}
export function applyTransfer(target:VisualState,plan:TransferPlan):Result<VisualState>{
 try{validateState(target);if(!sameIdentity(target,plan.target)||plan.targetRevision!==target.revision||plan.source.contextId!==target.contextId||sameIdentity(plan.source,target)||plan.source.version!==1||plan.rejected.length||!plan.entries.length)return {ok:false,error:'Incompatible or stale transfer'};
 const values={...target.values},seen=new Set<string>();for(const e of plan.entries){if(seen.has(e.key)||target.values[e.key]!==e.before||!compatible(spec(plan.source,e.key),spec(target,e.key))||!valid(spec(target,e.key),e.after))return {ok:false,error:'Incompatible or stale field'};seen.add(e.key);values[e.key]=e.after;}
 return {ok:true,value:make(target,target.revision+1,values)};
 }catch{return {ok:false,error:'Invalid transfer'};}
}
export function createVisualSession(){
 const states=new Map<string,VisualState>(),active=new Map<string,string>();let disposed=false;
 function live(){if(disposed)throw Error('Session disposed');}
 function key(s:Identity){return JSON.stringify([s.contextId,s.sceneId,s.environmentId,s.version]);}
 return {get(sceneId:string,environmentId:string,contextId:string){live();const id={sceneId,environmentId,contextId,version:1} as const;const k=key(id);let s=states.get(k);if(!s){s=createVisualState(sceneId,environmentId,contextId);states.set(k,s);}return s;},save(s:VisualState){live();validateState(s);const k=key(s),old=states.get(k);if(!old||s.revision<=old.revision)throw Error('Stale or unknown state');states.set(k,make(s,s.revision,s.values));},activeScene(contextId:string){live();return active.get(contextId)??'S01';},selectScene(contextId:string,sceneId:string){live();if(!scenes.some(x=>x.id===sceneId))throw Error('Unknown scene');active.set(contextId,sceneId);},dispose(){states.clear();active.clear();disposed=true;}};
}
