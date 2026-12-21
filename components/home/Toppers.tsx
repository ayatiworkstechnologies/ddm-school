import Image from 'next/image';
import Carousel from '@/components/shared/Carousel';
import SectionMarker from '@/components/shared/SectionMarker';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import { toppers } from '@/data/toppers';
import SectionHeading from './SectionHeading';

/** Highest mark first. New toppers added in data/toppers.ts join the slider by themselves. */
const ranked = [...toppers].sort((a, b) => b.score - a.score);

/** CBSE board toppers as a slider of portraits, linking to the full School Toppers page. */
export default function Toppers() {
  return (
    <section className="home-toppers pt-16 pb-16 md:pt-24 md:pb-24">
      <div className="page-gutter">
        <Container>
          <SectionMarker letter="E" label="Board results" />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <SectionHeading>Our school toppers</SectionHeading>
            <div data-reveal="rise" className="max-w-md lg:pb-2">
              <p className="text-lg leading-relaxed text-slate-700">
                {toppers.length} students scored 90% or more in their CBSE Board Examinations.
              </p>
              <ButtonLink href="/about-us/school-toppers" variant="outline" className="mt-5">See all toppers</ButtonLink>
            </div>
          </div>
        </Container>
      </div>
      <div className="mt-10 sm:mt-12">
        <Carousel label="School toppers" reveal="photos">
          {ranked.map(({ name, score, photo }, index) => (
            <li
              key={name}
              style={{ '--i': index } as React.CSSProperties}
              className="group w-[62vw] shrink-0 snap-start sm:w-[15rem] lg:w-[calc((100%-3rem)/4)] wide:w-[calc((100%-4rem)/5)]"
            >
              <div className="topper-photo overflow-hidden">
                <Image
                  src={photo}
                  alt={`Portrait of ${name}`}
                  placeholder="blur"
                  sizes="(min-width: 1440px) 18vw, (min-width: 1024px) 23vw, (min-width: 640px) 15rem, 62vw"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {/* One text node, so the mark can count up from zero */}
              <p data-count className="display mt-4 text-5xl text-brand">{`${score.toFixed(1)}%`}</p>
              {/* The gold line is as long as the mark: 96.2% fills 96.2% of it */}
              <div aria-hidden="true" className="topper-bar mt-3 h-1 bg-brand/10">
                <span className="block h-full bg-gold" style={{ width: `${score}%` }} />
              </div>
              <p className="mt-3 text-lg leading-snug">{name}</p>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
