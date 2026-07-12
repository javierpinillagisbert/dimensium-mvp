export type ScientificTag = 'observado' | 'modelo' | 'hipotesis' | 'metafora' | 'especulacion';

export type LearningStage = 'base' | 'perception' | 'hidden' | 'theory' | 'lab' | 'rigor';

export interface SceneMeta {
  id: string;
  title: string;
  kicker: string;
  tag: ScientificTag;
  stage: LearningStage;
  lesson: string;
  mission: string;
  takeaway: string;
  bigIdea: string;
  plainExplanation: string;
  watchFor: string;
  interactionSteps: string[];
  analogy: string;
}
