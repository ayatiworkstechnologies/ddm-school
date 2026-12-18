import type { Metadata } from 'next';
import Image from 'next/image';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import { toppers } from '@/data/toppers';

export const metadata: Metadata = { title: 'School Toppers' };

export default function SchoolToppersPage() {
  return (
    <>
      <PageHero
        title="School Toppers"
        intro="Celebrating students who earned top results in the CBSE Board Examinations."
        parent={{ label: 'About Us', href: '/about-us/about-ddm-school' }}
      />
      <PageSection title="Wall of distinction">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {toppers.map(({ name, score, photo }) => (
            <li key={name}>
              <div className="relative">
                <Image
                  src={photo}
                  alt={name}
                  placeholder="blur"
                  sizes="(min-width: 1280px) 260px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="aspect-square w-full object-cover object-top"
                />
                <p className="display absolute bottom-0 left-0 bg-brand px-3 pt-1.5 pb-1 text-3xl text-gold">
                  {score.toFixed(1)}%
                </p>
              </div>
              <p className="mt-3 text-lg font-semibold leading-snug">{name}</p>
              <p className="text-slate-700">CBSE Board Examination</p>
            </li>
          ))}
        </ul>
      </PageSection>
    </>
  );
}
