import type { Metadata } from 'next';
import ScrollReveal from '@/components/home/ScrollReveal';
import ClassStairs from '@/components/shared/ClassStairs';
import CtaBand from '@/components/shared/CtaBand';
import PhotoHero from '@/components/shared/PhotoHero';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import { streams } from '@/data/curriculum';
import lab from '@/public/images/academics/curriculum-overview/banner.webp';

export const metadata: Metadata = {
  title: 'Curriculum Overview',
  description: 'The CBSE curriculum at D.D.M Public School, Korba, from Nursery to Class XII: what each class learns and the Class XI streams.',
};

const heading = 'display text-balance text-5xl md:text-6xl';

export default function CurriculumOverviewPage() {
  return (
    <>
      <PhotoHero
        title="Curriculum Overview"
        intro="One CBSE pathway from the first day of Nursery to the Class XII board exam."
        parent={{ label: 'Academics', href: '/academics' }}
        photo={{ src: lab, alt: 'Senior students measuring liquids together at a chemistry lab bench', position: 'object-[60%_30%]' }}
      />

      <section className="page-gutter py-16 md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>Fifteen years, one step at a time</h2>
          <p data-reveal="rise" className="mt-4 max-w-prose text-lg leading-relaxed text-slate-700">
            Each class builds on the one before it. Choose your child’s class to see what they learn and what comes next.
          </p>
          <ClassStairs />
        </Container>
      </section>

      <section className="bg-brand page-gutter py-16 text-white md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>The big choice in Class XI</h2>
          <p data-reveal="rise" className="mt-4 max-w-prose text-lg leading-relaxed text-slate-200">
            After the Class X board exam, students choose one of two streams.
          </p>
          <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-10 lg:gap-20">
            {streams.map(({ name, core, choice, also, exams }) => (
              <div key={name} className="border-t-4 border-gold pt-6">
                <h3 data-reveal="line" className="display text-6xl text-gold lg:text-8xl">{name}</h3>
                <ul data-reveal="cards" aria-label="Main subjects" className="display mt-6 space-y-2 text-3xl lg:text-4xl">
                  {core.map((subject) => <li key={subject}>{subject}</li>)}
                  <li>
                    {choice[0]} <span className="font-sans text-lg normal-case text-slate-200">or</span> {choice[1]}
                  </li>
                </ul>
                <dl className="mt-8 space-y-4 text-lg">
                  <div>
                    <dt className="font-semibold text-gold">Also studied</dt>
                    <dd>{also}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gold">Groundwork for</dt>
                    <dd>{exams}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <ButtonLink href="/about-us/student-alumni" variant="light" className="mt-12">See where our students went</ButtonLink>
        </Container>
      </section>

      <div className="pt-16">
        <CtaBand
          title="Choosing a class for your child?"
          text="Our admissions team can walk you through each stage and help you find the right starting point."
        />
      </div>
      <ScrollReveal />
    </>
  );
}
