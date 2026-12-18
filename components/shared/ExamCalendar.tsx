'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { calendarPdf } from '@/data/assessments';
import { type Exam, examGroups, formatDay, namesWith, readToday } from '@/lib/examDates';

const never = () => () => {};

const daysAway = (days: number) => (days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `In ${days} days`);

/** The big answer at the top: what is the next exam, and when is the next open house? */
function NextUp({ exams, today }: { exams: Exam[]; today: number | null }) {
  const exam = today === null ? undefined : exams.find(({ end }) => end >= today);
  const visit = today === null ? undefined : exams.filter(({ openDay }) => openDay !== undefined && openDay >= today).sort((a, b) => a.openDay! - b.openDay!)[0];
  const cell = 'p-6 sm:p-8 lg:min-h-52';

  return (
    <div aria-live="polite" className="grid md:grid-cols-2">
      <div className={`${cell} bg-accent text-white`}>
        <h3 className="text-lg font-semibold">Next exam</h3>
        {today !== null && (exam ? (
          <>
            <p className="display mt-3 text-5xl lg:text-6xl">{namesWith(exams, exam)}</p>
            <p className="mt-2 text-xl">{exam.dates}</p>
            <p className="mt-1 text-lg font-semibold">{exam.start <= today ? 'On now' : daysAway(exam.start - today)}</p>
          </>
        ) : (
          <p className="mt-3 max-w-sm text-xl">All school exams for this year are finished.</p>
        ))}
      </div>
      <div className={`${cell} bg-gold text-brand`}>
        <h3 className="text-lg font-semibold">Next open house for parents</h3>
        {today !== null && (visit ? (
          <>
            <p className="display mt-3 text-5xl lg:text-6xl">{formatDay(visit.openDay!)}</p>
            <p className="mt-2 text-xl">After {namesWith(exams, visit)}</p>
            <p className="mt-1 text-lg font-semibold">{daysAway(visit.openDay! - today)}</p>
          </>
        ) : (
          <p className="mt-3 max-w-sm text-xl">No more open houses are planned for this year.</p>
        ))}
      </div>
    </div>
  );
}

/** "W 30, O 10, EA 10 (total 50)" is shown as 50. The PDF has the split. */
const totalMarks = (marks: string) => marks.match(/total (\d+)/)?.[1] ?? marks;

/** One row per exam. On phones each row stacks, and every date says what it is. */
function ExamTable({ exams, today }: { exams: Exam[]; today: number | null }) {
  const nextExam = today === null ? undefined : exams.find(({ end }) => end >= today);
  const cell = 'md:px-5 md:py-5';
  const phoneLabel = 'max-md:before:inline-block max-md:before:w-28 max-md:before:text-slate-600 max-md:before:content-[attr(data-label)]';
  return (
    <table className="w-full text-left text-lg max-md:block">
      <thead className="max-md:sr-only">
        <tr className="border-b-2 border-brand text-brand">
          {['Exam', 'Dates', 'Open house for parents', 'Marks'].map((title) => (
            <th key={title} scope="col" className="px-5 py-3 font-semibold">{title}</th>
          ))}
        </tr>
      </thead>
      <tbody className="max-md:block">
        {exams.map((exam) => {
          const done = today !== null && exam.end < today;
          const next = exam.start === nextExam?.start;
          return (
            <tr
              key={`${exam.name}-${exam.dates}`}
              className={`border-b border-brand/20 max-md:block max-md:px-4 max-md:py-4 ${next ? 'bg-shirt' : ''} ${done ? 'text-slate-600' : ''}`}
            >
              <th scope="row" className={`${cell} text-xl font-semibold max-md:block ${done ? '' : 'text-brand'}`}>
                {exam.name}
                {next && <span className="ml-3 bg-accent px-2 py-0.5 text-base text-white">Next</span>}
                {done && <span className="ml-3 text-base font-normal">Finished</span>}
              </th>
              <td data-label="Dates" className={`${cell} ${phoneLabel} max-md:mt-2 max-md:block`}>{exam.dates}</td>
              <td data-label="Open house" className={`${cell} ${phoneLabel} max-md:block`}>
                {exam.openDay === undefined ? 'None' : formatDay(exam.openDay)}
              </td>
              <td data-label="Marks" className={`${cell} ${phoneLabel} max-md:block`}>{totalMarks(exam.marks)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default function ExamCalendar() {
  const [active, setActive] = useState(examGroups[0].id);
  // Read in the browser, so a page built weeks ago still knows today's date
  const today = useSyncExternalStore(never, readToday, () => null);
  const group = examGroups.find(({ id }) => id === active)!;

  useEffect(() => {
    const openFromLink = () => {
      const id = window.location.hash.slice(1);
      if (examGroups.some((item) => item.id === id)) setActive(id);
    };
    openFromLink();
    window.addEventListener('hashchange', openFromLink);
    return () => window.removeEventListener('hashchange', openFromLink);
  }, []);

  return (
    <div className="mt-8">
      <div role="group" aria-label="Choose your child’s class" className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
        {examGroups.map(({ id, label }) => (
          <button
            key={id}
            id={id}
            type="button"
            aria-pressed={id === active}
            onClick={() => setActive(id)}
            className={`min-h-16 scroll-mt-24 max-sm:last:col-span-2 cursor-pointer px-3 py-2 transition-colors ${
              id === active ? 'bg-brand text-white' : 'bg-shirt text-brand hover:bg-[#d3ddf2]'
            }`}
          >
            <span className="block text-sm">Class</span>
            <span className="display block text-3xl">{label}</span>
          </button>
        ))}
      </div>

      <div className="mt-1.5">
        <NextUp exams={group.exams} today={today} />
      </div>

      <h2 className="display mt-14 mb-4 text-4xl md:text-5xl">All exams this year</h2>
      <ExamTable exams={group.exams} today={today} />
      <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
        <ul className="space-y-1.5 text-lg text-slate-700">
          <li>PT means Periodic Test.</li>
          {group.section.notes
            .filter((note) => !note.startsWith('Evaluations'))
            .map((note) => <li key={note}>{note}</li>)}
        </ul>
        <a href={calendarPdf} download className="btn btn-outline">Download the PDF</a>
      </div>
    </div>
  );
}
