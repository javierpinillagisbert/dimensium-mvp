import { useMemo, useState } from 'react';
import type { ScientificTag, SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { ConceptTag } from '../ConceptTag';
import { useLanguage, type Language } from '../../i18n';

interface RigorLabSceneProps { meta: SceneMeta; }

const challenges: Record<Language, Array<{ statement: string; correct: ScientificTag; explanation: string }>> = {
  es: [
    { statement: 'Nos movemos cotidianamente en ancho, alto y profundidad.', correct: 'observado', explanation: 'Es la descripción espacial cotidiana y directamente observable.' },
    { statement: 'Una esfera atravesando Flatland aparecería como un círculo que cambia.', correct: 'metafora', explanation: 'Es una analogía visual para entender cortes dimensionales.' },
    { statement: 'Las dimensiones extra podrían estar compactificadas a escalas muy pequeñas.', correct: 'hipotesis', explanation: 'Es una posibilidad usada en modelos teóricos, no una observación directa.' },
    { statement: 'En M-theory aparecen 11 dimensiones dentro del marco matemático del modelo.', correct: 'modelo', explanation: 'Pertenece a un marco teórico matemático, no a una prueba experimental cotidiana.' }
  ],
  en: [
    { statement: 'In everyday life we move through width, height, and depth.', correct: 'observado', explanation: 'This is the everyday spatial description and is directly observable.' },
    { statement: 'A sphere crossing Flatland would appear as a changing circle.', correct: 'metafora', explanation: 'This is a visual analogy for understanding dimensional slices.' },
    { statement: 'Extra dimensions could be compactified at extremely small scales.', correct: 'hipotesis', explanation: 'This is a possibility used in theoretical models, not a direct observation.' },
    { statement: 'In M-theory, 11 dimensions appear within the mathematical framework of the model.', correct: 'modelo', explanation: 'This belongs to a mathematical theoretical framework, not to everyday experimental proof.' }
  ]
};

const choices: ScientificTag[] = ['observado', 'modelo', 'hipotesis', 'metafora'];

export function RigorLabScene({ meta }: RigorLabSceneProps) {
  const { language, tagCopy } = useLanguage();
  const activeChallenges = challenges[language];
  const [answers, setAnswers] = useState<Record<number, ScientificTag | undefined>>({});
  const score = useMemo(() => activeChallenges.reduce((total, challenge, index) => total + (answers[index] === challenge.correct ? 1 : 0), 0), [answers, activeChallenges]);
  const completed = Object.keys(answers).length === activeChallenges.length;
  const copy = language === 'es'
    ? { title: 'Precisión científica', complete: 'Ya puedes distinguir metáfora, modelo e hipótesis.', pending: 'Clasifica las frases para desbloquear el resumen final.', correct: 'Correcto.', wrong: 'No exactamente. Era', text: 'Esta sala convierte el rigor en una interacción: no basta con que algo suene profundo; hay que saber si es observado, modelo, hipótesis o metáfora.' }
    : { title: 'Scientific precision', complete: 'You can now distinguish metaphor, model, and hypothesis.', pending: 'Classify the statements to unlock the final summary.', correct: 'Correct.', wrong: 'Not exactly. It was', text: 'This room turns rigor into an interaction: it is not enough for something to sound deep; you need to know whether it is observed, a model, a hypothesis, or a metaphor.' };
  const visual = (
    <div className="rigor-lab-wrap">
      <div className="rigor-score-card"><span>{copy.title}</span><strong>{score}/{activeChallenges.length}</strong><p>{completed ? copy.complete : copy.pending}</p></div>
      <div className="rigor-challenges">
        {activeChallenges.map((challenge,index)=>{const selected=answers[index]; const isCorrect=selected===challenge.correct; return (
          <article key={challenge.statement} className={`rigor-card ${selected ? (isCorrect ? 'is-correct' : 'is-wrong') : ''}`}>
            <p>{challenge.statement}</p>
            <div className="rigor-options">{choices.map((choice)=><button key={choice} className={selected===choice?'is-selected':''} onClick={()=>setAnswers((current)=>({...current,[index]:choice}))}>{tagCopy[choice]}</button>)}</div>
            {selected && <div className="rigor-feedback"><ConceptTag tag={challenge.correct}/><span>{isCorrect ? copy.correct : `${copy.wrong} ${tagCopy[challenge.correct]}.`} {challenge.explanation}</span></div>}
          </article>
        );})}
      </div>
    </div>
  );
  return <SceneShell meta={meta} text={copy.text} visual={visual} />;
}
