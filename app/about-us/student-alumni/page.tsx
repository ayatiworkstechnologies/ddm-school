import type { Metadata } from 'next';
import Image from 'next/image';
import ScrollReveal from '@/components/home/ScrollReveal';
import AlumniWall from '@/components/shared/AlumniWall';
import PhotoHero from '@/components/shared/PhotoHero';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import { streams } from '@/data/alumni';
import { site } from '@/lib/site';
import assembly from '@/public/images/about-us/student-alumni/banner.webp';
import building from '@/public/images/about-us/student-alumni/campus.webp';

export const metadata: Metadata = {
  title: 'Student Alumni',
  description: 'Former D.D.M Public School students, now in medicine, the merchant navy, technology and finance, on what they took from school.',
};

const heading = 'display text-balance text-5xl md:text-6xl';

const storyMail = `mailto:${site.email}?subject=${encodeURIComponent('My DDM alumni story')}&body=${encodeURIComponent(
  'My name:\nYear I left DDM:\nWhat I do now:\nWhat I took from DDM:\n\n(Please attach a photo.)',
)}`;

export default function StudentAlumniPage() {
  return (
    <>
      <PhotoHero
        title="Student Alumni"
        intro="They once stood in this morning assembly. Today they are doctors, officers, engineers and accountants."
        parent={{ label: 'About Us', href: '/about-us/about-ddm-school' }}
        photo={{
          src: assembly,
          alt: 'DDM students with folded hands and closed eyes at morning assembly',
          position: 'object-[48%_25%] lg:object-[50%_28%]',
        }}
      />

      <section className="page-gutter py-16 md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>What they took with them</h2>
          <p data-reveal="rise" className="mt-4 max-w-prose text-lg leading-relaxed text-slate-700">
            Former DDM students on what the school gave them, in their own words.<span className="max-lg:hidden"> Choose a photo to read each story.</span>
          </p>
          <AlumniWall />
        </Container>
      </section>

      <section className="bg-brand page-gutter py-16 text-white md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>The same paths start here</h2>
          <p data-reveal="rise" className="mt-4 max-w-prose text-lg leading-relaxed text-slate-200">
            Careers like these often begin with the stream a student picks in Class XI. These are the choices at DDM.
          </p>
          <ul data-reveal="cards" className="mt-10 border-b border-white/30">
            {streams.map(({ name, subjects, careers, exam }) => (
              <li key={name} className="grid gap-x-10 gap-y-4 border-t border-white/30 py-7 md:grid-cols-[5fr_5fr_3fr] md:items-center">
                <div>
                  <h3 className="display text-4xl lg:text-5xl">{name}</h3>
                  <p className="mt-1 text-slate-200">{subjects}</p>
                </div>
                <p>
                  <span className="block font-semibold text-gold">Can lead to</span>
                  <span className="text-lg">{careers}</span>
                </p>
                <p>
                  <span className="block font-semibold text-gold">We prepare for</span>
                  <span className="text-lg">{exam}</span>
                </p>
              </li>
            ))}
          </ul>
          <ButtonLink href="/academics/curriculum-overview" variant="light" className="mt-10">See the curriculum</ButtonLink>
        </Container>
      </section>

      <section className="bg-shirt lg:grid lg:grid-cols-2">
        <div data-reveal="photo" className="relative aspect-4/3 lg:order-last lg:aspect-auto lg:min-h-[34rem]">
          <Image
            src={building}
            alt="The palm-lined driveway leading to the D.D.M Public School building"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover object-[52%_50%]"
          />
        </div>
        <div className="px-6 py-16 md:py-24 lg:pr-16 wide:pl-[max(5rem,calc((100vw-90rem)/2))]">
          <h2 data-reveal="title" className={heading}>Did you study at DDM?</h2>
          <div data-reveal="rise">
            <p className="mt-4 max-w-prose text-lg leading-relaxed">
              We would love to hear where life has taken you. Send us:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-lg marker:text-accent">
              <li>your name and the year you left school</li>
              <li>what you do now</li>
              <li>what you took from DDM</li>
              <li>a photo we may share on this page</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={storyMail} className="btn btn-primary">Email your story</a>
              <ButtonLink href="/contact-us" variant="outline">Contact the school</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <ScrollReveal />
    </>
  );
}
