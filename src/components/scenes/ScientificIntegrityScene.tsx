import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { useLanguage, type Language } from '../../i18n';

interface ScientificIntegritySceneProps {
  meta: SceneMeta;
}

type IntegrityCopy = {
  aria: string;
  title: string;
  knownTitle: string;
  unknownTitle: string;
  known: string[];
  unknown: string[];
  sourceTitle: string;
  sources: Array<{ label: string; text: string; url: string }>;
  criticalTitle: string;
  critical: Array<{ q: string; a: string }>;
  ruleTitle: string;
  rules: string[];
};

const copyByLanguage: Record<Language, IntegrityCopy> = {
  es: {
    aria: 'Panel de integridad científica de Dimensium',
    title: 'La versión rigurosa de la intuición',
    knownTitle: 'Qué sabemos con seguridad razonable',
    unknownTitle: 'Qué no debemos afirmar',
    known: [
      'Podemos describir posiciones cotidianas con tres coordenadas espaciales.',
      'En física, los eventos se describen usando espacio y tiempo como coordenadas de un marco matemático.',
      'Las matemáticas permiten trabajar con espacios de más dimensiones aunque no podamos imaginarlos directamente.',
      'Cortes y proyecciones son operaciones geométricas reales y comprobables.'
    ],
    unknown: [
      'No hay confirmación experimental de que existan dimensiones extra accesibles o visibles a nuestra escala.',
      'No está probado que la teoría de cuerdas o M-theory describan nuestro universo físico.',
      'No debemos decir que 5D, 6D o 11D sean mundos mágicos o habitaciones visitables.',
      'Las analogías de caminos posibles, videojuegos o mangueras ayudan a pensar; no son pruebas.'
    ],
    sourceTitle: 'Fuentes científicas sugeridas',
    sources: [
      { label: 'CERN', text: 'Búsquedas hipotéticas de dimensiones extra, gravitones y microagujeros negros.', url: 'https://home.cern/science/physics/extra-dimensions-gravitons-and-tiny-black-holes/' },
      { label: 'Stanford Encyclopedia of Philosophy', text: 'Panorama filosófico y físico de gravedad cuántica y teoría de cuerdas.', url: 'https://plato.stanford.edu/entries/quantum-gravity/' },
      { label: 'Nobel Prize', text: 'Explicación divulgativa del espacio-tiempo de cuatro dimensiones en relatividad y ondas gravitacionales.', url: 'https://www.nobelprize.org/prizes/physics/2017/popular-information/' },
      { label: 'NASA', text: 'Descripción educativa de relatividad general y espacio-tiempo.', url: 'https://science.nasa.gov/astrophysics/programs/physics-of-the-cosmos/general-relativity-and-the-nature-of-spacetime/' }
    ],
    criticalTitle: 'Preguntas críticas',
    critical: [
      { q: '¿La app prueba 11 dimensiones?', a: 'No. La app enseña una escalera visual para imaginar dimensiones extra dentro de ciertos modelos.' },
      { q: '¿5D significa universos paralelos?', a: 'No necesariamente. En Dimensium es una metáfora de posibilidades, no una afirmación física literal.' },
      { q: '¿Puedo viajar a una dimensión extra?', a: 'No hay evidencia de que eso sea posible. En muchos modelos, las dimensiones extra estarían compactificadas o serían parte de la estructura matemática.' },
      { q: '¿Qué es lo más importante?', a: 'Separar lo observado, lo modelado, lo hipotético y lo metafórico.' }
    ],
    ruleTitle: 'Reglas de oro de Dimensium',
    rules: [
      'No convertir una metáfora útil en un hecho físico.',
      'No decir “está demostrado” cuando es un modelo teórico.',
      'No explicar dimensiones extra como mundos mágicos.',
      'Mantener siempre la diferencia entre corte, sombra y modelo.'
    ]
  },
  en: {
    aria: 'Dimensium scientific integrity panel',
    title: 'The rigorous version of intuition',
    knownTitle: 'What we can say with reasonable confidence',
    unknownTitle: 'What we should not claim',
    known: [
      'Everyday positions can be described with three spatial coordinates.',
      'In physics, events are described using space and time as coordinates within a mathematical framework.',
      'Mathematics can work with higher-dimensional spaces even when we cannot picture them directly.',
      'Slices and projections are real, checkable geometric operations.'
    ],
    unknown: [
      'There is no experimental confirmation that extra dimensions exist as accessible or visible directions at our scale.',
      'String theory or M-theory has not been proven to describe our physical universe.',
      'We should not say that 5D, 6D, or 11D are magical worlds or visitable rooms.',
      'Analogies such as possible paths, videogame rules, or hoses help us think; they are not proof.'
    ],
    sourceTitle: 'Suggested scientific sources',
    sources: [
      { label: 'CERN', text: 'Hypothetical searches for extra dimensions, gravitons, and microscopic black holes.', url: 'https://home.cern/science/physics/extra-dimensions-gravitons-and-tiny-black-holes/' },
      { label: 'Stanford Encyclopedia of Philosophy', text: 'Philosophical and physical overview of quantum gravity and string theory.', url: 'https://plato.stanford.edu/entries/quantum-gravity/' },
      { label: 'Nobel Prize', text: 'Public explanation of four-dimensional spacetime in relativity and gravitational waves.', url: 'https://www.nobelprize.org/prizes/physics/2017/popular-information/' },
      { label: 'NASA', text: 'Educational description of general relativity and spacetime.', url: 'https://science.nasa.gov/astrophysics/programs/physics-of-the-cosmos/general-relativity-and-the-nature-of-spacetime/' }
    ],
    criticalTitle: 'Critical questions',
    critical: [
      { q: 'Does the app prove 11 dimensions?', a: 'No. It teaches a visual ladder for imagining extra dimensions inside certain models.' },
      { q: 'Does 5D mean parallel universes?', a: 'Not necessarily. In Dimensium it is a possibility metaphor, not a literal physics claim.' },
      { q: 'Can I travel into an extra dimension?', a: 'There is no evidence that this is possible. In many models, extra dimensions would be compactified or part of the mathematical structure.' },
      { q: 'What matters most?', a: 'Separate what is observed, modeled, hypothesized, and metaphorical.' }
    ],
    ruleTitle: 'Dimensium golden rules',
    rules: [
      'Do not turn a useful metaphor into a physical fact.',
      'Do not say “proven” when something is a theoretical model.',
      'Do not explain extra dimensions as magical worlds.',
      'Always keep slice, shadow, and model separate.'
    ]
  }
};

