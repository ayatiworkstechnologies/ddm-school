'use client';

import { useState } from 'react';
import Icon from '@/components/ui/Icon';
import { admissionDocuments } from '@/data/admissions';

/** Parents tick off what they have collected. Ticks stay in this page only: nothing is saved or sent. */
export default function DocumentChecklist() {
  const [ready, setReady] = useState<string[]>([]);
  const total = admissionDocuments.length;
  const left = total - ready.length;
  const toggle = (name: string) =>
    setReady((names) => (names.includes(name) ? names.filter((item) => item !== name) : [...names, name]));

  return (
    <div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {admissionDocuments.map(({ name, note }) => (
          <li key={name}>
            <label className="flex h-full min-h-20 cursor-pointer items-center gap-4 border-2 border-transparent bg-white px-5 py-3 transition-colors hover:border-brand/40 has-checked:border-brand has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
              <input type="checkbox" checked={ready.includes(name)} onChange={() => toggle(name)} className="peer sr-only" />
              <span className="grid size-8 shrink-0 place-items-center border-2 border-brand text-transparent transition-colors peer-checked:bg-brand peer-checked:text-gold">
                <Icon name="check" className="size-5" />
              </span>
              <span>
                <span className="block text-xl leading-snug font-semibold text-brand">{name}</span>
                <span className="text-slate-700">{note}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mt-6 h-3 bg-white">
        <div className="h-full bg-accent transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${(ready.length / total) * 100}%` }} />
      </div>
      <p role="status" className="mt-3 text-lg font-semibold text-brand">
        {left === 0
          ? `All ${total} ready. Bring them to the school office.`
          : `${ready.length} of ${total} ready`}
      </p>
    </div>
  );
}
