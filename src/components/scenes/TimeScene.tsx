import { useState } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { useLanguage } from '../../i18n';

// A simple one-dimensional trajectory x(t). The graph uses the same
// function for the line, snapshots and moving marker.
export const positionAt = (t: number) => 4 * Math.sin(Math.PI * t / 10);
const graphPoint = (t: number) => [54 + t * 38, 200 - positionAt(t) * 32] as const;
const track = Array.from({length:101},(_,i)=>graphPoint(i/10)).map(([x,y],i)=>(i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)).join(' ');
export function TimeScene({meta}:{meta:SceneMeta}) {
 const {language}=useLanguage(),es=language==='es';const [time,setTime]=useState(4.2),[trail,setTrail]=useState(false);
 const [x,y]=graphPoint(time), pos=positionAt(time);
 const visual=<div className="m-geometric"><div className="m-geometric-controls" role="group" aria-label={es?'Vista de la historia del objeto':'View of the object’s history'}><button className={!trail?'active':''} aria-pressed={!trail} onClick={()=>setTrail(false)}>{es?'Un instante':'One instant'}</button><button className={trail?'active':''} aria-pressed={trail} onClick={()=>setTrail(true)}>{es?'Historia completa':'Whole history'}</button></div><svg viewBox="0 0 480 275" className="m-line-diagram" role="img" aria-label={(es?'Gráfico de posición respecto al tiempo. Tiempo ':'Position against time graph. Time ')+time.toFixed(1)+' s; x = '+pos.toFixed(2)+' m'}>
 <g stroke="#3b516e" strokeWidth="1">{[0,1,2,3,4].map(v=><g key={v}><path d={`M54 ${200-v*32}H434`} strokeDasharray="3 5"/><text x="39" y={204-v*32} textAnchor="end" fill="#abc0d9" stroke="none" fontSize="12">{v}</text></g>)}{[0,2,4,6,8,10].map(v=><g key={v}><path d={`M${54+v*38} 57V200`} strokeDasharray="3 5"/><text x={54+v*38} y="222" textAnchor="middle" fill="#abc0d9" stroke="none" fontSize="12">{v}</text></g>)}</g>
 <path d="M54 54V200H434" stroke="#81dae8" fill="none" strokeWidth="1.7"/><text x="54" y="38" fill="#b9dbe8" fontSize="12">{es?'Posición x (m)':'Position x (m)'}</text><text x="244" y="252" fill="#b9dbe8" textAnchor="middle" fontSize="12">{es?'Tiempo t (s)':'Time t (s)'}</text>
 {trail&&<><path d={track} fill="none" stroke="#b5a7f2" strokeWidth="2.5"/>{[0,2,4,6,8,10].map(t=>{const [sx,sy]=graphPoint(t);return <circle key={t} cx={sx} cy={sy} r="3" fill="#b5a7f2"/>})}</>}
 <path d={`M${x} 200V${y}H54`} fill="none" stroke="#b1e6ef" strokeDasharray="4 4" strokeOpacity=".7"/><circle cx={x} cy={y} r="13" fill="#9de4ec" fillOpacity=".15"/><circle data-current-event cx={x} cy={y} r="6" fill="#d9faff" stroke="#81dae8" strokeWidth="2"/></svg><div className="m-slider-panel"><label htmlFor="time-position">{es?'Instante t (segundos)':'Instant t (seconds)'} <output>{time.toFixed(1)} s</output></label><input id="time-position" type="range" min="0" max="10" step=".1" value={time} onChange={e=>setTime(Number(e.target.value))}/><div className="m-slider-endpoints"><span>0 s</span><button className="m-reset" onClick={()=>setTime(5)}>{es?'Ir al centro':'Go to midpoint'}</button><span>10 s</span></div><div className="m-live-result" role="status">t = {time.toFixed(1)} s · x = {pos.toFixed(2)} m</div></div></div>;
 const desc=trail?(es?'La curva reúne los eventos de la trayectoria. Cada punto representa una posición y un instante, no una cuarta dirección espacial.':'The curve collects events along the trajectory. Each point represents a position and an instant, not a fourth spatial direction.'):(es?'Cambia t para ver el evento (cuándo y dónde). Este gráfico muestra una dirección espacial y el tiempo: un diagrama 1+1.':'Change t to see the event (when and where). This graph shows one spatial direction and time: a 1+1 diagram.');
 const refined={...meta,mission:es?'Mueve el control temporal y alterna entre un instante y la historia completa.':'Move the time slider and switch between one instant and the whole history.',watchFor:es?'El marcador siempre coincide con la misma función de posición x(t). Cada evento tiene un dónde y un cuándo.':'The marker always matches the same position function x(t). Every event has a where and a when.'};
 return <SceneShell meta={refined} text={desc} visual={visual}/>;
}
