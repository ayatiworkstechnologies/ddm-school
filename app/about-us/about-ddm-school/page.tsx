import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/home/ScrollReveal';
import CtaBand from '@/components/shared/CtaBand';
import PhotoHero from '@/components/shared/PhotoHero';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import { founderPhoto, mission, pillars, principalMessage, schoolFacts, schoolWords, values, vision } from '@/data/about';
import { management } from '@/data/faculty';
import { testimonials } from '@/data/home';
import pledge from '@/public/images/about-us/about-ddm-school/what we promise each child-section.png';
import building from '@/public/images/about-us/about-ddm-school/banner.webp';

export const metadata: Metadata = {
  title: 'About DDM School',
  description:
    'D.D.M Public School, Korba, opened in 2001 in memory of Late Shri Dau Dayal Mohta. Read about our story, vision, mission and values.',
};

const heading = 'display text-balance text-5xl md:text-6xl';
const parentWords = testimonials.filter(({ role }) => role.startsWith('Parent'));
const principal = management.find(({ role }) => role === 'Principal');

export default function AboutDDMSchoolPage() {
  return (
    <>
      <PhotoHero
        title="About DDM School"
        intro="A school in Korba built in one man’s memory, for every child who walks up this drive."
        photo={{
          src: building,
          alt: 'Entrance gate of the D.D.M Public School campus in Korba',
          position: 'object-[50%_40%]',
        }}
      />

      <section className="page-gutter py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {/* The initials are red because they are the three red letters on the school crest */}
            <div>
              <p className="sr-only">{schoolWords.join(', ')}</p>
              <p aria-hidden="true" className="school-words display whitespace-nowrap text-[22vw] leading-[0.86] lg:text-[min(10.5vw,11rem)] text-brand">
                {schoolWords.map((part, index) => (
                  <span key={part} data-reveal="name" style={{ '--n': index } as React.CSSProperties} className="block">
                    <span className="text-accent">{part[0]}</span>
                    <span className="inline-block">{part.slice(1)}</span>
                  </span>
                ))}
              </p>
            </div>
            <div className="lg:self-end">
              <h2 data-reveal="title" className={heading}>Three words behind our three letters</h2>
              <div data-reveal="rise" className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed">
                <p>
                  D.D.M Public School was established in memory of Late Shri Dau Dayal Mohta, a philanthropist committed
                  to education in Chhattisgarh. Discipline, dedication and merit are what we ask of every student, and of ourselves.
                </p>
                <p>
                  The school opened in 2001 under the guidance of its Founder Body. Their aim was to bring
                  English-medium education of a high standard to the industrial city of Korba.
                </p>
                <p>
                  Over the past two decades it has grown into a school for children from Nursery to Class XII, with
                  academic labs, sports facilities and a dedicated faculty.
                </p>
              </div>
              {founderPhoto && (
                <Image
                  src={founderPhoto}
                  alt="Late Shri Dau Dayal Mohta"
                  placeholder="blur"
                  sizes="288px"
                  className="mt-8 aspect-4/5 w-72 object-cover"
                />
              )}
            </div>
          </div>
          <dl data-reveal="cards" className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-brand/25 pt-8 md:mt-20 md:grid-cols-3 lg:flex lg:justify-between">
            {schoolFacts.map(({ label, value, count }) => (
              <div key={label}>
                <dt className="text-slate-700">{label}</dt>
                <dd data-count={count} className="display mt-1 text-4xl text-brand md:text-5xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-brand text-white lg:grid lg:grid-cols-[5fr_7fr]">
        <div data-reveal="photo" className="relative aspect-4/3 lg:aspect-auto">
          <Image
            src={pledge}
            alt="DDM students praying with folded hands in golden morning sunlight"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 90vw, 100vw"
            className="object-cover object-[50%_25%]"
          />
        </div>
        <div className="px-6 py-16 md:py-24 lg:pl-16 wide:pr-[max(5rem,calc((100vw-90rem)/2))]">
          <h2 data-reveal="title" className={heading}>What we promise each child</h2>
          <h3 className="mt-10 font-semibold text-gold">Our vision</h3>
          <p data-reveal="rise" className="mt-2 max-w-2xl text-2xl leading-snug md:text-3xl md:leading-snug">{vision}</p>
          <h3 className="mt-10 font-semibold text-gold">Our mission</h3>
          <p data-reveal="rise" className="mt-2 max-w-prose text-lg leading-relaxed">{mission}</p>
          <h3 className="mt-10 font-semibold text-gold">Our values</h3>
          <dl data-reveal="cards" className="mt-4 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {values.map(({ title, text }) => (
              <div key={title}>
                <dt className="display text-4xl">{title}</dt>
                <dd className="mt-1 text-lg text-slate-200">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="page-gutter py-16 md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>How we keep it, day by day</h2>
          {/* Wide and narrow photos swap sides from one row to the next */}
          <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-12">
            {pillars.map(({ title, text, image, alt, link }, index) => (
              <li key={title} className={index % 4 === 0 || index % 4 === 3 ? 'md:col-span-7' : 'md:col-span-5'}>
                <Image
                  data-reveal="photo"
                  src={image}
                  alt={alt}
                  placeholder="blur"
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="aspect-4/3 w-full object-cover md:aspect-auto md:h-80 lg:h-[26rem]"
                />
                <h3 className="display mt-5 text-3xl text-brand md:text-4xl">{title}</h3>
                <p className="mt-2 max-w-prose text-lg leading-relaxed text-slate-700">{text}</p>
                <Link
                  href={link.href}
                  className="mt-1 inline-flex min-h-11 items-center font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-shirt page-gutter py-16 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
          {principal && (
            <div>
              <h2 data-reveal="title" className={heading}>Who leads the school</h2>
              <p className="mt-8 text-2xl font-semibold text-brand">{principal.name}</p>
              <p className="mt-1 text-lg text-slate-700">{principal.role}, {principal.detail}</p>
              {principalMessage.length > 0 && (
                <div className="mt-5 max-w-prose space-y-4 text-lg leading-relaxed">
                  {principalMessage.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              )}
              <ButtonLink href="/about-us/faculty-and-staff" variant="outline" className="mt-6">Meet our teachers</ButtonLink>
            </div>
          )}
          <div>
            <h2 data-reveal="title" className={heading}>What parents say</h2>
            <div data-reveal="cards" className="mt-8 space-y-10">
              {parentWords.map(({ quote, name, role }) => (
                <figure key={name}>
                  <blockquote className="max-w-prose text-xl leading-relaxed">“{quote}”</blockquote>
                  <figcaption className="mt-3">
                    <span className="block font-semibold text-brand">{name}</span>
                    <span className="text-slate-700">{role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <div className="pt-16">
        <CtaBand title="Come and see the school" text="Visit the campus, meet our teachers and ask us anything about admissions." />
      </div>
      <ScrollReveal />
    </>
  );
}
