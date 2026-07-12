import { useEffect, useState } from 'react';

export function PointerAura() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isDown, setIsDown] = useState(false);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setIsVisible(true);
    };
    const onPointerDown = () => setIsDown(true);
    const onPointerUp = () => setIsDown(false);
    const onPointerLeave = () => setIsVisible(false);

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    document.documentElement.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      className={`pointer-aura ${isVisible ? 'is-visible' : ''} ${isDown ? 'is-down' : ''}`}
      style={{ '--pointer-x': `${position.x}px`, '--pointer-y': `${position.y}px` } as React.CSSProperties}
      aria-hidden="true"
    >
      <span />
      <i />
    </div>
  );
}
