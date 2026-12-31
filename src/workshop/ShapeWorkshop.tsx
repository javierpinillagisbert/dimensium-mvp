import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, PointerEvent } from 'react';
import type { Language } from '../i18n';
import { AXES, LIMIT, MAX_EDGES, MAX_VERTICES, PAIRS, PLANES, addVertex, connectEdge, extrude, isShape, removeVertex, setVertex, snap, template } from './geometry';
import type { Axis, Plane, Shape, Template, Vec4 } from './geometry';
import { workshopCopy } from './copy';
import { ProjectionViews } from './ProjectionViews';
import './workshop.css';

type Mode = 'draw' | 'move' | 'edge';
type History = {past:Shape[]; present:Shape; future:Shape[]};
const storageKey='dimensium.workshop.v1';
const HISTORY_LIMIT=40;
const templateIds:Template[]=['empty','point','line','triangle','house','cube','pyramid','tesseract'];
const format=(n:number)=>Number(n.toFixed(2)).toString();

function readInitial(lang:Language):History {
  try {
    const raw=localStorage.getItem(storageKey);
    if(raw){const shape=JSON.parse(raw);if(isShape(shape))return {past:[],present:shape,future:[]}}
  } catch { /* An empty or corrupt saved shape never prevents starting. */ }
  return {past:[],present:template('house',workshopCopy[lang].templates.house),future:[]};
}

function CoordinateField({axis,value,onCommit}:{axis:Axis;value:number;onCommit:(n:number)=>void}) {
  const [draft,setDraft]=useState(format(value));
  useEffect(()=>setDraft(format(value)),[value]);
  function commit() {
    const v=Number(draft);
    if(draft.trim()!==''&&Number.isFinite(v)){const bounded=Math.max(-LIMIT,Math.min(LIMIT,Math.round(v*100)/100));onCommit(bounded);setDraft(format(bounded))}
    else setDraft(format(value));
  }
  return <label className="ws-coordinate"><span>{AXES[axis]}</span><input type="number" aria-label={AXES[axis]} inputMode="decimal" min={-LIMIT} max={LIMIT} step=".25" value={draft} onChange={e=>setDraft(e.target.value)} onBlur={commit} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}}/></label>
}

