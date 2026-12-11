import {useState} from 'react';
import {textRoles} from './state.ts';
import type {VisualState,Value} from './types.ts';
export const textLabels:Record<string,string>={title:'标题',body:'正文',auxiliary:'辅助文字'};
export const parameterLabels:Record<string,string>={size:'字号',weight:'字重',spacing:'字距',lineHeight:'行距',align:'对齐'};
export function TypographyControls({state,change,resetRole}:{state:VisualState;change:(key:string,value:Value)=>void;resetRole:(role:string)=>void}){
 const [role,setRole]=useState('title'),prefix='typography.'+role+'.',label=textLabels[role],v=state.values;
 return <div className="focus-controls"><h3>文字角色与样式</h3><label>文字角色<select value={role} onChange={e=>setRole(e.target.value)}>{textRoles.map(x=><option key={x} value={x}>{textLabels[x]}</option>)}</select></label>
 {([{key:'size',min:role==='title'?16:10,max:role==='title'?72:48,step:1,unit:'逻辑 px'},{key:'spacing',min:-1,max:8,step:.5,unit:'逻辑 px'},{key:'lineHeight',min:1,max:2,step:.1,unit:'倍'}]).map(p=><label key={p.key} className="type-range">{label+parameterLabels[p.key]}<input aria-label={label+parameterLabels[p.key]} type="range" min={p.min} max={p.max} step={p.step} value={Number(v[prefix+p.key])} onChange={e=>change(prefix+p.key,Number(e.target.value))}/><output>{v[prefix+p.key]} {p.unit}</output></label>)}
 <label>{label}字重<select value={v[prefix+'weight']} onChange={e=>change(prefix+'weight',Number(e.target.value))}>{[400,500,600,700,900].map(x=><option key={x}>{x}</option>)}</select></label><label>{label}对齐<select value={v[prefix+'align']} onChange={e=>change(prefix+'align',e.target.value)}>{[['left','左对齐'],['center','居中'],['right','右对齐']].map(([x,t])=><option key={x} value={x}>{t}</option>)}</select></label><button onClick={()=>resetRole(role)}>复位当前文字角色</button><p className="muted small">系统字体及回退字形可能因设备而异，字重可能由系统合成。观察实际缺字方框、裁切和重叠；不能可靠自动判定所有缺字。字号是画布逻辑值，不是视频像素规格。</p></div>;
}
