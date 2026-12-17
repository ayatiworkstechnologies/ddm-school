import type { Metadata } from 'next';
import CardGrid from '@/components/shared/CardGrid';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import { childLinks } from '@/data/navigation';

export const metadata: Metadata = { title: 'Academics' };

export default function AcademicsPage() {
  return (
    <>
      <PageHero title="Academics" intro="Explore our curriculum and academic calendar." />
      <PageSection>
        <CardGrid links={childLinks('/academics')} />
      </PageSection>
    </>
  );
}
