import type { Metadata } from 'next';
import Image from 'next/image';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import building from '@/public/images/school-building.jpg';

export const metadata: Metadata = { title: 'About DDM School' };

const principles = [
  {
    title: 'Our vision',
    text: 'To help learners achieve intellectual distinction, emotional resilience and responsible global citizenship, ready to contribute to a changing world.',
  },
  {
    title: 'Our mission',
    text: 'To combine academic rigor with co-curricular opportunities, nurturing creativity, ethical integrity, scientific curiosity and leadership in a safe environment.',
  },
  {
    title: 'Our values',
    text: 'Integrity, inclusivity, excellence and compassion. We teach students to respect diversity, stand for truth and lead with empathy.',
  },
];

export default function AboutDDMSchoolPage() {
  return (
    <>
      <PageHero title="About DDM School" parent={{ label: 'About Us', href: '/about-us' }} />
      <PageSection title="Our story">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-prose space-y-4 text-lg leading-relaxed">
            <p>
              D.D.M Public School was established in memory of Late Shri Dau Dayal Mohta, a philanthropist committed to
              education in Chhattisgarh.
            </p>
            <p>
              The school opened in 2001 under the guidance of its Founder Body. Their aim was to bring English-medium
              education of a high standard to the industrial city of Korba.
            </p>
            <p>
              Over the past two decades it has grown into a school for children from Nursery to Class XII, with academic
              labs, sports facilities and a dedicated faculty. It is affiliated with CBSE, New Delhi (affiliation number
              3330063).
            </p>
          </div>
          <Image
            src={building}
            alt="Front of the D.D.M Public School building in Korba, with a palm-lined driveway leading to the entrance"
            placeholder="blur"
            sizes="(min-width: 1024px) 700px, 100vw"
            className="w-full"
          />
        </div>
      </PageSection>
      <PageSection title="Vision, mission and values">
        <dl className="divide-y divide-brand/25 border-y border-brand/25">
          {principles.map(({ title, text }) => (
            <div key={title} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr] md:py-8">
              <dt className="display text-4xl text-brand">{title}</dt>
              <dd className="max-w-prose text-lg leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
      </PageSection>
      <PageSection title="Principal’s message">
        <p className="text-slate-600">Sample content. Replace with approved school information.</p>
      </PageSection>
    </>
  );
}
