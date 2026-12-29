import type { Metadata } from 'next';
import ScrollReveal from '@/components/home/ScrollReveal';
import PhotoAlbum from '@/components/shared/PhotoAlbum';
import PhotoHero from '@/components/shared/PhotoHero';
import SchoolTour from '@/components/shared/SchoolTour';
import VideoGallery from '@/components/shared/VideoGallery';
import Container from '@/components/ui/Container';
import { site } from '@/lib/site';
import assembly from '@/public/images/home/spiritual-moral.webp';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'School tour and photos of classes, events and celebrations at D.D.M Public School, Korba.',
};

const shareLink = `mailto:${site.email}?subject=${encodeURIComponent('Photos for the school gallery')}`;

export default function GalleryPage() {
  return (
    <>
      <PhotoHero
        title="Gallery"
        intro="Our classes, events and proud moments, in one school album."
        photo={{
          src: assembly,
          alt: 'Students with folded hands and closed eyes at morning assembly',
          position: 'object-[48%_25%] lg:object-[50%_28%]',
        }}
      />

      <section id="album" className="page-gutter bg-shirt py-14 md:py-20">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <div>
              <h2 data-reveal="title" className="display text-5xl text-balance text-brand md:text-6xl">The DDM album</h2>
              <p data-reveal="rise" className="mt-2 text-xl">Browse by category and event, turn the pages, and tap any photo to see it large.</p>
            </div>
            <SchoolTour openAt="album" />
          </div>
          <PhotoAlbum />
        </Container>
      </section>

      <section id="videos" className="page-gutter py-14 md:py-20">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <div>
              <h2 data-reveal="title" className="display text-5xl text-balance text-brand md:text-6xl">Video gallery</h2>
              <p data-reveal="rise" className="mt-2 text-xl">Watch highlights from our sports meets, celebrations and campus activities.</p>
            </div>
            <a
              href="#album"
              className="tap font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
            >
              Back to photo album
            </a>
          </div>
          <VideoGallery />
        </Container>
      </section>

      <section className="page-gutter bg-shirt py-14 md:py-20">
        <Container>
          <h2 data-reveal="title" className="display text-4xl text-brand md:text-5xl">Have a photo that belongs here?</h2>
          <p data-reveal="rise" className="mt-3 max-w-prose text-xl leading-relaxed">
            Parents and former students can{' '}
            <a href={shareLink} className="font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
              email it to the school office
            </a>
            . Please tell us the event and the year, and make sure the people in it are happy to be shown.
          </p>
        </Container>
      </section>
      <ScrollReveal />
    </>
  );
}
