import { useState } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { useLanguage } from '../../i18n';

// Unit sphere intersected by a plane at signed centre distance z.
export function sectionRadius(z:number){return Math.abs(z)>1?null:Math.sqrt(Math.max(0,1-z*z));}
export function FlatlandScene({ meta }: {meta:SceneMeta}) {
 const {language}=useLanguage(),es=language==='es';const [z,setZ]=useState(0.75); const r=sectionRadius(z),sphereRadius=56,cy=128-z*sphereRadius,rr=r===null?0:r*sphereRadius;
 const status=r===null?(es?'No hay intersección':'No intersection'):r===0?(es?'Un solo punto de contacto':'A single point of contact'):(es?'Disco de radio ':'Disk of radius ')+r.toFixed(2);
 const visual=<div className="m-flatland"><div className="m-flatland-grid">
 <div className="m-geometry-card"><span>{es?'Vista desde fuera · 3D':'Outside view · 3D'}</span><svg viewBox="0 0 248 264" role="img" aria-label={es?'Esfera que atraviesa un plano':'Sphere crossing a plane'}>
  <defs><radialGradient id="sphere3"><stop stopColor="#b2ecf6" stopOpacity=".4"/><stop offset="1" stopColor="#6b8bf5" stopOpacity=".1"/></radialGradient></defs>
  <g stroke="#3b516e" strokeWidth="1"><path d="M124 23V237" strokeDasharray="4 5"/><path d="M37 128H211" strokeDasharray="4 5"/></g>
  <circle cx="124" cy={cy} r={sphereRadius} fill="url(#sphere3)" stroke="#b5a7f2" strokeWidth="2"/>
  <ellipse cx="124" cy={cy} rx={sphereRadius} ry="17" fill="none" stroke="#b5a7f2" strokeOpacity=".35"/>
  <path d="M21 128H226" stroke="#81dae8" strokeWidth="2"/><path d="m21 128 25-16h180l-25 16" stroke="#81dae8" strokeOpacity=".36" fill="#81dae8" fillOpacity=".08"/>
  {r!==null&&<line x1={124-rr} x2={124+rr} y1="128" y2="128" stroke="#eef8ff" strokeWidth={r===0?5:3} strokeLinecap="round"/>}
  <circle cx="124" cy={cy} r="3" fill="#f3f5ff"/><text x="24" y="148" fill="#a5dfea" fontSize="12">{es?'Plano':'Plane'}</text>
  <text x="124" y="253" textAnchor="middle" fill="#9eb1cd" fontSize="12">z = {z.toFixed(2)}</text></svg></div>
 <div className="m-geometry-card"><span>{es?'Lo que observa el mundo 2D':'What the 2D world sees'}</span><svg viewBox="0 0 248 264" role="img" aria-label={status}>
  <g stroke="#354d68" strokeWidth=".8" opacity=".7">{Array.from({length:7},(_,i)=><path key={i} d={`M${40+i*28} 43V211M40 ${43+i*28}H208`}/>)}</g>
  <path d="M40 127H208M124 43V211" stroke="#5d829f" strokeWidth="1.1"/>
  {r===null?<text x="124" y="122" fill="#aebed5" fontSize="13" textAnchor="middle">{es?'Nada visible':'Nothing visible'}</text>:r===0?<circle cx="124" cy="127" r="3" fill="#e6fcff"/>:<circle cx="124" cy="127" r={rr} fill="#81dae8" fillOpacity=".15" stroke="#81dae8" strokeWidth="2.5"/>}
  {r!==null&&r>0&&<path d={`M124 127H${124+rr}`} stroke="#e6fcff" strokeDasharray="3 3" strokeWidth="1.5"/>}
  <text x="124" y="242" fill="#b5cbdd" fontSize="12" textAnchor="middle">{r===null?'r = —':'r = '+r.toFixed(2)}</text></svg></div></div>
 <div className="m-slider-panel"><label htmlFor="sphere-position">{es?'Distancia del centro al plano (z)':'Centre distance from plane (z)'} <output>{z.toFixed(2)}</output></label><input id="sphere-position" type="range" min="-1.5" max="1.5" step=".05" value={z} onChange={ev=>setZ(Number(ev.target.value))}/><div className="m-slider-endpoints"><span>−1.5</span><button className="m-reset" onClick={()=>setZ(0)}>{es?'Centrar esfera':'Centre sphere'}</button><span>+1.5</span></div><div className="m-live-result" role="status">{status}</div></div></div>;
 const improved={...meta,tag:'modelo' as const,mission:es?'Desplaza la esfera con el control. Observa qué aparece desde el mundo plano hasta alcanzar el centro y salir del otro lado.':'Move the sphere with the slider. Notice what appears in the flat world until it reaches the centre and exits the other side.',watchFor:es?'Fuera del plano no hay sección; al tocarlo aparece un punto y después un disco cuyo radio alcanza el máximo justo en el centro.':'Outside the plane there is no section; at tangency a point appears, then a disk whose radius peaks at the centre.',interactionSteps:es?['Lleva z a −1.5: no hay intersección.','Pon z en 0: el radio es máximo.','Lleva z a +1.5: la sección desaparece.']:['Move z to −1.5: no intersection.','Set z to 0: the radius is largest.','Move z to +1.5: the section disappears.']};
 return <SceneShell meta={improved} text={es?'Dos vistas del mismo objeto. En un mundo limitado al plano, solo es visible la parte que lo intersecta.':'Two views of the same object. In a world confined to the plane, only the part that intersects it is visible.'} visual={visual}><p>{es?'Para una esfera unitaria, si |z| ≤ 1, el radio del disco es':'For a unit sphere, if |z| ≤ 1, the disk radius is'} <strong>r = √(1 − z²)</strong>. {es?'Si |z| > 1, no hay sección.':'If |z| > 1, there is no section.'}</p></SceneShell>;
}
