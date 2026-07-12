import type { ReactNode } from 'react';
import type { SceneMeta } from '../types/scene';
import { NarrationCard } from './NarrationCard';
import { LearningGuidePanel } from './LearningGuidePanel';

interface SceneShellProps {
  meta: SceneMeta;
  text?: string;
  visual: ReactNode;
  children?: ReactNode;
}

export function SceneShell({ meta, text, visual, children }: SceneShellProps) {
  return (
    <main className="scene-shell">
      <div className="visual-stage">{visual}</div>
      <div className="scene-info-stack">
        <NarrationCard kicker={meta.kicker} title={meta.title} text={text ?? meta.lesson} tag={meta.tag}>
          {children}
        </NarrationCard>
        <LearningGuidePanel scene={meta} />
      </div>
    </main>
  );
}
