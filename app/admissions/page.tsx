import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Admissions' };

export default function AdmissionsPage() {
  return (
    <SamplePage
      title="Admissions"
      sections={[
        'Admission process',
        'Eligibility',
        'Required documents',
        'Fee structure',
      ]}
    />
  );
}
