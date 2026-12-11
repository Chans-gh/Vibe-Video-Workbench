import {schema,validateState} from '../experiments/visual/state.ts';
import type {Result,VisualState} from '../experiments/visual/types.ts';
import {newId,freezeScope,freezeReferences,validDescription,withRequirements} from './task.ts';
import type {Task,Selection,Draft,Requirement} from './task.ts';
export function adopt(keys:readonly string[],context:{state:VisualState;unitId:string}):Selection{const s=context.state;validateState(s);const specs=schema(s.sceneId,s.environmentId);if(!keys.length||new Set(keys).size!==keys.length)throw Error('请选择不同的明确字段');const fields=keys.map(key=>{const p=specs.find(x=>x.semanticKey===key);if(!p)throw Error('未知字段');return Object.freeze({key,value:s.values[key],unit:p.unit});});return Object.freeze({id:newId(),unitId:context.unitId,sceneId:s.sceneId,environmentId:s.environmentId,contextId:s.contextId,version:s.version,fields:Object.freeze(fields)});}
const roles:Record<string,string>={background:'背景色',primary:'主色',secondary:'辅助色',accent:'强调色',text:'文字色',title:'标题',body:'正文',auxiliary:'辅助文字'};
const params:Record<string,string>={size:'字号',weight:'字重',spacing:'字距',lineHeight:'行距',align:'对齐'};
export function fieldLabel(key:string){const [g,r,p]=key.split('.');return g==='palette'?roles[r]:g==='typography'?roles[r]+params[p]:r==='ratio'?'画幅比例':'适配策略';}
export function describeSelection(s:Selection){return s.fields.map(f=>{const val=String(f.value),label=fieldLabel(f.key);const translated:Record<string,string>={crop:'裁切',letterbox:'留边',reflow:'重排',left:'左对齐',center:'居中',right:'右对齐'};return label+'采用 '+(translated[val]??val)+(f.unit==='logical-px'?'（画布逻辑 px）':f.unit==='multiplier'?' 倍':'');}).join('；')+'。';}
export function createFreeDraft(taskId:string,text=''):Draft{return Object.freeze({id:newId(),taskId,selection:null,text,scope:freezeScope({kind:'global'}),references:freezeReferences([])});}
export function createDraft(selection:Selection,targetTaskId:string):Draft{return Object.freeze({...createFreeDraft(targetTaskId,describeSelection(selection)),selection});}
export function editDraft(d:Draft,patch:Partial<Pick<Draft,'text'|'scope'|'references'>>):Draft{return Object.freeze({...d,text:patch.text??d.text,scope:freezeScope(patch.scope??d.scope),references:freezeReferences(patch.references??d.references)});}
const normalized=(s:string)=>s.trim().replace(/\s+/g,' ').toLowerCase();
const scopeKey=(s:Draft['scope'])=>s.kind==='global'?'global':'local:'+normalized(s.text);
const focus=(key:string)=>key.split('.')[0];
export function findSimilar(t:Task,d:Draft):Requirement[]{if(t.id!==d.taskId)return [];return t.requirements.filter(r=>scopeKey(r.scope)===scopeKey(d.scope)&&(r.selection&&d.selection?r.selection.fields.some(a=>d.selection!.fields.some(b=>focus(a.key)===focus(b.key))):normalized(r.text)===normalized(d.text)));}
export type ConfirmAction={kind:'add'}|{kind:'replace';id:string}|{kind:'keep'};
export function confirm(t:Task,d:Draft,action:ConfirmAction):Result<Task>{if(t.id!==d.taskId)return {ok:false,error:'草稿不属于当前任务'};if(action.kind==='keep')return {ok:true,value:t};if(!validDescription(d))return {ok:false,error:'描述及局部范围不能为空'};if(action.kind==='replace'&&!findSimilar(t,d).some(r=>r.id===action.id))return {ok:false,error:'指定相近要求不存在或已变化'};const next:Requirement=Object.freeze({id:action.kind==='replace'?action.id:newId(),text:d.text,scope:freezeScope(d.scope),references:freezeReferences(d.references),selection:d.selection});return {ok:true,value:withRequirements(t,action.kind==='replace'?t.requirements.map(r=>r.id===action.id?next:r):[...t.requirements,next])};}
