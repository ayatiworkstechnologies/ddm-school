'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { openPopup } from '@/lib/popup';
import { site } from '@/lib/site';
import assembly from '@/public/images/home/hero-4.webp';
import classroom from '@/public/images/home/hero-3.webp';
import library from '@/public/images/home/hero-5.webp';
import visitGreeting from '@/public/images/home/hero-2.webp';
import visitGroup from '@/public/images/home/hero-1.webp';
import NoticePanel from './NoticePanel';

// `line` is the headline, shown on two rows. Keep each row under 15 letters.
// The original banner shows only the school name and tagline, so the headlines use those and facts stated on ddmgroup.in.
const slides = [
  { label: 'Yoga & values', line: ['D.D.M Public', 'School, Korba'], image: visitGroup, alt: 'Senior DDM students practicing pranayama outdoors on the campus lawn', position: 'object-[50%_25%]' },
  { label: 'Safe transport', line: ['Serving Korba', 'since 2001'], image: visitGreeting, alt: 'Young DDM students in yellow uniforms standing beside the school bus with an attendant', position: 'object-[65%_30%] sm:object-[50%_30%] short:object-[50%_20%]' },
  { label: 'Mindfulness', line: ['Excellence', 'in education'], image: classroom, alt: 'Primary DDM students practicing outdoor mindfulness exercises with a teacher', position: 'object-[60%_30%] sm:object-[50%_35%] short:object-[50%_25%]' },
  { label: 'Morning assembly', line: ['Value-based', 'education'], image: assembly, alt: 'DDM students with folded hands and closed eyes at morning assembly in golden sunlight', position: 'object-[50%_25%] sm:object-[50%_25%] short:object-[50%_25%]' },
  { label: 'D.D.M Campus', line: ['Nursery to', 'Class XII'], image: library, alt: 'Entrance gate of the D.D.M Public School campus in Korba', position: 'object-[50%_40%] sm:object-center' },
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
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              const dialog = document.getElementById('apply-form');
              if (dialog instanceof HTMLDialogElement && !dialog.open) openPopup(dialog);
            }}
            className="pointer-events-auto glass group mb-5 inline-flex min-h-11 cursor-pointer items-center gap-3 border-l-4 border-gold px-4 py-2 text-left text-sm transition-colors hover:bg-brand-deep/85 sm:text-base"
          >
            <span className="font-semibold tracking-wider text-gold uppercase">Admissions Open 2027–28</span>
            <span aria-hidden="true" className="text-white/40">|</span>
            <span className="text-white">Nursery to Class XII</span>
            <Icon name="arrowRight" className="size-4 shrink-0 text-gold transition-transform duration-200 group-hover:translate-x-1" />
          </button>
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
