import { useEffect, useMemo, useRef } from 'react';

type CosmicIntensity = 'minimal' | 'realistic' | 'epic';
type CosmicMood = 'intro' | 'learning' | 'lab' | 'advanced' | 'precise' | 'deep';

type CosmicBackgroundProps = {
  intensity: CosmicIntensity;
  mood: CosmicMood;
  focusMode?: boolean;
};

type Star = {
  id: number;
  x: number;
  y: number;
  size: number;
  alpha: number;
  depth: number;
  delay: number;
  tint: 'blue' | 'white' | 'amber' | 'red';
  blur: number;
};

type Nebula = {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  hue: 'orion' | 'lagoon' | 'veil' | 'carina' | 'dust';
  depth: number;
  rotate: number;
  opacity: number;
};

type Galaxy = {
  id: number;
  x: number;
  y: number;
  size: number;
  depth: number;
  rotate: number;
  type: 'spiral' | 'edge' | 'elliptical';
  alpha: number;
};

type Quasar = {
  id: number;
  x: number;
  y: number;
  depth: number;
  rotate: number;
};

const STAR_COUNT: Record<CosmicIntensity, number> = {
  minimal: 90,
  realistic: 240,
  epic: 360
};

const NEBULA_COUNT: Record<CosmicIntensity, number> = {
  minimal: 1,
  realistic: 5,
  epic: 8
};

const GALAXY_COUNT: Record<CosmicIntensity, number> = {
  minimal: 1,
  realistic: 5,
  epic: 8
};

const QUASAR_COUNT: Record<CosmicIntensity, number> = {
  minimal: 0,
  realistic: 2,
  epic: 4
};

const MOOD_LABELS: Record<CosmicMood, string> = {
  intro: 'Entrada cósmica realista',
  learning: 'Aprendizaje limpio',
  lab: 'Laboratorio controlado',
  advanced: 'Espacio profundo avanzado',
  precise: 'Precisión visual',
  deep: 'Escala profunda'
};

const deterministic = (seed: number) => {
  const value = Math.sin(seed * 999.91) * 10000;
  return value - Math.floor(value);
};

function makeStars(count: number): Star[] {
  const tints: Star['tint'][] = ['white', 'blue', 'white', 'amber', 'white', 'red', 'blue'];
  return Array.from({ length: count }, (_, index) => {
    const rareGiant = deterministic(index + 1701) > 0.965;
    const depth = 0.15 + deterministic(index + 303) * 1.45;
    return {
      id: index,
      x: deterministic(index + 3) * 100,
      y: deterministic(index + 51) * 100,
      size: rareGiant ? 2.6 + deterministic(index + 73) * 2.8 : 0.45 + deterministic(index + 99) * 1.75,
      alpha: rareGiant ? 0.7 + deterministic(index + 81) * 0.3 : 0.22 + deterministic(index + 201) * 0.72,
      depth,
      delay: deterministic(index + 419) * -18,
      tint: tints[Math.floor(deterministic(index + 1205) * tints.length)],
      blur: deterministic(index + 2112) > 0.88 ? 0.55 : deterministic(index + 2113) * 0.18
    };
  });
}

function makeNebulas(count: number): Nebula[] {
  const hues: Nebula['hue'][] = ['orion', 'lagoon', 'dust', 'veil', 'carina', 'orion', 'dust', 'lagoon'];
  const anchors = [
    { x: 16, y: 22 },
    { x: 78, y: 18 },
    { x: 58, y: 70 },
    { x: 28, y: 78 },
    { x: 90, y: 62 },
    { x: 44, y: 36 },
    { x: 8, y: 66 },
    { x: 67, y: 42 }
  ];

  return Array.from({ length: count }, (_, index) => {
    const anchor = anchors[index % anchors.length];
    return {
      id: index,
      x: Math.max(2, Math.min(96, anchor.x + (deterministic(index + 17) - 0.5) * 14)),
      y: Math.max(4, Math.min(94, anchor.y + (deterministic(index + 73) - 0.5) * 16)),
      w: 30 + deterministic(index + 123) * 38,
      h: 24 + deterministic(index + 223) * 34,
      hue: hues[index % hues.length],
      depth: 0.3 + deterministic(index + 327) * 1.05,
      rotate: -38 + deterministic(index + 431) * 76,
      opacity: 0.2 + deterministic(index + 511) * 0.34
    };
  });
}

