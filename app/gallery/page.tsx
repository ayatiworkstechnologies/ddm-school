import type { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';

export const metadata: Metadata = { title: 'Gallery' };

// Replace each placeholder with a next/image from /public/images.
const albums = ['Campus', 'Classrooms', 'Events', 'Sports', 'Arts', 'Celebrations'];

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Gallery" intro="Moments from our campus." />
      <PageSection>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((album) => (
            <figure key={album}>
              <div className="grid aspect-4/3 place-items-center rounded-xl bg-slate-100 text-slate-600">
                Photo placeholder
              </div>
              <figcaption className="mt-3 font-semibold">{album}</figcaption>
            </figure>
          ))}
        </div>
      </PageSection>
    </>
  );
}
