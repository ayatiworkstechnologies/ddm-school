import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'School Toppers' };

export default function SchoolToppersPage() {
  return (
    <SamplePage
      title="School Toppers"
      parent={{ label: 'About Us', href: '/about-us' }}
      sections={[
        'Class X',
        'Class XII',
      ]}
    />
  );
}
