import type { CSSProperties, PointerEvent } from 'react';
import type { SceneMeta } from '../../types/scene';
import { DimensiumLogo } from '../DimensiumLogo';
import { FirstRunPanel } from '../FirstRunPanel';
import { useLanguage, type Language } from '../../i18n';

interface WelcomeSceneProps {
  meta: SceneMeta;
  onStart: () => void;
  onOpenLab: () => void;
  onOpenTeacher: () => void;
}

const onboardingCards: Record<Language, Array<{ title: string; text: string }>> = {
  es: [
    { title: '1 · Mira una libertad nueva', text: 'Cada sala empieza con una pregunta sencilla: ¿qué puede hacer ahora la forma que antes no podía?' },
    { title: '2 · Toca antes de teorizar', text: 'Arrastra, corta, proyecta y cambia escala. La explicación aparece después de la experiencia.' },
    { title: '3 · Separa magia de ciencia', text: 'Cada idea lleva etiqueta: observado, modelo teórico, hipótesis o metáfora visual.' }
  ],
  en: [
    { title: '1 · See a new freedom', text: 'Each room starts with a simple question: what can the shape do now that it could not do before?' },
    { title: '2 · Touch before theorizing', text: 'Drag, slice, project, and change scale. The explanation comes after the experience.' },
    { title: '3 · Separate magic from science', text: 'Every idea has a label: observed, theoretical model, hypothesis, or visual metaphor.' }
  ]
};

const roadmap: Record<Language, string[]> = {
  es: ['Punto', 'Línea', 'Plano', 'Espacio', 'Tiempo', 'Cortes', 'Sombras', 'Escala', 'Modelos', '11D'],
  en: ['Point', 'Line', 'Plane', 'Space', 'Time', 'Slices', 'Shadows', 'Scale', 'Models', '11D']
};

export function WelcomeScene({ meta, onStart, onOpenLab, onOpenTeacher }: WelcomeSceneProps) {
  const { language, t } = useLanguage();

  const handleBrandPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width - 0.5) * 2;
    const y = ((event.clientY - box.top) / box.height - 0.5) * 2;
    event.currentTarget.style.setProperty('--logo-tilt-x', `${(-y * 7).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--logo-tilt-y', `${(x * 9).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--logo-shift-x', `${(x * 8).toFixed(2)}px`);
    event.currentTarget.style.setProperty('--logo-shift-y', `${(y * 5).toFixed(2)}px`);
    event.currentTarget.style.setProperty('--logo-glow-x', `${50 + x * 22}%`);
    event.currentTarget.style.setProperty('--logo-glow-y', `${28 + y * 18}%`);
  };

  const handleBrandPointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--logo-tilt-x', '0deg');
    event.currentTarget.style.setProperty('--logo-tilt-y', '0deg');
    event.currentTarget.style.setProperty('--logo-shift-x', '0px');
    event.currentTarget.style.setProperty('--logo-shift-y', '0px');
    event.currentTarget.style.setProperty('--logo-glow-x', '50%');
    event.currentTarget.style.setProperty('--logo-glow-y', '28%');
  };

  return (
    <main className="welcome-scene welcome-scene--v08">
      <div
        className="welcome-brand-lockup welcome-brand-lockup--interactive"
        aria-hidden="true"
        onPointerMove={handleBrandPointerMove}
        onPointerLeave={handleBrandPointerLeave}
      >
        <DimensiumLogo variant="hero" showTagline animated />
      </div>
      <div className="welcome-hero-card">
        <p className="eyebrow">{meta.kicker}</p>
        <h1>{meta.title}</h1>
        <p className="welcome-subtitle">{meta.lesson}</p>
        <div className="beginner-promise">
          <strong>{t.beginnerPromiseStrong}</strong>
          <span>{t.beginnerPromiseText}</span>
        </div>
        <FirstRunPanel
          onFastStart={onStart}
          onExplore={onOpenLab}
          onTeacher={onOpenTeacher}
        />
        <div className="welcome-actions welcome-actions--compact">
          <p>{t.noFormulas}</p>
        </div>
      </div>

      <div className="home-life-example" aria-label={t.realLifeExample}>
        <span>{t.realLifeExample}</span>
        <p>{language === 'es'
          ? 'Si una sombra de tu mano cambia al girarla, ya entiendes la idea base: una forma completa puede dejar huellas más simples. Dimensium usa esa intuición para llegar a dimensiones difíciles.'
          : 'If your hand shadow changes when you rotate your hand, you already understand the base idea: a full shape can leave simpler traces. Dimensium uses that intuition to reach difficult dimensions.'}</p>
      </div>
    </main>
  );
}
