import type { Language } from '../i18n';

export const chapters = [
  { id: 'space', lessons: ['point-line', 'plane', 'space'], color: '#81dae8', icon: 'space',
    title: {es:'Nuestro espacio',en:'Our space'}, range:{es:'0D · 1D · 2D · 3D',en:'0D · 1D · 2D · 3D'},
    description:{es:'De un punto a un mundo con volumen. Descubre qué significa tener una dimensión.',en:'From a point to a world with volume. Discover what it means to have a dimension.'}},
  { id: 'perception', lessons: ['flatland', 'shadows'], color: '#b5a7f2', icon: 'slice',
    title:{es:'Lo que no vemos',en:'What we cannot see'}, range:{es:'Cortes y proyecciones',en:'Slices and projections'},
    description:{es:'Aprende cómo una figura puede dejar huellas en un espacio de menos dimensiones.',en:'Learn how a shape can leave traces in a lower-dimensional space.'}},
  { id: 'time', lessons: ['time'], color: '#e8b982', icon: 'time',
    title:{es:'Espacio y tiempo',en:'Space and time'}, range:{es:'Relatividad · 3+1',en:'Relativity · 3+1'},
    description:{es:'El universo de los eventos: tres coordenadas espaciales y una temporal.',en:'The universe of events: three spatial coordinates and one time coordinate.'}},
  { id: 'extra', lessons: ['compact', 'beyond-4d', 'string-brane', 'eleven'], color: '#99d0b1', icon: 'extra',
    title:{es:'Dimensiones extra',en:'Extra dimensions'}, range:{es:'Espacios matemáticos · 10D · 11D',en:'Mathematical spaces · 10D · 11D'},
    description:{es:'Explora geometrías superiores y modelos físicos, sin confundir hipótesis con hechos.',en:'Explore higher-dimensional geometry and physical models without confusing hypotheses with facts.'}},
  { id: 'rigor', lessons: ['rigor-lab', 'scientific-integrity'], color: '#f0a9a0', icon: 'rigor',
    title:{es:'¿Qué sabemos?',en:'What do we know?'}, range:{es:'Evidencia y límites',en:'Evidence and limits'},
    description:{es:'Distingue lo demostrado, lo modelado y lo que todavía estamos intentando descubrir.',en:'Distinguish what we have established, what we model, and what remains to be discovered.'}}
] as const;

