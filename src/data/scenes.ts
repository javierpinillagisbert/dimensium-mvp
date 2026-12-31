import type { SceneMeta } from '../types/scene';
import type { Language } from '../i18n';

const scenesEs: SceneMeta[] = [
  {
    id: 'welcome',
    kicker: 'Dimensium v2.7',
    title: 'Todo lo que ves puede ser solo una sombra',
    tag: 'metafora',
    stage: 'base',
    lesson: 'Un viaje simple: primero una cosa cotidiana, luego una interacción visual y al final una idea clara.',
    mission: 'Inicia el viaje y sigue la escalera: libertad, superficie, volumen, tiempo, cortes, proyecciones y modelos.',
    takeaway: 'La app no enseña memorizando: enseña cambiando la intuición visual paso a paso.',
    bigIdea: 'Primero entenderás qué significa una dimensión. Después entenderás por qué una dimensión extra puede ser imaginable aunque no sea visible.',
    plainExplanation: 'No necesitas física ni matemáticas. Piensa en vías de tren, mesas, cajas, sombras, rodajas de naranja y mangueras. Cada sala parte de algo que ya conoces.',
    watchFor: 'Fíjate siempre en una pregunta: ¿qué libertad nueva aparece aquí?',
    interactionSteps: ['Empieza por la Sala 1', 'Toca antes de leer demasiado', 'Usa el mapa solo cuando quieras volver a comparar'],
    analogy: 'Como aprender con objetos sobre una mesa: primero miras, luego tocas y después le pones nombre a lo que acabas de entender.'
  },
  {
    id: 'point-line', kicker: 'Sala 1 · Libertad 1', title: 'Acabas de crear una dimensión', tag: 'metafora', stage: 'base',
    lesson: 'Una dimensión geométrica cuenta las coordenadas independientes necesarias para describir una posición.',
    mission: 'Arrastra el punto como si fuera un tren: solo puede avanzar o retroceder por su vía.',
    takeaway: 'Una dimensión puede entenderse como una nueva libertad de cambio.',
    bigIdea: 'Sin dirección no hay movimiento. Cuando aparece una dirección, aparece una dimensión.',
    plainExplanation: 'Imagina una cuenta metida en un alambre. No puede ir hacia arriba ni hacia los lados: solo se desliza por el alambre.',
    watchFor: 'Observa que el punto no se mueve hasta que la línea aparece. La línea no es decoración: es la libertad nueva.',
    interactionSteps: ['Toca el punto', 'Espera a que aparezca la línea', 'Arrastra el punto solo por la línea'],
    analogy: 'Una vía de tren: el tren no elige cualquier camino, solo avanza o retrocede por una dirección.'
  },
  {
    id: 'plane', kicker: 'Sala 2 · Libertad 2', title: 'La línea se abre en plano', tag: 'metafora', stage: 'base',
    lesson: 'Una segunda dimensión no elimina la primera: la amplía.',
    mission: 'Mueve el punto como una ficha sobre una mesa: ahora puede ir de lado y también subir o bajar sobre la superficie.',
    takeaway: 'Añadir una dimensión añade posibilidades sin borrar las anteriores.',
    bigIdea: 'La segunda dimensión permite moverse en dos direcciones independientes.',
    plainExplanation: 'Una ficha sobre una mesa tiene más libertad que una cuenta en un alambre: puede moverse por toda la superficie.',
    watchFor: 'Compara la sensación: en una línea todo es estrecho; en el plano ya hay superficie.',
    interactionSteps: ['Haz clic o toca el plano', 'Arrastra el punto en diagonal', 'Vuelve a imaginar cómo sería si solo existiera la línea'],
    analogy: 'Pasar de una cuerda a una mesa: en la cuerda solo avanzas; en la mesa puedes elegir muchas rutas.'
  },
  {
    id: 'space', kicker: 'Sala 3 · Libertad 3', title: 'La jaula de tres ejes', tag: 'observado', stage: 'base',
    lesson: 'Nuestra intuición cotidiana está entrenada en ancho, alto y profundidad.',
    mission: 'Gira el cubo como si fuera una caja en tus manos y busca ancho, alto y fondo.',
    takeaway: 'Nuestra intuición espacial funciona muy bien en 3D, pero eso no la hace universal.',
    bigIdea: 'El espacio cotidiano tiene volumen porque añade profundidad al plano.',
    plainExplanation: 'Una foto de una caja es plana. La caja real tiene hueco, fondo y volumen: puedes meter algo dentro.',
    watchFor: 'Al girarlo, verás que la profundidad no se ve igual desde todos los ángulos: depende de la perspectiva.',
    interactionSteps: ['Arrastra el cubo', 'Mueve el slider de rotación', 'Identifica ancho, alto y profundidad'],
    analogy: 'Una caja de zapatos: no es solo su dibujo frontal, también tiene interior y profundidad.'
  },
  {
    id: 'time', kicker: 'Sala 4 · Historia', title: 'El tiempo no es solo un reloj', tag: 'modelo', stage: 'base',
    lesson: 'Un objeto no solo está en el espacio: también tiene historia, trayectoria y duración.',
    mission: 'Mueve el tiempo como si pasaras las fotos de una película y luego activa la trayectoria completa.',
    takeaway: 'El movimiento puede verse como una trayectoria cuando apilamos instantes.',
    bigIdea: 'El tiempo permite describir no solo dónde está algo, sino cuándo está ahí.',
    plainExplanation: 'Una foto congela un momento. Un vídeo une muchos momentos. La trayectoria es como ver todas esas posiciones juntas.',
    watchFor: 'Al activar la trayectoria, deja de pensar en “un punto moviéndose” y mira la historia entera como una forma.',
    interactionSteps: ['Mueve el slider de tiempo', 'Activa “Ver trayectoria completa”', 'Compara instante frente a historia completa'],
    analogy: 'Las fotos en ráfaga del móvil: una sola foto es un instante; la ráfaga completa cuenta el movimiento.'
  },
  {
    id: 'beyond-4d', kicker: 'Sala 5 · Más allá de 4D', title: 'De la quinta a la undécima: capas de intuición', tag: 'modelo', stage: 'theory',
    lesson: 'A partir de la quinta dimensión, la app no vende certezas: construye capas pedagógicas para imaginar más grados de libertad con rigor.',
    mission: 'Sube la escalera: foto, vídeo, caminos posibles, mapa de caminos, reglas, geometría escondida y 11D.',
    takeaway: 'Más allá de 4D, entender no es visualizar literalmente: es usar analogías honestas y modelos matemáticos.',
    bigIdea: 'La intuición humana termina pronto. A partir de ahí, necesitamos mapas mentales, ejemplos cotidianos y etiquetas de rigor.',
    plainExplanation: 'Primero entiendes una foto y un vídeo. Después imaginas varias historias posibles, mapas de posibilidades, reglas internas y geometrías enrolladas.',
    watchFor: 'No leas estas capas como “lugares” visitables. Son ayudas visuales para pensar en grados de libertad y modelos teóricos.',
    interactionSteps: ['Elige una capa', 'Lee el ejemplo cotidiano', 'Mira qué NO significa', 'Avanza hasta el límite de la intuición humana'],
    analogy: 'Como aprender un idioma nuevo: primero palabras concretas, luego frases, luego reglas, y finalmente estructuras que ya no se traducen palabra por palabra.'
  },
  {
    id: 'flatland', kicker: 'Sala 6 · Cortes', title: 'Flatland: el círculo que no era círculo', tag: 'metafora', stage: 'perception',
    lesson: 'Un ser limitado a dos dimensiones solo vería cortes de un objeto tridimensional.',
    mission: 'Haz pasar la esfera por el plano y piensa en una rodaja de naranja que aparece, crece y desaparece.',
    takeaway: 'Un mundo de menos dimensiones puede percibir solo cortes de algo superior.',
    bigIdea: 'Lo que ves puede ser solo un corte de algo más grande.',
    plainExplanation: 'La esfera es 3D, pero si atraviesa un mundo plano, sus habitantes solo ven un círculo que aparece, crece y desaparece.',
    watchFor: 'El círculo cambia, pero no porque sea un círculo raro: cambia porque es una sección de una esfera.',
    interactionSteps: ['Mueve el slider de la esfera', 'Observa cómo cambia el círculo', 'Recuerda: Flatland no ve la esfera completa'],
    analogy: 'Una naranja cortada: la rodaja es plana y redonda, pero la naranja completa es una esfera con volumen.'
  },
  {
    id: 'shadows', kicker: 'Sala 7 · Proyecciones', title: 'Sombras imposibles', tag: 'metafora', stage: 'perception',
    lesson: 'No vemos directamente dimensiones superiores, pero podemos estudiar sus proyecciones.',
    mission: 'Mira la sombra como mirarías la sombra de una taza: gira el objeto y observa cómo cambia la huella.',
    takeaway: 'Una proyección reduce dimensiones, pero conserva pistas del objeto original.',
    bigIdea: 'Una sombra tiene menos información que el objeto, pero no es información inútil.',
    plainExplanation: 'Una sombra no es el objeto completo. Es una pista plana. Si giras una taza, su sombra cambia aunque la taza sea la misma.',
    watchFor: 'El tesseracto parece extraño porque no estás viendo un objeto 4D directo: estás viendo una proyección 3D animada.',
    interactionSteps: ['Empieza con el cubo 3D', 'Cambia al tesseracto 4D', 'Arrastra la figura y observa cómo cambia la proyección'],
    analogy: 'La sombra de una taza en la mesa: no puedes beber de la sombra, pero sí te dice algo de la forma de la taza.'
  },
  {
    id: 'compact', kicker: 'Sala 8 · Escala', title: 'Dimensiones enrolladas', tag: 'hipotesis', stage: 'hidden',
    lesson: 'Una dimensión podría existir y aun así ser invisible a nuestra escala.',
    mission: 'Controla el punto como una hormiga sobre una manguera: avanza, rodea la manguera o combina ambas cosas.',
    takeaway: 'Una dimensión extra podría ocultarse por escala o geometría, no por magia.',
    bigIdea: 'Algo puede parecer 1D desde lejos y revelar más direcciones de cerca.',
    plainExplanation: 'Desde lejos, una manguera parece una línea. De cerca, una hormiga puede caminar hacia delante y también dar la vuelta alrededor del tubo.',
    watchFor: 'La clave no es que la dimensión esté “en otro sitio”, sino que puede estar enrollada o ser demasiado pequeña para verla.',
    interactionSteps: ['Mira la manguera desde lejos', 'Haz zoom', 'Arrastra horizontal para avanzar', 'Arrastra vertical/circular para rodear', 'Arrastra diagonal para ver una hélice'],
    analogy: 'Una manguera del jardín: para ti puede parecer una línea fina; para una hormiga es una superficie con una vuelta escondida.'
  },
  {
    id: 'string-brane', kicker: 'Sala 9 · Modelos', title: 'Cuerdas y branas', tag: 'modelo', stage: 'theory',
    lesson: 'Algunos modelos sustituyen la partícula-punto por objetos extendidos: cuerdas, membranas y branas.',
    mission: 'Toca la cuerda como si fuera una guitarra y observa cómo la vibración cambia el patrón visual.',
    takeaway: 'Algunos modelos trabajan con objetos extendidos, no solo con puntos.',
    bigIdea: 'En ciertos modelos, lo fundamental no sería un puntito, sino algo que se extiende y vibra.',
    plainExplanation: 'Una cuerda de guitarra no es un punto: tiene longitud y vibra. Una membrana de tambor tampoco es un punto: es una superficie que puede ondular.',
    watchFor: 'No lo interpretes como una prueba visual. Es una traducción intuitiva de un modelo matemático.',
    interactionSteps: ['Empieza en modo cuerda', 'Sube la energía visual', 'Cambia a brana y observa la diferencia'],
    analogy: 'Una guitarra y un tambor: la cuerda vibra como línea; la membrana vibra como superficie.'
  },
  {
    id: 'touch-lab', kicker: 'Sala 9 · Tacto', title: 'Laboratorio táctil de formas', tag: 'metafora', stage: 'lab',
    lesson: 'La intuición cambia cuando el usuario no solo mira una forma: la empuja, la gira y la hace responder.',
    mission: 'Mueve el plano como un cuchillo lento: solo aparece corte cuando toca de verdad la fruta/forma.',
    takeaway: 'Una sección real es la huella exacta donde un plano y una forma se tocan.',
    bigIdea: 'Tocar una forma ayuda a convertir una idea abstracta en experiencia física.',
    plainExplanation: 'Piensa en una fruta y un cuchillo. Si el cuchillo pasa cerca, no deja marca. Si toca, aparece la rodaja o la línea de corte.',
    watchFor: 'Fíjate en que el plano puede estar cerca de la forma sin cortarla. La huella solo aparece cuando hay contacto real.',
    interactionSteps: ['Cambia entre esfera, cubo y toro', 'Mueve la posición e inclinación del plano', 'Observa cuándo aparece o desaparece la sección real'],
    analogy: 'Cortar una manzana: la sección no aparece en el aire; aparece justo donde el cuchillo atraviesa la fruta.'
  },
  {
    id: 'free-lab', kicker: 'Sala 11 · Laboratorio', title: 'Ruta guiada de precisión', tag: 'metafora', stage: 'lab',
    lesson: 'El laboratorio funciona como una ruta clara y precisa: forma, punto, corte exacto, sombra limpia y comparación final.',
    mission: 'Ve paso a paso: primero mira el objeto, luego mueve un punto, después corta y al final compara con su sombra.',
    takeaway: 'La comprensión aumenta cuando puedes modificar la geometría y ver sus consecuencias al instante.',
    bigIdea: 'Cortar y proyectar son operaciones distintas: una sucede dentro del objeto, la otra crea una huella plana.',
    plainExplanation: 'Es como una mesa de experimentos: primero miras el objeto, luego lo mueves, luego lo cortas y por último miras la sombra que proyecta.',
    watchFor: 'Observa que el objeto, el plano y la sección comparten una única geometría: si no hay contacto real, no debe aparecer sección.',
    interactionSteps: ['Empieza en Forma', 'Prueba Punto', 'Pasa a Corte y arrastra el plano', 'Pasa a Sombra', 'Usa Comparar al final'],
    analogy: 'Una taza y su sombra: puedes tocar la taza, pero la sombra solo es su huella sobre la mesa.'
  },
  {
    id: 'rigor-lab', kicker: 'Sala 12 · Honestidad', title: 'Laboratorio de rigor', tag: 'observado', stage: 'rigor',
    lesson: 'Antes de hablar de 11 dimensiones, conviene separar observación, modelo, hipótesis y metáfora.',
    mission: 'Clasifica cada frase: observado, modelo teórico, hipótesis o metáfora visual.',
    takeaway: 'Una explicación puede ser visualmente potente y científicamente honesta a la vez.',
    bigIdea: 'Una buena app educativa debe impresionar sin confundir metáfora con evidencia.',
    plainExplanation: 'No todo tiene el mismo nivel de certeza. Hay cosas observadas, modelos útiles, hipótesis y ejemplos que solo sirven para entender.',
    watchFor: 'No todas las frases científicas tienen el mismo nivel de certeza.',
    interactionSteps: ['Lee una frase', 'Elige su etiqueta', 'Lee la explicación de feedback'],
    analogy: 'Como distinguir una foto real, un mapa, una suposición y un dibujo explicativo: todos ayudan, pero no significan lo mismo.'
  },
  {
    id: 'eleven', kicker: 'Sala 13 · Síntesis', title: 'Entonces… ¿qué son las 11 dimensiones?', tag: 'modelo', stage: 'theory',
    lesson: 'En ciertos modelos teóricos, las dimensiones extra son grados de libertad matemáticos, no portales mágicos.',
    mission: 'Lee el resumen como si fuera una traducción: de cajas, sombras y mangueras hacia la idea de 11 dimensiones.',
    takeaway: 'Las 11 dimensiones son una herramienta teórica, no una promesa visual literal.',
    bigIdea: 'Las 11 dimensiones no son 11 mundos visitables: son parte de un marco matemático para describir estructuras más profundas.',
    plainExplanation: 'Primero piensa en una habitación: ancho, alto y fondo. Luego añade el tiempo, como en un vídeo. Las dimensiones extra serían coordenadas matemáticas adicionales en ciertos modelos, no habitaciones secretas.',
    watchFor: 'La frase clave es “modelo teórico”. La app te ayuda a imaginar la idea, no a demostrarla.',
    interactionSteps: ['Lee el bloque 1–3, 4, 5–10 y 11', 'Cambia el debrief final', 'Abre el resumen si quieres repasar'],
    analogy: 'Un mapa de metro: no es la ciudad real, pero te ayuda a entender conexiones que no ves todas a la vez.'
  }
  ,
  {
    id: 'scientific-integrity', kicker: 'Sala 14 · Rigor final', title: 'Qué sabemos y qué no sabemos', tag: 'observado', stage: 'rigor',
    lesson: 'La app termina separando intuición visual, modelo matemático, hipótesis física y evidencia experimental.',
    mission: 'Lee el panel Sabemos / No sabemos y abre las preguntas críticas antes de presentar la idea a otra persona.',
    takeaway: 'Una explicación potente debe decir claramente qué es observable, qué es modelo y qué es solo metáfora.',
    bigIdea: 'Dimensium no prueba dimensiones extra: enseña a imaginarlas de forma honesta y rigurosa.',
    plainExplanation: 'Piensa en un mapa: puede ayudarte a entender una ciudad, pero no es la ciudad. Las visualizaciones de esta app son mapas mentales, no fotografías de la realidad.',
    watchFor: 'Fíjate en el semáforo de rigor: Observado, Modelo teórico, Hipótesis y Metáfora no significan lo mismo.',
    interactionSteps: ['Compara Sabemos y No sabemos', 'Abre las preguntas críticas', 'Consulta las fuentes sugeridas', 'Revisa si puedes explicarlo sin exagerar'],
    analogy: 'Como una etiqueta de medicamento: no basta con que funcione visualmente; también debe decir límites, advertencias y uso correcto.'
  }

];

