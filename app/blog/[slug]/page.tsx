import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import { posts } from '@/data/blog';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: posts.find((post) => post.slug === slug)?.title ?? 'Post not found' };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero title={post.title} intro={post.excerpt} parent={{ label: 'Blog', href: '/blog' }} />
      <PageSection>
        {post.body.map((paragraph) => <p key={paragraph} className="max-w-3xl">{paragraph}</p>)}
      </PageSection>
    </>
  );
}
