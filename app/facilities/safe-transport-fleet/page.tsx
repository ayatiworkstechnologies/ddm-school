import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Safe Transport Fleet' };

export default function SafeTransportFleetPage() {
  return (
    <SamplePage
      title="Safe Transport Fleet"
      parent={{ label: 'Facilities', href: '/facilities' }}
      sections={[
        'Routes',
        'Safety measures',
      ]}
    />
  );
}
