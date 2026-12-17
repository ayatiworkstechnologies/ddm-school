import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Library & Resource Center' };

export default function LibraryResourceCenterPage() {
  return (
    <SamplePage
      title="Library &amp; Resource Center"
      parent={{ label: 'Facilities', href: '/facilities' }}
      sections={[
        'Collection',
        'Library timings',
      ]}
    />
  );
}
