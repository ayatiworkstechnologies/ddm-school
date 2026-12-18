'use client';

import { useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { categories } from '@/data/blog';
import type { BlogPost } from '@/types';
import PostCard from './PostCard';

const perPage = 6;

/** Every article, newest first, with a category filter and page numbers. */
export default function BlogArchive({ posts }: { posts: BlogPost[] }) {
  const [category, setCategory] = useState<string>('All');
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);

  const shown = category === 'All' ? posts : posts.filter((post) => post.category === category);
  const pages = Math.max(1, Math.ceil(shown.length / perPage));
  const visible = shown.slice((page - 1) * perPage, page * perPage);

  const goTo = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ block: 'start' });
  };

  const arrow = 'grid size-11 place-items-center border border-brand/30 text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white disabled:pointer-events-none disabled:opacity-30';

  return (
    <div ref={top} className="scroll-mt-40">
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {['All', ...categories].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => { setCategory(name); setPage(1); }}
            className={`border px-4 py-2 text-sm font-medium transition-colors ${
              category === name ? 'border-brand bg-brand text-white' : 'border-brand/20 bg-shirt text-brand hover:border-brand'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} articles, page {page} of {pages}
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((post) => <PostCard key={post.slug} post={post} />)}
      </div>

      {pages > 1 && (
        <nav aria-label="Article pages" className="mt-12 flex items-center justify-between gap-4 border-t border-slate-200 pt-8">
          <button type="button" onClick={() => goTo(page - 1)} disabled={page === 1} className={arrow} aria-label="Previous page">
            <Icon name="arrowRight" className="size-5 rotate-180" />
          </button>
          <ol className="flex gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <button
                  type="button"
                  onClick={() => goTo(n)}
                  aria-current={n === page ? 'page' : undefined}
                  aria-label={`Page ${n}`}
                  className={`grid size-11 place-items-center text-sm font-semibold transition-colors ${
                    n === page ? 'bg-brand text-white' : 'text-brand hover:bg-shirt'
                  }`}
                >
                  {n}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => goTo(page + 1)} disabled={page === pages} className={arrow} aria-label="Next page">
            <Icon name="arrowRight" className="size-5" />
          </button>
        </nav>
      )}
    </div>
  );
}
