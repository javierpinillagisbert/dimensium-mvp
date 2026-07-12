import { MutableRefObject, useMemo, useRef, useState } from "react";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TesseractProjectionModel } from "./TesseractProjectionModel";

export type FreeLabObject = "sphere" | "cube" | "torus";

interface FreeLabModelProps {
  dimensionLevel: number;
  objectType: FreeLabObject;
  cut: number;
  cutTiltX: number;
  cutTiltZ: number;
  projection: boolean;
  seeds: number;
  intensity: number;
  showProjectionInScene?: boolean;
  enableCuttingPlane?: boolean;
  rotationControl?: { x: number; y: number };
  onRotationControlChange?: (rotation: { x: number; y: number }) => void;
  onObjectRotationChange?: (rotation: { x: number; y: number }) => void;
  onCutChange?: (cut: number) => void;
  onCutTiltChange?: (tilt: { x?: number; z?: number }) => void;
}

function useCuttingPlane(
  dimensionLevel: number,
  cut: number,
  cutTiltX: number,
  cutTiltZ: number,
) {
  return useMemo(() => {
    if (dimensionLevel < 3) return null;

    const normal = new THREE.Vector3(0, 1, 0)
      .applyEuler(
        new THREE.Euler(
          THREE.MathUtils.degToRad(cutTiltX),
          0,
          THREE.MathUtils.degToRad(cutTiltZ),
        ),
      )
      .normalize();

    const offset = cut / 58;
    const center = normal.clone().multiplyScalar(offset);
    const plane = new THREE.Plane(normal, -normal.dot(center));
    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      normal,
    );

    return { plane, normal, center, quaternion, offset };
  }, [dimensionLevel, cut, cutTiltX, cutTiltZ]);
}

function GlowPoint({
  position,
  index,
  dimensionLevel,
}: {
  position: [number, number, number];
  index: number;
  dimensionLevel: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const time = clock.getElapsedTime();
    const breathe = 1 + Math.sin(time * 1.8 + index * 0.73) * 0.18;
    ref.current.scale.setScalar(breathe * (dimensionLevel >= 4 ? 1.08 : 0.92));
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.055, 18, 18]} />
      <meshStandardMaterial
        color={index % 2 ? "#f3cf77" : "#72dcff"}
        emissive={index % 2 ? "#f3cf77" : "#72dcff"}
        emissiveIntensity={0.9}
      />
    </mesh>
  );
}

function LabGrid({
  dimensionLevel,
  intensity,
}: {
  dimensionLevel: number;
  intensity: number;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ pointer, clock }) => {
    if (!group.current) return;
    const time = clock.getElapsedTime();
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -Math.PI / 2 + pointer.y * 0.06,
      0.06,
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      pointer.x * 0.05 + Math.sin(time * 0.25) * 0.03,
      0.06,
    );
  });

  if (dimensionLevel < 2) return null;

  const opacity = 0.08 + intensity / 900;
  return (
    <group ref={group} position={[0, -1.55, 0]}>
      <gridHelper args={[7, 18, "#72dcff", "#263d5c"]}>
        <meshBasicMaterial transparent opacity={opacity} />
      </gridHelper>
    </group>
  );
}

function AxisLine({
  points,
  color = "#72dcff",
  opacity = 0.52,
}: {
  points: [number, number, number][];
  color?: string;
  opacity?: number;
}) {
  const line = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(
      points.map((point) => new THREE.Vector3(...point)),
    );
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
    });
    return new THREE.Line(geometry, material);
  }, [points, color, opacity]);

  return <primitive object={line} />;
}

