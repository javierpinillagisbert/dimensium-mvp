import type { SceneMeta } from '../types/scene';
import { ConceptTag } from './ConceptTag';
import { useLanguage } from '../i18n';

interface SummaryDrawerProps {
  scenes: SceneMeta[];
  isOpen: boolean;
  completedSceneIds: Set<string>;
  onClose: () => void;
  onJump: (index: number) => void;
}

export function SummaryDrawer({ scenes, isOpen, completedSceneIds, onClose, onJump }: SummaryDrawerProps) {
  const { t } = useLanguage();
  const learningScenes = scenes.filter((scene) => scene.id !== 'welcome');
  const completedCount = learningScenes.filter((scene) => completedSceneIds.has(scene.id)).length;
  const progress = Math.round((completedCount / learningScenes.length) * 100);

  return (
    <aside className={`summary-drawer ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="summary-drawer__backdrop" onClick={onClose} />
      <div className="summary-drawer__panel" role="dialog" aria-modal="true" aria-label={t.journeySummary}>
        <div className="map-drawer__header">
          <div>
            <p className="eyebrow">{t.journeySummary}</p>
            <h2>{t.unlocked}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label={t.closeSummary}>×</button>
        </div>

        <div className="learning-meter" aria-label={`${t.progress} ${progress}%`}>
          <div className="learning-meter__top">
            <strong>{completedCount}/{learningScenes.length} {t.missions}</strong>
            <span>{progress}%</span>
          </div>
          <div className="learning-meter__track">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="summary-list">
          {learningScenes.map((scene) => {
            const realIndex = scenes.findIndex((candidate) => candidate.id === scene.id);
            const isCompleted = completedSceneIds.has(scene.id);
            return (
              <button
                key={scene.id}
                className={`summary-card ${isCompleted ? 'is-completed' : ''}`}
                onClick={() => {
                  onJump(realIndex);
                  onClose();
                }}
              >
                <span className="summary-card__status">{isCompleted ? t.completedMark : t.emptyMark}</span>
                <span className="summary-card__body">
                  <strong>{scene.title}</strong>
                  <small>{scene.takeaway}</small>
                </span>
                <ConceptTag tag={scene.tag} />
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
