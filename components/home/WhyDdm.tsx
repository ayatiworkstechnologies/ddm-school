import SectionMarker from '@/components/shared/SectionMarker';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import { reasons, stats } from '@/data/home';
import SectionHeading from './SectionHeading';
import Strengths from './Strengths';

export default function WhyDdm() {
  return (
    <section className="bg-brand page-gutter py-16 text-white md:py-24">
      <Container>
        <SectionMarker letter="D" label="Why DDM" light />
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-between gap-12">
            <SectionHeading>Why families choose D.D.M School</SectionHeading>
            <dl className="flex flex-wrap gap-x-14 gap-y-6 lg:max-xl:gap-x-8">
              {stats.slice(2).map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="mt-2 text-shirt">{label}</dt>
                  <dd data-count className="display text-8xl text-gold md:text-9xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal="rise" className="max-w-prose text-lg leading-relaxed">
            <p>
              For over two decades, D.D.M Public School has remained the trusted educational home for parents in Korba who
              value discipline, high academic standards, and moral integrity.
            </p>
            <ul className="mt-6 list-disc space-y-3 pl-5 marker:text-gold">
              {reasons.map((reason) => <li key={reason}>{reason}</li>)}
            </ul>
            <ButtonLink href="/admissions" variant="light" className="mt-8">Read about admissions</ButtonLink>
          </div>
        </div>
        <Strengths />
      </Container>
    </section>
  );
}
