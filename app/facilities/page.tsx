import type { Metadata } from 'next';
import ScrollReveal from '@/components/home/ScrollReveal';
import CampusRoute from '@/components/shared/CampusRoute';
import CtaBand from '@/components/shared/CtaBand';
import PhotoHero from '@/components/shared/PhotoHero';
import SectionNav from '@/components/shared/SectionNav';
import Container from '@/components/ui/Container';
import { amenities, facilities } from '@/data/facilities';
import building from '@/public/images/facilities/banner.webp';

export const metadata: Metadata = {
  title: 'Facilities',
  description:
    'Facilities at D.D.M Public School, Korba: GPS-tracked buses, smart classrooms, science and computer labs, library, sports grounds and a safe campus.',
};

const heading = 'display text-balance text-5xl md:text-6xl';
const links = [...facilities.map(({ id, title }) => ({ id, label: title })), { id: 'amenities', label: 'Campus care' }];

export default function FacilitiesPage() {
  return (
    <>
      <PhotoHero
        title="Facilities"
        intro="Follow one school day, from the morning bus to the last cheer on the field."
        photo={{ src: building, alt: 'DDM students gathered on the campus sports ground during the 19th Annual Sports Day', position: 'object-[50%_35%]' }}
      />

      <div>
        <SectionNav links={links} />

        <section className="page-gutter pt-14 md:pt-20">
          <Container>
            <h2 data-reveal="title" className={`${heading} mb-10 text-brand`}>One day at DDM, stop by stop</h2>
            <CampusRoute />
          </Container>
        </section>

        <section id="amenities" className="page-gutter scroll-mt-14 bg-brand py-16 text-white md:py-24">
          <Container>
            <h2 data-reveal="title" className={heading}>Cared for all day long</h2>
            <dl data-reveal="cards" className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {amenities.map(({ title, text }) => (
                <div key={title} className="border-t-2 border-gold pt-4">
                  <dt className="text-xl font-semibold">{title}</dt>
                  <dd className="mt-1 text-lg leading-relaxed text-shirt">{text}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      </div>

      <div className="pt-16">
        <CtaBand
          title="See the campus in person"
          text="Parents and students are welcome to tour our classrooms, labs and sports grounds and meet our teachers."
        />
      </div>
      <ScrollReveal />
    </>
  );
}
