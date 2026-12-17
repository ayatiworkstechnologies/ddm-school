import Link from 'next/link';
import Carousel from '@/components/shared/Carousel';
import SectionMarker from '@/components/shared/SectionMarker';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { programs } from '@/data/home';
import SectionHeading from './SectionHeading';

const colours = ['bg-accent text-white', 'bg-brand text-white', 'bg-shirt text-brand'];

export default function Programs() {
  return (
    <section className="dot-grid pb-16 md:pb-24">
      <div className="page-gutter">
        <Container>
          <SectionMarker letter="C" label="Structured learning" />
          <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <SectionHeading>Academic programs we offer</SectionHeading>
            <div data-reveal="rise" className="max-w-prose leading-relaxed">
              <p>
                From foundation stages to CBSE Senior Secondary, we provide comprehensive learning pathways tailored to each
                child’s development.
              </p>
              <ButtonLink href="/academics" variant="outline" className="mt-6 bg-white">See all academics</ButtonLink>
            </div>
          </div>
        </Container>
      </div>
      <Carousel label="Academic programs">
        {programs.map(({ stage, classes, title, text, feature, href }, index) => (
          <li
            key={classes}
            className={`flex min-h-[31rem] w-[82vw] shrink-0 snap-start flex-col justify-between p-6 sm:w-[30rem] md:p-8 lg:w-[calc((100%-1rem)/2)] wide:w-[calc((100%-2rem)/3)] ${colours[index % colours.length]}`}
          >
            <div>
              <p className="font-semibold">{stage}</p>
              <p className="display mt-2 whitespace-nowrap text-[min(3.75rem,16vw)] sm:text-7xl md:text-8xl wide:text-7xl min-[100rem]:text-8xl">{classes}</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">{title}</h3>
              <p className="mt-2 max-w-prose leading-relaxed">{text}</p>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-current/30 pt-4">
                <p className="flex items-center gap-2 font-semibold">
                  <Icon name="check" className="size-5" />
                  {feature}
                </p>
                <Link
                  href={href}
                  aria-label={`More about ${title}`}
                  className="grid size-11 place-items-center bg-gold text-brand hover:bg-white"
                >
                  <Icon name="arrowRight" className="size-5" />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </Carousel>
    </section>
  );
}
