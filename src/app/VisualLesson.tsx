import {ExpressionComposer} from './ExpressionComposer.tsx';
import {useLayoutEffect,useRef,useState} from 'react';
import {scenes} from '../content/visual-scenes.ts';
import {mount} from '../experiments/visual/adapter.ts';
import {createVisualSession,createVisualState,changeParameter,resetFocus,resetScene,previewTransfer,applyTransfer,sceneFor} from '../experiments/visual/state.ts';
import {renderVisual,swapColors,resetParameter,getAdoptableFields} from '../experiments/visual/renderer.ts';
import {PaletteControls,paletteLabels} from '../experiments/visual/PaletteControls.tsx';
import {TypographyControls,textLabels,parameterLabels} from '../experiments/visual/TypographyControls.tsx';
import {RatioControls,strategyLabels} from '../experiments/visual/RatioControls.tsx';
import type {Focus,TransferPlan,VisualInstance,VisualState,Value} from '../experiments/visual/types.ts';
export type VisualSession=ReturnType<typeof createVisualSession>;
const focusKey:Record<Focus,string>={'palette':'palette.accent','typography':'typography.title.size','aspect-ratio':'aspect.ratio'};
function fieldLabel(key:string){const [group,role,param]=key.split('.');return group==='palette'?paletteLabels[role]:group==='typography'?textLabels[role]+parameterLabels[param]:role==='ratio'?'画幅比例':'适配策略';}
function Canvas({state,baseline}:{state:VisualState;baseline?:boolean}){
 const host=useRef<HTMLDivElement>(null),instance=useRef<VisualInstance|null>(null);
 useLayoutEffect(()=>{const element=host.current!;const v=mount(element,{sceneId:state.sceneId,environmentId:state.environmentId,contextId:state.contextId,version:state.version});instance.current=v;
  const resize=()=>{if(element.clientWidth>0)v.resize({width:element.clientWidth,height:560});};resize();const observer=new ResizeObserver(resize);observer.observe(element);return()=>{observer.disconnect();v.dispose();instance.current=null;};
 },[state.sceneId,state.environmentId,state.contextId,state.version]);
 useLayoutEffect(()=>instance.current?.update(state),[state]);
 return <figure className="engine-figure"><figcaption>{baseline?'教学基准（只读）':'当前实验'}</figcaption><div className="engine-host" ref={host} data-testid={baseline?'engine-baseline':'engine-current'}/></figure>;
}
export function VisualLesson({session,contextId,focus,unitId}:{session:VisualSession;contextId:string;focus:Focus;unitId:string}){
 const [open,setOpen]=useState(true),[controlsOpen,setControlsOpen]=useState(true),[compare,setCompare]=useState(false),[,refresh]=useState(0),[plan,setPlan]=useState<TransferPlan|null>(null),[message,setMessage]=useState(''),[selected,setSelected]=useState<string[]>([focusKey[focus]]),[choose,setChoose]=useState(false);
 const scene=scenes.find(s=>s.id===session.activeScene(contextId))!,state=session.get(scene.id,scene.environmentId,contextId),target=scenes.find(s=>s.id!==scene.id)!;
 const model=renderVisual(state,scene,{width:640,height:640}),fields=getAdoptableFields(focus,state),areaTotal=Object.values(model.areas).reduce((a,b)=>a+b,0);
 function save(next:VisualState){session.save(next);refresh(n=>n+1);setPlan(null);setMessage('');}
 function select(id:string){session.selectScene(contextId,id);setPlan(null);setMessage('');refresh(n=>n+1);}
 function transfer(){const dest=session.get(target.id,target.environmentId,contextId);setPlan(previewTransfer(state,dest,selected));setMessage('');}
 function confirm(){if(!plan)return;const t=sceneFor(plan.target.sceneId,plan.target.environmentId);const result=applyTransfer(session.get(t.id,t.environmentId,contextId),plan);if(result.ok){save(result.value);setMessage('已迁移所选参数；目标场景其他值保持不变。');}else{setPlan(null);setMessage(result.error);}}
 function change(key:string,value:Value){if(state.values[key]!==value)save(changeParameter(state,key,value));}
 function resetRole(role:string){let next=state;for(const f of fields.filter(f=>f.key.startsWith('typography.'+role+'.')))next=resetParameter(next,f.key);save(next);}
 return <section className="engine-section" aria-label="T04 专业实验"><div className="section-heading"><h2>代表性效果与交互实验</h2><button aria-expanded={open} onClick={()=>{setOpen(v=>!v);setPlan(null);setMessage('');}}>{open?'收起实验':'展开实验'}</button></div>
 <p className="muted small">同一共享视觉引擎 · {focus==='aspect-ratio'?'画幅部分实验':'完整非媒体实验'} · 参数不会写入任务要求。</p>
 {open&&<><div className="engine-controls"><label>实验场景 <select value={scene.id} onChange={e=>select(e.target.value)}>{scenes.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label><button aria-pressed={compare} onClick={()=>setCompare(v=>!v)}>{compare?'隐藏只读基准':'显示只读基准'}</button><button aria-expanded={controlsOpen} onClick={()=>setControlsOpen(v=>!v)}>{controlsOpen?'收起参数区':'展开参数区'}</button></div>
 <div className={'experiment-layout '+(controlsOpen?'':'controls-collapsed')}><div className="experiment-visual"><div className={'engine-canvases '+(compare?'engine-compare':'')}><Canvas state={state}/>{compare&&<Canvas state={createVisualState(scene.id,scene.environmentId,contextId)} baseline/>}</div>
 <p className="muted small">当前 {state.values['aspect.ratio']} · {strategyLabels[model.strategy]} · {scene.id==='S01'?'T-029 模拟数据，百万单位，币种未指定':'知识科普教学示意，非真实媒体'}</p>
 {focus==='palette'&&<section aria-label="颜色面积观察" className="area-observation"><h3>颜色面积与视觉重心</h3><div className="area-strip" aria-hidden="true">{Object.entries(model.areas).map(([k,a])=><span key={k} style={{width:a/areaTotal*100+'%',background:String(state.values['palette.'+k])}}/>)}</div><div className="area-legend">{Object.entries(model.areas).map(([k,a])=><span key={k}>{paletteLabels[k]} {(a/areaTotal*100).toFixed(1)}%</span>)}</div><p className="muted small">当前源内容可见矩形面积（扣除覆盖，不含文字墨迹及留边）；文字色不计面积。面积不是固定配色比例，观察 Q4 或强调图形是否突出。</p></section>}
 {focus==='aspect-ratio'&&<p data-testid="geometry-observation" className="small">源面积损失 {(model.loss*100).toFixed(1)}% · {model.strategy==='reflow'?'重新布局，源内容保持':model.strategy==='letterbox'?'完整源内容，留边可见':'超出画幅的源区域不可见'}</p>}
 <div className="observations" aria-live="polite">{model.observations.length?<><strong>观察提示</strong>{model.observations.map((o,i)=><p key={i} data-observation={o.code}>{o.message}</p>)}</>:<p className="muted small">当前模型未发现明显文字区域或对比问题，仍需观察实际字形及效果。</p>}</div></div>
 <div className="experiment-controls" hidden={!controlsOpen}>{focus==='palette'?<PaletteControls key={scene.id} state={state} change={change} swap={(a,b)=>save(swapColors(state,a,b))} reset={key=>save(resetParameter(state,key))}/>:focus==='typography'?<TypographyControls state={state} change={change} resetRole={resetRole}/>:<RatioControls state={state} change={change}/>}
 <div className="engine-controls"><button onClick={()=>save(resetFocus(state,focus))}>复位当前焦点</button><button onClick={()=>save(resetScene(state))}>复位整场景</button></div></div></div>
 <div className="engine-controls"><span>迁移所选参数至 {target.title}</span><button aria-expanded={choose} onClick={()=>setChoose(v=>!v)}>选择迁移字段（{selected.length}）</button><button disabled={!selected.length} onClick={transfer}>预览参数迁移</button></div>
 {choose&&<fieldset className="transfer-fields"><legend>只迁移勾选字段，不修改其他字段</legend>{fields.map(f=><label key={f.key}><input type="checkbox" checked={selected.includes(f.key)} onChange={e=>{setSelected(old=>e.target.checked?[...old,f.key]:old.filter(k=>k!==f.key));setPlan(null);}}/>{fieldLabel(f.key)} · {String(f.value)}</label>)}</fieldset>}
 {plan&&<div className="transfer-diff" data-testid="transfer-diff"><strong>目标：{target.title}</strong>{plan.entries.map(e=><p key={e.key}>{fieldLabel(e.key)}：{String(e.before)} → {String(e.after)}</p>)}{plan.rejected.length>0&&<p>不兼容：{plan.rejected.join('、')}</p>}<div className="engine-controls"><button onClick={()=>setPlan(null)}>取消迁移</button><button className="primary" disabled={!plan.entries.length||!!plan.rejected.length} onClick={confirm}>确认迁移</button></div></div>}{message&&<p role="status">{message}</p>}</>}
 <ExpressionComposer state={state} focus={focus} unitId={unitId}/>
 </section>;
}
