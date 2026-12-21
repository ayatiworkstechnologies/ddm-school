'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { categories, headings } from '@/data/blog';
import type { BlogPost } from '@/types';
import PostCard from './PostCard';
import { PostMeta } from './PostMeta';

const perPage = 9;

/** Every article once: topic tabs, one opening article with its contents, then the rest as a simple list. */
export default function BlogArchive({ posts }: { posts: BlogPost[] }) {
  const [topic, setTopic] = useState('All');
  const [limit, setLimit] = useState(perPage);
  const [changed, setChanged] = useState(false);

  const found = topic === 'All' ? posts : posts.filter((post) => post.category === topic);
  const [lead, ...rest] = found.slice(0, limit);

  return (
    <>
      <div role="group" aria-label="Choose a topic" className="-mx-6 flex gap-5 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:gap-7 sm:px-0">
        {['All', ...categories].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === topic}
            onClick={() => { setTopic(name); setLimit(perPage); setChanged(true); }}
            className={`min-h-12 shrink-0 cursor-pointer border-b-2 text-lg font-semibold transition-colors ${
              name === topic ? 'border-accent text-brand' : 'border-transparent text-slate-600 hover:text-brand'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{found.length} {found.length === 1 ? 'article' : 'articles'}</p>

      <div key={topic} className={changed ? 'intro-rise' : ''}>
        {lead && (
          <article className="group relative mt-8 grid items-center gap-x-14 gap-y-6 lg:grid-cols-2">
            <div data-reveal="photo" className="overflow-hidden">
              <Image
                src={lead.image}
                alt=""
                placeholder="blur"
                sizes="(min-width: 1024px) 600px, 90vw"
                className="aspect-3/2 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
              />
            </div>
            <div>
              <PostMeta post={lead} />
              <h3 className="display mt-3 text-4xl text-balance text-brand sm:text-5xl">
                <Link href={`/blog/${lead.slug}`} className="transition-colors group-hover:text-accent after:absolute after:inset-0">{lead.title}</Link>
              </h3>
              <p className="mt-4 text-xl leading-relaxed">{lead.excerpt}</p>
              <h4 className="mt-6 font-semibold text-brand">In this article</h4>
              <ul className="mt-2 space-y-1.5 text-slate-700">
                {headings(lead).map((heading) => (
                  <li key={heading} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] h-0.5 w-4 shrink-0 bg-accent" />
                    {heading}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <ul data-reveal="cards" className="mt-12 grid gap-x-14 border-b border-slate-300 lg:grid-cols-2">
            {rest.map((post) => <PostCard key={post.slug} post={post} />)}
          </ul>
        )}
      </div>

      {found.length > limit && (
        <button type="button" onClick={() => setLimit(limit + perPage - 1)} className="btn btn-outline mt-10">Show more articles</button>
      )}
    </>
  );
}
