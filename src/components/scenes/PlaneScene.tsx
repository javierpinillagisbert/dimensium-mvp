import { useState } from 'react';
import type { PointerEvent } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { useLanguage } from '../../i18n';

interface PlaneSceneProps { meta: SceneMeta; }

export function PlaneScene({ meta }: PlaneSceneProps) {
  const { language } = useLanguage();
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const [moved, setMoved] = useState(false);
  const onMove = (event: PointerEvent<SVGSVGElement>) => {
    if (event.buttons !== 1 && event.pointerType !== 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-230, Math.min(230, event.clientX - rect.left - rect.width / 2));
    const y = Math.max(-130, Math.min(130, event.clientY - rect.top - rect.height / 2));
    setPoint({ x, y }); setMoved(true);
  };
  const text = moved
    ? (language === 'es' ? 'Ahora el punto puede cambiar en dos direcciones. Una segunda dimensión no destruye la primera: la amplía.' : 'Now the point can change in two directions. A second dimension does not destroy the first: it expands it.')
    : (language === 'es' ? 'La línea se abre como una superficie. Arrastra el punto en cualquier dirección del plano.' : 'The line opens like a surface. Drag the point in any direction on the plane.');
  const visual = (
    <svg className="dimension-svg" viewBox="0 0 720 420" role="img" aria-label={language === 'es' ? 'Un punto moviéndose sobre un plano bidimensional' : 'A point moving on a two-dimensional plane'} onPointerMove={onMove} onPointerDown={onMove}>
      <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" className="grid-line" /></pattern></defs>
      <rect x="130" y="75" width="460" height="270" rx="18" className="plane-surface" />
      <rect x="130" y="75" width="460" height="270" rx="18" fill="url(#grid)" opacity="0.55" />
      <line x1="130" x2="590" y1="210" y2="210" className="axis-line" />
      <line x1="360" x2="360" y1="75" y2="345" className="axis-line axis-line--faint" />
      <circle cx={360 + point.x} cy={210 + point.y} r="15" className="primary-point" />
      <text x="360" y="374" className="svg-hint">{moved ? (language === 'es' ? 'Dos libertades: izquierda/derecha y arriba/abajo' : 'Two freedoms: left/right and up/down') : (language === 'es' ? 'Arrastra el punto' : 'Drag the point')}</text>
    </svg>
  );
  return <SceneShell meta={meta} text={text} visual={visual} />;
}
