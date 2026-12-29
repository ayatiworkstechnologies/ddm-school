import type { Metadata } from 'next';
import LegalPage from '@/components/shared/LegalPage';
import { privacySections, privacySummary } from '@/data/legal';
import building from '@/public/images/home/about-school.webp';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What happens to the details you share with D.D.M Public School, Korba, through this website.',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="What happens to the details you share with us through this website, in plain words."
      photo={{ src: building, alt: 'The D.D.M Public School building in Korba', position: 'object-[52%_40%]' }}
      summary={privacySummary}
      sections={privacySections}
      related={{ label: 'Terms & Conditions', href: '/terms-and-conditions' }}
    />
  );
}
