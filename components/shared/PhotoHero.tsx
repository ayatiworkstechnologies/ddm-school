import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import type { NavLink } from '@/types';

type Props = {
  title: string;
  intro: string;
  photo: { src: StaticImageData; alt: string; /** Tailwind object-position class: which part stays in view when cropped */ position?: string };
  parent?: NavLink;
  /** Smaller title, for long titles such as an article's */
  compact?: boolean;
  /** Shown under the intro, e.g. an article's date */
  children?: React.ReactNode;
};

/** Inner-page banner with a full-width photo behind the title. PageHero is the plain navy version. */
export default function PhotoHero({ title, intro, photo, parent, compact, children }: Props) {
  return (
    <section className="page-hero page-gutter pt-header relative isolate flex min-h-[38rem] flex-col justify-end overflow-hidden bg-brand-deep pb-12 text-white lg:min-h-[46rem] lg:pb-16">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className={`photo-settle -z-20 object-cover ${photo.position ?? ''}`}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-brand-deep via-brand-deep/55 via-35% to-transparent to-75%" />
      <Container className="intro-rise w-full">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-gold">
          <Link href="/" className="tap -mx-1.5 px-1.5">Home</Link>
          {parent && (
            <>
              <span aria-hidden="true">/</span>
              <Link href={parent.href} className="tap">{parent.label}</Link>
            </>
          )}
        </nav>
        <h1 className={`display mt-4 ${compact ? 'max-w-4xl text-[clamp(2.75rem,1.4rem+5vw,5.5rem)] leading-[0.95] text-balance' : 'text-[clamp(3.5rem,1.2rem+11vw,8rem)]'}`}>
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-xl leading-relaxed">{intro}</p>
        {children}
      </Container>
    </section>
  );
}
