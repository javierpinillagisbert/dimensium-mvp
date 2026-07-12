import { useMemo, useRef, useState } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface StringBraneModelProps {
  mode: 'string' | 'brane';
  energy: number;
}

function VibratingString({ energy }: { energy: number }) {
  const lineRef = useRef<THREE.Line | null>(null);
  const touchRef = useRef<THREE.Mesh>(null);
  const [pluck, setPluck] = useState(0);
  const [pluckPosition, setPluckPosition] = useState(0.5);
  const [isHovering, setIsHovering] = useState(false);
  const { line, geometry, positions, count } = useMemo(() => {
    const count = 96;
    const positions = new Float32Array(count * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.LineBasicMaterial({ color: '#72dcff', transparent: true, opacity: 0.98 });
    const line = new THREE.Line(geometry, material);
    return { line, geometry, positions, count };
  }, []);

  const handlePluck = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    const localX = THREE.MathUtils.clamp((event.point.x + 2.7) / 5.4, 0, 1);
    setPluckPosition(localX);
    setPluck(1);
  };

  useFrame(({ clock }, delta) => {
    setPluck((value) => Math.max(0, value - delta * 1.25));
    const time = clock.getElapsedTime();
    const amplitude = 0.12 + energy * 0.008 + pluck * 0.62;
    const frequency = 2 + Math.floor(energy / 22);
    for (let i = 0; i < count; i += 1) {
      const t = i / (count - 1);
      const x = -2.7 + t * 5.4;
      const pluckEnvelope = Math.exp(-Math.abs(t - pluckPosition) * 8) * pluck;
      const y = Math.sin(t * Math.PI * frequency * 2 + time * 5.2) * amplitude + pluckEnvelope * Math.sin(time * 11) * 0.42;
      const z = Math.cos(t * Math.PI * (frequency + 1) + time * 3.4) * amplitude * 0.7 + pluckEnvelope * Math.cos(time * 9) * 0.24;
      positions.set([x, y, z], i * 3);
    }
    geometry.getAttribute('position').needsUpdate = true;
    geometry.computeBoundingSphere();

    if (touchRef.current) {
      const material = touchRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = THREE.MathUtils.lerp(material.opacity, isHovering ? 0.12 : 0.04, 0.1);
    }
  });

  return (
    <group>
      <primitive object={line} ref={lineRef} />
      <mesh position={[-2.82, 0, 0]}>
        <sphereGeometry args={[0.08, 24, 24]} />
        <meshStandardMaterial color="#f3cf77" emissive="#f3cf77" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[2.82, 0, 0]}>
        <sphereGeometry args={[0.08, 24, 24]} />
        <meshStandardMaterial color="#f3cf77" emissive="#f3cf77" emissiveIntensity={0.45} />
      </mesh>
      <mesh
        ref={touchRef}
        onPointerOver={() => setIsHovering(true)}
        onPointerOut={() => setIsHovering(false)}
        onPointerDown={handlePluck}
        onPointerMove={(event) => { if (isHovering) handlePluck(event); }}
      >
        <boxGeometry args={[5.8, 1.4, 1.4]} />
        <meshBasicMaterial color="#72dcff" transparent opacity={0.04} depthWrite={false} />
      </mesh>
    </group>
  );
}

function BraneMembranes({ energy }: { energy: number }) {
  const braneA = useRef<THREE.Mesh>(null);
  const braneB = useRef<THREE.Mesh>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [touchOffset, setTouchOffset] = useState(0);
  const [pulse, setPulse] = useState(0);

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    setIsDragging(true);
    setPulse(1);
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!isDragging) return;
    event.stopPropagation();
    setTouchOffset((value) => value + event.movementY * 0.006);
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    setIsDragging(false);
  };

  useFrame(({ clock, pointer }, delta) => {
    setPulse((value) => Math.max(0, value - delta * 1.3));
    const time = clock.getElapsedTime();
    const sway = 0.05 + energy * 0.0018 + pulse * 0.08;
    if (braneA.current) {
      braneA.current.rotation.x = -0.65 + Math.sin(time * 0.8) * sway + pointer.y * 0.16;
      braneA.current.position.y = -0.42 + Math.sin(time * 0.7) * sway - touchOffset;
    }
    if (braneB.current) {
      braneB.current.rotation.x = -0.65 + Math.cos(time * 0.66) * sway - pointer.y * 0.14;
      braneB.current.position.y = 0.58 + Math.cos(time * 0.62) * sway + touchOffset;
    }
  });

  return (
    <group
      rotation={[0.2, 0.25, -0.08]}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <mesh ref={braneA} position={[0, -0.4, 0]}>
        <planeGeometry args={[4.7, 2.5, 36, 18]} />
        <meshStandardMaterial color="#72dcff" transparent opacity={0.16 + pulse * 0.12} wireframe side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={braneB} position={[0, 0.6, 0.55]}>
        <planeGeometry args={[4.7, 2.5, 36, 18]} />
        <meshStandardMaterial color="#9d88ff" transparent opacity={0.16 + pulse * 0.12} wireframe side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.6, 0.08, 0.2]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial color="#f3cf77" emissive="#f3cf77" emissiveIntensity={0.5 + pulse * 0.5} />
      </mesh>
      <mesh visible={false} position={[0, 0.1, 0.2]}>
        <boxGeometry args={[5.2, 3.1, 2.4]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </group>
  );
}

export function StringBraneModel({ mode, energy }: StringBraneModelProps) {
  return mode === 'string' ? <VibratingString energy={energy} /> : <BraneMembranes energy={energy} />;
}
