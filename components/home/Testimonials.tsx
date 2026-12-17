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
          <SectionMarker letter="F" label="Words of trust" />
          <SectionHeading>What parents and alumni say</SectionHeading>
        </Container>
      </div>
      <div className="mt-10 sm:mt-12">
        <Carousel label="What parents and alumni say" grid="sm:grid sm:gap-4 lg:grid-cols-3" reveal="cards">
          {testimonials.map(({ quote, name, role }) => (
            <li key={name} className="max-sm:w-[82vw] max-sm:shrink-0 max-sm:snap-start">
              <figure className="flex h-full flex-col justify-between gap-8 bg-shirt p-6 md:p-8">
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
