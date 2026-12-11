import {BriefContext} from './BriefContext.tsx';
import {BriefWorkspace} from './BriefWorkspace.tsx';
import {createTask as createDomainTask} from '../domain/task.ts';
import type {Task,Draft} from '../domain/task.ts';
import {createVisualSession} from '../experiments/visual/state.ts';
import {useState,useSyncExternalStore,useEffect,useRef,useLayoutEffect} from 'react';
import type {FormEvent,ReactNode} from 'react';
import {catalog,findUnit} from '../content/catalog.ts';
import type {Node} from '../content/types.ts';
import {createNavigation,lookupUnits,unitAccess,unitPath} from './navigation.ts';
import type {RouteContext} from './navigation.ts';
import {TeachingView} from './TeachingView.tsx';
type Navigation=ReturnType<typeof createNavigation>;
const nav=createNavigation();
const nodeMap=new Map(catalog.nodes.map(n=>[n.id,n]));
function Directory({ctx,onOpen}:{ctx:RouteContext;onOpen:(id:string,moduleId?:string)=>void}){
  const module=catalog.modules.find(m=>m.id===ctx.moduleId)!;
  const [expanded,setExpanded]=useState<Set<string>>(()=>new Set(module.rootIds.filter(id=>{const n=nodeMap.get(id);return n?.kind==='group'&&n.children.some(ch=>{const x=nodeMap.get(ch);return x?.kind==='unit'&&unitAccess(x.unitId).knowledge;});})));
  const activePath=ctx.unitId?unitPath(ctx.moduleId,ctx.unitId):undefined;
  useEffect(()=>{if(!activePath)return;setExpanded(old=>new Set([...old,...catalog.nodes.filter(n=>n.kind==='group'&&activePath.includes(n.title)).map(n=>n.id)]));},[ctx.moduleId,ctx.unitId]);
  function node(n:Node):ReactNode{
    if(n.kind==='group'){const open=expanded.has(n.id);return <li key={n.id} className="group"><button className="group-button" aria-expanded={open} onClick={()=>setExpanded(old=>{const next=new Set(old);open?next.delete(n.id):next.add(n.id);return next;})}><span className="chevron" aria-hidden="true">{open?'▾':'▸'}</span><span>{n.title}</span><span className="group-id">{n.id}</span></button>{open&&<ul>{n.children.map(id=>{const child=nodeMap.get(id);return child?node(child):null;})}</ul>}</li>;}
    const access=unitAccess(n.unitId);return <li key={n.id}><button className={'unit-link '+(ctx.unitId===n.unitId?'selected':'')} disabled={!access.knowledge||(ctx.route==='create'&&!ctx.taskId)} aria-current={ctx.unitId===n.unitId?'page':undefined} onClick={()=>onOpen(n.unitId)}><span>{n.title}</span><small>{access.experiment?'实验':access.knowledge?'知识':'待建'}</small></button></li>;
  }
  return <nav aria-label="知识目录"><ul className="directory-tree">{module.rootIds.map(id=>{const n=nodeMap.get(id);return n?node(n):null;})}</ul></nav>;
}
function Overview({ctx,onOpen,onCreate,onResume}:{ctx:RouteContext;onOpen:(id:string)=>void;onCreate:(name:string)=>boolean;onResume:()=>void}){
  const [name,setName]=useState('');
  const [error,setError]=useState('');
  const units=catalog.units.filter(u=>unitAccess(u.id).knowledge&&unitPath(ctx.moduleId,u.id));
  function submit(e:FormEvent){e.preventDefault();if(!onCreate(name))setError('请输入 1–100 字的任务名称。');else{setName('');setError('');}}
  if(ctx.route==='create'&&!ctx.taskId)return <div className="overview"><p className="unit-eyebrow">实操创作 / 当前会话</p><h1 tabIndex={-1} data-testid="view-heading">从一个真实创作任务开始</h1><p className="lead">先建立任务，再按需查阅同一套专业知识。无需填满十二个维度。</p><form className="task-form" onSubmit={submit}><label htmlFor="task-name">任务名称</label><input id="task-name" placeholder="例如：季度经营汇报视频" value={name} maxLength={100} onChange={e=>setName(e.target.value)} required/><button className="primary" type="submit">建立任务</button>{error&&<p role="alert">{error}</p>}</form><p className="muted">当前阶段仅支持一个会话内任务；任务内容可编辑；文件保存与恢复将在 T06 实现。刷新页面会清空当前任务。</p></div>;
  return <div className="overview"><p className="unit-eyebrow">{ctx.route==='learn'?'系统学习':'实操创作'} / 专业需求表达</p><h1 tabIndex={-1} data-testid="view-heading">{ctx.route==='learn'?'探索视频的专业表达':ctx.taskName}</h1><p className="lead">{ctx.route==='learn'?'理解概念、观察效果，再将专业选择转化为自己的创作语言。学习不需要先建立任务。':'从当前任务出发，查阅需要的知识；不会自动写入创作要求。'}</p>{ctx.canResumeTaskUnit&&<button onClick={onResume}>继续任务内查阅</button>}<div className="overview-line"><strong>首批知识查阅</strong><span className="muted">{catalog.units.length} 个候选单元 · {units.length} 个知识入口 · {units.filter(u=>unitAccess(u.id).experiment).length} 个已开放实验</span></div><div className="lesson-list">{units.map(u=><button className="lesson-row" key={u.id} onClick={()=>onOpen(u.id)}><div><span className="unit-code">{u.id}</span><h2>{u.title}</h2><p>{u.knowledge?.core}</p></div><span aria-hidden="true" className="row-arrow">→</span></button>)}</div><p className="muted small">其他目录项标为待建，不会打开空壳页面。两个完整非媒体实验及一个画幅部分实验已开放；媒体仍待准入。</p></div>;
}
export function App({navigation=nav}:{navigation?:Navigation}){
  const ctx=useSyncExternalStore(navigation.subscribe,navigation.getContext);
  const [visualSession]=useState(createVisualSession);
  const [task,setTask]=useState<Task|null>(null),[drafts,setDrafts]=useState<Draft[]>([]);
  function createTarget(name:string){if(task)return null;const t=createDomainTask('',name.trim());if(!navigation.createTask(name,true,t.id))return null;setTask(t);return t;}
  function putDraft(d:Draft){setDrafts(old=>old.some(x=>x.id===d.id)?old.map(x=>x.id===d.id?d:x):[...old,d]);}
  function dropDraft(id:string){setDrafts(old=>old.filter(x=>x.id!==id));}
  function showBrief(){if(navigation.getContext().route==='create'&&!navigation.getContext().briefOpen)navigation.toggleBrief();}
  const contextId=ctx.route==='learn'?'learn':'task:'+ctx.taskId;
  const [query,setQuery]=useState(''),[scope,setScope]=useState('all'),[searchOpen,setSearchOpen]=useState(false);
  const searchRef=useRef<HTMLInputElement>(null),mainRef=useRef<HTMLElement>(null);
  const current=ctx.unitId?findUnit(ctx.unitId):undefined;
  const results=lookupUnits(query,scope==='module'?ctx.moduleId:undefined);
  useEffect(()=>{if(searchOpen)searchRef.current?.focus();},[searchOpen]);
  const [focusRequest,setFocusRequest]=useState(0);
  useLayoutEffect(()=>{if(focusRequest)mainRef.current?.querySelector<HTMLElement>('[data-testid="view-heading"]')?.focus();},[focusRequest]);
  function focusView(){setFocusRequest(n=>n+1);}
  function open(id:string,moduleId?:string){if(navigation.openUnit(id,moduleId)){setSearchOpen(false);setQuery('');focusView();}}
  function switchRoute(route:'learn'|'create'){navigation.switchRoute(route);setSearchOpen(false);focusView();}
  return <BriefContext.Provider value={{task,drafts,createTarget,setTask,putDraft,dropDraft,showBrief}}><div className="workbench" data-route={ctx.route}>
    <a className="skip" href="#main">跳至主要内容</a>
    <header className="topbar"><div className="brand"><span className="brand-mark" aria-hidden="true">V</span><div><strong>Vibe Video</strong><small>Learning Workbench</small></div></div><nav className="routes" aria-label="学习与创作路线"><button aria-pressed={ctx.route==='learn'} onClick={()=>switchRoute('learn')}>系统学习</button><button aria-pressed={ctx.route==='create'} onClick={()=>switchRoute('create')}>实操创作</button></nav><div className="top-actions"><button aria-expanded={searchOpen} onClick={()=>setSearchOpen(v=>!v)}>⌕ 快速查阅</button><span className="version">T05 · 研发预览</span></div></header>
    <div className={'workspace '+(ctx.navigationCollapsed?'collapsed':'')}>
      <aside className="sidebar" aria-label="模块与目录"><div className="sidebar-top"><button className="icon-button" aria-label={ctx.navigationCollapsed?'展开目录':'收起目录'} aria-expanded={!ctx.navigationCollapsed} onClick={()=>navigation.toggleNavigation()}>{ctx.navigationCollapsed?'☰':'‹'}</button>{!ctx.navigationCollapsed&&<span>知识导航</span>}</div>{ctx.navigationCollapsed?<button className="collapsed-search icon-button" aria-label="快速查阅" onClick={()=>setSearchOpen(true)}>⌕</button>:<><div className="module-picker"><label htmlFor="module">当前模块</label><select id="module" value={ctx.moduleId} onChange={e=>{navigation.selectModule(e.target.value);focusView();}}>{catalog.modules.map(m=><option key={m.id} value={m.id}>{m.title}</option>)}</select></div><p className="directory-note">{catalog.modules.find(m=>m.id===ctx.moduleId)?.rootIds.length} 个维度 · {catalog.units.length} 个候选单元</p><Directory key={ctx.moduleId} ctx={ctx} onOpen={open}/></>}</aside>
      <div className="content-shell">
        <div className="context-bar"><div className="breadcrumb">{(ctx.unitId?unitPath(ctx.moduleId,ctx.unitId):[catalog.modules.find(m=>m.id===ctx.moduleId)?.title])?.join(' / ')}</div>{ctx.route==='create'&&ctx.taskId&&<div className="task-actions"><span className="task-name" data-testid="task-name">{ctx.taskName}</span><button onClick={()=>{navigation.returnToTask();focusView();}}>返回任务</button><button aria-expanded={ctx.briefOpen} onClick={()=>navigation.toggleBrief()}>{ctx.briefOpen?'收起 Brief':'查看 Brief'}</button></div>}</div>
        {searchOpen&&<section className="search-panel" aria-label="快速查阅"><div className="section-heading"><h2>快速查阅</h2><button onClick={()=>{setSearchOpen(false);focusView();}}>关闭查阅</button></div><div className="search-fields"><label className="sr-only" htmlFor="lookup">搜索知识</label><input ref={searchRef} id="lookup" value={query} onChange={e=>setQuery(e.target.value)} placeholder="搜索关键词或单元 ID" onKeyDown={e=>{if(e.key==='Escape'){setSearchOpen(false);focusView();}}}/><label className="sr-only" htmlFor="scope">检索范围</label><select id="scope" value={scope} onChange={e=>setScope(e.target.value)}><option value="all">所有模块</option><option value="module">当前模块</option></select></div>{query.trim()?<div className="results" aria-live="polite">{results.length?results.map(x=><button key={x.moduleId+'/'+x.unitId} disabled={!x.knowledge||(ctx.route==='create'&&!ctx.taskId)} onClick={()=>open(x.unitId,x.moduleId)}><strong>{x.title}</strong><small>{x.path.join(' / ')} · {x.unitId} · {x.knowledge?'知识可查阅':'待建设'}</small></button>):<p>未找到相关知识。</p>}</div>:<p className="muted small">从已交付目录中检索；同一单元不会复制正文。</p>}</section>}
        <div className={'work-area '+(ctx.briefOpen?'with-brief':'')}><main id="main" ref={mainRef}>{current?<TeachingView key={contextId+current.id} unit={current} session={visualSession} contextId={contextId}/>:<><Overview key={ctx.route+'-'+ctx.taskId} ctx={ctx} onOpen={open} onCreate={name=>!!createTarget(name)} onResume={()=>{navigation.resumeTaskUnit();focusView();}}/>{ctx.route==='create'&&ctx.taskId&&!ctx.briefOpen&&<BriefWorkspace/>}</>}</main>
        {ctx.briefOpen&&<aside className="brief-panel" aria-label="Brief 辅助区"><button onClick={()=>navigation.toggleBrief()}>关闭</button><BriefWorkspace compact onFull={()=>{navigation.returnToTask();focusView();}}/></aside>}</div>
      </div>
    </div>
  </div></BriefContext.Provider>;
}
