import type { ReactNode } from 'react';
import { ConceptTag } from './ConceptTag';
import type { ScientificTag } from '../types/scene';

interface NarrationCardProps {
  kicker: string;
  title: string;
  text: string;
  tag: ScientificTag;
  children?: ReactNode;
}

export function NarrationCard({ kicker, title, text, tag, children }: NarrationCardProps) {
  return (
    <section className="narration-card" aria-live="polite">
      <div className="narration-card__topline">
        <span>{kicker}</span>
        <ConceptTag tag={tag} />
      </div>
      <h1>{title}</h1>
      <p>{text}</p>
      {children}
    </section>
  );
}
