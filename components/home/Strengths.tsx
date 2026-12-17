'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { strengths } from '@/data/home';

const showTime = 3500;

/** The school's strengths. Phones show one at a time, moving upwards by itself; wider screens show them all in a grid. */
export default function Strengths() {
  const box = useRef<HTMLDivElement>(null);
  // Until the page is interactive, phones list all of them
  const [ready, setReady] = useState(false);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    setReady(true);
    // Visitors who ask for less motion start with it paused
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const { top, bottom } = box.current!.getBoundingClientRect();
      const offScreen = bottom < 0 || top > window.innerHeight * 0.9;
      if (offScreen || document.hidden || document.querySelector('dialog[open]')) return;
      setCurrent((current + 1) % strengths.length);
    }, showTime);
    return () => clearInterval(timer);
  }, [current, playing]);

  /** The one before waits above, the next ones wait below. */
  const place = (index: number) => {
    if (index === current) return '';
    const before = index === (current + strengths.length - 1) % strengths.length;
    return `max-sm:opacity-0 ${before ? 'max-sm:-translate-y-full' : 'max-sm:translate-y-full'}`;
  };

  return (
    <div className="mt-16">
      <div
        ref={box}
        data-reveal="cards"
        className="grid gap-px bg-white/20 max-sm:overflow-hidden max-sm:border-y max-sm:border-white/20 sm:grid-cols-2 lg:grid-cols-4"
      >
        {strengths.map(({ title, text }, index) => (
          <div
            key={title}
            className={`bg-brand py-6 sm:p-6 ${
              ready
                ? `max-sm:col-start-1 max-sm:row-start-1 motion-safe:max-sm:transition-[translate,opacity] motion-safe:max-sm:duration-700 ${place(index)}`
                : ''
            }`}
          >
            <h3 className="display text-3xl">{title}</h3>
            <p className="mt-3 leading-relaxed text-shirt">{text}</p>
          </div>
        ))}
      </div>
      <div data-keep-clear role="group" aria-label="Choose a strength" className="-ml-2 mt-2 flex items-center sm:hidden">
        {strengths.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Show ${title}`}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
            className="flex h-11 cursor-pointer items-center px-2"
          >
            <span className={`h-1 transition-all duration-300 ${index === current ? 'w-9 bg-gold' : 'w-7 bg-white/50'}`} />
          </button>
        ))}
        <button
          type="button"
          aria-label={playing ? 'Pause automatic changes' : 'Start automatic changes'}
          onClick={() => setPlaying(!playing)}
          className="ml-auto grid size-11 cursor-pointer place-items-center hover:text-gold"
        >
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
      </div>
    </div>
  );
}
