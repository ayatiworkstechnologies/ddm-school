import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Student Portal' };

export default function StudentPortalPage() {
  return (
    <SamplePage
      title="Student Portal"
      intro="Portal integration pending: the school must provide its existing login URL."
      sections={[
        'Portal login',
      ]}
    />
  );
}
