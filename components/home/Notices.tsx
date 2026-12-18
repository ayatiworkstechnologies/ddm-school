import Link from 'next/link';
import SectionMarker from '@/components/shared/SectionMarker';
import Container from '@/components/ui/Container';
import { postsByDate } from '@/data/blog';
import { notices } from '@/data/home';

export default function Notices() {
  return (
    <section className="dot-grid page-gutter py-16 md:py-24">
      <Container>
        <SectionMarker letter="H" label="News" />
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-20">
        <div>
          <h2 data-reveal="title" className="display text-5xl">Latest notices</h2>
          <ul data-reveal="cards" className="mt-4 divide-y divide-brand/20">
            {notices.map(({ text, href, isNew }) => (
              <li key={text} className="flex items-baseline justify-between gap-4 py-4 text-lg leading-snug">
                {href ? <Link href={href} className="-my-2.5 py-2.5 underline-offset-4 hover:underline">{text}</Link> : <span>{text}</span>}
                {isNew && <span className="shrink-0 bg-accent px-2 text-sm font-semibold text-white">New</span>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 data-reveal="title" className="display text-5xl">From the blog</h2>
          <ul data-reveal="cards" className="mt-4 space-y-5 pt-4">
            {postsByDate.slice(0, 3).map(({ slug, title }) => (
              <li key={slug}>
                <Link href={`/blog/${slug}`} className="-my-3 block py-3 leading-snug text-brand underline decoration-slate-300 underline-offset-4 hover:decoration-accent">
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </Container>
    </section>
  );
}
