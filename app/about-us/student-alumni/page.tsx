import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Student Alumni' };

export default function StudentAlumniPage() {
  return (
    <SamplePage
      title="Student Alumni"
      parent={{ label: 'About Us', href: '/about-us' }}
      sections={[
        'Alumni stories',
        'Stay connected',
      ]}
    />
  );
}
