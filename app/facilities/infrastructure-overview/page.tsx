import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Infrastructure Overview' };

export default function InfrastructureOverviewPage() {
  return (
    <SamplePage
      title="Infrastructure Overview"
      parent={{ label: 'Facilities', href: '/facilities' }}
      sections={[
        'Campus',
        'Buildings and classrooms',
      ]}
    />
  );
}