const scenesEn: SceneMeta[] = [
  {
    id: 'welcome', kicker: 'Dimensium v2.7', title: 'Everything you see may be only a shadow', tag: 'metafora', stage: 'base',
    lesson: 'A simple journey: first a daily object, then one visual interaction, and finally one clear idea.',
    mission: 'Start the journey and follow the ladder: freedom, surface, volume, time, slices, projections, and models.',
    takeaway: 'The app does not teach by memorizing: it changes visual intuition step by step.',
    bigIdea: 'First you will understand what a dimension means. Then you will understand why an extra dimension can be imaginable even if it is not visible.',
    plainExplanation: 'You do not need physics or math. Think of railway tracks, tables, boxes, shadows, orange slices, and garden hoses. Each room starts from something you already know.',
    watchFor: 'Always watch for one question: what new freedom appears here?',
    interactionSteps: ['Start with Room 1', 'Touch before reading too much', 'Use the map only when you want to compare again'],
    analogy: 'Like learning with objects on a table: first you look, then you touch, then you name what you just understood.'
  },
  {
    id: 'point-line', kicker: 'Room 1 · Freedom 1', title: 'You just created a dimension', tag: 'metafora', stage: 'base',
    lesson: 'Geometric dimension counts the independent coordinates needed to describe a position.',
    mission: 'Drag the point like a train: it can only move forward or backward on its track.',
    takeaway: 'A dimension can be understood as a new freedom of change.',
    bigIdea: 'Without direction there is no movement. When a direction appears, a dimension appears.',
    plainExplanation: 'Imagine a bead on a wire. It cannot go up or sideways: it only slides along the wire.',
    watchFor: 'Notice that the point does not move until the line appears. The line is not decoration: it is the new freedom.',
    interactionSteps: ['Touch the point', 'Wait for the line to appear', 'Drag the point only along the line'],
    analogy: 'A railway track: the train does not choose any path, it only moves forward or backward along one direction.'
  },
  {
    id: 'plane', kicker: 'Room 2 · Freedom 2', title: 'The line opens into a plane', tag: 'metafora', stage: 'base',
    lesson: 'A second dimension does not erase the first: it expands it.',
    mission: 'Move the point like a token on a table: now it can move sideways and also up/down across the surface.',
    takeaway: 'Adding a dimension adds possibilities without deleting the previous ones.',
    bigIdea: 'The second dimension allows movement in two independent directions.',
    plainExplanation: 'A token on a table has more freedom than a bead on a wire: it can move across the whole surface.',
    watchFor: 'Compare the feeling: on a line everything is narrow; on a plane there is already surface.',
    interactionSteps: ['Click or touch the plane', 'Drag the point diagonally', 'Imagine again how it would feel if only the line existed'],
    analogy: 'Going from a rope to a table: on the rope you only advance; on the table you can choose many routes.'
  },
  {
    id: 'space', kicker: 'Room 3 · Freedom 3', title: 'The cage of three axes', tag: 'observado', stage: 'base',
    lesson: 'Our everyday intuition is trained in width, height, and depth.',
    mission: 'Rotate the cube like a box in your hands and find width, height, and depth.',
    takeaway: 'Our spatial intuition works very well in 3D, but that does not make it universal.',
    bigIdea: 'Everyday space has volume because it adds depth to the plane.',
    plainExplanation: 'A photo of a box is flat. The real box has inside, back, and volume: you can put something inside it.',
    watchFor: 'When you rotate it, depth does not look the same from every angle: it depends on perspective.',
    interactionSteps: ['Drag the cube', 'Move the rotation slider', 'Identify width, height, and depth'],
    analogy: 'A shoebox: it is not only its front drawing, it also has interior and depth.'
  },
  {
    id: 'time', kicker: 'Room 4 · History', title: 'Time is not just a clock', tag: 'modelo', stage: 'base',
    lesson: 'An object is not only in space: it also has history, trajectory, and duration.',
    mission: 'Move time like scrolling through film photos, then activate the complete trajectory.',
    takeaway: 'Movement can be seen as a trajectory when we stack moments.',
    bigIdea: 'Time helps describe not only where something is, but when it is there.',
    plainExplanation: 'A photo freezes one moment. A video joins many moments. The trajectory is like seeing all those positions together.',
    watchFor: 'When you activate the trajectory, stop thinking of “a moving point” and look at the whole history as a shape.',
    interactionSteps: ['Move the time slider', 'Activate “Show complete trajectory”', 'Compare one instant with the complete story'],
    analogy: 'Burst photos on your phone: one photo is an instant; the full burst tells the movement.'
  },
  {
    id: 'beyond-4d', kicker: 'Room 5 · Beyond 4D', title: 'From the fifth to the eleventh: layers of intuition', tag: 'modelo', stage: 'theory',
    lesson: 'From the fifth dimension onward, the app does not sell certainty: it builds pedagogical layers for imagining more degrees of freedom with rigor.',
    mission: 'Climb the ladder: photo, video, possible paths, map of paths, rules, hidden geometry, and 11D.',
    takeaway: 'Beyond 4D, understanding is not literal visualization: it is the honest use of analogies and mathematical models.',
    bigIdea: 'Human intuition reaches its limit quickly. After that, we need mental maps, everyday examples, and rigor labels.',
    plainExplanation: 'First you understand a photo and a video. Then you imagine several possible stories, maps of possibilities, internal rules, and rolled-up geometries.',
    watchFor: 'Do not read these layers as visitable “places”. They are visual aids for thinking about degrees of freedom and theoretical models.',
    interactionSteps: ['Choose a layer', 'Read the everyday example', 'Look at what it does NOT mean', 'Move toward the limit of human intuition'],
    analogy: 'Like learning a new language: first concrete words, then sentences, then rules, and finally structures that no longer translate word for word.'
  },
  {
    id: 'flatland', kicker: 'Room 6 · Slices', title: 'Flatland: the circle that was not a circle', tag: 'metafora', stage: 'perception',
    lesson: 'A being limited to two dimensions would only see slices of a three-dimensional object.',
    mission: 'Move the sphere through the plane and think of an orange slice that appears, grows, and disappears.',
    takeaway: 'A lower-dimensional world may perceive only slices of something higher.',
    bigIdea: 'What you see may be only a slice of something larger.',
    plainExplanation: 'The sphere is 3D, but if it passes through a flat world, its inhabitants only see a circle that appears, grows, and disappears.',
    watchFor: 'The circle changes not because it is a strange circle, but because it is a section of a sphere.',
    interactionSteps: ['Move the sphere slider', 'Watch how the circle changes', 'Remember: Flatland does not see the whole sphere'],
    analogy: 'A sliced orange: the slice is flat and round, but the whole orange is a sphere with volume.'
  },
  {
    id: 'shadows', kicker: 'Room 7 · Projections', title: 'Impossible shadows', tag: 'metafora', stage: 'perception',
    lesson: 'We do not directly see higher dimensions, but we can study their projections.',
    mission: 'Look at the shadow as you would look at the shadow of a mug: rotate the object and watch the trace change.',
    takeaway: 'A projection reduces dimensions, but keeps clues from the original object.',
    bigIdea: 'A shadow has less information than the object, but that information is not useless.',
    plainExplanation: 'A shadow is not the whole object. It is a flat clue. If you rotate a mug, its shadow changes even though the mug is the same.',
    watchFor: 'The tesseract looks strange because you are not seeing a direct 4D object: you are seeing an animated 3D projection.',
    interactionSteps: ['Start with the 3D cube', 'Switch to the 4D tesseract', 'Drag the figure and watch the projection change'],
    analogy: 'The shadow of a mug on a table: you cannot drink from the shadow, but it tells you something about the mug shape.'
  },
  {
    id: 'compact', kicker: 'Room 8 · Scale', title: 'Rolled-up dimensions', tag: 'hipotesis', stage: 'hidden',
    lesson: 'A dimension could exist and still be invisible at our scale.',
    mission: 'Control the point like an ant on a hose: move forward, go around the hose, or combine both.',
    takeaway: 'An extra dimension could be hidden by scale or geometry, not by magic.',
    bigIdea: 'Something may look 1D from far away and reveal more directions up close.',
    plainExplanation: 'From far away, a hose looks like a line. Up close, an ant can walk forward and also around the tube.',
    watchFor: 'The key is not that the dimension is “somewhere else”, but that it may be rolled up or too small to notice.',
    interactionSteps: ['Look at the hose from far away', 'Zoom in', 'Drag horizontally to move forward', 'Drag vertically/circularly to go around', 'Drag diagonally to see a helix'],
    analogy: 'A garden hose: to you it may look like a thin line; to an ant it is a surface with a hidden way around.'
  },
  {
    id: 'string-brane', kicker: 'Room 9 · Models', title: 'Strings and branes', tag: 'modelo', stage: 'theory',
    lesson: 'Some models replace the point-particle with extended objects: strings, membranes, and branes.',
    mission: 'Touch the string like a guitar string and watch how the vibration changes the visual pattern.',
    takeaway: 'Some models work with extended objects, not only points.',
    bigIdea: 'In some models, the fundamental thing would not be a tiny dot, but something extended and vibrating.',
    plainExplanation: 'A guitar string is not a point: it has length and vibrates. A drum skin is not a point either: it is a surface that can ripple.',
    watchFor: 'Do not interpret this as visual proof. It is an intuitive translation of a mathematical model.',
    interactionSteps: ['Start in string mode', 'Increase visual energy', 'Switch to brane and observe the difference'],
    analogy: 'A guitar and a drum: the string vibrates like a line; the drum skin vibrates like a surface.'
  },
  {
    id: 'touch-lab', kicker: 'Room 10 · Touch', title: 'Tactile shape lab', tag: 'metafora', stage: 'lab',
    lesson: 'Intuition changes when the user does not only look at a shape: they push it, rotate it, and make it respond.',
    mission: 'Move the plane like a slow knife: a cut appears only when it truly touches the fruit/shape.',
    takeaway: 'A real section is the exact trace where a plane and a shape touch.',
    bigIdea: 'Touching a shape helps turn an abstract idea into a physical experience.',
    plainExplanation: 'Think of fruit and a knife. If the knife passes near it, it leaves no mark. If it touches, the slice or cut line appears.',
    watchFor: 'Notice that the plane can be near the shape without cutting it. The trace appears only when there is real contact.',
    interactionSteps: ['Switch between sphere, cube, and torus', 'Move the plane position and tilt', 'Watch when the real section appears or disappears'],
    analogy: 'Cutting an apple: the section does not appear in the air; it appears exactly where the knife crosses the fruit.'
  },
  {
    id: 'free-lab', kicker: 'Room 11 · Lab', title: 'Guided precision route', tag: 'metafora', stage: 'lab',
    lesson: 'The lab works as a clear and precise route: shape, point, exact slice, clean shadow, and final comparison.',
    mission: 'Go step by step: first look at the object, then move a point, then slice, and finally compare with its shadow.',
    takeaway: 'Understanding grows when you can modify geometry and see its consequences instantly.',
    bigIdea: 'Slicing and projecting are different operations: one happens inside the object, the other creates a flat trace.',
    plainExplanation: 'It is like an experiment table: first you look at the object, then move it, then cut it, and finally look at the shadow it casts.',
    watchFor: 'Observe that the object, plane, and section share one geometry: if there is no real contact, no section should appear.',
    interactionSteps: ['Start with Shape', 'Try Point', 'Go to Slice and drag the plane', 'Go to Shadow', 'Use Compare at the end'],
    analogy: 'A mug and its shadow: you can touch the mug, but the shadow is only its trace on the table.'
  },
  {
    id: 'rigor-lab', kicker: 'Room 12 · Honesty', title: 'Rigor lab', tag: 'observado', stage: 'rigor',
    lesson: 'Before talking about 11 dimensions, it is useful to separate observation, model, hypothesis, and metaphor.',
    mission: 'Classify each statement: observed, theoretical model, hypothesis, or visual metaphor.',
    takeaway: 'An explanation can be visually powerful and scientifically honest at the same time.',
    bigIdea: 'A good educational app should impress without confusing metaphor with evidence.',
    plainExplanation: 'Not everything has the same certainty level. There are observed things, useful models, hypotheses, and examples that only help us understand.',
    watchFor: 'Not every scientific-sounding statement has the same level of certainty.',
    interactionSteps: ['Read a statement', 'Choose its label', 'Read the feedback explanation'],
    analogy: 'Like distinguishing a real photo, a map, a guess, and a teaching sketch: all help, but they do not mean the same thing.'
  },
  {
    id: 'eleven', kicker: 'Room 13 · Synthesis', title: 'So… what are the 11 dimensions?', tag: 'modelo', stage: 'theory',
    lesson: 'In certain theoretical models, extra dimensions are mathematical degrees of freedom, not magical portals.',
    mission: 'Read the summary as a translation: from boxes, shadows, and hoses toward the idea of 11 dimensions.',
    takeaway: 'The 11 dimensions are a theoretical tool, not a literal visual promise.',
    bigIdea: 'The 11 dimensions are not 11 visitable worlds: they are part of a mathematical framework for describing deeper structures.',
    plainExplanation: 'First think of a room: width, height, and depth. Then add time, like in a video. Extra dimensions would be additional mathematical coordinates in certain models, not secret rooms.',
    watchFor: 'The key phrase is “theoretical model”. The app helps you imagine the idea, not prove it.',
    interactionSteps: ['Read the 1–3, 4, 5–10, and 11 blocks', 'Change the final debrief', 'Open the summary if you want to review'],
    analogy: 'A subway map: it is not the real city, but it helps you understand connections you cannot see all at once.'
  }
  ,
  {
    id: 'scientific-integrity', kicker: 'Room 14 · Final rigor', title: 'What we know and what we do not know', tag: 'observado', stage: 'rigor',
    lesson: 'The app ends by separating visual intuition, mathematical model, physical hypothesis, and experimental evidence.',
    mission: 'Read the Known / Not known panel and open the critical questions before presenting the idea to someone else.',
    takeaway: 'A powerful explanation must clearly state what is observable, what is a model, and what is only a metaphor.',
    bigIdea: 'Dimensium does not prove extra dimensions: it teaches how to imagine them honestly and rigorously.',
    plainExplanation: 'Think of a map: it can help you understand a city, but it is not the city. This app’s visualizations are mental maps, not photographs of reality.',
    watchFor: 'Watch the rigor labels: Observed, Theoretical model, Hypothesis, and Metaphor do not mean the same thing.',
    interactionSteps: ['Compare Known and Not known', 'Open the critical questions', 'Check the suggested sources', 'See whether you can explain it without exaggerating'],
    analogy: 'Like a medicine label: it is not enough that it works visually; it must also state limits, warnings, and correct use.'
  }

];

export const scenesByLanguage: Record<Language, SceneMeta[]> = {
  es: scenesEs,
  en: scenesEn
};

export const scenes = scenesEs;

export function getScenes(language: Language) {
  return scenesByLanguage[language];
}
