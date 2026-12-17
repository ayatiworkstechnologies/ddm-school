import type { Metadata } from 'next';
import SamplePage from '@/components/shared/SamplePage';

export const metadata: Metadata = { title: 'Terms and Conditions' };

export default function TermsAndConditionsPage() {
  return (
    <SamplePage
      title="Terms and Conditions"
      sections={[
        'Use of this website',
        'Content ownership',
        'Contact',
      ]}
    />
  );
}
