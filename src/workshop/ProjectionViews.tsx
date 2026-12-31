import { useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import type { Language } from '../i18n';
import { AXES, PLANES, PAIRS, ZERO_ANGLES, boundingRadius, orbit, projectPlane, projectXYZ, rotatedShape, sliceWireframe } from './geometry';
import type { Angles, Axis, Edge, Plane, Shape, Vec3 } from './geometry';
import { workshopCopy } from './copy';

type Point3 = {id:number; p:Vec3};
const format = (n:number) => Number(n.toFixed(2)).toString();

function Diagram3D({points,edges,radius,yaw,pitch,axes,selected,onPointerDown,onPointerMove,onPointerUp,label,empty}:{
  points:Point3[];edges:Edge[];radius:number;yaw:number;pitch:number;axes:string[];selected?:number|null;
  onPointerDown?:(e:PointerEvent<SVGSVGElement>)=>void;onPointerMove?:(e:PointerEvent<SVGSVGElement>)=>void;onPointerUp?:(e:PointerEvent<SVGSVGElement>)=>void;label:string;empty:string;
}) {
  const scale=125/Math.max(radius,1), center=[220,155];
  function screen(p:Vec3) {
    const [x,y,z]=orbit(p,yaw,pitch);return {x:center[0]+x*scale,y:center[1]-y*scale,z};
  }
  const map=new Map(points.map(v=>[v.id,screen(v.p)]));
  const axisLength=radius*.82;
  const axisColors=['#78cfe3','#a5dabb','#c2adf5'];
  const projectedEdges=edges.map(([a,b])=>({a:map.get(a)!,b:map.get(b)!,highlight:a===selected||b===selected,key:a+'-'+b})).filter(e=>e.a&&e.b).sort((a,b)=>(a.a.z+a.b.z)-(b.a.z+b.b.z));
  const projectedPoints=[...points].sort((a,b)=>map.get(a.id)!.z-map.get(b.id)!.z);
  return <svg className={'ws-view3d'+(onPointerDown?' ws-draggable':'')} viewBox="0 0 440 310" role="img" aria-label={label}
    onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onLostPointerCapture={onPointerUp}>
    <rect x="1" y="1" width="438" height="308" rx="15" className="ws-diagram-bg"/>
    <ellipse cx="220" cy="155" rx="138" ry="115" fill="none" stroke="#30455e" strokeDasharray="3 7"/>
    {axes.map((name,i)=>{const a:Vec3=[0,0,0],b:Vec3=[0,0,0];a[i]=-axisLength;b[i]=axisLength;const start=screen(a),end=screen(b);return <g key={name}><line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke={axisColors[i]} opacity=".4" strokeDasharray="5 6"/><text x={end.x+7} y={end.y-5} fill={axisColors[i]} fontSize="12" fontWeight="650">{name}</text></g>})}
    {projectedEdges.map(e=><line key={e.key} x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y} stroke={e.highlight?'#f7d8a1':'#a6dcf2'} strokeWidth={e.highlight?3:2} strokeOpacity={e.highlight?1:.72} strokeLinecap="round"/>)}
    {projectedPoints.map(v=>{const p=map.get(v.id)!;return <g key={v.id}><circle cx={p.x} cy={p.y} r={v.id===selected?5:3.3} fill={v.id===selected?'#f7d8a1':'#e6f7ff'} stroke="#0e1a2a" strokeWidth="1.25"/>{v.id===selected&&<text x={p.x+8} y={p.y-7} fill="#f7d8a1" fontSize="12">P{v.id}</text>}</g>})}
    {!points.length&&<text x="220" y="157" fill="#b9c9de" textAnchor="middle" fontSize="14">{empty}</text>}
  </svg>;
}

