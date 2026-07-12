import { MutableRefObject, useEffect, useMemo, useRef, useState } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type TactileShape = 'sphere' | 'cube' | 'torus';
export type SectionMode = 'hidden' | 'none' | 'cutting';

export interface SectionStatus {
  mode: SectionMode;
  label: string;
  detail: string;
  segments: number;
  components: number;
}

interface TactileLabModelProps {
  shape: TactileShape;
  magnetism: number;
  sliceEnabled: boolean;
  cutOffset: number;
  cutTiltX: number;
  cutTiltZ: number;
  onCutOffsetChange?: (value: number) => void;
  onSectionChange?: (status: SectionStatus) => void;
}

const EMPTY_STATUS: SectionStatus = {
  mode: 'hidden',
  label: 'Plano oculto',
  detail: 'Activa el plano para calcular una sección real.',
  segments: 0,
  components: 0
};

function clampCut(value: number) {
  return Math.max(-80, Math.min(80, Math.round(value)));
}

function useCuttingPlane(sliceEnabled: boolean, cutOffset: number, cutTiltX: number, cutTiltZ: number) {
  return useMemo(() => {
    if (!sliceEnabled) return null;

    const normal = new THREE.Vector3(0, 1, 0)
      .applyEuler(new THREE.Euler(
        THREE.MathUtils.degToRad(cutTiltX),
        0,
        THREE.MathUtils.degToRad(cutTiltZ)
      ))
      .normalize();

    const offset = cutOffset / 58;
    const center = normal.clone().multiplyScalar(offset);
    const plane = new THREE.Plane(normal, -normal.dot(center));
    const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);

    return { plane, normal, center, quaternion, offset };
  }, [sliceEnabled, cutOffset, cutTiltX, cutTiltZ]);
}

function FieldLine({ index, magnetism }: { index: number; magnetism: number }) {
  const lineRef = useRef<THREE.Line>(null);
  const { line, geometry, positions } = useMemo(() => {
    const positions = new Float32Array(36 * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.LineBasicMaterial({
      color: index % 2 ? '#72dcff' : '#9d88ff',
      transparent: true,
      opacity: 0.18 + magnetism / 700
    });
    return { line: new THREE.Line(geometry, material), geometry, positions };
  }, [index, magnetism]);

  useFrame(({ clock, pointer }) => {
    const time = clock.getElapsedTime();
    const lane = index - 3.5;
    const pull = magnetism / 100;
    for (let i = 0; i < 36; i += 1) {
      const t = i / 35;
      const x = -3.1 + t * 6.2;
      const y = lane * 0.23 + Math.sin(t * Math.PI * 2 + time * 0.8 + index) * 0.06;
      const z = Math.sin(t * Math.PI + index * 0.55) * 0.34;
      const cursorBend = Math.sin(t * Math.PI) * pull;
      positions.set([x, y + pointer.y * cursorBend * 0.34, z + pointer.x * cursorBend * 0.52], i * 3);
    }
    geometry.getAttribute('position').needsUpdate = true;
    geometry.computeBoundingSphere();
    if (lineRef.current) {
      lineRef.current.rotation.z = pointer.x * 0.08;
      const material = lineRef.current.material as THREE.LineBasicMaterial;
      material.opacity = 0.18 + magnetism / 700;
    }
  });

  return <primitive object={line} ref={lineRef} />;
}

function ShapeMesh({
  shape,
  pulse,
  isHovering,
  clippingPlane
}: {
  shape: TactileShape;
  pulse: number;
  isHovering: boolean;
  clippingPlane?: THREE.Plane;
}) {
  const opacity = isHovering ? 0.36 : 0.24;
  const emissiveIntensity = 0.38 + pulse * 0.9;
  const materialProps = {
    color: shape === 'cube' ? '#72dcff' : shape === 'torus' ? '#9d88ff' : '#f3cf77',
    emissive: shape === 'cube' ? '#72dcff' : shape === 'torus' ? '#9d88ff' : '#f3cf77',
    emissiveIntensity,
    transparent: true,
    opacity,
    roughness: 0.18,
    metalness: 0.25,
    wireframe: shape !== 'sphere',
    side: THREE.DoubleSide,
    clippingPlanes: clippingPlane ? [clippingPlane] : []
  };

  if (shape === 'cube') {
    return (
      <mesh>
        <boxGeometry args={[1.75, 1.75, 1.75, 10, 10, 10]} />
        <meshStandardMaterial {...materialProps} />
      </mesh>
    );
  }

  if (shape === 'torus') {
    return (
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.32, 48, 144]} />
        <meshStandardMaterial {...materialProps} />
      </mesh>
    );
  }

  return (
    <mesh>
      <sphereGeometry args={[1.12, 64, 64]} />
      <meshStandardMaterial {...materialProps} />
    </mesh>
  );
}

