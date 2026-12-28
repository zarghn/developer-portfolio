import { useEffect } from 'react';

export function useCardSpotlight(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let lastEvent: PointerEvent | null = null;

    const update = () => {
      rafId = 0;
      const event = lastEvent;
      if (!event) return;

      const target = event.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>('.spotlight-card');
      if (!card) return;

      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      lastEvent = event;
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);
}
