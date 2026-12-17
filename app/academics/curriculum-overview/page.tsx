import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Curriculum Overview' };

export default function CurriculumOverviewPage() {
  return (
    <SamplePage
      title="Curriculum Overview"
      parent={{ label: 'Academics', href: '/academics' }}
      sections={[
        'Primary',
        'Middle school',
        'Secondary',
      ]}
    />
  );
}
