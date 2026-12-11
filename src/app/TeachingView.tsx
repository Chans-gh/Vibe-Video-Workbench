import {VisualLesson} from './VisualLesson.tsx';
import type {VisualSession} from './VisualLesson.tsx';
import type {Focus} from '../experiments/visual/types.ts';
import type {TeachingUnit} from '../content/types.ts';
import {unitAccess} from './navigation.ts';
export function TeachingView({unit,session,contextId}:{unit:TeachingUnit;session:VisualSession;contextId:string}){
 const access=unitAccess(unit.id);if(!access.knowledge||!unit.knowledge)return null;
 return <article className="teaching" data-testid="teaching-view" data-unit-id={unit.id}>
 <div className="unit-eyebrow"><span className="unit-code">{unit.id}</span><span className="status-chip" data-testid="experiment-status">{unit.coverage==='partial'?'画幅部分实验':'完整非媒体实验'}</span></div>
 <h1 tabIndex={-1} data-testid="view-heading">{unit.title}</h1><p className="lead">{unit.knowledge.core}</p>
 <section className="limits"><h2>重要限制</h2><p>{unit.knowledge.limits}</p></section>
 <p className="observation"><strong>观察要点</strong>　{unit.knowledge.observation}</p>
 <VisualLesson key={contextId+unit.id} session={session} contextId={contextId} focus={unit.focus as Focus} unitId={unit.id}/>
 <details className="deep-dive"><summary>深入理解与专业表达示例</summary><p>{unit.knowledge.example}</p><p className="muted small">示例仅供理解，不会自动写入任务。</p><p className="muted small">研究来源：P1 全量教学单元设计 · {unit.id}；P4 首个纵向切片。媒体仍待准入。</p></details>
 </article>;
}
