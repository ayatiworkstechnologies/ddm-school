import type { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import Card from '@/components/ui/Card';
import { posts } from '@/data/blog';

export const metadata: Metadata = { title: 'Blog' };

export default function BlogPage() {
  return (
    <>
      <PageHero title="Blog" intro="News and updates from our school." />
      <PageSection title="Latest posts">
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.slug} title={post.title} text={post.excerpt} href={`/blog/${post.slug}`} />
          ))}
        </div>
      </PageSection>
    </>
  );
}
