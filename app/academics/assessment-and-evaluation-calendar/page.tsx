import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Assessment & Evaluation Calendar' };

export default function AssessmentEvaluationCalendarPage() {
  return (
    <SamplePage
      title="Assessment &amp; Evaluation Calendar"
      parent={{ label: 'Academics', href: '/academics' }}
      sections={[
        'Assessment schedule',
        'Evaluation process',
      ]}
    />
  );
}
