import Image from 'next/image';
import Link from 'next/link';
import SectionMarker from '@/components/shared/SectionMarker';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { highlights, stats } from '@/data/home';
import library from '@/public/images/home/library.webp';
import building from '@/public/images/home/about-school.webp';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section className="dot-grid page-gutter py-16 md:py-24">
      <Container>
        <SectionMarker letter="A" label="About" />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeading>A legacy of academic excellence</SectionHeading>
          <div data-reveal="cards" className="grid gap-6 leading-relaxed sm:grid-cols-2 sm:gap-8 lg:max-xl:grid-cols-1 lg:max-xl:gap-4">
            <p>
              D.D.M Public School opened in 2001 in memory of Late Shri Dau Dayal Mohta, a philanthropist committed to
              education in Chhattisgarh. Its founders set out to bring English-medium education of a high standard to the
              industrial city of Korba.
            </p>
            <div>
              <p>
                Today we are affiliated with CBSE, New Delhi, and teach children from Nursery to Class XII. Good teaching,
                strong values and activities beyond the classroom help every child thrive academically and personally.
              </p>
              <ButtonLink href="/academics/curriculum-overview" variant="outline" className="mt-6 bg-white">
                Explore our curriculum
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-14">
          <div data-reveal="photo" className="relative aspect-4/5 sm:aspect-4/3 lg:aspect-auto lg:min-h-[46rem]">
            <Image
              src={building}
              alt="Front of the D.D.M Public School building in Korba, with a palm-lined driveway leading to the entrance"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 1100px, 150vw"
              className="object-cover object-[52%_50%]"
            />
            <div className="absolute inset-x-3 bottom-3 flex gap-2 md:inset-x-5 md:bottom-5">
              {stats.slice(0, 2).map(({ value, label }) => (
                <p key={label} className="glass grow p-4 max-[23rem]:p-3">
                  <span data-count className="display block text-4xl text-gold md:text-5xl">{value}</span>
                  <span className="mt-1 block">{label}</span>
                </p>
              ))}
              <Link
                href="/about-us/about-ddm-school"
                aria-label="More about our school"
                className="glass grid w-20 shrink-0 max-[23rem]:w-12 place-items-center hover:bg-accent md:w-28"
              >
                <Icon name="arrowUpRight" className="size-8" />
              </Link>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-10 sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:items-end">
            <Image
              data-reveal="photo"
              src={library}
              alt="A DDM student examining a specimen through a microscope in the science lab"
              placeholder="blur"
              sizes="(min-width: 1024px) 420px, 100vw"
              className="aspect-4/5 w-full object-cover object-top lg:w-3/4 lg:self-end"
            />
            <div>
              <p className="flex items-end gap-4 md:gap-5">
                <span data-count className="display text-[clamp(7.5rem,38vw,9rem)] leading-[0.8] text-accent sm:text-[8rem] md:text-[10rem] lg:text-[11rem]">24+</span>
                <span className="pb-1 text-2xl leading-tight">Years of<br />excellence</span>
              </p>
              <ul data-reveal="cards" className="mt-8 grid list-disc gap-x-8 gap-y-1.5 pl-5 marker:text-accent lg:grid-cols-2">
                {highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
