import { useState } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { DimensionalCanvas } from '../three/DimensionalCanvas';
import { SpaceCubeModel } from '../three/SpaceCubeModel';
import { TesseractProjectionModel } from '../three/TesseractProjectionModel';
import { useLanguage } from '../../i18n';

interface ShadowsSceneProps { meta: SceneMeta; }

export function ShadowsScene({ meta }: ShadowsSceneProps) {
  const { language } = useLanguage();
  const [mode, setMode] = useState<'cube' | 'tesseract'>('cube');
  const copy = language === 'es'
    ? { canvas: 'Proyección tridimensional de un cubo o un tesseracto', aria: 'Cambiar objeto proyectado', cube: 'Cubo 3D', tess: 'Tesseracto 4D', capCube: 'Un objeto 3D puede proyectar una sombra 2D.', capTess: 'El tesseracto no se ve directamente: arrástralo para alterar la proyección 3D de una estructura 4D.', text: 'Una sombra tiene menos dimensiones que el objeto que la produce. Ahora puedes tocar la proyección: al arrastrarla, se revela que no es una imagen plana, sino una estructura manipulable.' }
    : { canvas: 'Three-dimensional projection of a cube or tesseract', aria: 'Change projected object', cube: '3D cube', tess: '4D tesseract', capCube: 'A 3D object can project a 2D shadow.', capTess: 'The tesseract is not seen directly: drag it to alter the 3D projection of a 4D structure.', text: 'A shadow has fewer dimensions than the object that produces it. Now you can touch the projection: when you drag it, you see it is not a flat image but a manipulable structure.' };
  const visual = (
    <div className="shadow-wrap shadow-wrap--three">
      <DimensionalCanvas camera={[0,0,6.5]} label={copy.canvas}>{mode === 'cube' ? <SpaceCubeModel rotation={24}/> : <TesseractProjectionModel/>}</DimensionalCanvas>
      <div className="projection-wall" aria-hidden="true"><span className={mode === 'tesseract' ? 'is-tesseract' : ''}/></div>
      <div className="segmented-control" role="group" aria-label={copy.aria}><button className={mode==='cube'?'is-selected':''} onClick={()=>setMode('cube')}>{copy.cube}</button><button className={mode==='tesseract'?'is-selected':''} onClick={()=>setMode('tesseract')}>{copy.tess}</button></div>
      <p className="visual-caption">{mode === 'cube' ? copy.capCube : copy.capTess}</p>
    </div>
  );
  return <SceneShell meta={meta} text={copy.text} visual={visual} />;
}
