import type { ReactNode } from 'react';
import { useLanguage } from '../i18n';

type FirstRunPanelProps = {
  onFastStart: () => void;
  onExplore: () => void;
  onTeacher: () => void;
};

type PathOption = {
  id: string;
  title: string;
  meta: string;
  text: string;
  cta: string;
  icon: ReactNode;
  recommended?: boolean;
  onClick: () => void;
};

function DimensionalSpark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 7 L49 17 V38 L32 57 L15 38 V17 Z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M32 7 V28 M15 17 L32 28 L49 17 M15 38 L32 28 L49 38 M32 28 V57" fill="none" stroke="currentColor" strokeWidth="1.35" opacity=".7" />
      <circle cx="32" cy="28" r="4.4" fill="currentColor" />
    </svg>
  );
}

function LabSpark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 42 C24 34 38 30 52 23" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 18 L48 47" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".55" />
      <circle cx="25" cy="35" r="4" fill="currentColor" />
      <circle cx="43" cy="27" r="3" fill="currentColor" opacity=".75" />
    </svg>
  );
}

function TeacherSpark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 16 H50 V44 H36 L28 52 V44 H14 Z" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M22 25 H42 M22 32 H37 M22 39 H32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="47" cy="17" r="5" fill="currentColor" opacity=".85" />
    </svg>
  );
}

export function FirstRunPanel({ onFastStart, onExplore, onTeacher }: FirstRunPanelProps) {
  const { t } = useLanguage();
  const options: PathOption[] = [
    {
      id: 'fast',
      title: t.pathFastTitle,
      meta: t.pathFastMeta,
      text: t.pathFastText,
      cta: t.pathFastCta,
      icon: <DimensionalSpark />,
      recommended: true,
      onClick: onFastStart,
    },
    {
      id: 'explore',
      title: t.pathExploreTitle,
      meta: t.pathExploreMeta,
      text: t.pathExploreText,
      cta: t.pathExploreCta,
      icon: <LabSpark />,
      onClick: onExplore,
    },
    {
      id: 'teacher',
      title: t.pathTeacherTitle,
      meta: t.pathTeacherMeta,
      text: t.pathTeacherText,
      cta: t.pathTeacherCta,
      icon: <TeacherSpark />,
      onClick: onTeacher,
    },
  ];

  return (
    <section className="first-run-panel" aria-labelledby="first-run-title">
      <div className="first-run-panel__intro">
        <span>{t.startHere}</span>
        <h2 id="first-run-title">{t.firstRunTitle}</h2>
        <p>{t.firstRunSubtitle}</p>
      </div>
      <div className="first-run-panel__grid">
        {options.map((option) => (
          <article key={option.id} className={`first-run-card first-run-card--${option.id}`}>
            {option.recommended && <span className="first-run-card__badge">{t.recommendedPath}</span>}
            <div className="first-run-card__icon">{option.icon}</div>
            <span className="first-run-card__meta">{option.meta}</span>
            <h3>{option.title}</h3>
            <p>{option.text}</p>
            <button type="button" onClick={option.onClick}>
              {option.cta}
            </button>
          </article>
        ))}
      </div>
      <p className="first-run-panel__footer">{t.firstRunFooter}</p>
    </section>
  );
}
