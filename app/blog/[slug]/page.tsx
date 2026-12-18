import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PostCard from '@/components/blog/PostCard';
import { CategoryChip, PostMeta } from '@/components/blog/PostMeta';
import PageSection from '@/components/shared/PageSection';
import Icon from '@/components/ui/Icon';
import { posts, postsByDate } from '@/data/blog';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : { title: 'Article not found' };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  // Same category first, then the newest of the rest
  const others = postsByDate.filter((item) => item !== post);
  const related = [...others.filter((item) => item.category === post.category), ...others.filter((item) => item.category !== post.category)].slice(0, 3);

  return (
    <>
      {/* `page-hero` gives the page the inner-page background, like PageHero */}
      <section className="page-hero bg-brand page-gutter pt-header pb-40 text-white md:pb-48">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-gold">
            <Link href="/" className="tap -mx-1.5 px-1.5">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="tap">Blog</Link>
          </nav>
          <div className="mt-6"><CategoryChip category={post.category} onDark /></div>
          <h1 className="display mt-4 text-[clamp(2.5rem,1.6rem+3.6vw,4.5rem)] leading-[0.95]">{post.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-200">{post.excerpt}</p>
          <PostMeta post={post} className="mt-5 text-shirt" />
        </div>
      </section>

      <div className="page-gutter">
        <div className="mx-auto max-w-5xl">
          <Image
            src={post.image}
            alt={post.alt}
            placeholder="blur"
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="-mt-32 aspect-[16/9] w-full object-cover shadow-xl shadow-brand-deep/20 md:-mt-40"
          />
        </div>
      </div>

      <article className="page-gutter py-12 md:py-16">
        <div className="mx-auto max-w-[44rem]">
          <div className="space-y-5 text-lg leading-relaxed text-slate-800">
            {post.body.map((block) =>
              block.startsWith('## ') ? (
                <h2 key={block} className="display pt-6 text-3xl text-brand md:text-4xl">{block.slice(3)}</h2>
              ) : (
                <p key={block}>{block}</p>
              ),
            )}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-accent">
              <Icon name="arrowRight" className="size-5 rotate-180" />
              All articles
            </Link>
            <Link href="/contact-us" className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-accent">
              Questions? Contact the school
            </Link>
          </div>
        </div>
      </article>

      <div className="border-t border-slate-200 bg-shirt/50 pb-8">
        <PageSection title="More articles">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => <PostCard key={item.slug} post={item} />)}
          </div>
        </PageSection>
      </div>
    </>
  );
}
