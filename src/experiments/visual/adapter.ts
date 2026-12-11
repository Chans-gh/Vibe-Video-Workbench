import {createVisualState,sceneFor,sameIdentity,validateState} from './state.ts';
import type {Identity,VisualState,VisualInstance,Viewport} from './types.ts';
export function mount(host:HTMLElement,context:Identity):VisualInstance{
 const id=Object.freeze({...context});let state=createVisualState(id.sceneId,id.environmentId,id.contextId);if(!sameIdentity(state,id))throw Error('Invalid mount identity');
 const scene=sceneFor(id.sceneId,id.environmentId),doc=host.ownerDocument,ns='http://www.w3.org/2000/svg';
 const svg=doc.createElementNS(ns,'svg');svg.setAttribute('role','img');svg.setAttribute('aria-label',scene.title+' · 引擎教学示意');svg.setAttribute('viewBox','0 0 640 360');svg.style.display='block';svg.style.maxWidth='100%';svg.style.margin='auto';svg.style.background='#e5e9ed';
 let viewport:Viewport={width:640,height:360},disposed=false;
 function live(){if(disposed)throw Error('Visual instance disposed');}
 function add(tag:'rect'|'text',attrs:Record<string,string|number>,text?:string){const node=doc.createElementNS(ns,tag);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));if(text!==undefined)node.textContent=text;svg.appendChild(node);return node;}
 function size(){const [w,h]=String(state.values['aspect.ratio']).split(':').map(Number);const width=Math.min(viewport.width,viewport.height*w/h);svg.setAttribute('width',String(width));svg.setAttribute('height',String(width*h/w));}
 function render(){const accent=String(state.values['palette.accent']),titleSize=Number(state.values['typography.title.size']);svg.replaceChildren();svg.setAttribute('data-accent',accent);svg.setAttribute('data-title-size',String(titleSize));svg.setAttribute('data-ratio',String(state.values['aspect.ratio']));svg.setAttribute('data-scene',scene.id);
  add('rect',{width:640,height:360,fill:'#fff'});add('text',{x:24,y:72,'font-size':titleSize,'font-weight':700,fill:'#22313d','data-role':'title'},scene.text.title);add('text',{x:24,y:110,'font-size':16,fill:'#526473'},scene.text.body);
  if(scene.quarters){scene.quarters.forEach((q,i)=>{const x=52+i*145,h=q.revenue*4;add('rect',{x,y:276-h,width:76,height:h,rx:4,fill:i===3?accent:'#147e75',...(i===3?{'data-role':'accent'}:{})});add('text',{x:x+38,y:264-h,'text-anchor':'middle','font-size':16,fill:'#22313d'},q.revenue.toFixed(1));add('text',{x:x+38,y:300,'text-anchor':'middle','font-size':16,fill:'#22313d'},q.quarter);});}
  else ['画幅','像素','时长'].forEach((label,i)=>{const x=24+i*201;add('rect',{x,y:150,width:188,height:120,rx:8,fill:i===2?accent:'#147e75',...(i===2?{'data-role':'accent'}:{})});add('text',{x:x+94,y:214,'text-anchor':'middle','font-size':25,'font-weight':650,fill:'#fff'},label);});
  add('text',{x:24,y:338,'font-size':13,fill:'#526473'},scene.text.auxiliary);size();
 }
 render();host.appendChild(svg);
 return {update(next){live();validateState(next);if(!sameIdentity(next,id))throw Error('State belongs to another instance context');state=next;render();},resize(next){live();if(!Number.isFinite(next.width)||!Number.isFinite(next.height)||next.width<=0||next.height<=0)throw Error('Invalid viewport');viewport={...next};size();},dispose(){if(disposed)return;disposed=true;svg.remove();}};
}
