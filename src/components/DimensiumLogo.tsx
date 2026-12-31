import { useId } from 'react';
import { useLanguage } from '../i18n';
interface DimensiumLogoProps {
  variant?: 'header' | 'hero' | 'mark' | 'compact';
  showTagline?: boolean;
  className?: string;
  animated?: boolean;
}

export function DimensiumLogo({ variant = 'header', showTagline = false, className = '', animated = false }: DimensiumLogoProps) {
  const { t } = useLanguage();
  const animationClass = animated ? ' dimensium-logo--animated' : '';
  return (
    <div className={`dimensium-logo dimensium-logo--${variant}${animationClass} ${className}`} aria-label="Dimensium">
      <DimensiumMark />
      {variant !== 'mark' && variant !== 'compact' && (
        <div className="dimensium-logo__text">
          <span className="dimensium-wordmark" aria-hidden="true">
            <span>D</span><span>I</span><span>M</span><span className="dimensium-wordmark__e">E</span><span>N</span><span>S</span><span>I</span><span>U</span><span>M</span>
          </span>
          <span className="sr-only">Dimensium</span>
          {showTagline && <span className="dimensium-logo__tagline">{t.logoTagline}</span>}
        </div>
      )}
    </div>
  );
}

export function DimensiumMark() {
  const { t } = useLanguage();
  // Header and hero render together; each SVG needs its own paint servers.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const portalA = `dimensiumPortalA-${uid}`;
  const portalB = `dimensiumPortalB-${uid}`;
  const core = `dimensiumCore-${uid}`;
  const glow = `dimensiumGlow-${uid}`;
  return (
    <svg className="dimensium-mark" viewBox="0 0 120 120" role="img" aria-label={t.logoSymbolAria}>
      <defs>
        <linearGradient id={portalA} x1="18" y1="22" x2="102" y2="98" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7ae7ff" />
          <stop offset="0.46" stopColor="#7b8cff" />
          <stop offset="1" stopColor="#b978ff" />
        </linearGradient>
        <linearGradient id={portalB} x1="32" y1="22" x2="93" y2="101" gradientUnits="userSpaceOnUse">
          <stop stopColor="#bff7ff" stopOpacity="0.84" />
          <stop offset="0.44" stopColor="#7ee2ff" stopOpacity="0.38" />
          <stop offset="1" stopColor="#9d88ff" stopOpacity="0.72" />
        </linearGradient>
        <radialGradient id={core} cx="50%" cy="50%" r="50%">
          <stop stopColor="#fff8d8" />
          <stop offset="0.38" stopColor="#f4cf77" />
          <stop offset="1" stopColor="#f4cf77" stopOpacity="0" />
        </radialGradient>
        <filter id={glow} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.8" result="blur" />
          <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.45 0 0 0 0 0.78 0 0 0 0 1 0 0 0 0.85 0" result="colorBlur" />
          <feMerge>
            <feMergeNode in="colorBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g className="dimensium-mark__halo">
        <circle cx="60" cy="60" r="49" fill="none" stroke="rgba(126,226,255,.18)" strokeWidth="1" />
        <path d="M60 10v100M10 60h100" stroke="rgba(216,234,255,.34)" strokeWidth="1" strokeDasharray="3 8" />
      </g>
      <g className="dimensium-mark__orbit">
        <path d="M13 60c10-10 84-10 94 0-10 10-84 10-94 0Z" fill="none" stroke="#f3cf77" strokeWidth="1.25" opacity="0.62" />
        <path d="M24 74c13 9 58 7 73-4" stroke="rgba(157,136,255,.28)" strokeWidth="1" fill="none" />
      </g>
      <g className="dimensium-mark__portal">
        <path d="M38 18 83 35v62L38 102Z" fill="rgba(114,220,255,.12)" stroke={`url(#${portalB})`} strokeWidth="4.6" strokeLinejoin="round" filter={`url(#${glow})`} />
        <path d="M46 32 74 43v40L46 88Z" fill="rgba(157,136,255,.10)" stroke={`url(#${portalA})`} strokeWidth="3.2" strokeLinejoin="round" opacity="0.94" />
        <path d="M38 18 46 32M83 35 74 43M83 97 74 83M38 102 46 88" stroke="rgba(238,248,255,.42)" strokeWidth="1" />
      </g>
      <g className="dimensium-mark__near-orbit">
        <path className="dimensium-mark__near-orbit-path" d="M17 60c12-15 74-17 90-2-7 13-75 17-96 4" fill="none" stroke="rgba(255,222,142,.82)" strokeWidth="1.55" strokeLinecap="round" />
        <circle className="dimensium-mark__satellite" cx="100" cy="59" r="2.2" fill="#ffe7a8" />
      </g>
      <g className="dimensium-mark__core">
        <circle cx="60" cy="60" r="9" fill={`url(#${core})`} />
        <circle cx="60" cy="60" r="3.5" fill="#fff4c7" />
      </g>
    </svg>
  );
}
