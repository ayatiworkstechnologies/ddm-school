import type { Metadata } from 'next';
import CtaBand from '@/components/shared/CtaBand';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import Icon from '@/components/ui/Icon';
import { ageGroups, kidsIntro, kidsValues } from '@/data/kids';

export const metadata: Metadata = { title: 'DDM Kids Pre-School' };

/** Each age group stands one step higher than the last, lightest to darkest. */
const steps = [
  'bg-shirt text-brand lg:h-14',
  'bg-[#b9c3e3] text-brand lg:h-20',
  'bg-brand/80 text-white lg:h-26',
  'bg-brand text-gold lg:h-32',
];

export default function DDMKidsPreSchoolPage() {
  return (
    <>
      <PageHero
        title="DDM Kids Pre-School"
        intro="Where early curiosity transforms into joyful discovery: the pre-primary wing of D.D.M Public School."
        parent={{ label: 'Academics', href: '/academics' }}
      />

      <PageSection title="The right foundation for a brilliant lifetime">
        <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div className="max-w-2xl space-y-4 text-lg text-slate-700">
            {kidsIntro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {kidsValues.map((value) => (
              <li key={value} className="flex items-center gap-3 border-l-4 border-gold bg-shirt px-5 py-4 font-semibold text-brand">
                <Icon name="check" className="size-5 shrink-0 text-accent" />
                {value}
              </li>
            ))}
          </ul>
        </div>
      </PageSection>

      <PageSection title="Age groups we welcome">
        <p className="max-w-2xl text-lg text-slate-700">
          Four groups take a child from first steps away from home to the first day of Class 1.
        </p>
        <ol className="mt-10 grid gap-8 sm:gap-5 lg:grid-cols-4 lg:gap-3">
          {ageGroups.map((group, index) => (
            <li key={group.name} className="flex flex-col max-lg:grid max-lg:grid-cols-[8rem_1fr] max-lg:gap-x-5 max-sm:grid-cols-1">
              <div className="flex lg:h-32 lg:items-end">
                <p className={`display flex w-full items-end px-4 py-3 text-2xl leading-none ${steps[index]}`}>
                  {group.age.replace(' years', '')}
                  <span className="ml-1.5 pb-0.5 font-sans text-sm normal-case">yrs</span>
                </p>
              </div>
              <div className="max-sm:mt-3 lg:mt-5 lg:pr-4">
                <h3 className="display text-3xl text-brand">{group.name}</h3>
                <p className="mt-2 text-slate-700">{group.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </PageSection>

      <CtaBand
        title="Ask about a place for your child"
        text="Tell us your child’s age and our admissions team will help you choose the right group."
      />
    </>
  );
}
