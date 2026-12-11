import type {Result,Value} from '../experiments/visual/types.ts';
export type Scope={kind:'global'}|{kind:'local';text:string};
export type Reference={kind:'text'|'url'|'file';text:string};
export type Selection=Readonly<{id:string;unitId:string;sceneId:string;environmentId:string;contextId:string;version:1;fields:readonly Readonly<{key:string;value:Value;unit:string}>[]}>;
export type Draft=Readonly<{id:string;taskId:string;selection:Selection|null;text:string;scope:Readonly<Scope>;references:readonly Readonly<Reference>[]}>;
export type Requirement=Readonly<{id:string;text:string;scope:Readonly<Scope>;references:readonly Readonly<Reference>[];selection:Selection|null}>;
export type Task=Readonly<{kind:'creativeBrief';formatId:'vibe-video-creative-brief';schemaVersion:1;id:string;name:string;revision:number;baseText:string;requirements:readonly Requirement[]}>;
export const newId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
export function createTask(baseText:string,name='创作任务'):Task{return Object.freeze({kind:'creativeBrief',formatId:'vibe-video-creative-brief',schemaVersion:1,id:newId(),name,revision:0,baseText,requirements:Object.freeze([])});}
export function setBaseText(t:Task,baseText:string):Task{return Object.freeze({...t,revision:t.revision+1,baseText});}
export function freezeScope(s:Scope):Readonly<Scope>{if(s.kind==='global')return Object.freeze({kind:'global'});if(s.kind==='local')return Object.freeze({kind:'local',text:s.text});throw Error('无效范围');}
export function freezeReferences(rs:readonly Reference[]){return Object.freeze(rs.map(r=>{if(!['text','url','file'].includes(r.kind)||!r.text.trim())throw Error('参考物不能为空');if(r.kind==='url'){const u=new URL(r.text.trim());if(!['http:','https:'].includes(u.protocol)||!u.hostname||!/^https?:\/\//i.test(r.text.trim()))throw Error('仅支持有效 HTTP(S) 链接');}return Object.freeze({kind:r.kind,text:r.text});}));}
export function validDescription(d:{text:string;scope:Scope}){return !!d.text.trim()&&(d.scope.kind==='global'||d.scope.kind==='local'&&!!d.scope.text.trim());}
export function withRequirements(t:Task,requirements:readonly Requirement[]):Task{return Object.freeze({...t,revision:t.revision+1,requirements:Object.freeze([...requirements])});}
export function updateRequirement(t:Task,id:string,patch:Partial<Pick<Requirement,'text'|'scope'|'references'>>):Result<Task>{try{const old=t.requirements.find(r=>r.id===id);if(!old)return {ok:false,error:'要求不存在'};const next=Object.freeze({...old,text:patch.text??old.text,scope:freezeScope(patch.scope??old.scope),references:freezeReferences(patch.references??old.references)});if(!validDescription(next))return {ok:false,error:'描述及局部范围不能为空'};return {ok:true,value:withRequirements(t,t.requirements.map(r=>r.id===id?next:r))};}catch(e){return {ok:false,error:String(e)};}}
export function removeRequirement(t:Task,id:string):Result<Task>{return t.requirements.some(r=>r.id===id)?{ok:true,value:withRequirements(t,t.requirements.filter(r=>r.id!==id))}:{ok:false,error:'要求不存在'};}