function createGeometryForShape(shape: TactileShape) {
  if (shape === 'cube') return new THREE.BoxGeometry(1.75, 1.75, 1.75, 10, 10, 10);
  if (shape === 'torus') return new THREE.TorusGeometry(1.05, 0.32, 48, 144);
  return new THREE.SphereGeometry(1.12, 64, 64);
}

function getShapeLocalMatrix(shape: TactileShape) {
  const matrix = new THREE.Matrix4();
  if (shape === 'torus') matrix.makeRotationX(Math.PI / 2);
  return matrix;
}

function uniquePoints(points: THREE.Vector3[], epsilon = 0.0008) {
  const unique: THREE.Vector3[] = [];
  points.forEach((point) => {
    if (!unique.some((other) => other.distanceToSquared(point) < epsilon * epsilon)) {
      unique.push(point);
    }
  });
  return unique;
}

function farthestPair(points: THREE.Vector3[]) {
  let bestA = points[0];
  let bestB = points[1];
  let bestDistance = -1;

  for (let i = 0; i < points.length; i += 1) {
    for (let j = i + 1; j < points.length; j += 1) {
      const distance = points[i].distanceToSquared(points[j]);
      if (distance > bestDistance) {
        bestDistance = distance;
        bestA = points[i];
        bestB = points[j];
      }
    }
  }

  return [bestA, bestB] as const;
}

function createDisjointSet() {
  const parents: number[] = [];
  const find = (value: number): number => {
    if (parents[value] !== value) parents[value] = find(parents[value]);
    return parents[value];
  };
  const add = () => {
    const id = parents.length;
    parents.push(id);
    return id;
  };
  const union = (a: number, b: number) => {
    const rootA = find(a);
    const rootB = find(b);
    if (rootA !== rootB) parents[rootB] = rootA;
  };
  const count = () => new Set(parents.map((_, index) => find(index))).size;
  return { add, union, count };
}

function classifySection(shape: TactileShape, segments: number, components: number): SectionStatus {
  if (segments === 0) {
    return {
      mode: 'none',
      label: 'Sin intersección real',
      detail: 'El plano todavía no toca la forma. Por eso no aparece ninguna huella de corte.',
      segments: 0,
      components: 0
    };
  }

  if (shape === 'torus' && components >= 2) {
    return {
      mode: 'cutting',
      label: 'Corte real múltiple',
      detail: `El plano atraviesa el toro en ${components} curvas separadas. Eso solo aparece cuando la geometría toca realmente el plano.`,
      segments,
      components
    };
  }

  return {
    mode: 'cutting',
    label: 'Corte real activo',
    detail: `La línea luminosa es la intersección calculada entre el plano y la forma. Segmentos: ${segments}.`,
    segments,
    components
  };
}

