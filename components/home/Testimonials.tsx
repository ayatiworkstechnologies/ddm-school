import Carousel from '@/components/shared/Carousel';
import SectionMarker from '@/components/shared/SectionMarker';
import Container from '@/components/ui/Container';
import { testimonials } from '@/data/home';
import SectionHeading from './SectionHeading';

/** A slider on phones, a grid from tablets up. */
export default function Testimonials() {
  return (
    <section className="dot-grid pb-16 md:pb-24">
      <div className="page-gutter">
        <Container>
          <SectionMarker letter="G" label="Words of trust" />
          <SectionHeading>What parents and alumni say</SectionHeading>
        </Container>
      </div>
      <div className="mt-10 sm:mt-12">
        <Carousel label="What parents and alumni say" reveal="cards">
          {testimonials.map(({ quote, name, role }) => (
            <li key={name} className="flex w-[82vw] shrink-0 snap-start sm:w-[26rem] lg:w-[calc((100%-1rem)/2)] wide:w-[calc((100%-2rem)/3)]">
              <figure className="flex h-full w-full flex-col justify-between gap-8 bg-shirt p-6 md:p-8">
                <blockquote className="text-xl leading-relaxed">“{quote}”</blockquote>
                <figcaption>
                  <span className="display block text-3xl text-brand">{name}</span>
                  <span className="text-slate-700">{role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
