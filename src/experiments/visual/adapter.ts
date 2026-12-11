import {createVisualState,sceneFor,sameIdentity,validateState} from './state.ts';
import {renderVisual,textLabel} from './renderer.ts';
import type {Identity,VisualState,VisualInstance,Viewport} from './types.ts';
export function mount(host:HTMLElement,context:Identity):VisualInstance{
 const id=Object.freeze({...context});let state=createVisualState(id.sceneId,id.environmentId,id.contextId);if(!sameIdentity(state,id))throw Error('Invalid mount identity');
 const scene=sceneFor(id.sceneId,id.environmentId),doc=host.ownerDocument,ns='http://www.w3.org/2000/svg';
 const svg=doc.createElementNS(ns,'svg');svg.setAttribute('role','img');svg.setAttribute('aria-label',scene.title+' · 非媒体教学示意');svg.style.display='block';svg.style.maxWidth='100%';svg.style.margin='auto';svg.style.background='#d5dbe1';svg.style.overflow='hidden';svg.setAttribute('preserveAspectRatio','xMidYMid meet');
 const warning=doc.createElement('p');warning.className='measured-warning';warning.hidden=true;warning.setAttribute('aria-live','polite');host.append(svg,warning);
 let viewport:Viewport={width:640,height:360},disposed=false;
 function live(){if(disposed)throw Error('Visual instance disposed');}
 function add(parent:SVGElement,tag:'g'|'rect'|'text'|'tspan',attrs:Record<string,string|number>,text?:string){const n=doc.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;parent.appendChild(n);return n;}
 function render(){
  const m=renderVisual(state,scene,viewport);svg.replaceChildren();const {frame,display,transform}=m;
  for(const [k,v] of Object.entries({'viewBox':'0 0 '+frame.width+' '+frame.height,width:display.width,height:display.height,'data-accent':state.values['palette.accent'],'data-title-size':state.values['typography.title.size'],'data-ratio':state.values['aspect.ratio'],'data-strategy':m.strategy,'data-scene':scene.id,'data-loss':m.loss,'data-scale-x':transform.scaleX,'data-scale-y':transform.scaleY}))svg.setAttribute(k,String(v));
  const g=add(svg,'g',{transform:'translate('+transform.x+' '+transform.y+') scale('+transform.scaleX+' '+transform.scaleY+')','data-testid':'source-content'});
  for(const r of m.rects)add(g,'rect',{x:r.x,y:r.y,width:r.width,height:r.height,fill:r.fill,'data-role':r.role,'data-shape-id':r.id});
  const issues:string[]=[],boxes:{id:string;x:number;y:number;width:number;height:number}[]=[];
  for(const t of m.texts){
   const st=t.style,x=t.x+(st.align==='right'?t.width:st.align==='center'?t.width/2:0);
   const el=add(g,'text',{'data-role':t.role,'data-text-id':t.id,'data-original':t.text,'data-line-height':st.lineHeight,'font-family':'system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif','font-size':st.size,'font-weight':st.weight,'letter-spacing':st.spacing,'text-anchor':st.align==='right'?'end':st.align==='center'?'middle':'start',fill:t.fill});
   const probe=add(el,'tspan',{x,y:0},'') as SVGTSpanElement;
   const lines:string[]=[];let line='';
   for(const char of t.text){probe.textContent=line+char;if(line&&probe.getComputedTextLength()>t.width){lines.push(line);line=char;}else line+=char;}
   lines.push(line);probe.textContent=lines[0];
   const ascent=Math.max(st.size*.9,-probe.getBBox().y);
   probe.remove();lines.forEach((part,i)=>add(el,'tspan',{x,y:t.y+ascent+i*st.size*st.lineHeight},part));
   try{const b=(el as SVGTextElement).getBBox();boxes.push({id:t.id,x:b.x,y:b.y,width:b.width,height:b.height});if(b.x<t.x-2||b.y<t.y-2||b.x+b.width>t.x+t.width+2||b.y+b.height>t.y+t.height+2)issues.push(textLabel(t.id));if(b.width===0&&t.text.trim())issues.push(textLabel(t.id)+'（字形尺寸异常）');}catch{issues.push(textLabel(t.id)+'（无法测量）');}
  }
  for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];if(Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x)>2&&Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y)>2)issues.push(textLabel(a.id)+'/'+textLabel(b.id)+'（重叠）');}
  svg.setAttribute('data-measured-overflow',String(issues.length));warning.hidden=!issues.length;warning.textContent=issues.length?'实际文字边界提示：'+[...new Set(issues)].join('、')+'；检查裁切、拥挤或重叠。':'';
 }
 render();
 return {update(next){live();validateState(next);if(!sameIdentity(next,id))throw Error('State belongs to another instance context');state=next;render();},resize(next){live();if(!Number.isFinite(next.width)||!Number.isFinite(next.height)||next.width<=0||next.height<=0)throw Error('Invalid viewport');if(next.width!==viewport.width||next.height!==viewport.height){viewport={...next};render();}},dispose(){if(disposed)return;disposed=true;svg.remove();warning.remove();}};
}