function RealSectionLines({
  shape,
  cut,
  objectGroupRef,
  onSectionChange
}: {
  shape: TactileShape;
  cut: NonNullable<ReturnType<typeof useCuttingPlane>>;
  objectGroupRef: MutableRefObject<THREE.Group | null>;
  onSectionChange?: (status: SectionStatus) => void;
}) {
  const maxSegments = 26000;
  const frameCount = useRef(0);
  const lastStatusKey = useRef('');
  const sectionLineRef = useRef<THREE.LineSegments>(null);
  const sourceGeometry = useMemo(() => createGeometryForShape(shape), [shape]);
  const meshLocalMatrix = useMemo(() => getShapeLocalMatrix(shape), [shape]);

  const sectionGeometry = useMemo(() => {
    const positions = new Float32Array(maxSegments * 2 * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setDrawRange(0, 0);
    return { geometry, positions };
  }, []);

  useEffect(() => () => sourceGeometry.dispose(), [sourceGeometry]);
  useEffect(() => () => sectionGeometry.geometry.dispose(), [sectionGeometry]);

  useFrame(() => {
    const group = objectGroupRef.current;
    const line = sectionLineRef.current;
    if (!group || !line) return;

    group.updateMatrixWorld(true);
    const worldMatrix = new THREE.Matrix4().multiplyMatrices(group.matrixWorld, meshLocalMatrix);
    const positionAttr = sourceGeometry.getAttribute('position') as THREE.BufferAttribute;
    const indexAttr = sourceGeometry.index;
    const triCount = indexAttr ? indexAttr.count / 3 : positionAttr.count / 3;
    const eps = 0.002;

    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();
    const edgeA = new THREE.Vector3();
    const edgeB = new THREE.Vector3();
    const tmp = new THREE.Vector3();
    const points: THREE.Vector3[] = [];
    const nodeMap = new Map<string, number>();
    const dsu = createDisjointSet();
    const quant = 0.035;
    let segmentCount = 0;

    const getVertex = (triangleIndex: number, vertexOffset: number, target: THREE.Vector3) => {
      const rawIndex = triangleIndex * 3 + vertexOffset;
      const vertexIndex = indexAttr ? indexAttr.getX(rawIndex) : rawIndex;
      return target.fromBufferAttribute(positionAttr, vertexIndex).applyMatrix4(worldMatrix);
    };

    const addEdgeIntersection = (p1: THREE.Vector3, p2: THREE.Vector3, d1: number, d2: number) => {
      const p1On = Math.abs(d1) <= eps;
      const p2On = Math.abs(d2) <= eps;

      if (p1On && p2On) {
        points.push(p1.clone(), p2.clone());
        return;
      }

      if (p1On) points.push(p1.clone());
      if (p2On) points.push(p2.clone());

      if (!p1On && !p2On && d1 * d2 < 0) {
        const t = d1 / (d1 - d2);
        points.push(tmp.copy(p1).lerp(p2, t).clone());
      }
    };

    const keyFor = (point: THREE.Vector3) => `${Math.round(point.x / quant)}:${Math.round(point.y / quant)}:${Math.round(point.z / quant)}`;
    const nodeFor = (point: THREE.Vector3) => {
      const key = keyFor(point);
      const existing = nodeMap.get(key);
      if (existing !== undefined) return existing;
      const id = dsu.add();
      nodeMap.set(key, id);
      return id;
    };

    for (let tri = 0; tri < triCount && segmentCount < maxSegments; tri += 1) {
      getVertex(tri, 0, a);
      getVertex(tri, 1, b);
      getVertex(tri, 2, c);

      const da = cut.plane.distanceToPoint(a);
      const db = cut.plane.distanceToPoint(b);
      const dc = cut.plane.distanceToPoint(c);
      const allPositive = da > eps && db > eps && dc > eps;
      const allNegative = da < -eps && db < -eps && dc < -eps;
      if (allPositive || allNegative) continue;

      points.length = 0;
      addEdgeIntersection(a, b, da, db);
      addEdgeIntersection(b, c, db, dc);
      addEdgeIntersection(c, a, dc, da);

      const unique = uniquePoints(points);
      if (unique.length < 2) continue;

      const [p1, p2] = unique.length === 2 ? [unique[0], unique[1]] : farthestPair(unique);
      if (p1.distanceToSquared(p2) < 0.0000008) continue;

      edgeA.copy(p1);
      edgeB.copy(p2);
      sectionGeometry.positions.set([edgeA.x, edgeA.y, edgeA.z, edgeB.x, edgeB.y, edgeB.z], segmentCount * 6);
      dsu.union(nodeFor(edgeA), nodeFor(edgeB));
      segmentCount += 1;
    }

    const position = sectionGeometry.geometry.getAttribute('position');
    position.needsUpdate = true;
    sectionGeometry.geometry.setDrawRange(0, segmentCount * 2);
    sectionGeometry.geometry.computeBoundingSphere();

    const components = segmentCount > 0 ? Math.max(1, Math.min(12, dsu.count())) : 0;
    const status = classifySection(shape, segmentCount, components);
    const material = line.material as THREE.LineBasicMaterial;
    material.color.set(shape === 'cube' ? '#dff8ff' : shape === 'torus' ? '#d8caff' : '#ffe6a4');
    material.opacity = segmentCount > 0 ? 0.96 : 0;

    frameCount.current += 1;
    if (frameCount.current % 8 === 0 && onSectionChange) {
      const statusKey = `${status.mode}:${status.components}:${Math.round(status.segments / 8)}`;
      if (statusKey !== lastStatusKey.current) {
        lastStatusKey.current = statusKey;
        onSectionChange(status);
      }
    }
  });

  return (
    <lineSegments ref={sectionLineRef} geometry={sectionGeometry.geometry} renderOrder={12}>
      <lineBasicMaterial color="#dff8ff" transparent opacity={0.96} depthTest={false} depthWrite={false} />
    </lineSegments>
  );
}

function CuttingPlane({
  cut,
  onCutOffsetChange
}: {
  cut: NonNullable<ReturnType<typeof useCuttingPlane>>;
  onCutOffsetChange?: (value: number) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const planeRef = useRef<THREE.Group>(null);

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    setDragging(true);
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!dragging || !onCutOffsetChange) return;
    event.stopPropagation();
    onCutOffsetChange(clampCut((cut.offset * 58) - event.movementY * 0.9 + event.movementX * 0.18));
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    setDragging(false);
  };

  useFrame(({ clock }) => {
    if (!planeRef.current) return;
    const time = clock.getElapsedTime();
    planeRef.current.scale.setScalar(1 + Math.sin(time * 2.3) * 0.012 + (dragging ? 0.045 : 0));
  });

  return (
    <group
      ref={planeRef}
      position={cut.center.toArray()}
      quaternion={cut.quaternion}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <mesh renderOrder={3}>
        <planeGeometry args={[3.55, 3.55]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={dragging ? 0.12 : 0.07} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <lineSegments renderOrder={4}>
        <edgesGeometry args={[new THREE.PlaneGeometry(3.55, 3.55)]} />
        <lineBasicMaterial color="#ffffff" transparent opacity={dragging ? 0.58 : 0.34} />
      </lineSegments>
      <mesh position={[1.98, 1.98, 0.04]} renderOrder={5}>
        <sphereGeometry args={[0.075, 18, 18]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.86} />
      </mesh>
    </group>
  );
}

export function TactileLabModel({
  shape,
  magnetism,
  sliceEnabled,
  cutOffset,
  cutTiltX,
  cutTiltZ,
  onCutOffsetChange,
  onSectionChange
}: TactileLabModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragRotation, setDragRotation] = useState({ x: 0, y: 0 });
  const [pulse, setPulse] = useState(0);
  const cut = useCuttingPlane(sliceEnabled, cutOffset, cutTiltX, cutTiltZ);

  useEffect(() => {
    if (!sliceEnabled) onSectionChange?.(EMPTY_STATUS);
  }, [sliceEnabled, onSectionChange]);

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    setIsDragging(true);
    setPulse(1);
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!isDragging) return;
    event.stopPropagation();
    setDragRotation((current) => ({
      x: current.x + event.movementY * 0.009,
      y: current.y + event.movementX * 0.011
    }));
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    setIsDragging(false);
  };

  useFrame(({ clock, pointer }, delta) => {
    const time = clock.getElapsedTime();
    setPulse((value) => Math.max(0, value - delta * 1.8));
    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, dragRotation.x + pointer.y * 0.34, 0.08);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, dragRotation.y + pointer.x * 0.42 + time * 0.08, 0.08);
      const squeeze = isDragging ? 1.08 : 1;
      const breathe = 1 + Math.sin(time * 2.2) * 0.015 + pulse * 0.16;
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, squeeze * breathe, 0.12));
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1.4 + pulse * 0.35 + (isHovering ? 0.14 : 0));
      const material = glowRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = THREE.MathUtils.lerp(material.opacity, isHovering ? 0.16 : 0.08, 0.1);
    }
  });

  return (
    <group>
      {Array.from({ length: 8 }, (_, index) => <FieldLine key={index} index={index} magnetism={magnetism} />)}

      <mesh ref={glowRef}>
        <sphereGeometry args={[1.28, 42, 42]} />
        <meshBasicMaterial color="#72dcff" transparent opacity={0.08} depthWrite={false} />
      </mesh>

      <group
        ref={groupRef}
        onPointerOver={() => setIsHovering(true)}
        onPointerOut={() => setIsHovering(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <ShapeMesh shape={shape} pulse={pulse} isHovering={isHovering} clippingPlane={cut?.plane} />
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(2.34, 2.34, 2.34)]} />
          <lineBasicMaterial color="#dff8ff" transparent opacity={isHovering ? 0.22 : 0.1} clippingPlanes={cut?.plane ? [cut.plane] : []} />
        </lineSegments>
        <mesh visible={false}>
          <sphereGeometry args={[1.9, 20, 20]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      </group>

      {cut && <RealSectionLines shape={shape} cut={cut} objectGroupRef={groupRef} onSectionChange={onSectionChange} />}
      {cut && <CuttingPlane cut={cut} onCutOffsetChange={onCutOffsetChange} />}
    </group>
  );
}
