import { useId, useRef } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import type { Language } from '../i18n';
import { DimensiumLogo } from '../components/DimensiumLogo';
import { copy } from './content';

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

export function HomePortal({ lang, paused, onToggleMotion }: { lang: Language; paused: boolean; onToggleMotion: () => void }) {
  const t = copy[lang];
  const stage = useRef<HTMLDivElement>(null);
  const tilt = useRef({ x: 0, y: 0 });
  const drag = useRef<number | null>(null);
  const instructions = useId();

  function orient(x: number, y: number) {
    tilt.current = { x: clamp(x), y: clamp(y) };
    stage.current?.style.setProperty('--portal-x', `${-tilt.current.y * 22}deg`);
    stage.current?.style.setProperty('--portal-y', `${tilt.current.x * 32}deg`);
    stage.current?.style.setProperty('--portal-glow-x', `${50 + tilt.current.x * 20}%`);
    stage.current?.style.setProperty('--portal-glow-y', `${45 + tilt.current.y * 16}%`);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' && drag.current !== event.pointerId) return;
    if (drag.current !== null && drag.current !== event.pointerId) return;
    const rect = event.currentTarget.getBoundingClientRect();
    orient((event.clientX - rect.left) / rect.width * 2 - 1, (event.clientY - rect.top) / rect.height * 2 - 1);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    move(event);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current === event.pointerId) drag.current = null;
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    const { x, y } = tilt.current;
    switch (event.key) {
      case 'ArrowLeft': orient(x - 0.2, y); break;
      case 'ArrowRight': orient(x + 0.2, y); break;
      case 'ArrowUp': orient(x, y - 0.2); break;
      case 'ArrowDown': orient(x, y + 0.2); break;
      case 'Home': orient(0, 0); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <div className={'m-portal' + (paused ? ' m-portal-paused' : '')}>
      <div
        className="m-portal-stage"
        ref={stage}
        role="group"
        aria-label={t.portalLabel}
        aria-describedby={instructions}
        tabIndex={0}
        onPointerMove={move}
        onPointerDown={startDrag}
        onPointerUp={endDrag}
        onLostPointerCapture={endDrag}
        onPointerCancel={event => { endDrag(event); orient(0, 0); }}
        onPointerLeave={event => { if (drag.current === null && event.pointerType === 'mouse') orient(0, 0); }}
        onKeyDown={keyboard}
      >
        <DimensiumLogo variant="hero" showTagline />
      </div>
      <span className="m-sr" id={instructions}>{t.portalKeyboard}</span>
      <div className="m-portal-controls">
        <span className="m-portal-hint">{t.portalHint}</span>
        <div className="m-portal-buttons">
          <button type="button" className="m-portal-reset" onClick={() => orient(0, 0)} aria-label={t.portalReset}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10a8 8 0 1 1 2.2 7.7M4 4v6h6" /></svg>
            {t.portalReset}
          </button>
          <button type="button" className="m-portal-motion" onClick={onToggleMotion} aria-label={paused ? t.portalPlay : t.portalPause} title={paused ? t.portalPlay : t.portalPause}>
            {paused
              ? <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 5v14m6-14v14" /></svg>}
            <span className="m-sr">{paused ? t.portalPlay : t.portalPause}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
