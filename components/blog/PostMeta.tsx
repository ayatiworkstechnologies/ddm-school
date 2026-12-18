import { formatDate } from '@/data/blog';
import type { BlogPost } from '@/types';

/** Category label, with a small red square, in the site's chip style. */
export function CategoryChip({ category, onDark = false }: { category: BlogPost['category']; onDark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-2.5 py-1 text-sm font-semibold ${onDark ? 'bg-gold text-brand' : 'bg-shirt text-brand'}`}
    >
      <span aria-hidden="true" className="size-2 bg-accent" />
      {category}
    </span>
  );
}

/** "10 Dec 2026 · 6 min read" */
export function PostMeta({ post, className = 'text-slate-600' }: { post: BlogPost; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-sm ${className}`}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true" className="size-1 bg-current opacity-60" />
      <span>{post.readMinutes} min read</span>
    </p>
  );
}