function ShapeCore({
  objectType,
  dimensionLevel,
  pulse,
  clippingPlane,
}: {
  objectType: FreeLabObject;
  dimensionLevel: number;
  pulse: number;
  clippingPlane?: THREE.Plane;
}) {
  const clippingPlanes = clippingPlane ? [clippingPlane] : [];
  const shared = {
    transparent: true,
    roughness: 0.18,
    metalness: 0.18,
    side: THREE.DoubleSide,
    clippingPlanes,
  };

  if (dimensionLevel < 2) {
    return (
      <mesh>
        <sphereGeometry args={[0.12 + pulse * 0.04, 22, 22]} />
        <meshStandardMaterial
          color="#f3cf77"
          emissive="#f3cf77"
          emissiveIntensity={0.72 + pulse}
          {...shared}
          opacity={0.92}
        />
      </mesh>
    );
  }

  if (dimensionLevel < 3) {
    return (
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1 + pulse * 0.06, 0.018, 8, 120]} />
        <meshStandardMaterial
          color="#72dcff"
          emissive="#72dcff"
          emissiveIntensity={0.62 + pulse}
          {...shared}
          opacity={0.92}
        />
      </mesh>
    );
  }

  if (objectType === "cube") {
    return (
      <group>
        <mesh>
          <boxGeometry args={[1.8, 1.8, 1.8, 10, 10, 10]} />
          <meshStandardMaterial
            color="#72dcff"
            emissive="#72dcff"
            emissiveIntensity={0.22 + pulse * 0.55}
            {...shared}
            opacity={0.22 + pulse * 0.08}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[1.805, 1.805, 1.805, 10, 10, 10]} />
          <meshStandardMaterial
            color="#72dcff"
            emissive="#72dcff"
            emissiveIntensity={0.38 + pulse * 0.45}
            {...shared}
            opacity={0.34 + pulse * 0.12}
            wireframe
          />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(1.82, 1.82, 1.82)]} />
          <lineBasicMaterial
            color="#dff8ff"
            transparent
            opacity={0.95}
            clippingPlanes={clippingPlanes}
          />
        </lineSegments>
      </group>
    );
  }

  if (objectType === "torus") {
    return (
      <group rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.05, 0.32, 48, 160]} />
          <meshStandardMaterial
            color="#9d88ff"
            emissive="#9d88ff"
            emissiveIntensity={0.22 + pulse * 0.55}
            {...shared}
            opacity={0.28 + pulse * 0.08}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.052, 0.322, 36, 128]} />
          <meshStandardMaterial
            color="#c7b8ff"
            emissive="#9d88ff"
            emissiveIntensity={0.34 + pulse * 0.55}
            {...shared}
            opacity={0.46 + pulse * 0.12}
            wireframe
          />
        </mesh>
      </group>
    );
  }

  return (
    <mesh>
      <sphereGeometry args={[1.12, 64, 64]} />
      <meshStandardMaterial
        color="#f3cf77"
        emissive="#f3cf77"
        emissiveIntensity={0.22 + pulse * 0.7}
        {...shared}
        opacity={0.22 + pulse * 0.1}
        wireframe={dimensionLevel >= 4}
      />
    </mesh>
  );
}

