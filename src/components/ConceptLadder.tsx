import type { LearningStage, SceneMeta } from '../types/scene';
import { useLanguage } from '../i18n';

interface ConceptLadderProps {
  scenes: SceneMeta[];
  activeIndex: number;
  onJump: (index: number) => void;
}

const stages: LearningStage[] = ['base', 'perception', 'hidden', 'theory', 'lab', 'rigor'];

export function ConceptLadder({ scenes, activeIndex, onJump }: ConceptLadderProps) {
  const { t, stageCopy } = useLanguage();
  const activeScene = scenes[activeIndex];
  if (!activeScene || activeScene.id === 'welcome') return null;

  return (
    <aside className="concept-ladder" aria-label="Dimensium concept ladder">
      <div className="concept-ladder__title">
        <span>{t.route}</span>
        <strong>{stageCopy[activeScene.stage]}</strong>
      </div>
      <div className="concept-ladder__steps">
        {stages.map((stage) => {
          const firstIndex = scenes.findIndex((scene) => scene.stage === stage && scene.id !== 'welcome');
          const isActive = activeScene.stage === stage;
          const isPast = stages.indexOf(stage) < stages.indexOf(activeScene.stage);
          return (
            <button
              key={stage}
              className={`${isActive ? 'is-active' : ''} ${isPast ? 'is-past' : ''}`}
              onClick={() => firstIndex >= 0 && onJump(firstIndex)}
              title={stageCopy[stage]}
            >
              <i />
              <span>{stageCopy[stage]}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
