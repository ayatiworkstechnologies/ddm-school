import type { Metadata } from 'next';
import CardGrid from '@/components/shared/CardGrid';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import { childLinks } from '@/data/navigation';

export const metadata: Metadata = { title: 'About Us' };

export default function AboutUsPage() {
  return (
    <>
      <PageHero title="About Us" intro="Get to know our school, staff and students." />
      <PageSection>
        <CardGrid links={childLinks('/about-us')} />
      </PageSection>
    </>
  );
}
