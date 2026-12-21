import Image from 'next/image';
import Icon from '@/components/ui/Icon';
import { facilities } from '@/data/facilities';

/** School bus seen from above, driving down the page */
function Bus() {
  return (
    <svg viewBox="0 0 40 92" className="mx-auto w-7 drop-shadow-lg md:w-9">
      <path d="M1 72h4v9H1zM35 72h4v9h-4z" fill="#080d32" />
      <rect x="4" y="1" width="32" height="90" rx="5" fill="#f6b91c" />
      <path d="M7 73h26l-2 11H9z" fill="#13194f" />
      <path d="M9 5h22v4H9z" fill="#13194f" />
      <path d="M11 17h18M11 64h18" stroke="#13194f" strokeWidth="2" />
      <path d="M13 27h14v10H13zM13 45h14v10H13z" fill="#fde9ae" />
      <path d="M7 87h5v3H7zM28 87h5v3h-5z" fill="#fff" />
    </svg>
  );
}

function Points({ points }: { points: string[] }) {
  return (
    <ul className="space-y-3">
      {points.map((point) => (
        <li key={point} className="flex items-start gap-3 text-lg leading-snug text-brand">
          <Icon name="check" className="mt-0.5 size-5 shrink-0 text-accent" />
          {point}
        </li>
      ))}
    </ul>
  );
}

/**
 * The facilities as stops on one school day. The road runs beside them all, and the bus on it is simply
 * `sticky`, so it drives from stop to stop as the visitor scrolls. No script is needed.
 */
export default function CampusRoute() {
  return (
    <div className="relative pl-14 md:pl-24 lg:pl-32">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-9 bg-brand md:w-14">
        <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,var(--color-gold)_0_1.25rem,transparent_1.25rem_2.5rem)]" />
        <div className="sticky top-[42vh] z-20 py-6"><Bus /></div>
      </div>

      <ol>
        {facilities.map(({ id, title, moment, text, points, photo }) => (
          <li key={id} id={id} className="relative scroll-mt-16 py-10 md:py-14">
            {/* Zebra crossing: marks the stop on the road */}
            <span
              aria-hidden="true"
              className="absolute top-12 -left-14 z-10 h-7 w-9 bg-brand bg-[repeating-linear-gradient(to_right,white_0_0.3rem,transparent_0.3rem_0.6rem)] md:top-16 md:-left-24 md:h-9 md:w-14 lg:-left-32"
            />
            <div className="grid gap-6 md:grid-cols-[1fr_minmax(0,19rem)] md:items-center md:gap-10 lg:grid-cols-[1fr_28rem] lg:gap-16">
              <div className="max-w-xl">
                <h3 data-reveal="title" className="display text-4xl text-brand md:text-5xl">{title}</h3>
                <div data-reveal="rise">
                  <p className="mt-3 text-xl font-semibold text-brand">{moment}</p>
                  <p className="mt-2 text-lg leading-relaxed text-slate-700">{text}</p>
                  {photo && <div className="mt-5"><Points points={points} /></div>}
                </div>
              </div>
              {photo ? (
                <div data-reveal="photo">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 448px, (min-width: 768px) 304px, 80vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              ) : (
                <div data-reveal="rise" className="border-l-4 border-gold bg-shirt p-6 lg:p-10"><Points points={points} /></div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
