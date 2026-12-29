import SectionMarker from '@/components/shared/SectionMarker';
import Container from '@/components/ui/Container';
import { site } from '@/lib/site';
import InquiryForm from './InquiryForm';
import SectionHeading from './SectionHeading';

export default function Admissions() {
  return (
    <section className="bg-shirt page-gutter py-16 md:py-24">
      <Container>
        <SectionMarker letter="J" label="Get in touch" />
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading>We welcome your visit</SectionHeading>
          <p className="mt-6 max-w-prose text-lg leading-relaxed">
            Have questions regarding admissions, curriculum, bus routes, or fee structure? Reach out to our campus front desk
            or schedule a campus walkthrough.
          </p>
          <dl data-reveal="cards" className="mt-8 space-y-5">
            <div>
              <dt className="text-slate-700">Campus address</dt>
              <dd className="text-lg">{site.address}</dd>
            </div>
            <div>
              <dt className="text-slate-700">Admission helpline</dt>
              <dd className="display text-6xl text-accent"><a href={site.phone.href}>{site.phone.label}</a></dd>
            </div>
            <div>
              <dt className="text-slate-700">Official email</dt>
              <dd className="break-all text-lg"><a className="tap underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></dd>
            </div>
            <div>
              <dt className="text-slate-700">Office timings</dt>
              <dd className="text-lg">{site.hours}</dd>
            </div>
          </dl>
        </div>
        <div data-reveal="rise" className="self-start border-t-4 border-gold bg-brand p-6 text-white md:p-10">
          <h3 className="display mb-8 text-4xl md:text-5xl">Send admission inquiry</h3>
          <InquiryForm />
        </div>
        </div>
      </Container>
    </section>
  );
}
