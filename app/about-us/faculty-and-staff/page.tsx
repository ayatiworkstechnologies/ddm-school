import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Faculty & Staff' };

export default function FacultyStaffPage() {
  return (
    <SamplePage
      title="Faculty &amp; Staff"
      parent={{ label: 'About Us', href: '/about-us' }}
      sections={[
        'Leadership',
        'Teaching staff',
        'Support staff',
      ]}
    />
  );
}
