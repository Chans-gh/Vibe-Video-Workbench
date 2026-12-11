import {useLayoutEffect,useRef,useState} from 'react';
import {scenes} from '../content/visual-scenes.ts';
import {mount} from '../experiments/visual/adapter.ts';
import {createVisualSession,createVisualState,changeParameter,resetFocus,resetScene,previewTransfer,applyTransfer,sceneFor} from '../experiments/visual/state.ts';
import type {Focus,TransferPlan,VisualInstance,VisualState,Value} from '../experiments/visual/types.ts';
export type VisualSession=ReturnType<typeof createVisualSession>;
const focusKey:Record<Focus,string>={'palette':'palette.accent','typography':'typography.title.size','aspect-ratio':'aspect.ratio'};
const focusLabel:Record<Focus,string>={'palette':'强调色','typography':'标题字号','aspect-ratio':'画幅比例'};
function Canvas({state,baseline}:{state:VisualState;baseline?:boolean}){
 const host=useRef<HTMLDivElement>(null),instance=useRef<VisualInstance|null>(null);
 useLayoutEffect(()=>{const element=host.current!;const v=mount(element,{sceneId:state.sceneId,environmentId:state.environmentId,contextId:state.contextId,version:state.version});instance.current=v;
  const resize=()=>{if(element.clientWidth>0)v.resize({width:element.clientWidth,height:360});};resize();const observer=new ResizeObserver(resize);observer.observe(element);
  return()=>{observer.disconnect();v.dispose();instance.current=null;};
 },[state.sceneId,state.environmentId,state.contextId,state.version]);
 useLayoutEffect(()=>instance.current?.update(state),[state]);
 return <figure className="engine-figure"><figcaption>{baseline?'教学基准（只读）':'当前实验'}</figcaption><div className="engine-host" ref={host} data-testid={baseline?'engine-baseline':'engine-current'}/></figure>;
}
export function EnginePreview({session,contextId,focus}:{session:VisualSession;contextId:string;focus:Focus}){
 const [open,setOpen]=useState(false),[compare,setCompare]=useState(false),[,refresh]=useState(0),[plan,setPlan]=useState<TransferPlan|null>(null),[message,setMessage]=useState('');
 const scene=scenes.find(s=>s.id===session.activeScene(contextId))!,state=session.get(scene.id,scene.environmentId,contextId),key=focusKey[focus];
 const target=scenes.find(s=>s.id!==scene.id)!;
 function save(next:VisualState){session.save(next);refresh(n=>n+1);setPlan(null);setMessage('');}
 function select(id:string){session.selectScene(contextId,id);setPlan(null);setMessage('');refresh(n=>n+1);}
 function transfer(){const destination=session.get(target.id,target.environmentId,contextId);setPlan(previewTransfer(state,destination,[key]));setMessage('');}
 function confirm(){if(!plan)return;const t=sceneFor(plan.target.sceneId,plan.target.environmentId);const result=applyTransfer(session.get(t.id,t.environmentId,contextId),plan);if(result.ok){save(result.value);setMessage('已迁移所选参数；目标场景其他值保持不变。');}else{setPlan(null);setMessage(result.error);}}
 function change(value:Value){save(changeParameter(state,key,value));}
 return <section className="engine-section" aria-label="T03 引擎预览"><div className="section-heading"><h2>共享视觉引擎 · T03</h2><button aria-expanded={open} onClick={()=>{setOpen(v=>!v);setPlan(null);setMessage('');}}>{open?'收起引擎预览':'展开引擎预览'}</button></div>
 <p className="muted small">技术阶段预览：每个焦点仅开放一个代表参数，画幅仅等比容纳；完整专业实验在 T04 建设。实验不写入任务要求。</p>
 {open&&<><div className="engine-controls"><label>实验场景 <select value={scene.id} onChange={e=>select(e.target.value)}>{scenes.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label><button aria-pressed={compare} onClick={()=>setCompare(v=>!v)}>{compare?'隐藏只读基准':'显示只读基准'}</button></div>
 <div className={'engine-canvases '+(compare?'engine-compare':'')}><Canvas state={state}/>{compare&&<Canvas state={createVisualState(scene.id,scene.environmentId,contextId)} baseline/>}</div>
 <div className="engine-controls"><label>{focusLabel[focus]} {focus==='palette'?<input type="color" value={String(state.values[key])} onChange={e=>change(e.target.value)}/>:focus==='typography'?<input type="range" min={16} max={72} step={1} value={Number(state.values[key])} onChange={e=>change(Number(e.target.value))}/>:<select value={String(state.values[key])} onChange={e=>change(e.target.value)}>{['16:9','9:16','1:1'].map(v=><option key={v}>{v}</option>)}</select>}</label><output>{state.values[key]}</output><button onClick={()=>save(resetFocus(state,focus))}>复位当前焦点</button><button onClick={()=>save(resetScene(state))}>复位整场景</button></div>
 <div className="engine-controls"><span>迁移当前焦点至 {target.title}</span><button onClick={transfer}>预览参数迁移</button></div>
 {plan&&<div className="transfer-diff" data-testid="transfer-diff"><strong>目标：{target.title} · {focusLabel[focus]}</strong>{plan.entries.map(e=><p key={e.key}>{String(e.before)} → {String(e.after)}</p>)}{plan.rejected.length>0&&<p>不兼容：{plan.rejected.join('、')}</p>}<div className="engine-controls"><button onClick={()=>setPlan(null)}>取消迁移</button><button className="primary" disabled={!plan.entries.length||!!plan.rejected.length} onClick={confirm}>确认迁移</button></div></div>}{message&&<p role="status">{message}</p>}</>}
 </section>;
}
