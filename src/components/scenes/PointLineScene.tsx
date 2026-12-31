import { useState } from 'react';
import type { PointerEvent } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { useLanguage } from '../../i18n';

export function PointLineScene({ meta }: {meta:SceneMeta}) {
 const {language}=useLanguage(),es=language==='es';const [mode,setMode]=useState<0|1>(1);const [x,setX]=useState(0);
 const value=mode===0?0:x;
 const changePointer=(event:PointerEvent<SVGSVGElement>)=>{
   const matrix=event.currentTarget.getScreenCTM();if(!matrix||mode===0)return;
   const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
   setX(Math.max(-5,Math.min(5,Math.round((point.x-240)/35*10)/10)));
 };
 const visual=<div className="m-geometric"><div className="m-geometric-controls" role="group" aria-label={es?'Dimensión geométrica':'Geometric dimension'}><button aria-pressed={mode===0} className={mode===0?'active':''} onClick={()=>setMode(0)}>{es?'0D · Punto':'0D · Point'}</button><button aria-pressed={mode===1} className={mode===1?'active':''} onClick={()=>setMode(1)}>{es?'1D · Línea':'1D · Line'}</button></div>
 <svg className="m-line-diagram" viewBox="0 0 480 242" role="img" aria-label={mode===0?(es?'Punto aislado sin extensión':'Isolated point with no extent'):(es?'Punto móvil en una recta, posición ':'Moving point on a line, position ')+value} onPointerDown={(evt)=>{if(mode===1){evt.currentTarget.setPointerCapture(evt.pointerId);changePointer(evt)}}} onPointerMove={evt=>{if(evt.currentTarget.hasPointerCapture(evt.pointerId))changePointer(evt)}}>
  <defs><pattern id="line-grid" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M35 0H0V35" stroke="#859bbb" strokeOpacity=".10" fill="none"/></pattern></defs><rect width="480" height="242" rx="14" fill="url(#line-grid)"/>
  <text x="240" y="29" textAnchor="middle" fill="#9eb1cd" fontSize="13">{mode===0?(es?'Sin dirección interna':'No internal direction'):(es?'Una dirección independiente':'One independent direction')}</text>
  {mode===1&&<g><path d="M45 121H435" stroke="#7edcea" strokeWidth="2"/><path d="m45 121 8-5m-8 5 8 5m382-5-8-5m8 5-8 5" stroke="#7edcea" strokeWidth="1.5"/>{Array.from({length:11},(_,i)=><g key={i}><line x1={65+i*35} x2={65+i*35} y1="115" y2="127" stroke="#82a8ca"/><text x={65+i*35} y="150" fill="#abc0d9" fontSize="11" textAnchor="middle">{i-5}</text></g>)}<text x="436" y="107" fill="#81dae8" fontSize="13">x</text></g>}
  <circle cx={240+value*35} cy="121" r="20" fill="#7edcea" opacity=".13"/><circle cx={240+value*35} cy="121" r="8" fill="#ddfcff" stroke="#81dae8" strokeWidth="2"/>
  {mode===1&&<g><rect x={Math.max(28,Math.min(390,240+value*35-35))} y="73" width="70" height="27" rx="7" fill="#192c45" stroke="#4ea4b6"/><text x={Math.max(63,Math.min(425,240+value*35))} y="91" fill="#eaffff" fontSize="13" textAnchor="middle">x = {value}</text></g>}
  <text x="240" y="208" textAnchor="middle" fill="#b0c1db" fontSize="12">{mode===0?(es?'0 coordenadas internas':'0 internal coordinates'):(es?'1 coordenada independiente':'1 independent coordinate')}</text>
 </svg>
 <div className="m-slider-panel"><label htmlFor="line-position">{es?'Posición en la línea (x)':'Position on the line (x)'} <output>{mode===1?value:'—'}</output></label><input id="line-position" type="range" min="-5" max="5" step=".1" value={value} disabled={mode===0} onChange={event=>setX(Number(event.target.value))}/><div className="m-slider-endpoints"><span>−5</span><button className="m-reset" onClick={()=>{setMode(1);setX(0)}}>{es?'Reiniciar':'Reset'}</button><span>+5</span></div></div></div>;
 const description=mode===0?(es?'Un punto aislado no tiene extensión interna: no hay una dirección por la que desplazarse dentro de él.':'An isolated point has no internal extent: there is no direction to move within it.'):(es?'Mueve el punto por la recta. Una sola coordenada, x, determina su posición.':'Move the point along the line. A single coordinate, x, determines its position.');
 const scientificMeta={...meta,tag:'modelo' as const,lesson:es?'Una dimensión espacial puede entenderse como una coordenada independiente.':'A spatial dimension can be understood as an independent coordinate.',bigIdea:es?'La recta tiene una coordenada independiente. El punto aislado tiene dimensión cero.':'A line has one independent coordinate. An isolated point has dimension zero.',mission:es?'Alterna entre 0D y 1D. En 1D, arrastra el punto o usa el control de posición.':'Switch between 0D and 1D. In 1D, drag the point or use the position slider.',watchFor:es?'Cambiar x mueve el punto; no hace falta otra coordenada para describir su posición dentro de la recta.':'Changing x moves the point; no other coordinate is needed to describe its position within the line.',interactionSteps:es?['Elige 0D y observa que el punto no tiene dirección interna.','Elige 1D y mueve la posición x.','Prueba con un número negativo y uno positivo.']:['Choose 0D and notice there is no internal direction.','Choose 1D and move the x position.','Try a negative and a positive number.'],takeaway:es?'Dimensión geométrica: número de coordenadas independientes necesarias localmente.':'Geometric dimension: number of independent coordinates needed locally.'};
 return <SceneShell meta={scientificMeta} text={description} visual={visual}/>;
}
