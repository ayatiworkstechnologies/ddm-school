import type { Metadata } from 'next';
import InquiryForm from '@/components/home/InquiryForm';
import ScrollReveal from '@/components/home/ScrollReveal';
import ContactHelp from '@/components/shared/ContactHelp';
import OfficeStatus from '@/components/shared/OfficeStatus';
import PhotoHero from '@/components/shared/PhotoHero';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { campusVisit, closedDays, mapEmbedUrl } from '@/data/contact';
import { site } from '@/lib/site';
import building from '@/public/images/contact-us/banner.webp';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Phone, email, office hours and directions for D.D.M Public School, Korba, and who to ask about admissions, buses, fees and certificates.',
};

const heading = 'display text-5xl text-balance md:text-6xl';

export default function ContactUsPage() {
  return (
    <>
      <PhotoHero
        title="Contact us"
        intro="Call, write or visit. Choose what it is about below, and we will point you to the right person."
        photo={{ src: building, alt: 'The D.D.M Public School building in Korba', position: 'object-[52%_40%]' }}
      >
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-lg">
          <a href={site.phone.href} className="tap inline-flex items-center gap-2.5 font-semibold hover:text-gold">
            <Icon name="phone" className="size-5 text-gold" />
            {site.phone.label}
          </a>
          <a href={`mailto:${site.email}`} className="tap inline-flex items-center gap-2.5 font-semibold break-all hover:text-gold">
            <Icon name="mail" className="size-5 shrink-0 text-gold" />
            {site.email}
          </a>
          <OfficeStatus />
        </div>
      </PhotoHero>

      <section className="page-gutter py-14 md:py-20">
        <Container>
          <h2 data-reveal="title" className={`${heading} mb-8 text-brand`}>What is it about?</h2>
          <div data-reveal="rise"><ContactHelp /></div>
        </Container>
      </section>

      <section className="page-gutter bg-shirt py-14 md:py-20">
        <Container className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[7fr_5fr]">
          <div data-reveal="photo">
            <iframe
              src={mapEmbedUrl}
              title="Map showing the location of D.D.M Public School, Korba"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-4/3 w-full border border-slate-300 bg-white"
            />
          </div>
          <div>
            <h2 data-reveal="title" className={`${heading} text-brand`}>Visit the campus</h2>
            <p data-reveal="rise" className="mt-4 text-xl leading-relaxed">{site.address}</p>
            <a href={site.mapUrl} target="_blank" rel="noopener" className="btn btn-primary mt-6">
              Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
            <dl data-reveal="cards" className="mt-10 divide-y divide-slate-300 border-y border-slate-300">
              <div className="py-4">
                <dt className="text-slate-600">Office hours</dt>
                <dd className="text-lg font-semibold text-brand">{site.hours}<span className="block font-normal text-slate-700">{closedDays}</span></dd>
              </div>
              {campusVisit.map(({ label, value }) => (
                <div key={label} className="py-4">
                  <dt className="text-slate-600">{label}</dt>
                  <dd className="text-lg font-semibold text-brand">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section id="message" className="page-gutter scroll-mt-6 bg-brand py-14 text-white md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <h2 data-reveal="title" className={heading}>Write to us</h2>
            <p data-reveal="rise" className="mt-4 max-w-prose text-xl leading-relaxed text-shirt">
              Leave your name and number with your question. The school office will reply by phone or email.
            </p>
            {site.phone2 && (
              <p data-reveal="rise" className="mt-6 text-shirt">
                Other office number: <a href={site.phone2.href} className="font-semibold text-white underline decoration-gold underline-offset-4 hover:text-gold">{site.phone2.label}</a>
              </p>
            )}
          </div>
          <div data-reveal="rise"><InquiryForm general /></div>
        </Container>
      </section>
      <ScrollReveal />
    </>
  );
}
