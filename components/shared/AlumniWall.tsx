'use client';

import Image from 'next/image';
import { useState } from 'react';
import { alumni } from '@/data/alumni';

/**
 * Large screens: graduates stand side by side like a class photo, and the chosen one opens to show their story.
 * Smaller screens: a plain list with small photos, every story visible.
 */
export default function AlumniWall() {
  const [active, setActive] = useState(0);

  return (
    <ul
      data-reveal="rise"
      style={{ '--columns': alumni.map((_, index) => (index === active ? '6fr' : '1fr')).join(' ') } as React.CSSProperties}
      className="mt-10 grid gap-x-10 gap-y-10 md:max-lg:grid-cols-2 lg:h-[34rem] lg:grid-cols-(--columns) lg:gap-2 lg:transition-[grid-template-columns] lg:duration-500 lg:ease-out motion-reduce:transition-none"
    >
      {alumni.map(({ title, field, quote, carried, photo, focus }, index) => {
        const open = index === active;
        return (
          <li key={title} className="relative min-w-0 lg:overflow-hidden lg:bg-shirt">
            <figure className="grid grid-cols-[6rem_1fr] items-center gap-x-5 gap-y-4 lg:block lg:h-full">
              <div
                className={`relative aspect-square overflow-hidden lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:transition-[width] lg:duration-500 lg:ease-out motion-reduce:transition-none ${
                  open ? 'lg:w-[45%]' : 'lg:w-full'
                }`}
              >
                <Image
                  src={photo}
                  alt={`Portrait: ${title}`}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 544px, 96px"
                  style={{ objectPosition: focus }}
                  className="object-cover max-lg:object-top"
                />
                {/* Name on a closed photo */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 flex items-end justify-center bg-linear-to-t from-brand-deep via-brand-deep/40 via-60% to-transparent pb-6 text-white transition-opacity duration-300 max-lg:hidden ${open ? 'opacity-0' : ''}`}
                >
                  <span className="display rotate-180 whitespace-nowrap text-3xl leading-none [writing-mode:vertical-rl]">{title}</span>
                </span>
              </div>
              <div
                className={`contents lg:absolute lg:inset-y-0 lg:right-0 lg:left-[45%] lg:flex lg:flex-col lg:justify-center lg:p-6 xl:p-10 ${
                  open ? 'lg:opacity-100 lg:transition-opacity lg:delay-300 lg:duration-300' : 'lg:invisible lg:opacity-0'
                }`}
              >
                <figcaption className="lg:order-last lg:mt-6">
                  <span className="display mb-1.5 block text-4xl text-accent lg:hidden">{carried}</span>
                  <span className="block text-lg font-semibold leading-snug text-brand">{title}</span>
                  <span className="text-slate-700">{field}</span>
                </figcaption>
                <p className="display text-balance text-5xl text-accent max-lg:hidden xl:text-6xl">{carried}</p>
                <blockquote className="text-lg leading-relaxed max-lg:col-span-2 lg:mt-5 xl:text-xl xl:leading-relaxed">“{quote}”</blockquote>
              </div>
            </figure>
            <button
              type="button"
              aria-expanded={open}
              aria-label={`Read the story: ${title}`}
              onClick={() => setActive(index)}
              className={`absolute inset-0 -outline-offset-4 max-lg:hidden ${open ? 'pointer-events-none' : 'cursor-pointer hover:bg-brand/20'}`}
            />
          </li>
        );
      })}
    </ul>
  );
}
