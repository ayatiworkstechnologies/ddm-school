'use client';

import Link from 'next/link';
import { useState } from 'react';
import { helpTopics } from '@/data/contact';
import { site } from '@/lib/site';

const textLink =
  'inline-flex min-h-11 items-center text-lg font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent';

/** "What is it about?": pick a reason, see the answer, who deals with it and the quickest way to reach them. */
export default function ContactHelp() {
  const [chosen, setChosen] = useState(0);
  const [changed, setChanged] = useState(false);
  const topic = helpTopics[chosen];
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(topic.subject)}`;

  return (
    <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[20rem_1fr]">
      <div role="group" aria-label="What is it about?" className="-mx-6 flex gap-6 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:gap-0 lg:border-l lg:border-slate-300">
        {helpTopics.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === chosen}
            onClick={() => { setChosen(index); setChanged(true); }}
            className={`min-h-12 shrink-0 cursor-pointer border-b-2 text-left text-lg font-semibold whitespace-nowrap transition-colors lg:-ml-px lg:border-b-0 lg:border-l-2 lg:py-2.5 lg:pl-5 lg:whitespace-normal ${
              index === chosen ? 'border-accent text-brand' : 'border-transparent text-slate-600 hover:text-brand'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div key={chosen} aria-live="polite" className={`self-start border-t-4 border-brand pt-6 lg:pt-8 ${changed ? 'intro-rise' : ''}`}>
        <h3 className="display text-4xl text-balance text-brand md:text-5xl">{topic.name}</h3>
        <p className="mt-4 max-w-2xl text-xl leading-relaxed">{topic.answer}</p>
        <p className="mt-5 text-slate-700">
          Who answers: <span className="font-semibold text-brand">{topic.desk}</span>
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
          {topic.reach === 'phone' && (
<a href={site.phone.href} className="btn btn-primary">Call {site.phone.label}</a>
          )}
          {topic.reach === 'email' && (
<a href={mail} className="btn btn-primary">Email the school</a>
          )}
          {topic.reach === 'form' && <a href="#message" className="btn btn-primary">Write to us</a>}
          {topic.reach !== 'email' && <a href={mail} className={textLink}>Or send an email</a>}
          {topic.link && <Link href={topic.link.href} className={textLink}>{topic.link.label}</Link>}
        </div>
      </div>
    </div>
  );
}
