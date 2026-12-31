import { createContext, useContext } from 'react';
import type { ScientificTag } from './types/scene';

export type Language = 'es' | 'en';

export const languageNames: Record<Language, string> = {
  es: 'Español',
  en: 'English'
};

export const ui = {
  es: {
    version: 'Dimensium v2.7',
    learn: 'Aprender',
    lab: 'Laboratorio',
    environment: 'Ambiente',
    minimal: 'Minimal',
    realistic: 'Realista',
    epic: 'Épico',
    guide: 'Guía',
    focusOn: 'Modo foco',
    focusOff: 'Salir foco',
    certificate: 'Certificado',
    summary: 'Resumen',
    glossary: 'Glosario',
    map: 'Mapa',
    language: 'Idioma',
    back: 'Atrás',
    continue: 'Continuar',
    final: 'Final',
    close: 'Cerrar',
    route: 'Ruta clara',
    progress: 'Progreso del viaje',
    journeyMap: 'Mapa del viaje',
    dontGetLost: 'No te pierdas entre dimensiones',
    visualGlossary: 'Glosario visual',
    glossarySubtitle: 'Nueve palabras para no perderse',
    journeySummary: 'Resumen del viaje',
    unlocked: 'Lo que ya has desbloqueado',
    missions: 'misiones',
    visualCertificate: 'Certificado visual',
    intuitionUnlocked: 'Intuición dimensional desbloqueada',
    keepCompleting: 'Sigue completando misiones',
    dimensionalExplorer: 'Explorador de dimensiones invisibles',
    certificatePreparing: 'Certificado en preparación',
    copySummary: 'Copiar resumen',
    printPdf: 'Imprimir / guardar PDF',
    unlockedCertificateCopy: 'Has completado suficiente recorrido para explicar dimensiones superiores con metáforas visuales sin confundirlas con pruebas.',
    lockedCertificateCopy: 'Completa al menos el 70% del viaje para desbloquear esta pieza final.',
    coreInsightsTitle: 'Ideas clave',
    dimensionalGuide: 'Guía dimensional',
    closeGuide: 'Cerrar guía',
    askGuide: 'Pregunta al guía de esta sala',
    guidePlaceholder: 'Ejemplo: ¿esto está observado?, ¿qué es un tesseracto?, ¿por qué no vemos las dimensiones extra?',
    contextualAnswer: 'Respuesta contextual',
    verySimple: 'Muy simple',
    musicMetaphor: 'Metáfora musical',
    withRigor: 'Con rigor',
    whatToObserve: 'Qué observar',
    teacherMode: 'Modo profesor',
    ideaInOneSentence: 'Idea en una frase',
    simpleWords: 'En palabras simples',
    watch: 'Qué mirar',
    doThis: 'Hazlo así',
    analogy: 'Analogía',
    restoreMission: 'Objetivo de la sala',
    roomMission: 'Misión de la sala',
    step: 'Paso',
    objective: 'Objetivo',
    whatYouShouldUnderstand: 'Qué debes entender',
    hide: 'Ocultar',
    gotIt: 'Lo tengo ✓',
    understood: 'Lo he entendido',
    closeMap: 'Cerrar mapa',
    closeGlossary: 'Cerrar glosario',
    closeSummary: 'Cerrar resumen',
    closeCertificate: 'Cerrar certificado',
    completedMark: '✓',
    emptyMark: '○',
    certificateTextTitle: 'Dimensium — Certificado visual',
    certificateTextProgress: 'Progreso',
    beginnerPromiseStrong: 'Diseñado para alguien externo a la física.',
    beginnerPromiseText: 'Una idea por sala. Una acción clara. Una conclusión simple.',
    startStepByStep: 'Empezar paso a paso',
    openCleanLab: 'Abrir laboratorio limpio',
    noFormulas: 'Sin fórmulas. Sin humo. Con gráficos 3D interactivos.',
    learningRoute: 'Ruta de aprendizaje Dimensium',
    expectDimensium: 'Qué esperar de Dimensium',
    logoTagline: 'Entiende más allá del espacio',
    logoSymbolAria: 'Símbolo Dimensium',
    chooseExperienceMode: 'Elegir modo de experiencia',
    chooseCosmicEnvironment: 'Elegir intensidad del ambiente cósmico',
    chooseLanguage: 'Elegir idioma',
    languageQa: 'QA idioma',
    qaPassed: 'Idioma revisado',
    qaDescription: 'Textos visibles auditados en español e inglés',
    startHere: 'Inicio guiado',
    firstRunTitle: 'Elige cómo quieres entrar',
    firstRunSubtitle: 'Dimensium se adapta a tu objetivo: comprender rápido, explorar libremente o explicar a otras personas.',
    recommendedPath: 'Recomendado',
    pathFastTitle: 'Entenderlo en 5 minutos',
    pathFastMeta: 'Ruta guiada · mínima fricción',
    pathFastText: 'Menos botones, una misión por paso y explicaciones cortas. Ideal para una primera visita.',
    pathFastCta: 'Empezar ruta clara',
    pathExploreTitle: 'Explorar libremente',
    pathExploreMeta: 'Laboratorio · interacción directa',
    pathExploreText: 'Abre las herramientas avanzadas para tocar formas, puntos, planos, cortes y sombras.',
    pathExploreCta: 'Abrir laboratorio',
    pathTeacherTitle: 'Modo profesor',
    pathTeacherMeta: 'Explicar a otros · estructura didáctica',
    pathTeacherText: 'Activa la guía y prepara la historia: idea simple, ejemplo cotidiano y rigor científico.',
    pathTeacherCta: 'Abrir modo profesor',
    firstRunFooter: 'Puedes cambiar de modo después desde el menú o el mapa.',
    more: 'Más',
    toolsMenu: 'Herramientas',
    oneSentence: 'En una frase',
    realLifeExample: 'Ejemplo cotidiano',
    doNow: 'Qué hacer ahora',
    whyItMatters: 'Por qué importa',
    nextAction: 'Siguiente acción',
    showHelp: 'Mostrar ayuda',
    clarityCheckpoint: 'Checkpoint visual',
    checkpointCta: 'Comprobar idea',
    checkpointDone: 'Idea comprobada',
    ideaExampleNot: 'Idea · ejemplo · no significa',
    geometryMode: 'Geometría',
    realLifeMode: 'Vida real',
    explainAnotherWay: 'Otra metáfora',
    whatThisRepresents: 'Qué representa',
    finalLearning: 'Lo que ahora entiendes',
    repeatThreeMinutes: 'Repetir en 3 minutos',
    scientificIntegrity: 'Integridad científica',
    evidenceLevel: 'Nivel de evidencia',
    sourcesAndRigor: 'Fuentes y rigor',
    whatWeKnow: 'Qué sabemos',
    whatWeDoNotKnow: 'Qué no sabemos',
    criticalQuestions: 'Preguntas críticas'
  },
  en: {
    version: 'Dimensium v2.7',
    learn: 'Learn',
    lab: 'Lab',
    environment: 'Environment',
    minimal: 'Minimal',
    realistic: 'Realistic',
    epic: 'Epic',
    guide: 'Guide',
    focusOn: 'Focus mode',
    focusOff: 'Exit focus',
    certificate: 'Certificate',
    summary: 'Summary',
    glossary: 'Glossary',
    map: 'Map',
    language: 'Language',
    back: 'Back',
    continue: 'Continue',
    final: 'Final',
    close: 'Close',
    route: 'Clear route',
    progress: 'Journey progress',
    journeyMap: 'Journey map',
    dontGetLost: 'Do not get lost between dimensions',
    visualGlossary: 'Visual glossary',
    glossarySubtitle: 'Nine words so you never get lost',
    journeySummary: 'Journey summary',
    unlocked: 'What you have unlocked so far',
    missions: 'missions',
    visualCertificate: 'Visual certificate',
    intuitionUnlocked: 'Dimensional intuition unlocked',
    keepCompleting: 'Keep completing missions',
    dimensionalExplorer: 'Explorer of invisible dimensions',
    certificatePreparing: 'Certificate in progress',
    copySummary: 'Copy summary',
    printPdf: 'Print / save PDF',
    unlockedCertificateCopy: 'You have completed enough of the journey to explain higher dimensions with visual metaphors without confusing them with proof.',
    lockedCertificateCopy: 'Complete at least 70% of the journey to unlock this final piece.',
    coreInsightsTitle: 'Key ideas',
    dimensionalGuide: 'Dimensional guide',
    closeGuide: 'Close guide',
    askGuide: 'Ask the guide for this room',
    guidePlaceholder: 'Example: is this observed?, what is a tesseract?, why do we not see extra dimensions?',
    contextualAnswer: 'Contextual answer',
    verySimple: 'Very simple',
    musicMetaphor: 'Music metaphor',
    withRigor: 'With rigor',
    whatToObserve: 'What to observe',
    teacherMode: 'Teacher mode',
    ideaInOneSentence: 'Idea in one sentence',
    simpleWords: 'In simple words',
    watch: 'What to look at',
    doThis: 'Do it like this',
    analogy: 'Analogy',
    restoreMission: 'Room objective',
    roomMission: 'Room mission',
    step: 'Step',
    objective: 'Objective',
    whatYouShouldUnderstand: 'What you should understand',
    hide: 'Hide',
    gotIt: 'Got it ✓',
    understood: 'I understand',
    closeMap: 'Close map',
    closeGlossary: 'Close glossary',
    closeSummary: 'Close summary',
    closeCertificate: 'Close certificate',
    completedMark: '✓',
    emptyMark: '○',
    certificateTextTitle: 'Dimensium — Visual certificate',
    certificateTextProgress: 'Progress',
    beginnerPromiseStrong: 'Designed for someone outside physics.',
    beginnerPromiseText: 'One idea per room. One clear action. One simple conclusion.',
    startStepByStep: 'Start step by step',
    openCleanLab: 'Open clean lab',
    noFormulas: 'No formulas. No hype. Interactive 3D graphics.',
    learningRoute: 'Dimensium learning route',
    expectDimensium: 'What to expect from Dimensium',
    logoTagline: 'Understand beyond space',
    logoSymbolAria: 'Dimensium symbol',
    chooseExperienceMode: 'Choose experience mode',
    chooseCosmicEnvironment: 'Choose cosmic environment intensity',
    chooseLanguage: 'Choose language',
    languageQa: 'Language QA',
    qaPassed: 'Language checked',
    qaDescription: 'Visible text audited in Spanish and English',
    startHere: 'Guided start',
    firstRunTitle: 'Choose how you want to enter',
    firstRunSubtitle: 'Dimensium adapts to your goal: understand quickly, explore freely, or teach someone else.',
    recommendedPath: 'Recommended',
    pathFastTitle: 'Understand it in 5 minutes',
    pathFastMeta: 'Guided route · minimal friction',
    pathFastText: 'Fewer buttons, one mission per step, and short explanations. Ideal for a first visit.',
    pathFastCta: 'Start clear route',
    pathExploreTitle: 'Explore freely',
    pathExploreMeta: 'Lab · direct interaction',
    pathExploreText: 'Open the advanced tools to touch shapes, points, planes, slices, and shadows.',
    pathExploreCta: 'Open lab',
    pathTeacherTitle: 'Teacher mode',
    pathTeacherMeta: 'Explain to others · didactic structure',
    pathTeacherText: 'Open the guide and prepare the story: simple idea, everyday example, and scientific rigor.',
    pathTeacherCta: 'Open teacher mode',
    firstRunFooter: 'You can change mode later from the menu or the map.',
    more: 'More',
    toolsMenu: 'Tools',
    oneSentence: 'In one sentence',
    realLifeExample: 'Real-life example',
    doNow: 'What to do now',
    whyItMatters: 'Why it matters',
    nextAction: 'Next action',
    showHelp: 'Show help',
    clarityCheckpoint: 'Visual checkpoint',
    checkpointCta: 'Check idea',
    checkpointDone: 'Idea checked',
    ideaExampleNot: 'Idea · example · does not mean',
    geometryMode: 'Geometry',
    realLifeMode: 'Real life',
    explainAnotherWay: 'Another metaphor',
    whatThisRepresents: 'What it represents',
    finalLearning: 'What you now understand',
    repeatThreeMinutes: 'Repeat in 3 minutes',
    scientificIntegrity: 'Scientific integrity',
    evidenceLevel: 'Evidence level',
    sourcesAndRigor: 'Sources and rigor',
    whatWeKnow: 'What we know',
    whatWeDoNotKnow: 'What we do not know',
    criticalQuestions: 'Critical questions'
  }
} as const;


