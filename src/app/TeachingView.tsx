import {EnginePreview} from './EnginePreview.tsx';
import type {VisualSession} from './EnginePreview.tsx';
import type {Focus} from '../experiments/visual/types.ts';
import {catalog} from '../content/catalog.ts';
import type {TeachingUnit} from '../content/types.ts';
import {unitAccess} from './navigation.ts';
const scene=catalog.scenes.find(s=>s.id==='S01')!;
const total=scene.quarters?.reduce((sum,q)=>sum+q.revenue,0).toFixed(1);
function Example({focus}:{focus:string}){
  if(focus==='aspect-ratio')return <figure className="illustration"><div className="ratios" aria-label="三种画幅比例示意">{[{name:'16:9',ratio:'16/9',width:160},{name:'9:16',ratio:'9/16',width:72},{name:'1:1',ratio:'1/1',width:120}].map(x=><div key={x.name}><div className="ratio-frame" style={{aspectRatio:x.ratio,width:x.width}}><span>画面</span></div><strong>{x.name}</strong></div>)}</div><figcaption>示意：比例描述宽高关系，不表示像素或时长。</figcaption></figure>;
  if(focus==='typography')return <figure className="illustration"><p className="demo-kicker">S01 · 模拟经营数据</p><div className="type-title">季度经营概览</div><div className="type-body">同一信息，用标题、正文与辅助说明组织阅读顺序。</div><div className="type-number">{total}</div><div className="type-caption">四季度合计 · 百万单位（币种未指定）</div><figcaption>静态排版示意：内容不变，文字角色不同。</figcaption></figure>;
  return <figure className="illustration"><p className="demo-kicker">S01 · 模拟经营数据</p><div className="demo-heading"><strong>季度营收</strong><span>合计 <b>{total}</b></span></div><div className="bars" aria-label="四季度营收示意">{scene.quarters?.map((q,i)=><div key={q.quarter}><b>{q.revenue.toFixed(1)}</b><div className={'bar '+(i===3?'accent':'')} style={{height:q.revenue*3+'px'}}/><span>{q.quarter}</span></div>)}</div><div className="swatches">{[{n:'背景',c:'#ffffff'},{n:'主色',c:'#147e75'},{n:'辅助',c:'#a7c8c2'},{n:'强调',c:'#b56d2e'},{n:'文字',c:'#22313d'}].map(x=><div key={x.n}><span style={{background:x.c}}/>{x.n}</div>)}</div><figcaption>静态色板示意：强调色突出 Q4；无固定面积比例。百万单位，币种未指定。</figcaption></figure>;
}
export function TeachingView({unit,session,contextId}:{unit:TeachingUnit;session:VisualSession;contextId:string}){
  const access=unitAccess(unit.id);if(!access.knowledge||!unit.knowledge)return null;
  return <article className="teaching" data-testid="teaching-view" data-unit-id={unit.id}>
    <div className="unit-eyebrow"><span className="unit-code">{unit.id}</span><span className="status-chip">知识查阅 · {unit.coverage==='partial'?'部分实验规划':'完整实验规划'}</span></div>
    <h1 tabIndex={-1} data-testid="view-heading">{unit.title}</h1>
    <p className="lead">{unit.knowledge.core}</p>
    <section className="lesson-section" aria-labelledby="effect-heading"><div className="section-heading"><h2 id="effect-heading">代表性效果</h2><span className="muted small">静态教学示意</span></div><Example focus={unit.focus!}/><p className="observation"><strong>观察要点</strong>　{unit.knowledge.observation}</p></section>
    <section className="limits"><h2>重要限制</h2><p>{unit.knowledge.limits}</p></section>
    <details className="deep-dive"><summary>深入理解与专业表达示例</summary><p>{unit.knowledge.example}</p><p className="muted small">示例仅供理解，不会自动写入任务。</p><p className="muted small">研究来源：P1 全量教学单元设计 · {unit.id}；P4 首个纵向切片。媒体仍待准入。</p></details>
    <EnginePreview key={contextId+unit.id} session={session} contextId={contextId} focus={unit.focus as Focus}/><div className="next-stage" data-testid="experiment-status"><strong>完整交互实验尚未开放</strong><p>T03 引擎预览已可操作；完整专业参数及画幅适配将在 T04 接入，不需要完成学习步骤来解锁。</p></div>
  </article>;
}
