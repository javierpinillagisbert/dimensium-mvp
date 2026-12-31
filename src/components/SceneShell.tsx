import type { ReactNode } from 'react';
import type { SceneMeta } from '../types/scene';
import { useLanguage } from '../i18n';
import { copy } from '../museum/content';
import { ScientificRigorCard } from './ScientificRigorCard';
import { ConceptTag } from './ConceptTag';

interface SceneShellProps { meta: SceneMeta; text?: string; visual: ReactNode; children?: ReactNode; }

export function SceneShell({ meta, text, visual, children }: SceneShellProps) {
  const {language}=useLanguage(),t=copy[language];
  const advanced = meta.stage === 'lab' || meta.id === 'rigor-lab' || meta.id === 'scientific-integrity';
  const caveats: Record<string,{es:string;en:string}> = {
    time:{es:'El espacio-tiempo de la relatividad contiene tres coordenadas espaciales y una temporal, con un papel geométrico distinto. No equivale a un teseracto de cuatro dimensiones espaciales.',en:'Relativistic spacetime has three spatial coordinates and one time coordinate, playing different geometrical roles. It is not a tesseract in four spatial dimensions.'},
    'beyond-4d':{es:'No hay una escalera física universal en la que 5D sean futuros posibles, 6D sean universos o 7D sean leyes. Las capas de esta escena son analogías de espacios de parámetros, no definiciones de dimensiones físicas.',en:'There is no universal physical ladder in which 5D means possible futures, 6D universes or 7D laws. This scene’s layers are analogies for parameter spaces, not definitions of physical dimensions.'},
    eleven:{es:'En supercuerdas suelen considerarse 10 dimensiones de espacio-tiempo (9 espaciales y 1 temporal); en teoría M, 11 (10 espaciales y 1 temporal). Son marcos teóricos, no una confirmación experimental.',en:'Superstring theories generally use 10 spacetime dimensions (9 spatial and 1 time); M-theory uses 11 (10 spatial and 1 time). These are theoretical frameworks, not experimental confirmation.'},
    flatland:{es:'La sección de una esfera sólida por un plano es un disco, con radio cero en el punto de tangencia. Es un resultado geométrico, no una prueba de dimensiones físicas superiores.',en:'A plane section of a solid sphere is a disk, with zero radius at tangency. This is a geometric result, not evidence of physical higher dimensions.'}
  };
  return <section className={'m-scene '+(advanced?'m-scene-wide':'')} aria-label={t.visual}>
      <div className="m-experiment"><div className="m-experiment-label"><span className="m-eyebrow">{t.visual}</span><ConceptTag tag={meta.id==='flatland'||meta.id==='point-line'?'modelo':meta.tag}/></div>
        <div className="m-experiment-content">{visual}</div>
        <p className="m-experiment-caption">{text??meta.lesson}</p>
      </div>
      <aside className="m-explain"><span className="m-eyebrow">{t.knowledge}</span><p className="m-big-idea">{meta.bigIdea}</p>
        <div className="m-try"><span>{t.doNow}</span><p>{meta.mission}</p></div>
        <p className="m-watch"><strong>{t.watch}:</strong> {meta.watchFor}</p>
        {caveats[meta.id]&&<div className="m-science-note"><strong>{t.limit}</strong><p>{caveats[meta.id][language]}</p></div>}
        {children&&(advanced?<div className="m-legacy-direct">{children}</div>:<details className="m-depth"><summary>{t.details}</summary><div className="m-depth-body">{children}</div></details>)}
        <details className="m-depth"><summary>{t.depth}</summary><div className="m-depth-body"><p>{meta.plainExplanation}</p><p><strong>{t.example}:</strong> {meta.analogy}</p><p><strong>{t.steps}</strong></p><ol>{meta.interactionSteps.map(step=><li key={step}>{step}</li>)}</ol><p><strong>{t.knowledge}:</strong> {meta.takeaway}</p><ScientificRigorCard scene={meta}/></div></details>
      </aside>
    </section>;
}
