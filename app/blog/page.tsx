import type { Metadata } from 'next';
import BlogArchive from '@/components/blog/BlogArchive';
import ScrollReveal from '@/components/home/ScrollReveal';
import PhotoHero from '@/components/shared/PhotoHero';
import Container from '@/components/ui/Container';
import { postsByDate } from '@/data/blog';
import library from '@/public/images/library.jpg';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Short, practical reading for DDM families on studies, parenting, wellbeing and sports.',
};

// The featured article opens the page, then newest first
const ordered = [...postsByDate].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));

export default function BlogPage() {
  return (
    <>
      <PhotoHero
        title="Blog"
        intro="Short, practical reading for DDM families, at school and at home."
        photo={{ src: library, alt: 'Students reading at a long table in front of library shelves' }}
      />

      <section className="page-gutter py-14 md:py-20">
        <Container>
          <h2 data-reveal="title" className="display mb-5 text-5xl text-balance text-brand md:text-6xl">What would you like to read about?</h2>
          <BlogArchive posts={ordered} />
        </Container>
      </section>
      <ScrollReveal />
    </>
  );
}
