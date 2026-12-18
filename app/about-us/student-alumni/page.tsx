import type { Metadata } from 'next';
import AlumniStories from '@/components/shared/AlumniStories';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import ButtonLink from '@/components/ui/ButtonLink';

export const metadata: Metadata = { title: 'Student Alumni' };

export default function StudentAlumniPage() {
  return (
    <>
      <PageHero
        title="Student Alumni"
        intro="DDM graduates are making their mark across medicine, the defence forces, technology, chartered accountancy and management."
        parent={{ label: 'About Us', href: '/about-us/about-ddm-school' }}
      />
      <PageSection title="Where they are now">
        <AlumniStories />
      </PageSection>
      <PageSection title="Stay connected">
        <p className="max-w-prose text-lg leading-relaxed">
          Are you a former DDM student? We would love to hear where life has taken you. Write to the school office and
          share your story.
        </p>
        <ButtonLink href="/contact-us" className="mt-6">Contact the school</ButtonLink>
      </PageSection>
    </>
  );
}
