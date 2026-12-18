import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import BlogArchive from '@/components/blog/BlogArchive';
import PostCard from '@/components/blog/PostCard';
import { CategoryChip, PostMeta } from '@/components/blog/PostMeta';
import Carousel from '@/components/shared/Carousel';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import Container from '@/components/ui/Container';
import { postsByDate } from '@/data/blog';

export const metadata: Metadata = { title: 'Blog' };

export default function BlogPage() {
  const featured = postsByDate.find((post) => post.featured) ?? postsByDate[0];
  const latest = postsByDate.filter((post) => post !== featured).slice(0, 4);
  const forParents = postsByDate.filter((post) => post.category === 'Parenting');

  return (
    <>
      <PageHero title="Blog" intro="Advice, ideas and stories for DDM families, from exam preparation to everyday wellbeing." />

      <section className="page-gutter py-12">
        <Container className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-12">
          <article className="group relative overflow-hidden bg-brand">
            <Image
              src={featured.image}
              alt=""
              placeholder="blur"
              priority
              sizes="(min-width: 1024px) 760px, 100vw"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[30rem]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-deep via-brand-deep/85 to-transparent p-6 pt-24 text-white sm:p-8 sm:pt-32">
              <CategoryChip category={featured.category} onDark />
              <h2 className="mt-4 max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">
                <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-gold group-hover:underline-offset-4">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-xl text-shirt max-sm:hidden">{featured.excerpt}</p>
              <PostMeta post={featured} className="mt-4 text-shirt" />
            </div>
          </article>

          <div>
            <h2 className="display text-4xl text-brand">Latest posts</h2>
            <ul className="mt-4 divide-y divide-slate-200">
              {latest.map((post) => (
                <li key={post.slug} className="group relative flex gap-4 py-4">
                  <Image src={post.image} alt="" sizes="112px" className="aspect-[4/3] w-24 shrink-0 object-cover sm:w-28" />
                  <div className="min-w-0">
                    <h3 className="font-semibold leading-snug text-brand">
                      <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
                        {post.title}
                      </Link>
                    </h3>
                    <PostMeta post={post} className="mt-1.5 text-slate-600" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-y border-slate-200 bg-shirt/50 py-12">
        <div className="page-gutter">
          <Container>
            <h2 className="display text-4xl text-brand md:text-5xl">For parents</h2>
            <p className="mt-2 max-w-2xl text-slate-700">Practical tips for supporting your child at home and at school.</p>
          </Container>
        </div>
        <div className="mt-8">
          <Carousel label="Articles for parents">
            {forParents.map((post) => (
              <li key={post.slug} className="flex w-[82vw] shrink-0 snap-start sm:w-[22rem] lg:w-[calc((100%-2rem)/3)]">
                <PostCard post={post} className="w-full" />
              </li>
            ))}
          </Carousel>
        </div>
      </section>

      <PageSection title="All articles">
        <BlogArchive posts={postsByDate} />
      </PageSection>
      <div className="pb-8" />
    </>
  );
}