function SectionHint({
  objectType,
  offset,
}: {
  objectType: FreeLabObject;
  offset: number;
}) {
  const absOffset = Math.abs(offset);

  if (objectType === "cube") {
    const size = Math.max(0.42, 1.68 - absOffset * 0.2);
    return (
      <group>
        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[size, size]} />
          <meshBasicMaterial
            color="#72dcff"
            transparent
            opacity={0.11}
            side={THREE.DoubleSide}
          />
        </mesh>
        <lineSegments position={[0, 0, 0.026]}>
          <edgesGeometry args={[new THREE.PlaneGeometry(size, size)]} />
          <lineBasicMaterial color="#dff8ff" transparent opacity={0.86} />
        </lineSegments>
      </group>
    );
  }

  if (objectType === "torus") {
    if (absOffset > 1.2) return null;
    const separation = Math.max(0.34, 0.82 - absOffset * 0.18);
    const radius = Math.max(0.1, 0.22 - absOffset * 0.025);
    return (
      <group position={[0, 0, 0.02]}>
        {[-separation, separation].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh>
              <ringGeometry args={[radius, radius + 0.025, 52]} />
              <meshBasicMaterial
                color="#9d88ff"
                transparent
                opacity={0.88}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh>
              <circleGeometry args={[radius, 52]} />
              <meshBasicMaterial
                color="#9d88ff"
                transparent
                opacity={0.08}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  const radius = Math.max(
    0.08,
    Math.sqrt(Math.max(0.02, 1.18 * 1.18 - offset * offset)),
  );
  return (
    <group>
      <mesh position={[0, 0, 0.018]}>
        <ringGeometry
          args={[Math.max(0.03, radius - 0.018), radius + 0.018, 112]}
        />
        <meshBasicMaterial
          color="#f3cf77"
          transparent
          opacity={0.86}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <circleGeometry args={[radius, 112]} />
        <meshBasicMaterial
          color="#f3cf77"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function SlicePlane({
  cut,
  objectType,
  onCutChange,
  onCutTiltChange,
}: {
  cut: NonNullable<ReturnType<typeof useCuttingPlane>>;
  objectType: FreeLabObject;
  onCutChange?: (delta: number) => void;
  onCutTiltChange?: (delta: { x?: number; z?: number }) => void;
}) {
  const planeRef = useRef<THREE.Group>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useFrame(({ clock }) => {
    if (!planeRef.current) return;
    const time = clock.getElapsedTime();
    const scale = isDragging
      ? 1.035
      : isHovering
        ? 1.018
        : 1 + Math.sin(time * 2.1) * 0.006;
    planeRef.current.scale.setScalar(scale);
  });

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!isDragging) return;
    event.stopPropagation();
    if (event.shiftKey) {
      onCutTiltChange?.({
        z: event.movementX * 0.45,
        x: -event.movementY * 0.35,
      });
      return;
    }
    onCutChange?.(-(event.movementY * 0.62 + event.movementX * 0.18));
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    setIsDragging(false);
  };

  return (
    <group
      ref={planeRef}
      position={cut.center.toArray()}
      quaternion={cut.quaternion}
    >
      <mesh
        onPointerOver={() => setIsHovering(true)}
        onPointerOut={() => setIsHovering(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <planeGeometry args={[3.65, 3.65]} />
        <meshBasicMaterial
          color={isDragging ? "#72dcff" : "#ffffff"}
          transparent
          opacity={isDragging ? 0.12 : isHovering ? 0.095 : 0.055}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(3.65, 3.65)]} />
        <lineBasicMaterial
          color={isDragging || isHovering ? "#72dcff" : "#ffffff"}
          transparent
          opacity={isDragging ? 0.72 : isHovering ? 0.52 : 0.34}
        />
      </lineSegments>
      <AxisLine
        points={[
          [0, 0, 0.02],
          [0, 0, 0.58],
        ]}
        color={objectType === "torus" ? "#b39cff" : "#72dcff"}
        opacity={isDragging ? 0.9 : 0.55}
      />
    </group>
  );
}

function createProjectionGeometry(
  objectType: FreeLabObject,
  dimensionLevel: number,
) {
  if (dimensionLevel < 2) return new THREE.SphereGeometry(0.18, 18, 18);
  if (dimensionLevel < 3) return new THREE.TorusGeometry(1.1, 0.018, 8, 120);
  if (objectType === "cube")
    return new THREE.BoxGeometry(1.8, 1.8, 1.8, 10, 10, 10);
  if (objectType === "torus")
    return new THREE.TorusGeometry(1.05, 0.32, 48, 160);
  return new THREE.SphereGeometry(1.12, 48, 48);
}

function getProjectionLocalMatrix(
  objectType: FreeLabObject,
  dimensionLevel: number,
) {
  const matrix = new THREE.Matrix4();
  if (dimensionLevel < 3) matrix.makeRotationX(Math.PI / 2);
  if (dimensionLevel >= 3 && objectType === "torus")
    matrix.makeRotationX(Math.PI / 2);
  if (dimensionLevel >= 4)
    matrix.premultiply(new THREE.Matrix4().makeScale(0.8, 0.8, 0.8));
  return matrix;
}

function projectionColor(objectType: FreeLabObject, dimensionLevel: number) {
  if (dimensionLevel >= 4) return "#9d88ff";
  if (objectType === "cube") return "#72dcff";
  if (objectType === "torus") return "#b39cff";
  return "#f3cf77";
}

function RealSectionSegments({
  dimensionLevel,
  objectType,
  objectGroupRef,
  cuttingPlane,
}: {
  dimensionLevel: number;
  objectType: FreeLabObject;
  objectGroupRef: MutableRefObject<THREE.Group | null>;
  cuttingPlane: NonNullable<ReturnType<typeof useCuttingPlane>> | null;
}) {
  const lineRef = useRef<THREE.LineSegments>(null);
  const maxSegments = 1600;
  const sourceGeometry = useMemo(
    () => createProjectionGeometry(objectType, dimensionLevel).toNonIndexed(),
    [objectType, dimensionLevel],
  );
  const localMatrix = useMemo(
    () => getProjectionLocalMatrix(objectType, dimensionLevel),
    [objectType, dimensionLevel],
  );
  const color = projectionColor(objectType, dimensionLevel);

  const sectionBuffer = useMemo(() => {
    const positions = new Float32Array(maxSegments * 2 * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setDrawRange(0, 0);
    return { positions, geometry };
  }, []);

  useFrame(() => {
    const line = lineRef.current;
    const object = objectGroupRef.current;
    if (!line || !object || !cuttingPlane || dimensionLevel < 3) {
      sectionBuffer.geometry.setDrawRange(0, 0);
      return;
    }

    object.updateMatrixWorld(true);
    const worldMatrix = new THREE.Matrix4().multiplyMatrices(
      object.matrixWorld,
      localMatrix,
    );
    const positionAttr = sourceGeometry.getAttribute(
      "position",
    ) as THREE.BufferAttribute;
    const plane = cuttingPlane.plane;
    let segmentCount = 0;
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();

    const edgePoint = (
      p1: THREE.Vector3,
      p2: THREE.Vector3,
      d1: number,
      d2: number,
    ) => {
      const denom = d1 - d2;
      const t = Math.abs(denom) < 1e-7 ? 0 : d1 / denom;
      return p1.clone().lerp(p2, THREE.MathUtils.clamp(t, 0, 1));
    };

    for (
      let index = 0;
      index < positionAttr.count - 2 && segmentCount < maxSegments;
      index += 3
    ) {
      a.fromBufferAttribute(positionAttr, index).applyMatrix4(worldMatrix);
      b.fromBufferAttribute(positionAttr, index + 1).applyMatrix4(worldMatrix);
      c.fromBufferAttribute(positionAttr, index + 2).applyMatrix4(worldMatrix);
      const da = plane.distanceToPoint(a);
      const db = plane.distanceToPoint(b);
      const dc = plane.distanceToPoint(c);

      if ((da > 0 && db > 0 && dc > 0) || (da < 0 && db < 0 && dc < 0))
        continue;

      const intersections: THREE.Vector3[] = [];
      if ((da <= 0 && db >= 0) || (da >= 0 && db <= 0))
        intersections.push(edgePoint(a, b, da, db));
      if ((db <= 0 && dc >= 0) || (db >= 0 && dc <= 0))
        intersections.push(edgePoint(b, c, db, dc));
      if ((dc <= 0 && da >= 0) || (dc >= 0 && da <= 0))
        intersections.push(edgePoint(c, a, dc, da));

      if (intersections.length < 2) continue;
      const p1 = intersections[0];
      const p2 = intersections[1];
      if (p1.distanceToSquared(p2) < 1e-5) continue;

      sectionBuffer.positions.set(
        [p1.x, p1.y, p1.z, p2.x, p2.y, p2.z],
        segmentCount * 6,
      );
      segmentCount += 1;
    }

    sectionBuffer.geometry.getAttribute("position").needsUpdate = true;
    sectionBuffer.geometry.setDrawRange(0, segmentCount * 2);
    sectionBuffer.geometry.computeBoundingSphere();
    const material = line.material as THREE.LineBasicMaterial;
    material.color.set(color);
    material.opacity = THREE.MathUtils.lerp(
      material.opacity,
      segmentCount > 0 ? 0.92 : 0,
      0.16,
    );
  });

  return (
    <lineSegments
      ref={lineRef}
      geometry={sectionBuffer.geometry}
      renderOrder={24}
    >
      <lineBasicMaterial
        color={color}
        transparent
        opacity={0.9}
        depthTest={false}
        depthWrite={false}
      />
    </lineSegments>
  );
}

type HullPoint = {
  x: number;
  y: number;
  world: THREE.Vector3;
  source: THREE.Vector3;
};

function cross2D(origin: HullPoint, a: HullPoint, b: HullPoint) {
  return (
    (a.x - origin.x) * (b.y - origin.y) - (a.y - origin.y) * (b.x - origin.x)
  );
}

function computeConvexHull(points: HullPoint[]) {
  if (points.length <= 3) return points;
  const sorted = [...points].sort((a, b) =>
    a.x === b.x ? a.y - b.y : a.x - b.x,
  );
  const lower: HullPoint[] = [];
  for (const point of sorted) {
    while (
      lower.length >= 2 &&
      cross2D(lower[lower.length - 2], lower[lower.length - 1], point) <= 0
    ) {
      lower.pop();
    }
    lower.push(point);
  }
  const upper: HullPoint[] = [];
  for (let index = sorted.length - 1; index >= 0; index -= 1) {
    const point = sorted[index];
    while (
      upper.length >= 2 &&
      cross2D(upper[upper.length - 2], upper[upper.length - 1], point) <= 0
    ) {
      upper.pop();
    }
    upper.push(point);
  }
  upper.pop();
  lower.pop();
  return lower.concat(upper);
}

function RealProjectionWall({
  projection,
  dimensionLevel,
  objectType,
  objectGroupRef,
  intensity,
}: {
  projection: boolean;
  dimensionLevel: number;
  objectType: FreeLabObject;
  objectGroupRef: MutableRefObject<THREE.Group | null>;
  intensity: number;
}) {
  const wallRef = useRef<THREE.Group>(null);
  const shadowFillRef = useRef<THREE.Mesh>(null);
  const shadowOutlineRef = useRef<THREE.LineSegments>(null);
  const rayLineRef = useRef<THREE.LineSegments>(null);
  const maxHullPoints = 180;
  const maxRays = 9;
  const sourceGeometry = useMemo(
    () => createProjectionGeometry(objectType, dimensionLevel),
    [objectType, dimensionLevel],
  );
  const localMatrix = useMemo(
    () => getProjectionLocalMatrix(objectType, dimensionLevel),
    [objectType, dimensionLevel],
  );
  const projectionMaterialColor = useMemo(
    () => projectionColor(objectType, dimensionLevel),
    [objectType, dimensionLevel],
  );

  const fillBuffer = useMemo(() => {
    const positions = new Float32Array(maxHullPoints * 3 * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setDrawRange(0, 0);
    return { positions, geometry };
  }, []);

  const outlineBuffer = useMemo(() => {
    const positions = new Float32Array(maxHullPoints * 2 * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setDrawRange(0, 0);
    return { positions, geometry };
  }, []);

  const rayBuffer = useMemo(() => {
    const positions = new Float32Array(maxRays * 2 * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setDrawRange(0, 0);
    return { positions, geometry };
  }, []);

  useFrame(({ pointer, clock }) => {
    const wall = wallRef.current;
    const object = objectGroupRef.current;
    const shadowFill = shadowFillRef.current;
    const shadowOutline = shadowOutlineRef.current;
    const rayLine = rayLineRef.current;
    if (!wall || !shadowFill || !shadowOutline || !rayLine) return;

    const time = clock.getElapsedTime();
    wall.rotation.y = THREE.MathUtils.lerp(
      wall.rotation.y,
      -0.42 + pointer.x * 0.035,
      0.08,
    );
    wall.position.y = THREE.MathUtils.lerp(
      wall.position.y,
      pointer.y * 0.035,
      0.08,
    );

    if (!projection || !object) {
      fillBuffer.geometry.setDrawRange(0, 0);
      outlineBuffer.geometry.setDrawRange(0, 0);
      rayBuffer.geometry.setDrawRange(0, 0);
      return;
    }

    object.updateMatrixWorld(true);
    wall.updateMatrixWorld(true);

    const worldMatrix = new THREE.Matrix4().multiplyMatrices(
      object.matrixWorld,
      localMatrix,
    );
    const wallCenter = new THREE.Vector3();
    const wallQuaternion = new THREE.Quaternion();
    const wallScale = new THREE.Vector3();
    wall.matrixWorld.decompose(wallCenter, wallQuaternion, wallScale);

    const normal = new THREE.Vector3(0, 0, 1)
      .applyQuaternion(wallQuaternion)
      .normalize();
    const xAxis = new THREE.Vector3(1, 0, 0)
      .applyQuaternion(wallQuaternion)
      .normalize();
    const yAxis = new THREE.Vector3(0, 1, 0)
      .applyQuaternion(wallQuaternion)
      .normalize();
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(
      normal,
      wallCenter,
    );
    const positionAttr = sourceGeometry.getAttribute(
      "position",
    ) as THREE.BufferAttribute;
    const sampleStride = Math.max(1, Math.ceil(positionAttr.count / 780));
    const wallOffset = normal.clone().multiplyScalar(0.028);
    const points: HullPoint[] = [];
    const seen = new Set<string>();
    const source = new THREE.Vector3();
    const projected = new THREE.Vector3();
    const local = new THREE.Vector3();

    for (let index = 0; index < positionAttr.count; index += sampleStride) {
      source.fromBufferAttribute(positionAttr, index).applyMatrix4(worldMatrix);
      const distance = plane.distanceToPoint(source);
      projected.copy(source).addScaledVector(normal, -distance).add(wallOffset);
      local.copy(projected).sub(wallCenter);
      const x = local.dot(xAxis);
      const y = local.dot(yAxis);

      // Keep the shadow inside the projection wall, like a real exhibit screen.
      if (Math.abs(x) > 0.98 || Math.abs(y) > 1.74) continue;
      const key = `${Math.round(x * 140)}:${Math.round(y * 140)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      points.push({ x, y, world: projected.clone(), source: source.clone() });
    }

    const hull = computeConvexHull(points).slice(0, maxHullPoints - 1);
    if (hull.length < 3) {
      fillBuffer.geometry.setDrawRange(0, 0);
      outlineBuffer.geometry.setDrawRange(0, 0);
      rayBuffer.geometry.setDrawRange(0, 0);
      return;
    }

    const centroid = hull
      .reduce((acc, point) => acc.add(point.world), new THREE.Vector3())
      .multiplyScalar(1 / hull.length);
    let triangleVertexCount = 0;
    for (let index = 0; index < hull.length; index += 1) {
      const current = hull[index];
      const next = hull[(index + 1) % hull.length];
      fillBuffer.positions.set(
        [
          centroid.x,
          centroid.y,
          centroid.z,
          current.world.x,
          current.world.y,
          current.world.z,
          next.world.x,
          next.world.y,
          next.world.z,
        ],
        triangleVertexCount * 3,
      );
      triangleVertexCount += 3;
    }

    let outlineVertexCount = 0;
    for (let index = 0; index < hull.length; index += 1) {
      const current = hull[index].world;
      const next = hull[(index + 1) % hull.length].world;
      outlineBuffer.positions.set(
        [current.x, current.y, current.z, next.x, next.y, next.z],
        outlineVertexCount * 3,
      );
      outlineVertexCount += 2;
    }

    const rayStep = Math.max(1, Math.floor(hull.length / maxRays));
    let rayCount = 0;
    for (
      let index = 0;
      index < hull.length && rayCount < maxRays;
      index += rayStep
    ) {
      const point = hull[index];
      const rayEnd = point.world.clone().addScaledVector(normal, 0.036);
      rayBuffer.positions.set(
        [
          point.source.x,
          point.source.y,
          point.source.z,
          rayEnd.x,
          rayEnd.y,
          rayEnd.z,
        ],
        rayCount * 6,
      );
      rayCount += 1;
    }

    fillBuffer.geometry.getAttribute("position").needsUpdate = true;
    fillBuffer.geometry.setDrawRange(0, triangleVertexCount);
    fillBuffer.geometry.computeBoundingSphere();

    outlineBuffer.geometry.getAttribute("position").needsUpdate = true;
    outlineBuffer.geometry.setDrawRange(0, outlineVertexCount);
    outlineBuffer.geometry.computeBoundingSphere();

    rayBuffer.geometry.getAttribute("position").needsUpdate = true;
    rayBuffer.geometry.setDrawRange(0, rayCount * 2);
    rayBuffer.geometry.computeBoundingSphere();

    const fillMaterial = shadowFill.material as THREE.MeshBasicMaterial;
    fillMaterial.color.set(projectionMaterialColor);
    fillMaterial.opacity = THREE.MathUtils.lerp(
      fillMaterial.opacity,
      0.13 + intensity / 920,
      0.12,
    );

    const outlineMaterial = shadowOutline.material as THREE.LineBasicMaterial;
    outlineMaterial.color.set(projectionMaterialColor);
    outlineMaterial.opacity = THREE.MathUtils.lerp(
      outlineMaterial.opacity,
      0.72 + Math.sin(time * 1.8) * 0.04,
      0.12,
    );

    const rayMaterial = rayLine.material as THREE.LineBasicMaterial;
    rayMaterial.opacity = THREE.MathUtils.lerp(
      rayMaterial.opacity,
      0.045 + intensity / 3400,
      0.1,
    );
  });

  if (!projection) return null;

  return (
    <group>
      <group ref={wallRef} position={[2.92, 0, -0.72]} rotation={[0, -0.42, 0]}>
        <mesh renderOrder={1}>
          <planeGeometry args={[2.05, 3.5]} />
          <meshBasicMaterial
            color="#72dcff"
            transparent
            opacity={0.055}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <lineSegments renderOrder={2}>
          <edgesGeometry args={[new THREE.PlaneGeometry(2.05, 3.5)]} />
          <lineBasicMaterial color="#dff8ff" transparent opacity={0.2} />
        </lineSegments>
      </group>

      <mesh ref={shadowFillRef} geometry={fillBuffer.geometry} renderOrder={16}>
        <meshBasicMaterial
          color={projectionMaterialColor}
          transparent
          opacity={0.16}
          side={THREE.DoubleSide}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>

      <lineSegments
        ref={shadowOutlineRef}
        geometry={outlineBuffer.geometry}
        renderOrder={20}
      >
        <lineBasicMaterial
          color={projectionMaterialColor}
          transparent
          opacity={0.78}
          depthTest={false}
          depthWrite={false}
        />
      </lineSegments>

      <lineSegments
        ref={rayLineRef}
        geometry={rayBuffer.geometry}
        renderOrder={8}
      >
        <lineBasicMaterial
          color="#dff8ff"
          transparent
          opacity={0.055}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

export function FreeLabModel({
  dimensionLevel,
  objectType,
  cut,
  cutTiltX,
  cutTiltZ,
  projection,
  seeds,
  intensity,
  showProjectionInScene = true,
  enableCuttingPlane = true,
  rotationControl,
  onRotationControlChange,
  onObjectRotationChange,
  onCutChange,
  onCutTiltChange,
}: FreeLabModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const rotationNotifyFrame = useRef(0);
  const touchShellRef = useRef<THREE.Mesh>(null);
  const [dragging, setDragging] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [manualRotation, setManualRotation] = useState({ x: 0.35, y: 0 });
  const effectiveRotation = rotationControl ?? manualRotation;
  const [pulse, setPulse] = useState(0);
  const rawCuttingPlane = useCuttingPlane(dimensionLevel, cut, cutTiltX, cutTiltZ);
  const cuttingPlane = enableCuttingPlane ? rawCuttingPlane : null;

  const seedPositions = useMemo(() => {
    return Array.from({ length: seeds }, (_, index) => {
      const angle = index * 2.39996;
      const radius = 1.35 + (index % 3) * 0.28;
      return [
        Math.cos(angle) * radius,
        Math.sin(index * 1.7) * 0.48,
        Math.sin(angle) * radius,
      ] as [number, number, number];
    });
  }, [seeds]);

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    setDragging(true);
    setPulse(1);
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!dragging) return;
    event.stopPropagation();
    const next = {
      x: effectiveRotation.x + event.movementY * 0.007,
      y: effectiveRotation.y + event.movementX * 0.009,
    };
    if (onRotationControlChange) {
      onRotationControlChange(next);
    } else {
      setManualRotation(next);
    }
    onObjectRotationChange?.(next);
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    setDragging(false);
  };

  useFrame(({ pointer, clock }, delta) => {
    const time = clock.getElapsedTime();
    setPulse((value) => Math.max(0, value - delta * 1.55));
    if (groupRef.current) {
      const dimensionalLift = (dimensionLevel - 1) * 0.02;
      const pointerInfluence = rotationControl ? 0 : 1;
      const targetX = effectiveRotation.x + pointer.y * 0.12 * pointerInfluence;
      const targetY = effectiveRotation.y + pointer.x * 0.16 * pointerInfluence;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.1,
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.1,
      );
      groupRef.current.position.y = Math.sin(time * 1.2) * dimensionalLift;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(
          groupRef.current.scale.x,
          (dragging ? 1.06 : hovering ? 1.025 : 1) + pulse * 0.13,
          0.12,
        ),
      );

      rotationNotifyFrame.current += 1;
      if (rotationNotifyFrame.current % 5 === 0) {
        onObjectRotationChange?.({
          x: groupRef.current.rotation.x,
          y: groupRef.current.rotation.y,
        });
      }
    }
    if (touchShellRef.current) {
      const material = touchShellRef.current
        .material as THREE.MeshBasicMaterial;
      material.opacity = THREE.MathUtils.lerp(
        material.opacity,
        hovering ? 0.08 : 0.025,
        0.12,
      );
    }
  });

  const showTesseract = dimensionLevel >= 4;

  return (
    <group>
      <LabGrid dimensionLevel={dimensionLevel} intensity={intensity} />
      <AxisLine
        points={[
          [-3.05, 0, 0],
          [3.05, 0, 0],
        ]}
        color="#72dcff"
        opacity={0.5}
      />
      {dimensionLevel >= 2 && (
        <AxisLine
          points={[
            [0, -2.05, 0],
            [0, 2.05, 0],
          ]}
          color="#9d88ff"
          opacity={0.42}
        />
      )}
      {dimensionLevel >= 3 && (
        <AxisLine
          points={[
            [0, 0, -2.7],
            [0, 0, 2.7],
          ]}
          color="#f3cf77"
          opacity={0.36}
        />
      )}

      <group
        ref={groupRef}
        onPointerOver={() => setHovering(true)}
        onPointerOut={() => setHovering(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {showTesseract ? (
          <group scale={0.8}>
            <TesseractProjectionModel />
            <ShapeCore
              objectType={objectType}
              dimensionLevel={3}
              pulse={pulse * 0.4}
              clippingPlane={cuttingPlane?.plane}
            />
          </group>
        ) : (
          <ShapeCore
            objectType={objectType}
            dimensionLevel={dimensionLevel}
            pulse={pulse}
            clippingPlane={cuttingPlane?.plane}
          />
        )}
        <mesh ref={touchShellRef} visible>
          <sphereGeometry args={[2.05, 24, 24]} />
          <meshBasicMaterial
            color="#72dcff"
            transparent
            opacity={0.025}
            depthWrite={false}
          />
        </mesh>
      </group>

      {cuttingPlane && (
        <SlicePlane
          cut={cuttingPlane}
          objectType={objectType}
          onCutChange={onCutChange}
          onCutTiltChange={onCutTiltChange}
        />
      )}

      <RealSectionSegments
        dimensionLevel={dimensionLevel}
        objectType={objectType}
        objectGroupRef={groupRef}
        cuttingPlane={cuttingPlane}
      />

      {seedPositions.map((position, index) => (
        <GlowPoint
          key={`${index}-${seeds}`}
          position={position}
          index={index}
          dimensionLevel={dimensionLevel}
        />
      ))}

      {showProjectionInScene && (
        <RealProjectionWall
          projection={projection}
          dimensionLevel={dimensionLevel}
          objectType={objectType}
          objectGroupRef={groupRef}
          intensity={intensity}
        />
      )}
    </group>
  );
}
