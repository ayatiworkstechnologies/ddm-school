import Image from 'next/image';
import Link from 'next/link';
import SectionMarker from '@/components/shared/SectionMarker';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { site } from '@/lib/site';
import building from '@/public/images/home/about-school.webp';
import SectionHeading from './SectionHeading';

/** Admissions call-out: the school building under a deep navy shade, so this band stands out on the page. */
export default function AdmissionBanner() {
  return (
    <section className="admission-band relative isolate overflow-hidden bg-brand-deep page-gutter py-20 text-white md:py-28">
      <Image
        src={building}
        alt=""
        fill
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[50%_45%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-brand-deep via-brand-deep/90 to-brand-deep/70" />
      <Container>
        <SectionMarker letter="H" label="Join DDM" light />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeading>Admissions now open for Nursery to Class XII</SectionHeading>
          <div data-reveal="rise" className="max-w-prose text-lg leading-relaxed">
            <p className="flex items-center gap-2.5 font-semibold text-gold">
              <Icon name="calendar" className="size-5" />
              Academic year {site.admissionSession}
            </p>
            <p className="mt-3 text-shirt">
              Give your child the gift of world-class CBSE education in Korba. Limited seats available per section to
              maintain individual attention.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-base">
              <Link href="/admissions" className="btn bg-gold text-brand hover:bg-white">Apply for admission</Link>
              <a href={site.phone.href} className="btn border-white/70 text-white hover:bg-white hover:text-brand">Call admissions office</a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
