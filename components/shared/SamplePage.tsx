import PageHero from './PageHero';
import PageSection from './PageSection';
import type { NavLink } from '@/types';

type Props = { title: string; intro?: string; parent?: NavLink; sections: string[] };

/** Placeholder layout: one heading per section, ready for approved content. */
export default function SamplePage({ title, intro, parent, sections }: Props) {
  return (
    <>
      <PageHero title={title} intro={intro} parent={parent} />
      {sections.map((section) => (
        <PageSection key={section} title={section}>
          <p className="text-slate-600">Sample content. Replace with approved school information.</p>
        </PageSection>
      ))}
    </>
  );
}
