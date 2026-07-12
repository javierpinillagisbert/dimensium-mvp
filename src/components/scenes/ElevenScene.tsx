import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { useLanguage, type Language } from '../../i18n';

interface ElevenSceneProps { meta: SceneMeta; }

const guideAnswers: Record<Language, Record<'child' | 'music' | 'rigor' | 'product', string>> = {
  es: {
    child: 'Imagina que tu mundo es una hoja de papel. Si algo viene desde arriba, no lo entiendes completo: solo ves su marca en la hoja. Las dimensiones extra serían direcciones que no puedes recorrer, pero que la matemática puede usar para describir la realidad.',
    music: 'Como en una guitarra: no ves todas las vibraciones como objetos separados, pero cada modo produce una nota distinta. En teoría de cuerdas, la metáfora visual es que distintas vibraciones podrían comportarse como partículas distintas.',
    rigor: 'Lo observado de forma cotidiana son tres dimensiones espaciales y el tiempo en la descripción física de eventos. Las dimensiones extra de cuerdas o M-theory son parte de modelos teóricos, no una observación experimental confirmada.',
    product: 'Como producto educativo, Dimensium no intenta enseñar todo M-theory. Diseña una escalera mental: libertad → corte → proyección → escala → modelo teórico.'
  },
  en: {
    child: 'Imagine your world is a sheet of paper. If something comes from above, you do not understand it completely: you only see its mark on the sheet. Extra dimensions would be directions you cannot travel, but mathematics can use them to describe reality.',
    music: 'Like a guitar: you do not see every vibration as a separate object, but each mode produces a different note. In string theory, the visual metaphor is that different vibrations could behave like different particles.',
    rigor: 'What we observe in everyday life are three spatial dimensions and time in the physical description of events. Extra dimensions in string theory or M-theory are part of theoretical models, not confirmed experimental observations.',
    product: 'As an educational product, Dimensium does not try to teach all of M-theory. It designs a mental ladder: freedom → slice → projection → scale → theoretical model.'
  }
};

export function ElevenScene({ meta }: ElevenSceneProps) {
  const { language, t } = useLanguage();
  const [answer, setAnswer] = useState(guideAnswers[language].rigor);
  useEffect(() => { setAnswer(guideAnswers[language].rigor); }, [language]);
  const copy = language === 'es'
    ? { aria: 'Resumen visual de dimensiones 1 a 11', space: 'espacio cotidiano', time: 'tiempo / eventos', extra: 'dimensiones extra en modelos de cuerdas', m: 'M-theory, branas y estructura ampliada', rule: 'Regla de oro', magic: 'No son mundos mágicos', body: 'Son coordenadas, grados de libertad o estructuras matemáticas dentro de modelos físicos. La app enseña la intuición, no una prueba experimental.', text: 'La app no promete probar 11 dimensiones. Te enseña a pensar visualmente por qué una dimensión extra puede ser matemáticamente imaginable aunque no sea intuitiva.', debrief: 'Debrief final', child: 'Como si tuviera 10 años', music: 'Con metáfora musical', rigor: 'Con rigor científico', product: 'Como producto', finalOne: 'Dimensión: libertad nueva', finalTwo: 'Tiempo: historia completa', finalThree: 'Corte: contacto real', finalFour: 'Proyección: huella plana', finalFive: 'Extra: grados de libertad en modelos' }
    : { aria: 'Visual summary of dimensions 1 to 11', space: 'everyday space', time: 'time / events', extra: 'extra dimensions in string models', m: 'M-theory, branes, and expanded structure', rule: 'Golden rule', magic: 'They are not magical worlds', body: 'They are coordinates, degrees of freedom, or mathematical structures inside physical models. The app teaches intuition, not experimental proof.', text: 'The app does not promise to prove 11 dimensions. It teaches you to think visually about why an extra dimension can be mathematically imaginable even when it is not intuitive.', debrief: 'Final debrief', child: 'Like I am 10', music: 'With a music metaphor', rigor: 'With scientific rigor', product: 'As a product', finalOne: 'Dimension: new freedom', finalTwo: 'Time: complete story', finalThree: 'Slice: real contact', finalFour: 'Projection: flat trace', finalFive: 'Extra: degrees of freedom in models' };

  const visual = (
    <div className="eleven-panel eleven-panel--premium" role="img" aria-label={copy.aria}>
      <div className="dimension-stack dimension-stack--timeline"><div><strong>1–3</strong><span>{copy.space}</span></div><div><strong>4</strong><span>{copy.time}</span></div><div><strong>5–10</strong><span>{copy.extra}</span></div><div><strong>11</strong><span>{copy.m}</span></div></div>
      <div className="truth-box truth-box--premium"><p className="eyebrow">{copy.rule}</p><h2>{copy.magic}</h2><p>{copy.body}</p></div>
      <div className="final-constellation" aria-hidden="true">{Array.from({length:11},(_,index)=><span key={index} style={{'--i':index} as CSSProperties}/>)}</div>
    </div>
  );
  return (
    <SceneShell meta={meta} text={copy.text} visual={visual}>
      <div className="guide-box guide-box--premium"><p className="guide-title">{copy.debrief}</p><div className="guide-actions"><button onClick={()=>setAnswer(guideAnswers[language].child)}>{copy.child}</button><button onClick={()=>setAnswer(guideAnswers[language].music)}>{copy.music}</button><button onClick={()=>setAnswer(guideAnswers[language].rigor)}>{copy.rigor}</button><button onClick={()=>setAnswer(guideAnswers[language].product)}>{copy.product}</button></div><p className="guide-answer">{answer}</p></div>
      <div className="final-learning-card" aria-label={t.finalLearning}>
        <span>{t.finalLearning}</span>
        <ul><li>{copy.finalOne}</li><li>{copy.finalTwo}</li><li>{copy.finalThree}</li><li>{copy.finalFour}</li><li>{copy.finalFive}</li></ul>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{t.repeatThreeMinutes}</button>
      </div>
    </SceneShell>
  );
}
