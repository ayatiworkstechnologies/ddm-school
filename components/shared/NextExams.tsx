'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { examGroups, namesWith, readToday } from '@/lib/examDates';

const never = () => () => {};

/** The next exam for each group of classes, one line each. Every line opens that group in the exam calendar. */
export default function NextExams() {
  const today = useSyncExternalStore(never, readToday, () => null);
  return (
    <ul className="border-b border-white/30">
      {examGroups.map(({ id, label, exams }) => {
        const exam = today === null ? undefined : exams.find(({ end }) => end >= today);
        return (
          <li key={id} className="border-t border-white/30">
            <Link
              href={`/academics/assessment-and-evaluation-calendar#${id}`}
              className="grid min-h-16 grid-cols-[7rem_1fr] items-center gap-4 py-3 hover:bg-white/10 sm:grid-cols-[9rem_1fr]"
            >
              <span><span className="sr-only">Class </span><span className="display text-3xl text-gold sm:text-4xl">{label}</span></span>
              <span className="text-lg">
                {today !== null && (exam ? (
                  <><span className="block font-semibold">{namesWith(exams, exam)}</span>{exam.dates}</>
                ) : 'Finished for this year')}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
