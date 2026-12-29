import Image, { type StaticImageData } from 'next/image';
import Carousel from '@/components/shared/Carousel';
import SectionMarker from '@/components/shared/SectionMarker';
import Container from '@/components/ui/Container';
import assembly from '@/public/images/assembly.jpg';
import houses from '@/public/images/house-teams.jpg';
import pledge from '@/public/images/pledge.jpg';
import lab from '@/public/images/science-lab.jpg';
import sports from '@/public/images/sports.jpg';
import { BrochureButton } from './BrochurePopup';
import SectionHeading from './SectionHeading';

type Area = { title: string; text: string; image: StaticImageData; alt: string; position?: string };

// The first two are shown larger, so they need high-resolution photos.
const areas: Area[] = [
  {
    title: 'Cognitive',
    text: 'Students question, test and work things out for themselves in physics, chemistry and biology labs.',
    image: lab,
    alt: 'Senior students measuring liquids together at a chemistry lab bench',
  },
  {
    title: 'Emotional',
    text: 'We help children grow in confidence, handle setbacks and believe in what they can do.',
    image: pledge,
    alt: 'A student in school uniform holds out an arm and looks ahead under a blue sky',
    position: 'object-[60%_40%]',
  },
  {
    title: 'Physical',
    text: 'Cricket, football, basketball, athletics and yoga build fitness, stamina and sportsmanship.',
    image: sports,
    alt: 'A student in mid-throw on the school ground while classmates watch',
    position: 'object-[70%_50%]',
  },
  {
    title: 'Social',
    text: 'In house teams, students learn to listen, share responsibility and cheer for one another.',
    image: houses,
    alt: 'Students seated in their house teams behind Sparklers, Masters and Block Buster house banners',
  },
  {
    title: 'Spiritual and moral',
    text: 'Daily prayer and reflection sit alongside our values of integrity, compassion and respect.',
    image: assembly,
    alt: 'Students with folded hands and closed eyes at morning assembly',
    position: 'object-[50%_35%]',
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
                Marks are one part of growing up. School life at D.D.M also builds healthy bodies, steady minds, good
                friendships and strong character.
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
