import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPolicyPage() {
  return (
    <SamplePage
      title="Privacy Policy"
      sections={[
        'Information we collect',
        'How we use information',
        'Contact',
      ]}
    />
  );
}