export type Beyond4DLayer = {
  id: string;
  label: string;
  title: string;
  status: ScientificTag;
  hook: string;
  whatChanges: string;
  everyday: string;
  touch: string;
  whatItDoesNotMean: string;
  takeaway: string;
  visualHint: string;
  checkpoint: string;
};

export const beyond4DContent: Record<Language, {
  title: string;
  subtitle: string;
  caution: string;
  interactionLabel: string;
  changeLabel: string;
  everydayLabel: string;
  touchLabel: string;
  notMeanLabel: string;
  takeawayLabel: string;
  rigorBadge: string;
  metaphorBadge: string;
  modelBadge: string;
  hypothesisBadge: string;
  progressText: string;
  finalHumanLimit: string;
  layers: Beyond4DLayer[];
}> = {
  es: {
    title: 'Más allá de 4D, paso a paso',
    subtitle: 'No vamos a vender dimensiones como magia. Vamos a subir una escalera mental: de una foto, a un vídeo, a posibilidades, reglas y geometrías escondidas.',
    caution: 'Clave de rigor: las posibilidades, mapas y reglas son analogías de espacios de parámetros, no definiciones de 5D, 6D o 7D físicas. Los modelos con dimensiones extra no están confirmados experimentalmente.',
    interactionLabel: 'Elige una capa',
    changeLabel: 'Qué cambia',
    everydayLabel: 'Ejemplo cotidiano',
    touchLabel: 'Qué puedes tocar aquí',
    notMeanLabel: 'Qué NO significa',
    takeawayLabel: 'Idea que te llevas',
    rigorBadge: 'Rigor visible',
    metaphorBadge: 'Metáfora pedagógica',
    modelBadge: 'Modelo matemático',
    hypothesisBadge: 'Hipótesis teórica',
    progressText: 'Capa de comprensión',
    finalHumanLimit: 'Aquí termina la intuición directa: ya no “vemos” dimensiones superiores; usamos modelos, analogías y matemáticas con honestidad.',
    layers: [
      {
        id: 'photo',
        label: 'Foto',
        title: 'Un instante congelado',
        status: 'observado',
        hook: 'Antes de entender una dimensión extra, entiende qué se pierde cuando solo miras un momento.',
        whatChanges: 'Solo ves una posición, no una historia.',
        everyday: 'Una foto del móvil: captura dónde estaba algo, pero no te cuenta cómo llegó allí.',
        touch: 'Mueve el selector y observa cómo un único punto se convierte en parte de una secuencia.',
        whatItDoesNotMean: 'No es una dimensión extra: es el punto de partida para entender por qué falta información.',
        takeaway: 'Un instante es útil, pero no contiene toda la trayectoria.',
        visualHint: 'Un punto aislado sobre una línea temporal.',
        checkpoint: 'Si solo ves una foto, señala qué falta: el antes, el después y el movimiento entre ambos.'
      },
      {
        id: 'video',
        label: 'Vídeo / 4D',
        title: 'La historia completa de un objeto',
        status: 'modelo',
        hook: 'El tiempo añade el cuándo a lo que ya tenía dónde.',
        whatChanges: 'Pasas de una foto a una película: posiciones conectadas en el tiempo.',
        everyday: 'Un vídeo de una pelota cayendo: no es una sola pelota distinta muchas veces, es la misma historia vista en secuencia.',
        touch: 'Arrastra de foto a vídeo para ver cómo los instantes forman una trayectoria.',
        whatItDoesNotMean: 'No significa que puedas caminar por el tiempo como por una habitación.',
        takeaway: 'La cuarta dimensión se entiende mejor como historia de eventos, no solo como “un reloj”.',
        visualHint: 'Una curva hecha de muchos instantes.',
        checkpoint: 'Comprueba que un vídeo no añade otra pelota: añade la historia completa de la misma pelota.'
      },
      {
        id: 'possible-paths',
        label: 'Posibilidades',
        title: 'No un vídeo: varios vídeos posibles',
        status: 'metafora',
        hook: 'Para imaginar una capa extra, piensa en comparar historias alternativas.',
        whatChanges: 'Ya no miras una trayectoria. Miras variaciones posibles de una trayectoria.',
        everyday: 'Sales de casa: una versión gira a la izquierda, otra a la derecha, otra espera. No son “mundos mágicos” aquí: son rutas posibles para pensar.',
        touch: 'Elige una rama y observa cómo el camino se separa del recorrido original.',
        whatItDoesNotMean: 'No estamos afirmando que puedas saltar físicamente a otra vida alternativa.',
        takeaway: 'Una capa extra puede ayudarte a imaginar posibilidades, no solo una historia única.',
        visualHint: 'Una línea temporal que se bifurca en caminos.',
        checkpoint: 'Elige dos ramas y di qué cambia: no el punto inicial, sino el camino posible.'
      },
      {
        id: 'possibility-map',
        label: 'Mapa',
        title: 'Del camino al mapa de caminos',
        status: 'metafora',
        hook: 'Si una posibilidad es una rama, muchas posibilidades forman un mapa.',
        whatChanges: 'La mente deja de seguir una ruta y empieza a comparar muchas rutas a la vez.',
        everyday: 'Google Maps: no te enseña solo el camino elegido, sino alternativas con tiempo, tráfico y desvíos.',
        touch: 'Pasa por varias ramas y mira cómo la red aparece como un mapa de decisiones.',
        whatItDoesNotMean: 'No significa que la sexta dimensión sea literalmente una app de mapas.',
        takeaway: 'Puedes usar más dimensiones como una forma de organizar posibilidades complejas.',
        visualHint: 'Una red de rutas conectadas.',
        checkpoint: 'Busca el mapa completo: ya no estás siguiendo una sola ruta, estás comparando rutas.'
      },
      {
        id: 'rules',
        label: 'Parámetros',
        title: 'Cambiar las reglas del juego',
        status: 'metafora',
        hook: 'A veces una dimensión adicional se entiende mejor como un parámetro que cambia el modelo.',
        whatChanges: 'No solo cambia el camino; cambian las condiciones que hacen posible ese camino.',
        everyday: 'Un videojuego: puedes jugar el mismo nivel con gravedad alta, gravedad baja o un mapa deformado. El “mundo” cambia porque cambiaron sus reglas.',
        touch: 'Activa reglas distintas: gravedad, escala o curvatura, y observa cómo cambia el espacio de posibilidades.',
        whatItDoesNotMean: 'No significa que la séptima dimensión sea “un botón de videojuego”. Es una analogía para entender parámetros.',
        takeaway: 'Más grados de libertad pueden describir no solo posiciones, sino reglas internas del modelo.',
        visualHint: 'Un tablero que cambia al mover un parámetro.',
        checkpoint: 'Cambia una regla y observa si cambian las posibilidades, no solo la posición.'
      },
      {
        id: 'hidden-geometry',
        label: 'Compactificación',
        title: 'Geometría escondida por escala',
        status: 'hipotesis',
        hook: 'Aquí conectamos con dimensiones enrolladas: direcciones que podrían existir sin verse directamente.',
        whatChanges: 'Una dirección puede estar presente, pero enrollada o demasiado pequeña para nuestra escala.',
        everyday: 'Una manguera vista desde lejos parece una línea. De cerca, una hormiga puede rodearla.',
        touch: 'Mueve el punto hacia delante y alrededor del tubo para formar una hélice.',
        whatItDoesNotMean: 'No significa que haya mini túneles visibles en el aire. Es una forma de imaginar compactificación.',
        takeaway: 'En algunos modelos, las dimensiones extra no están “lejos”: estarían escondidas en la geometría.',
        visualHint: 'Un tubo con una dirección larga y otra circular.',
        checkpoint: 'Haz una hélice: combina avanzar con rodear para comprobar dos libertades a la vez.'
      },
      {
        id: 'strings-branes',
        label: 'Cuerdas y branas',
        title: 'Cuando aparecen cuerdas y branas',
        status: 'modelo',
        hook: 'La intuición humana ya no alcanza: necesitamos objetos matemáticos extendidos.',
        whatChanges: 'Dejamos de imaginar solo puntos y empezamos a trabajar con cuerdas, superficies y membranas.',
        everyday: 'Una cuerda de guitarra y una sábana: una vibra como línea; la otra puede ondular como superficie.',
        touch: 'Compara una cuerda vibrante con una membrana ondulando.',
        whatItDoesNotMean: 'No significa que las 11 dimensiones sean 11 lugares visitables.',
        takeaway: 'Las 11 dimensiones pertenecen a un marco teórico; la app ofrece intuición visual, no prueba experimental.',
        visualHint: 'Filamentos, membranas y un límite de intuición.',
        checkpoint: 'Separa intuición de prueba: reconoce qué parte es modelo teórico y qué parte es metáfora visual.'
      }
    ]
  },
  en: {
    title: 'Beyond 4D, step by step',
    subtitle: 'We will not sell dimensions as magic. We will climb a mental ladder: from a photo, to a video, to possibilities, rules, and hidden geometries.',
    caution: 'Rigor key: possibilities, maps and rules are analogies for parameter spaces, not definitions of physical 5D, 6D or 7D. Models with extra dimensions are not experimentally confirmed.',
    interactionLabel: 'Choose a layer',
    changeLabel: 'What changes',
    everydayLabel: 'Everyday example',
    touchLabel: 'What you can touch here',
    notMeanLabel: 'What it does NOT mean',
    takeawayLabel: 'Key takeaway',
    rigorBadge: 'Visible rigor',
    metaphorBadge: 'Teaching metaphor',
    modelBadge: 'Mathematical model',
    hypothesisBadge: 'Theoretical hypothesis',
    progressText: 'Understanding layer',
    finalHumanLimit: 'This is where direct intuition ends: we do not “see” higher dimensions; we use models, analogies, and mathematics honestly.',
    layers: [
      {
        id: 'photo',
        label: 'Photo',
        title: 'One frozen instant',
        status: 'observado',
        hook: 'Before understanding an extra dimension, notice what is missing when you only see one moment.',
        whatChanges: 'You see one position, not a whole story.',
        everyday: 'A phone photo: it captures where something was, but not how it arrived there.',
        touch: 'Move the selector and see how one point becomes part of a sequence.',
        whatItDoesNotMean: 'This is not an extra dimension: it is the starting point for understanding missing information.',
        takeaway: 'One instant is useful, but it does not contain the full trajectory.',
        visualHint: 'A single point on a time line.',
        checkpoint: 'If you only see a photo, name what is missing: before, after, and the movement between them.'
      },
      {
        id: 'video',
        label: 'Video / 4D',
        title: 'The complete history of an object',
        status: 'modelo',
        hook: 'Time adds when to something that already had where.',
        whatChanges: 'You move from a photo to a film: connected positions through time.',
        everyday: 'A video of a falling ball: it is not many different balls; it is one story shown as a sequence.',
        touch: 'Drag from photo to video and see how instants form a trajectory.',
        whatItDoesNotMean: 'It does not mean you can walk through time like through a room.',
        takeaway: 'The fourth dimension is best understood as a history of events, not just “a clock”.',
        visualHint: 'A curve made of many instants.',
        checkpoint: 'Check that a video does not add another ball: it adds the complete history of the same ball.'
      },
      {
        id: 'possible-paths',
        label: 'Possibilities',
        title: 'Not one video: several possible videos',
        status: 'metafora',
        hook: 'To imagine an extra layer, think about comparing alternative stories.',
        whatChanges: 'You no longer look at one trajectory. You look at possible variations of a trajectory.',
        everyday: 'You leave home: one version turns left, another turns right, another waits. Here they are not “magical worlds”: they are possible routes for thinking.',
        touch: 'Choose a branch and watch the path separate from the original route.',
        whatItDoesNotMean: 'We are not claiming you can physically jump into another alternative life.',
        takeaway: 'An extra layer can help you imagine possibilities, not only one unique story.',
        visualHint: 'A timeline branching into paths.',
        checkpoint: 'Choose two branches and say what changes: not the starting point, but the possible path.'
      },
      {
        id: 'possibility-map',
        label: 'Map',
        title: 'From a path to a map of paths',
        status: 'metafora',
        hook: 'If one possibility is a branch, many possibilities form a map.',
        whatChanges: 'The mind stops following one route and starts comparing many routes at once.',
        everyday: 'Google Maps: it shows not only the chosen route, but alternatives with time, traffic, and detours.',
        touch: 'Move across several branches and watch the network appear as a decision map.',
        whatItDoesNotMean: 'It does not mean the sixth dimension is literally a map app.',
        takeaway: 'You can use extra dimensions as a way to organize complex possibilities.',
        visualHint: 'A network of connected routes.',
        checkpoint: 'Look for the whole map: you are no longer following one route, you are comparing routes.'
      },
      {
        id: 'rules',
        label: 'Parameters',
        title: 'Changing the rules of the game',
        status: 'metafora',
        hook: 'Sometimes an additional dimension is better understood as a parameter that changes the model.',
        whatChanges: 'Not only the path changes; the conditions that make the path possible change.',
        everyday: 'A video game: you can play the same level with high gravity, low gravity, or a distorted map. The “world” changes because its rules changed.',
        touch: 'Activate different rules: gravity, scale, or curvature, and watch how the possibility space changes.',
        whatItDoesNotMean: 'It does not mean the seventh dimension is “a video-game button”. It is an analogy for parameters.',
        takeaway: 'More degrees of freedom may describe not only positions, but internal rules of a model.',
        visualHint: 'A board that changes when a parameter moves.',
        checkpoint: 'Change one rule and notice whether the possibilities change, not only the position.'
      },
      {
        id: 'hidden-geometry',
        label: 'Compactification',
        title: 'Geometry hidden by scale',
        status: 'hipotesis',
        hook: 'Here we connect with rolled-up dimensions: directions that could exist without being directly visible.',
        whatChanges: 'A direction may be present, but rolled up or too small at our scale.',
        everyday: 'A hose seen from far away looks like a line. Up close, an ant can go around it.',
        touch: 'Move the point forward and around the tube to form a helix.',
        whatItDoesNotMean: 'It does not mean there are tiny visible tunnels in the air. It is a way to imagine compactification.',
        takeaway: 'In some models, extra dimensions are not “far away”: they would be hidden in geometry.',
        visualHint: 'A tube with one long direction and one circular direction.',
        checkpoint: 'Make a helix: combine moving forward with going around to check two freedoms at once.'
      },
      {
        id: 'strings-branes',
        label: 'Strings and branes',
        title: 'When strings and branes appear',
        status: 'modelo',
        hook: 'Human intuition no longer reaches the target: we need extended mathematical objects.',
        whatChanges: 'We stop imagining only points and begin working with strings, surfaces, and membranes.',
        everyday: 'A guitar string and a bed sheet: one vibrates like a line; the other can ripple like a surface.',
        touch: 'Compare a vibrating string with a rippling membrane.',
        whatItDoesNotMean: 'It does not mean the 11 dimensions are 11 visitable places.',
        takeaway: 'The 11 dimensions belong to a theoretical framework; the app gives visual intuition, not experimental proof.',
        visualHint: 'Filaments, membranes, and the limit of intuition.',
        checkpoint: 'Separate intuition from proof: identify what is theoretical model and what is visual metaphor.'
      }
    ]
  }
};


