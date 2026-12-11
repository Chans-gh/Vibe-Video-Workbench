import {useState} from 'react';
import {getAdoptableFields} from '../experiments/visual/renderer.ts';
import type {VisualState,Focus} from '../experiments/visual/types.ts';
import {adopt,createDraft,describeSelection,editDraft,fieldLabel} from '../domain/expression.ts';
import type {Selection} from '../domain/task.ts';
import {useBrief} from './BriefContext.tsx';
const keys:Record<Focus,string>={'palette':'palette.accent','typography':'typography.title.size','aspect-ratio':'aspect.ratio'};
const titles:Record<Focus,string>={'palette':'色板','typography':'排版','aspect-ratio':'画幅'};
export function ExpressionComposer({state,focus,unitId}:{state:VisualState;focus:Focus;unitId:string}){
 const brief=useBrief();
 const [open,setOpen]=useState(false),[expanded,setExpanded]=useState(false),[selected,setSelected]=useState<string[]>([keys[focus]]),[selection,setSelection]=useState<Selection|null>(null),[description,setDescription]=useState(''),[name,setName]=useState(''),[message,setMessage]=useState(''),[target,setTarget]=useState('');
 function snapshot(){try{const s=adopt(selected,{state,unitId});setSelection(s);setDescription(describeSelection(s));setTarget('');setMessage('');}catch(e){setMessage(String(e));}}
 function makeDraft(){if(!selection||!description.trim())return;let t=brief.task;if(!t){if(target!=='new')return;t=brief.createTarget(name);if(!t){setMessage('请输入 1–100 字任务名称');return;}}else if(target!==t.id&&state.contextId==='learn'){setMessage('请明确选择目标任务');return;}
  brief.putDraft(editDraft(createDraft(selection,t.id),{text:description}));setSelection(null);setMessage('草稿已保存到「'+t.name+'」；尚未确认，不进入 Brief。'+(state.contextId==='learn'?'切换实操创作后可继续编辑。':''));brief.showBrief();
 }
 async function copy(){try{await navigator.clipboard.writeText(description);setMessage('表达已复制，未写入任务。');}catch{setMessage('自动复制不可用，请选中描述手动复制；未写入任务。');}}
 return <section className="expression-composer" aria-label="专业选择采纳"><div className="section-heading"><h3>将专业选择用于创作</h3><button aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'收起采纳':'采纳专业选择'}</button></div>
 <p className="muted small">只有明确采纳的参数才生成草稿；默认值也可以主动选择。实验与场景迁移不会写入 Brief。</p>
 {open&&<><button aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?'仅显示当前焦点':'添加其他专业焦点'}</button>
 {(expanded?(['palette','typography','aspect-ratio'] as Focus[]):[focus]).map(f=><fieldset key={f} className="transfer-fields"><legend>{titles[f]} · 当前值</legend>{getAdoptableFields(f,state).map(field=><label key={field.key}><input type="checkbox" checked={selected.includes(field.key)} onChange={e=>setSelected(old=>e.target.checked?[...old,field.key]:old.filter(k=>k!==field.key))}/>{fieldLabel(field.key)}：{String(field.value)}</label>)}</fieldset>)}
 <p className="small">已选 {selected.length} 项：{selected.map(fieldLabel).join('、')||'无'}</p><button disabled={!selected.length} onClick={snapshot}>冻结选择并生成表达</button>
 {selection&&<div className="draft-preview"><p className="small">快照来源：{selection.unitId} / {selection.sceneId} / v{selection.version}；后续调参不覆盖此描述。</p><p className="small">冻结字段：{selection.fields.map(f=>fieldLabel(f.key)+' '+f.value).join('、')}</p><label>待采纳描述<textarea value={description} onChange={e=>setDescription(e.target.value)} rows={3}/></label>
 <button onClick={copy}>复制表达（不写入任务）</button>
 {state.contextId==='learn'&&<label>目标任务<select value={target} onChange={e=>setTarget(e.target.value)}><option value="">请选择目标任务</option>{brief.task?<option value={brief.task.id}>{brief.task.name}</option>:<option value="new">新建任务</option>}</select></label>}
 {!brief.task&&target==='new'&&<label>新任务名称<input value={name} maxLength={100} onChange={e=>setName(e.target.value)}/></label>}
 <button className="primary" disabled={!description.trim()||(state.contextId==='learn'&&!target)} onClick={makeDraft}>为任务创建草稿</button><button onClick={()=>setSelection(null)}>取消采纳</button></div>}</>}
 {message&&<p role="status">{message}</p>}</section>;
}