function makeGalaxies(count: number): Galaxy[] {
  const types: Galaxy['type'][] = ['spiral', 'edge', 'elliptical', 'spiral', 'edge', 'spiral', 'elliptical'];
  const anchors = [
    { x: 13, y: 68 },
    { x: 82, y: 28 },
    { x: 70, y: 78 },
    { x: 32, y: 16 },
    { x: 92, y: 58 },
    { x: 50, y: 86 },
    { x: 9, y: 28 },
    { x: 60, y: 20 }
  ];

  return Array.from({ length: count }, (_, index) => {
    const anchor = anchors[index % anchors.length];
    return {
      id: index,
      x: anchor.x + (deterministic(index + 905) - 0.5) * 10,
      y: anchor.y + (deterministic(index + 955) - 0.5) * 10,
      size: 5 + deterministic(index + 1005) * 8,
      depth: 0.42 + deterministic(index + 1055) * 1.1,
      rotate: deterministic(index + 1105) * 360,
      type: types[index % types.length],
      alpha: 0.16 + deterministic(index + 1155) * 0.26
    };
  });
}

function makeQuasars(count: number): Quasar[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    x: 10 + deterministic(index + 2401) * 80,
    y: 10 + deterministic(index + 2451) * 80,
    depth: 0.5 + deterministic(index + 2501) * 1.25,
    rotate: deterministic(index + 2551) * 180
  }));
}

function moodFromScene(sceneId: string): CosmicMood {
  if (sceneId === 'welcome') return 'intro';
  if (sceneId === 'free-lab' || sceneId === 'touch-lab' || sceneId === 'rigor-lab') return 'lab';
  if (sceneId === 'compact') return 'deep';
  if (sceneId === 'shadows' || sceneId === 'space' || sceneId === 'flatland') return 'precise';
  if (sceneId === 'beyond-4d' || sceneId === 'string-brane' || sceneId === 'eleven') return 'advanced';
  return 'learning';
}

export function getCosmicMoodForScene(sceneId: string): CosmicMood {
  return moodFromScene(sceneId);
}

