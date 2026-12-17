'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';

/**
 * Square button in the bottom corner. Shows once the visitor has scrolled down a screen,
 * and steps aside while it would cover controls marked data-keep-clear, such as slider arrows.
 */
export default function BackToTop() {
  const button = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => {
      const spot = button.current!.getBoundingClientRect();
      const covers = [...document.querySelectorAll('[data-keep-clear]')].some((element) => {
        const box = element.getBoundingClientRect();
        return box.width > 0 && box.left < spot.right && box.right > spot.left && box.top < spot.bottom + 8 && box.bottom > spot.top - 8;
      });
      setShown(window.scrollY > window.innerHeight && !covers);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  function toTop() {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  }

  return (
    <button
      ref={button}
      type="button"
      aria-label="Back to top"
      onClick={toTop}
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      className={`back-to-top fixed bottom-4 right-4 z-30 grid size-12 cursor-pointer place-items-center bg-brand text-gold shadow-lg shadow-brand-deep/30 transition-[opacity,translate,background-color] duration-300 hover:bg-accent hover:text-white md:bottom-6 md:right-6 ${
        shown ? '' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <Icon name="arrowUp" className="size-5" />
    </button>
  );
}
