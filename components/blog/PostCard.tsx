import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/types';
import { CategoryChip, PostMeta } from './PostMeta';

/** Article card: photo, category, title, summary and date. The whole card is the link. */
export default function PostCard({ post, className = '' }: { post: BlogPost; className?: string }) {
  return (
    <article className={`group relative flex flex-col border border-slate-200 bg-white transition-colors hover:border-brand ${className}`}>
      <div className="overflow-hidden">
        <Image
          src={post.image}
          alt=""
          placeholder="blur"
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 90vw"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div><CategoryChip category={post.category} /></div>
        <h3 className="mt-4 text-xl font-semibold leading-snug text-brand">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-slate-700">{post.excerpt}</p>
        <PostMeta post={post} className="mt-5 text-slate-600" />
      </div>
    </article>
  );
}
