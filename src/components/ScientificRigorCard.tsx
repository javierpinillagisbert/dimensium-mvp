import type { SceneMeta, ScientificTag } from '../types/scene';
import { ConceptTag } from './ConceptTag';
import { useLanguage, type Language } from '../i18n';

interface ScientificRigorCardProps {
  scene: SceneMeta;
}

const rigorCopy: Record<Language, Record<ScientificTag, { title: string; body: string; caution: string }>> = {
  es: {
    observado: {
      title: 'Puedes tomarlo como experiencia observable.',
      body: 'La escena parte de algo que puedes comprobar con objetos cotidianos, movimiento, sombras o geometría básica.',
      caution: 'Aun así, la visualización simplifica para enseñar.'
    },
    modelo: {
      title: 'Léelo como modelo, no como prueba.',
      body: 'La escena usa una estructura matemática o física aceptada como marco de trabajo, pero la imagen es una traducción visual.',
      caution: 'No lo conviertas en una afirmación literal de que ves la realidad completa.'
    },
    hipotesis: {
      title: 'Léelo como posibilidad teórica.',
      body: 'La idea aparece en marcos físicos especulativos o aún no confirmados experimentalmente.',
      caution: 'La app enseña cómo imaginarla, no que esté demostrada.'
    },
    metafora: {
      title: 'Léelo como metáfora pedagógica.',
      body: 'La imagen sirve para construir intuición con objetos familiares, pero no es una descripción física literal.',
      caution: 'Úsala como escalera mental, no como prueba.'
    },
    especulacion: {
      title: 'Léelo como especulación controlada.',
      body: 'La escena explora una posibilidad conceptual más débil que un modelo confirmado.',
      caution: 'Debe interpretarse con prudencia.'
    }
  },
  en: {
    observado: {
      title: 'Read this as observable experience.',
      body: 'The room starts from something you can check with everyday objects, motion, shadows, or basic geometry.',
      caution: 'The visualization still simplifies in order to teach.'
    },
    modelo: {
      title: 'Read this as a model, not as proof.',
      body: 'The room uses a mathematical or physical structure as a working framework, but the image is a visual translation.',
      caution: 'Do not turn it into a literal claim that you are seeing reality itself.'
    },
    hipotesis: {
      title: 'Read this as a theoretical possibility.',
      body: 'The idea appears in speculative or experimentally unconfirmed physical frameworks.',
      caution: 'The app teaches how to imagine it, not that it has been demonstrated.'
    },
    metafora: {
      title: 'Read this as a teaching metaphor.',
      body: 'The image builds intuition with familiar objects, but it is not a literal physical description.',
      caution: 'Use it as a mental ladder, not as proof.'
    },
    especulacion: {
      title: 'Read this as controlled speculation.',
      body: 'The room explores a conceptual possibility weaker than a confirmed model.',
      caution: 'It should be interpreted with caution.'
    }
  }
};

export function ScientificRigorCard({ scene }: ScientificRigorCardProps) {
  const { language, t } = useLanguage();
  const copy = rigorCopy[language][scene.tag];
  return (
    <section className="scientific-rigor-card" aria-label={t.scientificIntegrity}>
      <div className="scientific-rigor-card__header">
        <span>{t.evidenceLevel}</span>
        <ConceptTag tag={scene.tag} />
      </div>
      <strong>{copy.title}</strong>
      <p>{copy.body}</p>
      <p className="scientific-rigor-card__caution">{copy.caution}</p>
    </section>
  );
}
