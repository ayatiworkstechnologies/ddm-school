import type { Metadata } from 'next';
import ScrollReveal from '@/components/home/ScrollReveal';
import CtaBand from '@/components/shared/CtaBand';
import KidsTower from '@/components/shared/KidsTower';
import PhotoHero from '@/components/shared/PhotoHero';
import Container from '@/components/ui/Container';
import { kidsIntro, kidsValues } from '@/data/kids';
import building from '@/public/images/academics/ddm-kids-pre-school/banner.webp';

export const metadata: Metadata = {
  title: 'DDM Kids Pre-School',
  description: 'DDM Kids in Korba: Playgroup, Nursery, Junior KG and Senior KG for children from 1.5 to 5.5 years. Find the right group for your child’s age.',
};

const heading = 'display text-balance text-5xl md:text-6xl';

export default function DDMKidsPreSchoolPage() {
  return (
    <>
      <PhotoHero
        title="DDM Kids Pre-School"
        intro="The first school gate your child walks through, from 1½ years old."
        parent={{ label: 'Academics', href: '/academics' }}
        photo={{
          src: building,
          alt: 'Palm-lined driveway leading to the entrance of D.D.M Public School, Korba',
          position: 'object-[52%_40%]',
        }}
      />

      <section className="page-gutter py-16 md:py-24">
        <Container>
          <h2 data-reveal="title" className={heading}>Built up one block at a time</h2>
          <p data-reveal="rise" className="mt-4 max-w-prose text-lg leading-relaxed text-slate-700">
            First shapes and toys, then letters, then words, then numbers. Each year adds a block, until your child is
            ready for Class I.
          </p>
          <KidsTower />
        </Container>
      </section>

      <section className="bg-gold page-gutter py-16 text-brand md:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 data-reveal="title" className={heading}>What little ones need most</h2>
            <div data-reveal="rise" className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed">
              {kidsIntro.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
            </div>
          </div>
          <ul data-reveal="cards" className="border-b border-brand/30 lg:self-end">
            {kidsValues.map((value) => (
              <li key={value} className="display border-t border-brand/30 pt-5 pb-4 text-4xl md:text-5xl">{value}</li>
            ))}
          </ul>
        </Container>
      </section>

      <div className="pt-16">
        <CtaBand
          title="Bring your child to see DDM Kids"
          text="Tell us their age, and our admissions team will help you choose the right group."
        />
      </div>
      <ScrollReveal />
    </>
  );
}
