import {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import csv from '../assets/quarterly_ops.csv';
import {decodeProbe,parseRevenue,setValue,type ProbeState} from './logic';
const revenue=parseRevenue(csv);
function Experiment({id,value,onChange}:{id:string;value:number;onChange:(value:number)=>void}){
 const host=useRef<HTMLDivElement>(null);
 const shape=useRef<SVGRectElement|null>(null);
 useEffect(()=>{
  const parent=host.current!;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'); svg.setAttribute('viewBox','0 0 320 100');
  const rect=document.createElementNS('http://www.w3.org/2000/svg','rect');rect.setAttribute('y','25');rect.setAttribute('width','32');rect.setAttribute('height','50');rect.setAttribute('fill','#087f75');rect.setAttribute('data-testid',id+'-shape');svg.append(rect);parent.append(svg);shape.current=rect;
  return ()=>{svg.remove();shape.current=null;};
 },[id]);
 useEffect(()=>{shape.current?.setAttribute('x',String(value*2.88));},[value,id]);
 return <section><h2>独立实验 {id.toUpperCase()}</h2><div ref={host}/><label>位置 {id.toUpperCase()} <input aria-label={'位置 '+id.toUpperCase()} type="range" min={0} max={100} value={value} onChange={e=>onChange(Number(e.target.value))}/></label><output data-testid={id+'-value'}>{value}</output></section>;
}
function App(){
 const [state,setState]=useState<ProbeState>({schemaVersion:1,a:20,b:70});const [visible,setVisible]=useState(true);const [message,setMessage]=useState('尚未导入');
 function save(){const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'})); const a=document.createElement('a');a.href=url;a.download='t00-probe.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setMessage('已请求下载，请确认浏览器保存结果');}
 return <main><h1>T00 React 离线技术探针</h1><p>仅用于工程验证，不是正式产品或教学媒体。</p><p data-testid="total">T-029 模拟经营数据合计：{revenue.reduce((a,b)=>a+b,0).toFixed(1)}</p><div className="grid"><Experiment id="a" value={state.a} onChange={v=>setState(s=>setValue(s,'a',v))}/>{visible&&<Experiment id="b" value={state.b} onChange={v=>setState(s=>setValue(s,'b',v))}/>}</div><button onClick={()=>setVisible(v=>!v)}>{visible?'卸载 B':'重新挂载 B'}</button><button onClick={save}>导出探针 JSON</button><label>导入探针 JSON <input aria-label="导入探针 JSON" type="file" accept=".json,application/json" onChange={async e=>{const input=e.currentTarget;const f=input.files?.[0]; if(!f)return;try{if(f.size>4096)throw Error('oversize');setState(decodeProbe(await f.text()));setMessage('导入成功');}catch{setMessage('文件无效，原状态保留');}finally{input.value='';}}}/></label><p role="status">{message}</p><video controls muted preload="metadata" src="./assets/fixture.mp4" width="320"/><p>2 秒无声技术夹具（历史探针复用）</p></main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
