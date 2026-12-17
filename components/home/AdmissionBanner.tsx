import Link from 'next/link';
import SectionMarker from '@/components/shared/SectionMarker';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { site } from '@/lib/site';
import SectionHeading from './SectionHeading';

export default function AdmissionBanner() {
  return (
    <section className="bg-gold page-gutter py-16 text-brand md:py-24">
      <Container>
        <SectionMarker letter="G" label="Join DDM" />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeading>Admissions now open for Nursery to Class XII</SectionHeading>
          <div data-reveal="rise" className="max-w-prose text-lg leading-relaxed">
            <p className="flex items-center gap-2.5 font-semibold">
              <Icon name="calendar" className="size-5" />
              Academic year {site.admissionSession}
            </p>
            <p className="mt-3">
              Give your child the gift of world-class CBSE education in Korba. Limited seats available per section to
              maintain individual attention.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-base">
              <Link href="/admissions" className="btn bg-brand text-white hover:bg-brand-deep">Apply for admission</Link>
              <a href={site.phone.href} className="btn btn-light">Call admissions office</a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
