import { formatDate, readingMinutes } from '@/data/blog';
import type { BlogPost } from '@/types';

/** "Academics | 10 Dec 2026 | 2 min read" */
export function PostMeta({ post, className = 'text-slate-600' }: { post: BlogPost; className?: string }) {
  const dot = <span aria-hidden="true" className="size-1 bg-accent" />;
  return (
    <p className={`flex flex-wrap items-center gap-x-2.5 ${className}`}>
      <span className="font-semibold">{post.category}</span>
      {dot}
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      {dot}
      <span>{readingMinutes(post)} min read</span>
    </p>
  );
}
