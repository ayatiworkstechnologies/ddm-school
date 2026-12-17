import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Science & Computer Labs' };

export default function ScienceComputerLabsPage() {
  return (
    <SamplePage
      title="Science &amp; Computer Labs"
      parent={{ label: 'Facilities', href: '/facilities' }}
      sections={[
        'Science labs',
        'Computer lab',
      ]}
    />
  );
}