function PlaneProjection({shape,plane,radius,selected,lang}:{shape:Shape;plane:Plane;radius:number;selected:number|null;lang:Language}) {
  const t=workshopCopy[lang], [a,b]=PAIRS[plane];
  const scale=64/radius;
  const pts=shape.vertices.map(v=>{const [x,y]=projectPlane(v.p,plane);return {id:v.id,x:100+x*scale,y:72-y*scale,u:x,v:y}});
  const map=new Map(pts.map(p=>[p.id,p]));
  const unique:typeof pts=[];
  for(const p of pts) if(!unique.some(q=>Math.abs(p.u-q.u)<1e-8&&Math.abs(p.v-q.v)<1e-8)) unique.push(p);
  return <figure className="ws-plane-card">
    <figcaption><strong>{plane}</strong><span>{t.axisPlane} {AXES[a]} · {AXES[b]}</span></figcaption>
    <svg viewBox="0 0 200 144" role="img" aria-label={t.axisPlane+' '+plane}>
      <rect x="1" y="1" width="198" height="142" rx="10" className="ws-diagram-bg"/>
      <g stroke="#283e58" strokeDasharray="3 5"><path d="M12 72H188M100 10V134"/></g>
      <g fill="#9ab4cf" fontSize="11"><text x="178" y="66">{AXES[a]}</text><text x="106" y="16">{AXES[b]}</text></g>
      {shape.edges.map(([aId,bId])=>{const p=map.get(aId),q=map.get(bId);return p&&q?<line key={aId+'-'+bId} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={selected===aId||selected===bId?'#f4cc8c':'#87d9e8'} strokeOpacity=".8" strokeWidth="1.65" strokeLinecap="round"/>:null})}
      {pts.filter(p=>p.id!==selected).map(p=><circle key={p.id} cx={p.x} cy={p.y} r="2.8" fill="#e1f4ff" stroke="#0e1a2a" strokeWidth=".8"/>)}
      {selected!==null&&map.has(selected)&&<circle cx={map.get(selected)!.x} cy={map.get(selected)!.y} r="4.3" fill="#f7d8a1" stroke="#0e1a2a"/>}
    </svg>
    <small>{unique.length!==pts.length?`${unique.length} ${t.positions} · `:null}{pts.length} {pts.length===1?t.vertex:t.vertices}</small>
  </figure>;
}

