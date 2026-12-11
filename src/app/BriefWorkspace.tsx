import {useState} from 'react';
import {createFreeDraft,editDraft,findSimilar,confirm,fieldLabel} from '../domain/expression.ts';
import type {ConfirmAction} from '../domain/expression.ts';
import {setBaseText,updateRequirement,removeRequirement,validDescription} from '../domain/task.ts';
import type {Draft,Requirement,Reference,Scope} from '../domain/task.ts';
import {renderBrief} from '../domain/brief.ts';
import {useBrief} from './BriefContext.tsx';
type Fields={text:string;scope:Readonly<Scope>;references:readonly Readonly<Reference>[]};
function DescriptionEditor({value,onChange}:{value:Fields;onChange:(patch:Partial<Fields>)=>void}){
 const [kind,setKind]=useState<Reference['kind']>('text'),[ref,setRef]=useState(''),[error,setError]=useState('');
 function addRef(){try{if(!ref.trim())throw Error('请输入参考内容');onChange({references:[...value.references,{kind,text:ref}]});setRef('');setError('');}catch(e){setError(String(e));}}
 return <div className="description-editor"><label>描述<textarea rows={3} value={value.text} onChange={e=>onChange({text:e.target.value})}/></label>
 <label>作用范围<select value={value.scope.kind} onChange={e=>onChange({scope:e.target.value==='global'?{kind:'global'}:{kind:'local',text:''}})}><option value="global">全片</option><option value="local">局部（自然语言）</option></select></label>
 {value.scope.kind==='local'&&<label>局部范围<input value={value.scope.text} onChange={e=>onChange({scope:{kind:'local',text:e.target.value}})} placeholder="例如：开场前五秒"/></label>}
 <details><summary>参考物（可选）</summary>{value.references.map((r,i)=><div className="reference-row" key={i}><span>{r.kind==='file'?'文件描述（需重新选择）':r.kind==='url'?'链接':'描述'}：{r.text}</span><button onClick={()=>onChange({references:value.references.filter((_,j)=>i!==j)})}>移除参考</button></div>)}
 <label>参考类型<select value={kind} onChange={e=>setKind(e.target.value as Reference['kind'])}><option value="text">自然语言描述</option><option value="url">HTTP(S) 链接</option><option value="file">文件名与描述</option></select></label><label>参考内容<input value={ref} onChange={e=>setRef(e.target.value)}/></label><button onClick={addRef}>添加参考</button><p className="muted small">仅保留描述或链接文字，不读取或上传文件，不自动打开链接。</p>{error&&<p role="alert">{error}</p>}</details></div>;
}
function DraftEditor({draft}:{draft:Draft}){
 const b=useBrief(),[error,setError]=useState(''),t=b.task!,similar=findSimilar(t,draft);
 function patch(p:Partial<Fields>){try{b.putDraft(editDraft(draft,p));setError('');}catch(e){setError(String(e));throw e;}}
 function finish(action:ConfirmAction){const result=confirm(t,draft,action);if(!result.ok){setError(result.error);return;}b.setTask(result.value);b.dropDraft(draft.id);}
 return <article className="brief-entry" aria-label="待确认草稿"><h3>待确认草稿</h3><p className="muted small">归属：{t.name} · {draft.selection?draft.selection.unitId+' / '+draft.selection.sceneId+' · '+draft.selection.fields.map(f=>fieldLabel(f.key)+' '+f.value).join('、'):'自由表达'}</p>
 <DescriptionEditor value={draft} onChange={p=>{try{patch(p);}catch(e){throw e;}}}/>
 {similar.length>0&&<div className="similar"><strong>同类、同范围的已有要求</strong><p className="small">仅确定性相近提示，不自动判断语义冲突。可新增、替换指定条目或保留原要求。</p>{similar.map(r=><div key={r.id}><p>{r.text}</p><button disabled={!validDescription(draft)} onClick={()=>finish({kind:'replace',id:r.id})}>替换此要求</button></div>)}<button onClick={()=>finish({kind:'keep'})}>保留原要求并放弃此草稿</button></div>}
 <div className="engine-controls"><button className="primary" disabled={!validDescription(draft)} onClick={()=>finish({kind:'add'})}>{similar.length?'仍然新增要求':'确认新增要求'}</button><button onClick={()=>b.dropDraft(draft.id)}>放弃草稿</button></div><p className="muted small">关闭面板可保留此草稿。未确认内容不进入输出。</p>{error&&<p role="alert">{error}</p>}</article>;
}
function RequirementEditor({requirement:r}:{requirement:Requirement}){
 const b=useBrief(),[editing,setEditing]=useState(false),[value,setValue]=useState<Fields>(r),[error,setError]=useState(''),[deleting,setDeleting]=useState(false);
 function save(){const t=updateRequirement(b.task!,r.id,value);if(t.ok){b.setTask(t.value);setEditing(false);setError('');}else setError(t.error);}
 function remove(){const t=removeRequirement(b.task!,r.id);if(t.ok)b.setTask(t.value);else setError(t.error);}
 return <article className="brief-entry" aria-label="已确认要求"><p className="small muted">{r.scope.kind==='global'?'全片':r.scope.text}</p><p className="requirement-text">{r.text}</p>{r.references.map((ref,i)=><p className="small" key={i}>参考：{ref.text}</p>)}
 {editing?<><DescriptionEditor value={value} onChange={patch=>setValue(old=>({...old,...patch}))}/><button onClick={save}>保存要求编辑</button><button onClick={()=>setEditing(false)}>取消编辑</button></>:<button onClick={()=>{setValue(r);setEditing(true);}}>编辑要求</button>}
 {deleting?<><button onClick={remove}>确认删除要求</button><button onClick={()=>setDeleting(false)}>取消删除</button></>:<button onClick={()=>setDeleting(true)}>删除要求</button>}{error&&<p role="alert">{error}</p>}</article>;
}
export function BriefWorkspace({compact=false,onFull}:{compact?:boolean;onFull?:()=>void}){
 const b=useBrief(),t=b.task,[message,setMessage]=useState('');
 if(!t)return null;
 const drafts=b.drafts.filter(d=>d.taskId===t.id),text=renderBrief(t);
 async function copy(){try{await navigator.clipboard.writeText(text);setMessage('已复制 Brief');}catch{setMessage('无法自动复制，请选中输出文本手动复制。');}}
 function download(){const blob=new Blob([text],{type:'text/markdown;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='creative-brief.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setMessage('已发起 Markdown 下载；请确认浏览器保存结果。');}
 return <section className="brief-workspace" aria-label="Creative Brief 工作区"><div className="section-heading"><h2>Creative Brief</h2>{compact&&<button onClick={onFull}>完整编辑</button>}</div><p className="muted small">{t.requirements.length} 项已确认 · {drafts.length} 项待确认 · 当前会话</p>
 <label>基础需求<textarea rows={compact?3:5} value={t.baseText} onChange={e=>b.setTask(setBaseText(t,e.target.value))} placeholder="描述视频目标、受众与基本要求，自由填写"/></label>
 <div className="section-heading"><h3>待确认草稿</h3><button onClick={()=>b.putDraft(createFreeDraft(t.id))}>新增自由描述</button></div>
 {drafts.map(d=><DraftEditor key={d.id} draft={d}/>)}{!drafts.length&&<p className="muted small">尚无草稿。可直接自由表达，或在实验中主动采纳。</p>}
 <h3>已确认创作要求</h3>{t.requirements.map(r=><RequirementEditor key={r.id} requirement={r}/>)}{!t.requirements.length&&<p className="muted small">尚无确认要求。基础需求仍可单独输出。</p>}
 <h3>Brief 输出</h3><label>仅基础需求与已确认要求<textarea data-testid="brief-output" rows={compact?6:10} readOnly value={text}/></label><div className="engine-controls"><button onClick={copy}>复制 Brief</button><button onClick={download}>下载 Markdown</button></div>{message&&<p role="status">{message}</p>}<p className="muted small">Markdown 不是可恢复任务文件；JSON 保存与恢复将在 T06 实现。刷新会丢失当前会话任务及草稿。</p></section>;
}
