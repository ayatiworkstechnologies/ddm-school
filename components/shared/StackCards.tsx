'use client';

import { useEffect, useRef } from 'react';

/** Large, tall-enough screens only: on smaller ones a section may not fit, and pinning it would hide content. */
const STACK_QUERY = '(min-width: 64rem) and (min-height: 46rem)';

/**
 * Wraps sections marked `data-stack-card` (styled with the `stack:` variant to stick in place).
 * As each section is covered by the next, it shrinks and fades slightly, like a card going under the pile.
 * Without the effect (small screens, reduced motion) the sections simply scroll as normal.
 */
export default function StackCards({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const cards = [...container.querySelectorAll<HTMLElement>('[data-stack-card]')];
    const layout = window.matchMedia(STACK_QUERY);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const reset = () => cards.forEach((card) => card.firstElementChild?.removeAttribute('style'));

    const update = () => {
      frame = 0;
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        const inner = card.firstElementChild as HTMLElement | null;
        if (!next || !inner) return;
        const { top, height } = card.getBoundingClientRect();
        // 0 while the next card is below this one, 1 once it fully covers it
        const covered = Math.min(Math.max((top + height - next.getBoundingClientRect().top) / height, 0), 1);
        inner.style.transform = `scale(${1 - 0.06 * covered})`;
        inner.style.opacity = String(1 - 0.5 * covered);
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

    const setup = () => {
      window.removeEventListener('scroll', onScroll);
      reset();
      if (layout.matches && !calm.matches) {
        window.addEventListener('scroll', onScroll, { passive: true });
        update();
      }
    };

    setup();
    layout.addEventListener('change', setup);
    calm.addEventListener('change', setup);
    return () => {
      window.removeEventListener('scroll', onScroll);
      layout.removeEventListener('change', setup);
      calm.removeEventListener('change', setup);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
