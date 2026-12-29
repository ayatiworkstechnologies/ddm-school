'use client';

import { useState, useSyncExternalStore } from 'react';
import ButtonLink from '@/components/ui/ButtonLink';
import Icon from '@/components/ui/Icon';
import { toyBlock, toyBlocks } from './toyBlocks';
import { ageGroups } from '@/data/kids';

/** Small sideways nudges, so the towers look stacked by hand */
const nudge = ['lg:translate-x-0', 'lg:translate-x-3', 'lg:-translate-x-2', 'lg:translate-x-1.5'];

const today = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};
const never = () => () => {};

/** Completed months between two yyyy-mm-dd dates */
function monthsBetween(from: string, to: string) {
  const [y1, m1, d1] = from.split('-').map(Number);
  const [y2, m2, d2] = to.split('-').map(Number);
  return (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0);
}

const inWords = (months: number) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const part = (count: number, unit: string) => (count ? `${count} ${unit}${count === 1 ? '' : 's'}` : '');
  return [part(years, 'year'), part(rest, 'month')].filter(Boolean).join(' ') || 'under a month';
};

function Result({ birthday, now, match }: { birthday: string; now: string; match: number }) {
  const months = monthsBetween(birthday, now);
  if (months < 0) return <p className="text-lg">That date is in the future. Please check the year.</p>;

  const age = <>Your child is {inWords(months)} old. </>;
  if (match >= 0) {
    return (
      <>
        <p className="text-lg">{age}The right group today is</p>
        <p className="display mt-1 text-5xl text-accent md:text-6xl">{ageGroups[match].name}</p>
      </>
    );
  }
  if (months < ageGroups[0].fromMonths) {
    const [year, month] = birthday.split('-').map(Number);
    const ready = new Date(Date.UTC(year, month - 1 + ageGroups[0].fromMonths, 1));
    return (
      <p className="text-lg">
        {age}They can join {ageGroups[0].name} from around{' '}
        <strong>{ready.toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</strong>.
      </p>
    );
  }
  return (
    <>
      <p className="text-lg">{age}They are past pre-school age, so look at the main school.</p>
      <ButtonLink href="/academics/curriculum-overview" variant="outline" className="mt-4 bg-white">See Classes I to XII</ButtonLink>
    </>
  );
}

export default function KidsTower() {
  const [birthday, setBirthday] = useState('');
  // Read in the browser, so the age is right however long ago the page was built
  const now = useSyncExternalStore(never, today, () => '');
  const months = birthday && now ? monthsBetween(birthday, now) : -1;
  const match = ageGroups.findIndex(({ fromMonths, toMonths }) => months >= fromMonths && months < toMonths);

  return (
    <>
      <div className="mt-10 grid gap-8 border border-brand/15 border-l-4 border-l-gold bg-white p-6 shadow-sm sm:p-8 md:grid-cols-[22rem_1fr] md:items-center md:gap-10">
        <div>
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">Age group finder</p>
          <label htmlFor="birthday" className="mt-1 block text-xl font-semibold text-brand">
            Your child’s date of birth
          </label>
          <div className="mt-3 flex items-center gap-2">
            <input
              id="birthday"
              type="date"
              max={now || undefined}
              value={birthday}
              onChange={(event) => setBirthday(event.target.value)}
              className="min-h-12 w-full border border-brand/30 bg-shirt/40 px-4 text-lg text-brand transition-colors focus:border-brand focus:bg-white focus:outline-none"
            />
            {birthday && (
              <button
                type="button"
                onClick={() => setBirthday('')}
                className="min-h-12 shrink-0 cursor-pointer border border-brand/25 px-3 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-shirt"
              >
                Clear
              </button>
            )}
          </div>
        </div>
        <div aria-live="polite" className="md:border-l md:border-brand/15 md:pl-10">
          {birthday && now ? (
            <Result birthday={birthday} now={now} match={match} />
          ) : (
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center bg-shirt text-brand">
                <Icon name="calendar" className="size-5" />
              </span>
              <div>
                <p className="text-lg font-semibold text-brand">Find the right pre-school group instantly</p>
                <p className="mt-1 max-w-prose text-base leading-relaxed text-slate-600">
                  Select a date to highlight your child’s matching group below. It stays privately on this device and is never sent to us.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ageGroups.map(({ name, age }) => (
                    <span key={name} className="bg-shirt px-2.5 py-1 text-xs font-medium text-brand">
                      {name}: {age}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <ol className="mt-12 grid gap-y-12 md:grid-cols-2 md:gap-x-10 lg:mt-16 lg:grid-cols-4 lg:gap-x-6">
        {ageGroups.map(({ name, alias, age, text }, index) => (
          <li key={name} className="flex flex-col lg:justify-end">
            <div
              aria-hidden="true"
              data-reveal="drop"
              className="flex gap-1.5 border-b-4 border-brand lg:flex-col-reverse lg:items-center lg:gap-1"
            >
              {/* Each group keeps the blocks of the years before and adds its own on top */}
              {toyBlocks.slice(0, index + 1).map(({ tone, face }, layer) => (
                <span
                  key={layer}
                  style={{ '--i': layer } as React.CSSProperties}
                  className={`${toyBlock} size-18 text-4xl lg:size-28 lg:text-6xl ${tone} ${nudge[layer]}`}
                >
                  {face}
                </span>
              ))}
            </div>
            <div className={`mt-4 grow-0 lg:min-h-56 ${index === match ? 'bg-shirt p-4 outline-2 outline-accent' : 'lg:p-4'}`}>
              {index === match && <p className="font-semibold text-accent">Your child’s group</p>}
              <h3 className="display text-4xl text-brand">{name}</h3>
              <p className="mt-1 text-lg font-semibold">{age}{alias && <span className="font-normal text-slate-700"> (also called {alias})</span>}</p>
              <p className="mt-2 text-lg leading-relaxed text-slate-700">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
