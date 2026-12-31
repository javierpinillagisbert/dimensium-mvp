import { useLanguage, type Language } from '../i18n';

export const terms: Record<Language, Array<{ term: string; definition: string }>> = {
  es: [
    { term: 'Dimensión', definition: 'Una dirección o coordenada que permite describir cambio, posición o libertad de movimiento.' },
    { term: 'Corte', definition: 'Lo que un mundo de menos dimensiones percibe cuando un objeto de más dimensiones atraviesa su realidad.' },
    { term: 'Proyección', definition: 'Una sombra o representación con menos dimensiones que el objeto original.' },
    { term: 'Compactificación', definition: 'Idea teórica: una dimensión extra podría estar enrollada a una escala tan pequeña que no la percibimos directamente.' },
    { term: 'Tesseracto', definition: 'El análogo de un cubo en cuatro dimensiones espaciales. La app muestra una proyección, no el objeto completo.' },
    { term: 'Cuerda', definition: 'Objeto unidimensional usado en teoría de cuerdas. En la app se explica con una metáfora visual y musical.' },
    { term: 'Brana', definition: 'Objeto extendido usado en ciertos modelos teóricos. Puede imaginarse como una membrana de varias dimensiones.' },
    { term: 'Rigor científico', definition: 'Separar lo observado, lo modelado, lo hipotético y lo metafórico para no convertir una visualización en una prueba.' },
    { term: 'Grado de libertad', definition: 'Una variable o posibilidad adicional que el modelo usa para describir el sistema.' }
  ],
  en: [
    { term: 'Dimension', definition: 'A direction or coordinate that helps describe change, position, or freedom of movement.' },
    { term: 'Slice', definition: 'What a lower-dimensional world perceives when a higher-dimensional object crosses its reality.' },
    { term: 'Projection', definition: 'A shadow or representation with fewer dimensions than the original object.' },
    { term: 'Compactification', definition: 'A theoretical idea: an extra dimension could be rolled up at such a tiny scale that we do not directly perceive it.' },
    { term: 'Tesseract', definition: 'The analogue of a cube in four spatial dimensions. The app shows a projection, not the full object.' },
    { term: 'String', definition: 'A one-dimensional object used in string theory. In the app it is explained with a visual and musical metaphor.' },
    { term: 'Brane', definition: 'An extended object used in certain theoretical models. It can be imagined as a membrane with several dimensions.' },
    { term: 'Scientific rigor', definition: 'Separating observed facts, models, hypotheses, and metaphors so a visualization is not confused with proof.' },
    { term: 'Degree of freedom', definition: 'An additional variable or possibility a model uses to describe a system.' }
  ]
};

interface GlossaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlossaryDrawer({ isOpen, onClose }: GlossaryDrawerProps) {
  const { language, t } = useLanguage();
  return (
    <aside className={`glossary-drawer ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="glossary-drawer__backdrop" onClick={onClose} />
      <div className="glossary-drawer__panel" role="dialog" aria-modal="true" aria-label={t.visualGlossary}>
        <div className="map-drawer__header">
          <div>
            <p className="eyebrow">{t.visualGlossary}</p>
            <h2>{t.glossarySubtitle}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label={t.closeGlossary}>×</button>
        </div>
        <div className="glossary-list">
          {terms[language].map((item) => (
            <article key={item.term} className="glossary-card">
              <h3>{item.term}</h3>
              <p>{item.definition}</p>
            </article>
          ))}
        </div>
      </div>
    </aside>
  );
}
