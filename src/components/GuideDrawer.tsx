import { useMemo, useState } from 'react';
import type { SceneMeta } from '../types/scene';
import { useLanguage, type Language } from '../i18n';

interface GuideDrawerProps {
  isOpen: boolean;
  activeScene: SceneMeta;
  onClose: () => void;
}

type GuideMode = 'simple' | 'music' | 'rigor' | 'action' | 'teacher';

const modeLabels: Record<Language, Record<GuideMode, string>> = {
  es: {
    simple: 'Muy simple',
    music: 'Metáfora musical',
    rigor: 'Con rigor',
    action: 'Qué observar',
    teacher: 'Modo profesor'
  },
  en: {
    simple: 'Very simple',
    music: 'Music metaphor',
    rigor: 'With rigor',
    action: 'What to observe',
    teacher: 'Teacher mode'
  }
};

function buildSmartAnswer(question: string, activeScene: SceneMeta, mode: GuideMode, language: Language, tagLabel: string) {
  const normalized = question.toLowerCase();

  if (!question.trim()) {
    if (mode === 'simple') {
      return language === 'es'
        ? `Idea esencial de esta sala: ${activeScene.takeaway}`
        : `Core idea of this room: ${activeScene.takeaway}`;
    }
    if (mode === 'music') {
      return language === 'es'
        ? 'Piénsalo como una canción: una nota aislada no explica toda la melodía. Al añadir dimensiones, añades nuevas formas de variar el patrón, como nuevas cuerdas, nuevas alturas o nuevos ritmos.'
        : 'Think of it like a song: one note alone does not explain the whole melody. Adding dimensions adds new ways to vary the pattern, like new strings, pitches, or rhythms.';
    }
    if (mode === 'rigor') {
      return language === 'es'
        ? `Etiqueta de rigor: ${tagLabel}. La app usa imágenes para construir intuición, pero no convierte metáforas en pruebas.`
        : `Rigor label: ${tagLabel}. The app uses images to build intuition, but it does not turn metaphors into proof.`;
    }
    if (mode === 'teacher') {
      return language === 'es'
        ? `Para explicarlo en clase: empieza con una pregunta visual, deja que el usuario manipule la escena y cierra con esta idea: ${activeScene.takeaway}`
        : `To explain it in class: start with a visual question, let the user manipulate the scene, and close with this idea: ${activeScene.takeaway}`;
    }
    return activeScene.mission;
  }

  const isEnglishQuery = language === 'en';

  if (normalized.includes('11') || normalized.includes('once') || normalized.includes('m theory') || normalized.includes('m-theory')) {
    return isEnglishQuery
      ? 'The 11 dimensions should not be understood as 11 separate rooms. In M-theory they are part of a mathematical framework where, beyond familiar spacetime, additional degrees of freedom and extended objects such as branes appear. The app presents this as a theoretical model, not as an observed fact.'
      : 'Las 11 dimensiones no deben entenderse como 11 habitaciones separadas. En M-theory son parte de un marco matemático donde, además del espacio-tiempo familiar, aparecen grados de libertad adicionales y objetos extendidos como branas. La app lo explica como modelo teórico, no como hecho observado.';
  }

  if (normalized.includes('proof') || normalized.includes('real') || normalized.includes('observ') || normalized.includes('prueba') || normalized.includes('observ')) {
    return isEnglishQuery
      ? `In this app we separate four levels: observed, theoretical model, hypothesis, and visual metaphor. The current room is marked as “${tagLabel}”. That tells you how literally to read the image.`
      : `En esta app distinguimos cuatro niveles: observado, modelo teórico, hipótesis y metáfora visual. La sala actual está marcada como “${tagLabel}”. Eso te dice cuánto debes tomar literalmente la imagen.`;
  }

  if (normalized.includes('tesseract') || normalized.includes('tesseracto') || normalized.includes('hypercube') || normalized.includes('hipercubo') || normalized.includes('4d')) {
    return isEnglishQuery
      ? 'A tesseract is the mathematical analogue of a cube in four spatial dimensions. Since we cannot see it directly, we show a projection: a lower-dimensional shadow that preserves part of its structure.'
      : 'Un tesseracto es el análogo matemático de un cubo en cuatro dimensiones espaciales. Como no podemos verlo directamente, mostramos una proyección: una sombra con menos dimensiones que conserva parte de su estructura.';
  }

  if (normalized.includes('flatland') || normalized.includes('slice') || normalized.includes('corte') || normalized.includes('sphere') || normalized.includes('esfera')) {
    return isEnglishQuery
      ? 'Flatland changes intuition: if a sphere crosses a 2D world, its inhabitants do not see the full sphere, only circular slices that appear, grow, and disappear.'
      : 'Flatland sirve para cambiar la intuición: si una esfera atraviesa un mundo 2D, sus habitantes no ven la esfera entera, sino cortes circulares que aparecen, crecen y desaparecen.';
  }

  if (normalized.includes('string') || normalized.includes('cuerda') || normalized.includes('vibr')) {
    return isEnglishQuery
      ? 'The string metaphor helps imagine that a particle does not have to be a tiny point-like ball. In string theory, different vibration modes are associated with different physical behaviors inside the model.'
      : 'La metáfora de la cuerda ayuda a imaginar que una partícula no tiene por qué ser una bolita puntual. En teoría de cuerdas, distintos modos de vibración se asocian a distintos comportamientos físicos dentro del modelo.';
  }

  if (normalized.includes('compact') || normalized.includes('hose') || normalized.includes('ant') || normalized.includes('manguera') || normalized.includes('hormiga')) {
    return isEnglishQuery
      ? 'The hose explains scale: from far away it looks like a line, but up close there is a circular direction around it. It is a metaphor for imagining how an extra dimension could be rolled up and invisible at our scale.'
      : 'La manguera explica escala: desde lejos parece una línea, pero de cerca existe una dirección circular alrededor. Es una metáfora para imaginar cómo una dimensión extra podría estar enrollada y no ser visible a nuestra escala.';
  }

  if (mode === 'teacher') {
    return isEnglishQuery
      ? `Classroom answer: connect your question to the current room. First show the interaction, then ask “what does the limited observer see?” and close with: ${activeScene.takeaway}`
      : `Respuesta para aula: conecta tu pregunta con la escena actual. Primero muestra la interacción, después pregunta “¿qué ve el observador limitado?” y cierra con: ${activeScene.takeaway}`;
  }

  return isEnglishQuery
    ? `About “${question}”: in this room, the most useful answer is to read the image as a mental tool. ${activeScene.takeaway} The rigor label is “${tagLabel}”, so not every visualization should be read literally.`
    : `Sobre “${question}”: en esta sala, la respuesta más útil es mirar la imagen como una herramienta mental. ${activeScene.takeaway} La etiqueta de rigor es “${tagLabel}”, así que no todas las visualizaciones deben leerse literalmente.`;
}

