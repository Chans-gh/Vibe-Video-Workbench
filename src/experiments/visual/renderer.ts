import {baseline,changeParameter,sceneFor,schema,validateState,paletteRoles} from './state.ts';
import type {Focus,VisualState,Viewport,Value} from './types.ts';
import type {Scene} from '../../content/types.ts';
type Rect={id:string;role:string;x:number;y:number;width:number;height:number;fill:string};
type TextRole='title'|'body'|'auxiliary';
type TextStyle={size:number;weight:number;spacing:number;lineHeight:number;align:string};
type TextBlock={id:string;role:TextRole;text:string;lines:string[];style:TextStyle;x:number;y:number;width:number;height:number;fill:string;overflow:boolean};
export type Observation={code:string;message:string};
export type RenderModel={frame:Viewport;source:Viewport;display:Viewport;transform:{x:number;y:number;scaleX:number;scaleY:number};rects:Rect[];texts:TextBlock[];areas:Record<string,number>;loss:number;strategy:string;observations:Observation[]};
export function swapColors(s:VisualState,a:string,b:string){if(!paletteRoles.some(r=>r===a)||!paletteRoles.some(r=>r===b)||a===b)throw Error('Choose two distinct palette roles');return changeParameter(changeParameter(s,'palette.'+a,s.values['palette.'+b]),'palette.'+b,s.values['palette.'+a]);}
export function resetParameter(s:VisualState,key:string){return changeParameter(s,key,baseline(s.sceneId,s.environmentId)[key]);}
export function getAdoptableFields(focus:Focus,s:VisualState){validateState(s);return schema(s.sceneId,s.environmentId).filter(p=>p.focus===focus).map(p=>({key:p.semanticKey,value:s.values[p.semanticKey],unit:p.unit}));}
export function textLabel(id:string){if(id==='title')return '标题';if(id==='body')return '正文';if(id==='auxiliary')return '辅助说明';if(id==='total')return '合计数值';if(id==='total-label')return '合计标签';if(id.startsWith('concept-'))return ['画幅','像素','时长'][Number(id.slice(8))]??'概念';return id.replace('-value',' 数值').replace('-label',' 标签');}
function luminance(c:string){const n=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);return n[0]*.2126+n[1]*.7152+n[2]*.0722;}
function estimate(c:string,style:TextStyle){return (c.codePointAt(0)!>255?1:.6)*style.size+style.spacing;}
export function renderVisual(s:VisualState,scene:Scene,viewport:Viewport):RenderModel{
 validateState(s);if(scene.id!==s.sceneId||scene.environmentId!==s.environmentId||scene.version!==s.version)throw Error('Scene mismatch');if(!Number.isFinite(viewport.width)||!Number.isFinite(viewport.height)||viewport.width<=0||viewport.height<=0)throw Error('Invalid viewport');
 const v=s.values,ratio=String(v['aspect.ratio']),strategy=String(v['aspect.strategy']),[rw,rh]=ratio.split(':').map(Number),frame={width:rw>=rh?640:360,height:(rw>=rh?640:360)*rh/rw};if(ratio==='1:1'){frame.width=360;frame.height=360;}
 const source={width:640,height:360},layout=strategy==='reflow'?frame:source,W=layout.width,H=layout.height;
 const scale=strategy==='reflow'?1:strategy==='crop'?Math.max(frame.width/640,frame.height/360):Math.min(frame.width/640,frame.height/360);
 const transform={x:(frame.width-W*scale)/2,y:(frame.height-H*scale)/2,scaleX:scale,scaleY:scale};const fit=Math.min(viewport.width/frame.width,viewport.height/frame.height);
 const rects:Rect[]=[],texts:TextBlock[]=[],observations:Observation[]=[];const color=(role:string)=>String(v['palette.'+role]);
 function rect(id:string,role:string,x:number,y:number,width:number,height:number){rects.push({id,role,x,y,width,height,fill:color(role)});}
 function text(id:string,role:TextRole,content:string,x:number,y:number,width:number,height:number){const k='typography.'+role+'.',style={size:Number(v[k+'size']),weight:Number(v[k+'weight']),spacing:Number(v[k+'spacing']),lineHeight:Number(v[k+'lineHeight']),align:String(v[k+'align'])};const lines:string[]=[];let line='',used=0;for(const char of content){const cw=estimate(char,style);if(line&&used+cw>width){lines.push(line);line='';used=0;}line+=char;used+=cw;}lines.push(line);const overflow=lines.length*style.size*style.lineHeight>height||lines.some(l=>[...l].reduce((a,c)=>a+estimate(c,style),0)>width);texts.push({id,role,text:content,lines,style,x,y,width,height,fill:color('text'),overflow});if(overflow)observations.push({code:'text-overflow',message:textLabel(id)+'：预计文字超出分配区域，检查拥挤、重叠或裁切。'});if(/[\uFFFD\u0000-\u0008]/.test(content))observations.push({code:'glyph',message:textLabel(id)+'：原文含替换字符或不可显示控制字符。'});}
 const narrow=W<500,margin=20,inner=W-40;
 rect('background','background',0,0,W,H);rect('header-band','secondary',0,0,W,120);
 text('title','title',scene.text.title,margin,12,inner,46);text('body','body',scene.text.body,margin,64,inner,52);
 const top=132,bottom=H-58,chartH=bottom-top;
 if(scene.quarters){const step=inner/4;for(const [i,q] of scene.quarters.entries()){const x=margin+i*step,bw=step*.56,bh=q.revenue/40*(chartH-42);const bx=x+(step-bw)/2,by=bottom-24-bh;rect(q.quarter,i===3?'accent':'primary',bx,by,bw,bh);text(q.quarter+'-value','auxiliary',q.revenue.toFixed(1),bx,by-24,bw,24);text(q.quarter+'-label','auxiliary',q.quarter,bx,bottom-24,bw,24);}text('total-label','auxiliary','四季度合计',margin,bottom,96,28);text('total','body',scene.quarters.reduce((a,q)=>a+q.revenue,0).toFixed(1),margin+100,bottom,inner-100,28);}
 else{const labels=['画幅','像素','时长'];for(const [i,label] of labels.entries()){if(narrow){const row=chartH/3,y=top+i*row;rect('concept-'+i,i===2?'accent':'primary',margin,y,40,row-8);text('concept-'+i,'body',label,margin+52,y,inner-52,row-8);}else{const x=margin+i*inner/3,ww=inner/3-8;rect('concept-'+i,i===2?'accent':'primary',x,top+38,ww,chartH-48);text('concept-'+i,'body',label,x,top,ww,36);}}}
 text('auxiliary','auxiliary',scene.text.auxiliary,margin,H-28,inner,28);
 const clip=(r:Rect)=>{const x=transform.x+r.x*scale,y=transform.y+r.y*scale;return Math.max(0,Math.min(frame.width,x+r.width*scale)-Math.max(0,x))*Math.max(0,Math.min(frame.height,y+r.height*scale)-Math.max(0,y));};
 const areas:Record<string,number>={background:clip(rects[0]),primary:0,secondary:0,accent:0};for(const r of rects.slice(1)){const a=clip(r);areas[r.role]+=a;areas.background-=a;}
 const loss=Math.max(0,1-clip(rects[0])/(W*H*scale*scale));if(loss>1e-8)observations.push({code:'crop-loss',message:'裁切：源画面可见面积减少 '+(loss*100).toFixed(1)+'%，边缘文字或图形可能丢失。'});
 for(const role of ['background','secondary']){const a=luminance(color(role)),b=luminance(color('text'));if((Math.max(a,b)+.05)/(Math.min(a,b)+.05)<4.5)observations.push({code:'low-contrast',message:'文字与 '+role+' 对比偏低，请观察实际可读性（教学提示，非正式合规判定）。'});}
 return {frame,source,display:{width:frame.width*fit,height:frame.height*fit},transform,rects,texts,areas,loss,strategy,observations};
}
export function validateVisual(s:VisualState){return renderVisual(s,sceneFor(s.sceneId,s.environmentId),{width:640,height:640}).observations;}