function DrawingBoard({shape,plane,mode,selected,lang,onPoint,onVertex,onDragPreview,onDragCommit,showLabels}:{
  shape:Shape;plane:Plane;mode:Mode;selected:number|null;lang:Language;showLabels:boolean;
  onPoint:(p:[number,number])=>void;onVertex:(id:number)=>void;
  onDragPreview:(id:number,p:Vec4)=>void;onDragCommit:(id:number,p:Vec4,cancelled:boolean)=>void;
}) {
  const t=workshopCopy[lang], [a,b]=PAIRS[plane];
  const drag=useRef<{id:number;vertex:number;p:Vec4;extent:number;changed:boolean}|null>(null);
  const modelExtent=Math.min(LIMIT,Math.max(3,Math.ceil(Math.max(0,...shape.vertices.map(v=>Math.max(Math.abs(v.p[a]),Math.abs(v.p[b])))))));
  const extent=drag.current?.extent??modelExtent;
  const scale=132/extent, cx=200,cy=160;
  const world=(e:PointerEvent<SVGSVGElement>,range=extent):[number,number]|null=>{
    const transform=e.currentTarget.getScreenCTM();if(!transform)return null;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(transform.inverse());
    const k=132/range;
    // The square is the editable area; don't create phantom points from labels or margin clicks.
    if(!drag.current&&(p.x<cx-132||p.x>cx+132||p.y<cy-132||p.y>cy+132))return null;
    return [snap(Math.max(-range,Math.min(range,(p.x-cx)/k))),snap(Math.max(-range,Math.min(range,(cy-p.y)/k)))];
  };
  const points=shape.vertices.map(v=>({id:v.id,p:v.p,x:cx+v.p[a]*scale,y:cy-v.p[b]*scale}));
  const map=new Map(points.map(p=>[p.id,p]));
  const grid=Array.from({length:extent*2+1},(_,i)=>i-extent);
  function down(e:PointerEvent<SVGSVGElement>){
    if(!e.isPrimary||e.button!==0)return;
    const hit=(e.target as Element).closest('[data-vertex]')?.getAttribute('data-vertex');
    const id=hit?Number(hit):null;
    if(id!==null&&map.has(id)){
      if(mode==='move'){
        onVertex(id);
        drag.current={id:e.pointerId,vertex:id,p:[...map.get(id)!.p],extent,changed:false};
        e.currentTarget.setPointerCapture(e.pointerId);
      }else onVertex(id);
    }else if(mode==='draw'){
      const point=world(e);if(point)onPoint(point);
    }else if(mode==='move')onVertex(-1);
  }
  function move(e:PointerEvent<SVGSVGElement>){
    const d=drag.current;if(!d||d.id!==e.pointerId)return;const pos=world(e,d.extent);if(!pos)return;
    if(pos[0]===d.p[a]&&pos[1]===d.p[b])return;
    d.p[a]=pos[0];d.p[b]=pos[1];d.changed=true;onDragPreview(d.vertex,[...d.p]);
  }
  function end(e:PointerEvent<SVGSVGElement>,cancelled=false){
    const d=drag.current;if(!d||d.id!==e.pointerId)return;
    drag.current=null;onDragCommit(d.vertex,d.p,cancelled||!d.changed);
  }
  const visiblePoints=[...points.filter(p=>p.id!==selected),...points.filter(p=>p.id===selected)];
  return <svg viewBox="0 0 400 320" className={'ws-editor-svg ws-mode-'+mode} role="img" aria-label={t.editorAria+' '+plane}
    onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={e=>end(e,true)} onLostPointerCapture={e=>end(e,true)}>
    <rect x="1" y="1" width="398" height="318" rx="14" className="ws-diagram-bg"/>
    <rect x="68" y="28" width="264" height="264" rx="3" fill="#101d30" stroke="#435a76"/>
    {grid.map(i=><g key={i}><line x1={cx+i*scale} y1="28" x2={cx+i*scale} y2="292" stroke={i===0?'#6684a1':'#2b415a'} strokeDasharray={i===0?'':'3 5'}/><line x1="68" y1={cy-i*scale} x2="332" y2={cy-i*scale} stroke={i===0?'#6684a1':'#2b415a'} strokeDasharray={i===0?'':'3 5'}/>
      {i!==0&&<><text x={cx+i*scale} y="307" textAnchor="middle" fill="#9eb1c8" fontSize="10">{i}</text><text x="60" y={cy-i*scale+3} textAnchor="end" fill="#9eb1c8" fontSize="10">{i}</text></>}</g>)}
    <g fill="#a5e5ee" fontSize="13" fontWeight="700"><text x="344" y="154">{AXES[a]}</text><text x="207" y="20">{AXES[b]}</text></g>
    {shape.edges.map(([aId,bId])=>{const p=map.get(aId),q=map.get(bId);return p&&q?<line key={aId+'-'+bId} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={selected===aId||selected===bId?'#f2d394':'#83dce8'} strokeWidth={selected===aId||selected===bId?2.8:2.1} strokeLinecap="round" opacity=".92"/>:null})}
    {visiblePoints.map(p=><g key={p.id} data-vertex={p.id} className="ws-vertex">
      <circle cx={p.x} cy={p.y} r="13" fill="transparent"/>
      {p.id===selected&&<circle cx={p.x} cy={p.y} r="10" stroke="#f2d394" fill="#f2d39425" strokeWidth="1.5"/>}
      <circle cx={p.x} cy={p.y} r={p.id===selected?5.5:4.7} fill={p.id===selected?'#f2d394':'#c3f4f8'} stroke="#122136" strokeWidth="1.4"/>
      <title>P{p.id}: {p.p.map(format).join(', ')}</title>
      {(p.id===selected||(showLabels&&points.length<=24))&&<text x={p.x+9} y={p.y-9} fill={p.id===selected?'#f2d394':'#a9d8e9'} fontSize="11" fontWeight="650" pointerEvents="none">P{p.id}</text>}
    </g>)}
    {points.length===0&&<text x="200" y="156" textAnchor="middle" fill="#abc2d9" fontSize="12" pointerEvents="none">{t.emptyCanvas}</text>}
  </svg>;
}