export type ClaritySceneContent = {
  summaryIdea: string;
  example: string;
  notMeaning: string;
  checkpointQuestion: string;
  checkpointAction: string;
  checkpointSuccess: string;
  geometryObject: string;
  realObject: string;
  metaphors: string[];
};

export const clarityContent: Record<Language, { scenes: Record<string, ClaritySceneContent> }> = {
  es: {
    scenes: {
      'point-line': {
        summaryIdea: 'Dimensión = una libertad de movimiento.',
        example: 'Una cuenta en un alambre solo puede avanzar o retroceder.',
        notMeaning: 'No es un lugar nuevo: es una dirección disponible.',
        checkpointQuestion: '¿Hacia dónde puede moverse el punto?',
        checkpointAction: 'Arrástralo y comprueba que solo se mueve por la línea.',
        checkpointSuccess: 'Correcto: una dimensión permite una libertad principal.',
        geometryObject: 'Punto + línea',
        realObject: 'Vía de tren',
        metaphors: ['Ascensor entre dos pisos: solo sube o baja.', 'Cortina sobre una barra: solo se desliza a izquierda o derecha.', 'Cursor en una barra de volumen: solo avanza o retrocede.']
      },
      plane: {
        summaryIdea: '2D = dos libertades sobre una superficie.',
        example: 'Una ficha sobre una mesa puede moverse en muchas rutas planas.',
        notMeaning: 'No añade profundidad: sigue pegado a una superficie.',
        checkpointQuestion: '¿Puedes encontrar una libertad que antes no existía?',
        checkpointAction: 'Mueve el punto en diagonal: mezcla horizontal y vertical.',
        checkpointSuccess: 'Ahora sí: el plano permite dos direcciones independientes.',
        geometryObject: 'Punto + plano',
        realObject: 'Mesa o hoja de papel',
        metaphors: ['Una hormiga sobre una hoja puede ir hacia cualquier punto de la hoja.', 'Una ficha de parchís se mueve sobre el tablero.', 'Dibujar en papel: el lápiz puede ir de lado y arriba/abajo.']
      },
      space: {
        summaryIdea: '3D = volumen: ancho, alto y profundidad.',
        example: 'Una caja de zapatos tiene interior, no solo una cara frontal.',
        notMeaning: 'No es solo un dibujo con perspectiva: puedes ocupar profundidad real.',
        checkpointQuestion: '¿Dónde aparece la profundidad?',
        checkpointAction: 'Gira el cubo y observa cómo cambia la cara que queda al fondo.',
        checkpointSuccess: 'Exacto: el volumen aparece cuando puedes entrar o mirar dentro.',
        geometryObject: 'Cubo 3D',
        realObject: 'Caja de zapatos',
        metaphors: ['Una habitación: puedes caminar a lo ancho, largo y alto.', 'Una nevera: no solo ves la puerta, también tiene fondo.', 'Una mochila: tiene volumen para guardar cosas dentro.']
      },
      time: {
        summaryIdea: '4D intuitiva = historia completa de eventos.',
        example: 'Una foto es un instante; un vídeo muestra cómo cambia algo.',
        notMeaning: 'No significa caminar por el tiempo como por un pasillo.',
        checkpointQuestion: '¿Qué cambia al activar la trayectoria?',
        checkpointAction: 'Compara un instante con todos los instantes juntos.',
        checkpointSuccess: 'Lo has visto: el tiempo conecta posiciones en una historia.',
        geometryObject: 'Trayectoria temporal',
        realObject: 'Vídeo del móvil',
        metaphors: ['Fotos en ráfaga: cada foto es un punto; juntas cuentan el movimiento.', 'Receta de cocina: no solo ingredientes, también orden y tiempo.', 'Historial de ubicaciones: no solo dónde estuviste, sino cuándo.']
      },
      'beyond-4d': {
        summaryIdea: 'Más allá de 4D = capas para pensar grados de libertad.',
        example: 'Google Maps no es una ruta: es un mapa de rutas posibles.',
        notMeaning: 'No significa que cada dimensión sea un universo visitable.',
        checkpointQuestion: '¿Puedes separar metáfora de afirmación científica?',
        checkpointAction: 'Elige una capa y lee “Qué NO significa” antes de avanzar.',
        checkpointSuccess: 'Bien: entender más dimensiones exige analogías con etiqueta de rigor.',
        geometryObject: 'Escalera de capas',
        realObject: 'Mapa de rutas y reglas de un juego',
        metaphors: ['Menú de posibilidades: no comes todos los platos, pero puedes compararlos.', 'Videojuego con reglas editables: cambia el comportamiento del mundo.', 'Biblioteca de historias: no es una historia única, sino muchas estructuras posibles.']
      },
      flatland: {
        summaryIdea: 'Corte = sección real de un objeto.',
        example: 'Una rodaja de naranja no es la naranja completa.',
        notMeaning: 'No es una sombra: ocurre dentro del objeto.',
        checkpointQuestion: '¿Cuándo aparece el círculo?',
        checkpointAction: 'Mueve la esfera y observa que el círculo nace solo al atravesar el plano.',
        checkpointSuccess: 'Exacto: el círculo es la sección donde el plano corta la esfera.',
        geometryObject: 'Esfera + plano',
        realObject: 'Naranja cortada',
        metaphors: ['Cortar pan: cada rebanada es una sección del pan completo.', 'Cortar una manzana: ves una forma plana dentro de algo con volumen.', 'Pasar una linterna por niebla: solo ves una sección iluminada.']
      },
      shadows: {
        summaryIdea: 'Proyección = huella plana de un objeto.',
        example: 'La sombra de una taza cambia si giras la taza.',
        notMeaning: 'No es un corte: la sombra no atraviesa el objeto.',
        checkpointQuestion: '¿La sombra cambia si cambia la orientación?',
        checkpointAction: 'Gira la figura y mira cómo cambia su huella.',
        checkpointSuccess: 'Correcto: una proyección depende de forma, orientación y dirección.',
        geometryObject: 'Objeto + plano de proyección',
        realObject: 'Sombra de una taza',
        metaphors: ['Foto de perfil: una persona 3D queda reducida a una imagen 2D.', 'Sombra de una silla: no es la silla, pero revela su contorno.', 'Mapa de una montaña: aplana algo con altura para poder leerlo.']
      },
      compact: {
        summaryIdea: 'Dimensión enrollada = libertad oculta por escala.',
        example: 'Una manguera parece línea de lejos, pero de cerca se puede rodear.',
        notMeaning: 'No es un túnel mágico visible en el aire.',
        checkpointQuestion: '¿Puedes crear una hélice?',
        checkpointAction: 'Combina avanzar con rodear el tubo.',
        checkpointSuccess: 'Perfecto: una libertad larga y una circular pueden existir juntas.',
        geometryObject: 'Tubo + punto',
        realObject: 'Manguera y hormiga',
        metaphors: ['Cable de auriculares: de lejos parece línea, de cerca tiene grosor.', 'Carretera de montaña: avanzas y giras a la vez.', 'Tornillo: la rosca combina avance y vuelta circular.']
      },
      'touch-lab': {
        summaryIdea: 'Un corte real aparece solo si hay contacto geométrico.',
        example: 'Un cuchillo no corta una fruta si todavía no la toca.',
        notMeaning: 'No basta con estar cerca: debe intersectar.',
        checkpointQuestion: '¿Hay contacto real o solo cercanía?',
        checkpointAction: 'Mueve el plano hasta que aparezca la sección calculada.',
        checkpointSuccess: 'Exacto: la sección aparece cuando plano y forma comparten puntos.',
        geometryObject: 'Malla + plano',
        realObject: 'Cuchillo y fruta',
        metaphors: ['Cortar queso: la marca aparece solo donde pasa el cuchillo.', 'Papel y tijeras: sin tocar no hay corte.', 'Sierra y madera: la línea de corte es contacto real, no sombra.']
      },
      'free-lab': {
        summaryIdea: 'Laboratorio = comparar forma, punto, corte y sombra sin mezclarlos.',
        example: 'Como una mesa de ciencias con herramientas separadas.',
        notMeaning: 'No todo lo brillante es el mismo fenómeno.',
        checkpointQuestion: '¿Puedes distinguir corte de sombra?',
        checkpointAction: 'Cambia entre Corte, Sombra y Comparar y lee el resultado.',
        checkpointSuccess: 'Bien: corte ocurre dentro; sombra es huella proyectada fuera.',
        geometryObject: 'Forma + herramientas',
        realObject: 'Mesa de experimentos',
        metaphors: ['Caja de herramientas: cada herramienta hace una cosa distinta.', 'Cocina: cortar, pesar y calentar no son la misma acción.', 'Taller: medir una pieza no es cortarla.']
      },
      'string-brane': {
        summaryIdea: 'Cuerdas y branas = objetos extendidos en modelos teóricos.',
        example: 'Una cuerda vibra; una sábana ondula.',
        notMeaning: 'No son objetos cotidianos observados directamente.',
        checkpointQuestion: '¿Ves la diferencia entre línea y superficie?',
        checkpointAction: 'Compara la cuerda vibrante con la membrana.',
        checkpointSuccess: 'Correcto: una brana extiende la idea de objeto más allá de un punto.',
        geometryObject: 'Cuerda + membrana',
        realObject: 'Guitarra y sábana',
        metaphors: ['Cuerda de guitarra: una línea que vibra.', 'Tambor: una superficie que vibra.', 'Tela al viento: una superficie puede ondular y deformarse.']
      },
      'rigor-lab': {
        summaryIdea: 'Rigor = saber si algo está observado, modelado o es metáfora.',
        example: 'No es lo mismo una foto real que un plano de arquitectura.',
        notMeaning: 'Ser útil como metáfora no lo convierte en prueba.',
        checkpointQuestion: '¿Puedes clasificar la frase correctamente?',
        checkpointAction: 'Lee cada tarjeta y separa evidencia de analogía.',
        checkpointSuccess: 'Bien: la claridad científica depende de no mezclar niveles.',
        geometryObject: 'Etiquetas de rigor',
        realObject: 'Foto, mapa y maqueta',
        metaphors: ['Menú y comida: el menú describe, pero no alimenta.', 'Mapa y territorio: el mapa ayuda, pero no es la ciudad.', 'Maqueta y edificio: se parecen, pero no son lo mismo.']
      },
      eleven: {
        summaryIdea: '11D = marco teórico, no once mundos mágicos.',
        example: 'Un mapa de metro simplifica conexiones que no ves de golpe.',
        notMeaning: 'No significa once habitaciones secretas del universo.',
        checkpointQuestion: '¿Puedes decir qué parte es intuición y qué parte es modelo?',
        checkpointAction: 'Lee la regla de oro y el debrief con rigor científico.',
        checkpointSuccess: 'Perfecto: la app enseña intuición visual, no prueba experimental.',
        geometryObject: 'Resumen 1–11',
        realObject: 'Mapa de metro',
        metaphors: ['Receta compleja: muchos parámetros describen un resultado.', 'Panel de control: varios mandos afectan el sistema.', 'Mapa técnico: no es la máquina, pero explica conexiones.']
      }
    }
  },
  en: {
    scenes: {
      'point-line': {
        summaryIdea: 'Dimension = one freedom of movement.',
        example: 'A bead on a wire can only move forward or backward.',
        notMeaning: 'It is not a new place: it is an available direction.',
        checkpointQuestion: 'Which way can the point move?',
        checkpointAction: 'Drag it and check that it only moves along the line.',
        checkpointSuccess: 'Correct: one dimension allows one main freedom.',
        geometryObject: 'Point + line',
        realObject: 'Railway track',
        metaphors: ['An elevator between two floors: it only goes up or down.', 'A curtain on a rod: it only slides left or right.', 'A volume slider: it only moves forward or backward.']
      },
      plane: {
        summaryIdea: '2D = two freedoms across a surface.',
        example: 'A token on a table can move along many flat routes.',
        notMeaning: 'It does not add depth: it stays on a surface.',
        checkpointQuestion: 'Can you find a freedom that did not exist before?',
        checkpointAction: 'Move the point diagonally: mix horizontal and vertical motion.',
        checkpointSuccess: 'Now you have it: the plane allows two independent directions.',
        geometryObject: 'Point + plane',
        realObject: 'Table or sheet of paper',
        metaphors: ['An ant on a sheet can walk to any point on the sheet.', 'A board-game token moves across the board.', 'Drawing on paper: the pencil can move sideways and up/down.']
      },
      space: {
        summaryIdea: '3D = volume: width, height, and depth.',
        example: 'A shoebox has an inside, not only a front face.',
        notMeaning: 'It is not just a perspective drawing: it occupies real depth.',
        checkpointQuestion: 'Where does depth appear?',
        checkpointAction: 'Rotate the cube and watch which face goes to the back.',
        checkpointSuccess: 'Exactly: volume appears when you can look or go inside.',
        geometryObject: '3D cube',
        realObject: 'Shoebox',
        metaphors: ['A room: you can walk across width, length, and height.', 'A fridge: you do not only see the door, it also has depth.', 'A backpack: it has volume for storing things inside.']
      },
      time: {
        summaryIdea: 'Intuitive 4D = complete history of events.',
        example: 'A photo is one instant; a video shows how something changes.',
        notMeaning: 'It does not mean walking through time like through a hallway.',
        checkpointQuestion: 'What changes when the trajectory appears?',
        checkpointAction: 'Compare one instant with all instants together.',
        checkpointSuccess: 'You saw it: time connects positions into a story.',
        geometryObject: 'Time trajectory',
        realObject: 'Phone video',
        metaphors: ['Burst photos: each photo is a point; together they tell the motion.', 'Cooking recipe: not only ingredients, also order and time.', 'Location history: not only where you were, but when.']
      },
      'beyond-4d': {
        summaryIdea: 'Beyond 4D = layers for thinking about degrees of freedom.',
        example: 'Google Maps is not one route: it is a map of possible routes.',
        notMeaning: 'It does not mean each dimension is a visitable universe.',
        checkpointQuestion: 'Can you separate metaphor from scientific claim?',
        checkpointAction: 'Choose a layer and read “What it does NOT mean” before moving on.',
        checkpointSuccess: 'Good: understanding extra dimensions requires analogies with rigor labels.',
        geometryObject: 'Layer ladder',
        realObject: 'Route map and game rules',
        metaphors: ['Menu of possibilities: you do not eat every dish, but you can compare them.', 'Video game with editable rules: the world behavior changes.', 'Library of stories: not one story, but many possible structures.']
      },
      flatland: {
        summaryIdea: 'Slice = a real section of an object.',
        example: 'An orange slice is not the whole orange.',
        notMeaning: 'It is not a shadow: it happens inside the object.',
        checkpointQuestion: 'When does the circle appear?',
        checkpointAction: 'Move the sphere and notice that the circle appears only when it crosses the plane.',
        checkpointSuccess: 'Exactly: the circle is the section where the plane cuts the sphere.',
        geometryObject: 'Sphere + plane',
        realObject: 'Sliced orange',
        metaphors: ['Slicing bread: each slice is a section of the whole loaf.', 'Cutting an apple: you see a flat shape inside something with volume.', 'Moving a flashlight through fog: you only see one illuminated section.']
      },
      shadows: {
        summaryIdea: 'Projection = a flat trace of an object.',
        example: 'A mug shadow changes if you rotate the mug.',
        notMeaning: 'It is not a slice: the shadow does not cut the object.',
        checkpointQuestion: 'Does the shadow change when orientation changes?',
        checkpointAction: 'Rotate the figure and watch its trace change.',
        checkpointSuccess: 'Correct: a projection depends on shape, orientation, and direction.',
        geometryObject: 'Object + projection plane',
        realObject: 'Shadow of a mug',
        metaphors: ['Profile photo: a 3D person becomes a 2D image.', 'Chair shadow: it is not the chair, but it reveals the outline.', 'Mountain map: it flattens something with height so you can read it.']
      },
      compact: {
        summaryIdea: 'Rolled-up dimension = freedom hidden by scale.',
        example: 'A hose looks like a line from far away, but up close you can go around it.',
        notMeaning: 'It is not a magical tunnel visible in the air.',
        checkpointQuestion: 'Can you create a helix?',
        checkpointAction: 'Combine moving forward with going around the tube.',
        checkpointSuccess: 'Perfect: one long freedom and one circular freedom can exist together.',
        geometryObject: 'Tube + point',
        realObject: 'Hose and ant',
        metaphors: ['Headphone cable: from far away it looks like a line; up close it has thickness.', 'Mountain road: you move forward and turn at the same time.', 'Screw thread: it combines forward motion and circular turn.']
      },
      'touch-lab': {
        summaryIdea: 'A real cut appears only if there is geometric contact.',
        example: 'A knife does not cut fruit if it has not touched it yet.',
        notMeaning: 'Being close is not enough: it must intersect.',
        checkpointQuestion: 'Is there real contact, or only nearness?',
        checkpointAction: 'Move the plane until the calculated section appears.',
        checkpointSuccess: 'Exactly: the section appears when plane and shape share points.',
        geometryObject: 'Mesh + plane',
        realObject: 'Knife and fruit',
        metaphors: ['Cutting cheese: the mark appears only where the knife passes.', 'Paper and scissors: no touch, no cut.', 'Saw and wood: the cut line is real contact, not shadow.']
      },
      'free-lab': {
        summaryIdea: 'Lab = compare shape, point, slice, and shadow without mixing them.',
        example: 'Like a science table with separate tools.',
        notMeaning: 'Not every glowing trace is the same phenomenon.',
        checkpointQuestion: 'Can you distinguish slice from shadow?',
        checkpointAction: 'Switch between Slice, Shadow, and Compare, then read the result.',
        checkpointSuccess: 'Good: slice happens inside; shadow is a projected trace outside.',
        geometryObject: 'Shape + tools',
        realObject: 'Experiment table',
        metaphors: ['Toolbox: each tool does one different job.', 'Kitchen: cutting, weighing, and heating are not the same action.', 'Workshop: measuring a piece is not cutting it.']
      },
      'string-brane': {
        summaryIdea: 'Strings and branes = extended objects in theoretical models.',
        example: 'A string vibrates; a sheet ripples.',
        notMeaning: 'They are not everyday objects directly observed.',
        checkpointQuestion: 'Do you see the difference between line and surface?',
        checkpointAction: 'Compare the vibrating string with the membrane.',
        checkpointSuccess: 'Correct: a brane extends the idea of object beyond a point.',
        geometryObject: 'String + membrane',
        realObject: 'Guitar and bed sheet',
        metaphors: ['Guitar string: a vibrating line.', 'Drum skin: a vibrating surface.', 'Cloth in the wind: a surface can ripple and deform.']
      },
      'rigor-lab': {
        summaryIdea: 'Rigor = knowing whether something is observed, modeled, or metaphorical.',
        example: 'A real photo is not the same as an architectural plan.',
        notMeaning: 'Being useful as a metaphor does not make it proof.',
        checkpointQuestion: 'Can you classify the sentence correctly?',
        checkpointAction: 'Read each card and separate evidence from analogy.',
        checkpointSuccess: 'Good: scientific clarity depends on not mixing levels.',
        geometryObject: 'Rigor labels',
        realObject: 'Photo, map, and model',
        metaphors: ['Menu and food: the menu describes, but it does not feed you.', 'Map and territory: the map helps, but it is not the city.', 'Scale model and building: they resemble each other, but are not the same.']
      },
      eleven: {
        summaryIdea: '11D = theoretical framework, not eleven magical worlds.',
        example: 'A metro map simplifies connections you cannot see at once.',
        notMeaning: 'It does not mean eleven secret rooms in the universe.',
        checkpointQuestion: 'Can you say what is intuition and what is model?',
        checkpointAction: 'Read the golden rule and the scientific debrief.',
        checkpointSuccess: 'Perfect: the app teaches visual intuition, not experimental proof.',
        geometryObject: '1–11 summary',
        realObject: 'Metro map',
        metaphors: ['Complex recipe: many parameters describe one result.', 'Control panel: several knobs affect the system.', 'Technical map: it is not the machine, but it explains connections.']
      }
    }
  }
};

