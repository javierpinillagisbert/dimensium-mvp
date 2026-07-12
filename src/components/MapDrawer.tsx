import type { SceneMeta } from '../types/scene';
import { ConceptTag } from './ConceptTag';
import { useLanguage } from '../i18n';

interface MapDrawerProps {
  isOpen: boolean;
  scenes: SceneMeta[];
  activeIndex: number;
  onClose: () => void;
  onJump: (index: number) => void;
}

export function MapDrawer({ isOpen, scenes, activeIndex, onClose, onJump }: MapDrawerProps) {
  const { t } = useLanguage();
  return (
    <aside className={`map-drawer ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="map-drawer__backdrop" onClick={onClose} />
      <div className="map-drawer__panel" role="dialog" aria-modal="true" aria-label={t.journeyMap}>
        <div className="map-drawer__header">
          <div>
            <p className="eyebrow">{t.journeyMap}</p>
            <h2>{t.dontGetLost}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label={t.closeMap}>×</button>
        </div>

        <div className="scene-map-list">
          {scenes.map((scene, index) => (
            <button
              key={scene.id}
              className={`scene-map-card ${index === activeIndex ? 'is-active' : ''}`}
              onClick={() => {
                onJump(index);
                onClose();
              }}
            >
              <span className="scene-map-card__number">{String(index + 1).padStart(2, '0')}</span>
              <span className="scene-map-card__content">
                <strong>{scene.title}</strong>
                <small>{scene.lesson}</small>
              </span>
              <ConceptTag tag={scene.tag} />
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