export function ScientificIntegrityScene({ meta }: ScientificIntegritySceneProps) {
  const { language } = useLanguage();
  const copy = copyByLanguage[language];

  const visual = (
    <div className="scientific-integrity-visual" role="img" aria-label={copy.aria}>
      <div className="integrity-orbit" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="integrity-balance">
        <article className="integrity-column integrity-column--known">
          <span>{copy.knownTitle}</span>
          <ul>{copy.known.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="integrity-column integrity-column--unknown">
          <span>{copy.unknownTitle}</span>
          <ul>{copy.unknown.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
      </div>
    </div>
  );

  return (
    <SceneShell meta={meta} text={meta.lesson} visual={visual}>
      <div className="integrity-rules-card">
        <p className="eyebrow">{copy.ruleTitle}</p>
        <ul>{copy.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
      </div>
      <div className="integrity-questions-card">
        <p className="eyebrow">{copy.criticalTitle}</p>
        {copy.critical.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
      <div className="integrity-sources-card">
        <p className="eyebrow">{copy.sourceTitle}</p>
        <div className="integrity-source-grid">
          {copy.sources.map((source) => (
            <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
              <strong>{source.label}</strong>
              <span>{source.text}</span>
            </a>
          ))}
        </div>
      </div>
    </SceneShell>
  );
}
