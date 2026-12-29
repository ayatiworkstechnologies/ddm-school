'use client';

import Link from 'next/link';
import { useState } from 'react';
import ArrowButton from '@/components/ui/ArrowButton';
import ButtonLink from '@/components/ui/ButtonLink';
import { notices } from '@/data/home';

/** Glass panel on the banner that steps through the latest notices. */
export default function NoticePanel() {
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((index + by + notices.length) % notices.length);
  const { text, href, isNew } = notices[index];

  return (
    <div className="w-full sm:w-80 short:w-72 short:shrink-0">
      <div className="glass flex min-h-36 flex-col p-5 short:min-h-32 short:p-4" aria-live="polite">
        <p className="flex items-center justify-between gap-2 text-sm text-shirt">
          <span className="flex items-center gap-2">
            Latest notices
            {isNew && <span className="bg-gold px-2 py-0.5 text-xs font-semibold text-brand uppercase">New</span>}
          </span>
          <span>{index + 1} of {notices.length}</span>
        </p>
        <p className="mt-3 text-xl leading-snug short:mt-2 short:text-lg">
          {href ? <Link href={href} className="underline-offset-4 hover:underline">{text}</Link> : text}
        </p>
      </div>
      <div className="mt-2 flex gap-2">
        <ArrowButton direction="left" label="Previous notice" onClick={() => step(-1)} />
        <ArrowButton direction="right" label="Next notice" onClick={() => step(1)} />
        <ButtonLink href="/admissions" className="grow">Apply Now</ButtonLink>
      </div>
    </div>
  );
}
