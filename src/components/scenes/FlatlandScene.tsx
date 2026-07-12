import { useState } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { useLanguage } from '../../i18n';

interface FlatlandSceneProps { meta: SceneMeta; }

export function FlatlandScene({ meta }: FlatlandSceneProps) {
  const { language } = useLanguage();
  const [slice, setSlice] = useState(18);
  const radius = 8 + Math.sin((slice / 100) * Math.PI) * 82;
  const copy = language === 'es'
    ? { aria: 'Una esfera atraviesa un plano bidimensional y aparece como un círculo cambiante', hint: 'Los habitantes 2D solo ven el corte: un círculo', slider: 'Haz atravesar la esfera', text: 'La esfera nunca fue un círculo. El círculo era solo el corte que Flatland podía percibir.' }
    : { aria: 'A sphere crosses a two-dimensional plane and appears as a changing circle', hint: '2D inhabitants only see the slice: a circle', slider: 'Make the sphere pass through', text: 'The sphere was never a circle. The circle was only the slice Flatland could perceive.' };
  const visual = (
    <div className="flatland-wrap">
      <svg className="dimension-svg flatland-svg" viewBox="0 0 720 420" role="img" aria-label={copy.aria}>
        <defs><radialGradient id="sphereGradient"><stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" /><stop offset="45%" stopColor="#70dfff" stopOpacity="0.38" /><stop offset="100%" stopColor="#8c7dff" stopOpacity="0.08" /></radialGradient></defs>
        <rect x="90" y="250" width="540" height="48" rx="12" className="flat-plane" />
        <g className="flat-creatures"><polygon points="170,238 188,270 152,270" /><rect x="515" y="238" width="34" height="34" rx="6" /><polygon points="430,238 452,254 444,280 416,280 408,254" /></g>
        <circle cx="360" cy="274" r={radius} fill="url(#sphereGradient)" className="flat-slice" /><circle cx="360" cy="274" r={radius} className="flat-slice-outline" /><line x1="90" x2="630" y1="274" y2="274" className="axis-line" />
        <text x="360" y="358" className="svg-hint">{copy.hint}</text>
      </svg>
      <label className="range-control"><span>{copy.slider}</span><input type="range" min="1" max="99" value={slice} onChange={(event)=>setSlice(Number(event.target.value))}/></label>
    </div>
  );
  return <SceneShell meta={meta} text={copy.text} visual={visual} />;
}
