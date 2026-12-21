'use client';

import { useState } from 'react';
import { feeDueDates, fees } from '@/data/disclosure';
import { feeClassName, rupees } from '@/lib/fees';

/** Pick a class to see what is due on each date and the total for the year. */
export default function FeeFinder() {
  const [chosen, setChosen] = useState('I');
  const fee = fees.find(({ classes }) => classes === chosen) ?? fees[0];

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <p id="fee-class" className="text-xl font-semibold text-brand">Choose your child’s class</p>
        <div role="group" aria-labelledby="fee-class" className="mt-4 grid grid-cols-2 gap-2">
          {fees.map(({ classes }) => (
            <button
              key={classes}
              type="button"
              aria-pressed={classes === fee.classes}
              onClick={() => setChosen(classes)}
              className={`min-h-14 cursor-pointer border px-4 py-2 text-left leading-tight font-semibold transition-colors ${
                classes === fee.classes ? 'border-brand bg-brand text-white' : 'border-brand/20 bg-shirt text-brand hover:border-brand'
              }`}
            >
              {feeClassName(classes)}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="border-t-4 border-gold bg-shirt p-6 sm:p-8">
        <p className="text-lg text-slate-700">{feeClassName(fee.classes)}, total for 2026–27</p>
        <p key={fee.classes} className="display text-6xl text-brand md:text-7xl">{rupees(fee.total)}</p>
        <dl className="mt-5">
          {feeDueDates.map((date, index) => (
            <div key={date} className="flex items-baseline justify-between gap-4 border-t border-brand/20 py-3 text-lg">
              <dt>
                <span className="font-semibold text-brand">{date}</span>
                {index === 0 && (
                  <span className="block text-base text-slate-700">
                    Tuition {rupees(fee.tuition)} + annual charge {rupees(fee.annual)}
                  </span>
                )}
              </dt>
              <dd className="font-semibold text-brand tabular-nums">{rupees(fee.tuition + (index === 0 ? fee.annual : 0))}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
