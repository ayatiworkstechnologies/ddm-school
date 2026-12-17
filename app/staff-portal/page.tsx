import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Staff Portal' };

export default function StaffPortalPage() {
  return (
    <SamplePage
      title="Staff Portal"
      intro="Portal integration pending: the school must provide its existing login URL."
      sections={[
        'Portal login',
      ]}
    />
  );
}
