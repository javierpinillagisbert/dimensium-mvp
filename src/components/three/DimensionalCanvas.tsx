import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';

interface DimensionalCanvasProps {
  children: ReactNode;
  camera?: [number, number, number];
  label?: string;
}

export function DimensionalCanvas({ children, camera = [0, 0, 7], label }: DimensionalCanvasProps) {
  return (
    <div className="three-stage" role="img" aria-label={label ?? 'Visualización tridimensional interactiva'}>
      <Canvas camera={{ position: camera, fov: 48 }} dpr={[1, 2]} gl={{ localClippingEnabled: true }}>
        <color attach="background" args={["#050713"]} />
        <ambientLight intensity={0.55} />
        <pointLight position={[5, 5, 6]} intensity={1.5} />
        <pointLight position={[-4, -2, 4]} intensity={0.7} />
        {children}
      </Canvas>
    </div>
  );
}