export function GuideDrawer({ isOpen, activeScene, onClose }: GuideDrawerProps) {
  const { language, t, tagCopy } = useLanguage();
  const [mode, setMode] = useState<GuideMode>('simple');
  const [question, setQuestion] = useState('');

  const answer = useMemo(
    () => buildSmartAnswer(question, activeScene, mode, language, tagCopy[activeScene.tag]),
    [activeScene, mode, question, language, tagCopy]
  );

  return (
    <aside className={`guide-drawer ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="guide-drawer__backdrop" onClick={onClose} />
      <div className="guide-drawer__panel" role="dialog" aria-modal="true" aria-label={t.dimensionalGuide}>
        <div className="map-drawer__header">
          <div>
            <p className="eyebrow">{t.dimensionalGuide}</p>
            <h2>{activeScene.title}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label={t.closeGuide}>×</button>
        </div>

        <div className="guide-mode-grid guide-mode-grid--wide">
          {(Object.keys(modeLabels[language]) as GuideMode[]).map((key) => (
            <button key={key} className={mode === key ? 'is-selected' : ''} onClick={() => setMode(key)}>
              {modeLabels[language][key]}
            </button>
          ))}
        </div>

        <label className="guide-question-box">
          <span>{t.askGuide}</span>
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={t.guidePlaceholder}
            rows={4}
          />
        </label>

        <div className="guide-response-card guide-response-card--smart">
          <span className="guide-response-card__badge">{t.contextualAnswer}</span>
          <p>{answer}</p>
        </div>
      </div>
    </aside>
  );
}
