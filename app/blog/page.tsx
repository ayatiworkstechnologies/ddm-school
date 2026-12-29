import type { Metadata } from 'next';
import Link from 'next/link';
import ScrollReveal from '@/components/home/ScrollReveal';
import PhotoHero from '@/components/shared/PhotoHero';
import Container from '@/components/ui/Container';
import library from '@/public/images/blog/banner.webp';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Stories, updates and helpful reading for D.D.M Public School families — coming soon.',
};

export default function BlogPage() {
  return (
    <>
      <PhotoHero
        title="Blog"
        intro="Stories, updates and helpful reading for D.D.M Public School families."
        photo={{ src: library, alt: 'Students reading at a long table in front of library shelves' }}
      />

      <section className="page-gutter py-16 md:py-24">
        <Container>
          <div
            data-reveal="rise"
            className="flex flex-col items-start border border-dashed border-brand/25 bg-shirt p-8 sm:p-12 md:p-16"
          >
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">Coming soon</p>
            <h2 className="display mt-3 text-5xl text-balance text-brand md:text-6xl">
              Blog coming soon
            </h2>
            <p className="mt-4 max-w-prose text-xl leading-relaxed text-slate-700">
              We are preparing articles, student stories and helpful updates for DDM families.
              Please check back soon.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/gallery" className="btn btn-primary">Explore gallery</Link>
              <Link href="/contact-us" className="btn btn-outline bg-white">Contact the school</Link>
            </div>
          </div>
        </Container>
      </section>
      <ScrollReveal />
    </>
  );
}
