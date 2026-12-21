import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PostCard from '@/components/blog/PostCard';
import { PostMeta } from '@/components/blog/PostMeta';
import ScrollReveal from '@/components/home/ScrollReveal';
import PhotoHero from '@/components/shared/PhotoHero';
import Container from '@/components/ui/Container';
import { headings, posts, postsByDate } from '@/data/blog';

type Props = { params: Promise<{ slug: string }> };

const textLink =
  'inline-flex min-h-11 items-center font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent';

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-');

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
  const related = [...others.filter((item) => item.category === post.category), ...others.filter((item) => item.category !== post.category)].slice(0, 2);

  return (
    <>
      <PhotoHero
        compact
        title={post.title}
        intro={post.excerpt}
        parent={{ label: 'Blog', href: '/blog' }}
        photo={post.banner ?? { src: post.image, alt: post.alt }}
      >
        <PostMeta post={post} className="mt-5 text-shirt" />
      </PhotoHero>

      <section className="page-gutter py-12 md:py-20">
        <Container className="article-read grid gap-x-14 lg:grid-cols-[17rem_1fr]">
          <nav aria-label="In this article" className="sticky top-40 self-start max-lg:hidden">
            <p className="font-semibold text-brand">In this article</p>
            <div className="relative mt-3 pl-5">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-slate-200" />
              <span aria-hidden="true" className="read-line absolute inset-y-0 left-0 w-0.5 bg-accent" />
              <ul>
                {headings(post).map((heading) => (
                  <li key={heading}>
                    <a href={`#${anchor(heading)}`} className="flex min-h-11 items-center py-1.5 leading-snug text-slate-700 hover:text-accent">{heading}</a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="max-w-[42rem]">
            <article className="text-xl leading-relaxed text-slate-800">
              {post.body.map((block, index) =>
                block.startsWith('## ') ? (
                  <h2 key={block} id={anchor(block.slice(3))} data-reveal="title" className="display pt-10 pb-3 text-4xl text-balance text-brand md:text-5xl">{block.slice(3)}</h2>
                ) : (
                  <p key={block} data-reveal="rise" className={index ? 'mb-4' : 'text-2xl leading-relaxed text-brand'}>{block}</p>
                ),
              )}
            </article>
            <div className="mt-10 flex flex-wrap justify-between gap-x-8 border-t border-slate-300 pt-5">
              <Link href="/blog" className={textLink}>All articles</Link>
              <Link href="/contact-us" className={textLink}>Ask the school a question</Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="page-gutter bg-shirt/50 py-14 md:py-20">
        <Container>
          <h2 data-reveal="title" className="display mb-6 text-5xl text-brand md:text-6xl">Read next</h2>
          <ul data-reveal="cards" className="grid gap-x-14 lg:grid-cols-2">
            {related.map((item) => <PostCard key={item.slug} post={item} />)}
          </ul>
        </Container>
      </section>
      <ScrollReveal />
    </>
  );
}
