import {useEffect,useState} from 'react';
import {paletteRoles} from './state.ts';
import type {VisualState,Value} from './types.ts';
export const paletteLabels:Record<string,string>={background:'背景色',primary:'主色',secondary:'辅助色',accent:'强调色',text:'文字色'};
function ColorField({role,value,change,reset}:{role:string;value:string;change:(value:string)=>void;reset:()=>void}){
 const [draft,setDraft]=useState(value),[invalid,setInvalid]=useState(false);const label=paletteLabels[role];
 useEffect(()=>{setDraft(value);setInvalid(false);},[value]);
 function commit(){if(/^#[0-9a-f]{6}$/i.test(draft)){change(draft.toLowerCase());setInvalid(false);}else setInvalid(true);}
 return <div className="palette-field"><label>{label}<input type="color" aria-label={label} value={value} onChange={e=>change(e.target.value)}/></label><input aria-label={label+' HEX'} aria-invalid={invalid} value={draft} onChange={e=>{setDraft(e.target.value);setInvalid(false);}} onBlur={commit} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();commit();}}}/><button aria-label={'复位'+label} onClick={()=>{reset();setInvalid(false);setDraft(value);}}>复位</button>{invalid&&<small role="alert">请输入 #RRGGBB，原值保留。</small>}</div>;
}
export function PaletteControls({state,change,swap,reset}:{state:VisualState;change:(key:string,value:Value)=>void;swap:(a:string,b:string)=>void;reset:(key:string)=>void}){
 const [a,setA]=useState('primary'),[b,setB]=useState('accent');
 return <div className="focus-controls"><h3>五个颜色角色</h3>{paletteRoles.map(role=><ColorField key={role} role={role} value={String(state.values['palette.'+role])} change={v=>change('palette.'+role,v)} reset={()=>reset('palette.'+role)}/>)}<div className="swap-controls"><label>交换角色 A<select value={a} onChange={e=>setA(e.target.value)}>{paletteRoles.map(x=><option key={x} value={x}>{paletteLabels[x]}</option>)}</select></label><label>交换角色 B<select value={b} onChange={e=>setB(e.target.value)}>{paletteRoles.map(x=><option key={x} value={x}>{paletteLabels[x]}</option>)}</select></label><button disabled={a===b} onClick={()=>swap(a,b)}>交换两色</button></div><p className="muted small">只交换两项色值，不改变数据、字号或其他角色。</p></div>;
}