export default function ShapeWorkshop({lang}:{lang:Language}) {
  const t=workshopCopy[lang];
  const [history,setHistory]=useState<History>(()=>readInitial(lang));
  const shape=history.present;
  const [selected,setSelected]=useState<number|null>(null);
  const [plane,setPlane]=useState<Plane>('XY');
  const [mode,setMode]=useState<Mode>('draw');
  const [templateChoice,setTemplateChoice]=useState<Template>('house');
  const [target,setTarget]=useState<number|null>(null);
  const [distance,setDistance]=useState(2);
  const [preview,setPreview]=useState<{id:number;p:Vec4}|null>(null);
  const [labels,setLabels]=useState(true);
  const [message,setMessage]=useState('');
  const [saveOk,setSaveOk]=useState(true);
  const fileRef=useRef<HTMLInputElement>(null);
  const active=shape.vertices.find(v=>v.id===selected);
  const displayShape=preview?setVertex(shape,preview.id,preview.p):shape;
  const activeDisplay=displayShape.vertices.find(v=>v.id===selected);
  const [a,b]=PAIRS[plane];

  useEffect(()=>{try{localStorage.setItem(storageKey,JSON.stringify(shape));setSaveOk(true)}catch{setSaveOk(false)}},[shape]);

  function commit(next:Shape) {
    if(next===shape)return;
    setHistory(h=>({past:[...h.past.slice(-(HISTORY_LIMIT-1)),h.present],present:next,future:[]}));
    setMessage('');
  }
  function replace(next:Shape) {commit(next);setSelected(null);setTarget(null);setPreview(null)}
  function undo() {
    if(!history.past.length)return;
    setHistory(h=>({past:h.past.slice(0,-1),present:h.past[h.past.length-1],future:[h.present,...h.future]}));
    setSelected(null);setTarget(null);setPreview(null);setMessage('');
  }
  function redo() {
    if(!history.future.length)return;
    setHistory(h=>({past:[...h.past.slice(-(HISTORY_LIMIT-1)),h.present],present:h.future[0],future:h.future.slice(1)}));
    setSelected(null);setTarget(null);setPreview(null);setMessage('');
  }
  function add(p:[number,number]) {
    const coords:Vec4=active?[...active.p]:[0,0,0,0];coords[a]=p[0];coords[b]=p[1];
    const result=addVertex(shape,coords,mode==='draw'?active?.id:undefined);
    if(!result){setMessage(t.limitReached);return}
    commit(result.shape);setSelected(result.id);setTarget(null);
  }
  function clickVertex(id:number) {
    if(id===-1){setSelected(null);return}
    if(active&&active.id!==id&&mode!=='move'){
      const next=connectEdge(shape,active.id,id,mode==='edge');
      if(next===shape&&shape.edges.length>=MAX_EDGES){setMessage(t.limitReached);return}
      commit(next);
    }
    setSelected(id);setTarget(null);
  }
  function createTemplate(){
    replace(template(templateChoice,templateChoice==='empty'?t.untitled:t.templates[templateChoice]));setMode('draw');setPlane('XY')
  }
  function extend(axis:Axis){
    const next=extrude(shape,axis,distance);if(!next){setMessage(t.extendError);return}
    replace(next);setMode('move');
  }
  function dropSelected(){
    if(!active)return;replace(removeVertex(shape,active.id))
  }
  function downloadShape(){
    const blob=new Blob([JSON.stringify(shape,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=(shape.name.trim().replace(/[^\p{L}\p{N}-]+/gu,'-')||'dimensium')+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  async function importShape(e:ChangeEvent<HTMLInputElement>){
    const file=e.target.files?.[0];e.target.value='';if(!file)return;
    try{if(file.size>300_000)throw Error();const parsed:unknown=JSON.parse(await file.text());if(!isShape(parsed))throw Error();replace(parsed);setMode('move');setMessage(t.imported)}catch{setMessage(t.importError)}
  }
  const help=mode==='draw'?t.drawHelp:mode==='move'?t.moveHelp:t.edgeHelp;
  return <div className="ws">
    <aside className="ws-first"><strong>{t.exampleTitle}</strong><p>{t.example}</p></aside>
    <section className="ws-section" aria-labelledby="drawing-heading">
      <div className="ws-heading-row"><div className="ws-section-heading"><p className="m-eyebrow">{t.step1}</p><h2 id="drawing-heading" tabIndex={-1}>{t.editorTitle}</h2><p>{t.editorInfo}</p></div><button type="button" className="ws-button ws-jump" onClick={()=>{const h=document.getElementById('projection-heading');h?.focus({preventScroll:true});h?.scrollIntoView({block:'start'})}}>{t.jumpProjection} ↓</button></div>
      <div className="ws-toolbar">
        <label className="ws-field ws-name"><span>{t.name}</span><input type="text" maxLength={80} value={shape.name} placeholder={t.untitled} onChange={e=>{const name=e.target.value;setHistory(h=>({...h,present:{...h.present,name}}))}}/></label>
        <div className="ws-load"><label className="ws-field"><span>{t.template}</span><select value={templateChoice} onChange={e=>setTemplateChoice(e.target.value as Template)}>{templateIds.map(id=><option key={id} value={id}>{t.templates[id]}</option>)}</select></label><button type="button" className="ws-button ws-primary" onClick={createTemplate}>{t.load}</button></div>
        <div className="ws-actions ws-history"><button type="button" className="ws-button" disabled={!history.past.length} onClick={undo}>↶ {t.undo}</button><button type="button" className="ws-button" disabled={!history.future.length} onClick={redo}>↷ {t.redo}</button></div>
      </div>
      <div className="ws-build-grid">
        <div className="ws-panel ws-draw-panel">
          <div className="ws-panel-title"><h3>{t.plane}</h3><span className="ws-chip">{plane}</span></div>
          <div className="ws-plane-selector" role="group" aria-label={t.plane}>{PLANES.map(p=><button type="button" key={p} aria-pressed={plane===p} className={p===plane?'active':''} onClick={()=>{setPlane(p);setPreview(null)}}>{p}</button>)}</div>
          <div className="ws-mode-selector" role="group" aria-label={t.editorTitle}>{(['draw','move','edge'] as Mode[]).map(m=><button type="button" key={m} aria-pressed={mode===m} className={m===mode?'active':''} onClick={()=>setMode(m)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{m==='draw'?<><circle cx="7" cy="17" r="2"/><circle cx="17" cy="7" r="2"/><path d="m8.5 15.5 7-7m4-5v7m-3.5-3.5h7"/></>:m==='move'?<><path d="M12 3v18M3 12h18m-12-6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3"/></>:<><circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="m8 16 8-8"/></>}</svg>{t[m]}</button>)}</div>
          <p className="ws-mode-help">{help}</p>
          <DrawingBoard shape={displayShape} plane={plane} mode={mode} selected={selected} lang={lang} showLabels={labels} onPoint={add} onVertex={clickVertex} onDragPreview={(id,p)=>setPreview({id,p})} onDragCommit={(id,p,cancelled)=>{setPreview(null);if(!cancelled)commit(setVertex(shape,id,p))}}/>
          <div className="ws-drawing-footer"><span>{shape.vertices.length} {shape.vertices.length===1?t.vertex:t.vertices} · {shape.edges.length} {shape.edges.length===1?t.edgeSingular:t.edges}</span><label><input type="checkbox" checked={labels} onChange={e=>setLabels(e.target.checked)}/>{t.showLabels}</label></div>
          <div className="ws-actions"><button type="button" className="ws-button ws-primary" onClick={()=>{const p=active?.p;add(p?[snap(p[a]+.75),snap(p[b]+.5)]:[0,0])}}>{t.newPoint}</button><button type="button" className="ws-button" onClick={()=>{setSelected(null);setMode('draw')}}>{t.newStroke}</button></div>
          <p className="ws-muted">{t.inherit}</p>
          <button type="button" className="ws-button ws-jump" onClick={()=>{const h=document.getElementById('projection-heading');h?.focus({preventScroll:true});h?.scrollIntoView({block:'start'})}}>{t.jumpProjection} ↓</button>
        </div>
        <div className="ws-build-side">
          <div className="ws-panel ws-vertex-panel">
            <div className="ws-panel-title"><h3>{t.selection}</h3><span className="ws-chip">{active?'P'+active.id:t.unselected}</span></div>
            <label className="ws-field"><span>{t.selectVertex}</span><select value={active?.id??''} onChange={e=>{setSelected(e.target.value?Number(e.target.value):null);setTarget(null)}}><option value="">{t.unselected}</option>{shape.vertices.map(v=><option key={v.id} value={v.id}>P{v.id} · ({v.p.map(format).join(', ')})</option>)}</select></label>
            {activeDisplay?<><p className="ws-muted">{t.coordinates}</p><div className="ws-coordinate-grid">{AXES.map((_,i)=><CoordinateField key={activeDisplay.id+'-'+i} axis={i as Axis} value={activeDisplay.p[i]} onCommit={n=>{if(!active)return;const p:Vec4=[...active.p];p[i]=n;commit(setVertex(shape,active.id,p))}}/>)}</div>
            <p className="ws-muted">{t.axisW}</p>
            <div className="ws-connect"><label className="ws-field"><span>{t.connectTo}</span><select value={target??''} onChange={e=>setTarget(e.target.value?Number(e.target.value):null)}><option value="">—</option>{shape.vertices.filter(v=>v.id!==activeDisplay.id).map(v=><option value={v.id} key={v.id}>P{v.id}</option>)}</select></label><button type="button" className="ws-button" disabled={target===null} onClick={()=>{if(active&&target!==null){const next=connectEdge(shape,active.id,target,true);if(next===shape&&shape.edges.length>=MAX_EDGES)setMessage(t.limitReached);else commit(next)}}}>{t.toggleEdge}</button></div>
            <button type="button" className="ws-button ws-danger" onClick={dropSelected}>{t.delete}</button></>:<p className="ws-muted">{t.selectVertex}. {t.axisW}</p>}
          </div>
          <div className="ws-panel ws-extend">
            <h3>{t.extrusion}</h3><p className="ws-muted">{t.extrudeHelp}</p>
            <label className="ws-range">{t.extent} <output>{format(distance)} {t.units}</output><input type="range" aria-label={t.extent} min="-3" max="3" step=".25" value={distance} onChange={e=>setDistance(Number(e.target.value))}/></label>
            <div className="ws-actions"><button type="button" className="ws-button ws-primary" disabled={!shape.vertices.length||distance===0} onClick={()=>extend(2)}>{t.extendZ}</button><button type="button" className="ws-button ws-purple" disabled={!shape.vertices.length||distance===0} onClick={()=>extend(3)}>{t.extendW}</button></div>
            <p className="ws-muted">{t.limit}</p>
          </div>
          <div className="ws-panel ws-file-panel">
            <p className="ws-save"><span className={'ws-save-dot'+(saveOk?'':' error')}/>{saveOk?t.saved:t.notSaved}</p>
            <div className="ws-actions"><button type="button" className="ws-button" onClick={()=>fileRef.current?.click()}>{t.import}</button><button type="button" className="ws-button" onClick={downloadShape}>{t.export}</button><input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={importShape}/></div>
            <p className="ws-muted">{t.files}</p>
          </div>
        </div>
      </div>
      {message&&<p className="ws-message" role="status">{message}</p>}
    </section>
    <ProjectionViews shape={displayShape} selected={selected} lang={lang}/>
    <p className="ws-science"><b>R⁴</b><span>{t.notice}</span></p>
  </div>
}
