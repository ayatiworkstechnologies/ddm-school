import Link from 'next/link';
import Container from '@/components/ui/Container';
import type { NavLink } from '@/types';

type Props = { title: string; intro?: string; parent?: NavLink };

export default function PageHero({ title, intro, parent }: Props) {
  return (
    <section className="page-hero bg-brand page-gutter pt-header pb-16 text-white">
      <Container className="page-intro">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-gold">
          <Link href="/" className="tap -mx-1.5 px-1.5">Home</Link>
          {parent && (
            <>
              <span aria-hidden="true">/</span>
              <Link href={parent.href} className="tap">{parent.label}</Link>
            </>
          )}
        </nav>
        <h1 className="display mt-5 text-[clamp(3rem,1.2rem+11vw,6rem)]">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-slate-200">{intro}</p>}
      </Container>
    </section>
  );
}
