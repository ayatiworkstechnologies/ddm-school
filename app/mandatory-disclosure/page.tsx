import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import SectionNav from '@/components/shared/SectionNav';
import Icon from '@/components/ui/Icon';
import {
  boardResults,
  documents,
  feeDueDates,
  fees,
  generalInfo,
  infrastructure,
  staff,
} from '@/data/disclosure';

export const metadata: Metadata = { title: 'Public Mandatory Disclosure' };

const sections = [
  { id: 'general', label: 'A. General information' },
  { id: 'documents', label: 'B. Documents & certificates' },
  { id: 'fees-results', label: 'C. Fees & results' },
  { id: 'infrastructure', label: 'D. Infrastructure' },
  { id: 'staff', label: 'E. Staff' },
];

const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

/** Two-column list of facts: label on the left, value on the right (stacked on phones). */
function FactList({ facts }: { facts: { label: string; value: string; href?: string }[] }) {
  return (
    <dl className="border-t-2 border-brand">
      {facts.map(({ label, value, href }) => (
        <div key={label} className="grid gap-1 border-b border-slate-200 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
          <dt className="text-slate-600">{label}</dt>
          <dd className="font-semibold text-brand">
            {href ? <a href={href} className="break-all underline decoration-brand/30 underline-offset-4 hover:decoration-accent">{value}</a> : value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

const th = 'px-4 py-3 text-left text-sm font-semibold text-brand';
const td = 'px-4 py-3';

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-12">
      <PageSection title={title}>{children}</PageSection>
    </div>
  );
}

export default function PublicMandatoryDisclosurePage() {
  const affiliation = generalInfo.find((fact) => fact.label === 'Affiliation number')?.value;
  const code = generalInfo.find((fact) => fact.label === 'School code')?.value;

  return (
    <>
      <PageHero
        title="Public Mandatory Disclosure"
        intro="As required by CBSE circulars, the school’s compliance details, regulatory certificates, infrastructure and fee structure are published here for public inspection."
      />

      <div className="pb-8">
        <SectionNav links={sections} />

        <Section id="general" title="A. General information">
          <div className="grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-12">
            <div className="grid content-start gap-px bg-white/10 max-lg:grid-cols-2">
              <p className="bg-brand p-6 text-white">
                <span className="block text-sm text-shirt">CBSE affiliation no.</span>
                <span className="display mt-1 block text-5xl text-gold">{affiliation}</span>
              </p>
              <p className="bg-brand p-6 text-white">
                <span className="block text-sm text-shirt">School code</span>
                <span className="display mt-1 block text-5xl text-gold">{code}</span>
              </p>
            </div>
            <FactList facts={generalInfo.filter((fact) => fact.value !== affiliation && fact.value !== code)} />
          </div>
        </Section>

        <Section id="documents" title="B. Documents & certificates">
          <ul className="grid gap-3 md:grid-cols-2">
            {documents.map(({ title, href, size }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener"
                  className="group flex h-full items-center gap-4 border border-slate-200 bg-white p-4 transition-colors hover:border-brand"
                >
                  <span className="grid size-11 shrink-0 place-items-center bg-shirt text-brand">
                    <Icon name="document" className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug text-brand">{title}</span>
                    <span className="text-sm text-slate-600">PDF, {size}</span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-accent group-hover:underline">
                    View<span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="fees-results" title="C. Fees & results">
          <h3 className="text-xl font-semibold text-brand">Fee structure 2026–27</h3>
          <p className="mt-1 text-slate-700">
            Tuition is paid in four equal instalments, due {feeDueDates.slice(0, -1).join(', ')} and {feeDueDates.at(-1)}. The annual
            charge is paid with the first instalment.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse">
              <thead>
                <tr className="border-b-2 border-brand">
                  <th scope="col" className={th}>Class</th>
                  <th scope="col" className={`${th} text-right`}>Tuition per instalment</th>
                  <th scope="col" className={`${th} text-right`}>Annual charge</th>
                  <th scope="col" className={`${th} text-right`}>Total for the year</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((row) => (
                  <tr key={row.classes} className="border-b border-slate-200">
                    <th scope="row" className={`${td} text-left font-semibold text-brand`}>{row.classes}</th>
                    <td className={`${td} text-right tabular-nums`}>{rupees(row.tuition)}</td>
                    <td className={`${td} text-right tabular-nums`}>{rupees(row.annual)}</td>
                    <td className={`${td} text-right font-semibold tabular-nums text-brand`}>{rupees(row.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            A late fine applies to instalments paid after the due date. The full schedule is in the{' '}
            <a href={documents.find((d) => d.title.startsWith('Fee'))?.href} target="_blank" rel="noopener" className="font-semibold text-brand underline underline-offset-4">
              fee notice (PDF)
            </a>
            .
          </p>

          <h3 className="mt-12 text-xl font-semibold text-brand">Board examination results</h3>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse">
              <thead>
                <tr className="border-b-2 border-brand">
                  <th scope="col" className={th}>Year</th>
                  <th scope="col" className={th}>Class</th>
                  <th scope="col" className={`${th} text-right`}>Appeared</th>
                  <th scope="col" className={`${th} text-right`}>Passed</th>
                  <th scope="col" className={`${th} text-right`}>Pass %</th>
                </tr>
              </thead>
              <tbody>
                {boardResults.map((row) => (
                  <tr key={`${row.year}-${row.classLevel}`} className="border-b border-slate-200">
                    <td className={`${td} text-slate-700`}>{row.year}</td>
                    <th scope="row" className={`${td} text-left font-semibold text-brand`}>{row.classLevel}</th>
                    <td className={`${td} text-right tabular-nums`}>{row.appeared}</td>
                    <td className={`${td} text-right tabular-nums`}>{row.passed}</td>
                    <td className={`${td} text-right font-semibold tabular-nums text-brand`}>{row.percent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-12 text-xl font-semibold text-brand">Class-wise student strength</h3>
          <p className="mt-2 border-l-4 border-gold bg-shirt px-5 py-4 text-slate-700">
            The class-wise student strength for 2026–27 will be published here shortly.
          </p>
        </Section>

        <Section id="infrastructure" title="D. Infrastructure">
          <FactList facts={infrastructure} />
        </Section>

        <Section id="staff" title="E. Staff">
          <FactList facts={staff} />
          <Link href="/about-us/faculty-and-staff" className="btn btn-outline mt-8">
            Meet our faculty
          </Link>
        </Section>
      </div>
    </>
  );
}
