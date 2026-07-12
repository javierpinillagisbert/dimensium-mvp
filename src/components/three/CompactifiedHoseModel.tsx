import { useMemo, useRef, useState } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CompactifiedHoseModelProps {
  zoomed: boolean;
}

function TubeLine({ points, color, opacity = 0.7 }: { points: THREE.Vector3[]; color: string; opacity?: number }) {
  const line = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
    return new THREE.Line(geometry, material);
  }, [points, color, opacity]);

  return <primitive object={line} />;
}

export function CompactifiedHoseModel({ zoomed }: CompactifiedHoseModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const antRef = useRef<THREE.Group>(null);
  const hoseRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorAngle, setCursorAngle] = useState(0.2);
  const [cursorX, setCursorX] = useState(0.6);
  const [isDragging, setIsDragging] = useState(false);

  const helixPoints = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let index = 0; index <= 180; index += 1) {
      const t = index / 180;
      const x = -2.15 + t * 4.3;
      const angle = t * Math.PI * 2.8;
      points.push(new THREE.Vector3(x, Math.cos(angle) * 0.64, Math.sin(angle) * 0.64));
    }
    return points;
  }, []);

  const longitudinalPoints = useMemo(() => [new THREE.Vector3(-2.25, 0.64, 0), new THREE.Vector3(2.25, 0.64, 0)], []);

  const updateFromPointer = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    if (!groupRef.current) return;
    const localPoint = groupRef.current.worldToLocal(event.point.clone());
    setCursorAngle(Math.atan2(localPoint.z, localPoint.y));
    setCursorX(THREE.MathUtils.clamp(localPoint.x, -2.15, 2.15));
  };

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    setIsDragging(true);
    setIsHovering(true);
    updateFromPointer(event);
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    setIsHovering(true);
    if (isDragging || zoomed) updateFromPointer(event);
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    setIsDragging(false);
  };

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    if (hoseRef.current) {
      const material = hoseRef.current.material as THREE.MeshStandardMaterial;
      material.opacity = THREE.MathUtils.lerp(material.opacity, isHovering ? 0.34 : zoomed ? 0.26 : 0.16, 0.08);
    }

    const targetAngle = zoomed ? cursorAngle : time * 1.2;
    const targetX = zoomed ? cursorX : 1.05;
    if (antRef.current) {
      const radius = 0.64;
      antRef.current.position.x = THREE.MathUtils.lerp(antRef.current.position.x, targetX, 0.16);
      antRef.current.position.y = THREE.MathUtils.lerp(antRef.current.position.y, Math.cos(targetAngle) * radius, 0.16);
      antRef.current.position.z = THREE.MathUtils.lerp(antRef.current.position.z, Math.sin(targetAngle) * radius, 0.16);
      antRef.current.rotation.x = THREE.MathUtils.lerp(antRef.current.rotation.x, -targetAngle, 0.2);
    }

    if (ringRef.current) {
      ringRef.current.position.x = THREE.MathUtils.lerp(ringRef.current.position.x, targetX, 0.16);
      ringRef.current.rotation.x = THREE.MathUtils.lerp(ringRef.current.rotation.x, targetAngle, 0.14);
      const material = ringRef.current.material as THREE.MeshStandardMaterial;
      material.opacity = THREE.MathUtils.lerp(material.opacity, zoomed ? 0.92 : 0.32, 0.1);
    }
  });

  return (
    <group ref={groupRef} scale={zoomed ? 1.16 : 0.62} rotation={[0.22, -0.28, 0]}>
      <mesh
        ref={hoseRef}
        rotation={[0, 0, Math.PI / 2]}
        onPointerOver={() => setIsHovering(true)}
        onPointerOut={() => setIsHovering(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <cylinderGeometry args={[0.62, 0.62, 4.8, 96, 12, true]} />
        <meshStandardMaterial color="#72dcff" transparent opacity={zoomed ? 0.26 : 0.16} wireframe roughness={0.18} side={THREE.DoubleSide} />
      </mesh>

      <mesh rotation={[0, 0, Math.PI / 2]} visible={zoomed} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp}>
        <cylinderGeometry args={[0.75, 0.75, 4.9, 48, 4, true]} />
        <meshBasicMaterial transparent opacity={0.02} depthWrite={false} />
      </mesh>

      {zoomed && <TubeLine points={longitudinalPoints} color="#72dcff" opacity={0.82} />}
      {zoomed && <TubeLine points={helixPoints} color="#f3cf77" opacity={0.45} />}

      {[-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.62, 0.01, 8, 96]} />
          <meshStandardMaterial color="#f3cf77" emissive="#f3cf77" emissiveIntensity={0.22} transparent opacity={zoomed ? 0.62 : 0.22} />
        </mesh>
      ))}

      <mesh ref={ringRef} position={[cursorX, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.68, 0.024, 8, 96]} />
        <meshStandardMaterial color="#ffffff" emissive="#72dcff" emissiveIntensity={0.62} transparent opacity={0.72} />
      </mesh>

      {zoomed && (
        <group ref={antRef}>
          <mesh>
            <sphereGeometry args={[0.082, 18, 18]} />
            <meshStandardMaterial color="#f3cf77" emissive="#f3cf77" emissiveIntensity={0.48} />
          </mesh>
          <mesh position={[0.13, 0.018, 0]}>
            <sphereGeometry args={[0.055, 18, 18]} />
            <meshStandardMaterial color="#fff0a6" emissive="#f3cf77" emissiveIntensity={0.36} />
          </mesh>
        </group>
      )}
    </group>
  );
}
