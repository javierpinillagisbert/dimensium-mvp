/** Pure Euclidean geometry. w is a fourth spatial coordinate, not time. */
export type Axis = 0 | 1 | 2 | 3;
export type Vec4 = [number, number, number, number];
export type Vec3 = [number, number, number];
export type Vertex = { id: number; p: Vec4 };
export type Edge = [number, number];
export type Shape = { name: string; vertices: Vertex[]; edges: Edge[] };
export type Template = 'empty' | 'point' | 'line' | 'triangle' | 'house' | 'cube' | 'pyramid' | 'tesseract';
export const AXES = ['X', 'Y', 'Z', 'W'] as const;
export const PLANES = ['XY', 'XZ', 'YZ', 'XW', 'YW', 'ZW'] as const;
export type Plane = typeof PLANES[number];
export type Angles = Record<Plane, number>;
export const PAIRS: Record<Plane, [Axis, Axis]> = {
  XY: [0, 1], XZ: [0, 2], YZ: [1, 2], XW: [0, 3], YW: [1, 3], ZW: [2, 3],
};
export const ZERO_ANGLES: Angles = { XY: 0, XZ: 0, YZ: 0, XW: 0, YW: 0, ZW: 0 };
export const LIMIT = 6;
export const MAX_VERTICES = 96;
export const MAX_EDGES = 512;
export const EDGE_EPSILON = 1e-8;

export function snap(value: number, grid = 0.25) {
  return Math.max(-LIMIT, Math.min(LIMIT, Math.round(value / grid) * grid));
}

export function sameEdge(a: Edge, b: Edge) {
  return (a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0]);
}

function nextId(shape: Shape, count=1) {
  const max = Math.max(0, ...shape.vertices.map(v=>v.id));
  if(max+count<=1e8) return max+1;
  // Imported IDs may be near the bound; find a free contiguous block safely.
  const used=new Set(shape.vertices.map(v=>v.id));
  let start=1;
  while(Array.from({length:count},(_,i)=>start+i).some(id=>used.has(id))) start++;
  return start;
}

export function addVertex(shape: Shape, p: Vec4, connectFrom?: number): { shape: Shape; id: number } | null {
  if (shape.vertices.length >= MAX_VERTICES || (connectFrom !== undefined && shape.edges.length >= MAX_EDGES)) return null;
  if (p.some(x => !Number.isFinite(x) || Math.abs(x) > LIMIT)) return null;
  const id = nextId(shape);
  const connect = shape.vertices.some(v => v.id === connectFrom);
  return { id, shape: { ...shape, vertices: [...shape.vertices, {id, p: [...p]}], edges: connect ? [...shape.edges, [connectFrom!, id]] : shape.edges } };
}

export function setVertex(shape: Shape, id: number, p: Vec4): Shape {
  if (p.some(x => !Number.isFinite(x) || Math.abs(x) > LIMIT)) return shape;
  const old = shape.vertices.find(v => v.id === id);
  if (!old || old.p.every((x, i) => x === p[i])) return shape;
  return { ...shape, vertices: shape.vertices.map(v => v.id === id ? {id, p: [...p]} : v) };
}

export function removeVertex(shape: Shape, id: number): Shape {
  if (!shape.vertices.some(v => v.id === id)) return shape;
  return { ...shape, vertices: shape.vertices.filter(v => v.id !== id), edges: shape.edges.filter(e => !e.includes(id)) };
}

export function connectEdge(shape: Shape, a: number, b: number, toggle = false): Shape {
  if (a === b || !shape.vertices.some(v => v.id === a) || !shape.vertices.some(v => v.id === b)) return shape;
  const pair: Edge = [a, b];
  if (shape.edges.some(e => sameEdge(e, pair))) return toggle ? {...shape, edges: shape.edges.filter(e => !sameEdge(e, pair))} : shape;
  if (shape.edges.length >= MAX_EDGES) return shape;
  return {...shape, edges: [...shape.edges, pair]};
}

/** Translate a copy along one coordinate and join corresponding vertices. */
export function extrude(shape: Shape, axis: Axis, distance: number): Shape | null {
  if (!shape.vertices.length || !Number.isFinite(distance) || Math.abs(distance) < EDGE_EPSILON ||
      shape.vertices.length * 2 > MAX_VERTICES || shape.edges.length * 2 + shape.vertices.length > MAX_EDGES ||
      shape.vertices.some(v => Math.abs(v.p[axis] + distance) > LIMIT)) return null;
  const start = nextId(shape,shape.vertices.length);
  const ids = new Map<number, number>();
  const translated = shape.vertices.map((v, i) => {
    const p: Vec4 = [...v.p]; p[axis] += distance; const id = start + i; ids.set(v.id, id);
    return {id, p};
  });
  return { ...shape, vertices: [...shape.vertices, ...translated], edges: [
    ...shape.edges,
    ...shape.edges.map(([a,b]): Edge => [ids.get(a)!, ids.get(b)!]),
    ...shape.vertices.map((v): Edge => [v.id, ids.get(v.id)!]),
  ] };
}

const flat = (points: [number, number][], closed: boolean, name: string): Shape => ({
  name,
  vertices: points.map(([x,y],i) => ({id:i+1,p:[x,y,0,0]})),
  edges: [...points.slice(1).map((_,i): Edge => [i+1,i+2]), ...(closed && points.length > 2 ? [[points.length,1] as Edge] : [])],
});

