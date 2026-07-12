import { useState } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { DimensionalCanvas } from '../three/DimensionalCanvas';
import { SpaceCubeModel } from '../three/SpaceCubeModel';
import { useLanguage } from '../../i18n';

interface SpaceSceneProps { meta: SceneMeta; }

export function SpaceScene({ meta }: SpaceSceneProps) {
  const { language } = useLanguage();
  const [rotation, setRotation] = useState(32);
  const labels = language === 'es'
    ? { w: 'ancho', h: 'alto', d: 'profundidad', slider: 'Rota o arrastra el cubo 3D', canvas: 'Cubo tridimensional real con ejes de ancho, alto y profundidad', text: 'Ahora el cubo ya no solo se observa: puedes arrastrarlo con el cursor, empujarlo suavemente y sentir los tres ejes que nuestra intuición maneja con comodidad.' }
    : { w: 'width', h: 'height', d: 'depth', slider: 'Rotate or drag the 3D cube', canvas: 'Real three-dimensional cube with width, height, and depth axes', text: 'Now the cube is not only observed: you can drag it with the cursor, push it gently, and feel the three axes our intuition handles comfortably.' };
  const visual = (
    <div className="space-wrap space-wrap--three">
      <DimensionalCanvas label={labels.canvas}><SpaceCubeModel rotation={rotation} /></DimensionalCanvas>
      <div className="axis-legend" aria-hidden="true"><span>{labels.w}</span><span>{labels.h}</span><span>{labels.d}</span></div>
      <label className="range-control range-control--compact"><span>{labels.slider}</span><input type="range" min="0" max="100" value={rotation} onChange={(event) => setRotation(Number(event.target.value))} /></label>
    </div>
  );
  return <SceneShell meta={meta} text={labels.text} visual={visual} />;
}
