import type { SceneMeta } from '../types/scene';
import { useLanguage } from '../i18n';
import { ClarityCheckpointPanel } from './ClarityCheckpointPanel';
import { ScientificRigorCard } from './ScientificRigorCard';

interface LearningGuidePanelProps {
  scene: SceneMeta;
}

export function LearningGuidePanel({ scene }: LearningGuidePanelProps) {
  const { t } = useLanguage();
  if (scene.id === 'welcome') return null;

  return (
    <section className="learning-guide-panel learning-guide-panel--simple" aria-label={t.simpleWords}>
      <article className="simple-learning-card simple-learning-card--idea">
        <span>{t.oneSentence}</span>
        <strong>{scene.bigIdea}</strong>
      </article>

      <article className="simple-learning-card simple-learning-card--real-life">
        <span>{t.realLifeExample}</span>
        <p>{scene.analogy}</p>
      </article>

      <article className="simple-learning-card simple-learning-card--action">
        <span>{t.doNow}</span>
        <p>{scene.mission}</p>
      </article>

      <details className="simple-learning-details">
        <summary>{t.whyItMatters}</summary>
        <p>{scene.plainExplanation}</p>
        <p>{scene.takeaway}</p>
      </details>
      <ScientificRigorCard scene={scene} />
      <ClarityCheckpointPanel scene={scene} />
    </section>
  );
}
