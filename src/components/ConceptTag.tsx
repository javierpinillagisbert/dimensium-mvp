import type { ScientificTag } from '../types/scene';
import { useLanguage } from '../i18n';

interface ConceptTagProps {
  tag: ScientificTag;
}

export function ConceptTag({ tag }: ConceptTagProps) {
  const { tagCopy } = useLanguage();
  return <span className={`concept-tag concept-tag--${tag}`}>{tagCopy[tag]}</span>;
}
