import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/types';
import { PostMeta } from './PostMeta';

/** One article in a list: small photo, title, summary and date under a thin line. The whole row is the link. */
export default function PostCard({ post }: { post: BlogPost }) {
  return (
    <li className="group relative flex gap-5 border-t border-slate-300 py-6 sm:gap-6">
      <div className="w-24 shrink-0 self-start overflow-hidden sm:w-40">
        <Image
          src={post.image}
          alt=""
          placeholder="blur"
          sizes="(min-width: 640px) 160px, 96px"
          className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transform-none sm:aspect-4/3"
        />
      </div>
      <div className="min-w-0">
        <h3 className="text-xl leading-snug font-semibold text-balance text-brand">
          <Link href={`/blog/${post.slug}`} className="decoration-accent decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-slate-700 max-sm:hidden">{post.excerpt}</p>
        <PostMeta post={post} className="mt-2 text-sm text-slate-600 max-sm:[&>:nth-child(n+4)]:hidden" />
      </div>
    </li>
  );
}
