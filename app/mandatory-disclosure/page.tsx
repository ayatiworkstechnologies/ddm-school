import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Public Mandatory Disclosure' };

export default function PublicMandatoryDisclosurePage() {
  return (
    <SamplePage
      title="Public Mandatory Disclosure"
      sections={[
        'General information',
        'Documents and information',
        'Results and academics',
        'Staff',
        'School infrastructure',
      ]}
    />
  );
}
