import { useEffect, useMemo, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { SceneMeta } from "../../types/scene";
import { SceneShell } from "../SceneShell";
import { DimensionalCanvas } from "../three/DimensionalCanvas";
import { FreeLabModel, type FreeLabObject } from "../three/FreeLabModel";
import { useLanguage } from "../../i18n";

interface FreeLabSceneProps {
  meta: SceneMeta;
}

type GuideTool = "dimension" | "cut" | "projection" | "free";
type LabView = "shape" | "point" | "cut" | "shadow" | "compare" | "explore";

type Rotation2D = {
  x: number;
  y: number;
};

const dimensionCopy: Record<number, { title: string; body: string }> = {
  1: {
    title: "1D · una sola libertad",
    body: "Todo se reduce a una posición sobre un eje. Es la intuición más simple.",
  },
  2: {
    title: "2D · aparece superficie",
    body: "Aparece una segunda libertad. Ya puedes pensar en arriba/abajo además de izquierda/derecha.",
  },
  3: {
    title: "3D · volumen tocable",
    body: "Ahora puedes mirar una sola idea cada vez: forma, corte, sombra o comparación. La app evita mezclar conceptos antes de tiempo.",
  },
  4: {
    title: "4D · solo vemos proyección",
    body: "No estás viendo 4D directamente: ves una proyección manipulable de una estructura superior.",
  },
};

const objectCopy: Record<FreeLabObject, string> = {
  sphere: "Esfera",
  cube: "Cubo",
  torus: "Toro",
};

const guideTools: Record<
  GuideTool,
  { title: string; description: string; actionLabel: string }
> = {
  dimension: {
    title: "1. Cambia de dimensión",
    description:
      "Empieza aquí. Mira cómo una misma idea pasa de eje a superficie y luego a volumen.",
    actionLabel: "Probar 1D → 3D",
  },
  cut: {
    title: "2. Corta una forma",
    description:
      "Mueve el plano. La escena 3D se dedica solo a objeto, plano y sección.",
    actionLabel: "Preparar corte",
  },
  projection: {
    title: "3. Mira la sombra",
    description:
      "La sombra aparece separada como huella 2D limpia. Gira el objeto y compara.",
    actionLabel: "Ver huella 2D",
  },
  free: {
    title: "4. Compara ambas",
    description:
      "Cuando ya entiendas las herramientas, mira corte y proyección a la vez.",
    actionLabel: "Modo comparar",
  },
};

const labViewCopy: Record<
  LabView,
  {
    kicker: string;
    title: string;
    instruction: string;
    object: string;
    action: string;
    result: string;
    next: string;
  }
> = {
  shape: {
    kicker: "Paso 1",
    title: "Solo forma",
    instruction:
      "Primero mira el objeto completo. Sin plano, sin sombra y sin mezcla visual.",
    object: "Forma 3D completa",
    action: "Gira la forma",
    result: "Reconoces volumen antes de cortarlo o proyectarlo",
    next: "Después prueba cómo un punto solo se mueve donde su dimensión le deja",
  },
  point: {
    kicker: "Paso 2",
    title: "Punto con libertad limitada",
    instruction:
      "Arrastra el punto. En 1D solo puede ir por una línea; en 2D por una superficie; en el tubo combina avance y vuelta.",
    object: "Punto manipulable",
    action: "Arrastrar dentro de la dimensión permitida",
    result: "Ves que una dimensión es una libertad concreta",
    next: "Después añade el plano de corte",
  },
  cut: {
    kicker: "Paso 2",
    title: "Solo corte",
    instruction:
      "Ahora añade el plano. La sección solo existe si plano y forma se tocan.",
    object: "Forma + plano independiente",
    action: "Mueve o inclina el plano",
    result: "Aparece la sección real cuando hay contacto",
    next: "Después mira la sombra por separado",
  },
  shadow: {
    kicker: "Paso 3",
    title: "Solo sombra",
    instruction:
      "Observa la huella 2D limpia. No es un corte: es una proyección.",
    object: "La misma forma, proyectada",
    action: "Gira la forma",
    result: "La sombra cambia con la orientación",
    next: "Después compara corte y sombra",
  },
  compare: {
    kicker: "Paso 4",
    title: "Comparar",
    instruction:
      "Une ambas ideas: el corte ocurre dentro del objeto; la sombra cae en una superficie.",
    object: "Forma, plano y huella 2D",
    action: "Cambia una variable",
    result: "Ves consecuencias distintas en corte y proyección",
    next: "Cuando esté claro, pasa a explorar",
  },
  explore: {
    kicker: "Extra",
    title: "Explorar libremente",
    instruction:
      "Ahora sí: todos los controles quedan disponibles para experimentar.",
    object: "Laboratorio completo",
    action: "Mezcla forma, plano, giro e intensidad",
    result: "Construyes intuición manipulando la geometría",
    next: "Usa Centrar y explicar si te pierdes",
  },
};


type LearningPhase = "look" | "touch" | "discover" | "check";

const learningPhases: Record<
  LearningPhase,
  { label: string; title: string; body: string }
> = {
  look: {
    label: "Mira",
    title: "Primero mira sin tocar",
    body: "La escena reduce ruido para que reconozcas una sola idea antes de manipularla.",
  },
  touch: {
    label: "Toca",
    title: "Después haz una acción concreta",
    body: "Arrastra un punto, gira una forma o mueve el plano. La acción tiene una intención educativa.",
  },
  discover: {
    label: "Descubre",
    title: "Observa qué cambia",
    body: "La app revela la consecuencia visual: libertad nueva, corte real o sombra proyectada.",
  },
  check: {
    label: "Comprueba",
    title: "Cierra la idea en una frase",
    body: "Antes de seguir, confirma qué has aprendido con una mini misión visual.",
  },
};

const everydayExamples: Record<
  LabView,
  { title: string; example: string; lesson: string }
> = {
  shape: {
    title: "Ejemplo cotidiano · una escultura",
    example: "Antes de mirar la sombra de una escultura, primero das la vuelta alrededor para entender su volumen.",
    lesson: "La forma completa es la referencia. Todo corte o sombra viene después.",
  },
  point: {
    title: "Ejemplo cotidiano · vía, papel y habitación",
    example: "Una vía de tren es 1D; una hoja es 2D; una habitación permite profundidad.",
    lesson: "Una dimensión se entiende como una libertad concreta de movimiento.",
  },
  cut: {
    title: "Ejemplo cotidiano · rodaja de naranja",
    example: "La rodaja que ves al cortar no es toda la naranja: es una sección.",
    lesson: "El corte solo existe donde el plano toca realmente el objeto.",
  },
  shadow: {
    title: "Ejemplo cotidiano · sombra de una taza",
    example: "Gira una taza bajo una lámpara y su sombra cambia aunque la taza sea la misma.",
    lesson: "La proyección depende de la orientación y de la dirección de luz.",
  },
  compare: {
    title: "Ejemplo cotidiano · cuchillo vs lámpara",
    example: "Un cuchillo corta una fruta; una lámpara proyecta su sombra. Parecen huellas, pero no son la misma acción.",
    lesson: "Corte y proyección deben compararse sin mezclarse.",
  },
  explore: {
    title: "Ejemplo cotidiano · mesa de experimentos",
    example: "Cuando ya entiendes las herramientas, puedes mezclarlas como en un laboratorio de museo.",
    lesson: "Explorar es útil después de tener reglas claras.",
  },
};

const visualMissions: Record<
  LabView,
  { title: string; task: string; success: string }
> = {
  shape: {
    title: "Misión visual",
    task: "Gira la forma hasta que veas claramente su volumen, no solo una cara plana.",
    success: "Has reconocido la forma completa antes de operarla.",
  },
  point: {
    title: "Misión visual",
    task: "Pasa de 1D a 2D y nota la libertad nueva que aparece al mover el punto.",
    success: "Has sentido la dimensión como una regla de movimiento.",
  },
  cut: {
    title: "Misión visual",
    task: "Mueve el plano hasta que pase de 'sin intersección' a 'corte real activo'.",
    success: "Has visto que el corte aparece solo con contacto real.",
  },
  shadow: {
    title: "Misión visual",
    task: "Gira el cubo o el toro y observa cómo cambia su huella 2D.",
    success: "Has visto que la sombra depende de la orientación.",
  },
  compare: {
    title: "Misión visual",
    task: "Cambia una sola variable y mira si cambia el corte, la sombra o ambos.",
    success: "Has separado corte y proyección como operaciones distintas.",
  },
  explore: {
    title: "Misión visual",
    task: "Mezcla forma, plano y giro; si te pierdes, pulsa Centrar y explicar.",
    success: "Has usado el laboratorio sin perder la referencia pedagógica.",
  },
};


const commonMistakes: Record<
  LabView,
  { mistake: string; correction: string; shortLesson: string }
> = {
  shape: {
    mistake: "Una cara plana ya explica toda la forma.",
    correction: "La forma completa necesita volumen, giro y profundidad. Una cara es solo una vista parcial.",
    shortLesson: "Primero reconoce el objeto completo; después cualquier corte o sombra tendrá sentido.",
  },
  point: {
    mistake: "Moverse más rápido significa tener más dimensiones.",
    correction: "Una dimensión no es velocidad: es una libertad permitida de movimiento o descripción.",
    shortLesson: "1D limita a una línea; 2D abre superficie; 3D añade profundidad; el tubo añade una vuelta escondida.",
  },
  cut: {
    mistake: "Si el plano está cerca, ya hay corte.",
    correction: "No. Solo hay corte si el plano intersecta realmente la forma.",
    shortLesson: "El corte es contacto geométrico real entre plano y objeto.",
  },
  shadow: {
    mistake: "Una sombra es lo mismo que un corte.",
    correction: "No. El corte sucede dentro del objeto; la sombra es una huella proyectada fuera de él.",
    shortLesson: "Gira la forma: la huella 2D cambia aunque no hayas cortado nada.",
  },
  compare: {
    mistake: "Corte y proyección son dos nombres para la misma huella.",
    correction: "No. Una sección nace por intersección; una proyección nace por dirección de luz o mirada.",
    shortLesson: "Si cambias una variable, compara qué cambia: el corte, la sombra o ambos.",
  },
  explore: {
    mistake: "Explorar libremente significa perder las reglas.",
    correction: "Explorar sirve justo para comprobar reglas: contacto, proyección, dimensión y orientación.",
    shortLesson: "Cuando haya caos visual, vuelve a Forma, Corte o Sombra y reconstruye la idea.",
  },
};

type TutorMode = "simple" | "daily" | "rigor";

const tutorModeLabels: Record<TutorMode, string> = {
  simple: "Muy simple",
  daily: "Ejemplo cotidiano",
  rigor: "Con rigor",
};

function buildTutorCopy({
  labView,
  objectType,
  dimensionLevel,
  cutStatus,
  projection,
  isContactReal,
  mode,
  language,
}: {
  labView: LabView;
  objectType: FreeLabObject;
  dimensionLevel: number;
  cutStatus: ReturnType<typeof getCutStatus>;
  projection: boolean;
  isContactReal: boolean;
  mode: TutorMode;
  language: string;
}) {
  const en = language === "en";
  const objectName = en
    ? objectType === "sphere"
      ? "sphere"
      : objectType === "cube"
        ? "cube"
        : "torus"
    : objectCopy[objectType].toLowerCase();

  if (mode === "daily") {
    if (labView === "cut") {
      return isContactReal
        ? en
          ? "Like slicing an orange: the glowing mark is the exact slice where the blade touches the fruit."
          : "Como cortar una naranja: la marca iluminada es la rodaja exacta donde la lámina toca la fruta."
        : en
          ? "Like bringing a knife near an orange without touching it: there is no slice yet because there is no contact."
          : "Como acercar un cuchillo a una naranja sin tocarla: todavía no hay rodaja porque no hay contacto.";
    }
    if (labView === "shadow") {
      return projection
        ? en
          ? "Like a cup under a lamp: rotate it and the shadow changes, even though the cup is the same."
          : "Como una taza bajo una lámpara: al girarla, la sombra cambia aunque la taza sea la misma."
        : en
          ? "Like switching off the lamp: the object is still there, but no useful shadow appears."
          : "Como apagar la lámpara: el objeto sigue ahí, pero no aparece ninguna sombra útil.";
    }
    if (labView === "point") {
      return dimensionLevel === 1
        ? en
          ? "Like a railway track: the point can only move forward or backward."
          : "Como una vía de tren: el punto solo puede avanzar o retroceder."
        : dimensionLevel === 2
          ? en
            ? "Like a sheet of paper: now the point can move across a surface."
            : "Como una hoja de papel: ahora el punto puede recorrer una superficie."
          : en
            ? "Like a room: depth appears in addition to surface."
            : "Como una habitación: además de superficie, aparece profundidad.";
    }
    return en
      ? "Like in a science museum: first look at one piece, then touch one tool, then compare what changed."
      : "Como en un museo de ciencia: primero mira una pieza, luego toca una herramienta y por último compara lo que ha cambiado.";
  }

  if (mode === "rigor") {
    if (labView === "cut") {
      return isContactReal
        ? en
          ? `Intersection is active: ${tx(language, cutStatus.title).toLowerCase()}. The plane and the mesh share real points.`
          : `La intersección está activa: ${cutStatus.title.toLowerCase()}. El plano y la malla comparten puntos reales.`
        : en
          ? "There is no active geometric intersection. The app should not draw a section if the plane does not cross the shape."
          : "No hay intersección geométrica activa. La app no dibuja una sección si el plano no cruza la forma.";
    }
    if (labView === "shadow") {
      return projection
        ? en
          ? "The 2D projection depends on the object, its rotation, and the slice state. It is a reduced trace, not the full object."
          : "La proyección 2D depende del objeto, su rotación y el estado de corte. Es una huella reducida, no el objeto completo."
        : en
          ? "Projection is off: absence of shadow should not be confused with absence of object."
          : "La proyección está desactivada: no se debe confundir ausencia de sombra con ausencia de objeto.";
    }
    if (labView === "compare") {
      return en
        ? "Compare separates two operations: plane-shape intersection versus projection of a shape onto a surface."
        : "Comparar separa dos operaciones: intersección plano-forma frente a proyección de una forma sobre una superficie.";
    }
    return en
      ? "This room uses visual metaphors to build intuition; rigor labels show what is observed, modeled, or analogical."
      : "Esta sala usa metáforas visuales para construir intuición; las etiquetas de rigor indican qué es observado, modelo o analogía.";
  }

  if (labView === "shape") return en ? `You are looking at the complete ${objectName}. Before slicing or projecting, recognize its volume.` : `Estás mirando ${objectName} completo. Antes de cortar o proyectar, reconoce su volumen.`;
  if (labView === "point") return en ? `The point only moves where the dimension allows it. You are now in ${dimensionLevel}D.` : `El punto solo se mueve donde la dimensión le deja. Ahora estás en ${dimensionLevel}D.`;
  if (labView === "cut") return isContactReal ? en ? `Now there is a slice: ${tx(language, cutStatus.title).toLowerCase()}.` : `Ahora sí hay corte: ${cutStatus.title.toLowerCase()}.` : en ? "There is no real slice yet: the plane is not touching the shape." : "Todavía no hay corte real: el plano no toca la forma.";
  if (labView === "shadow") return projection ? en ? "Now you see a 2D trace: it is a shadow/projection, not a slice." : "Ahora ves una huella 2D: es una sombra/proyección, no un corte." : en ? "Turn on the 2D trace to see the projection separately." : "Activa la huella 2D para ver la proyección separada.";
  if (labView === "compare") return en ? "Now compare: the slice lives inside the object; the shadow lives on the flat panel." : "Ahora compara: el corte vive dentro del objeto; la sombra vive en el panel plano.";
  return en ? "Explore freely, but change only one variable at a time to understand its consequences." : "Explora libremente, pero cambia una sola variable cada vez para entender sus consecuencias.";
}

const freeLabTranslations: Record<string, string> = {
  "1D · una sola libertad": "1D · one freedom",
  "Todo se reduce a una posición sobre un eje. Es la intuición más simple.": "Everything reduces to a position on an axis. This is the simplest intuition.",
  "2D · aparece superficie": "2D · surface appears",
  "Aparece una segunda libertad. Ya puedes pensar en arriba/abajo además de izquierda/derecha.": "A second freedom appears. You can now think up/down as well as left/right.",
  "3D · volumen tocable": "3D · touchable volume",
  "Ahora puedes mirar una sola idea cada vez: forma, corte, sombra o comparación. La app evita mezclar conceptos antes de tiempo.": "Now you can look at one idea at a time: shape, slice, shadow, or comparison. The app avoids mixing concepts too early.",
  "4D · solo vemos proyección": "4D · we only see projection",
  "No estás viendo 4D directamente: ves una proyección manipulable de una estructura superior.": "You are not seeing 4D directly: you are seeing a manipulable projection of a higher structure.",
  "Esfera": "Sphere",
  "Cubo": "Cube",
  "Toro": "Torus",
  "1. Cambia de dimensión": "1. Change dimension",
  "Empieza aquí. Mira cómo una misma idea pasa de eje a superficie y luego a volumen.": "Start here. Watch how the same idea moves from axis to surface and then to volume.",
  "Probar 1D → 3D": "Try 1D → 3D",
  "2. Corta una forma": "2. Slice a shape",
  "Mueve el plano. La escena 3D se dedica solo a objeto, plano y sección.": "Move the plane. The 3D scene focuses only on object, plane, and section.",
  "Preparar corte": "Prepare slice",
  "3. Mira la sombra": "3. See the shadow",
  "La sombra aparece separada como huella 2D limpia. Gira el objeto y compara.": "The shadow appears separately as a clean 2D trace. Rotate the object and compare.",
  "Ver huella 2D": "Show 2D trace",
  "4. Compara ambas": "4. Compare both",
  "Cuando ya entiendas las herramientas, mira corte y proyección a la vez.": "When you understand the tools, view slicing and projection together.",
  "Modo comparar": "Compare mode",
  "Paso 1": "Step 1",
  "Solo forma": "Shape only",
  "Primero mira el objeto completo. Sin plano, sin sombra y sin mezcla visual.": "First look at the complete object. No plane, no shadow, no visual mixture.",
  "Forma 3D completa": "Complete 3D shape",
  "Gira la forma": "Rotate the shape",
  "Reconoces volumen antes de cortarlo o proyectarlo": "You recognize volume before slicing or projecting it",
  "Después prueba cómo un punto solo se mueve donde su dimensión le deja": "Then try how a point moves only where its dimension allows",
  "Paso 2": "Step 2",
  "Punto con libertad limitada": "Point with limited freedom",
  "Arrastra el punto. En 1D solo puede ir por una línea; en 2D por una superficie; en el tubo combina avance y vuelta.": "Drag the point. In 1D it can only move along a line; in 2D across a surface; on the tube it combines advance and turn.",
  "Punto manipulable": "Manipulable point",
  "Arrastrar dentro de la dimensión permitida": "Drag inside the allowed dimension",
  "Ves que una dimensión es una libertad concreta": "You see that a dimension is a concrete freedom",
  "Después añade el plano de corte": "Then add the cutting plane",
  "Solo corte": "Slice only",
  "Ahora añade el plano. La sección solo existe si plano y forma se tocan.": "Now add the plane. The section exists only if plane and shape touch.",
  "Forma + plano independiente": "Shape + independent plane",
  "Mueve o inclina el plano": "Move or tilt the plane",
  "Aparece la sección real cuando hay contacto": "The real section appears when there is contact",
  "Después mira la sombra por separado": "Then view the shadow separately",
  "Paso 3": "Step 3",
  "Solo sombra": "Shadow only",
  "Observa la huella 2D limpia. No es un corte: es una proyección.": "Observe the clean 2D trace. It is not a slice: it is a projection.",
  "La misma forma, proyectada": "The same shape, projected",
  "La sombra cambia con la orientación": "The shadow changes with orientation",
  "Después compara corte y sombra": "Then compare slice and shadow",
  "Paso 4": "Step 4",
  "Comparar": "Compare",
  "Une ambas ideas: el corte ocurre dentro del objeto; la sombra cae en una superficie.": "Join both ideas: the slice happens inside the object; the shadow falls on a surface.",
  "Forma, plano y huella 2D": "Shape, plane, and 2D trace",
  "Cambia una variable": "Change one variable",
  "Ves consecuencias distintas en corte y proyección": "You see different consequences in slicing and projection",
  "Cuando esté claro, pasa a explorar": "When it is clear, move to explore",
  "Extra": "Extra",
  "Explorar libremente": "Free exploration",
  "Ahora sí: todos los controles quedan disponibles para experimentar.": "Now all controls are available for experimentation.",
  "Laboratorio completo": "Full lab",
  "Mezcla forma, plano, giro e intensidad": "Mix shape, plane, rotation, and intensity",
  "Construyes intuición manipulando la geometría": "You build intuition by manipulating geometry",
  "Usa Centrar y explicar si te pierdes": "Use Center and explain if you get lost",
  "Mira": "Look",
  "Primero mira sin tocar": "First look without touching",
  "La escena reduce ruido para que reconozcas una sola idea antes de manipularla.": "The scene reduces noise so you recognize one idea before manipulating it.",
  "Toca": "Touch",
  "Después haz una acción concreta": "Then perform a concrete action",
  "Arrastra un punto, gira una forma o mueve el plano. La acción tiene una intención educativa.": "Drag a point, rotate a shape, or move the plane. The action has an educational purpose.",
  "Descubre": "Discover",
  "Observa qué cambia": "Observe what changes",
  "La app revela la consecuencia visual: libertad nueva, corte real o sombra proyectada.": "The app reveals the visual consequence: new freedom, real slice, or projected shadow.",
  "Comprueba": "Check",
  "Cierra la idea en una frase": "Close the idea in one sentence",
  "Antes de seguir, confirma qué has aprendido con una mini misión visual.": "Before continuing, confirm what you learned with a mini visual mission.",
  "Ejemplo cotidiano · una escultura": "Everyday example · a sculpture",
  "Antes de mirar la sombra de una escultura, primero das la vuelta alrededor para entender su volumen.": "Before looking at a sculpture's shadow, you first walk around it to understand its volume.",
  "La forma completa es la referencia. Todo corte o sombra viene después.": "The full shape is the reference. Every slice or shadow comes after it.",
  "Ejemplo cotidiano · vía, papel y habitación": "Everyday example · rail, paper, and room",
  "Una vía de tren es 1D; una hoja es 2D; una habitación permite profundidad.": "A railway track is 1D; a sheet of paper is 2D; a room allows depth.",
  "Una dimensión se entiende como una libertad concreta de movimiento.": "A dimension is understood as a concrete freedom of movement.",
  "Ejemplo cotidiano · rodaja de naranja": "Everyday example · orange slice",
  "La rodaja que ves al cortar no es toda la naranja: es una sección.": "The slice you see after cutting is not the whole orange: it is a section.",
  "El corte solo existe donde el plano toca realmente el objeto.": "The slice exists only where the plane truly touches the object.",
  "Ejemplo cotidiano · sombra de una taza": "Everyday example · shadow of a cup",
  "Gira una taza bajo una lámpara y su sombra cambia aunque la taza sea la misma.": "Rotate a cup under a lamp and its shadow changes even though the cup is the same.",
  "La proyección depende de la orientación y de la dirección de luz.": "Projection depends on orientation and light direction.",
  "Ejemplo cotidiano · cuchillo vs lámpara": "Everyday example · knife vs lamp",
  "Un cuchillo corta una fruta; una lámpara proyecta su sombra. Parecen huellas, pero no son la misma acción.": "A knife cuts fruit; a lamp projects its shadow. Both leave traces, but they are not the same action.",
  "Corte y proyección deben compararse sin mezclarse.": "Slice and projection should be compared without mixing them.",
  "Ejemplo cotidiano · mesa de experimentos": "Everyday example · experiment table",
  "Cuando ya entiendes las herramientas, puedes mezclarlas como en un laboratorio de museo.": "Once you understand the tools, you can mix them like in a museum lab.",
  "Explorar es útil después de tener reglas claras.": "Exploration is useful after the rules are clear.",
  "Misión visual": "Visual mission",
  "Gira la forma hasta que veas claramente su volumen, no solo una cara plana.": "Rotate the shape until you clearly see its volume, not only a flat face.",
  "Has reconocido la forma completa antes de operarla.": "You recognized the complete shape before operating on it.",
  "Pasa de 1D a 2D y nota la libertad nueva que aparece al mover el punto.": "Go from 1D to 2D and notice the new freedom that appears when moving the point.",
  "Has sentido la dimensión como una regla de movimiento.": "You felt dimension as a movement rule.",
  "Mueve el plano hasta que pase de 'sin intersección' a 'corte real activo'.": "Move the plane until it goes from 'no intersection' to 'real slice active'.",
  "Has visto que el corte aparece solo con contacto real.": "You saw that the slice appears only with real contact.",
  "Gira el cubo o el toro y observa cómo cambia su huella 2D.": "Rotate the cube or torus and observe how its 2D trace changes.",
  "Has visto que la sombra depende de la orientación.": "You saw that the shadow depends on orientation.",
  "Cambia una sola variable y mira si cambia el corte, la sombra o ambos.": "Change one variable and see whether the slice, the shadow, or both change.",
  "Has separado corte y proyección como operaciones distintas.": "You separated slice and projection as different operations.",
  "Mezcla forma, plano y giro; si te pierdes, pulsa Centrar y explicar.": "Mix shape, plane, and rotation; if you get lost, press Center and explain.",
  "Has usado el laboratorio sin perder la referencia pedagógica.": "You used the lab without losing the educational reference.",
  "Sombra sincronizada": "Synchronized shadow",
  "Proyección apagada": "Projection off",
  "Huella 2D del mismo estado": "2D trace of the same state",
  "proyectando la forma recortada": "projecting the clipped shape",
  "proyectando la forma completa": "projecting the complete shape",
  "Sin huella visible": "No visible trace",
  "Activa la proyección": "Turn projection on",
  "Esta huella usa la misma rotación y el mismo corte que la escena 3D. Si\n        mueves el plano o giras la forma, la sombra cambia con ella.": "This trace uses the same rotation and cut as the 3D scene. If you move the plane or rotate the shape, the shadow changes with it.",
  "Modo laboratorio · v2.0 Visual Tutor": "Lab mode · v1.8 multilingual flow",
  "Qué estás viendo": "What you are seeing",
  "Siguiente idea": "Next idea",
  "Ver diferencia": "See difference",
  "Ahora": "Now",
  "Misión entendida": "Mission understood",
  "Revisar idea": "Review idea",
  "Marcar como entendido": "Mark as understood",
  "Vida cotidiana": "Everyday life",
  "Estado de precisión": "Precision status",
  "Objeto completo": "Complete object",
  "Referencia 3D": "3D reference",
  "Objeto + plano de corte": "Object + cutting plane",
  "Regla visual": "Visual rule",
  "Corte": "Slice",
  "sombra": "shadow",
  "No son lo mismo": "They are not the same",
  "Dimensión visual": "Visual dimension",
  "Posición del plano": "Plane position",
  "Inclinación del plano": "Plane tilt",
  "Giro del plano": "Plane rotation",
  "Giro horizontal": "Horizontal rotation",
  "Giro vertical": "Vertical rotation",
  "Intensidad del campo": "Field intensity",
  "Elegir objeto del laboratorio": "Choose lab object",
  "Centrar y explicar": "Center and explain",
  "Huella 2D visible": "2D trace visible",
  "Mostrar huella 2D": "Show 2D trace",
  "Añadir partículas": "Add particles",
  "Demo en marcha": "Demo running",
  "Demo automática": "Auto demo",
  "Reiniciar": "Reset",
  "Forma": "Shape",
  "Punto": "Point",
  "exacto": "exact",
  "Sombra": "Shadow",
  "separada": "separate",
  "al final": "at the end",
  "Estás viendo una forma completa": "You are seeing a complete shape",
  "Acción": "Action",
  "Girar y reconocer volumen": "Rotate and recognize volume",
  "Resultado": "Result",
  "Todavía no hay corte ni sombra": "There is no slice or shadow yet",
  "Estás moviendo un punto con reglas": "You are moving a point with rules",
  "Solo línea": "Line only",
  "Solo superficie": "Surface only",
  "Volumen / tubo": "Volume / tube",
  "La dimensión limita la libertad": "The dimension limits freedom",
  "Estás viendo un corte": "You are seeing a slice",
  "Herramienta": "Tool",
  "Plano de corte": "Cutting plane",
  "Estás viendo una sombra 2D": "You are seeing a 2D shadow",
  "Proyección": "Projection",
  "Huella plana visible": "Flat trace visible",
  "Estás comparando dos operaciones": "You are comparing two operations",
  "Izquierda": "Left",
  "Corte dentro del objeto": "Slice inside the object",
  "Derecha": "Right",
  "Sombra sobre un panel": "Shadow on a panel",
  "Clave": "Key",
  "Estás explorando libremente": "You are exploring freely",
  "Herramientas": "Tools",
  "Corte, sombra y giro": "Slice, shadow, and rotation",
  "Consejo": "Tip",
  "Usa Centrar y explicar si hay caos": "Use Center and explain if things get chaotic",
  "Tutor visual": "Visual tutor",
  "Qué está pasando": "What is happening",
  "Elige tono": "Choose tone",
  "Lección de 30 segundos": "30-second lesson",
  "Error común": "Common mistake",
  "Corrección": "Correction",
  "Lo que debes recordar": "What to remember",
  "Ver mini lección": "Show mini lesson",
  "Ocultar mini lección": "Hide mini lesson",
  "Demo inteligente": "Smart demo",
  "Pausar demo": "Pause demo",
  "Una cara plana ya explica toda la forma.": "One flat face already explains the whole shape.",
  "La forma completa necesita volumen, giro y profundidad. Una cara es solo una vista parcial.": "The full shape needs volume, rotation, and depth. One face is only a partial view.",
  "Primero reconoce el objeto completo; después cualquier corte o sombra tendrá sentido.": "First recognize the complete object; then every slice or shadow will make sense.",
  "Moverse más rápido significa tener más dimensiones.": "Moving faster means having more dimensions.",
  "Una dimensión no es velocidad: es una libertad permitida de movimiento o descripción.": "A dimension is not speed: it is an allowed freedom of movement or description.",
  "1D limita a una línea; 2D abre superficie; 3D añade profundidad; el tubo añade una vuelta escondida.": "1D limits you to a line; 2D opens a surface; 3D adds depth; the tube adds a hidden turn.",
  "Si el plano está cerca, ya hay corte.": "If the plane is close, there is already a slice.",
  "No. Solo hay corte si el plano intersecta realmente la forma.": "No. There is a slice only if the plane truly intersects the shape.",
  "El corte es contacto geométrico real entre plano y objeto.": "A slice is real geometric contact between plane and object.",
  "Una sombra es lo mismo que un corte.": "A shadow is the same as a slice.",
  "No. El corte sucede dentro del objeto; la sombra es una huella proyectada fuera de él.": "No. The slice happens inside the object; the shadow is a projected trace outside it.",
  "Gira la forma: la huella 2D cambia aunque no hayas cortado nada.": "Rotate the shape: the 2D trace changes even if you have not sliced anything.",
  "Corte y proyección son dos nombres para la misma huella.": "Slice and projection are two names for the same trace.",
  "No. Una sección nace por intersección; una proyección nace por dirección de luz o mirada.": "No. A section comes from intersection; a projection comes from light/view direction.",
  "Si cambias una variable, compara qué cambia: el corte, la sombra o ambos.": "If you change one variable, compare what changes: the slice, the shadow, or both.",
  "Explorar libremente significa perder las reglas.": "Free exploration means losing the rules.",
  "Explorar sirve justo para comprobar reglas: contacto, proyección, dimensión y orientación.": "Exploration is precisely for checking rules: contact, projection, dimension, and orientation.",
  "Cuando haya caos visual, vuelve a Forma, Corte o Sombra y reconstruye la idea.": "When there is visual chaos, return to Shape, Slice, or Shadow and rebuild the idea.",
  "Muy simple": "Very simple",
  "Ejemplo cotidiano": "Everyday example",
  "Con rigor": "With rigor",
  "Contacto": "Contact",
  "Sí · geometría tocándose": "Yes · geometry is touching",
  "No / no aplicado": "No / not applied",
  "Corte real": "Real slice",
  "Sin sección visible": "No visible section",
  "Activa y sincronizada": "On and synchronized",
  "Apagada": "Off",
  "Plano": "Plane",
  "Independiente y manipulable": "Independent and manipulable",
  "Oculto para reducir ruido": "Hidden to reduce noise",
  "Modo laboratorio · v2.2 First-Time UX": "Lab mode · v2.2 First-Time UX",
  "Panel de proyección 2D sincronizada": "Synchronized 2D projection panel",
  "Guía de claridad del laboratorio": "Lab clarity guide",
  "Flujo didáctico mirar tocar descubrir comprobar": "Learning flow: look, touch, discover, check",
  "Fases de aprendizaje": "Learning phases",
  "Misiones, ejemplos y precisión del laboratorio": "Lab missions, examples, and precision",
  "Ruta paso a paso del laboratorio": "Step-by-step lab route",
  "Escena 3D guiada con objeto y plano de corte independiente": "Guided 3D scene with object and independent cutting plane",
  "Panel de proyección limpia": "Clean projection panel",
  "Acciones guiadas del laboratorio": "Guided lab actions",
  "y": "and",
  "no son lo mismo. Primero aprende cada idea por separado; después compáralas.": "are not the same. First learn each idea separately; then compare them.",
  "primero": "first",
  "con reglas": "with rules",
  "Sin corte 3D": "No 3D slice",
  "Primero sube a 3D para que el plano atraviese volumen.": "First move up to 3D so the plane can pass through volume.",
  "Sin intersección": "No intersection",
  "El plano está fuera del objeto: no hay huella de corte.": "The plane is outside the object: there is no slice trace.",
  "Corte múltiple posible": "Possible multiple slice",
  "En un toro, un plano puede tocar dos zonas separadas.": "In a torus, a plane can touch two separate zones.",
  "Corte real activo": "Real slice active",
  "La sección es la zona exacta donde plano y forma se encuentran.": "The section is the exact area where the plane and the shape meet.",
  "El laboratorio v2.7 coloca primero la escena interactiva y después los controles: toca la forma, cambia una opción debajo y observa una consecuencia clara.": "The v2.7 lab places the interactive scene first and the controls below: touch the shape, change one option underneath, and observe one clear consequence.",
  "Escena interactiva primero": "Interactive scene first",
  "Elige debajo qué quieres cambiar": "Choose below what you want to change",

};

function tx(language: string, value: string) {
  return language === "en" ? freeLabTranslations[value] ?? value : value;
}

function rotatePoint(point: [number, number, number], rotation: Rotation2D) {
  const [x0, y0, z0] = point;
  const cosY = Math.cos(rotation.y);
  const sinY = Math.sin(rotation.y);
  const x1 = x0 * cosY + z0 * sinY;
  const z1 = -x0 * sinY + z0 * cosY;

  const cosX = Math.cos(rotation.x);
  const sinX = Math.sin(rotation.x);
  const y2 = y0 * cosX - z1 * sinX;

  return { x: x1, y: y2 };
}

type Point2D = { x: number; y: number };

function cross(origin: Point2D, a: Point2D, b: Point2D) {
  return (
    (a.x - origin.x) * (b.y - origin.y) - (a.y - origin.y) * (b.x - origin.x)
  );
}

function convexHull(points: Point2D[]) {
  if (points.length <= 3) return points;
  const sorted = [...points].sort((a, b) =>
    a.x === b.x ? a.y - b.y : a.x - b.x,
  );
  const lower: Point2D[] = [];
  for (const point of sorted) {
    while (
      lower.length >= 2 &&
      cross(lower[lower.length - 2], lower[lower.length - 1], point) <= 0
    ) {
      lower.pop();
    }
    lower.push(point);
  }
  const upper: Point2D[] = [];
  for (let index = sorted.length - 1; index >= 0; index -= 1) {
    const point = sorted[index];
    while (
      upper.length >= 2 &&
      cross(upper[upper.length - 2], upper[upper.length - 1], point) <= 0
    ) {
      upper.pop();
    }
    upper.push(point);
  }
  upper.pop();
  lower.pop();
  return lower.concat(upper);
}

function cubeShadowPath(rotation: Rotation2D) {
  const vertices: [number, number, number][] = [
    [-1, -1, -1],
    [1, -1, -1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
  ];
  const projected = vertices.map((vertex) => rotatePoint(vertex, rotation));
  const hull = convexHull(projected);
  const scale = 58;
  return hull
    .map((point) => `${150 + point.x * scale},${120 - point.y * scale}`)
    .join(" ");
}

function getCutStatus(
  dimensionLevel: number,
  objectType: FreeLabObject,
  cut: number,
) {
  if (dimensionLevel < 3) {
    return {
      title: "Sin corte 3D",
      detail: "Primero sube a 3D para que el plano atraviese volumen.",
      tone: "muted",
    };
  }

  const offset = Math.abs(cut / 58);
  const limit =
    objectType === "cube" ? 1.55 : objectType === "torus" ? 1.45 : 1.12;
  if (offset > limit) {
    return {
      title: "Sin intersección",
      detail: "El plano está fuera del objeto: no hay huella de corte.",
      tone: "quiet",
    };
  }
  if (objectType === "torus" && offset < 0.72) {
    return {
      title: "Corte múltiple posible",
      detail: "En un toro, un plano puede tocar dos zonas separadas.",
      tone: "violet",
    };
  }
  return {
    title: "Corte real activo",
    detail: "La sección es la zona exacta donde plano y forma se encuentran.",
    tone: "active",
  };
}

type Point3D = [number, number, number];

type SyncedShadowShape = {
  path: string;
  pointCount: number;
  isClipped: boolean;
  hasShape: boolean;
};

function sampleCubePoints(): Point3D[] {
  const points: Point3D[] = [];
  const steps = [-1, -0.5, 0, 0.5, 1];
  for (const a of steps) {
    for (const b of steps) {
      points.push(
        [a, b, -1],
        [a, b, 1],
        [a, -1, b],
        [a, 1, b],
        [-1, a, b],
        [1, a, b],
      );
    }
  }
  return points;
}

function sampleSpherePoints(): Point3D[] {
  const points: Point3D[] = [];
  for (let lat = 0; lat <= 18; lat += 1) {
    const theta = (lat / 18) * Math.PI;
    for (let lon = 0; lon < 36; lon += 1) {
      const phi = (lon / 36) * Math.PI * 2;
      points.push([
        Math.sin(theta) * Math.cos(phi),
        Math.cos(theta),
        Math.sin(theta) * Math.sin(phi),
      ]);
    }
  }
  return points;
}

function sampleTorusPoints(): Point3D[] {
  const points: Point3D[] = [];
  const major = 0.82;
  const minor = 0.25;
  for (let u = 0; u < 72; u += 1) {
    const theta = (u / 72) * Math.PI * 2;
    for (let v = 0; v < 18; v += 1) {
      const phi = (v / 18) * Math.PI * 2;
      const ring = major + minor * Math.cos(phi);
      const x = ring * Math.cos(theta);
      const z = ring * Math.sin(theta);
      const y = minor * Math.sin(phi);
      // Same local orientation used by the 3D torus mesh: rotated around X.
      points.push([x, -z, y]);
    }
  }
  return points;
}

function sampleShadowPoints(objectType: FreeLabObject, dimensionLevel: number) {
  if (dimensionLevel < 2) return [[0, 0, 0]] as Point3D[];
  if (dimensionLevel < 3) {
    return Array.from({ length: 80 }, (_, index) => {
      const angle = (index / 80) * Math.PI * 2;
      return [Math.cos(angle), Math.sin(angle), 0] as Point3D;
    });
  }
  if (objectType === "cube") return sampleCubePoints();
  if (objectType === "torus") return sampleTorusPoints();
  return sampleSpherePoints();
}

function rotatePoint3D([x0, y0, z0]: Point3D, rotation: Rotation2D) {
  const cosY = Math.cos(rotation.y);
  const sinY = Math.sin(rotation.y);
  const x1 = x0 * cosY + z0 * sinY;
  const z1 = -x0 * sinY + z0 * cosY;

  const cosX = Math.cos(rotation.x);
  const sinX = Math.sin(rotation.x);
  const y2 = y0 * cosX - z1 * sinX;
  const z2 = y0 * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function cuttingDistance(
  point: { x: number; y: number; z: number },
  cut: number,
  cutTiltX: number,
  cutTiltZ: number,
) {
  const tiltX = (cutTiltX * Math.PI) / 180;
  const tiltZ = (cutTiltZ * Math.PI) / 180;
  let nx = 0;
  let ny = 1;
  let nz = 0;

  // Apply the same conceptual tilt used by the 3D cutting plane: first around X, then around Z.
  const yAfterX = ny * Math.cos(tiltX) - nz * Math.sin(tiltX);
  const zAfterX = ny * Math.sin(tiltX) + nz * Math.cos(tiltX);
  ny = yAfterX;
  nz = zAfterX;

  const xAfterZ = nx * Math.cos(tiltZ) - ny * Math.sin(tiltZ);
  const yAfterZ = nx * Math.sin(tiltZ) + ny * Math.cos(tiltZ);
  nx = xAfterZ;
  ny = yAfterZ;

  const length = Math.hypot(nx, ny, nz) || 1;
  nx /= length;
  ny /= length;
  nz /= length;
  const offset = cut / 58;
  return nx * point.x + ny * point.y + nz * point.z - offset;
}

function createSyncedShadowShape(
  objectType: FreeLabObject,
  dimensionLevel: number,
  rotation: Rotation2D,
  cut: number,
  cutTiltX: number,
  cutTiltZ: number,
): SyncedShadowShape {
  const rawPoints = sampleShadowPoints(objectType, dimensionLevel);
  const rotated = rawPoints.map((point) => rotatePoint3D(point, rotation));
  const shouldClip = dimensionLevel >= 3;
  const visible = shouldClip
    ? rotated.filter(
        (point) => cuttingDistance(point, cut, cutTiltX, cutTiltZ) <= 0.015,
      )
    : rotated;
  const source = visible.length >= 4 ? visible : rotated;

  const projected = source.map((point) => ({ x: point.x, y: point.y }));
  const hull = convexHull(projected);
  if (hull.length < 3) {
    return {
      path: "",
      pointCount: source.length,
      isClipped: shouldClip && visible.length < rotated.length,
      hasShape: false,
    };
  }

  const bounds = hull.reduce(
    (acc, point) => ({
      minX: Math.min(acc.minX, point.x),
      maxX: Math.max(acc.maxX, point.x),
      minY: Math.min(acc.minY, point.y),
      maxY: Math.max(acc.maxY, point.y),
    }),
    { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity },
  );

  const width = Math.max(0.1, bounds.maxX - bounds.minX);
  const height = Math.max(0.1, bounds.maxY - bounds.minY);
  const scale = Math.min(92 / width, 78 / height);
  const centerX = (bounds.minX + bounds.maxX) / 2;
  const centerY = (bounds.minY + bounds.maxY) / 2;

  const path =
    hull
      .map((point, index) => {
        const x = 150 + (point.x - centerX) * scale;
        const y = 120 - (point.y - centerY) * scale;
        return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ") + " Z";

  return {
    path,
    pointCount: source.length,
    isClipped: shouldClip && visible.length < rotated.length,
    hasShape: true,
  };
}

function ShadowPreview({
  objectType,
  dimensionLevel,
  rotation,
  projection,
  cut,
  cutTiltX,
  cutTiltZ,
  language,
  applyCut = true,
}: {
  objectType: FreeLabObject;
  dimensionLevel: number;
  rotation: Rotation2D;
  projection: boolean;
  cut: number;
  cutTiltX: number;
  cutTiltZ: number;
  language: string;
  applyCut?: boolean;
}) {
  const color =
    dimensionLevel >= 4
      ? "#9d88ff"
      : objectType === "cube"
        ? "#72dcff"
        : objectType === "torus"
          ? "#b39cff"
          : "#f3cf77";
  const syncedShadow = useMemo(
    () =>
      createSyncedShadowShape(
        objectType,
        dimensionLevel,
        rotation,
        applyCut ? cut : 200,
        applyCut ? cutTiltX : 0,
        applyCut ? cutTiltZ : 0,
      ),
    [objectType, dimensionLevel, rotation, cut, cutTiltX, cutTiltZ, applyCut],
  );
  const title = projection ? tx(language, "Sombra sincronizada") : tx(language, "Proyección apagada");

  return (
    <div
      className={`projection-preview-card ${projection ? "is-on" : "is-off"}`}
    >
      <div className="projection-preview-card__header">
        <span>{tx(language, "Huella 2D del mismo estado")}</span>
        <strong>{title}</strong>
      </div>
      <svg
        className="projection-preview-svg"
        viewBox="0 0 300 240"
        role="img"
        aria-label={tx(language, "Panel de proyección 2D sincronizada")}
      >
        <defs>
          <radialGradient id="shadowGlow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor={color} stopOpacity="0.32" />
            <stop offset="100%" stopColor={color} stopOpacity="0.03" />
          </radialGradient>
        </defs>
        <rect
          x="22"
          y="18"
          width="256"
          height="204"
          rx="20"
          fill="rgba(255,255,255,.025)"
          stroke="rgba(255,255,255,.08)"
        />
        <path
          d="M42 120 H258 M150 38 V202"
          stroke="rgba(255,255,255,.08)"
          strokeDasharray="4 8"
        />
        {projection && syncedShadow.hasShape ? (
          <>
            <path
              d={syncedShadow.path}
              fill="url(#shadowGlow)"
              stroke={color}
              strokeWidth="2.8"
            />
            <path
              d={syncedShadow.path}
              fill="none"
              stroke="rgba(255,255,255,.5)"
              strokeWidth="0.8"
              strokeDasharray="6 8"
            />
            {objectType === "torus" && !syncedShadow.isClipped && (
              <ellipse
                cx="150"
                cy="120"
                rx="34"
                ry="28"
                fill="rgba(5,7,19,.92)"
                stroke="rgba(255,255,255,.34)"
                strokeWidth="1.2"
              />
            )}
            <text
              x="150"
              y="214"
              textAnchor="middle"
              fill="rgba(241,247,255,.58)"
              fontSize="10"
              fontWeight="800"
            >
              {syncedShadow.isClipped
                ? tx(language, "proyectando la forma recortada")
                : tx(language, "proyectando la forma completa")}
            </text>
          </>
        ) : (
          <text
            x="150"
            y="124"
            textAnchor="middle"
            fill="rgba(241,247,255,.55)"
            fontSize="14"
            fontWeight="700"
          >
            {projection ? tx(language, "Sin huella visible") : tx(language, "Activa la proyección")}
          </text>
        )}
      </svg>
      <p>
        {tx(language, "Esta huella usa la misma rotación y el mismo corte que la escena 3D. Si mueves el plano o giras la forma, la sombra cambia con ella.")}
      </p>
    </div>
  );
}

function PointFreedomSandbox({
  dimensionLevel,
  onDimensionChange,
  language,
}: {
  dimensionLevel: number;
  onDimensionChange: (value: number) => void;
  language: string;
}) {
  const [point, setPoint] = useState({ x: 50, y: 50 });
  const [tubeAngle, setTubeAngle] = useState(34);
  const [tubeX, setTubeX] = useState(42);

  const handleSurfaceMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    if (dimensionLevel <= 1) {
      setPoint({ x: Math.max(8, Math.min(92, x)), y: 50 });
      return;
    }
    setPoint({
      x: Math.max(8, Math.min(92, x)),
      y: Math.max(12, Math.min(88, y)),
    });
  };

  const handleTubeMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setTubeX(Math.max(10, Math.min(90, x)));
    setTubeAngle(Math.round(((y - 50) / 100) * 360));
  };

  return (
    <div
      className="point-freedom-sandbox"
      aria-label={language === "en" ? "Point lab with dimensional freedom" : "Laboratorio de punto con libertad dimensional"}
    >
      <div
        className="point-freedom-stage"
        onPointerMove={(event) =>
          event.buttons === 1 && handleSurfaceMove(event)
        }
        onPointerDown={handleSurfaceMove}
      >
        <span className="freedom-axis freedom-axis-x" />
        {dimensionLevel >= 2 && (
          <span className="freedom-axis freedom-axis-y" />
        )}
        {dimensionLevel >= 3 && <span className="freedom-depth-hint" />}
        <span
          className="freedom-point"
          style={{
            left: `${point.x}%`,
            top: `${dimensionLevel <= 1 ? 50 : point.y}%`,
          }}
        />
        <p>
          {dimensionLevel === 1
            ? language === "en" ? "1D: like a railway track, you only move forward or backward." : "1D: como una vía de tren, solo avanzas o retrocedes."
            : dimensionLevel === 2
              ? language === "en" ? "2D: like a sheet of paper, you can move across the surface." : "2D: como una hoja de papel, puedes moverte sobre la superficie."
              : language === "en" ? "3D: like a room, depth appears in addition to surface." : "3D: como una habitación, aparece profundidad además de la superficie."}
        </p>
      </div>
      <div
        className="tube-freedom-stage"
        onPointerMove={(event) => event.buttons === 1 && handleTubeMove(event)}
        onPointerDown={handleTubeMove}
      >
        <span className="tube-body" />
        <span className="tube-longitudinal" />
        <span
          className="tube-ring"
          style={{
            left: `${tubeX}%`,
            transform: `translate(-50%, -50%) rotate(${tubeAngle}deg)`,
          }}
        />
        <span
          className="tube-ant"
          style={{
            left: `${tubeX}%`,
            top: `${50 + Math.sin((tubeAngle * Math.PI) / 180) * 24}%`,
          }}
        />
        <p>
          <b>{language === "en" ? "Rolled-up dimension:" : "Dimensión enrollada:"}</b> {language === "en" ? "drag horizontally to move forward; drag up/down to go around the tube; diagonal creates a helix." : "arrastra horizontal para avanzar; arrastra arriba/abajo para rodear el tubo; diagonal crea una hélice."}
        </p>
      </div>
      <div
        className="point-freedom-buttons"
        role="group"
        aria-label={language === "en" ? "Change point dimension" : "Cambiar dimensión del punto"}
      >
        {[1, 2, 3].map((value) => (
          <button
            key={value}
            className={dimensionLevel === value ? "is-selected" : ""}
            onClick={() => onDimensionChange(value)}
          >
            {value}D
          </button>
        ))}
      </div>
    </div>
  );
}

export function FreeLabScene({ meta }: FreeLabSceneProps) {
  const { language } = useLanguage();
  const [dimensionLevel, setDimensionLevel] = useState(3);
  const [objectType, setObjectType] = useState<FreeLabObject>("sphere");
  const [cut, setCut] = useState(0);
  const [cutTiltX, setCutTiltX] = useState(0);
  const [cutTiltZ, setCutTiltZ] = useState(0);
  const [projection, setProjection] = useState(false);
  const [seeds, setSeeds] = useState(8);
  const [intensity, setIntensity] = useState(62);
  const [activeTool, setActiveTool] = useState<GuideTool>("dimension");
  const [labView, setLabView] = useState<LabView>("shape");
  const [objectRotation, setObjectRotation] = useState<Rotation2D>({
    x: 0.35,
    y: 0,
  });
  const [activePhase, setActivePhase] = useState<LearningPhase>("look");
  const [completedLabMissions, setCompletedLabMissions] = useState<Set<LabView>>(
    new Set(),
  );
  const [isDemoRunning, setIsDemoRunning] = useState(false);
  const [tutorMode, setTutorMode] = useState<TutorMode>("simple");
  const [isMicroLessonOpen, setIsMicroLessonOpen] = useState(true);

  const explanation = useMemo(
    () => dimensionCopy[dimensionLevel],
    [dimensionLevel],
  );
  const activeGuide = guideTools[activeTool];
  const activeLabCopy = labViewCopy[labView];
  const activeExample = everydayExamples[labView];
  const activeMission = visualMissions[labView];
  const activePhaseCopy = learningPhases[activePhase];
  const activeMistake = commonMistakes[labView];
  const cutStatus = getCutStatus(dimensionLevel, objectType, cut);
  const isContactReal =
    dimensionLevel >= 3 &&
    (cutStatus.tone === "active" || cutStatus.tone === "violet");
  const showCutControls =
    labView === "cut" || labView === "compare" || labView === "explore";
  const showShadowPanel =
    labView === "shadow" || labView === "compare" || labView === "explore";
  const showAdvancedControls = labView === "explore";
  const isShapeOnly = labView === "shape";

  const contextualHint = activeLabCopy.instruction;
  const tutorCopy = buildTutorCopy({
    labView,
    objectType,
    dimensionLevel,
    cutStatus,
    projection,
    isContactReal,
    mode: tutorMode,
    language,
  });

  const whatYouSee = useMemo(() => {
    if (labView === "shape") {
      return {
        title: "Estás viendo una forma completa",
        rows: [
          ["Objeto", objectCopy[objectType]],
          ["Acción", "Girar y reconocer volumen"],
          ["Resultado", "Todavía no hay corte ni sombra"],
        ],
      };
    }
    if (labView === "point") {
      return {
        title: "Estás moviendo un punto con reglas",
        rows: [
          ["Objeto", "Punto"],
          [
            "Acción",
            dimensionLevel === 1
              ? "Solo línea"
              : dimensionLevel === 2
                ? "Solo superficie"
                : "Volumen / tubo",
          ],
          ["Resultado", "La dimensión limita la libertad"],
        ],
      };
    }
    if (labView === "cut") {
      return {
        title: "Estás viendo un corte",
        rows: [
          ["Objeto", objectCopy[objectType]],
          ["Herramienta", "Plano de corte"],
          ["Resultado", cutStatus.title],
        ],
      };
    }
    if (labView === "shadow") {
      return {
        title: "Estás viendo una sombra 2D",
        rows: [
          ["Objeto", objectCopy[objectType]],
          ["Acción", "Proyección"],
          [
            "Resultado",
            projection ? "Huella plana visible" : "Proyección apagada",
          ],
        ],
      };
    }
    if (labView === "compare") {
      return {
        title: "Estás comparando dos operaciones",
        rows: [
          ["Izquierda", "Corte dentro del objeto"],
          ["Derecha", "Sombra sobre un panel"],
          ["Clave", "No son lo mismo"],
        ],
      };
    }
    return {
      title: "Estás explorando libremente",
      rows: [
        ["Objeto", objectCopy[objectType]],
        ["Herramientas", "Corte, sombra y giro"],
        ["Consejo", "Usa Centrar y explicar si hay caos"],
      ],
    };
  }, [labView, objectType, cutStatus.title, projection]);

  const activateView = (view: LabView) => {
    setLabView(view);
    if (view === "shape") {
      setProjection(false);
      setCut(0);
      setCutTiltX(0);
      setCutTiltZ(0);
      setIntensity(52);
      return;
    }
    if (view === "point") {
      setProjection(false);
      setDimensionLevel(2);
      setCut(0);
      setCutTiltX(0);
      setCutTiltZ(0);
      setIntensity(58);
      return;
    }
    if (view === "cut") {
      setProjection(false);
      setDimensionLevel(3);
      setCut(0);
      setIntensity(62);
      return;
    }
    if (view === "shadow") {
      setProjection(true);
      setDimensionLevel(3);
      setCut(0);
      setIntensity(58);
      return;
    }
    if (view === "compare") {
      setProjection(true);
      setDimensionLevel(3);
      setIntensity(66);
      return;
    }
    setProjection(true);
    setDimensionLevel(3);
    setIntensity(78);
  };

  const applyTool = (tool: GuideTool) => {
    setActiveTool(tool);
    if (tool === "dimension") {
      activateView("shape");
      setDimensionLevel(1);
      setObjectType("sphere");
      setObjectRotation({ x: 0, y: 0 });
    }
    if (tool === "cut") {
      activateView("cut");
      setDimensionLevel(3);
      setObjectType("sphere");
      setObjectRotation({ x: 0.35, y: 0.2 });
    }
    if (tool === "projection") {
      activateView("shadow");
      setObjectType("cube");
      setObjectRotation({ x: 0.45, y: 0.65 });
    }
    if (tool === "free") {
      activateView("compare");
      setObjectType("torus");
      setCut(0);
      setCutTiltX(0);
      setCutTiltZ(0);
      setSeeds((current) => Math.max(current, 14));
      setObjectRotation({ x: 0.92, y: 0.2 });
    }
  };

  const resetLab = () => {
    setDimensionLevel(3);
    setObjectType("sphere");
    setCut(0);
    setCutTiltX(0);
    setCutTiltZ(0);
    setProjection(false);
    setSeeds(8);
    setIntensity(62);
    setActiveTool("dimension");
    setLabView("shape");
    setObjectRotation({ x: 0.35, y: 0 });
  };

  const centerCurrentScene = () => {
    setDimensionLevel((current) => Math.max(3, current));
    setSeeds(8);
    if (labView === "shape") {
      setProjection(false);
      setCut(0);
      setCutTiltX(0);
      setCutTiltZ(0);
    } else if (labView === "cut") {
      setProjection(false);
      setCut(0);
      setCutTiltX(0);
      setCutTiltZ(0);
    } else {
      setProjection(true);
      setCut(0);
      setCutTiltX(0);
      setCutTiltZ(0);
    }
    setIntensity(labView === "explore" ? 78 : 64);
    if (objectType === "cube") {
      setObjectRotation({ x: 0.52, y: 0.62 });
      return;
    }
    if (objectType === "torus") {
      setObjectRotation({ x: 0.92, y: 0.2 });
      return;
    }
    setObjectRotation({ x: 0.35, y: 0 });
  };

  const runBeforeAfter = () => {
    const sequence: LabView[] = ["shape", "point", "cut", "shadow", "compare"];
    const currentIndex = sequence.indexOf(labView);
    const nextView = sequence[(currentIndex + 1) % sequence.length];
    activateView(nextView);
    if (nextView === "cut") {
      setCut(0);
      setCutTiltX(0);
      setCutTiltZ(0);
    }
  };

  const markCurrentMission = () => {
    setCompletedLabMissions((current) => new Set(current).add(labView));
    setActivePhase("check");
  };

  const precisionRows = [
    ["Contacto", isContactReal ? "Sí · geometría tocándose" : "No / no aplicado"],
    ["Corte real", isContactReal ? cutStatus.title : "Sin sección visible"],
    ["Sombra", projection ? "Activa y sincronizada" : "Apagada"],
    ["Plano", showCutControls ? "Independiente y manipulable" : "Oculto para reducir ruido"],
  ];

  useEffect(() => {
    setActivePhase("look");
  }, [labView]);

  useEffect(() => {
    if (!isDemoRunning) return;
    const sequence: LabView[] = ["shape", "point", "cut", "shadow", "compare"];
    const timers = sequence.map((view, index) =>
      window.setTimeout(() => {
        activateView(view);
        setActivePhase(index < 2 ? "touch" : index < 4 ? "discover" : "check");
        if (index === sequence.length - 1) {
          window.setTimeout(() => setIsDemoRunning(false), 900);
        }
      }, index * 1550),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [isDemoRunning]);

  const visual = (
    <div
      className={`free-lab-wrap free-lab-wrap--guided free-lab-wrap--v094 free-lab-wrap--v10 free-lab-wrap--v11 free-lab-wrap--v12 free-lab-wrap--v26`}
    >
      <div className="free-lab-hero-card free-lab-hero-card--v08 free-lab-hero-card--v11">
        <span>{tx(language, "Modo laboratorio · v2.2 First-Time UX")}</span>
        <strong>{tx(language, explanation.title)}</strong>
        <p>{tx(language, explanation.body)}</p>
      </div>

      <div
        className="lab-focus-board"
        aria-label={tx(language, "Guía de claridad del laboratorio")}
      >
        <article className="lab-current-view-card">
          <span>{tx(language, activeLabCopy.kicker)}</span>
          <strong>{tx(language, activeLabCopy.title)}</strong>
          <p>{tx(language, activeLabCopy.instruction)}</p>
        </article>
        <article className="lab-what-card">
          <span>{tx(language, "Qué estás viendo")}</span>
          <strong>{tx(language, whatYouSee.title)}</strong>
          <dl>
            {whatYouSee.rows.map(([label, value]) => (
              <div key={label}>
                <dt>{tx(language, label)}</dt>
                <dd>{tx(language, value)}</dd>
              </div>
            ))}
          </dl>
        </article>
        <article className="lab-next-card">
          <span>{tx(language, "Siguiente idea")}</span>
          <p>{tx(language, activeLabCopy.next)}</p>
          <button onClick={runBeforeAfter}>{tx(language, "Ver diferencia")}</button>
        </article>
      </div>

      <div className="learning-flow-v13" aria-label={tx(language, "Flujo didáctico mirar tocar descubrir comprobar")}>
        <div className="learning-flow-v13__steps" role="group" aria-label={tx(language, "Fases de aprendizaje")}>
          {(Object.keys(learningPhases) as LearningPhase[]).map((phase) => (
            <button
              key={phase}
              className={activePhase === phase ? "is-selected" : ""}
              onClick={() => setActivePhase(phase)}
            >
              {tx(language, learningPhases[phase].label)}
            </button>
          ))}
        </div>
        <article>
          <span>{tx(language, "Ahora")}</span>
          <strong>{tx(language, activePhaseCopy.title)}</strong>
          <p>{tx(language, activePhaseCopy.body)}</p>
        </article>
      </div>

      <section className="visual-tutor-v20" aria-label={tx(language, "Tutor visual")}>
        <div className="visual-tutor-v20__main">
          <span>{tx(language, "Tutor visual")}</span>
          <strong>{tx(language, "Qué está pasando")}</strong>
          <p>{tutorCopy}</p>
        </div>
        <div className="visual-tutor-v20__modes" aria-label={tx(language, "Elige tono")}>
          {(Object.keys(tutorModeLabels) as TutorMode[]).map((mode) => (
            <button
              key={mode}
              className={tutorMode === mode ? "is-selected" : ""}
              onClick={() => setTutorMode(mode)}
            >
              {tx(language, tutorModeLabels[mode])}
            </button>
          ))}
        </div>
        <button
          className="visual-tutor-v20__lesson-toggle"
          onClick={() => setIsMicroLessonOpen((current) => !current)}
        >
          {isMicroLessonOpen ? tx(language, "Ocultar mini lección") : tx(language, "Ver mini lección")}
        </button>
        {isMicroLessonOpen && (
          <div className="visual-tutor-v20__lesson">
            <article>
              <span>{tx(language, "Lección de 30 segundos")}</span>
              <p>{tx(language, activeMistake.shortLesson)}</p>
            </article>
            <article>
              <span>{tx(language, "Error común")}</span>
              <p>{tx(language, activeMistake.mistake)}</p>
            </article>
            <article>
              <span>{tx(language, "Corrección")}</span>
              <p>{tx(language, activeMistake.correction)}</p>
            </article>
          </div>
        )}
      </section>

      <div className="ux-clarity-grid-v13" aria-label={tx(language, "Misiones, ejemplos y precisión del laboratorio")}>
        <article className="clarity-card-v13 clarity-card-v13--mission">
          <span>{tx(language, activeMission.title)}</span>
          <strong>{completedLabMissions.has(labView) ? tx(language, "Misión entendida") : tx(language, activeLabCopy.title)}</strong>
          <p>{tx(language, completedLabMissions.has(labView) ? activeMission.success : activeMission.task)}</p>
          <button onClick={markCurrentMission}>
            {completedLabMissions.has(labView) ? tx(language, "Revisar idea") : tx(language, "Marcar como entendido")}
          </button>
        </article>
        <article className="clarity-card-v13 clarity-card-v13--example">
          <span>{tx(language, "Vida cotidiana")}</span>
          <strong>{tx(language, activeExample.title)}</strong>
          <p>{tx(language, activeExample.example)}</p>
          <em>{tx(language, activeExample.lesson)}</em>
        </article>
        <article className="clarity-card-v13 clarity-card-v13--precision">
          <span>{tx(language, "Estado de precisión")}</span>
          <strong>{tx(language, objectCopy[objectType])} · {tx(language, labViewCopy[labView].title)}</strong>
          <dl>
            {precisionRows.map(([label, value]) => (
              <div key={label}>
                <dt>{tx(language, label)}</dt>
                <dd>{tx(language, value)}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>

      <div
        className="guided-view-tabs"
        role="group"
        aria-label={tx(language, "Ruta paso a paso del laboratorio")}
      >
        {(
          [
            ["shape", language === "en" ? "1 · Shape" : "1 · Forma"],
            ["point", language === "en" ? "2 · Point" : "2 · Punto"],
            ["cut", language === "en" ? "3 · Slice" : "3 · Corte"],
            ["shadow", language === "en" ? "4 · Shadow" : "4 · Sombra"],
            ["compare", language === "en" ? "5 · Compare" : "5 · Comparar"],
            ["explore", language === "en" ? "6 · Explore" : "6 · Explorar"],
          ] as [LabView, string][]
        ).map(([view, label]) => (
          <button
            key={view}
            className={labView === view ? "is-selected" : ""}
            onClick={() => activateView(view)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={`dual-lab-stage dual-lab-stage--${labView}`}>
        <div className="dual-lab-main">
          <div className="dual-lab-label">
            <span>{tx(language, activeLabCopy.kicker)}</span>
            <strong>
              {isShapeOnly
                ? tx(language, "Objeto completo")
                : labView === "shadow"
                  ? tx(language, "Referencia 3D")
                  : tx(language, "Objeto + plano de corte")}
            </strong>
          </div>
          {labView === "point" ? (
            <PointFreedomSandbox
              dimensionLevel={dimensionLevel}
              onDimensionChange={setDimensionLevel}
              language={language}
            />
          ) : (
            <DimensionalCanvas
              camera={[0, 0, 6.6]}
              label={tx(language, "Escena 3D guiada con objeto y plano de corte independiente")}
            >
              <FreeLabModel
                dimensionLevel={dimensionLevel}
                objectType={objectType}
                cut={isShapeOnly ? 120 : cut}
                cutTiltX={isShapeOnly ? 0 : cutTiltX}
                cutTiltZ={isShapeOnly ? 0 : cutTiltZ}
                projection={projection}
                seeds={seeds}
                intensity={intensity}
                showProjectionInScene={false}
                enableCuttingPlane={showCutControls}
                rotationControl={objectRotation}
                onRotationControlChange={setObjectRotation}
                onObjectRotationChange={setObjectRotation}
                onCutChange={(delta) =>
                  setCut((current) =>
                    Math.max(-80, Math.min(80, Math.round(current + delta))),
                  )
                }
                onCutTiltChange={(delta) => {
                  if (typeof delta.x === "number")
                    setCutTiltX((current) =>
                      Math.max(
                        -55,
                        Math.min(55, Math.round(current + delta.x!)),
                      ),
                    );
                  if (typeof delta.z === "number")
                    setCutTiltZ((current) =>
                      Math.max(
                        -70,
                        Math.min(70, Math.round(current + delta.z!)),
                      ),
                    );
                }}
              />
            </DimensionalCanvas>
          )}
          {!isShapeOnly && labView !== "point" && (
            <div
              className={`section-status-pill section-status-pill--${cutStatus.tone}`}
            >
              <strong>{tx(language, cutStatus.title)}</strong>
              <span>{tx(language, cutStatus.detail)}</span>
            </div>
          )}
          <div className="contextual-hint-pill">{contextualHint}</div>
        </div>

        {showShadowPanel && (
          <aside
            className="dual-lab-side"
            aria-label={tx(language, "Panel de proyección limpia")}
          >
            <ShadowPreview
              objectType={objectType}
              dimensionLevel={dimensionLevel}
              rotation={objectRotation}
              projection={projection}
              cut={cut}
              cutTiltX={cutTiltX}
              cutTiltZ={cutTiltZ}
              language={language}
              applyCut={labView === "compare" || labView === "explore"}
            />
            <div className="projection-principle-card">
              <span>{tx(language, "Regla visual")}</span>
              <p>
                <b>{tx(language, "Corte")}</b> {tx(language, "y")} <b>{tx(language, "sombra")}</b> {tx(language, "no son lo mismo. Primero aprende cada idea por separado; después compáralas.")}
              </p>
            </div>
          </aside>
        )}
      </div>

      <div
        className="lab-guided-tools lab-guided-tools--v11"
        aria-label={tx(language, "Acciones guiadas del laboratorio")}
      >
        {(Object.keys(guideTools) as GuideTool[]).map((tool) => (
          <button
            key={tool}
            className={activeTool === tool ? "is-selected" : ""}
            onClick={() => applyTool(tool)}
          >
            <strong>{tx(language, guideTools[tool].title)}</strong>
            <span>{tx(language, guideTools[tool].description)}</span>
          </button>
        ))}
      </div>

      <div className="active-tool-explainer active-tool-explainer--v11">
        <span>{tx(language, activeGuide.actionLabel)}</span>
        <p>{tx(language, activeGuide.description)}</p>
      </div>

      <div className="free-lab-controls free-lab-controls--v094 free-lab-controls--v11">
        <label className="range-control range-control--free">
          <span>{tx(language, "Dimensión visual")}: {dimensionLevel}D</span>
          <input
            type="range"
            min="1"
            max="4"
            step="1"
            value={dimensionLevel}
            onChange={(event) => setDimensionLevel(Number(event.target.value))}
          />
        </label>

        {showCutControls && (
          <>
            <label className="range-control range-control--free">
              <span>{tx(language, "Posición del plano")}: {cut > 0 ? `+${cut}` : cut}</span>
              <input
                type="range"
                min="-80"
                max="80"
                value={cut}
                onChange={(event) => setCut(Number(event.target.value))}
              />
            </label>

            <label className="range-control range-control--free">
              <span>{tx(language, "Inclinación del plano")}: {cutTiltX}°</span>
              <input
                type="range"
                min="-55"
                max="55"
                value={cutTiltX}
                onChange={(event) => setCutTiltX(Number(event.target.value))}
              />
            </label>

            <label className="range-control range-control--free">
              <span>{tx(language, "Giro del plano")}: {cutTiltZ}°</span>
              <input
                type="range"
                min="-70"
                max="70"
                value={cutTiltZ}
                onChange={(event) => setCutTiltZ(Number(event.target.value))}
              />
            </label>
          </>
        )}

        <label className="range-control range-control--free">
          <span>{tx(language, "Giro horizontal")}: {Math.round(objectRotation.y * 57)}°</span>
          <input
            type="range"
            min="-180"
            max="180"
            value={Math.round(objectRotation.y * 57)}
            onChange={(event) =>
              setObjectRotation((current) => ({
                ...current,
                y: Number(event.target.value) / 57,
              }))
            }
          />
        </label>

        <label className="range-control range-control--free">
          <span>{tx(language, "Giro vertical")}: {Math.round(objectRotation.x * 57)}°</span>
          <input
            type="range"
            min="-120"
            max="120"
            value={Math.round(objectRotation.x * 57)}
            onChange={(event) =>
              setObjectRotation((current) => ({
                ...current,
                x: Number(event.target.value) / 57,
              }))
            }
          />
        </label>

        {showAdvancedControls && (
          <label className="range-control range-control--free">
            <span>{tx(language, "Intensidad del campo")}: {intensity}%</span>
            <input
              type="range"
              min="0"
              max="100"
              value={intensity}
              onChange={(event) => setIntensity(Number(event.target.value))}
            />
          </label>
        )}
      </div>

      <div className="free-lab-action-grid free-lab-action-grid--v094 free-lab-action-grid--v11">
        <div
          className="segmented-control segmented-control--three"
          role="group"
          aria-label={tx(language, "Elegir objeto del laboratorio")}
        >
          {(["sphere", "cube", "torus"] as FreeLabObject[]).map((shape) => (
            <button
              key={shape}
              className={objectType === shape ? "is-selected" : ""}
              onClick={() => {
                setObjectType(shape);
                if (shape === "cube" || shape === "torus") setDimensionLevel(3);
              }}
            >
              {tx(language, objectCopy[shape])}
            </button>
          ))}
        </div>

        <button
          className="lab-toggle lab-toggle--primary"
          onClick={centerCurrentScene}
        >{tx(language, "Centrar y explicar")}</button>

        <button className="lab-toggle" onClick={runBeforeAfter}>{tx(language, "Ver diferencia")}</button>

        <button
          className={`lab-toggle ${projection ? "is-active" : ""}`}
          onClick={() => setProjection((current) => !current)}
        >
          {projection ? tx(language, "Huella 2D visible") : tx(language, "Mostrar huella 2D")}
        </button>

        {showAdvancedControls && (
          <button
            className="lab-toggle"
            onClick={() => setSeeds((current) => Math.min(22, current + 2))}
          >{tx(language, "Añadir partículas")}</button>
        )}

        <button
          className={`lab-toggle ${isDemoRunning ? "is-active" : ""}`}
          onClick={() => setIsDemoRunning((current) => !current)}
        >
          {isDemoRunning ? tx(language, "Pausar demo") : tx(language, "Demo inteligente")}
        </button>

        <button className="lab-toggle" onClick={resetLab}>{tx(language, "Reiniciar")}</button>
      </div>

      <div className="free-lab-learning-strip free-lab-learning-strip--v08 free-lab-learning-strip--v11">
        <span>
          <b>{tx(language, "Forma")}</b> {tx(language, "primero")}
        </span>
        <span>
          <b>{tx(language, "Punto")}</b> {tx(language, "con reglas")}
        </span>
        <span>
          <b>{tx(language, "Corte")}</b> {tx(language, "exacto")}
        </span>
        <span>
          <b>{tx(language, "Sombra")}</b> {tx(language, "separada")}
        </span>
        <span>
          <b>{tx(language, "Comparar")}</b> {tx(language, "al final")}
        </span>
      </div>
    </div>
  );

  return (
    <SceneShell
      meta={meta}
      text={tx(language, "El laboratorio v2.7 coloca primero la escena interactiva y después los controles: toca la forma, cambia una opción debajo y observa una consecuencia clara.")}
      visual={visual}
    />
  );
}