export function template(which: Template, name: string): Shape {
  switch(which) {
    case 'empty': return {name, vertices:[], edges:[]};
    case 'point': return flat([[0,0]], false, name);
    case 'line': return flat([[-2,0],[2,0]], false, name);
    case 'triangle': return flat([[-1.5,-1.2],[1.5,-1.2],[0,1.5]], true, name);
    case 'house': return flat([[-1.5,-1.5],[1.5,-1.5],[1.5,0.5],[0,1.75],[-1.5,0.5]], true, name);
    case 'pyramid': return {
      name, vertices: [[-1.3,-1.3,-1.2,0],[1.3,-1.3,-1.2,0],[1.3,1.3,-1.2,0],[-1.3,1.3,-1.2,0],[0,0,1.6,0]].map((p,i)=>({id:i+1,p:p as Vec4})),
      edges:[[1,2],[2,3],[3,4],[4,1],[1,5],[2,5],[3,5],[4,5]],
    };
    case 'cube':
    case 'tesseract': {
      const n = which === 'cube' ? 3 : 4;
      const vertices: Vertex[] = Array.from({length: 2**n}, (_, i) => ({id:i+1,p:AXES.map((_,j)=>j<n?((i&(1<<j))?1:-1):0) as Vec4}));
      const edges: Edge[] = [];
      for(let i=0;i<vertices.length;i++) for(let j=0;j<n;j++) {
        const neighbor = i^(1<<j); if(neighbor>i) edges.push([i+1,neighbor+1]);
      }
      return {name, vertices, edges};
    }
  }
}

/** Fixed-order sequence of rotations in all six coordinate planes. */
export function rotate(p: Vec4, angles: Angles): Vec4 {
  const q: Vec4 = [...p];
  for (const plane of PLANES) {
    const [a,b] = PAIRS[plane];
    const rad = angles[plane] * Math.PI / 180;
    const c = Math.cos(rad), s = Math.sin(rad);
    const x = q[a], y = q[b];
    q[a] = x*c - y*s; q[b] = x*s + y*c;
  }
  return q;
}

export function rotatedShape(shape: Shape, angles: Angles): Shape {
  return {...shape, vertices:shape.vertices.map(v=>({id:v.id,p:rotate(v.p,angles)}))};
}

/** All projection panels share a fixed scale for the current model, invariant under rotation. */
export function boundingRadius(shape: Shape) {
  return Math.max(2, ...shape.vertices.map(v=>Math.hypot(...v.p)));
}

export function projectPlane(p: Vec4, plane: Plane): [number, number] {
  const [a,b] = PAIRS[plane]; return [p[a],p[b]];
}

/** Camera projection from w into xyz; distance is chosen beyond the model radius. */
export function projectXYZ(p: Vec4, perspective: boolean, radius: number): Vec3 {
  const d = radius * 2.5;
  const f = perspective ? d/(d-p[3]) : 1;
  return [p[0]*f,p[1]*f,p[2]*f];
}

/** Camera orbit of a mathematical 3D projection; it never changes the model. */
export function orbit(p: Vec3, yaw: number, pitch: number): Vec3 {
  const y = yaw*Math.PI/180, x = pitch*Math.PI/180;
  const u = p[0]*Math.cos(y)+p[2]*Math.sin(y);
  const z = -p[0]*Math.sin(y)+p[2]*Math.cos(y);
  return [u,p[1]*Math.cos(x)-z*Math.sin(x),p[1]*Math.sin(x)+z*Math.cos(x)];
}

export type Slice = { points: Vec4[]; segments: [Vec4, Vec4][] };
/** Exact intersection of the wireframe (vertices & line segments) with axis = level.
 * No inferred faces or filled volume. Duplicate crossings are geometrically deduplicated.
 */
export function sliceWireframe(shape: Shape, axis: Axis, level: number): Slice {
  const points: Vec4[] = [], segments: [Vec4,Vec4][] = [];
  const byId = new Map(shape.vertices.map(v=>[v.id,v.p]));
  function add(p: Vec4) {
    if (!points.some(q=>q.every((x,i)=>Math.abs(x-p[i])<EDGE_EPSILON))) points.push(p);
  }
  for(const v of shape.vertices) if(Math.abs(v.p[axis]-level)<EDGE_EPSILON) add(v.p);
  for(const [a,b] of shape.edges) {
    const p=byId.get(a), q=byId.get(b); if(!p||!q) continue;
    const d=p[axis]-level, e=q[axis]-level;
    if(Math.abs(d)<EDGE_EPSILON && Math.abs(e)<EDGE_EPSILON) {segments.push([p,q]); continue;}
    if((d < -EDGE_EPSILON && e > EDGE_EPSILON)||(d > EDGE_EPSILON && e < -EDGE_EPSILON)) {
      const t=d/(d-e); const r=p.map((x,i)=>x+t*(q[i]-x)) as Vec4; r[axis]=level; add(r);
    }
  }
  return {points,segments};
}

export function isShape(value: unknown): value is Shape {
  if (!value || typeof value !== 'object') return false;
  const s = value as Shape;
  if (typeof s.name !== 'string' || s.name.length > 80 || !Array.isArray(s.vertices) || !Array.isArray(s.edges) ||
      s.vertices.length > MAX_VERTICES || s.edges.length > MAX_EDGES) return false;
  const ids = new Set<number>();
  for (const v of s.vertices) {
    if (!v || !Number.isSafeInteger(v.id) || v.id<1 || v.id>1e8 || ids.has(v.id) || !Array.isArray(v.p) ||
        v.p.length!==4 || v.p.some(x=>typeof x!=='number'||!Number.isFinite(x)||Math.abs(x)>LIMIT)) return false;
    ids.add(v.id);
  }
  const pairs = new Set<string>();
  for (const e of s.edges) {
    if (!Array.isArray(e) || e.length !== 2 || e[0]===e[1] || !ids.has(e[0]) || !ids.has(e[1])) return false;
    const k = [e[0], e[1]].sort((a,b)=>a-b).join(':');
    if (pairs.has(k)) return false; pairs.add(k);
  }
  return true;
}
