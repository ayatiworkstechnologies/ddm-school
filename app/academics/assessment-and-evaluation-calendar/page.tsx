import type { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import SectionNav from '@/components/shared/SectionNav';
import {
  type Assessment,
  calendarPdf,
  calendarSections,
  calendarYear,
  coCurricular,
  coCurricularNotes,
} from '@/data/assessments';

export const metadata: Metadata = { title: 'Assessment & Evaluation Calendar' };

const cell = 'px-4 py-3 align-top md:py-4';
/** On phones each row becomes a card, and every cell shows its column name. */
const stacked = 'max-md:flex max-md:gap-3 max-md:px-0 max-md:py-1 max-md:before:w-28 max-md:before:shrink-0 max-md:before:text-slate-500 max-md:before:content-[attr(data-label)]';

function ScheduleTable({ rows, showClasses }: { rows: Assessment[]; showClasses: boolean }) {
  return (
    <table className="w-full border-collapse text-left">
      <thead className="max-md:sr-only">
        <tr className="border-b-2 border-brand text-sm text-brand">
          <th scope="col" className={cell}>Assessment</th>
          {showClasses && <th scope="col" className={cell}>Classes</th>}
          <th scope="col" className={cell}>Dates</th>
          <th scope="col" className={cell}>Marks</th>
          <th scope="col" className={cell}>Open house</th>
        </tr>
      </thead>
      <tbody className="max-md:grid max-md:gap-3">
        {rows.map((row) => (
          <tr
            key={`${row.name}-${row.dates}`}
            className="border-b border-slate-200 max-md:block max-md:border max-md:border-l-4 max-md:border-l-gold max-md:p-4"
          >
            <th scope="row" className={`${cell} font-semibold text-brand max-md:block max-md:p-0 max-md:pb-2 max-md:text-lg`}>
              {row.name}
            </th>
            {showClasses && <td data-label="Classes" className={`${cell} ${stacked}`}>{row.classes ?? 'All'}</td>}
            <td data-label="Dates" className={`${cell} ${stacked} whitespace-nowrap max-md:whitespace-normal`}>{row.dates}</td>
            <td data-label="Marks" className={`${cell} ${stacked}`}>{row.marks}</td>
            <td data-label="Open house" className={`${cell} ${stacked}`}>
              {row.openHouse ? <span className="font-medium text-accent">{row.openHouse}</span> : <span className="text-slate-400">—</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function AssessmentEvaluationCalendarPage() {
  return (
    <>
      <PageHero
        title="Assessment & Evaluation Calendar"
        intro={`Exam schedule and open house dates for the ${calendarYear} academic session.`}
        parent={{ label: 'Academics', href: '/academics' }}
      />

      <div>
        <SectionNav
          links={[
            ...calendarSections.map(({ id, title }) => ({ id, label: title.replace(' section', '') })),
            { id: 'co-curricular', label: 'Co-curricular activities' },
          ]}
          action={
            <a href={calendarPdf} download className="btn btn-sm btn-outline">
              Download PDF
            </a>
          }
        />
        {/* The bar hides the download button on phones, so it sits here instead */}
        <div className="page-gutter pt-8 md:hidden">
          <a href={calendarPdf} download className="btn btn-outline">
            Download PDF
          </a>
        </div>

        {calendarSections.map((section) => (
          <div key={section.id} id={section.id} className="scroll-mt-6">
            <PageSection title={`${section.title} ${calendarYear}`}>
              <ScheduleTable rows={section.assessments} showClasses={section.assessments.some((row) => row.classes)} />
              {section.notes.length > 0 && (
                <ul className="mt-6 space-y-1.5 text-slate-700">
                  {section.notes.map((note) => (
                    <li key={note} className="flex gap-3 before:mt-2.5 before:size-1.5 before:shrink-0 before:bg-accent">
                      {note}
                    </li>
                  ))}
                </ul>
              )}
            </PageSection>
          </div>
        ))}

        <div id="co-curricular" className="scroll-mt-6 pb-8">
          <PageSection title="Co-curricular activities">
            <dl className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
              {coCurricular.map(({ name, text }) => (
                <div key={name} className="bg-white p-6 sm:last:odd:col-span-2">
                  <dt className="display text-2xl text-brand">{name}</dt>
                  <dd className="mt-2 text-slate-700">{text}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 space-y-1.5 text-slate-700">
              {coCurricularNotes.map((note) => (
                <li key={note} className="flex gap-3 before:mt-2.5 before:size-1.5 before:shrink-0 before:bg-accent">
                  {note}
                </li>
              ))}
            </ul>
          </PageSection>
        </div>
      </div>
    </>
  );
}
