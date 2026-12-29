import type { Metadata } from 'next';
import Link from 'next/link';
import ScrollReveal from '@/components/home/ScrollReveal';
import CtaBand from '@/components/shared/CtaBand';
import NextExams from '@/components/shared/NextExams';
import PhotoHero from '@/components/shared/PhotoHero';
import { toyBlock, toyBlocks } from '@/components/shared/toyBlocks';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import { classes, stageTones } from '@/data/curriculum';
import classroom from '@/public/images/academics/overview/banner.webp';

export const metadata: Metadata = {
  title: 'Academics',
  description: 'Academics at D.D.M Public School, Korba: pre-school from 1.5 years, CBSE classes from I to XII, and exam dates for every class.',
};

const heading = 'display text-balance text-5xl md:text-6xl';
const band = 'page-gutter py-16 md:py-24';
const split = 'grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20';
const lead = 'mt-4 max-w-prose text-xl leading-relaxed';

const more = [
  { label: 'Who will teach my child?', link: 'Meet our teachers', href: '/about-us/faculty-and-staff' },
  { label: 'Where will they learn?', link: 'See our facilities', href: '/facilities' },
  { label: 'How do students do?', link: 'See our toppers', href: '/about-us/school-toppers' },
];

export default function AcademicsPage() {
  return (
    <>
      <PhotoHero
        title="Academics"
        intro="From first blocks to board exams. Start with the question you have about your child."
        photo={{ src: classroom, alt: 'DDM students in class, one smiling with a hand raised to answer', position: 'object-[50%_48%]' }}
      />

      <section className={`bg-shirt ${band}`}>
        <Container className={split}>
          <div>
            <h2 data-reveal="title" className={heading}>Is my child ready for pre-school?</h2>
            <p data-reveal="rise" className={lead}>
              DDM Kids takes children from 1½ to 5½ years old. Enter your child’s date of birth to find the right group.
            </p>
            <ButtonLink href="/academics/ddm-kids-pre-school" className="mt-8">Find their group</ButtonLink>
          </div>
          <div aria-hidden="true" data-reveal="drop" className="flex items-end justify-center gap-1.5 border-b-4 border-brand sm:gap-2">
            {toyBlocks.map(({ tone, face }, index) => (
              <span
                key={index}
                style={{ '--i': index } as React.CSSProperties}
                className={`${toyBlock} size-[4.5rem] text-4xl sm:size-32 sm:text-7xl lg:size-28 lg:text-6xl xl:size-32 xl:text-7xl ${tone}`}
              >
                {face}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section className={band}>
        <Container className={split}>
          <div className="lg:order-last">
            <h2 data-reveal="title" className={heading}>What will they learn in each class?</h2>
            <p data-reveal="rise" className={lead}>
              One CBSE pathway from Nursery to Class XII. Choose a class to see what it covers, what comes next and the
              Class XI streams.
            </p>
            <ButtonLink href="/academics/curriculum-overview" className="mt-8">See the curriculum</ButtonLink>
          </div>
          <div aria-hidden="true">
            <div data-reveal="photos" className="stairs flex h-56 items-end gap-0.5 sm:h-72 sm:gap-1">
              {classes.map(({ name, stage }, index) => (
                <span
                  key={name}
                  style={{ '--i': index, height: `${20 + (index * 80) / (classes.length - 1)}%` } as React.CSSProperties}
                  className={`flex-1 ${stageTones[stage]}`}
                />
              ))}
            </div>
            <p className="mt-3 flex justify-between text-lg font-semibold text-brand"><span>Nursery</span><span>Class XII</span></p>
          </div>
        </Container>
      </section>

      <section className={`bg-brand text-white ${band}`}>
        <Container className={split}>
          <div>
            <h2 data-reveal="title" className={heading}>When is the next exam?</h2>
            <p data-reveal="rise" className={lead}>
              Here is what’s coming up for each class. The full calendar also has open house days, when you can meet the teachers.
            </p>
            <ButtonLink href="/academics/assessment-and-evaluation-calendar" variant="light" className="mt-8">See the full calendar</ButtonLink>
          </div>
          <NextExams />
        </Container>
      </section>

      <section className={band}>
        <Container>
          <h2 className="sr-only">More about learning at DDM</h2>
          <ul data-reveal="cards" className="grid gap-10 md:grid-cols-3">
            {more.map(({ label, link, href }) => (
              <li key={href} className="border-t-4 border-gold pt-5">
                <h3 className="display text-4xl text-brand">{label}</h3>
                <Link
                  href={href}
                  className="mt-2 inline-flex min-h-11 items-center text-lg font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand title="Still have a question?" text="Talk to our admissions team. They can help you choose the right class for your child." />
      <ScrollReveal />
    </>
  );
}
