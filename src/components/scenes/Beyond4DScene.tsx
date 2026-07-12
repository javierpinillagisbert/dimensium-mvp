import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import type { SceneMeta, ScientificTag } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { beyond4DContent, useLanguage } from '../../i18n';

interface Beyond4DSceneProps {
  meta: SceneMeta;
}

const statusClass: Record<ScientificTag, string> = {
  observado: 'observed',
  modelo: 'model',
  hipotesis: 'hypothesis',
  metafora: 'metaphor',
  especulacion: 'speculation'
};

function statusLabel(status: ScientificTag, copy: ReturnType<typeof getCopy>) {
  if (status === 'observado') return copy.rigorBadge;
  if (status === 'modelo') return copy.modelBadge;
  if (status === 'hipotesis') return copy.hypothesisBadge;
  return copy.metaphorBadge;
}

function getCopy(language: 'es' | 'en') {
  return beyond4DContent[language];
}

export function Beyond4DScene({ meta }: Beyond4DSceneProps) {
  const { language } = useLanguage();
  const copy = beyond4DContent[language];
  const [activeIndex, setActiveIndex] = useState(2);
  const activeLayer = copy.layers[activeIndex];

  const orbitDots = useMemo(() => Array.from({ length: 22 }, (_, index) => index), []);
  const branchDots = useMemo(() => Array.from({ length: copy.layers.length }, (_, index) => index), [copy.layers.length]);

  const visual = (
    <div className={`beyond4d-stage beyond4d-stage--${activeLayer.id}`} role="img" aria-label={activeLayer.visualHint}>
      <div className="beyond4d-space-card">
        <div className="beyond4d-cosmos" aria-hidden="true">
          <div className="beyond4d-axis beyond4d-axis--x" />
          <div className="beyond4d-axis beyond4d-axis--y" />
          <div className="beyond4d-axis beyond4d-axis--z" />
          <div className="beyond4d-core">
            <span className="beyond4d-core__point" />
            <span className="beyond4d-core__halo" />
            <span className="beyond4d-core__ring beyond4d-core__ring--one" />
            <span className="beyond4d-core__ring beyond4d-core__ring--two" />
            <span className="beyond4d-core__ring beyond4d-core__ring--three" />
            {orbitDots.map((dot) => (
              <i key={dot} style={{ '--dot': dot } as CSSProperties} />
            ))}
          </div>
          <svg className="beyond4d-branches" viewBox="0 0 640 360" aria-hidden="true">
            <defs>
              <linearGradient id="beyondBranch" x1="0" x2="1">
                <stop offset="0%" stopColor="#6be7ff" stopOpacity="0.85" />
                <stop offset="62%" stopColor="#9d88ff" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#f5cf79" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            <path d="M74 258 C 152 206, 238 202, 316 174" className="beyond4d-path beyond4d-path--main" />
            <path d="M316 174 C 378 118, 468 112, 574 72" className="beyond4d-path beyond4d-path--branch" />
            <path d="M316 174 C 384 188, 478 214, 574 256" className="beyond4d-path beyond4d-path--branch" />
            <path d="M316 174 C 400 152, 472 166, 574 166" className="beyond4d-path beyond4d-path--branch beyond4d-path--middle" />
            {branchDots.map((dot) => (
              <circle
                key={dot}
                className={`beyond4d-node ${dot === activeIndex ? 'is-active' : ''}`}
                cx={78 + dot * 82}
                cy={258 - Math.sin(dot / Math.max(1, copy.layers.length - 1) * Math.PI) * 104 + (dot > 3 ? (dot - 3) * 14 : 0)}
                r={dot === activeIndex ? 9 : 5}
              />
            ))}
          </svg>
          <div className="beyond4d-layer-badge">
            <span>{copy.progressText}</span>
            <strong>{activeLayer.label}</strong>
          </div>
        </div>
      </div>
      <div className="beyond4d-selector" aria-label={copy.interactionLabel}>
        {copy.layers.map((layer, index) => (
          <button
            key={layer.id}
            className={index === activeIndex ? 'is-selected' : ''}
            onClick={() => setActiveIndex(index)}
          >
            <span>{layer.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <SceneShell meta={meta} text={copy.subtitle} visual={visual}>
      <div className="beyond4d-panel">
        <div className="beyond4d-panel__top">
          <span className={`beyond4d-status beyond4d-status--${statusClass[activeLayer.status]}`}>
            {statusLabel(activeLayer.status, copy)}
          </span>
          <strong>{activeLayer.title}</strong>
        </div>
        <p>{activeLayer.hook}</p>
        <div className="beyond4d-grid">
          <article>
            <span>{copy.changeLabel}</span>
            <p>{activeLayer.whatChanges}</p>
          </article>
          <article>
            <span>{copy.everydayLabel}</span>
            <p>{activeLayer.everyday}</p>
          </article>
          <article>
            <span>{copy.touchLabel}</span>
            <p>{activeLayer.touch}</p>
          </article>
          <article>
            <span>{copy.notMeanLabel}</span>
            <p>{activeLayer.whatItDoesNotMean}</p>
          </article>
        </div>
        <div className="beyond4d-takeaway">
          <span>{copy.takeawayLabel}</span>
          <strong>{activeLayer.takeaway}</strong>
        </div>
        <div className="beyond4d-checkpoint">
          <span>{language === 'es' ? 'Checkpoint visual' : 'Visual checkpoint'}</span>
          <strong>{activeLayer.checkpoint}</strong>
        </div>
        <p className="beyond4d-caution">{copy.caution}</p>
      </div>
    </SceneShell>
  );
}
