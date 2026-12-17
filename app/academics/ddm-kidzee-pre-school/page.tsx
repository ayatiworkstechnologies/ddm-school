import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'DDM Kidzee Pre-School' };

export default function DDMKidzeePreSchoolPage() {
  return (
    <SamplePage
      title="DDM Kidzee Pre-School"
      parent={{ label: 'Academics', href: '/academics' }}
      sections={[
        'Programmes',
        'Daily routine',
        'Admissions',
      ]}
    />
  );
}
