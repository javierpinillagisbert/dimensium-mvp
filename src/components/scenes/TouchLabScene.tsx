import { useState } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { DimensionalCanvas } from '../three/DimensionalCanvas';
import { TactileLabModel, type SectionStatus, type TactileShape } from '../three/TactileLabModel';
import { useLanguage, type Language } from '../../i18n';

interface TouchLabSceneProps { meta: SceneMeta; }

const shapeCopy: Record<Language, Record<TactileShape, string>> = {
  es: {
    sphere: 'Esfera: ahora la huella solo aparece cuando el plano corta realmente la esfera; si el plano se aleja, desaparece.',
    cube: 'Cubo: el corte real puede convertirse en cuadrado, rectángulo, triángulo, pentágono o hexágono según el ángulo del plano.',
    torus: 'Toro: el corte real puede no existir, aparecer como una curva, o dividirse en varias curvas cuando el plano atraviesa el tubo.'
  },
  en: {
    sphere: 'Sphere: the trace appears only when the plane really cuts the sphere; if the plane moves away, it disappears.',
    cube: 'Cube: the real section can become a square, rectangle, triangle, pentagon, or hexagon depending on the plane angle.',
    torus: 'Torus: the real section may not exist, may appear as one curve, or may split into several curves when the plane crosses the tube.'
  }
};

const labels = {
  es: { waiting: 'Esperando corte real', detail: 'Mueve el plano hasta que toque la forma. La sección aparecerá solo si hay intersección geométrica.', canvas: 'Laboratorio táctil con sección geométrica real', instructionTitle: 'v0.9.1 · sección real geométrica', instruction: 'La huella luminosa ya no es decorativa: se calcula desde la malla de la forma y el plano de corte en cada movimiento.', ariaShape: 'Cambiar geometría táctil', sphere: 'Esfera', cube: 'Cubo', torus: 'Toro', pos: 'Posición del plano', tiltV: 'Inclinación vertical', tiltZ: 'Giro del plano', cursor: 'Campo sensible al cursor', planeVisible: 'Plano visible', showPlane: 'Mostrar plano', center: 'Centrar plano', text: 'Esta sala separa con precisión la forma, el plano y la sección. La sección ya no es un dibujo aproximado: aparece solo cuando el plano toca de verdad la geometría. Esto hace que el toro y el cubo sean mucho más claros para explicar cortes reales.' },
  en: { waiting: 'Waiting for a real cut', detail: 'Move the plane until it touches the shape. The section will appear only if there is geometric intersection.', canvas: 'Tactile lab with real geometric section', instructionTitle: 'v0.9.1 · real geometric section', instruction: 'The glowing trace is no longer decorative: it is calculated from the shape mesh and the cutting plane on every movement.', ariaShape: 'Change tactile geometry', sphere: 'Sphere', cube: 'Cube', torus: 'Torus', pos: 'Plane position', tiltV: 'Vertical tilt', tiltZ: 'Plane rotation', cursor: 'Cursor-sensitive field', planeVisible: 'Plane visible', showPlane: 'Show plane', center: 'Center plane', text: 'This room precisely separates the shape, the plane, and the section. The section is no longer an approximate drawing: it appears only when the plane truly touches the geometry. This makes the torus and cube much clearer for explaining real cuts.' }
} as const;

function clampCut(value: number) { return Math.max(-80, Math.min(80, value)); }

export function TouchLabScene({ meta }: TouchLabSceneProps) {
  const { language } = useLanguage();
  const l = labels[language];
  const [shape, setShape] = useState<TactileShape>('cube');
  const [magnetism, setMagnetism] = useState(58);
  const [sliceEnabled, setSliceEnabled] = useState(true);
  const [cutOffset, setCutOffset] = useState(0);
  const [cutTiltX, setCutTiltX] = useState(0);
  const [cutTiltZ, setCutTiltZ] = useState(0);
  const [sectionStatus, setSectionStatus] = useState<SectionStatus>({ mode: 'none', label: l.waiting, detail: l.detail, segments: 0, components: 0 });

  const visual = (
    <div className="touch-lab-wrap">
      <DimensionalCanvas camera={[0,0,6.2]} label={l.canvas}><TactileLabModel shape={shape} magnetism={magnetism} sliceEnabled={sliceEnabled} cutOffset={cutOffset} cutTiltX={cutTiltX} cutTiltZ={cutTiltZ} onCutOffsetChange={(value)=>setCutOffset(clampCut(value))} onSectionChange={setSectionStatus}/></DimensionalCanvas>
      <div className={`section-status-card section-status-card--${sectionStatus.mode}`}><strong>{sectionStatus.label}</strong><span>{sectionStatus.detail}</span></div>
      <div className="touch-instruction-card"><strong>{l.instructionTitle}</strong><span>{l.instruction}</span></div>
      <div className="segmented-control segmented-control--three" role="group" aria-label={l.ariaShape}><button className={shape==='sphere'?'is-selected':''} onClick={()=>setShape('sphere')}>{l.sphere}</button><button className={shape==='cube'?'is-selected':''} onClick={()=>setShape('cube')}>{l.cube}</button><button className={shape==='torus'?'is-selected':''} onClick={()=>setShape('torus')}>{l.torus}</button></div>
      <div className="free-lab-controls free-lab-controls--slice">
        <label className="range-control range-control--compact"><span>{l.pos}: {cutOffset > 0 ? `+${Math.round(cutOffset)}` : Math.round(cutOffset)}</span><input type="range" min="-80" max="80" value={cutOffset} onChange={(event)=>setCutOffset(Number(event.target.value))}/></label>
        <label className="range-control range-control--compact"><span>{l.tiltV}: {cutTiltX}°</span><input type="range" min="-55" max="55" value={cutTiltX} onChange={(event)=>setCutTiltX(Number(event.target.value))}/></label>
        <label className="range-control range-control--compact"><span>{l.tiltZ}: {cutTiltZ}°</span><input type="range" min="-70" max="70" value={cutTiltZ} onChange={(event)=>setCutTiltZ(Number(event.target.value))}/></label>
        <label className="range-control range-control--compact"><span>{l.cursor}: {magnetism}%</span><input type="range" min="0" max="100" value={magnetism} onChange={(event)=>setMagnetism(Number(event.target.value))}/></label>
      </div>
      <div className="free-lab-action-grid free-lab-action-grid--compact"><button className={`lab-toggle ${sliceEnabled?'is-active':''}`} onClick={()=>setSliceEnabled((current)=>!current)}>{sliceEnabled ? l.planeVisible : l.showPlane}</button><button className="lab-toggle" onClick={()=>{setCutOffset(0);setCutTiltX(0);setCutTiltZ(0);}}>{l.center}</button></div>
      <p className="visual-caption visual-caption--wide">{shapeCopy[language][shape]}</p>
    </div>
  );
  return <SceneShell meta={meta} text={l.text} visual={visual} />;
}
