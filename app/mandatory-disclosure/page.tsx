import type { Metadata } from 'next';
import ScrollReveal from '@/components/home/ScrollReveal';
import FeeFinder from '@/components/shared/FeeFinder';
import FeeTable from '@/components/shared/FeeTable';
import PhotoHero from '@/components/shared/PhotoHero';
import SectionNav from '@/components/shared/SectionNav';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import {
  affiliationCertificate,
  boardResults,
  documentGroups,
  feeNotice,
  generalInfo,
  infrastructure,
  staff,
  teacherLevels,
} from '@/data/disclosure';
import building from '@/public/images/home/about-school.webp';

export const metadata: Metadata = {
  title: 'Public Mandatory Disclosure',
  description:
    'CBSE mandatory public disclosure of D.D.M Public School, Korba: affiliation, certificates, fees, board results, infrastructure and staff.',
};

const sections = [
  { id: 'general', label: 'A. General information' },
  { id: 'documents', label: 'B. Documents & certificates' },
  { id: 'fees-results', label: 'C. Fees & results' },
  { id: 'infrastructure', label: 'D. Infrastructure' },
  { id: 'staff', label: 'E. Staff' },
];

const heading = 'display text-balance text-5xl text-brand md:text-6xl';
const subheading = 'display text-4xl text-brand';
const link = 'font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent';
const levelTones = ['bg-brand', 'bg-accent', 'bg-gold'];

const fact = (label: string) => generalInfo.find((item) => item.label === label)?.value;

function Section({ id, title, tint, children }: { id: string; title: string; tint?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`page-gutter scroll-mt-14 py-14 md:py-20 ${tint ? 'bg-shirt' : ''}`}>
      <Container>
        <h2 data-reveal="title" className={heading}>{title}</h2>
        {children}
      </Container>
    </section>
  );
}