export function ProjectionViews({shape,selected,lang}:{shape:Shape;selected:number|null;lang:Language}) {
  const t=workshopCopy[lang];
  const [angles,setAngles]=useState<Angles>({...ZERO_ANGLES});
  const [plane,setPlane]=useState<Plane>('XW');
  const [perspective,setPerspective]=useState(false);
  const [yaw,setYaw]=useState(32),[pitch,setPitch]=useState(-22);
  const cameraDrag=useRef<{id:number;x:number;y:number;yaw:number;pitch:number}|null>(null);
  const radius=boundingRadius(shape);
  const transformed=useMemo(()=>rotatedShape(shape,angles),[shape,angles]);
  const points=useMemo(()=>transformed.vertices.map(v=>({id:v.id,p:projectXYZ(v.p,perspective,radius)})),[transformed,perspective,radius]);
  const cutRadius=Math.max(2,Math.ceil(radius));
  const [cutAxis,setCutAxis]=useState<Axis>(2);
  const [cutLevel,setCutLevel]=useState(0);
  const level=Math.min(cutRadius,Math.max(-cutRadius,cutLevel));
  const cut=useMemo(()=>sliceWireframe(transformed,cutAxis,level),[transformed,cutAxis,level]);
  const rest=([0,1,2,3] as Axis[]).filter(i=>i!==cutAxis);
  const slicePoints=cut.points.map((p,i)=>({id:i+1,p:rest.map(j=>p[j]) as Vec3}));
  const indexFor=(p:number[])=>cut.points.findIndex(q=>q.every((x,i)=>Math.abs(x-p[i])<1e-8))+1;
  const sliceEdges=cut.segments.map(([a,b]):Edge=>[indexFor(a),indexFor(b)]).filter(([a,b])=>a>0&&b>0);
  const resetCamera=()=>{setYaw(32);setPitch(-22)};
  function startOrbit(e:PointerEvent<SVGSVGElement>){if(!e.isPrimary||e.button!==0)return;cameraDrag.current={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch};e.currentTarget.setPointerCapture(e.pointerId)}
  function moveOrbit(e:PointerEvent<SVGSVGElement>){const d=cameraDrag.current;if(!d||d.id!==e.pointerId)return;setYaw(((d.yaw+(e.clientX-d.x)*.65+180)%360+360)%360-180);setPitch(Math.max(-85,Math.min(85,d.pitch+(e.clientY-d.y)*.65)))}
  function endOrbit(e:PointerEvent<SVGSVGElement>){if(cameraDrag.current?.id===e.pointerId)cameraDrag.current=null}
  return <>
    <section className="ws-section" aria-labelledby="projection-heading">
      <div className="ws-heading-row"><div className="ws-section-heading"><p className="m-eyebrow">{t.step2}</p><h2 id="projection-heading" tabIndex={-1}>{t.projectionTitle}</h2><p>{t.projectionIntro}</p></div><button type="button" className="ws-button ws-jump" onClick={()=>{const h=document.getElementById('drawing-heading');h?.focus({preventScroll:true});h?.scrollIntoView({block:'start'})}}>{t.jumpEditor} ↑</button></div>
      <div className="ws-observe-grid">
        <div className="ws-panel ws-view-panel">
          <div className="ws-panel-title"><h3>{t.spaceView}</h3><span className="ws-chip">4D → 3D → 2D</span></div>
          <Diagram3D points={points} edges={shape.edges} radius={radius*(perspective?1.1:1)} yaw={yaw} pitch={pitch} axes={['X','Y','Z']} selected={selected} label={t.spaceView} empty={t.emptyView} onPointerDown={startOrbit} onPointerMove={moveOrbit} onPointerUp={endOrbit}/>
          <p className="ws-muted">{t.dragHint} {t.spaceCaption}</p>
          <details className="ws-disclosure"><summary>{t.camera}</summary><div className="ws-camera-controls">
            <label>{t.cameraYaw} <output>{format(yaw)}°</output><input type="range" min="-180" max="180" step="1" value={yaw} onChange={e=>setYaw(Number(e.target.value))}/></label>
            <label>{t.cameraPitch} <output>{format(pitch)}°</output><input type="range" min="-85" max="85" step="1" value={pitch} onChange={e=>setPitch(Number(e.target.value))}/></label>
            <button type="button" className="ws-button" onClick={resetCamera}>{t.cameraReset}</button>
          </div></details>
        </div>
        <div className="ws-panel ws-rotate-panel">
          <h3>{t.rotate}</h3><p className="ws-muted">{t.rotationHint}</p>
          <div className="ws-field"><label htmlFor="ws-rotation-plane">{t.rotationPlane}</label><select id="ws-rotation-plane" value={plane} onChange={e=>setPlane(e.target.value as Plane)}>{PLANES.map(p=><option key={p}>{p}</option>)}</select></div>
          <label className="ws-range">{t.angle} · {plane} <output>{angles[plane]}°</output><input type="range" aria-label={t.angle+' '+plane} min="-180" max="180" step="1" value={angles[plane]} onChange={e=>setAngles(a=>({...a,[plane]:Number(e.target.value)}))}/></label>
          <div className="ws-angle-list">{PLANES.map(p=><button type="button" key={p} aria-pressed={plane===p} className={plane===p?'active':''} onClick={()=>setPlane(p)}>{p}<b>{angles[p]}°</b></button>)}</div>
          <button type="button" className="ws-button" onClick={()=>setAngles({...ZERO_ANGLES})}>{t.resetRotations}</button>
          <div className="ws-field ws-separated"><label htmlFor="ws-projection-type">{t.projection}</label><select id="ws-projection-type" value={perspective?'perspective':'orthographic'} onChange={e=>setPerspective(e.target.value==='perspective')}><option value="orthographic">{t.orthographic}</option><option value="perspective">{t.perspective}</option></select><p className="ws-muted">{perspective?t.perspectiveInfo:t.orthoInfo}</p></div>
        </div>
      </div>
      <div className="ws-panel ws-shadows">
        <div className="ws-panel-title"><h3>{t.compare}</h3><span className="ws-chip">6 × 2D</span></div><p className="ws-muted">{t.compareInfo}</p>
        <div className="ws-planes">{PLANES.map(p=><PlaneProjection key={p} shape={transformed} plane={p} radius={radius} selected={selected} lang={lang}/>)}</div>
        <p className="ws-muted">{t.planeHint}</p>
      </div>
    </section>
    <details className="ws-panel ws-slice">
      <summary><span><span className="m-eyebrow">{t.step3}</span><strong>{t.sliceTitle}</strong></span><span aria-hidden="true">+</span></summary>
      <p className="ws-muted">{t.sliceIntro}</p>
      <div className="ws-observe-grid">
        <div className="ws-view-panel">
          <Diagram3D points={slicePoints} edges={sliceEdges} radius={radius} yaw={yaw} pitch={pitch} axes={rest.map(i=>AXES[i])} label={t.sliceTitle} empty={t.noCut}/>
          <p className="ws-muted">{t.cutAxes}: {rest.map(i=>AXES[i]).join(' · ')}</p>
        </div>
        <div className="ws-rotate-panel">
          <div className="ws-field"><label htmlFor="ws-cut-axis">{t.cuttingAxis}</label><select id="ws-cut-axis" value={cutAxis} onChange={e=>{setCutAxis(Number(e.target.value) as Axis);setCutLevel(0)}}>{AXES.map((a,i)=><option value={i} key={a}>{a}</option>)}</select></div>
          <label className="ws-range">{t.cutLevel} · {AXES[cutAxis]} <output>{format(level)}</output><input type="range" aria-label={t.cutLevel} min={-cutRadius} max={cutRadius} step=".25" value={level} onChange={e=>setCutLevel(Number(e.target.value))}/></label>
          <div className="ws-counts" aria-live="polite"><div><strong>{cut.points.length}</strong><span>{t.intersections}</span></div><div><strong>{cut.segments.length}</strong><span>{t.contained}</span></div></div>
        </div>
      </div>
    </details>
  </>;
}
