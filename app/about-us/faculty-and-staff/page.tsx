import type { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import PeopleGrid from '@/components/shared/PeopleGrid';
import { management, teachers } from '@/data/faculty';

export const metadata: Metadata = { title: 'Faculty & Staff' };

export default function FacultyStaffPage() {
  return (
    <>
      <PageHero
        title="Faculty &amp; Staff"
        intro="Qualified, caring teachers who build curiosity, high standards and good character in every student."
        parent={{ label: 'About Us', href: '/about-us/about-ddm-school' }}
      />
      <PageSection title="Leadership">
        <PeopleGrid people={management} />
      </PageSection>
      <PageSection title="Teaching staff">
        <PeopleGrid people={teachers} />
      </PageSection>
      <PageSection title="Support staff">
        <p className="text-slate-600">Sample content. Replace with approved school information.</p>
      </PageSection>
    </>
  );
}
