import { useMemo, useRef, useState } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertices4D = [-1, 1].flatMap((x) =>
  [-1, 1].flatMap((y) =>
    [-1, 1].flatMap((z) =>
      [-1, 1].map((w) => ({ x, y, z, w }))
    )
  )
);

const edges = vertices4D.flatMap((a, i) =>
  vertices4D
    .map((b, j) => ({ a, b, j }))
    .filter(({ b, j }) => j > i && [a.x !== b.x, a.y !== b.y, a.z !== b.z, a.w !== b.w].filter(Boolean).length === 1)
    .map(({ j }) => [i, j] as const)
);

function rotatePlane(a: number, b: number, angle: number) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [a * cos - b * sin, a * sin + b * cos] as const;
}

function project4Dto3D(vertex: (typeof vertices4D)[number], time: number, twist: number) {
  let { x, y, z, w } = vertex;
  [x, w] = rotatePlane(x, w, time * 0.72 + twist * 0.9);
  [y, w] = rotatePlane(y, w, time * 0.53 + twist * 0.48);
  [z, w] = rotatePlane(z, w, time * 0.38 + twist * 0.3);
  [x, y] = rotatePlane(x, y, time * 0.24 + twist * 0.12);

  const distance = 3.2;
  const factor = distance / (distance - w);
  return new THREE.Vector3(x * factor * 1.35, y * factor * 1.35, z * factor * 1.35);
}

export function TesseractProjectionModel() {
  const groupRef = useRef<THREE.Group>(null);
  const lineRef = useRef<THREE.LineSegments>(null);
  const nodeRefs = useRef<THREE.Mesh[]>([]);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [manualTwist, setManualTwist] = useState(0);
  const [dragRotation, setDragRotation] = useState({ x: 0, y: 0 });

  const { geometry, positions } = useMemo(() => {
    const positions = new Float32Array(edges.length * 2 * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { geometry, positions };
  }, []);

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!isDragging) return;
    event.stopPropagation();
    setManualTwist((current) => current + event.movementX * 0.008 + event.movementY * 0.003);
    setDragRotation((current) => ({
      x: current.x + event.movementY * 0.004,
      y: current.y + event.movementX * 0.006
    }));
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    setIsDragging(false);
  };

  useFrame(({ clock, pointer }) => {
    const time = clock.getElapsedTime();
    const projected = vertices4D.map((vertex) => project4Dto3D(vertex, time, manualTwist));

    edges.forEach(([a, b], index) => {
      const start = projected[a];
      const end = projected[b];
      positions.set([start.x, start.y, start.z, end.x, end.y, end.z], index * 6);
    });

    const positionAttribute = geometry.getAttribute('position');
    positionAttribute.needsUpdate = true;
    geometry.computeBoundingSphere();

    nodeRefs.current.forEach((node, index) => {
      const point = projected[index];
      if (node) {
        node.position.set(point.x, point.y, point.z);
        node.scale.setScalar(isHovering ? 1.22 : 1);
      }
    });

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0.25 + dragRotation.x + pointer.y * 0.25, 0.08);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, -0.2 + dragRotation.y + pointer.x * 0.35, 0.08);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, isDragging ? 1.08 : isHovering ? 1.035 : 1, 0.1));
    }
  });

  return (
    <group
      ref={groupRef}
      rotation={[0.25, -0.2, 0]}
      onPointerOver={() => setIsHovering(true)}
      onPointerOut={() => setIsHovering(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <lineSegments ref={lineRef} geometry={geometry}>
        <lineBasicMaterial color={isHovering ? '#d8d2ff' : '#9d88ff'} transparent opacity={isHovering ? 1 : 0.95} />
      </lineSegments>
      {vertices4D.map((_, index) => (
        <mesh key={index} ref={(node: THREE.Mesh | null) => { if (node) nodeRefs.current[index] = node; }}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color={index % 2 ? '#72dcff' : '#f3cf77'} emissive={index % 2 ? '#72dcff' : '#f3cf77'} emissiveIntensity={isHovering ? 0.75 : 0.42} />
        </mesh>
      ))}
      <mesh visible={false}>
        <sphereGeometry args={[2.7, 20, 20]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </group>
  );
}
