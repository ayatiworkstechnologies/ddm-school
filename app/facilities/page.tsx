import type { Metadata } from 'next';
import Image from 'next/image';
import CtaBand from '@/components/shared/CtaBand';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import { PhotoToCome } from '@/components/shared/PeopleGrid';
import SectionNav from '@/components/shared/SectionNav';
import StackCards from '@/components/shared/StackCards';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { amenities, facilities, facilityHighlights } from '@/data/facilities';

export const metadata: Metadata = { title: 'Facilities' };

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        title="Facilities"
        intro="Smart classrooms, hands-on labs, open sports grounds and safe transport, designed to help every child do their best."
      />

      <div>
        <SectionNav
          links={[...facilities.map(({ id, title }) => ({ id, label: title })), { id: 'amenities', label: 'Campus amenities' }]}
        />

        <section className="page-gutter pt-10" aria-label="Campus at a glance">
          <Container>
            <ul className="grid grid-cols-2 gap-px border border-slate-200 bg-slate-200 lg:grid-cols-4">
              {facilityHighlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-3 bg-white px-4 py-4 font-semibold text-brand sm:px-6">
                  <Icon name="check" className="size-5 shrink-0 text-accent" />
                  {highlight}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* On large screens each section pins under the bar and the next one slides over it */}
        <StackCards>
          {facilities.map((facility, index) => (
            <section
              key={facility.id}
              id={facility.id}
              data-stack-card
              className="page-gutter scroll-mt-12 bg-white py-12 md:py-16 stack:sticky stack:top-[10.125rem] stack:border-t stack:border-slate-200 stack:shadow-[0_-30px_40px_-40px_rgb(8_13_50/0.45)]"
            >
              <Container className="grid origin-top items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div className={index % 2 ? 'lg:order-last' : ''}>
                  {facility.photo ? (
                    <Image
                      src={facility.photo.src}
                      alt={facility.photo.alt}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 600px, 100vw"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <PhotoToCome label={`Photo of the ${facility.title.toLowerCase()}`} className="aspect-[4/3]" />
                  )}
                </div>
                <div>
                  <h2 className="display text-4xl text-brand md:text-5xl">{facility.title}</h2>
                  <p className="mt-4 text-lg text-slate-700">{facility.text}</p>
                  <ul className="mt-6 space-y-3">
                    {facility.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 font-medium text-brand">
                        <Icon name="check" className="mt-0.5 size-5 shrink-0 text-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Container>
            </section>
          ))}
        </StackCards>

        <div id="amenities" className="scroll-mt-12">
          <PageSection title="Campus amenities">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {amenities.map(({ title, text }) => (
                <li key={title} className="border-t-4 border-gold bg-shirt p-6">
                  <h3 className="display text-2xl text-brand">{title}</h3>
                  <p className="mt-2 text-slate-700">{text}</p>
                </li>
              ))}
            </ul>
          </PageSection>
        </div>
      </div>

      <CtaBand
        title="See the campus in person"
        text="Parents and prospective students are welcome to book a guided tour, meet our teachers and explore our learning spaces."
      />
    </>
  );
}
