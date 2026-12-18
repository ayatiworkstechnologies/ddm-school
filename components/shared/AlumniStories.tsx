'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { alumni } from '@/data/alumni';

/**
 * "Where they are now": pick a field on the left (a row of chips on phones),
 * read that graduate's story in the navy panel. Keyboard: arrow keys, Home and End move between fields.
 */
export default function AlumniStories() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  /** Shows a story and keeps its tab in view (on phones the tabs scroll sideways). */
  const show = (index: number, focus = false) => {
    const next = (index + alumni.length) % alumni.length;
    setActive(next);
    const tab = tabs.current[next];
    if (focus) tab?.focus({ preventScroll: true });
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: alumni.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      show(keys[event.key], true);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[21rem_1fr] lg:gap-10 xl:gap-14">
      <div
        role="tablist"
        aria-label="Alumni by field"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="-mx-6 flex snap-x gap-2 overflow-x-auto px-6 pb-2 lg:mx-0 lg:flex-col lg:gap-2 lg:self-start lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {alumni.map(({ field, title, photo }, index) => {
          const selected = index === active;
          return (
            <button
              key={title}
              ref={(el) => { tabs.current[index] = el; }}
              id={`alumni-tab-${index}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`alumni-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => show(index)}
              className={`flex max-w-56 shrink-0 snap-start items-center gap-3 border-l-4 py-2 pr-4 pl-2 text-left lg:max-w-none lg:pl-3 transition-colors max-lg:border max-lg:border-l-4 lg:py-4 ${
                selected
                  ? 'border-accent bg-shirt text-brand max-lg:border-y-shirt max-lg:border-r-shirt'
                  : 'border-transparent bg-white text-brand hover:bg-shirt/60 max-lg:border-slate-200 max-lg:border-l-slate-200'
              }`}
            >
              <Image src={photo} alt="" sizes="48px" className="size-10 shrink-0 object-cover object-top lg:size-12" />
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-snug lg:text-base">{field}</span>
                <span className={`block text-sm leading-snug text-slate-600 max-lg:hidden`}>
                  {title}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {alumni.map(({ field, title, quote, photo }, index) => (
        <div
          key={title}
          id={`alumni-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`alumni-tab-${index}`}
          hidden={index !== active}
          className="bg-brand text-white"
        >
          <figure className="grid h-full md:grid-cols-[minmax(0,2fr)_3fr]">
            {/* Framed inside the navy: the portraits have white backgrounds */}
            <div className="p-10 pr-0 max-md:hidden xl:p-14 xl:pr-0">
              <Image
                src={photo}
                alt=""
                placeholder="blur"
                sizes="(min-width: 1280px) 340px, 30vw"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-between gap-10 p-6 sm:p-10 xl:p-14">
              <div>
                <span aria-hidden="true" className="display block h-16 text-[8rem] leading-none text-gold">“</span>
                <blockquote className="text-2xl leading-snug text-balance xl:text-3xl">{quote}</blockquote>
              </div>
              <figcaption className="flex items-center gap-4 border-t border-white/20 pt-6">
                <Image src={photo} alt="" sizes="80px" className="size-20 shrink-0 object-cover object-top md:hidden" />
                <span>
                  <span className="display block text-3xl text-gold sm:text-4xl">{title}</span>
                  <span className="text-shirt">{field}</span>
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      ))}
    </div>
  );
}
