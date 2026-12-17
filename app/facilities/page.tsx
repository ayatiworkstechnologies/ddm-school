import type { Metadata } from 'next';
import CardGrid from '@/components/shared/CardGrid';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import { childLinks } from '@/data/navigation';

export const metadata: Metadata = { title: 'Facilities' };

export default function FacilitiesPage() {
  return (
    <>
      <PageHero title="Facilities" intro="Take a look at our campus and learning spaces." />
      <PageSection>
        <CardGrid links={childLinks('/facilities')} />
      </PageSection>
    </>
  );
}
