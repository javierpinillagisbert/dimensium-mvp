import { useState } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { DimensionalCanvas } from '../three/DimensionalCanvas';
import { CompactifiedHoseModel } from '../three/CompactifiedHoseModel';
import { useLanguage, type Language } from '../../i18n';

interface CompactSceneProps { meta: SceneMeta; }

type CompactStep = 'far' | 'near' | 'hidden' | 'helix';

const compactSteps: Record<Language, Record<CompactStep, { label: string; title: string; body: string }>> = {
  es: {
    far: { label: '1 · Lejos', title: 'Parece una línea', body: 'Desde lejos solo interpretas una dirección: avanzar o retroceder.' },
    near: { label: '2 · Cerca', title: 'Aparece grosor', body: 'Al acercarte ves que la línea era un tubo con superficie.' },
    hidden: { label: '3 · Rodear', title: 'Dirección escondida', body: 'Arrastra vertical o circularmente para rodear el tubo: esa libertad estaba enrollada.' },
    helix: { label: '4 · Hélice', title: 'Dos libertades juntas', body: 'Arrastra en diagonal: avanzar y rodear a la vez crea una trayectoria helicoidal.' }
  },
  en: {
    far: { label: '1 · Far', title: 'It looks like a line', body: 'From far away, you only interpret one direction: forward or backward.' },
    near: { label: '2 · Close', title: 'Thickness appears', body: 'When you get closer, you see that the line was a tube with a surface.' },
    hidden: { label: '3 · Around', title: 'Hidden direction', body: 'Drag vertically or circularly to go around the tube: that freedom was rolled up.' },
    helix: { label: '4 · Helix', title: 'Two freedoms together', body: 'Drag diagonally: moving forward and going around at once creates a helical path.' }
  }
};

export function CompactScene({ meta }: CompactSceneProps) {
  const { language } = useLanguage();
  const [zoomed, setZoomed] = useState(false);
  const [activeStep, setActiveStep] = useState<CompactStep>('far');
  const copy = compactSteps[language];
  const setStep = (step: CompactStep) => { setActiveStep(step); setZoomed(step !== 'far'); };
  const activeCopy = copy[activeStep];
  const labels = language === 'es'
    ? { canvas: 'Manguera tridimensional que revela una dirección circular escondida al hacer zoom', phases: 'Fases de la dimensión enrollada', zoomIn: 'Hacer zoom', zoomOut: 'Alejar', story: 'Explicación paso a paso de dimensiones enrolladas', visible: 'Dirección visible', advance: 'Avanzar', visibleBody: 'Arrastra horizontalmente. Es la libertad que se ve incluso desde lejos.', rolled: 'Dirección enrollada', around: 'Rodear', rolledBody: 'Arrastra vertical/circularmente. Es la vuelta alrededor del tubo.', combined: 'Movimiento combinado', helix: 'Hélice', helixBody: 'Arrastra diagonal. La hormiga avanza y rodea al mismo tiempo.', everyday: 'Ejemplo cotidiano', hose: 'Manguera vista de lejos', everydayBody: 'Desde lejos parece línea; de cerca aparece una circunferencia transitable.', text: 'Una dimensión enrollada se entiende mejor con una regla simple: hay una libertad larga que ves desde lejos y una libertad circular que solo aparece al acercarte.' }
    : { canvas: 'Three-dimensional hose revealing a hidden circular direction when zooming in', phases: 'Phases of a rolled-up dimension', zoomIn: 'Zoom in', zoomOut: 'Zoom out', story: 'Step-by-step explanation of rolled-up dimensions', visible: 'Visible direction', advance: 'Advance', visibleBody: 'Drag horizontally. This is the freedom visible even from far away.', rolled: 'Rolled-up direction', around: 'Go around', rolledBody: 'Drag vertically/circularly. This is the turn around the tube.', combined: 'Combined movement', helix: 'Helix', helixBody: 'Drag diagonally. The ant moves forward and goes around at the same time.', everyday: 'Everyday example', hose: 'Hose seen from far away', everydayBody: 'From far away it looks like a line; up close a walkable circumference appears.', text: 'A rolled-up dimension is easiest to understand with one rule: there is a long freedom you see from far away and a circular freedom that only appears when you get closer.' };

  const visual = (
    <div className="compact-wrap compact-wrap--three">
      <DimensionalCanvas camera={zoomed ? [0,0,5.4] : [0,0,7.2]} label={labels.canvas}><CompactifiedHoseModel zoomed={zoomed} /></DimensionalCanvas>
      <div className="compact-controls-v13" role="group" aria-label={labels.phases}>{(Object.keys(copy) as CompactStep[]).map((step) => <button key={step} className={activeStep===step?'is-selected':''} onClick={()=>setStep(step)}>{copy[step].label}</button>)}</div>
      <button className="secondary-button glow-button" onClick={()=>setStep(zoomed?'far':'near')}>{zoomed ? labels.zoomOut : labels.zoomIn}</button>
      <p className="visual-caption">{activeCopy.title}: {activeCopy.body}</p>
      <div className="compact-story-v13" aria-label={labels.story}>
        <article><span>{labels.visible}</span><strong>{labels.advance}</strong><p>{labels.visibleBody}</p></article>
        <article><span>{labels.rolled}</span><strong>{labels.around}</strong><p>{labels.rolledBody}</p></article>
        <article><span>{labels.combined}</span><strong>{labels.helix}</strong><p>{labels.helixBody}</p></article>
        <article><span>{labels.everyday}</span><strong>{labels.hose}</strong><p>{labels.everydayBody}</p></article>
      </div>
      <div className="compact-tutor-v20">
        <article>
          <span>{language === 'es' ? 'Tutor visual' : 'Visual tutor'}</span>
          <strong>{language === 'es' ? 'Qué está pasando' : 'What is happening'}</strong>
          <p>{activeStep === 'far'
            ? (language === 'es' ? 'La escala esconde información: desde lejos solo ves la dirección larga.' : 'Scale hides information: from far away you only see the long direction.')
            : activeStep === 'near'
              ? (language === 'es' ? 'Al acercarte, la línea revela grosor. No apareció magia: apareció detalle.' : 'When you get closer, the line reveals thickness. No magic appeared: detail appeared.')
              : activeStep === 'hidden'
                ? (language === 'es' ? 'Ahora puedes rodear el tubo. Esa vuelta es la libertad circular enrollada.' : 'Now you can go around the tube. That turn is the rolled circular freedom.')
                : (language === 'es' ? 'Al avanzar y rodear a la vez, la trayectoria se vuelve una hélice.' : 'When you advance and go around at once, the path becomes a helix.')}</p>
        </article>
        <article>
          <span>{language === 'es' ? 'Error común' : 'Common mistake'}</span>
          <strong>{language === 'es' ? '“Está en otro lugar”' : '“It is somewhere else”'}</strong>
          <p>{language === 'es'
            ? 'La idea no es que la dimensión escondida esté lejos, sino que puede estar enrollada en la misma geometría a otra escala.'
            : 'The idea is not that the hidden dimension is far away, but that it can be rolled into the same geometry at another scale.'}</p>
        </article>
      </div>
    </div>
  );
  return <SceneShell meta={meta} text={labels.text} visual={visual} />;
}
