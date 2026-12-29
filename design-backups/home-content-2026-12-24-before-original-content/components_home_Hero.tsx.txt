'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { site } from '@/lib/site';
import assembly from '@/public/images/assembly.jpg';
import classroom from '@/public/images/classroom.jpg';
import library from '@/public/images/library.jpg';
import visitGreeting from '@/public/images/official-visit-greeting.jpg';
import visitGroup from '@/public/images/official-visit-group.jpg';
import NoticePanel from './NoticePanel';

// `line` is the headline, shown on two rows. Keep each row under 15 letters.
const slides = [
  { label: 'Official visit', line: ['A proud day', 'for our school'], image: visitGroup, alt: 'Four DDM students in navy blazers and two adults standing beside a seated dignitary, with Indian flags behind them', position: 'object-[62%_50%] sm:object-[50%_60%] short:object-[50%_30%]' },
  { label: 'Meeting the students', line: ['Big dreams', 'start early'], image: visitGreeting, alt: 'DDM students being introduced to the dignitary', position: 'max-sm:portrait:origin-top max-sm:portrait:scale-112 object-[50%_50%] sm:object-[50%_40%] short:object-[50%_0%]' },
  { label: 'Classroom', line: ['Excellence', 'in education'], image: classroom, alt: 'A smiling DDM student in a navy sweater raises a hand in class', position: 'object-[66%_0%] sm:object-[42%_0%] short:object-[42%_32%]' },
  { label: 'Morning assembly', line: ['Strong values', 'for life'], image: assembly, alt: 'Students with folded hands and closed eyes at morning assembly', position: 'object-[42%_30%]' },
  { label: 'Library', line: ['Big ideas', 'start here'], image: library, alt: 'Senior students reading at a long table in the school library', position: 'max-sm:portrait:origin-top max-sm:portrait:scale-112 object-[88%_50%] sm:object-center' },
];
const slideTime = 6000;

const sizes = '(max-width: 639px) 680px, (max-width: 1023px) 1024px, 100vw';
const fade = 'object-cover transition-opacity duration-1000 motion-reduce:transition-none';
// Scales with the screen on large displays, so the headline stays clear of the student.
const gutter = 'page-gutter wide:px-[5.55vw]';

/** One span per letter, numbered so the stylesheet can type them out in order. */
const letters = (text: string, from: number) =>
  [...text].map((letter, index) => (
    <span key={index} className="type-letter" style={{ '--i': from + index } as React.CSSProperties}>{letter}</span>
  ));

/** Photo slider with a headline for each photo, its indicators and the latest notices. */
export default function Hero() {
  const [current, setCurrent] = useState(0);
  // Photos already shown, plus the next one: the rest are not downloaded until needed
  const [loaded, setLoaded] = useState([0]);
  const [playing, setPlaying] = useState(true);

  // Visitors who ask for less motion start with the slider paused
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    setLoaded((before) => [...new Set([...before, current, (current + 1) % slides.length])]);
  }, [current]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), slideTime);
    return () => clearTimeout(timer);
  }, [current, playing]);

  return (
    <section className="relative isolate h-[52rem] overflow-hidden bg-brand text-white sm:h-[50rem] short:h-[max(22rem,100svh)] lg:h-[clamp(44rem,min(50vw+8rem,100svh),76rem)]">
      {slides.map(({ label, image, alt, position }, index) => (index === current || loaded.includes(index)) && (
        <Image
          key={label}
          src={image}
          alt={alt}
          aria-hidden={index !== current}
          fill
          preload={index === 0}
          quality={90}
          placeholder="blur"
          sizes={sizes}
          className={`hero-photo -z-30 ${fade} ${position} ${index === current ? '' : 'opacity-0'}`}
        />
      ))}
      {/* Soft neutral shadow behind the headline only: bottom on phones, lower left on wider screens */}
      <div className="absolute inset-0 -z-20 bg-linear-to-t from-black/75 via-black/35 via-40% to-transparent to-70% sm:bg-radial-[ellipse_75%_95%_at_0%_100%] sm:from-black/75 sm:via-black/45 sm:via-45% sm:to-transparent sm:to-100% max-sm:short:bg-linear-to-t max-sm:short:to-90%" />
      <div className={`${gutter} absolute inset-x-0 bottom-4 flex flex-col-reverse gap-2 sm:bottom-8 sm:flex-row sm:items-end sm:justify-between lg:bottom-10 short:bottom-4 short:flex-row short:items-end short:justify-between`}>
        {/* Phones: the headline sits just above the notices. From tablets up it is pinned to the lower left. */}
        <div className="pointer-events-none -z-10 order-last mb-3 sm:absolute sm:inset-x-0 sm:bottom-16 sm:mb-0 sm:page-gutter sm:wide:px-[5.55vw] lg:bottom-18 short:absolute short:inset-x-0 short:bottom-14 short:mb-0 short:page-gutter">
          <h1 className="sr-only">{site.name}, Korba: excellence in education since 2001</h1>
          <div className="@container grid">
            {slides.map(({ label, line: [start, end] }, index) => (
              <p
                key={label}
                aria-hidden={index !== current}
                className={`display col-start-1 row-start-1 whitespace-nowrap text-[21cqi] leading-[0.9] sm:text-[9cqi] short:text-[8.5cqi] ${
                  index === current ? 'hero-headline' : 'opacity-0'
                }`}
              >
                <span className="sr-only">{start} {end}</span>
                <span aria-hidden="true">
                  <span className="block">{letters(start, 0)}</span>
                  <span className="block">{letters(end, start.length)}</span>
                </span>
              </p>
            ))}
          </div>
        </div>
        <div role="group" aria-label="Banner photos" className="flex items-center drop-shadow-[0_1px_2px_rgb(0_0_0/0.7)] max-sm:justify-center sm:-ml-2 short:-ml-2">
          {slides.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-label={`Show photo ${index + 1} of ${slides.length}: ${label}`}
              aria-current={index === current}
              onClick={() => setCurrent(index)}
              className="group flex h-11 cursor-pointer items-center px-2 short:px-1"
            >
              <span className={`h-1 transition-all duration-300 ${index === current ? 'w-9 bg-gold sm:w-12 short:w-9' : 'w-7 bg-white/85 group-hover:bg-white'}`} />
            </button>
          ))}
          <button
            type="button"
            aria-label={playing ? 'Pause photo slider' : 'Play photo slider'}
            onClick={() => setPlaying(!playing)}
            className="grid size-11 cursor-pointer place-items-center hover:text-gold"
          >
            <Icon name={playing ? 'pause' : 'play'} className="size-5" />
          </button>
        </div>
        <NoticePanel />
      </div>
    </section>
  );
}
