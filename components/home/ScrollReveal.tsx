'use client';

import { useEffect } from 'react';

const countTime = 1400;

/** Counts a figure such as "2,500+" or "98.5%" up from zero, keeping its commas, decimals and symbols. */
function countUp(element: HTMLElement) {
  const text = element.firstChild;
  const final = text?.nodeValue ?? '';
  const number = final.match(/[\d,.]+/)?.[0];
  if (!text || !number) return () => {};

  const target = Number(number.replaceAll(',', ''));
  const decimals = number.split('.')[1]?.length ?? 0;
  const format = { minimumFractionDigits: decimals, maximumFractionDigits: decimals };
  const start = performance.now();
  let frame = 0;
  element.style.minWidth = `${element.offsetWidth}px`;

  const finish = () => {
    cancelAnimationFrame(frame);
    text.nodeValue = final;
    element.style.minWidth = '';
  };
  const tick = (now: number) => {
    const progress = Math.min(Math.max((now - start) / countTime, 0), 1);
    if (progress === 1) return finish();
    const eased = 1 - (1 - progress) ** 3;
    text.nodeValue = final.replace(number, (target * eased).toLocaleString('en-IN', format));
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return finish;
}

/**
 * Plays each section's entrance once, as it scrolls into view. Styles are in globals.css under "Section entrances".
 * Mark elements with data-reveal="line | title | rise | photo | photos | cards | slide | name | drop", and figures with data-count.
 * Content is only hidden from here, so without JavaScript or with reduced motion everything simply shows.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const finishers: (() => void)[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue;
          observer.unobserve(target);
          if (target.dataset.reveal) target.dataset.state = 'in';
          if ('count' in target.dataset) finishers.push(countUp(target));
        }
      },
      // The tall top margin counts sections a fast scroll has skipped past, so none stays hidden
      { rootMargin: '100000px 0px -12% 0px' },
    );

    // Anything already on screen or scrolled past stays as it is
    const elements = [...document.querySelectorAll<HTMLElement>('main [data-reveal], main [data-count]')].filter(
      // "name" keeps its first letter showing while it waits, so it can also start on screen
      (element) => element.getBoundingClientRect().top > window.innerHeight * (element.dataset.reveal === 'name' ? 0.5 : 1),
    );
    for (const element of elements) {
      if (element.dataset.reveal) element.dataset.state = 'wait';
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      finishers.forEach((finish) => finish());
      elements.forEach((element) => delete element.dataset.state);
    };
  }, []);

  return null;
}