export const coreInsights: Record<Language, string[]> = {
  es: [
    'Una dimensión es una libertad de cambio o descripción.',
    'Un mundo inferior puede ver solo cortes de una estructura superior.',
    'Una proyección conserva pistas, pero pierde dimensiones.',
    'Las dimensiones extra son herramientas teóricas, no portales mágicos.'
  ],
  en: [
    'A dimension is a freedom of change or description.',
    'A lower-dimensional world may only see slices of a higher structure.',
    'A projection keeps clues, but loses dimensions.',
    'Extra dimensions are theoretical tools, not magical portals.'
  ]
};

export const tagCopyByLanguage: Record<Language, Record<ScientificTag, string>> = {
  es: {
    observado: 'Observado',
    modelo: 'Modelo teórico',
    hipotesis: 'Hipótesis',
    metafora: 'Metáfora visual',
    especulacion: 'Especulación'
  },
  en: {
    observado: 'Observed',
    modelo: 'Theoretical model',
    hipotesis: 'Hypothesis',
    metafora: 'Visual metaphor',
    especulacion: 'Speculation'
  }
};

export const stageCopyByLanguage = {
  es: {
    base: 'Base intuitiva',
    perception: 'Cortes y sombras',
    hidden: 'Lo escondido por escala',
    theory: 'Modelo teórico',
    lab: 'Laboratorio táctil',
    rigor: 'Rigor científico'
  },
  en: {
    base: 'Intuitive base',
    perception: 'Slices and shadows',
    hidden: 'Hidden by scale',
    theory: 'Theoretical model',
    lab: 'Tactile lab',
    rigor: 'Scientific rigor'
  }
} as const;

export type I18nContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const I18nContext = createContext<I18nContextValue>({
  language: 'es',
  setLanguage: () => undefined
});

export const I18nProvider = I18nContext.Provider;

export function useLanguage() {
  const value = useContext(I18nContext);
  return {
    ...value,
    t: ui[value.language],
    tagCopy: tagCopyByLanguage[value.language],
    stageCopy: stageCopyByLanguage[value.language],
    coreInsights: coreInsights[value.language]
  };
}