export function CosmicBackground({ intensity, mood, focusMode = false }: CosmicBackgroundProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stars = useMemo(() => makeStars(STAR_COUNT[intensity]), [intensity]);
  const nebulas = useMemo(() => makeNebulas(NEBULA_COUNT[intensity]), [intensity]);
  const galaxies = useMemo(() => makeGalaxies(GALAXY_COUNT[intensity]), [intensity]);
  const quasars = useMemo(() => makeQuasars(QUASAR_COUNT[intensity]), [intensity]);
  const visibleConstellations = intensity === 'minimal' ? 1 : intensity === 'realistic' ? 2 : 4;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let frame = 0;
    const onPointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5).toFixed(4);
        const y = (event.clientY / window.innerHeight - 0.5).toFixed(4);
        root.style.setProperty('--cosmic-x', x);
        root.style.setProperty('--cosmic-y', y);
      });
    };

    window.addEventListener('pointermove', onPointerMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`cosmic-background-real real-space-background cosmic-${intensity} cosmic-mood-${mood} ${focusMode ? 'cosmic-focus' : ''}`}
      aria-hidden="true"
      title={MOOD_LABELS[mood]}
    >
      <div className="cosmic-depth cosmic-depth-far" />
      <div className="real-space-milky-way" />
      <div className="real-space-dust" />

      <div className="real-space-galaxies">
        {galaxies.map((galaxy) => (
          <span
            key={galaxy.id}
            className={`galaxy galaxy-${galaxy.type}`}
            style={{
              left: `${galaxy.x}%`,
              top: `${galaxy.y}%`,
              width: `${galaxy.size}vw`,
              height: `${galaxy.size}vw`,
              opacity: galaxy.alpha,
              transform: `translate3d(calc(var(--cosmic-x) * ${galaxy.depth * -18}px), calc(var(--cosmic-y) * ${galaxy.depth * -12}px), 0) rotate(${galaxy.rotate}deg)`
            }}
          />
        ))}
      </div>

      <div className="cosmic-nebulas real-space-nebulas">
        {nebulas.map((nebula) => (
          <span
            key={nebula.id}
            className={`nebula nebula-${nebula.hue}`}
            style={{
              left: `${nebula.x}%`,
              top: `${nebula.y}%`,
              width: `${nebula.w}vw`,
              height: `${nebula.h}vw`,
              opacity: nebula.opacity,
              transform: `translate3d(calc(var(--cosmic-x) * ${nebula.depth * -38}px), calc(var(--cosmic-y) * ${nebula.depth * -26}px), 0) rotate(${nebula.rotate}deg)`
            }}
          />
        ))}
      </div>

      <div className="cosmic-stars cosmic-stars-far">
        {stars.slice(0, Math.floor(stars.length * 0.5)).map((star) => (
          <span
            key={star.id}
            className={`star star-${star.tint}`}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.alpha,
              filter: `blur(${star.blur}px)`,
              animationDelay: `${star.delay}s`,
              transform: `translate3d(calc(var(--cosmic-x) * ${star.depth * -10}px), calc(var(--cosmic-y) * ${star.depth * -8}px), 0)`
            }}
          />
        ))}
      </div>

      <svg className="cosmic-constellations" viewBox="0 0 1000 650" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: visibleConstellations }).map((_, index) => {
          const x = 80 + deterministic(index + 600) * 760;
          const y = 60 + deterministic(index + 700) * 500;
          const p1 = `${x},${y}`;
          const p2 = `${x + 80 + deterministic(index + 1) * 70},${y + 30 + deterministic(index + 2) * 70}`;
          const p3 = `${x + 180 + deterministic(index + 3) * 80},${y - 20 + deterministic(index + 4) * 95}`;
          const p4 = `${x + 250 + deterministic(index + 5) * 90},${y + 70 + deterministic(index + 6) * 90}`;
          return (
            <g key={index} className={`constellation constellation-${index + 1}`}>
              <polyline points={`${p1} ${p2} ${p3} ${p4}`} />
              {[p1, p2, p3, p4].map((point, pointIndex) => {
                const [cx, cy] = point.split(',');
                return <circle key={pointIndex} cx={cx} cy={cy} r={pointIndex === 0 ? 3.2 : 2.4} />;
              })}
            </g>
          );
        })}
      </svg>

      <div className="cosmic-stars cosmic-stars-near">
        {stars.slice(Math.floor(stars.length * 0.5)).map((star) => (
          <span
            key={star.id}
            className={`star star-${star.tint}`}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size * 1.12}px`,
              height: `${star.size * 1.12}px`,
              opacity: star.alpha,
              filter: `blur(${star.blur * 0.6}px)`,
              animationDelay: `${star.delay}s`,
              transform: `translate3d(calc(var(--cosmic-x) * ${star.depth * -28}px), calc(var(--cosmic-y) * ${star.depth * -20}px), 0)`
            }}
          />
        ))}
      </div>

      <div className="cosmic-beacons real-space-quasars">
        {quasars.map((quasar) => (
          <span
            key={quasar.id}
            className="beacon quasar"
            style={{
              left: `${quasar.x}%`,
              top: `${quasar.y}%`,
              transform: `translate3d(calc(var(--cosmic-x) * ${quasar.depth * -22}px), calc(var(--cosmic-y) * ${quasar.depth * -16}px), 0) rotate(${quasar.rotate}deg)`
            }}
          />
        ))}
      </div>

      <div className="real-space-lens" />
      <div className="cosmic-vignette" />
    </div>
  );
}

export type { CosmicIntensity, CosmicMood };
