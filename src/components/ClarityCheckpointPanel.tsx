import { useMemo, useState } from 'react';
import type { SceneMeta } from '../types/scene';
import { clarityContent, useLanguage } from '../i18n';

interface ClarityCheckpointPanelProps {
  scene: SceneMeta;
}

export function ClarityCheckpointPanel({ scene }: ClarityCheckpointPanelProps) {
  const { language, t } = useLanguage();
  const content = clarityContent[language].scenes[scene.id];
  const [mode, setMode] = useState<'geometry' | 'real'>('real');
  const [isChecked, setIsChecked] = useState(false);
  const [metaphorIndex, setMetaphorIndex] = useState(0);

  const activeMetaphor = useMemo(() => {
    if (!content?.metaphors.length) return '';
    return content.metaphors[metaphorIndex % content.metaphors.length];
  }, [content, metaphorIndex]);

  if (!content) return null;

  return (
    <section className="clarity-checkpoint" aria-label={t.clarityCheckpoint}>
      <div className="clarity-checkpoint__topline">
        <span>{t.ideaExampleNot}</span>
        <div className="clarity-mode-toggle" role="group" aria-label={t.whatThisRepresents}>
          <button className={mode === 'geometry' ? 'is-selected' : ''} onClick={() => setMode('geometry')}>
            {t.geometryMode}
          </button>
          <button className={mode === 'real' ? 'is-selected' : ''} onClick={() => setMode('real')}>
            {t.realLifeMode}
          </button>
        </div>
      </div>

      <div className="clarity-summary-card">
        <article>
          <span>{language === 'es' ? 'Idea' : 'Idea'}</span>
          <strong>{content.summaryIdea}</strong>
        </article>
        <article>
          <span>{language === 'es' ? 'Ejemplo' : 'Example'}</span>
          <p>{mode === 'real' ? content.realObject : content.geometryObject}</p>
          <p>{content.example}</p>
        </article>
        <article>
          <span>{language === 'es' ? 'No significa' : 'Does not mean'}</span>
          <p>{content.notMeaning}</p>
        </article>
      </div>

      <div className={`checkpoint-task ${isChecked ? 'is-checked' : ''}`}>
        <div>
          <span>{t.clarityCheckpoint}</span>
          <strong>{content.checkpointQuestion}</strong>
          <p>{isChecked ? content.checkpointSuccess : content.checkpointAction}</p>
        </div>
        <button onClick={() => setIsChecked((current) => !current)}>
          {isChecked ? t.checkpointDone : t.checkpointCta}
        </button>
      </div>

      <div className="metaphor-switcher">
        <p>{activeMetaphor}</p>
        <button onClick={() => setMetaphorIndex((index) => index + 1)}>{t.explainAnotherWay}</button>
      </div>
    </section>
  );
}