/** Label above, value below, in columns */
function Facts({ facts, className = '' }: { facts: { label: string; value: string }[]; className?: string }) {
  return (
    <dl data-reveal="cards" className={`grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-x-12 ${className}`}>
      {facts.map(({ label, value }) => (
        <div key={label} className="border-t-2 border-gold pt-3">
          <dt className="text-slate-700">{label}</dt>
          <dd className="mt-1 text-lg leading-snug sm:text-xl font-semibold text-brand">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function PublicMandatoryDisclosurePage() {
  const teachers = teacherLevels.reduce((sum, { count }) => sum + count, 0);

  return (
    <>
      <PhotoHero
        title="Public Mandatory Disclosure"
        intro="Every fact CBSE asks us to publish, open for you to check."
        photo={{ src: building, alt: 'The D.D.M Public School building in Korba', position: 'object-[52%_40%]' }}
      />

      <div>
        <SectionNav links={sections} />

        <Section id="general" title="A. General information">
          <div className="mt-8 grid bg-brand text-white lg:grid-cols-2">
            <div className="flex flex-col items-start justify-center p-6 sm:p-10 xl:p-14">
              <p data-reveal="rise" className="text-xl">Affiliated to CBSE, New Delhi</p>
              <dl className="mt-6 flex flex-wrap gap-x-12 gap-y-5">
                {['Affiliation number', 'School code'].map((label) => (
                  <div key={label}>
                    <dt className="text-shirt">{label}</dt>
                    <dd data-reveal="title" className="display text-7xl leading-none text-gold xl:text-8xl">{fact(label)}</dd>
                  </div>
                ))}
              </dl>
              <a href={affiliationCertificate} target="_blank" rel="noopener" className="btn btn-light mt-8">
                Open the full certificate
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </div>
            <dl data-reveal="rise" className="bg-shirt px-6 py-4 text-brand sm:px-10 sm:py-8">
              {generalInfo.filter(({ label }) => !['Affiliation number', 'School code'].includes(label)).map(({ label, value, href }) => (
                <div key={label} className="border-b border-brand/20 py-4 last:border-0">
                  <dt className="text-slate-700">{label}</dt>
                  <dd className="mt-0.5 text-lg leading-snug font-semibold sm:text-xl">
                    {href ? <a href={href} className={`${link} break-all`}>{value}</a> : value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="documents" title="B. Documents & certificates" tint>
          <p data-reveal="rise" className="mt-4 text-xl text-slate-800">Find your question, then open the document that answers it.</p>
          <div className="mt-8 gap-16 lg:columns-2">
            {documentGroups.map(({ question, documents }) => (
              <div key={question} className="mb-10 break-inside-avoid border-t-2 border-brand pt-5 last:mb-0">
                <h3 data-reveal="title" className={subheading}>{question}</h3>
                <ul data-reveal="cards" className="mt-3 space-y-2">
                  {documents.map(({ title, href, size }) => (
                    <li key={href}>
                      <a href={href} target="_blank" rel="noopener" className="group flex min-h-16 items-center gap-4 bg-white px-4 py-3 text-brand sm:px-5">
                        <Icon name="document" className="size-6 shrink-0 text-accent" />
                        <span className="min-w-0 flex-1 text-lg leading-snug font-semibold underline-offset-4 group-hover:underline">{title}</span>
                        <span className="shrink-0 text-sm text-slate-700">PDF, {size}</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="fees-results" title="C. Fees & results">
          <h3 data-reveal="title" className={`${subheading} mt-8 mb-5`}>What will the year cost?</h3>
          <FeeFinder />
          <p className="mt-6 text-lg text-slate-700">
            A late fine applies after each due date. See the{' '}
            <a href={feeNotice} target="_blank" rel="noopener" className={link}>
              school’s fee notice<span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
            .
          </p>
          <FeeTable />

          <h3 data-reveal="title" className={`${subheading} mt-16`}>How many students passed the board exams?</h3>
          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
            {['X', 'XII'].map((classLevel) => (
              <div key={classLevel}>
                <h4 className="text-xl font-semibold text-brand">Class {classLevel}</h4>
                <ul className="mt-4 space-y-5">
                  {boardResults.filter((row) => row.classLevel === classLevel).map(({ year, appeared, passed, percent }) => (
                    <li key={year}>
                      <p className="flex flex-wrap items-baseline justify-between gap-x-4 text-lg">
                        <span><strong className="text-brand">{year}</strong>: {passed} of {appeared} passed</span>
                        <strong className="text-brand tabular-nums">{percent}%</strong>
                      </p>
                      <div aria-hidden="true" className="mt-2 h-4 bg-shirt">
                        <div data-reveal="line" className="h-full bg-brand" style={{ width: `${percent}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-14 border-l-4 border-gold bg-shirt px-5 py-4 text-lg text-slate-800">
            <strong className="text-brand">Class-wise student strength:</strong> the 2026–27 figures will be published here shortly.
          </p>
        </Section>

        <Section id="infrastructure" title="D. Infrastructure" tint>
          <Facts facts={infrastructure} className="mt-8 lg:grid-cols-4" />
        </Section>

        <Section id="staff" title="E. Staff">
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p data-reveal="rise" className="text-2xl font-semibold text-brand">{teachers} teachers, one square for each</p>
              <div aria-hidden="true" data-reveal="cards" className="mt-5 grid max-w-xl grid-cols-[repeat(14,minmax(0,1fr))] gap-1 sm:gap-1.5">
                {teacherLevels.flatMap(({ level, count }, index) =>
                  Array.from({ length: count }, (_, square) => <span key={level + square} className={`aspect-square ${levelTones[index]}`} />),
                )}
              </div>
              <ul className="mt-5 space-y-2 text-lg">
                {teacherLevels.map(({ level, name, count }, index) => (
                  <li key={level} className="flex items-center gap-3">
                    <span aria-hidden="true" className={`size-4 shrink-0 ${levelTones[index]}`} />
                    <span><strong className="text-brand">{count}</strong> {name} ({level})</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Facts facts={staff} />
              <ButtonLink href="/about-us/faculty-and-staff" variant="outline" className="mt-10">Meet our faculty</ButtonLink>
            </div>
          </div>
        </Section>
      </div>
      <ScrollReveal />
    </>
  );
}
