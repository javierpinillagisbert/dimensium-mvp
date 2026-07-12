import { useMemo, useState } from 'react';
import type { PointerEvent } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { useLanguage } from '../../i18n';

interface PointLineSceneProps {
  meta: SceneMeta;
  onComplete?: () => void;
}

type Step = 'idle' | 'touched' | 'line' | 'dragged';

export function PointLineScene({ meta, onComplete }: PointLineSceneProps) {
  const { language } = useLanguage();
  const [step, setStep] = useState<Step>('idle');
  const [pointX, setPointX] = useState(0);

  const copy = useMemo(() => {
    if (language === 'en') {
      if (step === 'idle') return 'Before space, imagine only one position. Touch the point.';
      if (step === 'touched') return 'It cannot move forward. There is no direction.';
      if (step === 'line') return 'Now a direction appears. Drag the point left or right.';
      return 'You just created a dimension. A dimension is a new freedom.';
    }
    if (step === 'idle') return 'Antes del espacio, imagina solo una posición. Toca el punto.';
    if (step === 'touched') return 'No puede avanzar. No existe ninguna dirección.';
    if (step === 'line') return 'Ahora aparece una dirección. Arrastra el punto izquierda o derecha.';
    return 'Acabas de crear una dimensión. Una dimensión es una libertad nueva.';
  }, [step, language]);

  const revealLine = () => {
    setStep('touched');
    window.setTimeout(() => setStep('line'), 950);
  };

  const onPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    if (step !== 'line' && step !== 'dragged') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const raw = event.clientX - rect.left;
    const normalized = Math.max(-260, Math.min(260, raw - rect.width / 2));
    setPointX(normalized);
    if (Math.abs(normalized) > 30 && step !== 'dragged') {
      setStep('dragged');
      onComplete?.();
    }
  };

  const visual = (
    <svg className="dimension-svg" viewBox="0 0 720 420" role="img" aria-label={language === 'es' ? 'Un punto que descubre una línea como primera dimensión' : 'A point discovering a line as the first dimension'} onPointerMove={onPointerMove} onPointerUp={() => step === 'dragged' && onComplete?.()}>
      <defs>
        <filter id="softGlow"><feGaussianBlur stdDeviation="7" result="coloredBlur" /><feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <linearGradient id="axisGradient" x1="0%" x2="100%"><stop offset="0%" stopColor="#8a7dff" stopOpacity="0" /><stop offset="50%" stopColor="#73e0ff" stopOpacity="1" /><stop offset="100%" stopColor="#8a7dff" stopOpacity="0" /></linearGradient>
      </defs>
      <circle cx="360" cy="210" r="150" className="aura" />
      {(step === 'line' || step === 'dragged') && <line x1="100" y1="210" x2="620" y2="210" className="axis-line axis-line--active" />}
      <circle cx={360 + pointX} cy="210" r="16" className={`primary-point ${step === 'touched' ? 'is-vibrating' : ''}`} filter="url(#softGlow)" onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); if (step === 'idle') revealLine(); }} />
      <text x="360" y="326" className="svg-hint">{step === 'idle' ? (language === 'es' ? 'Toca el punto' : 'Touch the point') : step === 'line' ? (language === 'es' ? 'Arrastra sobre la línea' : 'Drag along the line') : ''}</text>
    </svg>
  );

  return <SceneShell meta={meta} text={copy} visual={visual} />;
}
