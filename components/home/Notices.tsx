import Link from 'next/link';
import SectionMarker from '@/components/shared/SectionMarker';
import Container from '@/components/ui/Container';
import { Words } from './SectionHeading';
import { notices } from '@/data/home';

export default function Notices() {
  return (
    <section className="dot-grid page-gutter py-16 md:py-24">
      <Container>
        <SectionMarker letter="I" label="News" />
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-20">
        <div>
          <h2 data-reveal="words" className="display text-5xl"><Words text="Latest notices" /></h2>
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
          <h2 data-reveal="words" className="display text-5xl"><Words text="From the blog" /></h2>
          <div data-reveal="rise" className="mt-6 border border-dashed border-brand/25 bg-shirt p-6">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">Coming soon</p>
            <p className="mt-2 leading-relaxed text-slate-700">
              Articles and school stories are coming soon. Please check back shortly.
            </p>
            <Link
              href="/blog"
              className="tap mt-3 font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
            >
              Visit blog
            </Link>
          </div>
        </div>
        </div>
      </Container>
    </section>
  );
}
