import type { ComponentProps } from 'react';
import Link from 'next/link';
import ScrollReveal from '@/components/home/ScrollReveal';
import PhotoHero from '@/components/shared/PhotoHero';
import SectionNav from '@/components/shared/SectionNav';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { legalUpdated, type LegalSection } from '@/data/legal';
import { site } from '@/lib/site';
import type { NavLink } from '@/types';

type Props = {
  title: string;
  intro: string;
  photo: ComponentProps<typeof PhotoHero>['photo'];
  summary: string[];
  sections: LegalSection[];
  /** The other legal page, linked at the end */
  related: NavLink;
};

const link =
  'inline-flex min-h-11 items-center font-semibold text-brand underline decoration-accent decoration-2 underline-offset-4 hover:text-accent';

function SectionLink({ label, href }: NavLink) {
  return href.startsWith('/') ? (
    <Link href={href} className={link}>{label}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener" className={link}>
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Privacy Policy and Terms & Conditions: the short version first, then one plain section per topic. */
export default function LegalPage({ title, intro, photo, summary, sections, related }: Props) {
  return (
    <>
      <PhotoHero title={title} intro={intro} photo={photo} />

      <section className="page-gutter bg-shirt py-14 md:py-20">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 data-reveal="title" className="display text-5xl text-brand md:text-6xl">In short</h2>
            <p className="text-slate-700">Last updated: {legalUpdated}</p>
          </div>
          <ul data-reveal="cards" className="mt-8 grid gap-6 md:grid-cols-3 md:gap-10">
            {summary.map((item) => (
              <li key={item} className="flex gap-4 text-xl leading-snug font-semibold text-balance text-brand">
                <Icon name="check" className="mt-0.5 size-6 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <SectionNav links={[...sections.map(({ id, label }) => ({ id, label })), { id: 'contact', label: 'Contact' }]} />

      <div className="page-gutter pb-16 md:pb-24">
        <Container>
          {sections.map(({ id, title: heading, text, points, note, rows, link: more }) => (
            <section
              key={id}
              id={id}
              className="scroll-mt-20 grid gap-5 border-b border-slate-200 py-12 md:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16"
            >
              <h2 data-reveal="title" className="display text-4xl text-balance text-brand md:text-5xl">{heading}</h2>
              <div data-reveal="rise" className="max-w-2xl space-y-5 text-lg leading-relaxed text-slate-800">
                {text && <p>{text}</p>}
                {points && (
                  <ul className="space-y-3">
                    {points.map((point) => (
                      <li key={point} className="flex gap-4 before:mt-3 before:size-2 before:shrink-0 before:bg-accent">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
                {note && <p>{note}</p>}
                {rows && (
                  <dl className="space-y-6">
                    {rows.map(({ name, text: detail }) => (
                      <div key={name} className="border-l-4 border-gold pl-5">
                        <dt className="text-xl font-semibold text-brand">{name}</dt>
                        <dd className="mt-1">{detail}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {more && <SectionLink {...more} />}
              </div>
            </section>
          ))}

          <section id="contact" className="scroll-mt-20 pt-12 md:pt-16">
            <div data-reveal="rise" className="grid gap-8 bg-brand p-6 text-white sm:p-10 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:p-14">
              <h2 className="display text-4xl md:text-5xl">Questions? Ask us</h2>
              <div className="text-lg">
                <p className="text-shirt">Write to the school office, or call during office hours ({site.hours}).</p>
                <p className="mt-4 flex flex-wrap gap-x-10 gap-y-1 font-semibold">
                  <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center break-all hover:text-gold">{site.email}</a>
                  <a href={site.phone.href} className="inline-flex min-h-11 items-center hover:text-gold">{site.phone.label}</a>
                </p>
                <p className="mt-2 text-shirt">{site.address}</p>
              </div>
            </div>
            <p className="mt-6 text-lg text-slate-700">
              Also read our <Link href={related.href} className={link}>{related.label}</Link>
            </p>
          </section>
        </Container>
      </div>
      <ScrollReveal />
    </>
  );
}
