import type {VisualState,Value} from './types.ts';
export const strategyLabels:Record<string,string>={crop:'裁切',letterbox:'留边',reflow:'重排'};
export function RatioControls({state,change}:{state:VisualState;change:(key:string,value:Value)=>void}){
 return <div className="focus-controls"><h3>输出画幅与适配</h3><label>画幅比例<select aria-label="画幅比例" value={state.values['aspect.ratio']} onChange={e=>change('aspect.ratio',e.target.value)}>{['16:9','9:16','1:1'].map(x=><option key={x}>{x}</option>)}</select></label><label>适配策略<select aria-label="适配策略" value={state.values['aspect.strategy']} onChange={e=>change('aspect.strategy',e.target.value)}>{Object.entries(strategyLabels).map(([x,t])=><option key={x} value={x}>{t}</option>)}</select></label><p className="small">源画幅固定 16:9。裁切：等比放大填满，边缘可能丢失。留边：等比缩小完整保留，空白区域不属于源画面。重排：重新布置文字与图形，不拉伸原图形、不改变数值或文字。</p><p className="muted small">部分实验：不涉及实际视频、像素、时长或平台规范。</p></div>;
}