export const lessonIds: string[] = chapters.flatMap(c=>Array.from(c.lessons));
export const labIds = ['touch-lab','free-lab','custom-lab'] as const;
export type Area = 'home'|'learn'|'lab'|'library';
export type Route = {language:Language; area:Area; lesson?:string};
export const key = 'dimensium.museum.v3';
export function getHref(language:Language, area:Area, lesson?:string) {
  return '#/' + language + (area==='home'?'': '/'+area) + (lesson?'/'+lesson:'');
}
export function parseRoute(hash:string, language:Language='es'):Route {
  const match=hash.match(/^#\/(es|en)(?:\/(learn|lab|library)(?:\/([a-z0-9-]+))?)?\/?$/);
  if(!match) return {language,area:'home'};
  const lang=match[1] as Language, area=(match[2]||'home') as Area, lesson=match[3];
  if(area==='learn') return {language:lang,area,lesson:lessonIds.includes(lesson??'')?lesson:lessonIds[0]};
  if(area==='lab') return {language:lang,area,lesson:labIds.includes(lesson as typeof labIds[number])?lesson:'touch-lab'};
  return {language:lang,area};
}
export function getChapter(sceneId:string) {return chapters.find(c=>(c.lessons as readonly string[]).includes(sceneId));}

export const titleById:Record<string,Record<Language,string>>={
  'point-line':{es:'Del punto a la línea',en:'From point to line'},
  plane:{es:'El plano y dos coordenadas',en:'A plane and two coordinates'},
  space:{es:'El espacio tridimensional',en:'Three-dimensional space'},
  flatland:{es:'La esfera y el mundo plano',en:'The sphere and the flat world'},
  shadows:{es:'Sombras y teseractos',en:'Shadows and tesseracts'},
  time:{es:'El tiempo y los eventos',en:'Time and events'},
  compact:{es:'Dimensiones compactas',en:'Compact dimensions'},
  'beyond-4d':{es:'Pensar más allá de 4D',en:'Thinking beyond 4D'},
  'string-brane':{es:'Cuerdas y branas',en:'Strings and branes'},
  eleven:{es:'Diez y once dimensiones',en:'Ten and eleven dimensions'},
  'rigor-lab':{es:'Un laboratorio de evidencia',en:'An evidence laboratory'},
  'scientific-integrity':{es:'Qué sabemos y qué no',en:'What we know and what we do not'},
  'touch-lab':{es:'Explorador de formas',en:'Shape explorer'},
  'free-lab':{es:'Laboratorio avanzado',en:'Advanced laboratory'},
  'custom-lab':{es:'Taller de formas',en:'Shape workshop'}
};

type Quiz = {question:string; choices:readonly string[]; answer:number; feedback:string; hint:string};
export const checks:Record<string,Record<Language,Quiz>>={
  'point-line':{
    es:{question:'¿Cuántas coordenadas independientes necesitas para localizar un punto sobre una línea?',choices:['Ninguna','Una','Dos'],answer:1,feedback:'¡Exacto! Una posición sobre la línea se describe con un único número, x.',hint:'La cuenta solo puede desplazarse a lo largo de la línea. ¿Cuántos números describen esa posición?'},
    en:{question:'How many independent coordinates locate a point on a line?',choices:['None','One','Two'],answer:1,feedback:'Exactly! A position on the line is described by one number, x.',hint:'The bead can only move along the line. How many numbers describe its position?'}
  },
  plane:{
    es:{question:'¿Qué necesitas para localizar una ficha sobre una mesa plana?',choices:['Una coordenada','Dos coordenadas independientes','Tres coordenadas independientes'],answer:1,feedback:'Dos coordenadas, por ejemplo x e y, bastan para un plano.',hint:'Piensa en el desplazamiento horizontal y vertical sobre la superficie.'},
    en:{question:'What do you need to locate a counter on a flat table?',choices:['One coordinate','Two independent coordinates','Three independent coordinates'],answer:1,feedback:'Two coordinates, such as x and y, are enough for a plane.',hint:'Think of horizontal and vertical movement across the surface.'}
  },
  space:{
    es:{question:'¿Cuántas coordenadas espaciales describen un punto dentro de una caja?',choices:['Dos','Cuatro','Tres'],answer:2,feedback:'En el espacio tridimensional usamos x, y y z.',hint:'Además de ancho y alto, la caja tiene profundidad.'},
    en:{question:'How many spatial coordinates describe a point inside a box?',choices:['Two','Four','Three'],answer:2,feedback:'In three-dimensional space we use x, y and z.',hint:'Besides width and height, the box has depth.'}
  },
  flatland:{
    es:{question:'¿En qué momento es mayor la sección circular de la esfera?',choices:['Cuando apenas toca el plano','Cuando el centro de la esfera está en el plano','Cuando la esfera está fuera del plano'],answer:1,feedback:'¡Correcto! En el centro, el radio del disco coincide con el de la esfera.',hint:'Desplaza la esfera hasta que su centro coincida con la línea del plano y observa el radio.'},
    en:{question:'When is the circular cross-section of the sphere largest?',choices:['When it just touches the plane','When the sphere’s centre is in the plane','When the sphere is outside the plane'],answer:1,feedback:'Correct! At the centre, the disk radius equals the sphere radius.',hint:'Move the sphere until its centre meets the plane, and watch the radius.'}
  },
  shadows:{
    es:{question:'¿La proyección 3D de un teseracto demuestra la existencia de una cuarta dimensión espacial física?',choices:['No, representa un objeto matemático','Sí, es una fotografía de esa dimensión','Sí, es espacio-tiempo'],answer:0,feedback:'Una proyección permite estudiar la geometría 4D, no probar que exista físicamente.',hint:'Diferencia entre una representación matemática y una observación experimental.'},
    en:{question:'Does a 3D tesseract projection prove a physical fourth spatial dimension exists?',choices:['No, it represents a mathematical object','Yes, it is a photograph of that dimension','Yes, it is spacetime'],answer:0,feedback:'A projection lets us study 4D geometry, not prove it exists physically.',hint:'Distinguish a mathematical representation from an experimental observation.'}
  },
  time:{
    es:{question:'En espacio-tiempo, ¿qué diferencia al tiempo de una cuarta dirección espacial?',choices:['No hay diferencia','El tiempo solo se añade en la teoría de cuerdas','La coordenada temporal tiene un papel distinto en la geometría física'],answer:2,feedback:'El espacio-tiempo usa 3 coordenadas espaciales y 1 temporal; no es un espacio euclídeo de cuatro direcciones espaciales.',hint:'Un evento requiere tanto un lugar como un instante, y la relatividad no trata el tiempo como otra dirección espacial ordinaria.'},
    en:{question:'In spacetime, what distinguishes time from a fourth spatial direction?',choices:['Nothing','Time is only added in string theory','The time coordinate plays a different role in physical geometry'],answer:2,feedback:'Spacetime uses 3 spatial coordinates and 1 time coordinate; it is not Euclidean four-dimensional space.',hint:'An event needs a place and an instant, and relativity does not treat time as another ordinary spatial direction.'}
  },
  compact:{
    es:{question:'¿Qué ilustra la manguera vista desde lejos?',choices:['Que las dimensiones extra están demostradas','Que una dirección muy pequeña puede pasar inadvertida a gran escala','Que el tiempo tiene forma circular'],answer:1,feedback:'La escala puede ocultar una dirección en un modelo geométrico. No es prueba de dimensiones físicas extra.',hint:'Piensa en una hormiga que puede rodear la manguera aunque desde lejos parezca una línea.'},
    en:{question:'What does the hose seen from far away illustrate?',choices:['That extra dimensions are proven','That a very small direction can be hidden at large scales','That time is circular'],answer:1,feedback:'Scale can hide a direction in a geometric model. This does not prove extra physical dimensions.',hint:'Think of an ant walking around the hose, even if it looks like a line from far away.'}
  },
  'beyond-4d':{
    es:{question:'¿Un mapa de futuros posibles es necesariamente una quinta dimensión física?',choices:['Sí, siempre','No; es una analogía o un espacio de parámetros, según el modelo','Sí, si representa muchas posibilidades'],answer:1,feedback:'Una dimensión matemática cuenta coordenadas independientes. No hay una definición universal de 5D como futuros alternativos.',hint:'Un espacio de posibilidades puede tener dimensiones matemáticas sin que sean direcciones físicas.'},
    en:{question:'Is a map of possible futures necessarily a fifth physical dimension?',choices:['Yes, always','No; it is an analogy or parameter space, depending on the model','Yes, if it represents many possibilities'],answer:1,feedback:'Mathematical dimension counts independent coordinates. There is no universal definition of 5D as alternate futures.',hint:'A space of possibilities may have mathematical dimensions without being physical directions.'}
  },
  'string-brane':{
    es:{question:'¿Qué afirma la teoría de cuerdas en algunas de sus formulaciones?',choices:['Que los electrones son cuerdas de guitarra observadas','Que hemos visitado branas','Que objetos extendidos y sus modos serían fundamentales dentro del modelo'],answer:2,feedback:'Es una propuesta teórica. La cuerda musical es una metáfora, no una prueba física.',hint:'La animación es una analogía de modos vibratorios, no una observación de partículas.'},
    en:{question:'What do some formulations of string theory propose?',choices:['Electrons are observed guitar strings','We have visited branes','Extended objects and their modes would be fundamental within the model'],answer:2,feedback:'It is a theoretical proposal. A musical string is a metaphor, not physical proof.',hint:'The animation is an analogy for vibrational modes, not an observation of particles.'}
  },
  eleven:{
    es:{question:'¿Qué significa 11D en teoría M?',choices:['Once dimensiones del espacio-tiempo en ese modelo, no once mundos demostrados','Once universos paralelos observados','Once dimensiones espaciales más el tiempo'],answer:0,feedback:'La formulación de teoría M utiliza once dimensiones de espacio-tiempo (10 espaciales y 1 temporal). Su aplicación física no está confirmada.',hint:'Recuerda que en el recuento de dimensiones de espacio-tiempo también se incluye el tiempo.'},
    en:{question:'What does 11D mean in M-theory?',choices:['Eleven spacetime dimensions in that model, not eleven proven worlds','Eleven observed parallel universes','Eleven spatial dimensions plus time'],answer:0,feedback:'M-theory uses eleven spacetime dimensions (10 spatial and 1 temporal). Its physical applicability is unconfirmed.',hint:'Remember that the spacetime dimension count includes time.'}
  },
  'rigor-lab':{
    es:{question:'¿Cómo clasificarías una dimensión extra compactificada?',choices:['Hecho observado','Hipótesis o estructura de un modelo sin confirmar','Película del universo real'],answer:1,feedback:'Es una posibilidad de ciertos modelos teóricos; necesitamos evidencia experimental.',hint:'Que un modelo pueda describir algo no significa que se haya observado.'},
    en:{question:'How would you classify a compactified extra dimension?',choices:['Observed fact','Hypothesis or structure in an unconfirmed model','Film of the real universe'],answer:1,feedback:'It is a possibility within certain theoretical models; experimental evidence is needed.',hint:'A model describing something does not mean it has been observed.'}
  },
  'scientific-integrity':{
    es:{question:'¿Qué conclusión podemos defender después de recorrer Dimensium?',choices:['Las dimensiones extra existen sin duda','Los gráficos son pruebas experimentales','Entendemos geometrías y modelos, y sabemos distinguir sus límites de la evidencia'],answer:2,feedback:'Esa es la idea: comprender mejor sin confundir una metáfora, una predicción y una prueba.',hint:'La aplicación muestra modelos y analogías, no experimentos de detección de dimensiones extra.'},
    en:{question:'Which conclusion can we defend after exploring Dimensium?',choices:['Extra dimensions definitely exist','Graphics are experimental proof','We understand geometries and models, and distinguish their limits from evidence'],answer:2,feedback:'That is the aim: to understand without confusing a metaphor, a prediction and evidence.',hint:'The app shows models and analogies, not experiments that detect extra dimensions.'}
  }
};

export const copy = {
 es:{
  home:'Inicio',learn:'Aprender',lab:'Laboratorio',library:'Biblioteca',language:'Idioma',skip:'Saltar al contenido',
  heroEyebrow:'Museo interactivo de las dimensiones',heroTitle:'Más allá de lo que vemos.',heroBody:'Del punto al espacio-tiempo: explora las dimensiones con tus propias manos. Sin conocimientos previos, con experimentos sencillos y explicaciones honestas.',
  start:'Empezar el viaje',resume:'Continuar mi viaje',free:'Explorar el laboratorio',heroNote:'No necesitas fórmulas ni conocimientos previos.',heroExhibit:'Exploración inicial',heroCaption:'Elige una forma. ¿Cuántas coordenadas independientes necesita?',heroAria:'Elige el portal o una dimensión geométrica',heroDim:['Punto','Línea','Plano','Cubo'],heroDesc:['Un punto aislado no tiene extensión interna.','Una línea requiere una coordenada, x.','Un plano requiere dos coordenadas, x e y.','Un volumen requiere tres coordenadas, x, y y z.'],
  portalBadge:'Logo 3D',portalTab:'Portal',portalLabel:'Logo interactivo de Dimensium',portalHint:'Mueve o arrastra el logo',portalKeyboard:'Usa las flechas para inclinar el logo. Pulsa Inicio para centrarlo.',portalReset:'Centrar',portalPause:'Pausar animación',portalPlay:'Reproducir animación',portalDesc:'Un portal simbólico, no un modelo físico. Explora las formas 0D a 3D.',
  journey:'El recorrido',journeyTitle:'Cinco capítulos. Una gran pregunta.',journeyBody:'Avanza en orden o ve directamente a lo que te intriga. Las lecciones guardan tu progreso en este navegador.',chapter:'Capítulo',lessons:'lecciones',checked:'comprobadas',learned:'Conceptos comprobados',local:'Tu progreso se guarda aquí, sin cuenta.',first:'Empieza por aquí',
  yourPath:'Tu recorrido',menu:'Ver capítulos y lecciones',hideMenu:'Ocultar recorrido',check:'Comprueba lo que has entendido',correct:'Respuesta correcta',tryAgain:'Prueba otra vez',checkedAlready:'Ya comprobaste este concepto.',next:'Siguiente lección',prev:'Anterior',finish:'Volver al recorrido',progress:'Progreso',sceneLoading:'Preparando el experimento…',
  labTitle:'Un espacio para experimentar.',labDescription:'Prueba las herramientas visuales sin seguir un orden. Elige un laboratorio; podrás volver al recorrido cuando quieras.',shapeDesc:'Gira y manipula formas para explorar cortes y proyecciones.',advancedDesc:'Combina herramientas, cambia la escala y examina distintas representaciones.',customDesc:'Dibuja tus propias figuras y explóralas en seis planos, hasta 4D.',workshopEyebrow:'Laboratorio · Taller libre 0D–4D',workshopTitle:'Imagina una figura. Dale dimensiones.',backLearn:'Volver a aprender',
  libraryTitle:'Biblioteca de Dimensium',libraryDescription:'Consulta ideas clave, explicaciones de los límites científicos y fuentes para seguir aprendiendo. Sin interrumpir una lección.',terms:'Glosario esencial',sources:'Fuentes científicas',summary:'Resumen del viaje',openLesson:'Abrir lección',rigor:'La ciencia y sus límites',teacher:'Para aprender o enseñar',teacherBody:'Formula una pregunta, deja que la persona explore, pide una predicción y contrástala con el resultado. Una buena analogía explica algo y deja claro lo que no demuestra.',
  footer:'Dimensium · Aprendizaje visual de la física',conceptual:'Las visualizaciones son modelos y analogías, no pruebas de dimensiones físicas extra.',preview:'Dimensium 3.1',knowledge:'Idea clave',doNow:'Prueba esto',watch:'Fíjate en',depth:'Profundizar',readMore:'Leer la explicación completa',example:'Ejemplo cotidiano',steps:'Pasos del experimento',limit:'Límite científico',details:'Controles y detalles adicionales',learnBefore:'Antes de comenzar',visual:'Experimento interactivo',error:'El experimento no pudo iniciarse.',fallback:'Puedes seguir la explicación y la comprobación incluso sin gráficos 3D.',retry:'Reintentar experimento'
 },
 en:{
  home:'Home',learn:'Learn',lab:'Laboratory',library:'Library',language:'Language',skip:'Skip to content',
  heroEyebrow:'Interactive museum of dimensions',heroTitle:'Beyond what we see.',heroBody:'From a point to spacetime: explore dimensions with your own hands. No prior knowledge, just simple experiments and honest explanations.',
  start:'Start the journey',resume:'Continue my journey',free:'Explore the laboratory',heroNote:'No formulas or prior knowledge required.',heroExhibit:'First exploration',heroCaption:'Choose a shape. How many independent coordinates does it need?',heroAria:'Choose the portal or a geometric dimension',heroDim:['Point','Line','Plane','Cube'],heroDesc:['An isolated point has no internal extent.','A line needs one coordinate, x.','A plane needs two coordinates, x and y.','A volume needs three coordinates, x, y and z.'],
  portalBadge:'3D logo',portalTab:'Portal',portalLabel:'Interactive Dimensium logo',portalHint:'Move or drag the logo',portalKeyboard:'Use the arrow keys to tilt the logo. Press Home to center it.',portalReset:'Center',portalPause:'Pause animation',portalPlay:'Play animation',portalDesc:'A symbolic gateway, not a physical model. Explore the 0D to 3D shapes.',
  journey:'The journey',journeyTitle:'Five chapters. One big question.',journeyBody:'Follow the sequence or jump straight to what fascinates you. Lessons save your progress in this browser.',chapter:'Chapter',lessons:'lessons',checked:'checked',learned:'Concepts checked',local:'Progress is stored here, without an account.',first:'Start here',
  yourPath:'Your journey',menu:'Show chapters and lessons',hideMenu:'Hide journey',check:'Check what you understood',correct:'Correct answer',tryAgain:'Try again',checkedAlready:'You already checked this concept.',next:'Next lesson',prev:'Previous',finish:'Back to journey',progress:'Progress',sceneLoading:'Preparing the experiment…',
  labTitle:'A space to experiment.',labDescription:'Try the visual tools in any order. Choose a laboratory; return to the journey whenever you want.',shapeDesc:'Rotate and manipulate shapes to explore slices and projections.',advancedDesc:'Combine tools, change scale and examine different representations.',customDesc:'Draw your own shapes and explore them on six planes, up to 4D.',workshopEyebrow:'Laboratory · Free workshop 0D–4D',workshopTitle:'Imagine a shape. Give it dimensions.',backLearn:'Return to learning',
  libraryTitle:'Dimensium library',libraryDescription:'Find essential ideas, scientific limitations and sources to keep learning, without interrupting a lesson.',terms:'Essential glossary',sources:'Scientific sources',summary:'Journey recap',openLesson:'Open lesson',rigor:'Science and its limits',teacher:'For learners and teachers',teacherBody:'Ask a question, let the learner explore, ask for a prediction and compare it with the result. A good analogy explains something and clarifies what it does not prove.',
  footer:'Dimensium · Visual physics learning',conceptual:'Visualizations are models and analogies, not evidence of physical extra dimensions.',preview:'Dimensium 3.1',knowledge:'Key idea',doNow:'Try this',watch:'Notice',depth:'Go deeper',readMore:'Read the full explanation',example:'Everyday example',steps:'Experiment steps',limit:'Scientific limit',details:'Additional controls and details',learnBefore:'Before starting',visual:'Interactive experiment',error:'The experiment could not start.',fallback:'You can continue reading and checking the concept even without 3D graphics.',retry:'Retry experiment'
 }
} as const;
