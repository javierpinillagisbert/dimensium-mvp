import type { SceneMeta } from '../types/scene';
import { useLanguage } from '../i18n';

interface MissionPanelProps {
  scene: SceneMeta;
  sceneIndex: number;
  totalScenes: number;
  isCompleted: boolean;
  completedCount: number;
  isHidden: boolean;
  onHide: () => void;
  onShow: () => void;
  onComplete: () => void;
}

export function MissionPanel({ scene, sceneIndex, totalScenes, isCompleted, completedCount, isHidden, onHide, onShow, onComplete }: MissionPanelProps) {
  const { t } = useLanguage();
  if (scene.id === 'welcome') return null;

  const learningScenes = totalScenes - 1;
  const progress = Math.round((completedCount / learningScenes) * 100);

  if (isHidden) {
    return (
      <button className="mission-panel-restore" onClick={onShow} aria-label={t.restoreMission}>
        {t.showHelp}
      </button>
    );
  }

  return (
    <aside className={`mission-panel mission-panel--v23 ${isCompleted ? 'is-completed' : ''}`} aria-label={t.roomMission}>
      <div className="mission-panel__header">
        <span>{t.step} {sceneIndex}/{learningScenes}</span>
        <div className="mission-panel__header-actions">
          <strong>{progress}%</strong>
          <button className="mission-panel__hide" onClick={onHide} aria-label={t.hide}>{t.hide}</button>
        </div>
      </div>
      <div className="mission-panel__focus">
        <small>{t.nextAction}</small>
        <p>{scene.mission}</p>
      </div>
      <button className="mission-panel__button" onClick={onComplete}>
        {isCompleted ? t.gotIt : t.understood}
      </button>
    </aside>
  );
}
