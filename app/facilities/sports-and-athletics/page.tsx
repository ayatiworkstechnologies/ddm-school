import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Sports & Athletics' };

export default function SportsAthleticsPage() {
  return (
    <SamplePage
      title="Sports &amp; Athletics"
      parent={{ label: 'Facilities', href: '/facilities' }}
      sections={[
        'Sports offered',
        'Events and achievements',
      ]}
    />
  );
}
