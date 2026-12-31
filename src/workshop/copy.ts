import type { Language } from '../i18n';
import type { Template } from './geometry';

const templatesEs: Record<Template,string> = {
  empty:'Desde cero',point:'Punto',line:'Segmento',triangle:'Triángulo',house:'Casa',cube:'Cubo',pyramid:'Pirámide',tesseract:'Teseracto'
};
const templatesEn: Record<Template,string> = {
  empty:'From scratch',point:'Point',line:'Line segment',triangle:'Triangle',house:'House',cube:'Cube',pyramid:'Pyramid',tesseract:'Tesseract'
};
const es = {
  stage:'Taller libre · 0D–4D',title:'Imagina una figura. Dale dimensiones.',
  intro:'Dibuja puntos y aristas, extiende tu diseño en nuevos ejes y observa sus sombras en seis planos. No hace falta saber programar ni usar fórmulas.',
  exampleTitle:'Una primera prueba',example:'Carga la casa, extiéndela en Z y después en W. Gira en el plano XW: una coordenada invisible comienza a influir en sus sombras.',
  saved:'Guardado en este navegador',notSaved:'No se pudo guardar en este navegador',templates:templatesEs,template:'Plantilla inicial',load:'Cargar',name:'Nombre de tu figura',untitled:'Mi figura',
  vertices:'vértices',vertex:'vértice',edges:'aristas',edgeSingular:'arista',positions:'posiciones',jumpProjection:'Ver proyecciones',jumpEditor:'Volver al dibujo',step1:'01 · Construye',editorTitle:'Tu mesa de dibujo',editorInfo:'Elige dos ejes para dibujar sobre ellos. Las demás coordenadas se conservan al editar.',
  plane:'Plano de edición',draw:'Dibujar',move:'Mover',edge:'Unir / separar',drawHelp:'Pulsa en la cuadrícula para añadir un punto unido al seleccionado. Pulsa otro punto para conectarlos o cerrar el contorno.',
  moveHelp:'Selecciona y arrastra un punto para cambiar sus dos coordenadas visibles. También puedes editar sus cuatro números.',
  edgeHelp:'Selecciona dos puntos: si están unidos se separan; si no, se crea una arista.',
  editorAria:'Cuadrícula de edición de la figura',newStroke:'Nuevo trazo',newPoint:'Añadir punto',undo:'Deshacer',redo:'Rehacer',
  emptyCanvas:'Toca la cuadrícula para empezar',selection:'Vértice seleccionado',unselected:'Sin selección',selectVertex:'Selecciona un vértice',
  inherit:'Un punto nuevo hereda las otras coordenadas del seleccionado; si no hay selección, valen 0.',
  coordinates:'Coordenadas del vértice',axisW:'W es una cuarta coordenada espacial matemática, no el tiempo.',delete:'Eliminar vértice',connectTo:'Unir / separar con',toggleEdge:'Cambiar arista',
  extrusion:'Extiende tu figura',extrudeHelp:'Duplica los puntos en otro eje y une cada punto a su copia. No crea caras ni relleno.',
  extent:'Distancia',extendZ:'Extender en Z',extendW:'Extender en W',extendError:'No se pudo extender: usa una distancia distinta de cero, mantén coordenadas entre −6 y 6 y respeta el límite de la figura.',
  limit:'Límite: 96 vértices, 512 aristas y coordenadas de −6 a 6.',limitReached:'Límite alcanzado. Elimina puntos o aristas antes de continuar.',
  imported:'Figura importada.',importError:'Archivo no válido. Usa un JSON exportado por el taller, con coordenadas y aristas válidas.',import:'Importar JSON',export:'Exportar JSON',files:'Tu diseño se queda aquí. Exporta una copia para conservarlo o compartirlo.',
  step2:'02 · Explora',projectionTitle:'Una forma, muchas perspectivas',projectionIntro:'Los giros cambian todas las proyecciones a la vez. Tu diseño original no se modifica.',spaceView:'Vista tridimensional',spaceCaption:'Proyección de cuatro coordenadas a tres, representada como un modelo de aristas.',
  projection:'Tipo de proyección 4D → 3D',orthographic:'Ortográfica · XYZ',perspective:'Perspectiva desde W',orthoInfo:'Se conservan X, Y, Z y se omite W. Dos puntos distintos pueden proyectarse en el mismo sitio.',
  perspectiveInfo:'Los puntos con W positivo aparecen más cerca y más grandes; es una proyección matemática, no una mirada real a 4D.',
  camera:'Cámara',cameraYaw:'Giro horizontal',cameraPitch:'Giro vertical',cameraReset:'Centrar cámara',dragHint:'Arrastra la figura para verla desde otro ángulo.',
  rotate:'Gira el objeto',rotationPlane:'Plano de giro',angle:'Ángulo',resetRotations:'Restablecer giros',rotationHint:'Cada giro mezcla las dos coordenadas del plano seleccionado, sin cambiar las distancias. Se aplican en orden XY, XZ, YZ, XW, YW, ZW.',
  compare:'Seis sombras del mismo objeto',compareInfo:'Proyecciones ortográficas a los seis planos de coordenadas. Todas usan la misma escala y muestran los mismos puntos y aristas.',
  axisPlane:'Plano',coincident:'Vértices superpuestos',planeHint:'Las coordenadas no mostradas se omiten, no se ponen a cero en el objeto original.',
  step3:'03 · Corta',sliceTitle:'Corte transversal',sliceIntro:'Desplaza un hiperplano perpendicular a uno de los ejes. Solo mostramos lo que toca el esqueleto de puntos y aristas, no la sección de un sólido.',
  cuttingAxis:'Eje perpendicular al corte',cutLevel:'Posición del corte',intersections:'puntos de contacto',contained:'aristas contenidas',noCut:'El corte no toca la figura en esta posición.',cutAxes:'Coordenadas que quedan en el corte',
  emptyView:'Añade puntos para ver la figura.',units:'unidades',showLabels:'Etiquetas de vértices',
  notice:'Modelo matemático: los puntos y aristas viven en R⁴. Las sombras 2D o 3D son representaciones de menor dimensión, no evidencias de dimensiones físicas extra.',
};
const en: typeof es = {
  stage:'Free workshop · 0D–4D',title:'Imagine a shape. Give it dimensions.',
  intro:'Draw points and edges, extend your design along new axes and observe its shadows on six planes. No coding or formulas needed.',
  exampleTitle:'A first experiment',example:'Load the house, extend it along Z and then W. Rotate in the XW plane: an invisible coordinate starts influencing the shadows.',
  saved:'Saved in this browser',notSaved:'Could not save in this browser',templates:templatesEn,template:'Starter template',load:'Load',name:'Name your shape',untitled:'My shape',
  vertices:'vertices',vertex:'vertex',edges:'edges',edgeSingular:'edge',positions:'locations',jumpProjection:'View projections',jumpEditor:'Back to drawing',step1:'01 · Build',editorTitle:'Your drawing board',editorInfo:'Choose two axes to draw on. Other coordinates remain unchanged when editing.',
  plane:'Editing plane',draw:'Draw',move:'Move',edge:'Join / separate',drawHelp:'Tap the grid to add a point joined to the selected one. Tap another point to connect or close the outline.',
  moveHelp:'Select and drag a point to change its two visible coordinates. You can also edit its four numbers.',
  edgeHelp:'Select two points: if joined, they separate; otherwise an edge is created.',
  editorAria:'Shape drawing grid',newStroke:'New stroke',newPoint:'Add point',undo:'Undo',redo:'Redo',
  emptyCanvas:'Tap the grid to start',selection:'Selected vertex',unselected:'No selection',selectVertex:'Select a vertex',
  inherit:'A new point inherits the other coordinates of the selected point; with no selection, they are 0.',
  coordinates:'Vertex coordinates',axisW:'W is a mathematical fourth spatial coordinate, not time.',delete:'Delete vertex',connectTo:'Join / separate with',toggleEdge:'Change edge',
  extrusion:'Extend your shape',extrudeHelp:'Copy the points along another axis and join each point to its copy. No faces or solid fill are created.',
  extent:'Distance',extendZ:'Extend along Z',extendW:'Extend along W',extendError:'Could not extend: use a nonzero distance, keep coordinates between −6 and 6 and respect the shape limit.',
  limit:'Limit: 96 vertices, 512 edges and coordinates from −6 to 6.',limitReached:'Limit reached. Remove points or edges before continuing.',
  imported:'Shape imported.',importError:'Invalid file. Use JSON exported by the workshop, with valid coordinates and edges.',import:'Import JSON',export:'Export JSON',files:'Your design stays here. Export a copy to keep or share it.',
  step2:'02 · Explore',projectionTitle:'One shape, many perspectives',projectionIntro:'Rotations change all projections at once. Your original design is not modified.',spaceView:'Three-dimensional view',spaceCaption:'Four coordinates projected to three, shown as a wireframe model.',
  projection:'4D → 3D projection type',orthographic:'Orthographic · XYZ',perspective:'Perspective from W',orthoInfo:'X, Y, Z are kept and W is omitted. Two distinct points can project to the same location.',
  perspectiveInfo:'Points with positive W appear closer and larger; this is a mathematical projection, not an actual view into 4D.',
  camera:'Camera',cameraYaw:'Horizontal orbit',cameraPitch:'Vertical orbit',cameraReset:'Center camera',dragHint:'Drag the shape to see it from another angle.',
  rotate:'Rotate the object',rotationPlane:'Rotation plane',angle:'Angle',resetRotations:'Reset rotations',rotationHint:'Each rotation mixes the two coordinates of the selected plane without changing distances. Applied in order XY, XZ, YZ, XW, YW, ZW.',
  compare:'Six shadows of the same object',compareInfo:'Orthographic projections onto all six coordinate planes. They share the same scale and show the same points and edges.',
  axisPlane:'Plane',coincident:'Overlapping vertices',planeHint:'The coordinates not shown are omitted, not set to zero in the original object.',
  step3:'03 · Slice',sliceTitle:'Cross-section',sliceIntro:'Move a hyperplane perpendicular to one axis. We show only what intersects the wireframe of points and edges, not the section of a solid.',
  cuttingAxis:'Axis perpendicular to the slice',cutLevel:'Slice position',intersections:'contact points',contained:'contained edges',noCut:'The slice does not touch the shape at this position.',cutAxes:'Coordinates remaining in the slice',
  emptyView:'Add points to see the shape.',units:'units',showLabels:'Vertex labels',
  notice:'Mathematical model: the points and edges live in R⁴. The 2D or 3D shadows are lower-dimensional representations, not evidence of physical extra dimensions.',
};
export const workshopCopy: Record<Language,typeof es> = {es,en};
