import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Smart Classrooms' };

export default function SmartClassroomsPage() {
  return (
    <SamplePage
      title="Smart Classrooms"
      parent={{ label: 'Facilities', href: '/facilities' }}
      sections={[
        'Overview',
        'Learning technology',
      ]}
    />
  );
}
