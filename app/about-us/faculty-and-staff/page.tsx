import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/home/ScrollReveal';
import CtaBand from '@/components/shared/CtaBand';
import PhotoHero from '@/components/shared/PhotoHero';
import Container from '@/components/ui/Container';
import { credentials, management, supportRoles, teachers } from '@/data/faculty';
import classroom from '@/public/images/classroom.jpg';
import transport from '@/public/images/facilities/transport.jpg';

export const metadata: Metadata = {
  title: 'Faculty & Staff',
  description: 'Meet the teachers, principal and support staff of D.D.M Public School, Korba, and see what their qualifications mean.',
};

const heading = 'display text-balance text-5xl md:text-6xl';
const principal = management.find(({ role }) => role === 'Principal');
const body = management.filter((person) => person !== principal);

/** Everyone on the page who holds a given grade or qualification. */
const holders = (code: string) =>
  [...teachers, ...(principal ? [principal] : [])].filter(
    ({ role, detail }) => role === code || detail?.split(', ').includes(code),
  );

export default function FacultyStaffPage() {
  return (
    <>
      <PhotoHero
        title="Faculty & Staff"
        intro="The teachers your child will greet every morning."
        parent={{ label: 'About Us', href: '/about-us/about-ddm-school' }}
        photo={{ src: classroom, alt: 'DDM students in class, one smiling with a hand raised to answer', position: 'object-[50%_48%]' }}
      />

      <section className="page-gutter py-16 md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>Meet the teachers</h2>
          {/* The photos touch, like a staff group photo. Two or five columns keep ten teachers in full rows. */}
          <ul className="roll-call mt-10 grid grid-cols-2 gap-y-8 md:grid-cols-5">
            {teachers.map(({ name, role, detail, photo }, index) => (
              <li key={name} data-reveal="photo">
                {photo && (
                  <Image
                    src={photo}
                    alt={`Portrait of ${name}`}
                    preload={index < 2}
                    placeholder="blur"
                    sizes="(min-width: 768px) 20vw, 50vw"
                    className="aspect-square w-full object-cover object-top"
                  />
                )}
                <p className="mt-3 pr-3 text-lg font-semibold leading-snug text-brand md:max-lg:text-base">{name}</p>
                <p className="text-slate-700">{[role, detail].filter(Boolean).join(', ')}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-shirt page-gutter py-16 md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>What the letters after their names mean</h2>
          <dl className="mt-10 border-b border-brand/25">
            {credentials.map(({ code, name, meaning }) => {
              const people = holders(code);
              const everyTeacher = teachers.every((teacher) => people.includes(teacher));
              return (
                <div key={code} className="grid gap-x-10 gap-y-3 border-t border-brand/25 py-7 md:grid-cols-[13rem_1fr] lg:grid-cols-[15rem_1fr_1fr]">
                  <dt data-reveal="line" className="display text-7xl normal-case text-accent lg:text-8xl">{code}</dt>
                  <dd data-reveal="rise">
                    <p className="text-xl font-semibold text-brand">{name}</p>
                    <p className="mt-1 max-w-prose text-lg leading-relaxed text-slate-700">{meaning}</p>
                  </dd>
                  <dd data-reveal="rise" className="leading-relaxed text-slate-700 md:max-lg:col-start-2">
                    <span className="block font-semibold text-brand">Listed with</span>
                    {everyTeacher ? `All ${teachers.length} teachers shown above` : people.map((person) => person.name).join(', ')}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Container>
      </section>

      <section className="bg-brand page-gutter py-16 text-white md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
          {principal && (
            <div>
              <h2 className="text-xl font-semibold text-gold">{principal.role}</h2>
              <p data-reveal="line" className="display mt-2 text-balance text-6xl md:text-8xl">{principal.name}</p>
              <p data-reveal="rise" className="mt-4 text-xl">{principal.detail}</p>
            </div>
          )}
          <div className="lg:self-end">
            <h2 className="text-xl font-semibold text-gold">Management body</h2>
            <dl data-reveal="cards" className="mt-3 border-b border-white/30">
              {body.map(({ name, role }) => (
                <div key={role} className="flex flex-wrap justify-between gap-x-6 border-t border-white/30 py-3 text-lg">
                  <dt className="font-semibold">{role}</dt>
                  <dd className="text-slate-200">{name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="page-gutter py-16 md:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Image
            data-reveal="photo"
            src={transport}
            alt="Yellow D.D.M Public School buses lined up with their drivers"
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="w-full"
          />
          <div>
            <h2 data-reveal="title" className={heading}>Looking after them outside class</h2>
            <ul data-reveal="cards" className="mt-8 space-y-7">
              {supportRoles.map(({ title, text, href, link }) => (
                <li key={title}>
                  <h3 className="text-xl font-semibold text-brand">{title}</h3>
                  <p className="mt-1 max-w-prose text-lg leading-relaxed text-slate-700">{text}</p>
                  {href && (
                    <Link
                      href={href}
                      className="inline-flex min-h-11 items-center font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                    >
                      {link}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBand title="Come and meet the teachers" text="Visit the campus, or contact the school with a question about your child’s class." />
      <ScrollReveal />
    </>
  );
}
