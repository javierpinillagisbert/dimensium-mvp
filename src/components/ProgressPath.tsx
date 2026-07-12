import type { SceneMeta } from '../types/scene';
import { useLanguage } from '../i18n';

interface ProgressPathProps {
  scenes: SceneMeta[];
  activeIndex: number;
  onJump: (index: number) => void;
}

export function ProgressPath({ scenes, activeIndex, onJump }: ProgressPathProps) {
  const { t } = useLanguage();
  return (
    <nav className="progress-path" aria-label={t.progress}>
      {scenes.map((scene, index) => (
        <button
          key={scene.id}
          className={`progress-dot ${index === activeIndex ? 'is-active' : ''} ${index < activeIndex ? 'is-past' : ''}`}
          onClick={() => onJump(index)}
          aria-label={`${t.map}: ${scene.title}`}
          title={scene.title}
        />
      ))}
    </nav>
  );
}
