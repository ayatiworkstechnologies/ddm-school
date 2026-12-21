'use client';

import Link from 'next/link';
import { useState } from 'react';
import { classes, stages, stageTones } from '@/data/curriculum';

const boardYears = ['X', 'XII'];
const fullName = (name: string) => (/^[IVX]+$/.test(name) ? `Class ${name}` : name);

/** The exam calendar splits two stages further: III – V from I & II, and the board classes from IX & XI. */
const examLink = (href: string, name: string) => {
  if (boardYears.includes(name)) return href.replace('#secondary', '#boards');
  if (['III', 'IV', 'V'].includes(name)) return href.replace('#primary', '#upper-primary');
  return href;
};

/** What lies ahead of a class: its next board exam, and the stage it moves into. */
function ahead(index: number) {
  const board = classes.findIndex(({ name }, i) => i >= index && boardYears.includes(name));
  const years = board - index;
  const nextStage = stages[classes[index].stage + 1];
  const firstOfNext = classes.find(({ stage }) => stage === classes[index].stage + 1);
  return {
    board: `${fullName(classes[board].name)}, ${years === 0 ? 'this year' : years === 1 ? 'next year' : `in ${years} years`}`,
    next: nextStage && firstOfNext ? `${nextStage.name}, from ${fullName(firstOfNext.name)}` : 'College and entrance exams',
  };
}

/**
 * Nursery to Class XII as 15 steps. Choosing a step shows that class's stage and what comes next.
 * On phones and tablets the steps become a 5 × 3 grid of buttons, large enough to tap.
 */
export default function ClassStairs() {
  const [active, setActive] = useState(3);
  const { board, next } = ahead(active);

  return (
    <div className="mt-10">
      <div
        role="group"
        aria-label="Choose a class"
        data-reveal="photos"
        className="stairs grid grid-cols-5 gap-1.5 lg:h-[25rem] lg:grid-cols-[repeat(15,minmax(0,1fr))] lg:items-end lg:gap-1"
      >
        {classes.map(({ name, stage }, index) => {
          const selected = index === active;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={selected}
              aria-label={fullName(name)}
              onClick={() => setActive(index)}
              style={{ '--i': index } as React.CSSProperties}
              className={`class-step display relative flex h-16 cursor-pointer items-center justify-center pt-1 text-2xl transition-colors lg:h-[calc(5rem+var(--i)*1.4rem)] lg:items-start lg:pt-4 ${
                name.length > 4 ? 'lg:max-xl:text-xl' : 'lg:text-3xl'
              } ${selected ? 'bg-accent text-white' : `${stageTones[stage]} hover:bg-gold hover:text-brand`}`}
            >
              {name}
              {boardYears.includes(name) && (
                <span className="absolute inset-x-0 bottom-1 text-center font-sans text-xs leading-tight normal-case lg:bottom-3 lg:text-sm">
                  Board<span className="max-lg:hidden"> exam</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Stage names, each as wide as the years it covers */}
      <div aria-hidden="true" className="mt-2 hidden grid-cols-[repeat(15,minmax(0,1fr))] gap-1 lg:grid">
        {stages.map(({ name }, stage) => (
          <p
            key={name}
            style={{ gridColumn: `span ${classes.filter((item) => item.stage === stage).length}` }}
            className={`border-t-4 pt-2 font-semibold leading-tight ${classes[active].stage === stage ? 'border-accent text-accent' : 'border-brand/20 text-slate-700'}`}
          >
            {name}
          </p>
        ))}
      </div>

      <div aria-live="polite" className="mt-8 bg-shirt p-6 sm:p-10 lg:mt-10">
        {stages.map(({ name, summary, focus, link }, stage) => (
          <div key={name} hidden={stage !== classes[active].stage}>
            <div className="grid gap-8 lg:grid-cols-[4fr_5fr_4fr] lg:gap-12">
              <div>
                <p className="display text-6xl text-accent md:text-7xl">{fullName(classes[active].name)}</p>
                <h3 className="mt-2 text-xl font-semibold text-brand">{name}</h3>
              </div>
              <div>
                <p className="max-w-prose text-lg leading-relaxed">{summary}</p>
                <p className="mt-3 text-lg font-semibold text-brand">{focus}</p>
              </div>
              <dl className="space-y-4 text-lg">
                <div>
                  <dt className="text-slate-700">Next board exam</dt>
                  <dd className="font-semibold text-brand">{board}</dd>
                </div>
                <div>
                  <dt className="text-slate-700">After this stage</dt>
                  <dd className="font-semibold text-brand">{next}</dd>
                </div>
                <div>
                  <Link
                    href={examLink(link.href, classes[active].name)}
                    className="inline-flex min-h-11 items-center font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </div>
              </dl>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
