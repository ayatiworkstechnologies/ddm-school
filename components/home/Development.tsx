import Image, { type StaticImageData } from 'next/image';
import Carousel from '@/components/shared/Carousel';
import SectionMarker from '@/components/shared/SectionMarker';
import Container from '@/components/ui/Container';
import assembly from '@/public/images/home/spiritual-moral.webp';
import houses from '@/public/images/home/social.webp';
import pledge from '@/public/images/home/emotional.webp';
import lab from '@/public/images/home/cognitive.webp';
import sports from '@/public/images/home/physical.webp';
import { BrochureButton } from './BrochurePopup';
import SectionHeading from './SectionHeading';

type Area = { title: string; text: string; image: StaticImageData; alt: string; position?: string };

// The first two are shown larger, so they need high-resolution photos.
const areas: Area[] = [
  {
    title: 'Cognitive',
    text: 'Teaching builds deep understanding rather than rote learning, with hands-on work in computer, physics, chemistry and biology labs.',
    image: lab,
    alt: 'A DDM student working on a presentation at a desktop computer in the lab',
    position: 'object-[40%_30%]',
  },
  {
    title: 'Emotional',
    text: 'Individual attention and mindfulness activities help children build confidence and emotional resilience.',
    image: pledge,
    alt: 'Young DDM students practicing outdoor mindfulness exercises with their teacher',
    position: 'object-[55%_35%]',
  },
  {
    title: 'Physical',
    text: 'Grounds for cricket, football, basketball, yoga and athletics, supervised by physical education coaches.',
    image: sports,
    alt: 'A DDM student in cricket whites jumping over agility hurdles on the school ground',
    position: 'object-[50%_25%]',
  },
  {
    title: 'Social',
    text: 'Scout & Guide, drama, debate and school events teach students to work together and lead with empathy.',
    image: houses,
    alt: 'DDM students smiling together while presenting a gift to a teacher during a school event',
    position: 'object-[50%_25%]',
  },
  {
    title: 'Spiritual and moral',
    text: 'Moral values, yoga, cultural heritage and civic responsibility are part of the daily routine, guided by integrity and compassion.',
    image: assembly,
    alt: 'Senior DDM students practicing pranayama outdoors on the campus lawn',
    position: 'object-[50%_25%]',
  },
];

/** Five areas of a child's growth, each with a photo. A slider on phones, a grid from tablets up. */
export default function Development() {
  return (
    <section className="dot-grid pb-16 md:pb-24">
      <div className="page-gutter">
        <Container>
          <SectionMarker letter="B" label="Whole-child development" />
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
            <SectionHeading>Growing in every way</SectionHeading>
            <div data-reveal="rise" className="max-w-prose leading-relaxed">
              <p>
                We combine academic rigour with co-curricular opportunities, nurturing creativity, ethical integrity,
                scientific curiosity and leadership in every child.
              </p>
              <BrochureButton className="mt-6" />
            </div>
          </div>
        </Container>
      </div>
      <div className="mt-10 sm:mt-14">
        <Carousel label="Whole-child development" grid="sm:grid sm:grid-cols-2 sm:gap-3 lg:grid-cols-6 lg:gap-5">
          {areas.map(({ title, text, image, alt, position = '' }, index) => (
            <li
              key={title}
              className={`relative flex min-h-[30rem] items-end max-sm:w-[82vw] max-sm:shrink-0 max-sm:snap-start short:min-h-80 p-3 md:p-5 ${
                index < 2 ? 'lg:col-span-3 lg:min-h-[34rem]' : 'sm:last:col-span-2 lg:col-span-2'
              }`}
            >
              <Image
                src={image}
                alt={alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 820px, 720px"
                className={`object-cover ${position}`}
              />
              <div className="glass relative w-full p-4 md:p-5">
                <h3 className="display text-4xl text-gold">{title}</h3>
                <p className="mt-2 max-w-prose leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
