import Image from 'next/image';
import Link from 'next/link';
import SectionMarker from '@/components/shared/SectionMarker';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';
import { albums } from '@/data/home';
import greeting from '@/public/images/official-visit-greeting.jpg';
import group from '@/public/images/official-visit-group.jpg';
import SectionHeading from './SectionHeading';

export default function CampusLife() {
  return (
    <section className="dot-grid page-gutter py-16 md:py-24">
      <Container>
        <SectionMarker letter="F" label="Campus life" />
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
          <div className="flex flex-col justify-between gap-10">
            <div>
              <SectionHeading>Moments from our campus and beyond</SectionHeading>
              <p className="mt-6 max-w-prose leading-relaxed">
                A vibrant window into scholastic milestones, athletic triumphs, and artistic celebrations at DDM Public School.
              </p>
              <ButtonLink href="/gallery" className="mt-6">View all photo albums</ButtonLink>
            </div>
            <Image
              data-reveal="photo"
              src={greeting}
              alt="DDM students being introduced to the dignitary"
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="w-full"
            />
          </div>
          <div>
            <Image
              data-reveal="photo"
              src={group}
              alt="Four DDM students in navy blazers and two adults standing beside a seated dignitary, with Indian flags behind them"
              placeholder="blur"
              sizes="(min-width: 1024px) 840px, 100vw"
              className="w-full"
            />
            <ul data-reveal="cards" className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {albums.map((album) => (
                <li key={album} className="border-b border-brand/25">
                  <Link href="/gallery" className="flex items-center justify-between gap-4 py-3.5 font-semibold text-brand hover:text-accent">
                    {album}
                    <Icon name="arrowUpRight" className="size-4 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
