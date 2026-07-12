import { useState } from 'react';
import type { SceneMeta } from '../../types/scene';
import { SceneShell } from '../SceneShell';
import { DimensionalCanvas } from '../three/DimensionalCanvas';
import { StringBraneModel } from '../three/StringBraneModel';
import { useLanguage } from '../../i18n';

interface StringBraneSceneProps { meta: SceneMeta; }

export function StringBraneScene({ meta }: StringBraneSceneProps) {
  const { language } = useLanguage();
  const [mode, setMode] = useState<'string' | 'brane'>('string');
  const [energy, setEnergy] = useState(42);
  const copy = language === 'es'
    ? { canvas: 'Cuerda vibrante y branas como metáforas visuales de modelos teóricos', aria: 'Cambiar entre cuerda y brana', string: 'Cuerda', brane: 'Brana', energy: 'Energía visual', capString: 'Metáfora musical: toca o arrastra la cuerda para generar un pulso, como si la pellizcaras.', capBrane: 'Las branas se presentan como membranas extendidas: arrástralas para separar o acercar las superficies.', text: 'Este módulo no intenta demostrar la teoría: traduce ideas de cuerdas y branas a una intuición visual, táctil y honesta.' }
    : { canvas: 'Vibrating string and branes as visual metaphors for theoretical models', aria: 'Switch between string and brane', string: 'String', brane: 'Brane', energy: 'Visual energy', capString: 'Musical metaphor: touch or drag the string to create a pulse, as if you were plucking it.', capBrane: 'Branes are presented as extended membranes: drag them to separate or bring the surfaces closer.', text: 'This module does not try to prove the theory: it translates string and brane ideas into visual, tactile, honest intuition.' };
  const visual = (
    <div className="string-brane-wrap">
      <DimensionalCanvas camera={[0,0,6.2]} label={copy.canvas}><StringBraneModel mode={mode} energy={energy}/></DimensionalCanvas>
      <div className="segmented-control" role="group" aria-label={copy.aria}><button className={mode==='string'?'is-selected':''} onClick={()=>setMode('string')}>{copy.string}</button><button className={mode==='brane'?'is-selected':''} onClick={()=>setMode('brane')}>{copy.brane}</button></div>
      <label className="range-control range-control--compact"><span>{copy.energy}: {energy}%</span><input type="range" min="0" max="100" value={energy} onChange={(event)=>setEnergy(Number(event.target.value))}/></label>
      <p className="visual-caption">{mode === 'string' ? copy.capString : copy.capBrane}</p>
    </div>
  );
  return <SceneShell meta={meta} text={copy.text} visual={visual} />;
}
