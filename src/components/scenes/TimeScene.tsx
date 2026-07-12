import { useState } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { useLanguage } from '../../i18n';

interface TimeSceneProps { meta: SceneMeta; }

export function TimeScene({ meta }: TimeSceneProps) {
  const { language } = useLanguage();
  const [time, setTime] = useState(42);
  const [showTrail, setShowTrail] = useState(false);
  const x = 130 + time * 4.6;
  const y = 254 - Math.sin((time / 100) * Math.PI) * 80;
  const snapshots = [0,14,28,42,56,70,84,100].map((value) => ({ value, sx: 130 + value * 4.6, sy: 254 - Math.sin((value/100)*Math.PI)*80 }));
  const copy = language === 'es'
    ? { before: 'antes', after: 'después', move: 'Mueve el tiempo', trail: 'La historia completa forma una trayectoria', time: 'Tiempo', one: 'Ver un instante', full: 'Ver trayectoria completa', aria: 'Un objeto atravesando el tiempo y dejando una trayectoria', textTrail: 'Al ver muchos instantes juntos, el movimiento se convierte en una forma: una trayectoria en el espacio-tiempo.', text: 'Normalmente ves un objeto en un instante. Mueve el tiempo para observar cómo cambia su posición.' }
    : { before: 'before', after: 'after', move: 'Move time', trail: 'The complete history forms a trajectory', time: 'Time', one: 'Show one instant', full: 'Show complete trajectory', aria: 'An object crossing time and leaving a trajectory', textTrail: 'When many instants are seen together, movement becomes a shape: a trajectory in spacetime.', text: 'Normally you see an object in one instant. Move time to observe how its position changes.' };
  const text = showTrail ? copy.textTrail : copy.text;
  const visual = (
    <div className="time-wrap">
      <svg className="dimension-svg" viewBox="0 0 720 420" role="img" aria-label={copy.aria}>
        <defs><linearGradient id="timePathGradient" x1="0" x2="1"><stop offset="0%" stopColor="#9d88ff" stopOpacity="0.18" /><stop offset="55%" stopColor="#72dcff" stopOpacity="0.82" /><stop offset="100%" stopColor="#f3cf77" stopOpacity="0.3" /></linearGradient></defs>
        <path d="M130 254 C 230 70, 490 70, 590 254" className="time-path" />
        <line x1="104" x2="618" y1="306" y2="306" className="time-axis" />
        <text x="112" y="335" className="time-label">{copy.before}</text><text x="608" y="335" className="time-label">{copy.after}</text>
        {showTrail && snapshots.map((snapshot,index)=><g key={snapshot.value} className="time-snapshot" style={{opacity:0.28+index*0.07}}><circle cx={snapshot.sx} cy={snapshot.sy} r="13"/><line x1={snapshot.sx} x2={snapshot.sx} y1={snapshot.sy+16} y2="306"/></g>)}
        {showTrail && <path d="M130 254 C 230 70, 490 70, 590 254" className="time-tube" />}
        <circle cx={x} cy={y} r="18" className="primary-point time-object" /><line x1={x} x2={x} y1={y+22} y2="306" className="time-marker" />
        <text x="360" y="376" className="svg-hint">{showTrail ? copy.trail : copy.move}</text>
      </svg>
      <div className="time-controls"><label className="range-control range-control--compact"><span>{copy.time}: {time}%</span><input type="range" min="0" max="100" value={time} onChange={(event)=>setTime(Number(event.target.value))}/></label><button className="secondary-button glow-button" onClick={()=>setShowTrail((value)=>!value)}>{showTrail ? copy.one : copy.full}</button></div>
    </div>
  );
  return <SceneShell meta={meta} text={text} visual={visual} />;
}
