import { useMemo, useRef, useState } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SpaceCubeModelProps {
  rotation: number;
}

function AxisLine({ points }: { points: [number, number, number][] }) {
  const line = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points.map((p) => new THREE.Vector3(...p)));
    const material = new THREE.LineBasicMaterial({ color: '#72dcff', transparent: true, opacity: 0.62 });
    return new THREE.Line(geometry, material);
  }, [points]);

  return <primitive object={line} />;
}

export function SpaceCubeModel({ rotation }: SpaceCubeModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [manualRotation, setManualRotation] = useState({ x: 0, y: 0 });
  const [pulse, setPulse] = useState(0);
  const angle = (rotation / 100) * Math.PI * 2;
  const boxGeometry = useMemo(() => new THREE.BoxGeometry(2.2, 2.2, 2.2), []);

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    setIsDragging(true);
    setPulse(1);
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!isDragging) return;
    event.stopPropagation();
    setManualRotation((current) => ({
      x: current.x + event.movementY * 0.008,
      y: current.y + event.movementX * 0.01
    }));
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    setIsDragging(false);
  };

  useFrame(({ pointer }, delta) => {
    setPulse((value) => Math.max(0, value - delta * 1.9));
    if (groupRef.current) {
      const targetX = 0.45 + manualRotation.x + pointer.y * 0.18;
      const targetY = angle + manualRotation.y + pointer.x * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.11);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.11);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0.1, 0.08);
      const targetScale = isDragging ? 1.08 : isHovering ? 1.035 : 1;
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale + pulse * 0.12, 0.12));
    }
    if (glowRef.current) {
      const material = glowRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = THREE.MathUtils.lerp(material.opacity, isHovering ? 0.11 : 0.045, 0.12);
      glowRef.current.scale.setScalar(1.55 + pulse * 0.36);
    }
  });

  return (
    <group>
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.85, 32, 32]} />
        <meshBasicMaterial color="#72dcff" transparent opacity={0.05} depthWrite={false} />
      </mesh>

      <group
        ref={groupRef}
        rotation={[0.45, angle, 0.1]}
        onPointerOver={() => setIsHovering(true)}
        onPointerOut={() => setIsHovering(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <AxisLine points={[[-2.8, 0, 0], [2.8, 0, 0]]} />
        <AxisLine points={[[0, -2.2, 0], [0, 2.2, 0]]} />
        <AxisLine points={[[0, 0, -2.8], [0, 0, 2.8]]} />

        <mesh>
          <boxGeometry args={[2.2, 2.2, 2.2]} />
          <meshStandardMaterial color="#72dcff" transparent opacity={isHovering ? 0.18 : 0.12} roughness={0.24} metalness={0.2} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[boxGeometry]} />
          <lineBasicMaterial color="#dff8ff" transparent opacity={isHovering ? 1 : 0.9} />
        </lineSegments>

        <mesh position={[1.25, 1.25, 1.25]}>
          <sphereGeometry args={[0.08, 24, 24]} />
          <meshStandardMaterial color="#f3cf77" emissive="#f3cf77" emissiveIntensity={isHovering ? 0.95 : 0.65} />
        </mesh>

        <mesh visible={false}>
          <sphereGeometry args={[2.2, 20, 20]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      </group>
    </group>
  );
}
