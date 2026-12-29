import type { Metadata } from 'next';
import LegalPage from '@/components/shared/LegalPage';
import { termsSections, termsSummary } from '@/data/legal';
import library from '@/public/images/home/library.webp';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'The terms for using the D.D.M Public School, Korba, website and the information on it.',
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="The simple rules for using this website and the information on it."
      photo={{ src: library, alt: 'Senior students reading at a long table in the school library', position: 'object-top' }}
      summary={termsSummary}
      sections={termsSections}
      related={{ label: 'Privacy Policy', href: '/privacy-policy' }}
    />
  );
}
