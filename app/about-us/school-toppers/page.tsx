import type { Metadata } from 'next';
import Image from 'next/image';
import ScrollReveal from '@/components/home/ScrollReveal';
import CtaBand from '@/components/shared/CtaBand';
import PhotoHero from '@/components/shared/PhotoHero';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import { alumni } from '@/data/alumni';
import { calendarSections, calendarYear } from '@/data/assessments';
import { toppers } from '@/data/toppers';
import library from '@/public/images/about-us/school-toppers/banner.webp';

export const metadata: Metadata = {
  title: 'School Toppers',
  description: 'D.D.M Public School students who scored 90% and above in the CBSE Board Examinations, and how the school prepares them.',
};

const heading = 'display text-balance text-5xl md:text-6xl';

const ranked = [...toppers].sort((a, b) => b.score - a.score);

/** Toppers grouped by whole mark, highest first: 95.4 and 95.0 both go under 95. */
const bands = [...new Set(ranked.map(({ score }) => Math.floor(score)))].map((mark) => ({
  mark,
  students: ranked.filter(({ score }) => Math.floor(score) === mark),
}));

/** A topper who also appears on the alumni page, to show where the marks led. */
const graduate = alumni.find(({ title }) => toppers.some(({ name }) => name === title));
const graduateScore = toppers.find(({ name }) => name === graduate?.title)?.score;

/** Exams a Class X or XII student sits at school before the board exam, in date order. */
const boardPrep = (calendarSections.find(({ id }) => id === 'secondary')?.assessments ?? []).filter(({ name }) =>
  /^(PT I$|Term I$|PT II|Preboard)/.test(name),
);

export default function SchoolToppersPage() {
  return (
    <>
      <PhotoHero
        title="School Toppers"
        intro={`${toppers.length} students who scored 90% or more in their CBSE Board Examinations.`}
        parent={{ label: 'About Us', href: '/about-us/about-ddm-school' }}
        photo={{ src: library, alt: 'Senior students reading at a long table in the school library', position: 'object-top' }}
      />

      <section className="page-gutter py-16 md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>Every face is a mark earned</h2>
          <p data-reveal="rise" className="mt-4 max-w-prose text-lg leading-relaxed text-slate-700">
            Each row holds the students who reached that percentage, so the photos draw the results themselves.
          </p>
          <div className="mt-12 border-b border-brand/25">
            {bands.map(({ mark, students }) => (
              <section key={mark} aria-label={`${mark}% and above`} className="grid gap-x-8 gap-y-5 border-t border-brand/25 py-8 md:grid-cols-[8rem_1fr] lg:grid-cols-[11rem_1fr]">
                <h3 data-reveal="line" className="display text-7xl text-accent md:text-8xl lg:text-9xl">{mark}+</h3>
                <ul data-reveal="cards" className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
                  {students.map(({ name, score, photo }) => (
                    <li key={name}>
                      <Image
                        src={photo}
                        alt={`Portrait of ${name}`}
                        placeholder="blur"
                        sizes="(min-width: 1024px) 15vw, (min-width: 640px) 30vw, 50vw"
                        className="aspect-square w-full object-cover object-top"
                      />
                      <p className="display mt-3 text-4xl text-brand">{score.toFixed(1)}%</p>
                      <p className="mt-1 text-lg leading-snug">{name}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>

      {graduate && graduateScore && (
        <section className="bg-brand page-gutter py-16 text-white md:py-24">
          <Container className="grid gap-10 md:grid-cols-[1fr_2fr] md:items-center lg:gap-16">
            <Image
              data-reveal="photo"
              src={graduate.photo}
              alt={`Portrait of ${graduate.title}`}
              placeholder="blur"
              sizes="(min-width: 768px) 33vw, 100vw"
              className="aspect-square w-full object-cover object-top"
            />
            <div>
              <h2 data-reveal="title" className={heading}>Where {graduateScore.toFixed(1)}% led</h2>
              <figure data-reveal="rise" className="mt-6">
                <blockquote className="max-w-prose text-2xl leading-snug md:text-3xl md:leading-snug">“{graduate.quote}”</blockquote>
                <figcaption className="mt-6 text-lg">
                  <span className="block font-semibold text-gold">{graduate.title}</span>
                  {graduate.field}
                </figcaption>
              </figure>
              <ButtonLink href="/about-us/student-alumni" variant="light" className="mt-8">Meet more alumni</ButtonLink>
            </div>
          </Container>
        </section>
      )}

      <section className="page-gutter py-16 md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>The road to the board exam</h2>
          <p data-reveal="rise" className="mt-4 max-w-prose text-lg leading-relaxed text-slate-700">
            By the time Class X and XII students sit the real paper, they have practised it at school, with remedial
            sessions along the way. These are the {calendarYear} dates.
          </p>
          <ol data-reveal="cards" className="mt-12 grid md:grid-cols-5">
            {boardPrep.map(({ name, dates }) => (
              <li
                key={name}
                className="relative border-l-2 border-brand/25 pb-8 pl-6 last:pb-0 md:border-t-2 md:border-l-0 md:pt-6 md:pr-5 md:pb-0 md:pl-0"
              >
                <span aria-hidden="true" className="absolute top-1.5 -left-[0.5625rem] size-4 rounded-full bg-accent md:-top-[0.5625rem] md:left-0" />
                <h3 className="display text-3xl text-brand lg:text-4xl">{name}</h3>
                <p className="mt-1 text-slate-700">{dates}</p>
              </li>
            ))}
          </ol>
          <ButtonLink href="/academics/assessment-and-evaluation-calendar" variant="outline" className="mt-10">
            See the full exam calendar
          </ButtonLink>
        </Container>
      </section>

      <CtaBand title="Your child could be next" text="Ask us how we support students from Nursery through to the board exams." />
      <ScrollReveal />
    </>
  );
}
